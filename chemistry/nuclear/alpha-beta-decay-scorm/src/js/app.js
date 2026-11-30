/* app.js: the steps, their order, saving, scoring.
 *
 * Part 1 reviews the atom (protons, neutrons, electrons; the protons decide
 * the element). Parts 2 and 3 are alpha and beta decay: predict, watch, then
 * write the equation (worked, faded, alone), and checkpoint 1. Part 4 mixes
 * them: alpha or beta, missing pieces, the uranium-238 chain. Part 5 is
 * graded: 4 questions and 10 equations. Graded choices are selected and then
 * submitted; the first Submit counts, and a wrong answer is put right before
 * Next. On an equation the first Submit counts three items (mass number,
 * atomic number, symbol); three equations end with a count (one item).
 *
 * Score = items right the first time / all graded items, sent as
 * cmi.core.score.raw (0 to 100) after every item, with one cmi.interactions
 * record each. Retakes give new questions and equations; the gradebook keeps
 * the best.
 */
var App = (function () {
  'use strict';

  /* Bump whenever the steps, the pools or the isotopes change: a save from an
     older release is then discarded. */
  var SCHEMA = 2;

  var h = UI.h;
  var L = Gen.LESSON;
  function run(keys, mode, extra) {
    return keys.map(function (k, i) {
      var o = { parent: k, mode: mode, unknown: 'd' };
      if (i === 0) o.worked = true; else if (i === 1) o.given = ['A'];
      return o;
    });
  }
  var BUILD_A = run(L.alphaBuild, 'a'), BUILD_B = run(L.betaBuild, 'b');
  var BACK = L.backwards.map(function (b, i) { var o = { parent: b.parent, mode: b.mode, unknown: b.unknown }; if (i === 0) o.given = ['A']; return o; });

  var PARTS = ['The atom', 'Alpha decay', 'Beta decay', 'Mixed and backwards', 'Graded', 'Results'];
  var STEPS = [
    { id: 'review', part: 1, kind: 'review', title: 'Protons, neutrons and electrons',
      text: 'Review: read each nuclear symbol and count. The first card is worked for you, the second gives the protons. Not graded.' },
    { id: 'identity', part: 1, kind: 'identity', title: 'The protons decide the element',
      text: 'Each nucleus is drawn with its counts. Write its nuclear symbol: type the symbol or tap it on the periodic table. Not graded.' },
    { id: 'watchA', part: 2, kind: 'watchA', title: 'Watch alpha decay',
      text: 'A radioactive nucleus is unstable: it changes by giving off a particle. Predict first, then press Play.' },
    { id: 'buildA', part: 2, kind: 'buildA', title: 'Write alpha decay',
      text: 'A nuclear equation: parent → daughter + particle. The mass numbers add up and the atomic numbers add up. The first is worked for you (press Play), then less help each time. Not graded.' },
    { id: 'watchB', part: 3, kind: 'watchB', title: 'Watch beta decay',
      text: 'Predict first, then press Play.' },
    { id: 'buildB', part: 3, kind: 'buildB', title: 'Write beta decay',
      text: 'The same two rows. The bottom number of ⁰₋₁β is −1, so the atomic number goes UP by one. Not graded.' },
    { id: 'quizA', part: 3, kind: 'quizA', title: 'Checkpoint 1',
      text: Gen.QUIZ + ' graded questions on alpha and beta decay. Click a choice to select it, then press Submit answer. Your first Submit counts; a wrong answer is put right before you go on.' },
    { id: 'which', part: 4, kind: 'which', title: 'Alpha or beta?',
      text: 'Compare the parent and the daughter: what happened to each number? Not graded.' },
    { id: 'backwards', part: 4, kind: 'backwards', title: 'Missing pieces',
      text: 'Now the parent or the particle is missing. The same two rows add up: parent = daughter + particle. Not graded.' },
    { id: 'chain', part: 4, kind: 'chain', title: 'The uranium-238 chain',
      text: 'Uranium-238 decays, then its daughter decays, and so on. Build six links: each daughter is the next parent. Then count the decays from the first and last alone. Not graded.' },
    { id: 'quizF', part: 5, kind: 'quizF', title: 'Graded questions',
      text: Gen.QUIZ + ' questions on everything so far, the atom included. Select, then Submit answer. Your first Submit counts.' },
    { id: 'set', part: 5, kind: 'set', title: 'Graded equations',
      text: Gen.COUNT + ' equations, none from the lesson. Your first Submit on each counts: the mass number, the atomic number and the symbol are a point each. Three end with a count.' },
    { id: 'results', part: 6, kind: 'results', title: 'Results', text: '' }
  ];

  var VOCAB = [
    ['Nucleus', 'the centre of the atom: its protons and neutrons.'],
    ['Atomic number', 'the number of protons (bottom number). It decides the element.'],
    ['Mass number', 'protons + neutrons (top number).'],
    ['Isotope', 'atoms of one element with different numbers of neutrons, named by mass number: carbon-14.'],
    ['Ion', 'an atom with a charge: 2+ has lost 2 electrons, 1− has gained 1.'],
    ['Radioactive', 'an unstable nucleus that gives off a particle to become more stable (it decays).'],
    ['Parent', 'the isotope that decays.'],
    ['Daughter', 'the isotope the parent becomes.'],
    ['Alpha particle', '2 protons and 2 neutrons, ⁴₂He (also written ⁴₂α).'],
    ['Beta particle', 'an electron given off by the nucleus, ⁰₋₁β. A neutron becomes a proton.'],
    ['Nuclear equation', 'parent → daughter + particle. Mass numbers add up; atomic numbers add up.']
  ];

  var el = {};
  var state = null;
  var ctl = null;
  var preview = false;

  function $(id) { return document.getElementById(id); }
  function say(text, kind) {
    el.feedback.textContent = text || '';
    el.feedback.className = 'feedback' + (kind ? ' ' + kind : '');
  }
  function stepIndex(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return i; return -1; }
  function panel(title, hint, kids) {
    return h('section', { class: 'panel' }, [
      h('div', { class: 'panel-head' }, [h('h3', { text: title }), hint ? h('span', { class: 'hint', text: hint }) : null])
    ].concat(kids || []));
  }

  /* ------------------------------------------------------------------ state */

  function newState() {
    return { v: SCHEMA, seed: Math.floor(Math.random() * 1e9), step: 0, max: 0, done: {}, d: {}, qa: { a: [] }, qf: { a: [] }, p: [], view: 0, fin: 0, best: 0, att: 1 };
  }
  function restore(saved) {
    if (!saved || saved.v !== SCHEMA || typeof saved.seed !== 'number' || !Array.isArray(saved.p) || !saved.qa || !saved.qf) return null;
    saved.done = saved.done || {}; saved.d = saved.d || {};
    saved.qa.a = saved.qa.a || []; saved.qf.a = saved.qf.a || [];
    return saved;
  }
  function problems() { return Gen.set(state.seed); }
  function questions(which) { return Gen.quiz(state.seed, which); }

  /* SCORM 1.2 keeps at most 4096 characters. If the save would pass 3900, the details of the oldest finished
     lesson steps are left out of it (the step stays done; going back to it later starts it fresh). The graded
     work and the current step are always kept. */
  function persist() {
    if (preview) return;
    var snap = state;
    if (JSON.stringify(state).length > 3900) {
      snap = JSON.parse(JSON.stringify(state));
      for (var i = 0; i < STEPS.length && JSON.stringify(snap).length > 3900; i++) {
        var id = STEPS[i].id;
        if (snap.d[id] && state.done[id] && i !== state.step) delete snap.d[id];
      }
    }
    SCORM.saveState(snap);
  }

  function itemsOf(p) { return 3 + (p.follow ? 1 : 0); }
  function totalItems() { return 2 * Gen.QUIZ + problems().reduce(function (t, p) { return t + itemsOf(p); }, 0); }
  function rightQ(st) { return st.a.filter(function (a) { return a && a.ok; }).length; }
  function rightOf(i) {
    var w = state.p[i], n = 0;
    if (w && w.g) n += (w.g.A || 0) + (w.g.Z || 0) + (w.g.S || 0);
    if (w && w.fg) n += 1;
    return n;
  }
  function rightEq() { var n = 0; for (var i = 0; i < Gen.COUNT; i++) n += rightOf(i); return n; }
  function rightItems() { return rightQ(state.qa) + rightQ(state.qf) + rightEq(); }
  function qDone(st) { for (var i = 0; i < Gen.QUIZ; i++) if (!(st.a[i] && st.a[i].r)) return false; return true; }
  function solved(i) { var w = state.p[i], p = problems()[i]; return !!w && !!w.r && (!p.follow || !!w.fr); }
  function solvedCount() { var n = 0; for (var i = 0; i < Gen.COUNT; i++) if (solved(i)) n++; return n; }
  function current() { for (var i = 0; i < Gen.COUNT; i++) if (!solved(i)) return i; return Gen.COUNT; }
  function clean(i) { return rightOf(i) === itemsOf(problems()[i]); }
  function attemptPercent() { return 100 * rightItems() / totalItems(); }
  function reportScore() { if (!preview) SCORM.setScore(Math.max(state.best || 0, attemptPercent())); }

  function newAttempt() {
    var keep = { best: Math.max(state.best || 0, state.fin ? attemptPercent() : 0), att: (state.att || 1) + 1, max: state.max };
    state = newState();
    state.best = keep.best; state.att = keep.att; state.max = keep.max;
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
    nav('next', 'disabled', state.step >= STEPS.length - 1);
    paintParts();
    if (msg) say(msg, kind || 'good');
  }

  /* ----------------------------------------------------------------- chrome */

  function paintParts() {
    el.parts.innerHTML = '';
    var cur = STEPS[state.step].part;
    PARTS.forEach(function (name, k) {
      var n = k + 1, first = -1;
      for (var i = 0; i < STEPS.length; i++) if (STEPS[i].part === n) { first = i; break; }
      var open = first >= 0 && first <= state.max;
      el.parts.appendChild(h('button', {
        type: 'button', class: 'tab' + (n === cur ? ' current' : '') + (open ? '' : ' locked'), disabled: !open,
        'aria-current': n === cur ? 'step' : null, onclick: function () { if (open) goTo(first); }
      }, [n < PARTS.length ? n + '  ' + name : name]));
    });
    el.score.textContent = 'Score: ' + rightItems() + ' / ' + totalItems() + (state.att > 1 ? '  ·  best ' + Math.round(state.best || 0) + '%' : '');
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
    Nuc.setRich(el.instructions, s.text || '');
    el.instructions.hidden = !s.text;
    el.stage.innerHTML = '';
    say('');
    nav('back', 'disabled', i === 0);
    nav('next', 'disabled', !(state.done[s.id] || i < state.max) || i >= STEPS.length - 1);
    paintParts();
    RENDER[s.kind](s);
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------ renderers */

  var RENDER = {};
  function cbFor() { return { save: persist, say: say, complete: function (msg, kind) { complete(msg, kind); } }; }
  function lesson(name, fn) {
    RENDER[name] = function (s) {
      var st = state.d[s.id] || (state.d[s.id] = {});
      var r = fn(el.stage, st, cbFor());
      ctl = r;
      if (r && r.done && !state.done[s.id]) complete();
      if (state.done[s.id]) nav('next', 'disabled', false);
    };
  }
  lesson('review', Steps.review);
  lesson('identity', Steps.identity);
  lesson('watchA', Steps.watchA);
  lesson('watchB', Steps.watchB);
  lesson('buildA', Steps.builds(BUILD_A));
  lesson('buildB', Steps.builds(BUILD_B));
  lesson('which', Steps.which);
  lesson('backwards', Steps.builds(BACK));
  lesson('chain', Steps.chain);

  /* ---- graded choice questions */
  function quizStep(which, st, lastLabel, title) {
    var qs = questions(which), id = STEPS[state.step].id;
    ctl = Steps.quiz(el.stage, qs, st, {
      save: function () { persist(); if (qDone(st) && !state.done[id]) complete(); },
      answer: function (i, ok, q, picked) {
        if (!preview) SCORM.recordAnswer(which.toLowerCase() + '-' + q.id, picked, q.choices[q.right], !!ok);
        persist();
        reportScore();
        paintParts();
      },
      finish: function () { if (qDone(st)) { complete(); goTo(state.step + 1); } }
    }, { lastLabel: lastLabel, title: title });
    if (qDone(st)) nav('next', 'disabled', false);
  }
  RENDER.quizA = function () { quizStep('A', state.qa, 'On to Part 4 →', 'Checkpoint question'); };
  RENDER.quizF = function () { quizStep('F', state.qf, 'On to the equations →', 'Question'); };

  /* ---- graded equations */
  function mark(i) { return solved(i) ? (clean(i) ? '★' : '✓') : ''; }
  RENDER.set = function () {
    var list = problems();
    var cur = current();
    var view = Math.min(state.view != null ? state.view : cur, cur, Gen.COUNT - 1);
    state.view = view;
    var strip = h('nav', { class: 'pstrip', 'aria-label': 'Equations' });
    list.forEach(function (p, i) {
      var r = solved(i);
      var what = r ? (clean(i) ? 'every part right the first time' : 'finished after a miss') : i === cur ? 'current' : 'not reached';
      strip.appendChild(h('button', {
        type: 'button', class: 'pnum' + (r ? (clean(i) ? ' first' : ' right') : '') + (i === view ? ' on' : ''),
        disabled: i > cur, 'aria-label': 'Equation ' + (i + 1) + ': ' + what, 'aria-current': i === view ? 'true' : null,
        title: what, onclick: function () { state.view = i; goTo(state.step); }
      }, [String(i + 1) + mark(i)]));
    });
    el.stage.appendChild(strip);
    el.counter.textContent = 'Equation ' + (view + 1) + ' of ' + Gen.COUNT + '  ·  step ' + (state.step + 1) + ' of ' + STEPS.length;
    var p = list[view];
    var work = state.p[view] || (state.p[view] = {});
    var last = view === Gen.COUNT - 1;
    var ask = { d: 'Write the daughter.', p: 'Work backwards: write the parent.', x: 'Write the particle.' }[p.unknown];
    el.stage.appendChild(h('div', { class: 'card-tag' }, [h('b', { text: 'Equation ' + (view + 1) + ': ' }), Nuc.get(p.parent).mode === 'a' && p.unknown !== 'x' ? 'alpha decay. ' : p.unknown !== 'x' ? 'beta decay. ' : '', ask]));
    ctl = Builder.create(el.stage, p, work, {
      graded: true, onSave: persist,
      onItem: function (k, right, typed, want) {
        if (!preview) SCORM.recordAnswer(p.id + '-' + k, typed, want, right);
        persist();
        reportScore();
        paintParts();
      },
      onDone: function () {
        persist();
        var m = strip.children[view];
        if (m) { m.className = 'pnum on' + (clean(view) ? ' first' : ' right'); m.textContent = String(view + 1) + mark(view); }
        if (strip.children[view + 1]) strip.children[view + 1].disabled = false;
        if (solvedCount() >= Gen.COUNT) complete();
      },
      next: { label: last ? 'See your results →' : 'Next equation →', onClick: function () {
        if (last) { if (solvedCount() >= Gen.COUNT) goTo(state.step + 1); return; }
        state.view = view + 1;
        goTo(state.step);
      } }
    });
    if (solvedCount() >= Gen.COUNT) nav('next', 'disabled', false);
  };

  /* ---- results */
  RENDER.results = function () {
    if (!state.fin) {
      state.fin = 1;
      state.done.results = 1;
      state.best = Math.max(state.best || 0, attemptPercent());
      persist();
      if (!preview) { reportScore(); SCORM.markComplete(); }
      paintParts();
    }
    var list = problems(), total = totalItems();
    var right = rightItems(), pct = Math.round(100 * right / total), best = Math.round(state.best || 0);
    var part = function (k) { var ok = 0; list.forEach(function (p, i) { var w = state.p[i]; if (w && w.g && w.g[k]) ok++; }); return ok + ' / ' + list.length; };
    var follows = list.filter(function (p) { return p.follow; }).length;
    var fok = list.filter(function (p, i) { return p.follow && state.p[i] && state.p[i].fg; }).length;
    var box = panel(state.att > 1 ? 'Attempt ' + state.att : 'Your score', null, [
      h('p', { class: 'big-score', text: right + ' / ' + total + '  (' + pct + '%)' }),
      h('table', { class: 'ref-table' }, [
        h('tr', null, [h('td', { text: 'Checkpoint 1, right on the first Submit' }), h('td', { class: 'num', text: rightQ(state.qa) + ' / ' + Gen.QUIZ })]),
        h('tr', null, [h('td', { text: 'Graded questions, right on the first Submit' }), h('td', { class: 'num', text: rightQ(state.qf) + ' / ' + Gen.QUIZ })]),
        h('tr', null, [h('td', { text: 'Mass numbers' }), h('td', { class: 'num', text: part('A') })]),
        h('tr', null, [h('td', { text: 'Atomic numbers' }), h('td', { class: 'num', text: part('Z') })]),
        h('tr', null, [h('td', { text: 'Symbols' }), h('td', { class: 'num', text: part('S') })]),
        h('tr', null, [h('td', { text: 'Counts (neutrons or electrons)' }), h('td', { class: 'num', text: fok + ' / ' + follows })])
      ]),
      state.att > 1 ? h('p', { class: 'best-line', text: 'Best attempt: ' + best + '%' + (best > pct ? '. That is the score the gradebook keeps.' : '') }) : null,
      h('p', { class: 'muted', text: SCORM.isConnected()
        ? 'Your ' + (state.att > 1 ? 'best ' : '') + 'score has been sent to the gradebook and the activity is marked complete.'
        : 'Standalone mode: nothing was sent to a gradebook.' })
    ]);
    var ideas = [
      'Protons = atomic number (bottom). Neutrons = mass number (top) − atomic number. Electrons = protons in a neutral atom; a charge changes only the electrons.',
      'The atomic number decides the element: change the protons and the element changes.',
      'In a nuclear equation, parent → daughter + particle: the mass numbers add up and the atomic numbers add up.',
      'Alpha decay gives off ⁴₂He: mass number down 4, atomic number down 2.',
      'Beta decay gives off ⁰₋₁β: a neutron becomes a proton, so the mass number stays the same and the atomic number goes up 1.',
      'Working backwards, add: the parent is the daughter plus the particle.'
    ];
    el.stage.appendChild(h('div', { class: 'grid2' }, [box, panel('Big ideas', null, [h('ul', { class: 'keylist' }, ideas.map(function (t) { return h('li', null, Nuc.rich(t)); }))])]));
    el.stage.appendChild(panel('Your equations', '★ every part right the first time', [h('ol', { class: 'q-review' }, list.map(function (p, i) {
      var w = state.p[i] || {};
      var parts = ['A', 'Z', 'S'].map(function (k) { return Builder.NAMES[k] + ' ' + (w.g && w.g[k] ? '★' : '✓'); });
      if (p.follow) parts.push((p.follow === 'n' ? 'neutrons' : 'electrons') + ' ' + (w.fg ? '★' : '✓'));
      return h('li', { class: clean(i) ? 'right' : 'wrong' }, [
        h('span', { class: 'mark', text: clean(i) ? '★' : '✓' }),
        h('div', { class: 'review-body' }, [h('b', { class: 'eq-line' }, Nuc.rich(Builder.text(p))),
          h('span', { class: 'muted', text: '  ' + parts.join(', ') }),
          h('p', { class: 'muted', text: Builder.explain(p) + (p.follow ? ' ' + Builder.followText(p) + ' ' + Builder.followWant(p) + '.' : '') })])
      ]);
    }))]));
    var qlist = [['Checkpoint 1', questions('A'), state.qa], ['Graded questions', questions('F'), state.qf]];
    qlist.forEach(function (x) {
      el.stage.appendChild(panel(x[0], null, [h('ol', { class: 'q-review' }, x[1].map(function (q, i) {
        var a = x[2].a[i] || {};
        return h('li', { class: a.ok ? 'right' : 'wrong' }, [
          h('span', { class: 'mark', text: a.ok ? '★' : '✗' }),
          h('div', { class: 'review-body' }, [
            h('span', null, Nuc.rich(q.stem + ' ').concat([h('b', null, Nuc.rich(q.choices[q.right]))])),
            h('details', null, [h('summary', { text: 'Why' }), h('p', { class: 'muted' }, Nuc.rich(q.why))])
          ])
        ]);
      }))]));
    });
    var again = h('button', { type: 'button', class: 'primary', text: 'Start a new attempt' });
    var sure = h('div', { class: 'confirm', hidden: true }, [
      h('p', { text: 'This gives you new questions and ' + Gen.COUNT + ' new equations. Your best score so far (' + Math.max(best, pct) + '%) stays in the gradebook.' }),
      h('div', { class: 'btnrow' }, [
        h('button', { type: 'button', class: 'primary', text: 'Yes, start again', onclick: newAttempt }),
        h('button', { type: 'button', class: 'ghostbtn', text: 'Cancel', onclick: function () { sure.hidden = true; again.hidden = false; again.focus(); } })
      ])
    ]);
    again.addEventListener('click', function () { again.hidden = true; sure.hidden = false; sure.querySelector('.primary').focus(); });
    el.stage.appendChild(panel('Try it again?', null, [
      h('p', { class: 'muted', text: 'You can redo the activity with new questions and equations. Parts you have already reached stay open.' }),
      h('div', { class: 'btnrow' }, [again]), sure]));
    say('Activity complete.', 'good');
  };

  /* ------------------------------------------------------------------ boot */

  function vocabPanel() {
    var dl = h('dl', { class: 'vocab' }, [].concat.apply([], VOCAB.map(function (x) { return [h('dt', { text: x[0] }), h('dd', null, Nuc.rich(x[1]))]; })));
    var box = h('section', { class: 'panel vocab-panel', id: 'vocabPanel', hidden: true, 'aria-label': 'Vocabulary' }, [
      h('div', { class: 'panel-head' }, [h('h3', { text: 'Vocabulary' }), h('button', { type: 'button', class: 'mini', text: 'Close', onclick: function () { toggleVocab(false); } })]), dl]);
    el.parts.parentNode.insertBefore(box, el.parts.nextSibling);
    el.vocabBox = box;
  }
  function toggleVocab(on) {
    el.vocabBox.hidden = !on;
    el.vocab.setAttribute('aria-expanded', on ? 'true' : 'false');
  }

  function showIntro() {
    var box = h('div', { class: 'screen-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'introTitle' }, [
      h('h2', { id: 'introTitle', text: document.title }),
      h('p', { text: 'Some nuclei are radioactive: they change into a new element by giving off a particle. You will watch it happen, then write it as a nuclear equation:' }),
      h('ul', { class: 'screen-list' }, [
        h('li', null, [h('b', { text: 'Alpha decay: ' })].concat(Nuc.rich('the nucleus gives off ⁴₂He, 2 protons and 2 neutrons.'))),
        h('li', null, [h('b', { text: 'Beta decay: ' })].concat(Nuc.rich('a neutron becomes a proton and the nucleus gives off ⁰₋₁β, an electron.')))
      ]),
      h('p', { text: 'You need: nuclear symbols (mass number on top, atomic number on the bottom) and finding an element on the periodic table by its atomic number. Part 1 reviews protons, neutrons and electrons first.' }),
      h('p', { text: 'The lesson is not graded except checkpoint 1. Then ' + Gen.QUIZ + ' graded questions and ' + Gen.COUNT + ' graded equations: your first answer counts. About ' + CONFIG.minutes +
                     ' minutes. Your progress is saved if you leave.' }),
      h('p', { class: 'screen-note', text: 'Everything works with a mouse, a touch screen or the keyboard (Tab between boxes and buttons, Enter to check).' })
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
     'score', 'lms', 'screen', 'vocab'].forEach(function (id) { el[id] = $(id); });
    vocabPanel();
    el.vocab.addEventListener('click', function () { toggleVocab(el.vocabBox.hidden); });
    var connected = SCORM.init();
    el.lms.textContent = connected ? 'Connected to the LMS' : 'Standalone: no LMS detected';
    el.lms.className = 'lms ' + (connected ? 'on' : 'off');
    var params = new URLSearchParams(location.search);
    var jump = params.get('step');
    if (jump != null) {
      preview = true;
      state = newState();
      if (params.get('seed')) state.seed = +params.get('seed');
      state.max = STEPS.length - 1;
      var idx = /^\d+$/.test(jump) ? +jump - 1 : stepIndex(jump);
      state.step = Math.max(0, Math.min(STEPS.length - 1, idx < 0 ? 0 : idx));
      if (params.get('problem')) {
        state.view = Math.max(0, Math.min(Gen.COUNT - 1, +params.get('problem') - 1));
        for (var k = 0; k < state.view; k++) state.p[k] = { r: 1, fr: 1, g: { A: 1, Z: 1, S: 1 }, fg: 1 };
        if (params.get('done') != null) state.p[state.view] = { r: 1, fr: 1, g: { A: 1, Z: 1, S: 1 }, fg: 1 };
      }
    } else {
      state = restore(SCORM.loadState()) || newState();
      state.view = null;
      persist();
    }
    [el.next, el.nextTop].forEach(function (b) { b.addEventListener('click', function () { goTo(state.step + 1); }); });
    [el.back, el.backTop].forEach(function (b) { b.addEventListener('click', function () { goTo(state.step - 1); }); });
    if (preview) { goTo(state.step); return; }
    paintParts();
    showIntro();
  }

  return { start: start, SCHEMA: SCHEMA, STEPS: STEPS, PARTS: PARTS, BUILD_A: BUILD_A, BUILD_B: BUILD_B, BACK: BACK,
           problems: function () { return problems(); }, questions: function (w) { return questions(w); }, totalItems: totalItems,
           state: function () { return state; }, ctl: function () { return ctl; }, rightItems: rightItems };
})();

document.addEventListener('DOMContentLoaded', App.start);
