/* app.js: the shell every package of the addition-reactions unit shares:
 * the steps and their order, saving, scoring, checkpoints, the drawers
 * (the three-path chart, Vocabulary, Reactions so far), the warm-up, word
 * cards, sentence tiles and the pieces every step is built from.
 *
 * What a package teaches lives in its own files: config.js (ids, save key,
 * SCHEMA), pkg.js (PARTS, STEPS, PREDICT, BIG_IDEAS, the intro), steps.js
 * (the step renderers) and quiz.js (the checkpoints). This file is the same
 * in every package; each validator fails if it is not.
 *
 * Graded work is the checkpoints only: choice questions (a click selects,
 * Submit answer grades), arrow drawings and product builds (the first Check
 * counts). A wrong graded answer counts, is struck out with its own
 * feedback, and the student answers again until right (no opt out).
 * Everything else must be finished to move on but is never scored.
 */

var App = (function () {
  'use strict';

  var C = CONFIG, P0 = PKG;
  var SCHEMA = C.schema;
  var PARTS = P0.PARTS, STEPS = P0.STEPS, PREDICT = P0.PREDICT;
  var QZ = QUIZZES;
  var GRADED = Object.keys(QZ).reduce(function (s, k) { return s + QZ[k].draw; }, 0);

  var el = {};
  var state = null;
  var ctl = null;
  var preview = false;
  var RENDER = {};
  var reduceMotion = Viewer3D.reduceMotion;

  /* ---------------------------------------------------------------- helpers */

  function $(id) { return document.getElementById(id); }

  function h(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (c) {
      if (c == null) return;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return n;
  }

  function say(text, kind) {
    el.feedback.textContent = text || '';
    el.feedback.className = 'feedback' + (kind ? ' ' + kind : '');
  }

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash(s) {
    var x = 2166136261;
    for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
    return x >>> 0;
  }
  function shuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function stepIndex(id) {
    for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return i;
    return -1;
  }

  /* ------------------------------------------------------------------ state */

  function newState() {
    var seed = Math.floor(Math.random() * 1e9);
    var rand = rng(seed);
    var draws = {};
    Object.keys(QZ).forEach(function (k) {
      var Q = QZ[k];
      /* a core entry that is a list is a group: one of its questions at random */
      var core = Q.core.map(function (c) { return Array.isArray(c) ? c[Math.floor(rand() * c.length)] : c; });
      if (Q.quota) { draws[k] = reviewDraw(Q, core, rand); return; }
      var rest = shuffle(Q.pool.map(function (q) { return q.id; }).filter(function (id) { return core.indexOf(id) < 0; }), rand);
      var ids = core.concat(rest.slice(0, Q.draw - core.length));
      draws[k] = Q.pool.map(function (q) { return q.id; }).filter(function (id) { return ids.indexOf(id) >= 0; });
    });
    return { v: SCHEMA, seed: seed, step: 0, max: 0, draws: draws, ans: {}, pick: {}, fix: {}, pr: {}, done: {}, fin: 0, best: 0, att: 1 };
  }

  /* A review (module 6): the core, then each strand filled to its quota at
     random; then an order of the student's own with the strands spread out
     (each slot drawn from a strand weighted by what it has left, never the
     strand just used unless nothing else is left). */
  function reviewDraw(Q, core, rand) {
    var strandOf = {};
    Q.pool.forEach(function (q) { strandOf[q.id] = q.strand; });
    var ids = core.slice();
    Object.keys(Q.quota).forEach(function (st) {
      var have = ids.filter(function (id) { return strandOf[id] === st; }).length;
      var more = shuffle(Q.pool.filter(function (q) { return q.strand === st && ids.indexOf(q.id) < 0; }).map(function (q) { return q.id; }), rand);
      ids = ids.concat(more.slice(0, Math.max(0, Q.quota[st] - have)));
    });
    var left = {};
    shuffle(ids, rand).forEach(function (id) { (left[strandOf[id]] = left[strandOf[id]] || []).push(id); });
    var out = [], last = null;
    while (out.length < ids.length) {
      var sts = Object.keys(left).filter(function (st) { return left[st].length && st !== last; });
      if (!sts.length) sts = Object.keys(left).filter(function (st) { return left[st].length; });
      var w = sts.map(function (st) { return Math.pow(left[st].length, 1.5); }), tot = w.reduce(function (a, b) { return a + b; }, 0), r = rand() * tot, i = 0;
      while (i < sts.length - 1 && r > w[i]) { r -= w[i]; i++; }
      last = sts[i];
      out.push(left[last].shift());
    }
    return out;
  }

  function restore(saved) {
    if (!saved || !saved.draws || saved.v !== SCHEMA) return null;
    var ok = Object.keys(QZ).every(function (k) {
      return (saved.draws[k] || []).length === QZ[k].draw && saved.draws[k].every(function (id) {
        return QZ[k].pool.some(function (q) { return q.id === id; });
      });
    });
    if (ok) saved.fix = saved.fix || {};
    return ok ? saved : null;
  }

  function persist() { if (!preview) SCORM.saveState(state); }

  function correctCount() {
    return Object.keys(state.ans).reduce(function (s, k) { return s + (state.ans[k] ? 1 : 0); }, 0);
  }
  function attemptPercent() { return 100 * correctCount() / GRADED; }

  /* The gradebook gets the better of this attempt and the best finished
     one, so a new attempt can never lower a student's grade. */
  function reportScore() {
    if (preview) return;
    SCORM.setScore(Math.max(state.best || 0, attemptPercent()));
  }

  function newAttempt() {
    var keep = { best: Math.max(state.best || 0, state.fin ? attemptPercent() : 0), att: (state.att || 1) + 1, max: state.max };
    state = newState();
    state.best = keep.best;
    state.att = keep.att;
    state.max = keep.max;
    persist();
    reportScore();
    goTo(0);
  }

  function nav(name, prop, value) { el[name][prop] = value; el[name + 'Top'][prop] = value; }

  function complete(msg, kind) {
    var s = STEPS[state.step];
    state.done[s.id] = 1;
    if (state.step + 1 > state.max) state.max = state.step + 1;
    persist();
    nav('next', 'disabled', false);
    paintParts();
    if (msg) say(msg, kind || 'good');
  }

  function progress(id) {
    if (!state.pr[id]) state.pr[id] = {};
    return state.pr[id];
  }

  /* --------------------------------------------------------------- chrome */

  function paintParts() {
    el.parts.innerHTML = '';
    var cur = STEPS[state.step].part;
    PARTS.forEach(function (p) {
      var first = -1;
      for (var i = 0; i < STEPS.length; i++) if (STEPS[i].part === p.n) { first = i; break; }
      var open = first <= state.max;
      el.parts.appendChild(h('button', {
        type: 'button', class: 'tab' + (p.n === cur ? ' current' : '') + (open ? '' : ' locked'),
        disabled: !open, 'aria-current': p.n === cur ? 'step' : null,
        onclick: function () { if (open) goTo(first); }
      }, [p.results ? p.name : p.n + '  ' + p.name]));
    });
    el.score.textContent = 'Checkpoint score: ' + correctCount() + ' / ' + GRADED +
      (state.att > 1 ? '  ·  best ' + Math.round(state.best || 0) + '%' : '');
  }

  function goTo(i) {
    if (i < 0 || i >= STEPS.length || i > state.max) return;
    if (ctl && ctl.destroy) ctl.destroy();
    ctl = null;
    state.step = i;
    persist();
    var s = STEPS[i];
    el.stepTitle.textContent = s.title;
    el.counter.textContent = 'Step ' + (i + 1) + ' of ' + STEPS.length;
    var text = s.kind === 'quiz' ? 'Graded, from memory: your first answer to each question counts. If it is wrong, read why and answer again until you have it right.' : s.text;
    el.instructions.textContent = text || '';
    el.instructions.hidden = !text;
    /* a checkpoint is recall: the drawers are closed and hidden until it is over */
    var refs = document.querySelectorAll('details.reference');
    for (var r = 0; r < refs.length; r++) {
      if (s.kind === 'quiz') refs[r].open = false;
      refs[r].hidden = s.kind === 'quiz';
    }
    el.stage.innerHTML = '';
    el.stage.className = 'stage stage-' + s.kind;
    say('');
    nav('next', 'disabled', !(state.done[s.id] || i < state.max));
    nav('next', 'hidden', s.kind === 'results');
    nav('next', 'textContent', STEPS[i + 1] && STEPS[i + 1].kind === 'results' ? 'See results →' : 'Next →');
    nav('back', 'hidden', i === 0);
    paintParts();
    if (!RENDER[s.kind]) throw new Error('No renderer for step kind ' + s.kind);
    ctl = RENDER[s.kind](s) || null;
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------- shared pieces */

  function panel(title, hint, kids, cls) {
    return h('section', { class: 'panel ' + (cls || '') }, [
      h('div', { class: 'panel-head' }, [h('h3', { text: title }), hint ? h('span', { class: 'hint', text: hint }) : null])
    ].concat(kids || []));
  }

  function showArea(node) {
    try { node.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' }); }
    catch (e) { node.scrollIntoView(false); }
  }

  function predictCard(p, chosen, onPick) {
    var box = h('div', { class: 'predict' }, [
      h('p', { class: 'predict-kicker', text: 'Predict (not graded)' }),
      h('p', { class: 'q-text', text: p.q })
    ]);
    if (p.fig) box.appendChild(h('div', { class: 'q-fig' }, [figure(p.fig)]));
    var figs = typeof p.choices[0] !== 'string';
    var row = h('div', { class: 'q-choices' + (figs ? ' figs' : p.compact ? ' compact' : '') });
    /* shuffled for each student (seeded, so a reload keeps the order) */
    var order = shuffle(p.choices.map(function (c, i) { return i; }), rng(state.seed ^ hash(p.q)));
    order.forEach(function (i) {
      var c = p.choices[i];
      var b = h('button', { type: 'button', class: 'choice' + (chosen === i ? ' picked' : '') + (chosen != null && p.answer != null && i === p.answer ? ' right' : '') +
        (chosen === i && p.answer != null && i !== p.answer ? ' wrong' : ''), disabled: chosen != null, 'data-choice': i },
        [typeof c === 'string' ? h('span', { class: 'choice-text', text: c }) : figure(Object.assign({ noName: c.noName, on: stemOf(p) }, c), 'choice-fig')]);
      if (typeof c !== 'string') b.setAttribute('aria-label', figureText(c));
      b.addEventListener('click', function () { onPick(i); });
      row.appendChild(b);
    });
    box.appendChild(row);
    return box;
  }

  function reveal(lines) {
    return h('div', { class: 'reveal' }, lines.filter(Boolean).map(function (t) { return typeof t === 'string' ? h('p', { text: t }) : t; }));
  }

  function verdict(p, chosen) {
    if (chosen == null) return '';
    if (chosen === p.answer) return 'Your prediction was right. ';
    return typeof p.choices[chosen] === 'string' ? 'You predicted “' + p.choices[chosen] + '”. ' : 'You predicted the other one (marked in red). ';
  }

  /* A prediction panel that opens `then` once answered. */
  function predictPanel(host, key, pr, then) {
    var p = PREDICT[key];
    function paint() {
      host.innerHTML = '';
      host.appendChild(panel('Your prediction', null, [predictCard(p, pr['p' + key], function (i) {
        pr['p' + key] = i; persist(); paint(); then(true);
      })]));
      if (pr['p' + key] != null && p.why) host.appendChild(reveal([verdict(p, pr['p' + key]) + p.why]));
    }
    paint();
    if (pr['p' + key] != null) then(false);
  }

  /* numbered: each chip starts with its number in a badge (never "1 2-methyl...") */
  function chipRow(label, items, cur, isDone, isOpen, onPick, numbered) {
    return h('div', { class: 'chips' }, [label ? h('span', { class: 'chips-label', text: label }) : null].concat(items.map(function (it, k) {
      return h('button', { type: 'button', class: 'chip' + (k === cur ? ' current' : '') + (isDone(k) ? ' done' : ''),
        disabled: !isOpen(k), 'aria-pressed': k === cur ? 'true' : 'false', 'aria-label': (label ? label + ' ' : '') + (numbered ? (k + 1) + ': ' : '') + it,
        onclick: function () { onPick(k); } }, [numbered ? h('span', { class: 'chip-n', text: String(k + 1) }) : null, (isDone(k) ? '✓ ' : '') + it]);
    })));
  }

  function capFirst(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function def(term, text) { return h('p', { class: 'def' }, [h('b', { text: term + ': ' }), text]); }

  /* A molecule's bond-line formula with its name underneath. */
  function molCard(m, opts) {
    opts = opts || {};
    var nm = opts.name != null ? opts.name : molName(m);
    var svg = Draw.mol(m, Object.assign({ label: 'Bond-line formula of ' + nm }, opts.draw || {}));
    return h('figure', { class: 'mol-card' + (opts.cls ? ' ' + opts.cls : '') }, [svg,
      h('figcaption', null, [h('span', { class: 'name', text: nm }), opts.note ? h('span', { class: 'muted', text: ' ' + opts.note }) : null])]);
  }

  /* Every stereoisomer of a product side by side ("+ enantiomer"), named once. */
  function productCard(list, opts) {
    opts = opts || {};
    var row = h('div', { class: 'iso-row' });
    list.forEach(function (m, i) {
      if (i) row.appendChild(h('span', { class: 'plus', text: '+' }));
      row.appendChild(Draw.mol(m, { label: 'Bond-line formula of ' + Name.name(m), ref: opts.ref }));
    });
    var nm = opts.name || Add.describe(list);
    return h('figure', { class: 'mol-card' + (opts.cls ? ' ' + opts.cls : '') }, [row,
      h('figcaption', null, [h('span', { class: 'name', text: nm }), opts.note ? h('span', { class: 'muted', text: ' ' + opts.note }) : null])]);
  }

  /* alkene + reagent → products (any of them may be left out) */
  function rxn(m, reagentText, products, o) {
    o = o || {};
    var kids = [m.nodeType ? m : molCard(m, { draw: o.subDraw })];
    kids.push(h('div', { class: 'yields' }, [h('span', { class: 'reagent-text', text: reagentText })]));
    (products || []).forEach(function (p, i) {
      if (i) kids.push(h('span', { class: 'plus', text: '+' }));
      kids.push(p.nodeType ? p : molCard(p));
    });
    return h('div', { class: 'rxn' }, kids);
  }

  /* A progress slider with a Play button. onInput(p) for every move. */
  function slider(onInput, o) {
    o = o || {};
    var range = h('input', { type: 'range', min: 0, max: 100, value: Math.round((o.p || 0) * 100), class: 'prog-range',
      'aria-label': o.label || 'Reaction progress' });
    var play = h('button', { type: 'button', class: 'mini play', text: '▶ Play' });
    var anim = null;
    range.addEventListener('input', function () { stop(); onInput(+range.value / 100); });
    function stop() { if (anim) { cancelAnimationFrame(anim); anim = null; play.textContent = '▶ Play'; } }
    play.addEventListener('click', function () {
      if (anim) { stop(); return; }
      if (+range.value >= 100) range.value = 0;
      if (reduceMotion) {
        var next = Math.min(100, (Math.floor(+range.value / 25) + 1) * 25);
        range.value = next; onInput(next / 100);
        if (next >= 100 && o.done) o.done();
        return;
      }
      var start = null, from = +range.value, dur = (typeof o.ms === 'function' ? o.ms() : o.ms) || 3200;
      play.textContent = '❚❚ Pause';
      function step(ts) {
        if (start == null) start = ts;
        var v = Math.min(100, from + (ts - start) / dur * 100);
        range.value = v;
        onInput(v / 100);
        if (v < 100) anim = requestAnimationFrame(step); else { stop(); if (o.done) o.done(); }
      }
      anim = requestAnimationFrame(step);
    });
    var node = h('div', { class: 'range-row' }, [h('span', { text: o.from || 'Reactants' }), range, h('span', { text: o.to || 'Products' }), play]);
    return { node: node, set: function (p) { range.value = Math.round(p * 100); onInput(p); }, value: function () { return +range.value / 100; },
             stop: stop, range: range, play: play };
  }

  /* A 3D viewer in a panel. */
  function viewerBox(opts) {
    opts = opts || {};
    var canvas = h('canvas', { class: 'c3d', tabindex: 0, 'aria-label': opts.label || '3D model. Drag or use the arrow keys to turn it.' });
    var wrap = h('div', { class: 'c3d-wrap' }, [canvas]);
    var v = null;
    return {
      node: wrap,
      start: function () { v = new Viewer3D(canvas, { radius: opts.radius || 4.2, span: opts.span, R: opts.R, center: opts.center, ortho: opts.ortho }); return v; },
      viewer: function () { return v; }
    };
  }

  /* An energy diagram that can be redrawn at a new progress. */
  function energyBox(points, o) {
    o = o || {};
    var host = h('div', { class: 'graph-host' });
    function draw(p, upto) {
      host.innerHTML = '';
      host.appendChild(Draw.energy(points, { marker: p, upto: upto, bands: o.bands, label: o.label }));
    }
    draw(o.p == null ? 0 : o.p, o.upto);
    return { node: host, draw: draw };
  }

  /* A mechanism step played (play.js) with its slider. */
  function playBox(scene, o) {
    o = o || {};
    var pl = Play.Player(scene, { arrows: o.arrows, badges: o.badges, p: o.p || 0 });
    var read = h('p', { class: 'readout play-read', 'aria-live': 'off' });
    var what = scene.arrows.map(function (a) { return a.pattern.toLowerCase(); }).filter(function (t, k, all) { return all.indexOf(t) === k; }).join(' and ');
    function say2(p) {
      read.textContent = p < 0.04 ? 'The curved arrows show where each pair of electrons goes.'
        : p < 0.36 ? 'The electron pairs move along the arrows: ' + what + '.'
        : p < 0.64 ? (pl.concerted ? 'Transition state: the old bond half broken and the new one half made (dashed), all in one step.' : 'The bond that breaks fades (dashed) as the new one grows.')
        : p < 0.97 ? 'The atoms settle into place and the charges move.'
        : (o.endText || 'The result of this step.');
    }
    var slow = false;
    var half = h('button', { type: 'button', class: 'mini', 'aria-pressed': 'false', text: 'Slow motion' });
    half.addEventListener('click', function () { slow = !slow; half.setAttribute('aria-pressed', slow ? 'true' : 'false'); });
    var sl = slider(function (p) { pl.set(p); say2(p); if (o.onInput) o.onInput(p); },
      { from: 'Arrows', to: 'After', ms: function () { return (o.ms || 4200) * (slow ? 2.5 : 1); }, p: o.p || 0, done: o.done, label: scene.title + ': progress of this step' });
    sl.node.appendChild(half);
    say2(o.p || 0);
    var node = h('div', { class: 'player-box' }, [h('div', { class: 'play-wrap' }, [pl.node]), sl.node, read]);
    return { node: node, player: pl, slider: sl, play: function () { if (!reduceMotion) sl.play.click(); } };
  }

  /* Several steps of a mechanism, played one after another. */
  function chainBox(scenes, o) {
    o = o || {};
    var host = h('div', { class: 'chain-box' });
    var k = 0, cur = null;
    function title(i) { return (o.titles && o.titles[i]) || scenes[i].title; }
    function show(i, play) {
      if (cur) cur.slider.stop();
      k = i;
      host.innerHTML = '';
      if (scenes.length > 1) host.appendChild(chipRow(o.label || 'Step', scenes.map(function (sc, j) { return title(j); }), k,
        function () { return false; }, function () { return true; }, function (j) { show(j, false); }, true));
      cur = playBox(scenes[i], {
        onInput: o.onInput ? function (p) { o.onInput(i, p); } : null,
        done: function () { if (k < scenes.length - 1) setTimeout(function () { if (k === i) show(i + 1, true); }, reduceMotion ? 0 : 600); else if (o.done) o.done(); }
      });
      host.appendChild(cur.node);
      if (play) cur.play();
    }
    show(0, false);
    return { node: host, play: function () { show(0, true); }, stop: function () { if (cur) cur.slider.stop(); } };
  }

  /* An arrow-drawing exercise on one mechanism scene. When the arrows are
     right the step plays in their place. o: misses, onPlay(p), onPlayed,
     given (arrows drawn for the student: a worked example), fade (indices
     of arrows given, grey), autoplay. */
  function arrowBox(scene, pr, key, done, o) {
    o = o || {};
    var tool = Arrows.Tool(scene, { say: say, onCheck: check });
    var legend = h('ol', { class: 'pattern-list', hidden: true });
    var help = h('button', { type: 'button', class: 'ghostbtn', text: 'Show me', hidden: true });
    var playHost = h('div', { class: 'play-host', hidden: true });
    var copy = h('div', { class: 'copy-arrows', hidden: true });
    var node = h('div', null, [tool.node, playHost, h('div', { class: 'btnrow' }, [help]), copy, legend]);
    var box = { node: node, tool: tool, pb: null };
    function finish(fresh) {
      tool.done();
      legend.innerHTML = '';
      tool.legend().forEach(function (t) { legend.appendChild(h('li', { text: t.replace(/^\d+\s+/, '') })); });
      legend.hidden = false;
      help.hidden = true;
      copy.hidden = true;
      box.pb = playBox(scene, { arrows: tool.drawn(), badges: true, onInput: o.onPlay, done: o.onPlayed, endText: o.endText });
      playHost.innerHTML = '';
      playHost.appendChild(box.pb.node);
      playHost.hidden = false;
      tool.node.hidden = true;
      if (fresh || o.autoplay) setTimeout(box.pb.play, 450);
      if (done) done(fresh);
    }
    node.__finish = function () { if (!pr[key]) { tool.show(true); pr[key] = 1; persist(); finish(true); } };
    function check(r) {
      if (r.ok) {
        pr[key] = 1; persist();
        say(r.msg, 'good');
        finish(true);
        return;
      }
      pr[key + 'm'] = (pr[key + 'm'] || 0) + 1;
      persist();
      say(r.msg, 'bad');
      if (pr[key + 'm'] >= (o.misses || 3)) help.hidden = false;
    }
    /* No opt out: Show me shows the right arrows beside the drawing; the
       student draws them. */
    help.addEventListener('click', function () {
      tool.set(o.fade ? fadeSet() : []);
      copy.innerHTML = '';
      copy.appendChild(h('p', { class: 'muted', text: 'The right arrows. Copy them onto your drawing, then press Check:' }));
      copy.appendChild(h('div', { class: 'mol-wrap small' }, [Arrows.figure(scene, scene.arrows.map(function (a) { return { from: a.from[0], to: a.to[0] }; }),
        { label: scene.title + ': the right curved arrows' })]));
      copy.hidden = false;
      say('These are the right arrows. Now draw them yourself, then press Check.', '');
    });
    function fadeSet() { return o.fade.map(function (k) { var a = scene.arrows[k]; return { from: a.from[0], to: a.to[0], given: true }; }); }
    if (pr[key]) { tool.show(true); finish(false); }
    else {
      if (o.fade) tool.set(fadeSet());
      if (pr[key + 'm'] >= (o.misses || 3)) help.hidden = false;
    }
    return box;
  }

  /* Choice buttons that stay on screen once answered (ungraded). */
  function choiceRow(options, answer, chosen, onPick) {
    var row = h('div', { class: 'choice-row' });
    options.forEach(function (t, i) {
      var b = h('button', { type: 'button', class: 'ghostbtn' + (chosen != null && i === answer && chosen === answer ? ' right' : '') +
        (chosen === i && i !== answer ? ' wrong' : ''), text: t, disabled: chosen === answer });
      b.addEventListener('click', function () { onPick(i); });
      row.appendChild(b);
    });
    return row;
  }

  /* ------------------------------------------------------- word cards */

  /* A word where it is first needed: the meaning in plain words, its word
     parts, a picture with the labels on it, an example and a non-example,
     and a sentence in Klein's words. */
  function wordCard(id, o) {
    o = o || {};
    var w = Words.get(id);
    var kids = [h('p', { class: 'word-term' }, [h('span', { class: 'word-tag', text: o.recall ? 'Word you know' : 'New word' }), w.t])];
    kids.push(h('p', { class: 'word-def', text: w.d }));
    if (w.parts) kids.push(h('p', { class: 'word-parts' }, [h('b', { text: 'Word parts: ' }), w.parts]));
    var pics = [];
    if (w.ex) pics.push(h('figure', { class: 'word-ex' }, [figure(w.ex, 'word-fig'), h('figcaption', null, [h('b', { text: 'Example. ' }), w.exText || ''])]));
    if (w.non) pics.push(h('figure', { class: 'word-non' }, [figure(w.non, 'word-fig'), h('figcaption', null, [h('b', { text: 'Not an example. ' }), w.nonText || ''])]));
    if (pics.length) kids.push(h('div', { class: 'word-pics' }, pics));
    if (w.klein) kids.push(h('p', { class: 'word-klein', text: w.klein }));
    return h('div', { class: 'word-card' + (o.cls ? ' ' + o.cls : ''), 'data-word': id }, kids);
  }

  /* Say it back: a sentence with blanks filled from word tiles (ungraded).
     spec: { text: ['The π bond takes the ', 0, '...'], blanks: [[right, wrong...], ...], why: [[...per wrong]] } */
  function sayBack(spec, pr, key, done) {
    var picks = pr[key + 's'] ? pr[key + 's'].split(',').map(function (x) { return x === '' ? null : +x; }) : spec.blanks.map(function () { return null; });
    var box = h('div', { class: 'saybox' });
    function paint() {
      box.innerHTML = '';
      box.appendChild(h('p', { class: 'predict-kicker', text: 'Say it back (not graded)' }));
      var sent = h('p', { class: 'say-sentence' });
      spec.text.forEach(function (t) {
        if (typeof t === 'string') { sent.appendChild(document.createTextNode(t)); return; }
        var b = spec.blanks[t];
        var chosen = picks[t];
        sent.appendChild(h('span', { class: 'say-blank' + (chosen != null ? ' filled' : '') + (pr[key] ? ' right' : ''), text: chosen != null ? b[chosen] : '______' }));
      });
      box.appendChild(sent);
      if (pr[key]) return;
      spec.blanks.forEach(function (b, k) {
        var order = shuffle(b.map(function (x, i) { return i; }), rng(state.seed ^ hash(key + k)));
        box.appendChild(h('div', { class: 'say-row' }, [h('span', { class: 'chips-label', text: 'Blank ' + (k + 1) })].concat(order.map(function (i) {
          return h('button', { type: 'button', class: 'chip' + (picks[k] === i ? ' current' : ''), 'aria-pressed': picks[k] === i ? 'true' : 'false', 'data-i': i,
            onclick: function () { picks[k] = i; pr[key + 's'] = picks.map(function (x) { return x == null ? '' : x; }).join(','); persist(); paint(); } }, [b[i]]);
        }))));
      });
      var go = h('button', { type: 'button', class: 'primary', text: 'Check sentence', disabled: picks.some(function (x) { return x == null; }) });
      go.addEventListener('click', function () {
        var bad = picks.map(function (x, k) { return x === 0 ? -1 : k; }).filter(function (k) { return k >= 0; });
        if (!bad.length) { pr[key] = 1; persist(); say('Right, in the words chemists use.', 'good'); paint(); if (done) done(true); return; }
        var k = bad[0];
        var why = spec.why && spec.why[k] && spec.why[k][picks[k] - 1];
        say('Blank ' + (k + 1) + ' is not right yet. ' + (why || 'Look at the picture again.'), 'bad');
      });
      box.appendChild(h('div', { class: 'btnrow' }, [go]));
    }
    paint();
    if (pr[key] && done) done(false);
    return box;
  }

  /* ------------------------------------------------------------- figures */

  /* Figures, for steps, questions, choices and word cards:
       { alk: id }                     an alkene, named
       { smiles }                      any molecule
       { iso: [alk, reagent, n] }      stereoisomer n of the product
       { products: [alk, reagent] }    every stereoisomer, "+ enantiomer"
       { rxn: [alk, reagent], product } the reaction (with its products if product)
       { cation: [alk, reagent] }      the carbocation step 1 makes (or { cation: [alk, null, proto] })
       { mech: [alk, reagent, step], arrows } a mechanism step with its arrows
       { pair: [fig, fig], captions }  two side by side
       { across: [alk, gLess, gMore] } two groups added (Add.across), new atoms ringed;
                                       reverse: the product back to the alkene (an elimination);
                                       only: the product alone
       { eqx: [alk, gLess, gMore] }    alkene + reagent ⇌ the addition product
       { alk, hot: 'vinylic' | 'attached' | 'methyls' }  carbons marked
       { text }                        words only
     A choice can be a figure too. */
  function figMol(spec) {
    if (spec.alk) return alk(spec.alk);
    if (spec.smiles) return Mol.parse(spec.smiles);
    if (spec.iso) return Add.analyse(alk(spec.iso[0]), spec.iso[1]).isomers[spec.iso[2] || 0];
    return null;
  }

  function figure(spec, cls) {
    if (spec.pair) {
      return h('div', { class: 'pair-row' }, spec.pair.map(function (p, i) {
        /* a caption the drawing already shows (its name) is not written twice */
        var f = figure(p, cls), cap = (spec.captions || [])[i] || '';
        if (cap && f.textContent.indexOf(cap) >= 0) cap = '';
        return h('figure', null, cap ? [f, h('figcaption', { text: cap })] : [f]);
      }));
    }
    if (spec.text) return h('div', { class: 'fig-text', text: spec.text });
    if (spec.viz) return Viz[spec.viz](spec);
    if (spec.twice) {
      /* one compound drawn twice, as if it were a pair of enantiomers (a wrong choice) */
      var tm = Mol.parse(spec.twice);
      return h('figure', { class: 'mol-card' + (cls ? ' ' + cls : '') }, [h('div', { class: 'iso-row' }, [Draw.mol(tm, { label: Name.name(tm) }),
        h('span', { class: 'plus', text: '+' }), h('span', { class: 'en-tag', text: 'enantiomer' })])]);
    }
    if (spec.across) {
      /* what adds, drawn: the product in the alkene's frame, each new atom ringed */
      var xm = alk(spec.across[0]), xp = Add.across(xm, spec.across[1], spec.across[2]);
      var ring = {}; xp.added.forEach(function (j) { ring[j] = 'hot'; });
      /* every atom drawn (full: no EtOH shorthand), so each added atom can be ringed */
      var aCard = spec.noName ? h('figure', { class: 'mol-card' }, [Draw.mol(xm, { full: true, label: 'Bond-line formula of ' + molName(xm) })]) : molCard(xm, { draw: { full: true } });
      var pCard = spec.noName ? h('figure', { class: 'mol-card' }, [Draw.mol(xp, { full: true, ref: frame(xm), hot: ring, label: 'Bond-line formula of ' + Name.name(xp) })])
        : molCard(xp, { name: Name.name(xp), draw: { full: true, ref: frame(xm), hot: ring } });
      if (spec.only) return pCard;      /* the product alone (a choice) */
      var arrowTxt = h('div', { class: 'yields' }, [h('span', { class: 'reagent-text', text: spec.label || '' })]);
      return h('div', { class: 'rxn fig-rxn' + (spec.reverse ? ' reverse' : '') }, spec.reverse ? [pCard, arrowTxt, aCard, h('span', { class: 'plus', text: '+ ' + reagentOf(spec.across) })] : [aCard, arrowTxt, pCard]);
    }
    if (spec.eqx) {
      var qm = alk(spec.eqx[0]), qp = Add.across(qm, spec.eqx[1], spec.eqx[2], { implicitH: true });
      return h('div', { class: 'eq-line' }, [molCard(qm), h('span', { class: 'eq-plus', text: '+ ' + reagentOf(spec.eqx) }), h('span', { class: 'eq-arrows', text: '⇌' }),
        molCard(qp, { name: Name.name(qp), draw: { full: true, ref: frame(qm) } })]);
    }
    if (spec.eq) {
      /* alkene + H₂O ⇌ alcohol, the alcohol in the alkene's frame */
      var em = alk(spec.eq), alc = Add.analyse(em, 'H3O').product;
      return h('div', { class: 'eq-line' }, [molCard(em), h('span', { class: 'eq-plus', text: '+ H₂O' }), h('span', { class: 'eq-arrows', text: '⇌' }),
        molCard(alc, { draw: { ref: frame(em) } })]);
    }
    if (spec.products) {
      var pa = alk(spec.products[0]);
      var an = Add.analyse(pa, spec.products[1]);
      if (an.pieces) return piecesCard(an, pa, cls, spec.noName);
      return productCard(an.isomers, { cls: cls, name: spec.name || (spec.noName ? ' ' : null), ref: frame(pa) });
    }
    if (spec.react) {
      /* a substitution or elimination product (the SN1/SN2 activity's model): the major one, or by mechanism or Zaitsev/Hofmann */
      var rx = reactPick(spec), rov = onStem(rx, spec);
      var rsv = Draw.mol(rx, { label: 'Bond-line formula of ' + Name.name(rx), cls: cls, ref: rov && rov.ref, wedgeTo: rov && rov.wedgeTo });
      return spec.noName ? rsv : h('figure', { class: 'mol-card' }, [rsv, h('figcaption', { class: 'name', text: Name.name(rx) })]);
    }
    if (spec.route || spec.retro) {
      /* a synthesis (module 5): start → ? → target, or with every reagent and
         intermediate (show); retro: the target ⇒ ... ⇒ the start (open arrows,
         "can be made from"). Each addition product is drawn in its alkene's frame. */
      var rs = spec.route || spec.retro, sm = startMol(rs[0]), rr = Add.route(sm, rs[1]);
      var chain = [[sm]].concat(rr.steps.map(function (x) { return x.isomers; }));
      var cards = chain.map(function (iso, i) {
        var prev = i ? chain[i - 1][0] : null;
        var ref = prev && !Add.ELIM[rs[1][i - 1]] ? frame(prev) : null;
        return productCard(iso, { ref: ref, cls: cls, name: spec.noName ? ' ' : null });
      });
      var rkids = [];
      if (spec.retro) {
        cards.slice().reverse().forEach(function (c, i) { if (i) rkids.push(h('div', { class: 'yields retro', 'aria-label': 'can be made from' })); rkids.push(c); });
        return h('div', { class: 'rxn fig-rxn retro-row' }, rkids);
      }
      var shown = spec.show ? cards : [cards[0], cards[cards.length - 1]];
      shown.forEach(function (c, i) {
        if (i) rkids.push(h('div', { class: 'yields' }, [h('span', { class: 'reagent-text', text: spec.show ? keyText(rs[1][i - 1]) : '?' })]));
        rkids.push(c);
      });
      return h('div', { class: 'rxn fig-rxn' + (spec.show && rs[1].some(function (k) { return keyText(k).indexOf('\n') >= 0; }) ? ' two-line' : '') }, rkids);
    }
    if (spec.syn) {
      /* the syn product (both groups on one face): never formed through a bridge */
      var ym = alk(spec.syn[0]);
      return productCard(Add.syn(Add.analyse(ym, spec.syn[1])), { cls: cls, name: spec.name || (spec.noName ? ' ' : null), ref: frame(ym) });
    }
    if (spec.rxn) {
      var m = alk(spec.rxn[0]);
      var R = Add.REAGENTS[spec.rxn[1]];
      var an2 = Add.analyse(m, spec.rxn[1]);
      var prods = [];
      if (spec.product === 'plain') {
        /* the product with no configuration, the carbon that got the group marked */
        var mk = {}; if (spec.mark) mk[an2.at] = 'hot';
        prods = [molCard(Add.plain(an2.product), { draw: { ref: frame(m), hot: mk } })];
      } else if (spec.product) prods = [an2.pieces ? piecesCard(an2, m) : productCard(an2.isomers, { ref: frame(m) })];
      /* a two-step reagent (two lines) needs the width: a word card stacks its example and non-example */
      return h('div', { class: 'rxn fig-rxn' + (R.text.indexOf('\n') >= 0 ? ' two-line' : '') }, [molCard(m), h('div', { class: 'yields' }, [h('span', { class: 'reagent-text', text: R.text })])].concat(prods));
    }
    if (spec.cation) {
      var am = alk(spec.cation[0]);
      var proto = spec.cation[2] != null ? spec.cation[2] : Add.analyse(am, spec.cation[1]).proto;
      var cat = Add.protonate(am, proto, { drawH: true });
      return h('figure', { class: 'mol-card' }, [Draw.mol(cat, { mech: true, cls: cls, ref: frame(am), label: 'A carbocation: ' + Chart.degreeWord(cat, cat.plus) }),
        spec.noName ? null : h('figcaption', { class: 'name', text: spec.caption || Chart.degreeWord(cat, cat.plus) })]);
    }
    if (spec.bridged || spec.epoxide) {
      /* the bridged intermediate (or the neutral epoxide), in the alkene's frame */
      var bm = alk(spec.bridged ? spec.bridged[0] : spec.epoxide);
      var bk = spec.bridged ? spec.bridged[1] : 'RCO3H';
      var bi = Add.bridged(bm, Add.REAGENTS[bk], { epoxide: !!spec.epoxide });
      var bcap = spec.caption || bridgeName(spec);
      return h('figure', { class: 'mol-card' }, [Draw.mol(bi, { mech: true, cls: cls, ref: frame(bm), label: 'The ' + bcap + ' from ' + molName(bm) }),
        spec.noName ? null : h('figcaption', { class: 'name', text: bcap })]);
    }
    if (spec.mech) {
      var sc = AMech.chain(alk(spec.mech[0]), spec.mech[1])[spec.mech[2] || 0];
      var arrows = spec.arrows && spec.arrows !== 'right' ? spec.arrows(sc) : sc.arrows.map(function (a) { return { from: a.from[0], to: a.to[0] }; });
      return Arrows.figure(sc, arrows, { label: spec.label || sc.title + ' with curved arrows' });
    }
    var mm = figMol(spec);
    var nm = spec.noName ? '' : (spec.name || molName(mm));
    var hot = null;
    if (spec.hot) {
      hot = {};
      var ee = Add.alkene(mm);
      if (spec.hot === 'vinylic') { hot[ee.a] = 'hot'; hot[ee.b] = 'hot'; }
      else if (spec.hot === 'attached') {
        /* the vinylic carbons, and the carbons bonded to them (the degree of substitution) */
        hot[ee.a] = 'hot'; hot[ee.b] = 'hot';
        [ee.a, ee.b].forEach(function (c) { mm.carbonsOn(c).forEach(function (x) { if (x.j !== ee.a && x.j !== ee.b) hot[x.j] = 'hot2'; }); });
      }
      else mm.atoms.forEach(function (a, i) { if (i !== ee.a && i !== ee.b && a.el === 'C') hot[i] = 'hot2'; });
    }
    var ov = spec.iso ? null : onStem(mm, spec);
    var s = Draw.mol(mm, { label: 'Bond-line formula' + (nm.trim() ? ' of ' + nm : ''), numbers: spec.numbers, cls: cls, mech: spec.mechStyle, hot: hot,
      lp: spec.mechStyle ? true : null, ref: spec.iso ? frame(alk(spec.iso[0])) : ov ? ov.ref : null, wedgeTo: ov ? ov.wedgeTo : null });
    if (spec.noName) return s;
    return h('figure', { class: 'mol-card' }, [s, h('figcaption', { class: 'name', text: nm })]);
  }

  /* Ozonolysis: the pieces side by side, each drawn where its atoms were in
     the alkene's frame (q.back maps a piece's atoms to the alkene's). */
  function pieceRef(q, fr) {
    var ref = {};
    Object.keys(q.back || {}).forEach(function (i) { if (q.back[i] != null && fr[q.back[i]]) ref[i] = fr[q.back[i]]; });
    return Object.keys(ref).length >= 2 ? ref : null;
  }
  function piecesCard(an, m, cls, noName) {
    var fr = frame(m), row = h('div', { class: 'iso-row' });
    an.pieces.forEach(function (q, i) {
      if (i) row.appendChild(h('span', { class: 'plus', text: '+' }));
      row.appendChild(Draw.mol(q, { ref: pieceRef(q, fr), label: 'Bond-line formula of ' + Name.name(q), cls: cls }));
    });
    return h('figure', { class: 'mol-card' }, [row, noName ? null : h('figcaption', { class: 'name', text: an.name })]);
  }

  /* the name of a bridge: bromonium ion, chloronium ion, mercurinium ion, protonated epoxide */
  function bridgeName(spec) {
    if (spec.epoxide) return 'epoxide';
    var el = Add.REAGENTS[spec.bridged[1]].bridge;
    return { Br: 'bromonium ion', Cl: 'chloronium ion', Hg: 'mercurinium ion', O: 'protonated epoxide' }[el];
  }

  /* The product a { react: [smiles, key, which], mirror } figure stands for. */
  function reactPick(spec) {
    var rp = React.predict(Mol.parse(spec.react[0]), spec.react[1]), sel = spec.react[2] || 'major';
    var hit = rp.products.filter(function (p) { return sel === 'major' ? p.role === 'major' : p.mech === sel || p.regio === sel; })[0];
    if (!hit) throw new Error('No ' + sel + ' product of ' + spec.react.join(' + '));
    return spec.mirror ? Add.mirror(hit.mol) : hit.mol;
  }
  /* A start for a synthesis: an alkene's id, or a SMILES (an alkyl bromide). */
  function startMol(x) { return ALKENES[x] ? alk(x) : Mol.parse(x); }
  /* The reagents of one step, as written: an addition's, or an elimination base's. */
  function keyText(k) { return Add.REAGENTS[k] ? Add.REAGENTS[k].text : Add.ELIM[k]; }

  /* The frame of an alkene's drawing, for drawing what it becomes the same way round. */
  function frame(m) { return Layout.layout(m).pos; }

  /* A choice drawn in its question's frame (spec.on: the stem, an alkene's id or a SMILES). */
  function onStem(m, spec) {
    if (!spec.on) return null;
    var st = startMol(spec.on);
    return Add.same(Add.plain(m), Add.plain(st)) ? null : Layout.overlay(m, st);
  }
  /* The molecule a question draws (its stem), for drawing its choices the same way round. */
  function stemOf(q) {
    var f = q && q.fig;
    return f && !f.pair && (f.smiles || f.alk) ? (f.smiles || f.alk) : null;
  }

  /* the molecule that brings two groups, written as a formula */
  function reagentOf(x) {
    var key = [x[1], x[2]].sort().join();
    return { 'Br,H': 'HBr', 'H,OH': 'H₂O', 'H,H': 'H₂', 'Br,Br': 'Br₂', 'Cl,H': 'HCl', 'H,I': 'HI', 'Cl,Cl': 'Cl₂' }[key] || 'two groups';
  }

  function figureText(spec) {
    if (spec.pair) return spec.pair.map(figureText).join(' Beside it: ');
    if (spec.text) return spec.text;
    if (spec.label) return spec.label;
    if (spec.twice) return Name.name(Mol.parse(spec.twice)) + ', drawn with an enantiomer';
    if (spec.eq) return molName(alk(spec.eq)) + ' and water in equilibrium with ' + Name.name(Add.analyse(alk(spec.eq), 'H3O').product);
    if (spec.across) {
      var ap = Add.across(alk(spec.across[0]), spec.across[1], spec.across[2]);
      if (spec.only) return Name.name(ap) + ', the new atoms ringed';
      return spec.reverse ? Name.name(ap) + ' becoming ' + molName(alk(spec.across[0])) + ' and ' + reagentOf(spec.across)
        : molName(alk(spec.across[0])) + ' becoming ' + Name.name(ap) + ', the new atoms ringed';
    }
    if (spec.eqx) return molName(alk(spec.eqx[0])) + ' and ' + reagentOf(spec.eqx) + ' in equilibrium with ' + Name.name(Add.across(alk(spec.eqx[0]), spec.eqx[1], spec.eqx[2]));
    if (spec.viz) return 'a picture';
    if (spec.products) return Add.analyse(alk(spec.products[0]), spec.products[1]).name;
    if (spec.react) return Name.name(reactPick(spec));
    if (spec.route) return 'from ' + Name.name(Add.plain(startMol(spec.route[0]))) + ' to ' + Add.describe(Add.route(startMol(spec.route[0]), spec.route[1]).isomers);
    if (spec.retro) return Add.describe(Add.route(startMol(spec.retro[0]), spec.retro[1]).isomers) + ' can be made from ' + Name.name(Add.plain(startMol(spec.retro[0])));
    if (spec.syn) return Add.describe(Add.syn(Add.analyse(alk(spec.syn[0]), spec.syn[1])));
    if (spec.rxn) return molName(alk(spec.rxn[0])) + ' with ' + Add.REAGENTS[spec.rxn[1]].text;
    if (spec.cation) return 'a carbocation';
    if (spec.bridged || spec.epoxide) return 'the ' + bridgeName(spec) + ' from ' + molName(alk(spec.bridged ? spec.bridged[0] : spec.epoxide));
    if (spec.mech) return 'a mechanism step with curved arrows';
    var m = figMol(spec);
    return m ? 'the bond-line formula of ' + (spec.name || molName(m)) : '';
  }

  /* --------------------------------------------------------- warm-up */

  /* Retrieval and spacing: a few questions from earlier modules and
     topics, from memory, never graded. A wrong answer says what that
     choice means; the student answers again until right. */
  RENDER.warmup = function (s) {
    var pr = progress(s.id);
    pr.c = pr.c || {};
    var box = h('div', { class: 'cards warm' });
    el.stage.appendChild(panel('From memory', 'not graded', [box]));
    function paint() {
      box.innerHTML = '';
      s.items.forEach(function (it, n) {
        var order = shuffle(it.choices.map(function (c, i) { return i; }), rng(state.seed ^ hash(s.id + n)));
        var got = pr.c[n] === 0;
        var figs = typeof it.choices[0] !== 'string';
        var row = h('div', { class: 'q-choices' + (figs ? ' figs' : ' compact') });
        order.forEach(function (i) {
          var c = it.choices[i];
          var b = h('button', { type: 'button', class: 'choice' + (got && i === 0 ? ' right' : '') + (pr.c[n] === i && i !== 0 ? ' wrong' : ''), disabled: got, 'data-choice': i },
            [typeof c === 'string' ? h('span', { class: 'choice-text', text: c }) : figure(Object.assign({ noName: true }, c), 'choice-fig')]);
          if (typeof c !== 'string') b.setAttribute('aria-label', figureText(c));
          b.addEventListener('click', function () {
            pr.c[n] = i; persist();
            if (i === 0) {
              say(it.why || 'Right.', 'good');
              if (s.items.every(function (x, k) { return pr.c[k] === 0; })) complete((it.why ? it.why + ' ' : '') + 'All ' + s.items.length + ' from memory.');
            } else say('Not that one. ' + ((it.wrong && it.wrong[i - 1]) || 'Look again.'), 'bad');
            paint();
          });
          row.appendChild(b);
        });
        box.appendChild(h('div', { class: 'card warm-card' + (got ? ' done' : '') }, [
          h('p', { class: 'warm-from', text: it.from || '' }),
          h('p', { class: 'q-text', text: it.q }),
          it.fig ? h('div', { class: 'q-fig' }, [figure(it.fig)]) : null,
          row
        ]));
      });
    }
    paint();
  };

  /* ------------------------------------------------------------- quizzes */

  function question(id) {
    for (var k in QZ) {
      var pool = QZ[k].pool;
      for (var i = 0; i < pool.length; i++) if (pool[i].id === id) return pool[i];
    }
    return null;
  }

  RENDER.quiz = function (s) {
    var Q = QZ[s.quiz];
    var ids = state.draws[s.quiz];
    /* a review (Q.returns): a question missed on the first try comes back
       Q.returns questions later, ungraded, at most Q.maxReturns times */
    state.seq = state.seq || {}; state.rv = state.rv || {};
    var seq = Q.returns ? (state.seq[s.quiz] = state.seq[s.quiz] || ids.slice()) : ids;
    function gradedBefore(n) { var c = 0; for (var i = 0; i < n; i++) if (!/^r:/.test(seq[i])) c++; return c; }
    function insertReturn(id, n) {
      if (!Q.returns) return;
      var times = seq.filter(function (x) { return x === 'r:' + id; }).length;
      if (times >= (Q.maxReturns || 2)) return;
      seq.splice(Math.min(n + 1 + Q.returns, seq.length), 0, 'r:' + id);
      persist();
    }
    var box = h('div', { class: 'quiz' });
    el.stage.appendChild(h('div', { class: 'quiz-grid single' }, [panel(Q.title, null, [box])]));

    function summary() {
      box.innerHTML = '';
      var right = ids.filter(function (id) { return state.ans[id]; }).length;
      box.appendChild(h('p', { class: 'q-summary', text: 'You answered ' + right + ' of ' + ids.length + ' correctly on the first try.' }));
      var ul = h('ul', { class: 'q-review' });
      ids.forEach(function (id) {
        var q = question(id);
        ul.appendChild(h('li', { class: state.ans[id] ? 'right' : 'wrong' }, [
          h('span', { class: 'mark', 'aria-hidden': 'true', text: state.ans[id] ? '✓' : '✗' }),
          h('span', { class: 'sr', text: state.ans[id] ? 'Correct: ' : 'Incorrect: ' }),
          q.q
        ]));
      });
      box.appendChild(ul);
      if (!state.done[s.id]) complete('Checkpoint finished: ' + right + ' / ' + ids.length + '.', 'good');
      else say('Checkpoint finished: ' + right + ' / ' + ids.length + '.', 'good');
    }

    function settled(id) { return state.ans[id] === 1 || (state.ans[id] === 0 && state.fix[id]); }

    function record(id, right, chosen) {
      state.ans[id] = right ? 1 : 0;
      state.pick[id] = chosen;
      persist();
      reportScore();
      if (!preview) SCORM.recordAnswer(id, typeof chosen === 'number' ? String.fromCharCode(97 + chosen) : String(chosen), typeof chosen === 'number' ? 'a' : 'right', right);
      paintParts();
    }

    function ask(n) {
      var e = seq[n];
      if (e == null) { summary(); return; }
      var rev = /^r:/.test(e), id = rev ? e.slice(2) : e, rk = rev ? s.quiz + ':' + n : null;
      if (rev ? state.rv[rk] : settled(id)) { ask(n + 1); return; }
      var q = question(id);
      box.innerHTML = '';
      box.setAttribute('data-qid', id);
      box.classList.toggle('reviewing', rev);
      say('');
      box.appendChild(h('p', { class: 'q-count', text: rev ? 'Again: you missed this one earlier (not graded this time)' : 'Question ' + (gradedBefore(n) + 1) + ' of ' + ids.length }));
      box.appendChild(h('p', { class: 'q-text', text: q.q }));
      if (q.fig) box.appendChild(h('div', { class: 'q-fig' }, [figure(q.fig)]));
      var next = h('button', { type: 'button', class: 'primary', hidden: true, text: n + 1 < seq.length ? 'Next question →' : 'Finish checkpoint' });
      next.addEventListener('click', function () { ask(n + 1); });
      var why = h('p', { class: 'q-why', hidden: true });
      function fixed() {
        if (rev) { state.rv[rk] = 1; persist(); }
        else if (state.ans[id] === 0 && !state.fix[id]) { state.fix[id] = 1; persist(); }
        why.hidden = false;
        why.textContent = q.why;
        next.hidden = false;
        next.focus({ preventScroll: true });
      }
      if (q.type === 'arrows') return askArrows(q, id, next, why, fixed, n);
      if (q.type === 'build') return askBuild(q, id, next, why, fixed, n);
      askChoice(q, id, next, why, fixed, rk, n);
    }

    /* A graded arrow drawing: the first Check counts; then it is finished
       like any other (Show me after three misses), so nobody opts out. */
    function askArrows(q, id, next, why, fixed, n) {
      var scene = q.scene();
      var pr = progress('q-' + id);
      var tool = Arrows.Tool(scene, { say: say, onCheck: function (r) {
        if (state.ans[id] == null) {
          record(id, r.ok, r.ok ? 'right arrows' : 'wrong arrows');
          if (r.ok) { say('Correct. ' + r.msg, 'good'); tool.done(); fixed(); return; }
          insertReturn(id, n);
          say('Not quite. That drawing counted. ' + r.msg + ' Fix it and check again.', 'bad');
          return;
        }
        if (r.ok) { say('Now you have it. (Your first drawing is the one that counted.)', 'good'); tool.done(); fixed(); return; }
        pr.m = (pr.m || 0) + 1; persist();
        say(r.msg, 'bad');
        if (pr.m >= 3) help.hidden = false;
      } });
      var help = h('button', { type: 'button', class: 'ghostbtn', text: 'Show me', hidden: true });
      var copy = h('div', { class: 'copy-arrows', hidden: true });
      help.addEventListener('click', function () {
        tool.set([]);
        copy.innerHTML = '';
        copy.appendChild(h('div', { class: 'mol-wrap small' }, [Arrows.figure(scene, scene.arrows.map(function (a) { return { from: a.from[0], to: a.to[0] }; }), { label: 'The right curved arrows' })]));
        copy.hidden = false;
        say('These are the right arrows. Draw them yourself, then press Check.', '');
      });
      box.appendChild(tool.node);
      box.appendChild(h('div', { class: 'btnrow' }, [help]));
      box.appendChild(copy);
      box.appendChild(why);
      box.appendChild(h('div', { class: 'btnrow' }, [next]));
      if (state.ans[id] === 0) { say('Your first drawing counted as wrong. Draw the right arrows to go on.', 'bad'); if ((pr.m || 0) >= 3) help.hidden = false; }
    }

    /* A graded product build: the first Check counts, then no opt out. */
    function askBuild(q, id, next, why, fixed, n) {
      var pr = progress('q-' + id);
      var b = Builder.make(alk(q.alk), q.reagent, { say: say, mode: q.mode || 'path', graded: true, onCheck: function (r) {
        if (state.ans[id] == null) {
          record(id, r.ok, r.ok ? 'right product' : r.kind || 'wrong product');
          if (r.ok) { say('Correct. ' + r.msg, 'good'); b.lock(); fixed(); return; }
          insertReturn(id, n);
          say('Not quite. That answer counted. ' + r.msg, 'bad');
          return;
        }
        if (r.ok) { say('Now you have it. (Your first answer is the one that counted.)', 'good'); b.lock(); fixed(); return; }
        pr.m = (pr.m || 0) + 1; persist();
        say(r.msg, 'bad');
        if (pr.m >= 3) b.showMe();
      } });
      box.appendChild(b.node);
      box.appendChild(why);
      box.appendChild(h('div', { class: 'btnrow' }, [next]));
      if (state.ans[id] === 0) say('Your first answer counted as wrong. Build the right product to go on.', 'bad');
    }

    function askChoice(q, id, next, why, fixed, rk, n) {
      /* the first answer: graded (state.ans), or a review's own (state.rv), which counts for nothing */
      function first() { return rk ? state.rv[rk + 'f'] : state.ans[id]; }
      function isSettled() { return rk ? !!state.rv[rk] : settled(id); }
      var redo = first() === 0;
      var order = shuffle(q.choices.map(function (c, i) { return i; }), rng(state.seed ^ hash(id)));
      var figs = typeof q.choices[0] !== 'string';
      var row = h('div', { class: 'q-choices' + (figs ? ' figs' : q.compact ? ' compact' : '') });
      var fb = h('p', { class: 'q-wrong', hidden: true, 'aria-live': 'polite' });
      order.forEach(function (ci, pos) {
        var c = q.choices[ci];
        var letter = String.fromCharCode(65 + pos);
        var b = h('button', { type: 'button', class: 'choice', 'data-choice': ci }, [
          h('span', { class: 'choice-letter', text: letter }),
          typeof c === 'string' ? h('span', { class: 'choice-text', text: c }) : figure(Object.assign({ noName: c.noName !== false, on: stemOf(q) }, c), 'choice-fig')
        ]);
        if (typeof c !== 'string') b.setAttribute('aria-label', 'Choice ' + letter + ': ' + figureText(c));
        b.addEventListener('click', function () { if (first() == null) choose(ci); else retry(ci); });
        row.appendChild(b);
      });
      box.appendChild(row);
      box.appendChild(fb);
      box.appendChild(why);
      /* Graded, so a click only selects; Submit answer grades it. */
      var selCi = null;
      var submit = h('button', { type: 'button', class: 'primary submit-answer', disabled: true, text: 'Submit answer' });
      function choose(ci) {
        if (first() != null) return;
        selCi = ci;
        var nodes = row.querySelectorAll('.choice');
        for (var i = 0; i < nodes.length; i++) {
          var on = +nodes[i].getAttribute('data-choice') === ci;
          nodes[i].classList.toggle('selected', on);
          nodes[i].setAttribute('aria-pressed', on ? 'true' : 'false');
        }
        submit.disabled = false;
      }
      submit.addEventListener('click', function () {
        if (selCi == null || first() != null) return;
        if (submit.parentNode) submit.parentNode.removeChild(submit);
        var nodes = row.querySelectorAll('.choice');
        for (var i = 0; i < nodes.length; i++) { nodes[i].classList.remove('selected'); nodes[i].removeAttribute('aria-pressed'); }
        answer(selCi);
      });
      box.appendChild(h('div', { class: 'btnrow' }, [redo ? null : submit, next]));
      function mark(ci) {
        var nodes = row.querySelectorAll('.choice');
        for (var i = 0; i < nodes.length; i++) if (+nodes[i].getAttribute('data-choice') === ci) {
          nodes[i].classList.add(ci === 0 ? 'right' : 'wrong');
          nodes[i].disabled = true;
        }
      }
      function lockAll() {
        var nodes = row.querySelectorAll('.choice');
        for (var i = 0; i < nodes.length; i++) nodes[i].disabled = true;
      }
      function done2() { lockAll(); fb.hidden = true; fixed(); }
      /* a short lock after a wrong answer (Q.lock ms): read why before trying again */
      function lockFor() {
        if (!Q.lock) return;
        var open = [].slice.call(row.querySelectorAll('.choice')).filter(function (c) { return !c.disabled; });
        open.forEach(function (c) { c.disabled = true; });
        var note = h('p', { class: 'q-lock muted', text: 'Read why first: the other choices open again in a moment.' });
        fb.parentNode.insertBefore(note, fb.nextSibling);
        setTimeout(function () { if (note.parentNode) note.parentNode.removeChild(note); if (!isSettled()) open.forEach(function (c) { c.disabled = false; }); }, Q.lock);
      }
      function wrongText(ci) { return (q.wrong && q.wrong[ci - 1]) || ''; }
      function answer(ci) {
        if (first() != null) return;
        var right = ci === 0;
        if (rk) { state.rv[rk + 'f'] = right ? 1 : 0; state.rv[rk + 'p'] = ci; if (!right) insertReturn(id, n); persist(); }
        else { record(id, right, ci); if (!right) insertReturn(id, n); }
        mark(ci);
        if (right) { say(rk ? 'Right this time.' : 'Correct.', 'good'); done2(); return; }
        fb.hidden = false;
        fb.textContent = wrongText(ci);
        say(rk ? 'Not yet. Read why, then pick the right answer; it will come back once more.' : 'Not quite. That answer counted. Read why, then pick the right answer.', 'bad');
        lockFor();
      }
      function retry(ci) {
        if (isSettled()) return;
        mark(ci);
        if (ci === 0) { say(rk ? 'Now you have it.' : 'Now you have it. (Your first answer is the one that counted.)', 'good'); done2(); return; }
        fb.hidden = false;
        fb.textContent = wrongText(ci);
        say('Not that one either. Read why, then pick again.', 'bad');
        lockFor();
      }
      if (redo) {
        var was = rk ? state.rv[rk + 'p'] : state.pick[id];
        mark(was);
        fb.hidden = false;
        fb.textContent = wrongText(was);
        say('This one counted as wrong. Pick the right answer to go on.', 'bad');
      }
    }
    ask(0);
  };

  /* ---------------------------------------------------------------- results */

  RENDER.results = function () {
    if (!state.fin) {
      state.fin = 1;
      state.done.results = 1;
      state.best = Math.max(state.best || 0, attemptPercent());
      persist();
      if (!preview) { reportScore(); SCORM.markComplete(); }
      paintParts();
    }
    var right = correctCount();
    var pct = Math.round(100 * right / GRADED);
    var best = Math.round(state.best || 0);
    var rows = Object.keys(QZ).map(function (k) {
      var ids = state.draws[k];
      var r = ids.filter(function (id) { return state.ans[id]; }).length;
      return h('tr', null, [h('td', { text: QZ[k].title }), h('td', { class: 'num', text: r + ' / ' + ids.length })]);
    });
    var box = panel(state.att > 1 ? 'Attempt ' + state.att : 'Your score', null, [
      h('p', { class: 'big-score', text: right + ' / ' + GRADED + '  (' + pct + '%)' }),
      h('table', { class: 'ref-table' }, rows),
      state.att > 1 ? h('p', { class: 'best-line', text: 'Best attempt: ' + best + '%' + (best > pct ? '. That is the score the gradebook keeps.' : '') }) : null,
      h('p', { class: 'muted', text: SCORM.isConnected()
        ? 'Your ' + (state.att > 1 ? 'best ' : '') + 'score has been sent to the gradebook and the activity is marked complete.'
        : 'Standalone mode: nothing was sent to a gradebook.' })
    ]);
    /* the words of the questions missed on the first try */
    var missed = {};
    Object.keys(QZ).forEach(function (k) {
      state.draws[k].forEach(function (id) {
        if (state.ans[id] !== 0) return;
        (question(id).words || []).forEach(function (w) { missed[w] = 1; });
      });
    });
    var mw = Object.keys(missed);
    var words = panel('Words to review', mw.length ? 'from the questions you missed' : null, [mw.length
      ? h('div', { class: 'word-review' }, mw.map(function (w) { return wordCard(w, { cls: 'small', recall: true }); }))
      : h('p', { class: 'muted', text: 'None: every question was right the first time.' })]);
    var ideas = panel('Big ideas', null, [h('ul', { class: 'keylist' }, P0.BIG_IDEAS.map(function (t) { return h('li', { text: t }); }))]);
    el.stage.appendChild(h('div', { class: 'grid2' }, [box, ideas]));
    /* a review: the first-try score by topic, and where to go back to */
    Object.keys(QZ).forEach(function (k) {
      var Q = QZ[k];
      if (!Q.strands) return;
      var rows2 = Object.keys(Q.strands).map(function (st) {
        var mine = state.draws[k].filter(function (id) { return question(id).strand === st; });
        var r2 = mine.filter(function (id) { return state.ans[id]; }).length;
        var weak = mine.length && r2 < mine.length;
        return h('tr', { class: weak ? 'weak' : '' }, [h('td', { text: Q.strands[st].label }), h('td', { class: 'num', text: r2 + ' / ' + mine.length }),
          h('td', { text: weak ? Q.strands[st].revisit : 'Right every time' })]);
      });
      el.stage.appendChild(panel('By topic', 'first tries; go back to what you missed', [h('table', { class: 'ref-table topics' }, [h('tr', null, [h('th', { text: 'Topic' }), h('th', { text: 'First try' }), h('th', { text: 'Go back to' })])].concat(rows2))]));
    });
    el.stage.appendChild(words);
    var again = h('button', { type: 'button', class: 'primary', text: 'Start a new attempt' });
    var sure = h('div', { class: 'confirm', hidden: true }, [
      h('p', { text: 'This clears all your answers, arrows and predictions and gives you a new set of checkpoint questions. ' +
                     'Your best score so far (' + Math.max(best, pct) + '%) stays in the gradebook.' }),
      h('div', { class: 'btnrow' }, [
        h('button', { type: 'button', class: 'primary', text: 'Yes, start again', onclick: newAttempt }),
        h('button', { type: 'button', class: 'ghostbtn', text: 'Cancel', onclick: function () { sure.hidden = true; again.hidden = false; again.focus(); } })
      ])
    ]);
    again.addEventListener('click', function () { again.hidden = true; sure.hidden = false; sure.querySelector('.primary').focus(); });
    el.stage.appendChild(panel('Try it again?', null, [
      h('p', { class: 'muted', text: 'You can redo the whole activity with new checkpoint questions. Parts you have already ' +
                                     'reached stay open, so you can jump straight to any of them.' }),
      h('div', { class: 'btnrow' }, [again]),
      sure
    ]));
    say('Activity complete.', 'good');
  };

  /* --------------------------------------------------------- drawers */

  function buildReference() {
    el.chartBody.appendChild(Chart.table(C.mod));
    el.vocabBody.appendChild(Words.glossary(C.mod));
    el.cardsBody.appendChild(Chart.cards(C.mod));
  }

  /* ------------------------------------------------------------------ boot */

  function showIntro() {
    var I = P0.INTRO;
    var box = h('div', { class: 'screen-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'introTitle' }, [
      h('h2', { id: 'introTitle', text: I.title }),
      h('p', { text: I.lead }),
      h('ul', { class: 'screen-list' }, I.parts.map(function (t) { return h('li', { text: t }); })),
      h('div', { class: 'prereq' }, [h('p', { class: 'prereq-head', text: 'Before you start, you should know:' }),
        h('ul', null, P0.PREREQS.map(function (t) { return h('li', { text: t }); }))]),
      h('p', { text: 'Predictions, arrows and builds are never graded, so try things. The checkpoints are graded: your ' +
                     'first answer to each question counts. About ' + C.minutes + ' minutes. Your progress is saved if you leave.' }),
      h('p', { class: 'screen-note', text: 'Everything works with a mouse, a touch screen or the keyboard (Tab and Enter; the ' +
                                            'arrow keys turn a 3D model).' })
    ]);
    var go = h('button', { type: 'button', class: 'primary', text: state.max > 0 ? 'Continue where you left off' : 'Start' });
    box.appendChild(go);
    el.screen.innerHTML = '';
    el.screen.appendChild(box);
    el.screen.hidden = false;
    go.addEventListener('click', function () { el.screen.hidden = true; goTo(state.step); });
    go.focus();
  }

  function start() {
    ['parts', 'stepTitle', 'counter', 'instructions', 'stage', 'feedback', 'next', 'back', 'nextTop', 'backTop',
     'score', 'lms', 'screen', 'chartBody', 'vocabBody', 'cardsBody'].forEach(function (id) { el[id] = $(id); });
    buildReference();

    var connected = SCORM.init();
    el.lms.textContent = connected ? 'Connected to the LMS' : 'Standalone: no LMS detected';
    el.lms.className = 'lms ' + (connected ? 'on' : 'off');

    var params = new URLSearchParams(location.search);
    var jump = params.get('step');
    if (jump != null) {
      preview = true;
      state = newState();
      state.max = STEPS.length - 1;
      var idx = /^\d+$/.test(jump) ? +jump - 1 : stepIndex(jump);
      state.step = Math.max(0, Math.min(STEPS.length - 1, idx < 0 ? 0 : idx));
      if (params.has('all')) {
        /* teacher link: every question of the pools */
        Object.keys(QZ).forEach(function (k) { state.draws[k] = QZ[k].pool.map(function (q) { return q.id; }); });
      }
    } else {
      state = restore(SCORM.loadState()) || newState();
      persist();
    }

    [el.next, el.nextTop].forEach(function (b) { b.addEventListener('click', function () { goTo(state.step + 1); }); });
    [el.back, el.backTop].forEach(function (b) { b.addEventListener('click', function () { goTo(state.step - 1); }); });

    if (preview) { goTo(state.step); return; }
    paintParts();
    showIntro();
  }

  /* Everything the step files need. */
  var U = {
    h: h, say: say, panel: panel, capFirst: capFirst, predictCard: predictCard, predictPanel: predictPanel, reveal: reveal, verdict: verdict,
    chipRow: chipRow, def: def, molCard: molCard, productCard: productCard, rxn: rxn, slider: slider, viewerBox: viewerBox, energyBox: energyBox,
    arrowBox: arrowBox, playBox: playBox, chainBox: chainBox, choiceRow: choiceRow, showArea: showArea, shuffle: shuffle, rng: rng, hash: hash,
    figure: figure, figureText: figureText, wordCard: wordCard, piecesCard: piecesCard, pieceRef: pieceRef, sayBack: sayBack, frame: frame, reagentOf: reagentOf,
    startMol: startMol, keyText: keyText, reactPick: reactPick,
    complete: complete, progress: progress, persist: persist,
    stage: function () { return el.stage; },
    seed: function () { return state.seed; },
    isDone: function (id) { return !!state.done[id]; },
    reduceMotion: reduceMotion
  };

  return { start: start, SCHEMA: SCHEMA, STEPS: STEPS, GRADED: GRADED, QZ: QZ, PREDICT: PREDICT, RENDER: RENDER, U: U,
           figure: figure, question: question };
})();

document.addEventListener('DOMContentLoaded', App.start);
