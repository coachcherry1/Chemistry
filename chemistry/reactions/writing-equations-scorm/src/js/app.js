/* app.js: the order of the steps, saving and scoring.
 *
 * Five short lesson steps, four graded equations, results. Each graded
 * equation is two items: the formulas and the balancing, each right or wrong
 * at the first Submit. Score = items right / 8, sent as cmi.core.score.raw (0
 * to 100) after every item. A new try draws four other sentences; the
 * gradebook keeps the best.
 */
var App = (function () {
  'use strict';

  /* Bump whenever the steps or the sentences change: a save from an older
     release is then discarded. */
  var SCHEMA = 1, TOTAL = 8;
  var h = UI.h;

  var PARTS = ['Learn', 'Read carefully', 'Graded equations', 'Results'];
  var STEPS = [
    { id: 'elements', part: 1, title: 'Elements on their own', text: 'Write the formula of each element, just as you would in an equation. The picture shows what you typed.' },
    { id: 'watch', part: 1, title: 'From a sentence to an equation', text: 'One equation, one decision at a time.' },
    { id: 'finish', part: 1, title: 'Finish one', text: 'The left side is written. Write what forms, then balance.' },
    { id: 'read', part: 2, title: 'What reacts, what forms?', text: 'Read each sentence. Does each substance react or form?' },
    { id: 'mistake', part: 2, title: 'Find the mistake', text: '' },
    { id: 'set', part: 3, title: 'Four equations', text: 'Write each equation from its sentence. Your first answer to each step counts. Use + to add a substance.' },
    { id: 'results', part: 4, title: 'Results', text: '' }
  ];

  var el = {}, state = null, preview = false;
  function $(id) { return document.getElementById(id); }
  function stepIndex(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return i; return -1; }

  /* ------------------------------------------------------------------ state */

  function newState() { return { v: SCHEMA, seed: Math.floor(Math.random() * 1e9), step: 0, max: 0, done: {}, d: {}, q: {}, used: [], best: 0, att: 1, fin: 0 }; }
  function restore(s) {
    if (!s || s.v !== SCHEMA || typeof s.seed !== 'number' || !s.q || !s.d || !Array.isArray(s.used)) return null;
    if (s.q.o && !s.q.o.every(function (o) { return Say.byId[o[0]]; })) return null;
    s.done = s.done || {};
    return s;
  }
  function persist() { if (!preview) SCORM.saveState(state); }
  function items() { return (state.q.w || []).reduce(function (a, w) { return a.concat([w.f, w.b]); }, []); }
  function right() { return items().filter(function (v) { return v === 1; }).length; }
  function counted() { return items().filter(function (v) { return v != null; }).length; }
  function percent() { return 100 * right() / TOTAL; }
  function report() { if (!preview && counted()) SCORM.setScore(Math.max(state.best || 0, percent())); }
  function deal() {
    var o = Say.plan(UI.rng(UI.hash(state.seed + '|set|' + state.att)), state.used);
    state.q = { o: o, w: o.map(function () { return {}; }), k: 0 };
    o.forEach(function (x) { if (state.used.indexOf(x[0]) < 0) state.used.push(x[0]); });
    persist();
  }
  function newAttempt() {
    state.best = Math.max(state.best || 0, percent());
    state.att++; state.fin = 0; delete state.done.set; delete state.done.results;
    /* every kind has six sentences: once they are used up, start over */
    if (state.used.length >= Say.POOL.length) state.used = state.q.o.map(function (x) { return x[0]; });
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
        var it = Say.byId[state.q.o[k][0]], rx = Write.rxOf(it);
        if (!preview) SCORM.recordAnswer((state.att > 1 ? 'try' + state.att + '-' : '') + 'equation' + (k + 1) + '-' + it.id + (part === 'f' ? '-formulas' : '-balance'), typed, part === 'f' ? it.eq : Chem.equation(rx, it.coefs), ok);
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
    var f = sum('f'), b = sum('b');
    el.stage.appendChild(Steps.panel('', [h('div', { class: 'res-top' }, [
      h('div', null, [h('p', { class: 'big-score', text: right() + ' / ' + TOTAL + '  (' + pct + '%)' }),
        h('p', { class: 'split' }, [h('b', { text: 'Formulas ' + f + ' / 4' }), '  ·  ', h('b', { text: 'Balancing ' + b + ' / 4' })])]),
      h('div', null, [h('p', { text: f < b ? 'Work on the formulas. Read one substance at a time: is it on its own, or in a compound?' : b < f ? 'Work on the balancing. Count every atom on both sides before you submit.' : f === 4 ? 'Every equation right the first time.' : 'Formulas first, then the numbers. Check the formulas before you start to balance.' }),
        state.att > 1 ? h('p', { class: 'best-line', text: 'Best try: ' + best + '%' + (best > pct ? '. That is the score the gradebook keeps.' : '') }) : null,
        h('div', { class: 'btnrow' }, [Steps.button('Try four new ones', newAttempt, 'primary retake'), h('span', { class: 'muted', text: SCORM.isConnected() ? 'Your best score stays in the gradebook.' : 'Standalone mode: nothing was sent to a gradebook.' })])])
    ])]));
    var grid = h('div', { class: 'grid2 review' });
    q.o.forEach(function (it, i) {
      var s = Say.byId[it[0]], w = q.w[i];
      function mark(k, c, name) { return h('span', { class: 'mark ' + (w[k] ? 'yes' : 'no') }, [(w[k] ? '✓ ' : '✗ ') + name + (w[k] ? '' : ': ' + (Judge.WHAT[w[c]] || ''))]); }
      grid.appendChild(Steps.panel('', [h('p', { class: 'say', text: Say.plain(it[1] ? s.back : s.say) }), h('p', { class: 'final-eq', text: Chem.equation(Write.rxOf(s), s.coefs) }), Write.finished(s, s.l, s.r, { key: false, w: 420, h: 88, max: 0.9 }),
        h('p', { class: 'marks' }, [mark('f', 'c', 'Formulas'), mark('b', 'e', 'Balancing')])], 'res'));
    });
    el.stage.appendChild(grid);
  }

  /* ------------------------------------------------------------------- boot */

  function showIntro() {
    var fresh = !state.max && !Object.keys(state.d).length, s = Say.byId.hbr;
    var box = h('div', { class: 'screen-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'introTitle' }, [
      h('h2', { id: 'introTitle', text: document.title }),
      h('p', { class: 'lead', text: fresh ? 'A reaction is often given in words. You will turn the words into a balanced equation.' : 'Your work is saved. Go on from where you stopped.' }),
      h('p', { class: 'say', text: Say.plain(Say.byId.zni2.say) }), h('p', { class: 'intro-eq', text: 'Zn  +  ?   →   ?' }),
      fresh ? h('ul', { class: 'screen-list' }, [h('li', { text: 'About ' + CONFIG.minutes + ' minutes: five short steps, then four graded equations.' }), h('li', { text: 'You should be able to name compounds, use ion charges and balance an equation.' }), h('li', { text: 'A periodic table and the ion list are one click away.' })]) : null,
      h('p', { class: 'screen-note', text: 'Type formulas with the keyboard. Small numbers drop by themselves: Cl2 becomes Cl₂. Enter checks.' })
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
      /* teacher links: ?step=<id or number>, &seed=<n>, &equation=<1 to 4> in the graded four,
         &show=<sentence id> for one sentence of the pool, &done for the finished equation.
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
        var k = Math.max(1, Math.min(4, +params.get('equation') || 1)) - 1, one = Say.byId[params.get('show')];
        if (one && Say.POOL.indexOf(one) >= 0) state.q.o[k] = [one.id, params.has('back') && one.back ? 1 : 0];
        state.q.w = state.q.o.map(function (it, i) {
          var s = Say.byId[it[0]];
          return id === 'results' || i < k || (i === k && params.has('done')) ? { L: s.l.slice(), R: s.r.slice(), F: 1, D: 1, f: i === 1 ? 0 : 1, c: 'charge', b: i === 2 ? 0 : 1, e: 'off' } : {};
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
