/* app.js: the steps, their order, saving, scoring.
 *
 * Part 1: what iodine-131 becomes (package 1 again), then a sample decaying
 * one half-life at a time (the dots, the arrows and the graph together).
 * Part 2: a half-life read off a graph (guided, then a percent graph), the
 * curve drawn from words, checkpoint 1. Part 3: the arrows, the teacher's
 * method, for each kind of problem (worked, faded, alone): mass left, the
 * original mass, time elapsed, the length of a half-life, fractions and
 * percents, a find-the-mistake, and grams to atoms. Part 4 is graded: 12
 * problems, interleaved, the last one the worksheet's three parts.
 *
 * Score = items right the first time / all graded items, sent as
 * cmi.core.score.raw (0 to 100) after every item, with one cmi.interactions
 * record each. Retakes give new problems; the gradebook keeps the best.
 */
var App = (function () {
  'use strict';

  /* Bump whenever the steps, the pools or the isotopes change: a save from an
     older release is then discarded. */
  var SCHEMA = 2;

  var h = UI.h;
  var L = Gen.LESSON;

  var PARTS = ['What a half-life is', 'Graphs', 'The arrows', 'Graded', 'Results'];
  var STEPS = [
    { id: 'decay', part: 1, kind: 'decay', title: 'What does it become?',
      text: 'From the alpha and beta decay activity, from memory: what does iodine-131 become? Not graded.' },
    { id: 'watch', part: 1, kind: 'watch', title: 'Watch a sample decay',
      text: 'Each dot is 1.00 g of iodine-131. Predict first, then let one half-life pass at a time. The dots, the arrows and the graph change together.' },
    { id: 'graphs', part: 2, kind: 'graphs', title: 'Half-life from a graph',
      text: 'Start mass, half of it, across to the curve, down to the time axis. The first graph walks you through it; the second is a percent graph. Not graded.' },
    { id: 'draw', part: 2, kind: 'draw', title: 'Draw the curve',
      text: 'Words to picture: the time and the mass after each half-life. Then a second isotope on the same graph. Not graded.' },
    { id: 'quizA', part: 2, kind: 'quizA', title: 'Checkpoint 1',
      text: Gen.QUIZ + ' graded questions on half-lives and graphs. Click a choice to select it, then press Submit answer. Your first Submit counts; a wrong answer is put right before you go on.' },
    { id: 'left', part: 3, kind: 'left', title: 'The arrows: mass left',
      text: 'Half-lives = time ÷ half-life. Draw one arrow per half-life, halving each time; the last box is what is left. Worked, then the first arrow given, then alone. Not graded.' },
    { id: 'orig', part: 3, kind: 'orig', title: 'The arrows: mass at the start',
      text: 'Going back in time, the sample was bigger: start from what is left and double for each arrow (new boxes go on the left). Not graded.' },
    { id: 'time', part: 3, kind: 'time', title: 'The arrows: time elapsed',
      text: 'Halve until you reach the mass that is left, count the arrows, then time = half-lives × half-life. Not graded.' },
    { id: 'hl', part: 3, kind: 'hl', title: 'The arrows: how long is a half-life?',
      text: 'Halve until you reach the mass that is left, count the arrows, then half-life = time ÷ half-lives. Not graded.' },
    { id: 'frac', part: 3, kind: 'frac', title: 'Fractions and percents',
      text: 'The same arrows in percent: 100% → 50% → 25%. What decayed is the whole minus what is left. Not graded.' },
    { id: 'mistake', part: 3, kind: 'mistake', title: 'Find the mistake',
      text: 'Each student made one mistake. Find the first wrong line, then say why. Not graded.' },
    { id: 'atoms', part: 3, kind: 'atoms', title: 'From grams to atoms',
      text: 'The mass left, then how many atoms that is (the mole conversions again), then the decay equation. Not graded.' },
    { id: 'more', part: 3, kind: 'more', title: 'Atoms, moles and other units',
      text: 'The arrows work for atoms and moles too. Sometimes the answer is asked in a smaller unit, the amount is given in atoms, or the question is about the daughter that formed. Not graded.' },
    { id: 'set', part: 4, kind: 'set', title: 'Graded problems',
      text: Gen.COUNT + ' problems, none from the lesson, in mixed order. Your first Submit on each part counts. Any sensible rounding is fine.' },
    { id: 'results', part: 5, kind: 'results', title: 'Results', text: '' }
  ];

  var VOCAB = [
    ['Radioactive', 'an unstable nucleus that gives off a particle to become more stable (it decays).'],
    ['Parent', 'the isotope that decays.'],
    ['Daughter', 'the isotope the parent becomes.'],
    ['Half-life', 'the time for half of the radioactive atoms in a sample to decay. Every half-life is the same length.'],
    ['The arrows', 'one arrow per half-life: 64.0 g → 32.0 g → 16.0 g. Count the arrows to count the half-lives.'],
    ['Half-lives', 'time ÷ half-life.'],
    ['Decayed', 'what has changed into the daughter: the start minus what is left.'],
    ['Molar mass of one isotope', 'its mass number in grams per mole (234 g/mol for thorium-234).'],
    ['Daughter formed', 'every atom that decayed became the daughter: its moles are the moles decayed.'],
    ['Smaller units', '1 s = 1000 ms; 1 min = 60 s; 1 h = 60 min; 1 day = 24 h.'],
    ['Avogadro\'s number', '6.02 × 10²³ atoms in a mole.']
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
    return { v: SCHEMA, seed: Math.floor(Math.random() * 1e9), step: 0, max: 0, done: {}, d: {}, qa: { a: [] }, p: [], view: 0, fin: 0, best: 0, att: 1 };
  }
  function restore(saved) {
    if (!saved || saved.v !== SCHEMA || typeof saved.seed !== 'number' || !Array.isArray(saved.p) || !saved.qa) return null;
    saved.done = saved.done || {}; saved.d = saved.d || {};
    saved.qa.a = saved.qa.a || [];
    return saved;
  }
  function problems() { return Gen.set(state.seed); }
  function questions() { return Gen.quiz(state.seed); }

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

  function itemsOf(p) { return Calc.items(p).length; }
  function totalItems() { return Gen.QUIZ + problems().reduce(function (t, p) { return t + itemsOf(p); }, 0); }
  function rightQ(st) { return st.a.filter(function (a) { return a && a.ok; }).length; }
  function rightOf(i) { return Calc.rightOf(problems()[i], state.p[i]); }
  function rightEq() { var n = 0; for (var i = 0; i < Gen.COUNT; i++) n += rightOf(i); return n; }
  function rightItems() { return rightQ(state.qa) + rightEq(); }
  function qDone(st) { for (var i = 0; i < Gen.QUIZ; i++) if (!(st.a[i] && st.a[i].r)) return false; return true; }
  function solved(i) { return Calc.solved(problems()[i], state.p[i]); }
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
  lesson('decay', Steps.decay);
  lesson('watch', Steps.watch);
  lesson('graphs', Steps.graphs);
  lesson('draw', Steps.draw);
  lesson('left', Steps.calcs(L.left));
  lesson('orig', Steps.calcs(L.orig));
  lesson('time', Steps.calcs(L.time));
  lesson('hl', Steps.calcs(L.hl));
  lesson('frac', Steps.calcs(L.frac));
  lesson('mistake', Steps.mistake);
  lesson('atoms', Steps.calcs(L.atoms));
  lesson('more', Steps.calcs(L.more));

  /* ---- graded choice questions */
  RENDER.quizA = function () {
    var qs = questions(), st = state.qa, id = STEPS[state.step].id;
    ctl = Steps.quiz(el.stage, qs, st, {
      save: function () { persist(); if (qDone(st) && !state.done[id]) complete(); },
      answer: function (i, ok, q, picked) {
        if (!preview) SCORM.recordAnswer('c1-' + q.id, picked, q.choices[q.right], !!ok);
        persist(); reportScore(); paintParts();
      },
      finish: function () { if (qDone(st)) { complete(); goTo(state.step + 1); } }
    }, { lastLabel: 'On to the arrows →', title: 'Checkpoint question' });
    if (qDone(st)) nav('next', 'disabled', false);
  };

  /* ---- graded equations */
  function mark(i) { return solved(i) ? (clean(i) ? '★' : '✓') : ''; }
  RENDER.set = function () {
    var list = problems();
    var cur = current();
    var view = Math.min(state.view != null ? state.view : cur, cur, Gen.COUNT - 1);
    state.view = view;
    var strip = h('nav', { class: 'pstrip', 'aria-label': 'Problems' });
    list.forEach(function (p, i) {
      var r = solved(i);
      var what = r ? (clean(i) ? 'every part right the first time' : 'finished after a miss') : i === cur ? 'current' : 'not reached';
      strip.appendChild(h('button', {
        type: 'button', class: 'pnum' + (r ? (clean(i) ? ' first' : ' right') : '') + (i === view ? ' on' : ''),
        disabled: i > cur, 'aria-label': 'Problem ' + (i + 1) + ': ' + what, 'aria-current': i === view ? 'true' : null,
        title: what, onclick: function () { state.view = i; goTo(state.step); }
      }, [String(i + 1) + mark(i)]));
    });
    el.stage.appendChild(strip);
    el.counter.textContent = 'Problem ' + (view + 1) + ' of ' + Gen.COUNT + '  ·  step ' + (state.step + 1) + ' of ' + STEPS.length;
    var p = list[view];
    var work = state.p[view] || (state.p[view] = {});
    var last = view === Gen.COUNT - 1;
    el.stage.appendChild(h('div', { class: 'card-tag' }, [h('b', { text: 'Problem ' + (view + 1) + (p.kind === 'atoms' ? ', three parts' : '') + '.' })]));
    ctl = Calc.create(el.stage, p, work, {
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
      next: { label: last ? 'See your results →' : 'Next problem →', onClick: function () {
        if (last) { if (solvedCount() >= Gen.COUNT) goTo(state.step + 1); return; }
        state.view = view + 1;
        goTo(state.step);
      } }
    });
    if (solvedCount() >= Gen.COUNT) nav('next', 'disabled', false);
  };

  /* ---- results */
  var KIND = { graph: 'Half-life from a graph', left: 'Amount left', orig: 'Amount at the start', time: 'Time elapsed', hl: 'Length of a half-life', pct: 'Fraction, percent or age',
    fromAtoms: 'Atoms to grams', daughter: 'Daughter formed', atoms: 'Mass, atoms and equation' };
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
    var byKind = {};
    list.forEach(function (p, i) { var k = KIND[p.kind]; byKind[k] = byKind[k] || [0, 0]; byKind[k][0] += rightOf(i); byKind[k][1] += itemsOf(p); });
    var box = panel(state.att > 1 ? 'Attempt ' + state.att : 'Your score', null, [
      h('p', { class: 'big-score', text: right + ' / ' + total + '  (' + pct + '%)' }),
      h('table', { class: 'ref-table' }, [h('tr', null, [h('td', { text: 'Checkpoint 1, right on the first Submit' }), h('td', { class: 'num', text: rightQ(state.qa) + ' / ' + Gen.QUIZ })])]
        .concat(Object.keys(byKind).map(function (k) { return h('tr', null, [h('td', { text: k }), h('td', { class: 'num', text: byKind[k][0] + ' / ' + byKind[k][1] })]); }))),
      state.att > 1 ? h('p', { class: 'best-line', text: 'Best attempt: ' + best + '%' + (best > pct ? '. That is the score the gradebook keeps.' : '') }) : null,
      h('p', { class: 'muted', text: SCORM.isConnected()
        ? 'Your ' + (state.att > 1 ? 'best ' : '') + 'score has been sent to the gradebook and the activity is marked complete.'
        : 'Standalone mode: nothing was sent to a gradebook.' })
    ]);
    var ideas = [
      'A half-life is the time for half of the radioactive atoms in a sample to decay. Every half-life is the same length.',
      'The arrows: one arrow per half-life, halving each time. Count the arrows to count the half-lives.',
      'Half-lives = time ÷ half-life. Time = half-lives × half-life. Half-life = time ÷ half-lives.',
      'Going back in time, double for each arrow.',
      'After n half-lives, 1/2 × 1/2 × ... is left; what decayed is the whole minus what is left.',
      'On a graph: start, half of it, across to the curve, down to the time axis.',
      'Atoms: grams ÷ mass number (g/mol) × 6.02 × 10²³.'
    ];
    el.stage.appendChild(h('div', { class: 'grid2' }, [box, panel('Big ideas', null, [h('ul', { class: 'keylist' }, ideas.map(function (t) { return h('li', null, Nuc.rich(t)); }))])]));
    el.stage.appendChild(panel('Your problems', '★ every part right the first time', [h('ol', { class: 'q-review' }, list.map(function (p, i) {
      var w = Gen.want(p);
      var extra = '';
      if (p.kind === 'daughter') extra = '';
      if (p.kind === 'atoms') {
        var N = Nuc.get(p.key), sc = HL.sci(HL.atoms(w.v, N.A));
        extra = ' Atoms: ' + w.text + ' g ÷ ' + N.A + ' g/mol × 6.02 × 10²³ = ' + sc[0] + ' × 10' + Nuc.sup(sc[1]) + '. Equation: ' + Builder.text({ parent: p.key, mode: N.mode, unknown: 'd' }) + '.';
      }
      return h('li', { class: clean(i) ? 'right' : 'wrong' }, [
        h('span', { class: 'mark', text: clean(i) ? '★' : '✓' }),
        h('div', { class: 'review-body' }, [h('span', null, Nuc.rich(Gen.prompt(p))), ' ', h('b', { text: w.text + (w.unit ? ' ' + w.unit : '') }),
          h('p', { class: 'muted' }, Nuc.rich(Gen.explain(p) + extra))])
      ]);
    }))]));
    var qs = questions();
    el.stage.appendChild(panel('Checkpoint 1', null, [h('ol', { class: 'q-review' }, qs.map(function (q, i) {
      var a = state.qa.a[i] || {};
      return h('li', { class: a.ok ? 'right' : 'wrong' }, [
        h('span', { class: 'mark', text: a.ok ? '★' : '✗' }),
        h('div', { class: 'review-body' }, [
          h('span', null, Nuc.rich(q.stem + ' ').concat([h('b', null, Nuc.rich(q.choices[q.right]))])),
          h('details', null, [h('summary', { text: 'Why' }), h('p', { class: 'muted' }, Nuc.rich(q.why))])
        ])
      ]);
    }))]));
    var again = h('button', { type: 'button', class: 'primary', text: 'Start a new attempt' });
    var sure = h('div', { class: 'confirm', hidden: true }, [
      h('p', { text: 'This gives you new questions and ' + Gen.COUNT + ' new problems. Your best score so far (' + Math.max(best, pct) + '%) stays in the gradebook.' }),
      h('div', { class: 'btnrow' }, [
        h('button', { type: 'button', class: 'primary', text: 'Yes, start again', onclick: newAttempt }),
        h('button', { type: 'button', class: 'ghostbtn', text: 'Cancel', onclick: function () { sure.hidden = true; again.hidden = false; again.focus(); } })
      ])
    ]);
    again.addEventListener('click', function () { again.hidden = true; sure.hidden = false; sure.querySelector('.primary').focus(); });
    el.stage.appendChild(panel('Try it again?', null, [
      h('p', { class: 'muted', text: 'You can redo the activity with new questions and problems. Parts you have already reached stay open.' }),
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
      h('p', { text: 'A radioactive sample does not decay all at once: in each half-life, half of what is left decays. You will watch it, read it off graphs, and work it out with the arrows:' }),
      h('div', { class: 'intro-chain' }, ['600 g', ' → ', '300 g', ' → ', '150 g', ' → ', '75.0 g'].map(function (t, i) { return h('span', { class: i % 2 ? 'ic-arrow' : 'ic-box', text: t }); })),
      h('p', { text: 'one arrow for each half-life. No equations: every problem is a whole number of half-lives.' }),
      h('p', { text: 'You need: alpha and beta decay (the activity before this one), halving and doubling, fractions and percents, reading a graph, and grams to moles to atoms (the mole conversions).' }),
      h('p', { text: 'The lesson is not graded except checkpoint 1. Then ' + Gen.COUNT + ' graded problems: your first answer to each part counts. About ' + CONFIG.minutes +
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
        /* a finished problem, every part right, for each kind */
        var full = function (p) {
          if (p.kind === 'fromAtoms') return { f: { r: 1, g: { mm: 1, g0: 1 } }, in: { r: 1, g: { n: 1, a: 1 } } };
          var w = { r: 1, g: p.kind === 'graph' ? { a: 1 } : { n: 1, a: 1 } };
          if (p.kind === 'atoms') { w.b = { r: 1, g: { mm: 1, at: 1 } }; w.e = { r: 1, g: { A: 1, Z: 1, S: 1 } }; }
          if (p.kind === 'daughter') w.b = { r: 1, g: { mm: 1, dg: 1 } };
          return w;
        };
        for (var k = 0; k < state.view; k++) state.p[k] = full(problems()[k]);
        if (params.get('done') != null) state.p[state.view] = full(problems()[state.view]);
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

  return { start: start, SCHEMA: SCHEMA, STEPS: STEPS, PARTS: PARTS,
           problems: function () { return problems(); }, questions: function () { return questions(); }, totalItems: totalItems,
           state: function () { return state; }, ctl: function () { return ctl; }, rightItems: rightItems };
})();

document.addEventListener('DOMContentLoaded', App.start);
