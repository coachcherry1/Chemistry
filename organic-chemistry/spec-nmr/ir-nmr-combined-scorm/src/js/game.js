/* game.js: the activity. Opening screen, a warm-up from memory, a worked
 * example, then four levels that take the help away a piece at a time:
 *
 *   1  Read both spectra       named and drawn; label the IR bands and the
 *                              NMR signals; the case file fills itself in
 *   2  Which isomer?           the case file (practice), then pick from three
 *   3  Build the case          the case file from memory, then pick from four
 *   4  Deduce the structure    the case file, then put the pieces together
 *
 * Graded (the first try counts): the pick in Level 2, every answer in
 * Levels 3 and 4. A wrong answer is struck out with its own reason and the
 * student answers again, so every problem ends right. Score = first-try
 * right / graded, 0 to 100, to cmi.core.score.raw; the best is kept.
 */

var Game = (function () {
  'use strict';

  var SCHEMA = 1;
  var PER = { 1: 2, 2: 3, 3: 3, 4: 2 };
  var NAMES = { 1: 'Read both spectra', 2: 'Which isomer?', 3: 'Build the case', 4: 'Deduce the structure' };
  var STEP = { 'label-ir': 2, 'label-nmr': 4, 'class': 2, hcount: 3, pattern: 3, piece: 4, build: 5, pick: 6 };
  var CAT = { 'class': 'ir', hcount: 'h', piece: 'piece', pick: 'pick', build: 'build' };
  var CAT_NAMES = { ir: 'IR and formula: the functional group', h: 'Integration: the H in each signal',
                    piece: 'The piece each signal gives', pick: 'Choosing the compound', build: 'Putting the pieces together' };
  var IR_FAM_TEXT = {
    oh: 'an O–H is broad and rounded, centred near 3300 (or enormously broad from 3300 to 2500 in an acid)',
    nh: 'an N–H is a weak, fairly sharp spike or two near 3300 to 3400',
    ch: 'a C–H stretch sits near 2850 to 3100 (left of 3000 on an sp² carbon)',
    triple: 'a C≡N is sharp and medium near 2250, where almost nothing else absorbs',
    carbonyl: 'a C=O is the strongest, sharpest band between 1650 and 1800',
    cc: 'a ring C=C is a pair of bands near 1600 and 1500'
  };
  var DISTRACT = { ester: ['oh', 'cho'], acid: ['o', 'cho'], ketone: ['cho', 'oh'], aldehyde: ['co', 'oh'],
                   alcohol: ['o', 'co'], ether: ['oh', 'co'], amine1: ['nh', 'oh'], amine2: ['nh2', 'o'],
                   amine3: ['nh', 'nh2'], nitrile: ['nh2', 'co'], halide: ['oh', 'o'], arene: ['ch2', 'o'] };

  var el = {}, state = null, cur = null, sel = null, drag = null, ro = null, lastGeo = {};

  /* ---------------------------------------------------------------- helpers */
  function $(id) { return document.getElementById(id); }
  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rngFor(tag) { return NMRPlot.rng((state.seed ^ hashStr(tag)) >>> 0); }
  function shuffle(a, r) { return Model.shuffle(a, r); }
  function pick(a, r) { return a[Math.floor(r() * a.length)]; }
  function C(id) { return Model.get(id); }
  function lettersIndex(letter) { return 'abcdefghij'.indexOf(letter); }

  /* ------------------------------------------------------------- saving */
  function fresh(seed, best) {
    return { v: SCHEMA, seed: seed, plan: Model.plan(seed), stage: 'intro', level: 0, index: 0, step: 0,
             it: null, tally: {}, best: best == null ? null : best, levelsDone: [], hints: 0, done: false };
  }
  function persist() { SCORM.saveState(state); }

  /* ------------------------------------------------------------ the tally */
  function record(cat, right) {
    var t = state.tally[cat] || (state.tally[cat] = [0, 0]);
    t[1]++; if (right) t[0]++;
  }
  function totals() {
    var r = 0, t = 0;
    Object.keys(state.tally).forEach(function (k) { r += state.tally[k][0]; t += state.tally[k][1]; });
    return { right: r, total: t, pct: t ? Math.round(100 * r / t) : 0 };
  }

  /* ---------------------------------------------------------- header bits */
  function paintTabs() {
    el.tabs.innerHTML = '';
    var items = [['warm', 'Warm-up'], ['worked', 'Worked example'], [1, '1. ' + NAMES[1]], [2, '2. ' + NAMES[2]],
                 [3, '3. ' + NAMES[3]], [4, '4. ' + NAMES[4]], ['results', 'Results']];
    var order = ['intro', 'warm', 'worked', 1, 2, 3, 4, 'results'];
    var now = state.stage === 'warm' ? 'warm' : state.stage === 'worked' ? 'worked'
            : state.stage === 'results' ? 'results' : state.stage === 'intro' ? 'intro' : state.level;
    items.forEach(function (it) {
      var t = make('span', 'tab', it[1]);
      if (it[0] === now) t.className += ' now';
      else if (order.indexOf(it[0]) < order.indexOf(now)) t.className += ' done';
      el.tabs.appendChild(t);
    });
  }
  function paintRoutine(step, doneUpTo) {
    Array.prototype.forEach.call(el.routine.children, function (li) {
      var s = +li.getAttribute('data-step');
      li.className = s === step ? 'now' : s < (doneUpTo || step || 0) ? 'done' : '';
    });
  }
  function paintTally() {
    var t = totals();
    el.tally.textContent = t.total ? 'First try: ' + t.right + ' of ' + t.total : '';
  }
  function setWhere(text) { el.where.textContent = text; }

  function showNext(label, fn) {
    [el.nextBtn, el.nextTop].forEach(function (b) {
      b.hidden = false; b.textContent = label || 'Next';
      b.onclick = fn;
    });
  }
  function hideNext() { el.nextBtn.hidden = true; el.nextTop.hidden = true; }

  function say(text, kind, list) {
    el.feedback.className = 'feedback' + (kind ? ' ' + kind : '');
    el.feedback.innerHTML = '';
    if (!text && !list) return;
    if (text) el.feedback.appendChild(make('div', null, text));
    if (list && list.length) {
      var ul = make('ul');
      list.forEach(function (x) { ul.appendChild(make('li', null, x)); });
      el.feedback.appendChild(ul);
    }
  }

  /* ---------------------------------------------------------- the stage */
  function showStage(on) {
    el.stage.hidden = !on;
    el.screen.hidden = on;
    el.routine.hidden = false;
  }

  function hdiText(c) {
    var h = c.hdi;
    return 'HDI ' + h + ': ' + (h === 0 ? 'no rings or π bonds' : h === 1 ? 'one ring or one π bond (a C=O counts as one)'
      : h === 2 ? 'two rings or π bonds (a C≡N counts as two)' : h + ' rings and π bonds (a benzene ring counts as four)');
  }

  function paintCard(c, named) {
    el.card.innerHTML = '';
    var top = make('div');
    top.appendChild(make('span', 'formula', c.formula));
    top.appendChild(make('span', 'hdi', '  ' + c.H + ' H · HDI ' + c.hdi + (c.hdi === 0 ? ': no rings or π bonds' : c.hdi === 1 ? ': one ring or π bond' : c.hdi < 4 ? ': ' + c.hdi + ' rings or π bonds' : ': look for a benzene ring')));
    el.card.appendChild(top);
    if (named) {
      el.card.appendChild(make('div', 'cname', c.name));
      el.card.appendChild(Structure.render(c.mol, {
        pill: function (i, a) {
          return a.s ? { cls: 'c' + lettersIndex(a.s), badge: a.s } : {};
        }
      }));
    }
  }

  function caseLines(lines) {
    el.casefile.innerHTML = '';
    if (!lines.length) return;
    var ul = make('ul');
    lines.forEach(function (l) {
      var li = make('li');
      li.appendChild(make('b', null, l[0] + ': '));
      li.appendChild(document.createTextNode(l[1]));
      ul.appendChild(li);
    });
    el.casefile.appendChild(ul);
  }

  function drawPlots() {
    if (!cur) return;
    var focus = cur.focus || {};
    lastGeo.ir = IRPlot.draw(el.irCanvas, cur.irSpec, { focus: focus.ir, small: el.irCanvas.clientHeight < 90 });
    lastGeo.nmr = NMRPlot.draw(el.nmrCanvas, cur.nmrSpec, { focus: focus.nmr });
    placeTargets();
  }

  /* -------------------------------------------------- item construction */
  function levelList(lv) { return state.plan['l' + lv]; }

  function buildItem() {
    var lv = state.level, entry = levelList(lv)[state.index], c = C(entry.a);
    var r = rngFor('q' + lv + ':' + c.id);
    var wrongs = (entry.w || []).map(C);
    var qs = [];
    if (lv === 1) qs = [{ kind: 'label-ir' }, { kind: 'label-nmr' }];
    else {
      qs.push(Object.assign(Model.classQuestion(c, wrongs, r), { graded: lv >= 3 }));
      qs.push(Object.assign(Model.hQuestion(c, r), { graded: lv >= 3 }));
      if (lv === 2) qs.push(Object.assign(Model.patternQuestion(c), { graded: false }));
      else c.signals.forEach(function (s) { if (!s.labile) qs.push(Object.assign(Model.pieceQuestion(c, s, r), { graded: true })); });
      qs.push(lv === 4 ? { kind: 'build', graded: true } : { kind: 'pick', graded: true });
    }
    var seed = (state.seed ^ hashStr(c.id + lv)) >>> 0;
    cur = {
      level: lv, c: c, wrongs: wrongs, qs: qs, cands: shuffle([c].concat(wrongs), r).map(function (x) { return x.id; }),
      irSpec: IRPlot.build(c, seed), nmrSpec: NMRPlot.build(c, seed ^ 0x5bd1e995), focus: {}
    };
    if (!state.it) state.it = { q: 0, first: {}, struck: [], placed: [], row: [], checks: 0, done: false };
  }

  function startItem() {
    state.stage = 'item';
    buildItem();
    showStage(true);
    el.stage.classList.toggle('mode-build', false);
    el.assembly.hidden = true;
    el.assembly.innerHTML = '';
    paintTabs(); paintTally();
    setWhere('Level ' + state.level + ': ' + NAMES[state.level] + ' · problem ' + (state.index + 1) + ' of ' + PER[state.level]);
    paintCard(cur.c, state.level === 1);
    el.hintBtn.hidden = state.level < 3;
    el.refBtn.disabled = state.level >= 3;
    el.refBtn.title = state.level >= 3 ? 'The reference is closed in Levels 3 and 4: use Hint' : '';
    renderQuestion();
    persist();
  }

  /* the case file so far: what the questions answered have established */
  function caseSoFar() {
    var c = cur.c, it = state.it, lines = [];
    var upto = it.done ? cur.qs.length : it.q;
    for (var k = 0; k < upto; k++) {
      var q = cur.qs[k];
      if (q.kind === 'label-ir' || q.kind === 'class') lines.push(['IR', CLASSES[c.cls].name + ' (' + CLASSES[c.cls].short + ')']);
      if (q.kind === 'hcount') lines.push(['Integration', c.signals.map(function (s) { return s.num + ': ' + s.nH + 'H'; }).join(', ')]);
      if (q.kind === 'pattern') lines.push(['Pattern', c.patterns.length ? c.patterns.map(Model.patternText).join('; ') : 'none of the three']);
      if (q.kind === 'piece') {
        var s = c.signals[q.signal - 1];
        lines.push(['Piece ' + q.signal, Model.pieceText({ kind: s.kind, label: s.label, count: s.atoms.length, n: s.n, r: s.r })]);
      }
      if (q.kind === 'label-nmr') {
        c.signals.forEach(function (s) { lines.push(['Signal ' + s.num, s.letter + ', ' + s.env + ' (' + s.nH + 'H ' + s.mult + ')']); });
      }
    }
    return lines;
  }

  function renderQuestion() {
    var it = state.it, q = cur.qs[it.q];
    el.work.innerHTML = '';
    say('');
    hideNext();
    caseLines(caseSoFar());
    cur.focus = {};
    el.stage.classList.toggle('mode-pick', !it.done && q.kind === 'pick');
    el.candPanel.hidden = true;
    el.candPanel.innerHTML = '';
    if (it.done) return finishedView();
    paintRoutine(STEP[q.kind]);
    if (q.kind === 'piece') cur.focus.nmr = q.signal;
    clearTargets();
    if (q.kind === 'label-ir' || q.kind === 'label-nmr') renderLabelling(q);
    else if (q.kind === 'pick') renderPick(q);
    else if (q.kind === 'build') renderBuild(q);
    else renderChoice(q);
    drawPlots();
  }

  function gradedTag(q) {
    return q.graded ? make('span', 'graded', 'Graded: your first answer counts') : make('span', 'graded', 'Practice');
  }

  /* a question with text options: graded ones select then Submit answer;
     practice ones answer on the click */
  function renderChoice(q) {
    var it = state.it;
    var head = make('div', 'prompt', q.prompt);
    head.appendChild(make('small', null, ''));
    head.lastChild.appendChild(gradedTag(q));
    el.work.appendChild(head);
    var box = make('div', 'opts'), chosen = null, submit = null;
    q.options.forEach(function (o) {
      var b = make('button', 'opt', o.text);
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      if (it.struck.indexOf(o.id) >= 0) { b.classList.add('struck'); b.disabled = true; }
      b.addEventListener('click', function () {
        if (b.disabled) return;
        if (!q.graded) return judge(o, b);
        Array.prototype.forEach.call(box.children, function (x) { x.classList.remove('selected'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('selected'); b.setAttribute('aria-pressed', 'true');
        chosen = { o: o, b: b };
        submit.disabled = false;
      });
      box.appendChild(b);
    });
    el.work.appendChild(box);
    if (q.graded) {
      submit = make('button', 'submit-answer', 'Submit answer');
      submit.type = 'button';
      submit.disabled = true;
      submit.addEventListener('click', function () { if (chosen) judge(chosen.o, chosen.b); });
      el.work.appendChild(submit);
    }
    function judge(o, b) {
      var first = !(it.q in it.first);
      if (first) {
        it.first[it.q] = o.right ? 1 : 0;
        if (q.graded) record(CAT[q.kind], o.right);
      }
      if (o.right) {
        b.classList.add('right');
        Array.prototype.forEach.call(box.children, function (x) { x.disabled = true; });
        if (submit) submit.remove();
        say(o.why, 'good');
        advanceButton();
      } else {
        b.classList.remove('selected');
        b.classList.add('struck'); b.disabled = true;
        it.struck.push(o.id);
        chosen = null;
        if (submit) submit.disabled = true;
        say(o.why + ' Choose again.', 'bad');
      }
      paintTally();
      persist();
    }
  }

  function advanceButton() {
    var it = state.it;
    var more = it.q + 1 < cur.qs.length;
    var b = make('button', 'primary', more ? 'Continue' : 'Finish this problem');
    b.type = 'button';
    b.addEventListener('click', function () {
      it.q++; it.struck = [];
      if (it.q >= cur.qs.length) it.done = true;
      persist();
      renderQuestion();
    });
    el.work.appendChild(b);
    b.focus({ preventScroll: true });
  }

  /* ------------------------------------------------ picking the compound */
  function renderPick(q) {
    var it = state.it, c = cur.c;
    var head = make('div', 'prompt', cur.level === 2 ? 'Which isomer is it?' : 'The candidates: which one is it?');
    head.appendChild(make('small', null, 'All are ' + c.formula + '. They are on the left, where the IR was: the case file has the IR’s answer. Choose one, then Submit answer. '));
    head.lastChild.appendChild(gradedTag(q));
    el.work.appendChild(head);
    var grid = make('div', 'cands'), chosen = null;
    function reasonOf(w) {
      var v = Model.verdict(c, w);
      return v.ir || 'NMR: ' + v.nmr;
    }
    var submit = make('button', 'submit-answer', 'Submit answer');
    submit.type = 'button'; submit.disabled = true;
    cur.cands.forEach(function (id) {
      var x = C(id), card = make('button', 'cand');
      card.type = 'button';
      card.setAttribute('aria-pressed', 'false');
      card.setAttribute('aria-label', 'Candidate structure ' + (cur.cands.indexOf(id) + 1));
      card.appendChild(Structure.render(x.mol, { alt: 'candidate ' + (cur.cands.indexOf(id) + 1) }));
      card.appendChild(make('span', 'cn', it.struck.indexOf(id) >= 0 ? x.name : ''));
      card.appendChild(make('span', 'why', it.struck.indexOf(id) >= 0 ? reasonOf(x) : ''));
      if (it.struck.indexOf(id) >= 0) { card.classList.add('struck'); card.disabled = true; }
      card.addEventListener('click', function () {
        if (card.disabled) return;
        Array.prototype.forEach.call(grid.children, function (b) { b.classList.remove('selected'); b.setAttribute('aria-pressed', 'false'); });
        card.classList.add('selected'); card.setAttribute('aria-pressed', 'true');
        chosen = { id: id, card: card };
        submit.disabled = false;
      });
      grid.appendChild(card);
    });
    el.candPanel.innerHTML = '';
    el.candPanel.appendChild(grid);
    el.candPanel.hidden = false;
    el.work.appendChild(submit);
    submit.addEventListener('click', function () {
      if (!chosen) return;
      var right = chosen.id === c.id, first = !(it.q in it.first);
      if (first) { it.first[it.q] = right ? 1 : 0; record('pick', right); }
      if (right) {
        chosen.card.classList.add('right');
        chosen.card.querySelector('.cn').textContent = c.name;
        Array.prototype.forEach.call(grid.children, function (b) {
          b.disabled = true;
          var id = cur.cands[Array.prototype.indexOf.call(grid.children, b)];
          if (id === c.id) return;
          b.querySelector('.cn').textContent = C(id).name;
          b.querySelector('.why').textContent = reasonOf(C(id));
        });
        submit.remove();
        var needNmr = cur.wrongs.filter(function (w) { return !Model.irDiffers(c, w); }).map(function (w) { return w.name; });
        say('Yes: ' + c.name + '. Each other card says how you could tell.' +
            (needNmr.length ? ' The IR could not rule out ' + needNmr.join(' or ') + '; only the NMR could.' : ''), 'good');
        advanceButton();
      } else {
        var w = C(chosen.id), v = Model.verdict(c, w);
        chosen.card.classList.remove('selected');
        chosen.card.classList.add('struck'); chosen.card.disabled = true;
        chosen.card.querySelector('.cn').textContent = w.name;
        chosen.card.querySelector('.why').textContent = reasonOf(w);
        it.struck.push(chosen.id);
        chosen = null; submit.disabled = true;
        say('Not ' + w.name + ': ' + (v.ir ? v.ir.replace(/^IR: /, 'the IR says so. ') : 'the IR cannot tell them apart, but the NMR can.') + ' The reason is on its card. Choose again.', 'bad');
      }
      paintTally();
      persist();
    });
  }

  /* --------------------------------------------- Level 1: labelling both */
  var placedKey = function (kind, n) { return kind + n; };

  function irTargets() {
    return cur.irSpec.bands.filter(function (b) { return b.t; });
  }

  function renderLabelling(q) {
    var it = state.it, c = cur.c;
    var irMode = q.kind === 'label-ir';
    var head = make('div', 'prompt', irMode ? 'Label each marked IR band with the bond that made it.' :
      'Drop each lettered group of protons on the signal it gives.');
    head.appendChild(make('small', null, irMode ? 'Drag a label onto a ringed band, or tap the label and then the band. Practice.' :
      'The letters are on the structure above. Drag a letter onto a numbered box, or tap the letter and then the box. Practice.'));
    el.work.appendChild(head);
    var tray = make('div', 'tray');
    tray.id = 'tray';
    if (irMode) {
      Object.keys(IR_FAMILIES).forEach(function (f) {
        if (f === 'cosingle') return;
        var ranges = Object.keys(IR_GROUPS).filter(function (g) { return IR_GROUPS[g].family === f; }).map(function (g) { return IR_GROUPS[g].range; });
        var lo = Math.min.apply(null, ranges.map(function (x) { return +x.split('–')[0]; }));
        var hi = Math.max.apply(null, ranges.map(function (x) { return +x.split('–')[1]; }));
        var t = make('button', 'tile', IR_FAMILIES[f].label);
        t.type = 'button';
        t.appendChild(make('small', null, lo + '–' + hi));
        t.setAttribute('data-tile', f);
        tray.appendChild(t);
      });
    } else {
      c.sets.slice().sort(function (a, b) { return a.letter < b.letter ? -1 : 1; }).forEach(function (s) {
        var t = make('button', 'tile c' + lettersIndex(s.letter), s.letter + '  ' + s.label);
        t.type = 'button';
        t.setAttribute('data-tile', s.letter);
        if (it.placed.indexOf(placedKey('n', s.letter)) >= 0) t.classList.add('used');
        tray.appendChild(t);
      });
    }
    el.work.appendChild(tray);
    bindTray(tray);
  }

  function clearTargets() { el.irOverlay.innerHTML = ''; el.nmrOverlay.innerHTML = ''; }

  function placeTargets() {
    clearTargets();
    if (!cur || state.stage !== 'item') return;
    var it = state.it, q = cur.qs[it.q];
    if (!q) return;
    if (q.kind === 'label-ir' && lastGeo.ir) {
      var rect = lastGeo.ir, prev = [];
      irTargets().slice().sort(function (a, b) { return b.c - a.c; }).forEach(function (b) {
        var x = IRPlot.xOfV(b.c, rect), y = rect.y + 14;
        prev.forEach(function (p) { if (Math.abs(p.x - x) < 30 && Math.abs(p.y - y) < 20) y = p.y + 28; });
        prev.push({ x: x, y: y });
        var key = placedKey('i', b.g), done = it.placed.indexOf(key) >= 0;
        var t = make('button', 'target' + (done ? ' placed' : ''), done ? IR_FAMILIES[IR_GROUPS[b.g].family].label : '');
        t.type = 'button';
        t.style.left = x + 'px'; t.style.top = y + 'px';
        t.setAttribute('data-target', 'i:' + b.g);
        t.setAttribute('aria-label', 'IR band near ' + Math.round(b.c) + ' cm⁻¹' + (done ? ', labelled ' + IR_GROUPS[b.g].label : ''));
        el.irOverlay.appendChild(t);
      });
    }
    if (q.kind === 'label-nmr' && lastGeo.nmr) {
      lastGeo.nmr.boxes.forEach(function (bx) {
        var s = bx.sig.set, done = it.placed.indexOf(placedKey('n', s.letter)) >= 0;
        var t = make('button', 'target box' + (done ? ' placed' : ''));
        t.type = 'button';
        t.style.left = bx.x + 'px'; t.style.top = bx.y + 'px'; t.style.width = bx.w + 'px'; t.style.height = bx.h + 'px';
        t.setAttribute('data-target', 'n:' + bx.num);
        t.setAttribute('aria-label', 'Signal ' + bx.num + ' at δ ' + bx.sig.d.toFixed(2) + (done ? ', labelled ' + s.letter : ''));
        if (done) { var l = make('span', 'lbl c' + lettersIndex(s.letter), s.letter); l.style.background = 'var(--c)'; t.appendChild(l); }
        el.nmrOverlay.appendChild(t);
      });
    }
  }

  function dropOn(target, tile) {
    var it = state.it, c = cur.c, parts = target.split(':');
    if (parts[0] === 'i') {
      var gid = parts[1], fam = IR_GROUPS[gid].family, key = placedKey('i', gid);
      if (it.placed.indexOf(key) >= 0) return;
      var band = irTargets().filter(function (b) { return b.g === gid; })[0];
      if (tile === fam) {
        it.placed.push(key);
        say('Yes: ' + IR_GROUPS[gid].label + ' near ' + Math.round(band.c) + ' cm⁻¹. ' + IR_GROUPS[gid].hint, 'good');
      } else {
        say('Not ' + IR_FAMILIES[tile].label + ' at ' + Math.round(band.c) + ' cm⁻¹: ' + IR_FAM_TEXT[tile] + '. Look at where this band sits and how it is shaped.', 'bad');
        shakeTarget(target);
      }
    } else {
      var num = +parts[1], s = c.signals[num - 1];
      if (it.placed.indexOf(placedKey('n', s.letter)) >= 0) return;
      if (tile === s.letter) {
        it.placed.push(placedKey('n', s.letter));
        say('Yes: signal ' + num + ' (δ ' + s.d.toFixed(2) + ') is ' + s.letter + ', ' + s.env + '. ' + s.nH + 'H; a ' + s.mult +
            (s.labile ? ' (labile, so not split)' : s.kind === 'ald' ? ' (an aldehyde H)' : ': ' + Model.neighbourPhrase(s.n) + ', n + 1 = ' + (s.n + 1)) +
            '. Shift: ' + Model.whereText(s) + '.', 'good');
      } else {
        var t = c.sets.filter(function (x) { return x.letter === tile; })[0];
        say('Not ' + tile + ' (' + t.env + '): it holds ' + t.nH + ' H and would be a ' + t.mult + ', near ' + Model.whereText(t) +
            '. Signal ' + num + ' stands for ' + s.nH + ' H and is a ' + s.mult + '.', 'bad');
        shakeTarget(target);
      }
    }
    var q = cur.qs[it.q];
    var need = q.kind === 'label-ir' ? irTargets().length : c.sets.length;
    var have = it.placed.filter(function (k) { return k.charAt(0) === (q.kind === 'label-ir' ? 'i' : 'n'); }).length;
    persist();
    placeTargets();
    if (q.kind === 'label-nmr') {
      var tray = $('tray');
      if (tray) Array.prototype.forEach.call(tray.children, function (t) {
        if (it.placed.indexOf(placedKey('n', t.getAttribute('data-tile'))) >= 0) t.classList.add('used');
      });
    }
    if (have === need) {
      it.first[it.q] = 1;
      var done = make('div', 'prompt', q.kind === 'label-ir' ? 'Every band labelled.' : 'Every signal labelled.');
      el.work.appendChild(done);
      advanceButton();
    }
  }

  function shakeTarget(target) {
    var n = document.querySelector('[data-target="' + target + '"]');
    if (!n) return;
    n.classList.add('wrong');
    setTimeout(function () { n.classList.remove('wrong'); }, 320);
  }

  /* ----------------------------------------- Level 4: building from pieces */
  function tileCounts(type) {
    var g = Mol.parse(Mol.TILES[type].smiles), n = Mol.counts(g);
    n.H -= Mol.TILES[type].ends;
    return n;
  }
  function formulaOf(counts) {
    var out = '';
    ['C', 'H', 'Br', 'Cl', 'N', 'O'].forEach(function (e) { if (counts[e]) out += e + (counts[e] > 1 ? Mol.sub(counts[e]) : ''); });
    return out || 'nothing yet';
  }

  function renderBuild(q) {
    var it = state.it, c = cur.c;
    el.stage.classList.add('mode-build');
    el.assembly.hidden = false;
    var head = make('div', 'prompt', 'Put the pieces together.');
    head.appendChild(make('small', null, 'Place every piece in the row below the spectra (tap a piece, then a slot; tap a placed piece to take it back), then Check. '));
    head.lastChild.appendChild(gradedTag(q));
    el.work.appendChild(head);
    if (!cur.pool) {
      var r = rngFor('pool' + c.id);
      var extra = (DISTRACT[c.cls] || ['oh', 'o']).filter(function (x) { return c.tiles.indexOf(x) < 0; }).slice(0, 2);
      cur.pool = shuffle(c.tiles.concat(extra), r);
    }
    if (it.row.length !== c.tiles.length) it.row = c.tiles.map(function () { return null; });
    paintAssembly();
  }

  function paintAssembly() {
    var it = state.it, c = cur.c;
    el.assembly.innerHTML = '';
    var top = make('div', 'asmrow');
    top.appendChild(make('b', null, 'Pieces'));
    var tray = make('div', 'tray');
    tray.id = 'tray';
    var usedCount = {};
    it.row.forEach(function (t) { if (t) usedCount[t] = (usedCount[t] || 0) + 1; });
    var seen = {};
    cur.pool.forEach(function (t, i) {
      seen[t] = (seen[t] || 0) + 1;
      var b = make('button', 'tile', Mol.TILES[t].text);
      b.type = 'button';
      b.setAttribute('data-tile', t);
      b.setAttribute('data-n', i);
      if (seen[t] <= (usedCount[t] || 0)) { b.classList.add('used'); b.disabled = true; }
      tray.appendChild(b);
    });
    top.appendChild(tray);
    el.assembly.appendChild(top);
    var row = make('div', 'slots');
    it.row.forEach(function (t, i) {
      var s = make('button', 'slot' + (t ? ' filled' : ''), t ? Mol.TILES[t].text : String(i + 1));
      s.type = 'button';
      s.setAttribute('data-target', 's:' + i);
      s.setAttribute('aria-label', 'Slot ' + (i + 1) + (t ? ', ' + Mol.TILES[t].text : ', empty'));
      row.appendChild(s);
    });
    el.assembly.appendChild(row);
    var counts = { C: 0, H: 0, N: 0, O: 0, Br: 0, Cl: 0 };
    it.row.forEach(function (t) { if (!t) return; var n = tileCounts(t); Object.keys(n).forEach(function (k) { counts[k] += n[k]; }); });
    var f = formulaOf(counts), match = f === c.formula;
    var meter = make('div', 'asmrow meter');
    meter.appendChild(document.createTextNode('Your pieces add up to '));
    meter.appendChild(make('b', match ? 'ok' : 'no', f));
    meter.appendChild(document.createTextNode('; the formula is ' + c.formula + (match ? ' ✓' : '') + '.'));
    if (!it.done) {
      var check = make('button', 'primary', 'Check');
      check.type = 'button';
      check.addEventListener('click', checkBuild);
      meter.appendChild(check);
    }
    if (it.checks >= 3 && !it.done) {
      var show = make('button', 'ghost', 'Show me');
      show.type = 'button';
      show.addEventListener('click', function () { it.row = c.tiles.slice(); paintAssembly(); say('Here is the answer. Read why each piece sits where it does, then press Check.', null); });
      meter.appendChild(show);
    }
    el.assembly.appendChild(meter);
    bindTray(tray);
    row.addEventListener('click', function (ev) {
      var s = ev.target.closest('.slot');
      if (!s || sel) return;
      var i = +s.getAttribute('data-target').split(':')[1];
      if (it.row[i]) { it.row[i] = null; paintAssembly(); persist(); }
    });
  }

  function checkBuild() {
    var it = state.it, c = cur.c;
    if (it.done) return;
    if (it.row.some(function (t) { return !t; })) { say('Fill every slot first; an unfinished row is not counted.', 'bad'); return; }
    var reason = Model.assemblyReason(c, it.row), right = !reason, first = !(it.q in it.first);
    if (first) { it.first[it.q] = right ? 1 : 0; record('build', right); }
    if (right) {
      it.done = true; it.q = cur.qs.length;
      persist(); paintTally();
      finishedView();
    } else {
      it.checks++;
      say(reason.text + (it.checks >= 3 ? ' (Show me is now available.)' : ''), 'bad');
      paintAssembly();
      persist(); paintTally();
    }
  }

  /* ---------------------------------------------------- a finished problem */
  function finishedView() {
    var c = cur.c, it = state.it;
    el.stage.classList.remove('mode-pick');
    paintRoutine(6, 7);
    el.work.innerHTML = '';
    el.candPanel.hidden = true;
    caseLines([]);
    paintCard(c, true);
    var list = ['IR: ' + c.irGroups.map(function (g) {
      var b = c.bands.filter(function (x) { return x.g === g; })[0];
      return IR_GROUPS[g].label + ' ' + Math.round(b.c);
    }).join(', ')];
    c.signals.forEach(function (s) {
      list.push(s.num + ' · δ ' + s.d.toFixed(2) + ' · ' + s.nH + 'H ' + s.mult + ' · ' + s.letter + ': ' + s.env);
    });
    say(c.name + ': every band and every signal explained.', 'good done', list);
    if (state.level === 4) { el.assembly.hidden = false; paintAssembly(); }
    showNext(state.index + 1 < PER[state.level] ? 'Next problem' : 'Finish Level ' + state.level, nextItem);
    if (it) it.done = true;
    persist();
  }

  function nextItem() {
    state.it = null;
    if (state.index + 1 < PER[state.level]) { state.index++; persist(); startItem(); return; }
    if (state.levelsDone.indexOf(state.level) < 0) state.levelsDone.push(state.level);
    state.stage = 'level';
    persist();
    showLevelDone();
  }

  /* --------------------------------------------------------- drag and drop */
  function bindTray(tray) {
    tray.addEventListener('click', function (ev) {
      var t = ev.target.closest('.tile');
      if (!t || t.disabled || drag) return;
      Array.prototype.forEach.call(tray.querySelectorAll('.tile'), function (x) { x.classList.remove('selected'); });
      if (sel && sel.node === t) { sel = null; return; }
      sel = { tile: t.getAttribute('data-tile'), node: t };
      t.classList.add('selected');
    });
    tray.addEventListener('pointerdown', function (ev) {
      var t = ev.target.closest('.tile');
      if (!t || t.disabled) return;
      drag = { tile: t.getAttribute('data-tile'), node: t, x0: ev.clientX, y0: ev.clientY, moved: false, id: ev.pointerId };
    });
  }

  function targetAt(x, y) {
    var n = document.elementFromPoint(x, y);
    while (n && n !== document.body) {
      if (n.getAttribute && n.getAttribute('data-target')) return n;
      n = n.parentNode;
    }
    return null;
  }

  function onPointerMove(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    if (!drag.moved && Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0) < 6) return;
    drag.moved = true;
    el.ghost.hidden = false;
    el.ghost.textContent = drag.node.firstChild.textContent;
    el.ghost.style.left = (ev.clientX + 8) + 'px';
    el.ghost.style.top = (ev.clientY + 8) + 'px';
    document.querySelectorAll('.hover').forEach(function (n) { n.classList.remove('hover'); });
    var t = targetAt(ev.clientX, ev.clientY);
    if (t) t.classList.add('hover');
  }

  function onPointerUp(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    var d = drag;
    drag = null;
    el.ghost.hidden = true;
    document.querySelectorAll('.hover').forEach(function (n) { n.classList.remove('hover'); });
    if (!d.moved) return;
    var t = targetAt(ev.clientX, ev.clientY);
    if (t) deliver(t.getAttribute('data-target'), d.tile);
    suppressNextClick();
  }

  function suppressNextClick() {
    var stop = function (e) { e.stopPropagation(); e.preventDefault(); window.removeEventListener('click', stop, true); };
    window.addEventListener('click', stop, true);
    setTimeout(function () { window.removeEventListener('click', stop, true); }, 0);
  }

  function deliver(target, tile) {
    sel = null;
    if (target.charAt(0) === 's') {
      var i = +target.split(':')[1];
      state.it.row[i] = tile;
      paintAssembly();
      persist();
      return;
    }
    dropOn(target, tile);
  }

  function onTargetClick(ev) {
    var t = ev.target.closest('[data-target]');
    if (!t || !sel) return;
    ev.stopPropagation();
    deliver(t.getAttribute('data-target'), sel.tile);
  }

  /* ------------------------------------------------------------- screens */
  function screen(build) {
    showStage(false);
    el.screen.innerHTML = '';
    hideNext();
    build(el.screen);
    el.screen.scrollTop = 0;
    paintTabs();
  }

  function button(text, fn, cls) {
    var b = make('button', cls || 'primary', text);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }

  function showIntro(welcome) {
    if (!welcome) state.stage = 'intro';
    paintRoutine(0);
    setWhere('');
    screen(function (s) {
      s.appendChild(make('h2', null, 'Identify the compound from its IR and ¹H NMR spectra'));
      if (welcome) s.appendChild(make('p', 'keyterms', welcome));
      s.appendChild(make('p', null, 'In each problem you get a molecular formula, an IR spectrum and an ¹H NMR spectrum, as in the integrated problems at the end of Klein’s chapter 15. The IR names the functional group; the NMR shows how the carbons and hydrogens are put together; the answer must explain every band and every signal.'));
      var row = make('div', 'row'), a = make('div', 'col'), b = make('div', 'col');
      a.appendChild(make('b', null, 'You need (from the IR and NMR activities):'));
      var ul = make('ul');
      ['the IR diagnostic region: O–H (alcohol and acid), N–H, C–H and the 3000 line, C≡N, C=O, the aldehyde C–H pair',
       'equivalent protons, chemical shift (δ), integration (I) and multiplicity (m)',
       'the n + 1 rule, Klein’s benchmark values and Table 15.1',
       'functional-group names; reading a molecular formula'].forEach(function (t) { ul.appendChild(make('li', null, t)); });
      a.appendChild(ul);
      b.appendChild(make('b', null, 'The routine (Klein 15.10, with the IR added):'));
      var ol = make('ol');
      Array.prototype.forEach.call(el.routine.children, function (li) { ol.appendChild(make('li', null, li.textContent.replace(/^\d\s*/, ''))); });
      b.appendChild(ol);
      row.appendChild(a); row.appendChild(b);
      s.appendChild(row);
      s.appendChild(make('p', null, 'A warm-up and a worked example come first, then four levels (ten problems, about 35 minutes). From Level 2 on, your first answer to each graded question counts; a wrong answer is crossed out with the reason, and you answer again.'));
      var act = make('div', 'actions');
      act.appendChild(button(welcome ? 'Carry on' : 'Start the warm-up', function () { resume(); }));
      if (welcome) act.appendChild(button('Start again from the beginning', function () { var best = state.best; state = fresh(Date.now() >>> 0, best); persist(); showIntro(); }, 'ghost'));
      s.appendChild(act);
    });
  }

  function resume() {
    if (state.stage === 'intro' || state.stage === 'warm') return showWarm();
    if (state.stage === 'worked') return showWorked();
    if (state.stage === 'card') return showCard();
    if (state.stage === 'item') return startItem();
    if (state.stage === 'level') return showLevelDone();
    if (state.stage === 'results') return showResults();
    showWarm();
  }

  /* --------------------------------------------- warm-up: from memory */
  function warmCards() {
    function first(f) { return Model.all().filter(f)[0]; }
    var alc = C('ethanol'), ket = C('acetone'), nit = C('propanenitrile');
    var ethyl = C('diethylether'), tbu = C('tbutylbromide');
    var oh = alc.bands.filter(function (b) { return b.g === 'oh_alcohol'; })[0];
    var co = ket.bands.filter(function (b) { return b.g === 'co_carbonyl'; })[0];
    var cn = nit.bands.filter(function (b) { return b.g === 'cn_nitrile'; })[0];
    var q = ethyl.signals.filter(function (s) { return s.n === 3; })[0];
    var tb = tbu.signals[0];
    void first;
    return [
      { ir: alc, focus: [oh.c + 260, oh.c - 260], q: 'What made the band in the shaded window?', opts: [['O–H (alcohol)', 1], ['O–H (carboxylic acid)', 0], ['N–H', 0], ['C–H (sp³)', 0]],
        why: 'Broad and rounded near 3300, ending before 3100: an alcohol O–H. An acid O–H runs from 3300 all the way down past 2600.' },
      { ir: ket, focus: [co.c + 90, co.c - 90], q: 'What made the band in the shaded window?', opts: [['C=O', 1], ['C=C (ring)', 0], ['C≡N', 0], ['O–H', 0]],
        why: 'The strongest, sharpest band between 1650 and 1800: a C=O.' },
      { ir: nit, focus: [cn.c + 80, cn.c - 80], q: 'What made the band in the shaded window?', opts: [['C≡N', 1], ['C=O', 0], ['N–H', 0], ['C–H (aldehyde)', 0]],
        why: 'Sharp and medium near 2250, where almost nothing else absorbs: a C≡N.' },
      { nmr: ethyl, focusN: q.num, q: 'The lit signal is a quartet. How many neighbouring H does its group have?', opts: [['3', 1], ['4', 0], ['2', 0], ['1', 0]],
        why: 'n + 1 = 4 peaks, so n = 3: the CH₂ sits next to a CH₃.' },
      { nmr: ethyl, focusN: q.num, q: 'The lit signal is at δ ' + q.d.toFixed(2) + '. What is its carbon bonded to?', opts: [['an O', 1], ['a C=O', 0], ['nothing electronegative', 0], ['a benzene ring', 0]],
        why: 'Near 3.5: a CH₂ on an O (Klein: 1.2 + 2.5 = 3.7). Next to a C=O it would be near 2.2.' },
      { nmr: tbu, focusN: tb.num, q: 'A 9H singlet near ' + tb.d.toFixed(1) + ' ppm: which group?', opts: [['a tert-butyl group', 1], ['an isopropyl group', 0], ['an isolated ethyl group', 0], ['three separate CH₃ on different carbons', 0]],
        why: 'Nine equivalent H with no neighbouring H: three CH₃ on one carbon that has no H, a tert-butyl group.' }
    ];
  }

  function showWarm() {
    state.stage = 'warm';
    var cards = warmCards(), k = Math.min(state.step || 0, cards.length - 1);
    setWhere('Warm-up from memory · card ' + (k + 1) + ' of ' + cards.length);
    paintRoutine(cards[k].ir ? 2 : 4);
    screen(function (s) {
      var card = cards[k];
      s.appendChild(make('h2', null, 'Warm-up: from memory'));
      s.appendChild(make('p', null, 'Six quick cards before the reference opens. Practice: nothing here is graded.'));
      var thumb = make('div', 'thumb tall'), cv = make('canvas');
      thumb.appendChild(cv);
      s.appendChild(thumb);
      s.appendChild(make('p', 'prompt', card.q));
      var box = make('div', 'opts');
      shuffle(card.opts, rngFor('warm' + k)).forEach(function (o) {
        var b = make('button', 'opt', o[0]);
        b.type = 'button';
        b.addEventListener('click', function () {
          if (o[1]) {
            b.classList.add('right');
            Array.prototype.forEach.call(box.children, function (x) { x.disabled = true; });
            fb.className = 'feedback good'; fb.textContent = 'Yes. ' + card.why;
            act.appendChild(button(k + 1 < cards.length ? 'Next card' : 'On to the worked example', function () {
              state.step = k + 1;
              if (state.step >= cards.length) { state.step = 0; state.stage = 'worked'; persist(); showWorked(); }
              else { persist(); showWarm(); }
            }));
          } else {
            b.classList.add('struck'); b.disabled = true;
            fb.className = 'feedback bad'; fb.textContent = 'Not ' + o[0] + '. ' + card.why;
          }
        });
        box.appendChild(b);
      });
      s.appendChild(box);
      var fb = make('div', 'feedback');
      fb.setAttribute('aria-live', 'polite');
      s.appendChild(fb);
      var act = make('div', 'actions');
      s.appendChild(act);
      requestAnimationFrame(function () {
        if (card.ir) IRPlot.draw(cv, IRPlot.build(card.ir, 11), { focus: card.focus });
        else NMRPlot.draw(cv, NMRPlot.build(card.nmr, 13), { focus: card.focusN });
      });
    });
    persist();
  }

  /* ------------------------------------------------ the worked example */
  function workedSteps(c) {
    var s = c.signals;
    var est = function (x) { return Model.whereText(x); };
    return [
      { step: 1, q: 'The formula is ' + c.formula + '. How many H will the NMR signals share between them?', opts: [['8', 1], ['4', 0], ['2', 0], ['10', 0]],
        show: c.H + ' H. ' + hdiText(c) + '. Keep it in mind: a C=O would use the one π bond.', brief: c.formula + ', ' + c.H + ' H, HDI ' + c.hdi },
      { step: 2, q: 'Look left of 3000 cm⁻¹. Is there an O–H?', ir: [3700, 2500], opts: [['No', 1], ['Yes, an alcohol O–H', 0], ['Yes, an acid O–H', 0]],
        show: 'No O–H and no N–H. The strong band near 1740 is a C=O, and the formula has a second O that is not an O–H: an ester. (Its C–O band near 1200 is in the fingerprint region.)', brief: 'IR: an ester (C=O near 1740, no O–H)' },
      { step: 3, q: 'How many kinds of protons (signals) are there?', opts: [['3', 1], ['4', 0], ['2', 0], ['8', 0]],
        show: 'Three signals. Divide each integration value by the smallest and scale to the formula’s 8 H: ' + s.map(function (x) { return 'signal ' + x.num + ' ' + x.nH + 'H'; }).join(', ') + '.',
        brief: '3 signals: ' + s.map(function (x) { return x.nH + 'H'; }).join(', ') },
      { step: 4, q: 'Signal 1 is a 3H singlet at δ ' + s[0].d.toFixed(2) + '. What is that CH₃ on?', nmr: 1, opts: [['an O', 1], ['the C=O', 0], ['a plain carbon', 0]],
        show: 'The pieces: signal 1, a CH₃ with no neighbouring H, on an O (' + est(s[0]) + '). Signal 2, a 2H quartet: a CH₂ next to 3 H, on the C=O (' + est(s[1]) + '). Signal 3, a 3H triplet: a CH₃ next to 2 H (' + est(s[2]) + '). Signals 2 and 3 together: an isolated ethyl group.', brief: 'CH₃ on an O; CH₂ on the C=O next to 3 H; CH₃ next to 2 H' },
      { step: 5, q: 'Two ways to join CH₃–, CH₃CH₂– and –C(=O)–O–. Which fits the shifts?', opts: [['CH₃CH₂–C(=O)–O–CH₃', 1], ['CH₃–C(=O)–O–CH₂CH₃', 0]],
        show: 'The quartet at ' + s[1].d.toFixed(2) + ' is a CH₂ on the C=O (1.2 + 1 = 2.2); on the ester O it would be near 4.2. So the singlet CH₃ is on the O: CH₃CH₂–C(=O)–O–CH₃, ' + c.name.toLowerCase() + '.', brief: 'CH₃CH₂–C(=O)–O–CH₃' },
      { step: 6, q: 'Last step: does the structure explain everything?', opts: [['Yes, every band and every signal', 1]],
        show: 'C=O near 1740 and no O–H: an ester ✓. Three signals, 3H, 2H and 3H ✓. Singlet, quartet and triplet ✓. Shifts on an O, on the C=O and plain ✓.', brief: 'checked' }
    ];
  }

  function showWorked() {
    state.stage = 'worked';
    var c = C('methylpropanoate'), steps = workedSteps(c), k = Math.min(state.step || 0, steps.length - 1), st = steps[k];
    var seed = 424242;
    cur = { level: 0, c: c, qs: [], irSpec: IRPlot.build(c, seed), nmrSpec: NMRPlot.build(c, seed), focus: { ir: st.ir, nmr: st.nmr } };
    showStage(true);
    el.stage.classList.remove('mode-build');
    el.assembly.hidden = true;
    el.hintBtn.hidden = true;
    el.refBtn.disabled = false;
    paintTabs();
    setWhere('Worked example · step ' + (k + 1) + ' of ' + steps.length);
    paintRoutine(st.step);
    paintCard(c, k >= 5);
    caseLines(steps.slice(0, k).map(function (x, i) { return ['Step ' + (i + 1), x.brief]; }));
    el.work.innerHTML = '';
    say('');
    hideNext();
    el.work.appendChild(make('div', 'prompt', 'Predict first, then see the step. Practice.'));
    el.work.appendChild(make('div', 'prompt', st.q));
    var box = make('div', 'opts');
    st.opts.forEach(function (o) {
      var b = make('button', 'opt', o[0]);
      b.type = 'button';
      b.addEventListener('click', function () {
        if (!o[1]) { b.classList.add('struck'); b.disabled = true; say('Not quite: look again, then choose again.', 'bad'); return; }
        b.classList.add('right');
        Array.prototype.forEach.call(box.children, function (x) { x.disabled = true; });
        say(st.show, 'good');
        el.work.appendChild(button(k + 1 < steps.length ? 'Show the next step' : 'Start Level 1', function () {
          state.step = k + 1;
          if (state.step >= steps.length) { state.step = 0; state.level = 1; state.index = 0; state.it = null; persist(); startItem(); }
          else { persist(); showWorked(); }
        }));
      });
      box.appendChild(b);
    });
    el.work.appendChild(box);
    clearTargets();
    drawPlots();
    persist();
  }

  /* -------------------------------------------- Which spectrum? (both ways) */
  function showCard() {
    state.stage = 'card';
    var lv = state.level, spec = state.plan.cards[lv], x = C(spec[0]), y = C(spec[1]);
    var order = spec[2] ? [y, x] : [x, y];
    setWhere('Level ' + lv + ': ' + NAMES[lv] + ' · first, the other way round');
    paintRoutine(6);
    screen(function (s) {
      s.appendChild(make('h2', null, 'Which spectrum? Structure to spectrum'));
      s.appendChild(make('p', null, 'The other way round: here is the structure. Which ¹H NMR spectrum does it give? Practice.'));
      var row = make('div', 'row'), left = make('div', 'col');
      left.style.flex = '0 1 300px';
      left.appendChild(make('b', null, x.name + ' (' + x.formula + ')'));
      left.appendChild(Structure.render(x.mol, {}));
      row.appendChild(left);
      var right = make('div', 'col'), pair = make('div', 'pair');
      var canv = [];
      order.forEach(function (comp, i) {
        var cell = make('div');
        cell.appendChild(make('div', 'lab', 'Spectrum ' + 'AB'.charAt(i)));
        var th = make('div', 'thumb tall'), cv = make('canvas');
        th.appendChild(cv); cell.appendChild(th); pair.appendChild(cell);
        canv.push([cv, comp]);
      });
      right.appendChild(pair);
      var box = make('div', 'opts');
      box.style.flexDirection = 'row';
      order.forEach(function (comp, i) {
        var b = make('button', 'opt', 'Spectrum ' + 'AB'.charAt(i));
        b.type = 'button';
        b.addEventListener('click', function () {
          if (comp === x) {
            b.classList.add('right');
            Array.prototype.forEach.call(box.children, function (n) { n.disabled = true; });
            fb.className = 'feedback good';
            fb.textContent = 'Yes. ' + x.name + ' gives ' + x.signals.length + ' signals: ' + x.signals.map(function (q) { return q.nH + 'H ' + q.mult; }).join(', ') + '. The other spectrum is ' + y.name + '.';
            act.appendChild(button('Start Level ' + lv, function () { state.index = 0; state.it = null; persist(); startItem(); }));
          } else {
            b.classList.add('struck'); b.disabled = true;
            fb.className = 'feedback bad';
            fb.textContent = 'Not that one. ' + (Model.nmrReason(y, x) || '') + ' Choose again.';
          }
        });
        box.appendChild(b);
      });
      right.appendChild(box);
      var fb = make('div', 'feedback');
      fb.setAttribute('aria-live', 'polite');
      right.appendChild(fb);
      var act = make('div', 'actions');
      right.appendChild(act);
      row.appendChild(right);
      s.appendChild(row);
      requestAnimationFrame(function () {
        canv.forEach(function (p, i) { NMRPlot.draw(p[0], NMRPlot.build(p[1], 900 + i), {}); });
      });
    });
    persist();
  }

  /* ------------------------------------------- level done and term check */
  function termRounds(lv) {
    var r = rngFor('terms' + lv), now = shuffle(TERMS[lv], r).slice(0, 2);
    var earlier = [];
    for (var k = 1; k < lv; k++) earlier = earlier.concat(TERMS[k]);
    if (!earlier.length) earlier = TERMS[2];
    var back = pick(earlier.filter(function (t) { return now.indexOf(t) < 0; }), r);
    var pool = [];
    for (var j = 1; j <= Math.min(4, lv + 1); j++) pool = pool.concat(TERMS[j]);
    return now.concat([back]).map(function (t) {
      var others = shuffle(pool.filter(function (x) { return x[0] !== t[0]; }), r).slice(0, 3);
      return { term: t, opts: shuffle([t].concat(others), r) };
    });
  }

  function showLevelDone() {
    var lv = state.level;
    setWhere('Level ' + lv + ' complete');
    paintRoutine(0);
    var rounds = termRounds(lv), k = 0;
    screen(function (s) {
      s.appendChild(make('h2', null, 'Level ' + lv + ' complete: ' + NAMES[lv]));
      var t = totals();
      if (t.total) s.appendChild(make('p', null, 'First try so far: ' + t.right + ' of ' + t.total + '.'));
      var dl = make('dl', 'keyterms');
      dl.appendChild(make('dt', null, 'Key terms of this level'));
      TERMS[lv].forEach(function (x) { dl.appendChild(make('dt', null, x[0])); dl.appendChild(make('dd', null, x[1])); });
      var host = make('div');
      var row = make('div', 'row'), left = make('div', 'col'), right = make('div', 'col');
      left.appendChild(make('h2', null, 'Quick term check (practice)'));
      left.appendChild(host);
      var act = make('div', 'actions');
      left.appendChild(act);
      right.appendChild(dl);
      row.appendChild(left); row.appendChild(right);
      s.appendChild(row);
      function round() {
        host.innerHTML = '';
        var rd = rounds[k];
        host.appendChild(make('p', 'prompt', (k + 1) + ' of ' + rounds.length + '. Which term means: ' + rd.term[1]));
        var box = make('div', 'opts');
        rd.opts.forEach(function (o) {
          var b = make('button', 'opt', o[0]);
          b.type = 'button';
          b.addEventListener('click', function () {
            if (o !== rd.term) { b.classList.add('struck'); b.disabled = true; fb.className = 'feedback bad'; fb.textContent = '“' + o[0] + '” means: ' + o[1]; return; }
            b.classList.add('right');
            Array.prototype.forEach.call(box.children, function (n) { n.disabled = true; });
            fb.className = 'feedback good'; fb.textContent = 'Yes: ' + o[0] + '.';
            k++;
            if (k < rounds.length) host.appendChild(button('Next term', round));
            else finish();
          });
          box.appendChild(b);
        });
        host.appendChild(box);
        var fb = make('div', 'feedback');
        host.appendChild(fb);
      }
      function finish() {
        act.innerHTML = '';
        if (lv < 4) act.appendChild(button('On to Level ' + (lv + 1) + ': ' + NAMES[lv + 1], function () {
          state.level = lv + 1; state.index = 0; state.it = null; state.stage = 'card'; persist(); showCard();
        }));
        else act.appendChild(button('See my results', function () { state.stage = 'results'; persist(); showResults(); }));
      }
      round();
    });
  }

  function showResults() {
    state.stage = 'results';
    var t = totals();
    state.best = state.best == null ? t.pct : Math.max(state.best, t.pct);
    SCORM.report(t.pct);
    SCORM.markComplete();
    state.done = true;
    persist();
    setWhere('Results');
    paintRoutine(0);
    screen(function (s) {
      s.appendChild(make('h2', null, 'Results'));
      s.appendChild(make('div', 'score-big', t.pct + '%'));
      s.appendChild(make('p', null, t.right + ' of ' + t.total + ' graded answers right the first time.' +
        (state.best != null && state.best > t.pct ? ' Your best score, ' + state.best + '%, is the one kept.' : '')));
      var tb = make('table', 'ref'), hr = make('tr');
      ['Routine step', 'First try', 'Where to go back to'].forEach(function (h) { hr.appendChild(make('th', null, h)); });
      tb.appendChild(hr);
      var back = { ir: 'the IR activity (the diagnostic region)', h: 'the NMR activity, Level 3 (integration)', piece: 'the NMR activity, Levels 2 and 4 (shift and multiplicity)',
                   pick: 'this activity, Level 2', build: 'the worked example of this activity' };
      Object.keys(CAT_NAMES).forEach(function (k) {
        var v = state.tally[k];
        if (!v) return;
        var tr = make('tr');
        tr.appendChild(make('td', null, CAT_NAMES[k]));
        tr.appendChild(make('td', null, v[0] + ' of ' + v[1]));
        tr.appendChild(make('td', null, v[0] === v[1] ? 'nothing: well done' : back[k]));
        tb.appendChild(tr);
      });
      s.appendChild(tb);
      s.appendChild(make('p', null, SCORM.isConnected() ? 'Your score has been sent to Schoology.' : 'Standalone: nothing is reported; your progress is kept in this browser.'));
      var act = make('div', 'actions');
      act.appendChild(button('Try a new set of problems', function () {
        var best = state.best;
        state = fresh(Date.now() >>> 0, best);
        state.stage = 'card'; state.level = 1;
        persist();
        state.it = null; state.index = 0; startItem();
      }));
      s.appendChild(act);
    });
  }

  /* --------------------------------------------- reference and glossary */
  function table(heads, rows) {
    var t = make('table', 'ref'), tr = make('tr');
    heads.forEach(function (h) { tr.appendChild(make('th', null, h)); });
    t.appendChild(tr);
    rows.forEach(function (r) {
      var row = make('tr');
      r.forEach(function (cell) { row.appendChild(make('td', null, cell)); });
      t.appendChild(row);
    });
    return t;
  }

  function openDrawer(kind) {
    var body = el.drawerBody;
    body.innerHTML = '';
    el.drawer.hidden = false;
    el.drawerTitle.textContent = kind === 'ref' ? 'Reference' : 'Glossary';
    el.refBtn.setAttribute('aria-expanded', kind === 'ref');
    el.glossBtn.setAttribute('aria-expanded', kind === 'gloss');
    if (kind === 'ref') {
      body.appendChild(make('h3', null, 'IR: the diagnostic region'));
      body.appendChild(table(['Bond', 'cm⁻¹', 'Looks like'], Object.keys(IR_GROUPS).map(function (g) {
        return [IR_GROUPS[g].label, IR_GROUPS[g].range, IR_GROUPS[g].hint];
      })));
      body.appendChild(make('h3', null, 'Klein Table 15.1: estimating a shift'));
      body.appendChild(make('p', null, 'Start from the benchmark: methyl 0.9, methylene 1.2, methine 1.7 ppm. Add for each group next door (one carbon farther away, about a fifth as much).'));
      body.appendChild(table(['Group next door', 'Adds (next door)', 'Adds (one carbon away)'], Object.keys(ADJUSTMENTS).map(function (k) {
        var a = ADJUSTMENTS[k];
        return [a.label, '+' + a.alpha, '+' + a.beta];
      })));
      body.appendChild(make('h3', null, 'Klein Table 15.2: types of proton'));
      body.appendChild(table(['Type', 'Example', 'δ (ppm)'], PROTON_TYPES));
      body.appendChild(make('p', 'star', '* Not in Klein’s tables: amines and nitriles. Values from the literature.'));
      body.appendChild(make('h3', null, 'Multiplicity: the n + 1 rule'));
      body.appendChild(table(['Neighbouring H (n)', 'Peaks (n + 1)', 'Name'], MULTIPLICITY.slice(0, 9).map(function (m, i) { return [String(i), String(i + 1), m]; })));
      body.appendChild(make('p', null, 'An O–H or N–H is labile: a broad singlet that neither splits nor is split. An aldehyde H is a singlet and does not split its neighbours. Equivalent H do not split each other.'));
      body.appendChild(make('h3', null, 'Patterns to know (Klein Fig. 15.18)'));
      body.appendChild(table(['Pattern', 'Signals'], [['Isolated ethyl group', '3H triplet + 2H quartet'], ['Isopropyl group', '6H doublet + 1H septet'], ['tert-Butyl group', '9H singlet']]));
      body.appendChild(make('h3', null, 'HDI (Klein 14.16)'));
      body.appendChild(make('p', null, 'HDI = (2C + 2 + N − H − X) ÷ 2. Each ring or π bond is one: a C=O is 1, a C≡N 2, a benzene ring 4.'));
    } else {
      var top = state.level || 1;
      for (var lv = 1; lv <= Math.max(1, top); lv++) {
        body.appendChild(make('h3', null, 'Level ' + lv + ': ' + NAMES[lv]));
        var dl = make('dl', 'keyterms');
        TERMS[lv].forEach(function (x) { dl.appendChild(make('dt', null, x[0])); dl.appendChild(make('dd', null, x[1])); });
        body.appendChild(dl);
      }
    }
    el.drawerClose.focus({ preventScroll: true });
  }

  function closeDrawer() {
    el.drawer.hidden = true;
    el.refBtn.setAttribute('aria-expanded', 'false');
    el.glossBtn.setAttribute('aria-expanded', 'false');
  }

  /* ---------------------------------------------------------------- hints */
  function hint() {
    if (!cur || !state.it) return;
    var q = cur.qs[state.it.q], c = cur.c;
    if (!q) return;
    state.hints++;
    var text = {
      'class': 'Start left of 3000: a broad O–H, or one or two N–H spikes? Then the 1650 to 1800 window: a C=O? Then 2250: a C≡N? If there is no O–H, N–H, C=O or C≡N, use the formula: an O that shows nothing is an ether, an N that shows nothing a 3° amine.',
      hcount: 'Divide each integration value by the smallest. If you get a half, double everything. Then check the numbers add up to the ' + c.H + ' H of ' + c.formula + '.',
      piece: 'Count the peaks in box ' + (q.signal || '') + ': n + 1 peaks means n neighbouring H. Then find where its δ sits in Table 15.2, or estimate it with Table 15.1.',
      pick: 'Work down the case file: which candidates have this functional group? Of those, which gives this many signals with these H in each?',
      build: 'Start from the piece the most downfield signal gives and the functional group. A piece with one open bond goes at an end. Then check each shift: a CH₂ on an O sits near 3.5 to 4.2, on a C=O near 2.2 to 2.5.'
    }[q.kind];
    say('Hint: ' + text, null);
    persist();
  }

  /* ------------------------------------------------------------------ boot */
  function cacheDom() {
    ['tabs', 'routine', 'where', 'tally', 'stage', 'spectra', 'candPanel', 'irCanvas', 'nmrCanvas', 'irOverlay', 'nmrOverlay', 'assembly',
     'side', 'card', 'casefile', 'work', 'feedback', 'hintBtn', 'nextBtn', 'nextTop', 'screen', 'drawer', 'drawerTitle',
     'drawerBody', 'drawerClose', 'refBtn', 'glossBtn', 'lms'].forEach(function (id) { el[id] = $(id); });
    el.ghost = $('ghostTile');
  }

  function valid(saved) {
    if (!saved || saved.v !== SCHEMA || !saved.plan) return false;
    try {
      ['l1', 'l2', 'l3', 'l4'].forEach(function (k) { saved.plan[k].forEach(function (e) { Model.get(e.a); (e.w || []).forEach(Model.get); }); });
      return true;
    } catch (e) { return false; }
  }

  function start() {
    cacheDom();
    var connected = SCORM.init();
    el.lms.textContent = connected ? 'Connected to the LMS' : 'Standalone: no LMS detected';
    var saved = SCORM.loadState();
    var params = new URLSearchParams(location.search);
    if (valid(saved)) {
      state = saved;
    } else {
      var seedParam = +params.get('seed');
      state = fresh(seedParam ? seedParam >>> 0 : (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0, connected ? SCORM.priorScore() : null);
    }
    el.refBtn.addEventListener('click', function () { if (el.drawer.hidden) openDrawer('ref'); else closeDrawer(); });
    el.glossBtn.addEventListener('click', function () { if (el.drawer.hidden) openDrawer('gloss'); else closeDrawer(); });
    el.drawerClose.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !el.drawer.hidden) closeDrawer(); });
    el.hintBtn.addEventListener('click', hint);
    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);
    document.addEventListener('pointercancel', function () { drag = null; el.ghost.hidden = true; });
    el.irOverlay.addEventListener('click', onTargetClick);
    el.nmrOverlay.addEventListener('click', onTargetClick);
    el.assembly.addEventListener('click', onTargetClick, true);
    window.addEventListener('resize', function () {
      clearTimeout(ro);
      ro = setTimeout(function () { if (!el.stage.hidden) drawPlots(); }, 120);
    });

    /* teacher links: ?compound=<id>&level=<1-4> puts one problem on the board (nothing saved) */
    var pin = params.get('compound');
    if (pin) {
      try {
        Model.get(pin);
        var lv = Math.max(1, Math.min(4, +params.get('level') || 2));
        SCORM.saveState = function () { return false; };
        var w = Model.isomers(C(pin)).slice(1, lv === 3 ? 4 : 3).map(function (x) { return x.id; });
        state.plan['l' + lv] = [{ a: pin, w: w }];
        state.level = lv; state.index = 0; state.it = null;
        PER[lv] = 1;
        startItem();
        return;
      } catch (e) { /* unknown id: carry on normally */ }
    }
    if (saved && valid(saved) && state.stage !== 'intro') {
      var where = state.stage === 'item' ? 'Level ' + state.level + ', problem ' + (state.index + 1) + ' of ' + PER[state.level]
                : state.stage === 'results' ? 'the results' : state.stage === 'worked' ? 'the worked example' : 'where you left off';
      showIntro('Welcome back: your progress was saved. You are on ' + where + '.');
    } else {
      showIntro();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  return { state: function () { return state; }, cur: function () { return cur; } };
})();
