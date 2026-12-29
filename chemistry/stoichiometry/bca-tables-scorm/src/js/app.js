/* app.js: the steps, their order, saving, scoring.
 *
 * Parts 1 to 4 are the lesson (nothing graded): the reaction as particles, the
 * BCA table with moles of reaction, the limiting reactant, and mistakes and
 * recall. Part 5 is graded: four choice questions (select, then Submit answer)
 * and eight tables, three items each (moles of reaction with the limiting
 * reactant, the Change row, the After row), where the first Check of a row
 * counts.
 *
 * Score = items right the first time / 28, sent as cmi.core.score.raw (0 to
 * 100) after every item, with one cmi.interactions record each. Retakes give
 * new questions and tables; the gradebook keeps the best.
 */
var App = (function () {
  'use strict';

  /* Bump whenever the steps, the pools or a reaction change: a save from an
     older release is then discarded. */
  var SCHEMA = 1;
  var h = UI.h;

  var PARTS = ['Particles', 'The BCA table', 'Limiting reactant', 'Check yourself', 'Graded', 'Results'];
  var STEPS = [
    { id: 'warm', part: 1, kind: 'warm', title: 'Warm-up: what the equation tells you',
      text: 'Three quick questions from memory. Nothing here is graded.' },
    { id: 'react', part: 1, kind: 'react', title: 'What is left?',
      text: 'Hydrogen and oxygen make water. The amounts in the box do not match the equation exactly, and that is how most real reactions are mixed.' },
    { id: 'worked', part: 2, kind: 'worked', title: 'The same reaction as a table',
      text: 'A BCA table keeps track of what you just saw: Before, Change, After. Watch it filled in one row at a time.', words: true },
    { id: 'second', part: 2, kind: 'bca', o: 'second', opts: { start: 'R', pics: 'live', help: true }, title: 'Your turn: a new mixture', words: true,
      text: 'The same equation with more H₂ and less O₂. Before is filled in. The After box follows your Change row.' },
    { id: 'moles', part: 2, kind: 'bca', o: 'moles', opts: { start: 'C', pics: 'live', help: true }, title: 'From particles to moles', words: true,
      lead: ['Moles of reaction: ', 'one mole of reaction is the equation run 6.02 × 10²³ times: 2 mol of H₂ with 1 mol of O₂. So "times it can run" becomes moles of reaction, found the same way: moles ÷ coefficient.'],
      text: 'Nobody counts single molecules, so the table is used in moles. The first rows are done. Fill in Change and After.' },
    { id: 'plenty', part: 2, kind: 'bca', o: 'plenty', opts: { start: 'R', pics: 'both', help: true }, title: 'When there is plenty of one reactant', words: true,
      lead: ['Excess: ', 'more than enough. Write xs. You do not know how much there is, so it cannot be the one that runs out.'],
      text: 'Nitrogen and hydrogen make ammonia. Only the N₂ was measured.' },
    { id: 'limit', part: 3, kind: 'bca', o: 'limit', opts: { start: 'R', pics: 'both', help: true }, title: 'Which one is limiting?', words: true,
      text: 'Now both amounts are given. Find the moles of reaction of each, pick the limiting reactant, and finish the table.' },
    { id: 'alone', part: 3, kind: 'bca', o: 'alone', opts: { start: 'B', pics: 'both', help: false }, title: 'The whole table on your own', words: true,
      text: 'Aluminum and oxygen make aluminum oxide. Fill in every row. Your answers can have any number of significant figures; if they are off, a short note says why. A calculator is fine.' },
    { id: 'twins', part: 3, kind: 'twins', title: 'Nearly the same', words: true,
      text: 'Carbon monoxide and oxygen make carbon dioxide. Two mixtures, with one amount changed. Decide which reactant is limiting in each.' },
    { id: 'mistakes', part: 4, kind: 'mistakes', title: 'Find the mistake', words: true,
      text: 'Three tables from other students. Each has one mistake. Find the row, say why it is wrong, then fix it.' },
    { id: 'recall', part: 4, kind: 'recall', title: 'From memory',
      text: 'The key words are put away for this one.' },
    { id: 'quiz', part: 5, kind: 'quiz', title: 'Graded questions',
      text: Gen.QUIZ + ' questions. Click a choice to select it (you can change it), then press Submit answer. Your first Submit counts; a wrong answer is crossed out and you try again.' },
    { id: 'set', part: 5, kind: 'set', title: 'Graded tables',
      text: Gen.COUNT + ' tables. Your first Check of each row counts. Significant figures never cost you a point. The pictures fade out as you go, so have paper and a calculator ready.' },
    { id: 'results', part: 6, kind: 'results', title: 'Results', text: '' }
  ];
  var WORDS = [
    ['Limiting reactant', 'the reactant that runs out first and stops the reaction.'],
    ['Excess reactant', 'the reactant that is left over.'],
    ['Moles of reaction', 'how much the reaction can run: moles ÷ coefficient.'],
    ['Mole ratio', 'the coefficients compared, like 2 mol H₂ to 1 mol O₂.'],
    ['BCA table', 'Before, Change, After, always in moles.']
  ];
  var GRADED = ['R', 'C', 'A'];
  var ITEMS = Gen.QUIZ + Gen.COUNT * GRADED.length;

  var el = {}, state = null, ctl = null, preview = false;
  function $(id) { return document.getElementById(id); }
  function say(text, kind) { el.feedback.textContent = text || ''; el.feedback.className = 'feedback' + (kind ? ' ' + kind : ''); }
  function stepIndex(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return i; return -1; }
  function panel(title, hint, kids) {
    return h('section', { class: 'panel' }, [h('div', { class: 'panel-head' }, [h('h3', { text: title }), hint ? h('span', { class: 'hint', text: hint }) : null])].concat(kids || []));
  }

  /* ------------------------------------------------------------------ state */

  function newState() { return { v: SCHEMA, seed: Math.floor(Math.random() * 1e9), step: 0, max: 0, done: {}, d: {}, q: { a: [] }, p: [], view: 0, fin: 0, best: 0, att: 1 }; }
  function restore(saved) {
    if (!saved || saved.v !== SCHEMA || typeof saved.seed !== 'number' || !Array.isArray(saved.p) || !saved.q || !Array.isArray(saved.q.a)) return null;
    saved.done = saved.done || {}; saved.d = saved.d || {};
    return saved;
  }
  function problems() { return Gen.set(state.seed); }
  function questions() { return Gen.quiz(state.seed); }
  function persist() { if (!preview) SCORM.saveState(state); }

  function rightQuiz() { return state.q.a.filter(function (a) { return a && a.ok; }).length; }
  function rightRow(s) { return state.p.filter(function (w) { return w && w.g && w.g[s] === 1; }).length; }
  function rightItems() { return rightQuiz() + GRADED.reduce(function (a, s) { return a + rightRow(s); }, 0); }
  function clean(w) { return !!w && !!w.r && GRADED.every(function (s) { return w.g[s] === 1; }); }
  function finished(i) { return !!(state.p[i] && state.p[i].r); }
  function quizDone() { for (var i = 0; i < Gen.QUIZ; i++) if (!Steps.solved(state.q.a[i])) return false; return true; }
  function solvedCount() { var n = 0; for (var i = 0; i < Gen.COUNT; i++) if (finished(i)) n++; return n; }
  function current() { for (var i = 0; i < Gen.COUNT; i++) if (!finished(i)) return i; return Gen.COUNT; }
  function attemptPercent() { return 100 * rightItems() / ITEMS; }
  function reportScore() { if (!preview) SCORM.setScore(Math.max(state.best || 0, attemptPercent())); }

  function newAttempt() {
    var keep = { best: Math.max(state.best || 0, state.fin ? attemptPercent() : 0), att: (state.att || 1) + 1, max: state.max };
    state = newState();
    state.best = keep.best; state.att = keep.att; state.max = keep.max;
    persist(); reportScore(); goTo(0);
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
      el.parts.appendChild(h('button', { type: 'button', class: 'tab' + (n === cur ? ' current' : '') + (open ? '' : ' locked'), disabled: !open,
        'aria-current': n === cur ? 'step' : null, onclick: function () { if (open) goTo(first); } }, [n < PARTS.length ? n + '  ' + name : name]));
    });
    el.score.textContent = 'Score: ' + rightItems() + ' / ' + ITEMS + (state.att > 1 ? '  ·  best ' + Math.round(state.best || 0) + '%' : '');
  }

  function goTo(i) {
    if (i < 0 || i >= STEPS.length || i > state.max) return;
    ctl = null;
    state.step = i;
    persist();
    var s = STEPS[i];
    el.stepTitle.textContent = s.title;
    el.counter.textContent = 'Step ' + (i + 1) + ' of ' + STEPS.length;
    el.instructions.textContent = s.text || '';
    el.instructions.hidden = !s.text;
    if (s.words) el.instructions.appendChild(h('details', { class: 'word-key' }, [h('summary', { text: 'Key words' }),
      h('ul', { class: 'words' }, WORDS.map(function (w) { return h('li', null, [h('b', { text: w[0] + ': ' }), w[1]]); }))]));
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
  ['warm', 'react', 'worked', 'twins', 'mistakes', 'recall'].forEach(function (name) {
    RENDER[name] = function (s) {
      var st = state.d[s.id] || (state.d[s.id] = {});
      var r = Steps[name](el.stage, st, { seed: state.seed, save: persist, say: say, complete: complete, next: function () { goTo(state.step + 1); } });
      if (r && r.done && !state.done[s.id]) complete();
    };
  });

  /* ---- a lesson table, not graded */
  RENDER.bca = function (s) {
    var work = state.d[s.id] || (state.d[s.id] = {}), o = { onSave: persist };
    Object.keys(s.opts).forEach(function (k) { o[k] = s.opts[k]; });
    if (s.lead) el.stage.appendChild(h('p', { class: 'word' }, [h('b', { text: s.lead[0] }), s.lead[1]]));
    o.onResolve = function () { complete(); };
    o.next = { label: 'Next →', onClick: function () { goTo(state.step + 1); } };
    ctl = Table.create(el.stage, Bca.make(Gen.LESSON[s.o]), work, o);
  };

  /* ---- graded choice questions */
  RENDER.quiz = function () {
    ctl = Steps.quiz(el.stage, questions(), state.q, {
      label: 'On to the tables →',
      answer: function (i, ok, q, picked) {
        if (!preview) SCORM.recordAnswer(q.id, picked, q.choices[q.right], !!ok);
        persist(); reportScore(); paintParts();
      },
      tried: function () { persist(); if (quizDone()) complete(); },
      finish: function () { if (quizDone()) goTo(state.step + 1); }
    });
  };

  /* ---- graded tables */
  function mark(w) { return w && w.r ? (clean(w) ? '★' : '✓') : ''; }
  RENDER.set = function () {
    var list = problems(), cur = current(), view = Math.min(state.view != null ? state.view : cur, cur, Gen.COUNT - 1);
    state.view = view;
    var strip = h('nav', { class: 'pstrip', 'aria-label': 'Tables' });
    list.forEach(function (p, i) {
      var w = state.p[i], r = w && w.r, what = r ? (clean(w) ? 'every row right on the first Check' : 'finished after a miss') : i === cur ? 'current' : 'not reached';
      strip.appendChild(h('button', { type: 'button', class: 'pnum' + (r ? (clean(w) ? ' first' : ' right') : '') + (i === view ? ' on' : ''), disabled: i > cur,
        'aria-label': 'Table ' + (i + 1) + ': ' + what, 'aria-current': i === view ? 'true' : null, title: what, onclick: function () { state.view = i; goTo(state.step); } }, [String(i + 1) + mark(w)]));
    });
    el.stage.appendChild(strip);
    el.counter.textContent = 'Table ' + (view + 1) + ' of ' + Gen.COUNT + '  ·  step ' + (state.step + 1) + ' of ' + STEPS.length;
    var p = list[view], work = state.p[view] || (state.p[view] = {}), last = view === Gen.COUNT - 1;
    ctl = Table.create(el.stage, p, work, {
      start: 'R', pics: Gen.fade(view), graded: true, onSave: persist,
      onFirst: function (s, ok, typed, want) {
        if (!preview) SCORM.recordAnswer('t' + (view + 1) + '-' + p.id + '-' + s, typed, want, ok);
        reportScore(); paintParts();
      },
      onResolve: function () {
        var m = strip.children[view];
        m.className = 'pnum on' + (clean(work) ? ' first' : ' right'); m.textContent = String(view + 1) + mark(work);
        if (strip.children[view + 1]) strip.children[view + 1].disabled = false;
        if (solvedCount() >= Gen.COUNT) complete();
      },
      next: { label: last ? 'See your results →' : 'Next table →', onClick: function () {
        if (last) { if (solvedCount() >= Gen.COUNT) goTo(state.step + 1); return; }
        state.view = view + 1; goTo(state.step);
      } }
    });
  };

  /* ---- results */
  RENDER.results = function () {
    if (!state.fin) {
      state.fin = 1; state.done.results = 1;
      state.best = Math.max(state.best || 0, attemptPercent());
      persist();
      if (!preview) { reportScore(); SCORM.markComplete(); }
      paintParts();
    }
    var list = problems(), qs = questions(), right = rightItems(), pct = Math.round(100 * right / ITEMS), best = Math.round(state.best || 0);
    var SKILL = [
      ['Questions', rightQuiz(), Gen.QUIZ, 'react'],
      ['Moles of reaction and the limiting reactant', rightRow('R'), Gen.COUNT, 'limit'],
      ['The Change row', rightRow('C'), Gen.COUNT, 'second'],
      ['The After row', rightRow('A'), Gen.COUNT, 'moles']
    ];
    var box = panel(state.att > 1 ? 'Attempt ' + state.att : 'Your score', null, [
      h('p', { class: 'big-score', text: right + ' / ' + ITEMS + '  (' + pct + '%)' }),
      h('table', { class: 'ref-table' }, [h('tbody', null, SKILL.map(function (k) {
        var low = k[1] < 0.75 * k[2], i = stepIndex(k[3]);
        return h('tr', null, [h('td', { text: k[0] }), h('td', { class: 'num', text: k[1] + ' / ' + k[2] }),
          h('td', { class: 'num' }, [low ? h('button', { type: 'button', class: 'mini', text: 'Look again: ' + STEPS[i].title, onclick: function () { goTo(i); } }) : k[1] === k[2] ? '★' : '✓'])]);
      }))]),
      state.att > 1 ? h('p', { class: 'best-line', text: 'Best attempt: ' + best + '%' + (best > pct ? '. That is the score the gradebook keeps.' : '') }) : null,
      h('p', { class: 'muted', text: SCORM.isConnected() ? 'Your ' + (state.att > 1 ? 'best ' : '') + 'score has been sent to the gradebook and the activity is marked complete.' : 'Standalone mode: nothing was sent to a gradebook.' })
    ]);
    var ideas = [
      'Moles of reaction = moles ÷ coefficient. The smaller one is the limiting reactant.',
      'Fewer moles does not mean limiting. More moles does not either.',
      'Change = the smaller moles of reaction × each coefficient. − for reactants, + for products.',
      'After = Before + Change. The limiting reactant ends at 0. It can never be negative.',
      'Both reactants run out only when their moles of reaction match.'
    ];
    el.stage.appendChild(h('div', { class: 'grid2' }, [box, panel('Big ideas', null, [h('ul', { class: 'keylist' }, ideas.map(function (t) { return h('li', { text: t }); }))])]));
    el.stage.appendChild(panel('Your tables', '★ every row right on the first Check', [h('div', { class: 'review-tables' }, list.map(function (p, i) {
      var w = state.p[i] || {};
      return h('details', { class: clean(w) ? 'right' : 'wrong' }, [h('summary', null, [(clean(w) ? '★ ' : '✓ ') + (i + 1) + '. ' + Chem.equation(p.rx, p.coefs) + '  (limiting: ' + Table.limitName(p, p.lim) + ')']),
        h('p', { class: 'given-line', text: Bca.prompt(p) }), h('div', { class: 'bca-grid' }, [Table.still(p, { work: true }), Table.boxes(p, { after: p.after, stack: true, w: 330, h: 112 })])]);
    }))]));
    el.stage.appendChild(panel('Your questions', null, [h('ol', { class: 'q-review' }, qs.map(function (q, i) {
      var a = state.q.a[i] || {};
      return h('li', { class: a.ok ? 'right' : 'wrong' }, [h('span', { class: 'mark', text: a.ok ? '★' : '✗' }), h('div', { class: 'review-body' }, [
        h('span', null, [q.eq + '. ' + q.stem + ' ', h('b', { text: q.choices[q.right] })]), h('p', { class: 'muted', text: q.why })])]);
    }))]));
    var again = h('button', { type: 'button', class: 'primary', text: 'Start a new attempt' });
    var sure = h('div', { class: 'confirm', hidden: true }, [
      h('p', { text: 'This gives you new questions and new tables. Your best score so far (' + Math.max(best, pct) + '%) stays in the gradebook.' }),
      h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: 'Yes, start again', onclick: newAttempt }),
        h('button', { type: 'button', class: 'ghostbtn', text: 'Cancel', onclick: function () { sure.hidden = true; again.hidden = false; again.focus(); } })])]);
    again.addEventListener('click', function () { again.hidden = true; sure.hidden = false; sure.querySelector('.primary').focus(); });
    el.stage.appendChild(panel('Try it again?', null, [h('p', { class: 'muted', text: 'Parts you have already reached stay open, so you can go straight to the graded part.' }), h('div', { class: 'btnrow' }, [again]), sure]));
    say('Activity complete.', 'good');
  };

  /* ------------------------------------------------------------------ boot */

  function showIntro() {
    var P = Bca.make(Gen.LESSON.react);
    var box = h('div', { class: 'screen-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'introTitle' }, [
      h('h2', { id: 'introTitle', text: document.title }),
      Table.boxes(P, { w: 280, h: 90, after: null, key: false }),
      h('p', { text: 'Mix two reactants and one of them usually runs out first. A BCA table (Before, Change, After) shows which one, how much product forms and what is left over.' }),
      h('p', { text: 'You need to know what a balanced equation means and what a mole is. Nothing else.' }),
      h('p', { text: 'The lesson comes first and is not graded. Then ' + Gen.QUIZ + ' graded questions and ' + Gen.COUNT + ' graded tables. Your first answer counts. About ' + CONFIG.minutes + ' minutes. Your progress is saved if you leave.' }),
      h('p', { class: 'screen-note', text: 'Works with a mouse, a touch screen or the keyboard (Tab between boxes, Enter to check, type − or + for a sign).' })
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
    ['parts', 'stepTitle', 'counter', 'instructions', 'stage', 'feedback', 'next', 'back', 'nextTop', 'backTop', 'score', 'lms', 'screen'].forEach(function (id) { el[id] = $(id); });
    var connected = SCORM.init();
    el.lms.textContent = connected ? 'Connected to the LMS' : 'Standalone: no LMS detected';
    el.lms.className = 'lms ' + (connected ? 'on' : 'off');
    var params = new URLSearchParams(location.search), jump = params.get('step');
    if (jump != null) {
      /* teacher links: ?step=<id or number>, &seed=<n>, &table=<1 to 8> (add &done). Nothing is saved or sent. */
      preview = true;
      state = newState();
      if (params.get('seed')) state.seed = +params.get('seed');
      state.max = STEPS.length - 1;
      var idx = /^\d+$/.test(jump) ? +jump - 1 : stepIndex(jump);
      state.step = Math.max(0, Math.min(STEPS.length - 1, idx < 0 ? 0 : idx));
      if (params.get('table')) {
        state.view = Math.max(0, Math.min(Gen.COUNT - 1, +params.get('table') - 1));
        for (var k = 0; k < state.view + (params.has('done') ? 1 : 0); k++) state.p[k] = { s: 'A', t: {}, g: { R: 1, C: 1, A: 1 }, m: 0, r: 1 };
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

  return { start: start, SCHEMA: SCHEMA, STEPS: STEPS, PARTS: PARTS, ITEMS: ITEMS, WORDS: WORDS, GRADED: GRADED, problems: problems, questions: questions,
           state: function () { return state; }, ctl: function () { return ctl; }, rightItems: rightItems };
})();

document.addEventListener('DOMContentLoaded', App.start);
