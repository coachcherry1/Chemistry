/* app.js: the steps, their order, saving and scoring.
 *
 * Four short lesson steps (not graded), a graded set of 10 mixed questions,
 * results, then optional practice. The first Check or Submit answer on each
 * graded question counts, and a wrong answer is put right before Next.
 * Score = questions right the first time / 10, sent as cmi.core.score.raw
 * (0 to 100) after every question, with one cmi.interactions record each.
 * Retakes give a new set; the gradebook keeps the best.
 */
var App = (function () {
  'use strict';

  /* Bump whenever the steps, the pools or the question types change: a save
     from an older release is then discarded. */
  var SCHEMA = 3;
  var h = UI.h;

  var PARTS = ['See the orbitals', 'Shell, subshell, orbital', 'Read the periodic table', 'Ions', 'Graded set', 'Results', 'Extra practice'];
  var STEPS = [
    { id: 'clouds', part: 1, kind: 'clouds', title: 'See the orbitals', text: 'The hydrogen atom’s orbitals, all drawn at one scale. Not graded.' },
    { id: 'words', part: 2, kind: 'words', title: 'Shell, subshell, orbital', text: 'Three words, three parts of one picture. Not graded.' },
    { id: 'read', part: 3, kind: 'read', title: 'Read the periodic table', text: 'The row gives the shell and the block gives the subshell, so the periodic table gives you the whole sequence. Not graded.' },
    { id: 'ions', part: 4, kind: 'ions', title: 'Ions', text: 'What happens to the configuration when an atom gains or loses electrons. Not graded.' },
    { id: 'set', part: 5, kind: 'set', title: 'Graded set', text: 'Ten mixed questions with a plain periodic table, like the one on the exam. Your first answer to each counts; a wrong answer is put right before you go on.' },
    { id: 'results', part: 6, kind: 'results', title: 'Results', text: '' },
    { id: 'practice', part: 7, kind: 'practice', title: 'Extra practice', text: 'Optional and not graded. Choose the kinds you want and stop whenever you like.' }
  ];

  var VOCAB = [
    ['Shell', 'how far out the electrons are, on average: the number in front. Also called an energy level.'],
    ['Subshell', 'the orbitals of one shape inside a shell: the number and letter, such as 3p. Also called a sublevel.'],
    ['Orbital', 'the region where there is a 90% chance of finding an electron. It holds up to 2 electrons. An s subshell has 1 orbital, p has 3 and d has 5.'],
    ['Electron configuration', 'the list of subshells with the number of electrons in each, in the order of the periodic table.'],
    ['Noble gas form', 'a shorter way to write it: the last noble gas in brackets stands for its electrons.'],
    ['Valence electrons', 'the electrons in the highest shell.'],
    ['Core electrons', 'all the electrons below the highest shell.'],
    ['Isoelectronic', 'having the same electron configuration.']
  ];

  var el = {}, state = null, ctl = null, preview = false;

  function $(id) { return document.getElementById(id); }
  function say(text, kind) { el.feedback.textContent = text || ''; el.feedback.className = 'feedback' + (kind ? ' ' + kind : ''); }
  function stepIndex(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return i; return -1; }
  function panel(title, hint, kids) {
    return h('section', { class: 'panel' }, [h('div', { class: 'panel-head' }, [h('h3', { text: title }), hint ? h('span', { class: 'hint', text: hint }) : null])].concat(kids || []));
  }

  /* ------------------------------------------------------------------ state */
  function newState() { return { v: SCHEMA, seed: Math.floor(Math.random() * 1e9), step: 0, max: 0, done: {}, d: {}, a: [], view: 0, fin: 0, best: 0, att: 1 }; }
  function restore(s) {
    /* version 2 had other graded questions for the same seed: a new set, with the best score kept */
    if (s && s.v === 2 && Array.isArray(s.a)) {
      var n = newState(), pct = 100 * s.a.filter(function (x) { return x && x.f === 1; }).length / Gen.COUNT;
      n.best = Math.max(+s.best || 0, s.fin ? pct : 0); n.att = (+s.att || 1) + (s.fin ? 1 : 0);
      return n;
    }
    if (!s || s.v !== SCHEMA || typeof s.seed !== 'number' || !Array.isArray(s.a)) return null;
    s.done = s.done || {}; s.d = s.d || {};
    return s;
  }
  function persist() { if (!preview) SCORM.saveState(state); }
  function questions() { return Gen.set(state.seed); }
  function solved(i) { return !!(state.a[i] && state.a[i].r); }
  function clean(i) { return !!(state.a[i] && state.a[i].f === 1); }
  function rightItems() { var n = 0; for (var i = 0; i < Gen.COUNT; i++) if (clean(i)) n++; return n; }
  function current() { for (var i = 0; i < Gen.COUNT; i++) if (!solved(i)) return i; return Gen.COUNT; }
  function attemptPercent() { return 100 * rightItems() / Gen.COUNT; }
  function reportScore() { if (!preview) SCORM.setScore(Math.max(state.best || 0, attemptPercent())); }
  function newAttempt() {
    var keep = { best: Math.max(state.best || 0, state.fin ? attemptPercent() : 0), att: (state.att || 1) + 1, max: stepIndex('set') };
    state = newState();
    state.best = keep.best; state.att = keep.att; state.max = keep.max;
    ['clouds', 'words', 'read', 'ions'].forEach(function (id) { state.done[id] = 1; });
    persist(); reportScore();
    goTo(stepIndex('set'));
  }

  function nav(name, prop, value) { el[name][prop] = value; el[name + 'Top'][prop] = value; }
  function complete() {
    state.done[STEPS[state.step].id] = 1;
    if (state.step + 1 > state.max) state.max = Math.min(state.step + 1, STEPS.length - 1);
    persist();
    nav('next', 'disabled', state.step >= STEPS.length - 1);
    paintParts();
  }

  /* ----------------------------------------------------------------- chrome */
  function paintParts() {
    el.parts.innerHTML = '';
    PARTS.forEach(function (name, k) {
      var open = k <= state.max;
      el.parts.appendChild(h('button', { type: 'button', class: 'tab' + (k === state.step ? ' current' : '') + (open ? '' : ' locked'), disabled: !open,
        'aria-current': k === state.step ? 'step' : null, onclick: function () { goTo(k); } }, [k < 5 ? (k + 1) + '  ' + name : name]));
    });
    el.score.textContent = 'Score: ' + rightItems() + ' / ' + Gen.COUNT + (state.att > 1 ? '  ·  best ' + Math.round(state.best || 0) + '%' : '');
  }
  function goTo(i) {
    if (i < 0 || i >= STEPS.length || i > state.max) return;
    ctl = null;
    state.step = i;
    persist();
    var s = STEPS[i];
    el.stepTitle.textContent = s.title;
    el.counter.textContent = 'Step ' + (i + 1) + ' of ' + STEPS.length;
    el.instructions.textContent = s.text;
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
  ['clouds', 'words', 'read', 'ions'].forEach(function (id) {
    RENDER[id] = function (s) {
      var st = state.d[id] || (state.d[id] = {});
      Steps[id](el.stage, st, { save: persist, done: function () { complete(); say('Step finished. Press Next.', 'good'); } });
    };
  });

  function mark(i) { return solved(i) ? (clean(i) ? '★' : '✓') : ''; }
  RENDER.set = function () {
    var list = questions(), cur = current();
    var view = Math.min(state.view != null ? state.view : cur, cur, Gen.COUNT - 1);
    state.view = view;
    var strip = h('nav', { class: 'pstrip', 'aria-label': 'Questions' });
    list.forEach(function (q, i) {
      var r = solved(i), what = r ? (clean(i) ? 'right the first time' : 'put right after a miss') : i === cur ? 'current' : 'not reached';
      strip.appendChild(h('button', { type: 'button', class: 'pnum' + (r ? (clean(i) ? ' first' : ' right') : '') + (i === view ? ' on' : ''), disabled: i > cur,
        'aria-label': 'Question ' + (i + 1) + ': ' + what, 'aria-current': i === view ? 'true' : null, title: what, onclick: function () { state.view = i; goTo(state.step); } }, [String(i + 1) + mark(i)]));
    });
    el.stage.appendChild(strip);
    el.counter.textContent = 'Question ' + (view + 1) + ' of ' + Gen.COUNT;
    var q = list[view], st = state.a[view] || (state.a[view] = {}), last = view === Gen.COUNT - 1;
    ctl = Ask.create(el.stage, q, st, {
      graded: true, onSave: persist,
      onFirst: function (ok, ans) {
        if (!preview) SCORM.recordAnswer((state.att > 1 ? 'a' + state.att + '-' : '') + q.id, ans, Ask.answerText(q), ok);
        persist(); reportScore(); paintParts();
      },
      onDone: function () {
        var m = strip.children[view];
        m.className = 'pnum on' + (clean(view) ? ' first' : ' right'); m.textContent = String(view + 1) + mark(view);
        if (strip.children[view + 1]) strip.children[view + 1].disabled = false;
        if (current() >= Gen.COUNT) complete();
      },
      next: { label: last ? 'See your results →' : 'Next question →', onClick: function () {
        if (last) { goTo(stepIndex('results')); return; }
        state.view = view + 1; goTo(state.step);
      } }
    });
    if (current() >= Gen.COUNT) nav('next', 'disabled', false);
  };

  RENDER.results = function () {
    if (!state.fin) {
      state.fin = 1;
      state.best = Math.max(state.best || 0, attemptPercent());
      if (!preview) { reportScore(); SCORM.markComplete(); }
    }
    complete();
    var list = questions(), right = rightItems(), pct = Math.round(attemptPercent()), best = Math.round(state.best || 0);
    var missed = list.filter(function (q, i) { return !clean(i); });
    el.stage.appendChild(h('div', { class: 'grid2' }, [
      panel(state.att > 1 ? 'Attempt ' + state.att : 'Your score', null, [
        h('p', { class: 'big-score', text: right + ' / ' + Gen.COUNT + '  (' + pct + '%)' }),
        state.att > 1 ? h('p', { class: 'best-line', text: 'Best attempt: ' + best + '%. That is the score the gradebook keeps.' }) : null,
        h('p', { text: missed.length ? 'Practice next: ' + missed.map(function (q) { return Gen.type(q.type).name.toLowerCase(); }).join('; ') + '.' : 'Every question right the first time. Come back in a few days and try a new set.' }),
        h('p', { class: 'muted', text: SCORM.isConnected() ? 'Your ' + (state.att > 1 ? 'best ' : '') + 'score has been sent to the gradebook and the activity is marked complete.' : 'Standalone mode: nothing was sent to a gradebook.' }),
        h('div', { class: 'btnrow' }, [
          h('button', { type: 'button', class: 'primary again', text: 'Try a new graded set', onclick: newAttempt }),
          h('button', { type: 'button', class: 'ghostbtn', text: 'Extra practice (not graded)', onclick: function () { goTo(stepIndex('practice')); } })])
      ]),
      panel('By question type', '★ right the first time', [h('ol', { class: 'q-review' }, list.map(function (q, i) {
        return h('li', { class: clean(i) ? 'right' : 'wrong' }, [h('span', { class: 'mark', text: clean(i) ? '★' : '✗' }), h('div', { class: 'review-body' }, [
          h('b', { text: Gen.type(q.type).name + ': ' }), Ask.answerText(q)])]);
      }))])
    ]));
    if (missed.length) {
      el.stage.appendChild(panel('Questions to look at again', null, [h('div', { class: 'missed' }, missed.map(function (q) {
        var f = q.kind === 'write' ? { counts: EC.counts(q.sp), Z: q.sp.Z } : { counts: q.fig.counts, Z: q.fig.Z, hl: q.fig.hl };
        return h('div', null, [h('p', { class: 'prompt', text: q.prompt }), h('p', null, [h('b', { text: Ask.answerText(q).replace(/^[a-z]/, function (c) { return c.toUpperCase(); }) + '. ' }), q.why]), Diagram.draw(f)]);
      }))]));
    }
    say('Activity complete.', 'good');
  };

  /* ---- optional practice: nothing is saved but the kinds chosen */
  RENDER.practice = function () {
    var on = {}, box = h('div'), last = 0, n = 0, right = 0, tally = h('span', { class: 'hint' });
    Gen.TYPES.forEach(function (t) { on[t.id] = 1; });
    function ask() {
      var ids = Gen.TYPES.map(function (t) { return t.id; }).filter(function (id) { return on[id]; });
      if (!ids.length) { box.innerHTML = ''; box.appendChild(h('p', { class: 'muted', text: 'Choose at least one kind.' })); return; }
      var q = Gen.practice(Math.floor(Math.random() * 1e9), ids, last);
      last = q.spec.Z;
      box.innerHTML = '';
      Ask.create(box, q, {}, { onFirst: function (ok) { n++; if (ok) right++; tally.textContent = right + ' of ' + n + ' right the first time'; }, next: { label: 'Another →', onClick: ask } });
    }
    el.stage.appendChild(h('details', { class: 'panel' }, [h('summary', { text: 'Choose the kinds of question' }), h('div', { class: 'types' }, Gen.TYPES.map(function (t) {
      var c = h('input', { type: 'checkbox', checked: true, onchange: function () { on[t.id] = c.checked; ask(); } });
      return h('label', null, [c, ' ' + t.name]);
    }))]));
    el.stage.appendChild(tally); el.stage.appendChild(box);
    ask();
  };

  /* ------------------------------------------------------------------ boot */
  function vocabPanel() {
    var dl = h('dl', { class: 'vocab' }, [].concat.apply([], VOCAB.map(function (x) { return [h('dt', { text: x[0] }), h('dd', { text: x[1] })]; })));
    el.vocabBox = h('section', { class: 'panel vocab-panel', id: 'vocabPanel', hidden: true, 'aria-label': 'Vocabulary' }, [
      h('div', { class: 'panel-head' }, [h('h3', { text: 'Vocabulary' }), h('button', { type: 'button', class: 'mini', text: 'Close', onclick: function () { toggleVocab(false); } })]), dl]);
    el.parts.parentNode.insertBefore(el.vocabBox, el.parts.nextSibling);
  }
  function toggleVocab(on) { el.vocabBox.hidden = !on; el.vocab.setAttribute('aria-expanded', on ? 'true' : 'false'); }

  function showIntro() {
    var ex = EC.fill(8);
    var go = h('button', { type: 'button', class: 'primary', text: state.max > 0 ? 'Continue where you left off' : 'Start' });
    el.screen.innerHTML = '';
    el.screen.appendChild(h('div', { class: 'screen-box intro', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'introTitle' }, [
      h('h2', { id: 'introTitle', text: document.title }),
      h('div', { class: 'two' }, [h('div', null, [
        h('p', { text: 'Goal: write and read the electron configurations of atoms and ions quickly, using only the periodic table.' }),
        h('p', { text: 'You need to know:' }),
        h('ul', { class: 'screen-list' }, [
          h('li', { text: 'The atomic number is the number of protons. A neutral atom has the same number of electrons.' }),
          h('li', { text: 'A positive ion has lost electrons. A negative ion has gained electrons.' })]),
        h('p', { text: 'Four short lesson steps, then ' + Gen.COUNT + ' graded questions: your first answer to each counts. About ' + CONFIG.minutes + ' minutes. Your progress is saved if you leave.' }),
        h('p', { class: 'screen-note', text: 'Everything works with a mouse, a touch screen or the keyboard.' }), go]),
        h('div', null, [h('p', null, [h('b', { text: 'O atom: ' }), EC.text(ex)]), Diagram.draw({ counts: ex, Z: 8 })])])]));
    el.screen.hidden = false;
    go.addEventListener('click', function () { el.screen.hidden = true; goTo(state.step); });
    go.focus();
  }

  function start() {
    ['parts', 'stepTitle', 'counter', 'instructions', 'stage', 'feedback', 'next', 'back', 'nextTop', 'backTop', 'score', 'lms', 'screen', 'vocab'].forEach(function (id) { el[id] = $(id); });
    vocabPanel();
    el.vocab.addEventListener('click', function () { toggleVocab(el.vocabBox.hidden); });
    var connected = SCORM.init();
    el.lms.textContent = connected ? 'Connected to the LMS' : 'Standalone: no LMS detected';
    el.lms.className = 'lms ' + (connected ? 'on' : 'off');
    var params = new URLSearchParams(location.search), jump = params.get('step');
    if (jump != null) {
      preview = true;
      state = newState();
      if (params.get('seed')) state.seed = +params.get('seed');
      state.max = STEPS.length - 1;
      var idx = /^\d+$/.test(jump) ? +jump - 1 : stepIndex(jump);
      state.step = Math.max(0, Math.min(STEPS.length - 1, idx));
      if (params.get('question')) {
        state.view = Math.max(0, Math.min(Gen.COUNT - 1, +params.get('question') - 1));
        for (var k = 0; k < state.view; k++) state.a[k] = { r: 1, f: 1 };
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

  return { start: start, SCHEMA: SCHEMA, STEPS: STEPS, PARTS: PARTS, VOCAB: VOCAB, questions: questions, state: function () { return state; }, rightItems: rightItems };
})();

document.addEventListener('DOMContentLoaded', App.start);
