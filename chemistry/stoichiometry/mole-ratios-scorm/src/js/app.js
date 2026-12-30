/* app.js: the order of the steps, saving and scoring.
 *
 * Three short lesson steps, four graded problems, results. Each graded problem
 * is two items: the mole ratio and the answer, both judged at the first Check.
 * Score = items right / 8, sent as cmi.core.score.raw (0 to 100) after every
 * problem. A new try draws four other reactions; the gradebook keeps the best.
 */
var App = (function () {
  'use strict';

  /* Bump whenever the steps or the problems change: a save from an older
     release is then discarded. */
  var SCHEMA = 1, TOTAL = 8;
  var h = UI.h;

  var PARTS = ['Learn', 'Graded problems', 'Results'];
  var STEPS = [
    { id: 'road', part: 1, title: 'From one substance to another', text: 'You can already change grams and liters to moles. One step is new: moles of one substance to moles of another.' },
    { id: 'watch', part: 1, title: 'Grams to grams', text: 'Choose each conversion. It goes into the chain once it is right.' },
    { id: 'fix', part: 1, title: 'Fix one, then finish it', text: '' },
    { id: 'set', part: 2, title: 'Four problems', text: '' },
    { id: 'results', part: 3, title: 'Results', text: '' }
  ];

  var el = {}, state = null, preview = false;
  function $(id) { return document.getElementById(id); }
  function stepIndex(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return i; return -1; }

  /* ------------------------------------------------------------------ state */

  function newState() { return { v: SCHEMA, seed: Math.floor(Math.random() * 1e9), step: 0, max: 0, done: {}, d: {}, q: {}, used: [], best: 0, att: 1, fin: 0 }; }
  function restore(s) {
    if (!s || s.v !== SCHEMA || typeof s.seed !== 'number' || !s.q || !s.d || !Array.isArray(s.used)) return null;
    if (s.q.o && !s.q.o.every(function (o) { return Gen.byId[o[0]]; })) return null;
    s.done = s.done || {};
    return s;
  }
  function persist() { if (!preview) SCORM.saveState(state); }
  function items() { return (state.q.w || []).reduce(function (a, w) { return a.concat([w.r, w.y]); }, []); }
  function right() { return items().filter(function (v) { return v === 1; }).length; }
  function counted() { return items().filter(function (v) { return v != null; }).length; }
  function percent() { return 100 * right() / TOTAL; }
  function report() { if (!preview && counted()) SCORM.setScore(Math.max(state.best || 0, percent())); }
  function deal() {
    var o = Gen.plan(UI.rng(UI.hash(state.seed + '|set|' + state.att)), state.used);
    state.q = { o: o, w: o.map(function () { return {}; }), k: 0 };
    o.forEach(function (x) { state.used.push(x[0]); });
    persist();
  }
  function newAttempt() {
    state.best = Math.max(state.best || 0, percent());
    state.att++; state.fin = 0; delete state.done.set; delete state.done.results;
    /* six tries use up the pool; after ten the oldest are forgotten, so the save stays short */
    if (state.used.length > 40) state.used = state.used.slice(-24);
    deal();
    goTo(stepIndex('set'));
  }

  function nav(name, prop, value) { el[name][prop] = value; el[name + 'Top'][prop] = value; }
  function complete() {
    state.done[STEPS[state.step].id] = 1;
    if (state.step + 1 > state.max) state.max = Math.min(state.step + 1, STEPS.length - 1);
    persist();
    nav('next', 'disabled', state.step >= STEPS.length - 1);
    paint();
  }

  /* ----------------------------------------------------------------- chrome */

  function paint() {
    el.parts.innerHTML = '';
    var cur = STEPS[state.step].part;
    PARTS.forEach(function (name, k) {
      var n = k + 1, list = STEPS.map(function (s, i) { return i; }).filter(function (i) { return STEPS[i].part === n; }), open = list[0] <= state.max;
      el.parts.appendChild(h('button', { type: 'button', class: 'tab' + (n === cur ? ' current' : '') + (open ? '' : ' locked'), disabled: !open, 'aria-current': n === cur ? 'step' : null, onclick: function () { if (open) goTo(list[0]); } }, [name]));
    });
    el.score.textContent = counted() ? right() + ' right of ' + counted() + (state.att > 1 ? '  ·  best ' + Math.round(state.best) + '%' : '') : '';
  }

  function goTo(i) {
    if (i < 0 || i >= STEPS.length || i > state.max) return;
    state.step = i;
    persist();
    var s = STEPS[i], mine = STEPS.filter(function (x) { return x.part === s.part; });
    el.stepTitle.textContent = s.title + (s.id === 'set' && state.att > 1 ? ', try ' + state.att : '');
    el.counter.textContent = mine.length > 1 ? 'Step ' + (mine.indexOf(s) + 1) + ' of ' + mine.length : '';
    el.instructions.textContent = s.text;
    el.instructions.hidden = !s.text;
    el.stage.innerHTML = '';
    nav('back', 'disabled', i === 0);
    nav('next', 'disabled', !(state.done[s.id] || i < state.max) || i >= STEPS.length - 1);
    paint();
    draw(s);
    window.scrollTo(0, 0);
  }

  function draw(s) {
    var x = { seed: state.seed, save: persist, complete: complete, next: function () { goTo(state.step + 1); } };
    if (s.id === 'results') { results(); return; }
    if (s.id === 'set') {
      if (!state.q.o) deal();
      x.count = function (k, part, ok, code, typed) {
        var it = state.q.o[k], P = Gen.problem(Gen.byId[it[0]], it[1]);
        if (!preview) SCORM.recordAnswer((state.att > 1 ? 'try' + state.att + '-' : '') + 'problem' + (k + 1) + '-' + P.id + '-' + part, typed || 'shown', part === 'ratio' ? P.right.join(' : ') : P.ans, ok);
        report(); paint();
      };
      Steps.set(el.stage, state.q, x);
      return;
    }
    Steps[s.id](el.stage, state.d[s.id] || (state.d[s.id] = {}), x);
  }

  /* ---------------------------------------------------------------- results */

  function results() {
    if (!state.fin) {
      state.fin = 1; state.done.results = 1; state.max = STEPS.length - 1;
      state.best = Math.max(state.best || 0, percent());
      persist();
      if (!preview) { report(); SCORM.markComplete(); }
      paint();
    }
    var q = state.q, pct = Math.round(percent()), best = Math.round(state.best);
    function sum(k) { return q.w.filter(function (w) { return w[k] === 1; }).length; }
    var r = sum('r'), y = sum('y');
    el.stage.appendChild(Steps.panel([h('div', { class: 'res-top' }, [
      h('div', null, [h('p', { class: 'big-score', text: right() + ' / ' + TOTAL + '  (' + pct + '%)' }),
        h('p', { class: 'split' }, [h('b', { text: 'Mole ratios ' + r + ' / 4' }), '  ·  ', h('b', { text: 'Answers ' + y + ' / 4' })])]),
      h('div', null, [h('p', { text: r < y ? 'Work on the mole ratio. Read the number in front of each of the two substances.' : y < r ? 'Your mole ratios are ahead of your answers. Multiply by every number on top, divide by every number on the bottom.' : r === 4 ? 'Every mole ratio and every answer right the first time.' : 'Start with the mole ratio: the number in front of each of the two substances. Then the arithmetic.' }),
        state.att > 1 ? h('p', { class: 'best-line', text: 'Best try: ' + best + '%' + (best > pct ? '. That is the score the gradebook keeps.' : '') }) : null,
        h('div', { class: 'btnrow' }, [Steps.button('Try four new ones', newAttempt, 'primary retake'), h('span', { class: 'muted', text: SCORM.isConnected() ? 'Your best score stays in the gradebook.' : 'Standalone mode: nothing was sent to a gradebook.' })])])
    ])]));
    var grid = h('div', { class: 'grid2 review' });
    q.o.forEach(function (it, i) {
      var P = Gen.problem(Gen.byId[it[0]], it[1]), w = q.w[i];
      function mark(ok, code, name) { return h('span', { class: 'mark ' + (ok ? 'yes' : 'no') }, [(ok ? '✓ ' : '✗ ') + name + (ok ? '' : ': ' + (Ratio.WHAT[code] || ''))]); }
      grid.appendChild(Steps.panel([Work.equation(P), h('p', { class: 'say', text: Gen.prompt(P) }), Tex.render(h('div', { class: 'eq' }), Ratio.tex(P), true),
        h('p', { class: 'marks' }, [mark(w.r, w.x, 'Mole ratio'), mark(w.y, w.z, 'Answer')])], 'res'));
    });
    el.stage.appendChild(grid);
  }

  /* ------------------------------------------------------------------- boot */

  function showIntro() {
    var fresh = !state.max && !Object.keys(state.d).length;
    var box = h('div', { class: 'screen-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'introTitle' }, [
      h('h2', { id: 'introTitle', text: document.title }),
      h('p', { class: 'lead', text: fresh ? 'How much of one substance does it take to make another? The balanced equation tells you, in moles.' : 'Your work is saved. Go on from where you stopped.' }),
      h('div', { class: 'intro-road', role: 'img', 'aria-label': 'Grams of A to moles of A, across to moles of B, to grams of B. The step across is new.' }, ['g A', '→', 'mol A', '→', 'mol B', '→', 'g B'].map(function (t, i) { return h('span', { class: t === '→' ? 'eq-op' + (i === 3 ? ' new' : '') : 'stop' + (i === 2 || i === 4 ? ' new' : ''), text: t }); })),
      fresh ? h('ul', { class: 'screen-list' }, [h('li', { text: 'About ' + CONFIG.minutes + ' minutes: three short steps, then four graded problems.' }), h('li', { text: 'You should be able to change grams and liters of a gas to moles and back.' }), h('li', { text: 'Molar masses are given on the cards. Have a calculator ready.' })]) : null
    ]);
    var go = Steps.button(fresh ? 'Start' : state.fin ? 'See my results' : 'Continue', function () { el.screen.hidden = true; goTo(state.step); });
    box.appendChild(h('div', { class: 'btnrow' }, [go]));
    el.screen.innerHTML = '';
    el.screen.appendChild(box);
    el.screen.hidden = false;
    go.focus();
  }

  function start() {
    ['parts', 'stepTitle', 'counter', 'instructions', 'stage', 'next', 'back', 'nextTop', 'backTop', 'score', 'lms', 'screen'].forEach(function (id) { el[id] = $(id); });
    var connected = SCORM.init();
    el.lms.textContent = connected ? 'Connected to the LMS' : 'Standalone: no LMS detected';
    el.lms.className = 'lms ' + (connected ? 'on' : 'off');
    var params = new URLSearchParams(location.search), jump = params.get('step');
    [el.next, el.nextTop].forEach(function (b) { b.addEventListener('click', function () { goTo(state.step + 1); }); });
    [el.back, el.backTop].forEach(function (b) { b.addEventListener('click', function () { goTo(state.step - 1); }); });
    if (jump != null) {
      /* teacher links: ?step=<id or number>, &seed=<n>, &problem=<1 to 4> in the graded four,
         &show=<reaction id> for one reaction of the pool (&amount=<1 to 3>), &done for the finished problem.
         Nothing is saved or sent. */
      preview = true;
      state = newState();
      if (params.get('seed')) state.seed = +params.get('seed');
      state.max = STEPS.length - 1;
      var idx = /^\d+$/.test(jump) ? +jump - 1 : stepIndex(jump);
      state.step = Math.max(0, Math.min(STEPS.length - 1, idx));
      var id = STEPS[state.step].id;
      if (id === 'set' || id === 'results') {
        deal();
        var k = Math.max(1, Math.min(4, +params.get('problem') || 1)) - 1, one = Gen.byId[params.get('show')];
        if (one) state.q.o[k] = [one.id, Math.max(1, Math.min(3, +params.get('amount') || 1)) - 1];
        state.q.w = state.q.o.map(function (it, i) {
          var P = Gen.problem(Gen.byId[it[0]], it[1]);
          return id === 'results' || i < k || (i === k && params.has('done')) ? { c: P.path.map(function (t) { return t.slice(); }), n: P.right.slice(), a: P.ans, m: 0, D: 1, r: i === 1 ? 0 : 1, x: 'up', y: i === 2 ? 0 : 1, z: 'twice' } : {};
        });
        state.q.k = k;
      }
      goTo(state.step);
      return;
    }
    var saved = restore(SCORM.loadState());
    state = saved || newState();
    /* a new LMS attempt with an empty save still keeps the best score */
    if (!saved) state.best = SCORM.lastScore();
    persist();
    paint();
    showIntro();
  }

  return { start: start, SCHEMA: SCHEMA, STEPS: STEPS, PARTS: PARTS, TOTAL: TOTAL, newState: newState, state: function () { return state; }, right: right };
})();

document.addEventListener('DOMContentLoaded', App.start);
