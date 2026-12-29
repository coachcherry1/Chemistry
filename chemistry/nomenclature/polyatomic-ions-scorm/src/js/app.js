/* app.js: the order of the steps, the three days, saving and scoring.
 *
 * Day 1 learns the 20 ions, Day 2 pulls them all back, Day 3 is the graded
 * quiz: 20 typed questions, one per ion, the first answer counts. Nobody is
 * locked out of a day; a student who comes on the same day is asked once to
 * wait. Score = ions right the first time / 20, sent as cmi.core.score.raw (0
 * to 100) after every question. A retake asks every ion the other way round;
 * the gradebook keeps the best.
 */
var App = (function () {
  'use strict';

  /* Bump whenever the steps or the list change: a save from an older release
     is then discarded. */
  var SCHEMA = 1, TOTAL = 20;
  var h = UI.h;

  var PARTS = ['Day 1: learn', 'Day 2: pull them back', 'Day 3: quiz', 'Results', 'More practice'];
  var STEPS = [
    { id: 'piece', part: 1, title: 'One piece, one charge', text: 'Some ions are made of more than one atom.' },
    { id: 'ates', part: 1, title: 'Six -ates', text: 'Learn these six first. Six more ions follow from them.', words: true },
    { id: 'count', part: 1, title: 'Count the O: six more ions', text: 'No new formulas to memorize here. Work each one out from an -ate.', words: true },
    { id: 'four', part: 1, title: 'Is it always four?', text: '', words: true },
    { id: 'eight', part: 1, title: 'Eight on their own', text: 'These do not follow the rule. Learn them four at a time.' },
    { id: 'mix', part: 1, title: 'All 20, mixed', text: 'Each ion both ways, from memory. A miss comes back a few questions later.', words: true },
    { id: 'cold', part: 2, title: 'All 20 again', text: 'From memory, with nothing to look at first. Each ion is asked the way that was harder on Day 1. A miss comes back, and is asked both ways.' },
    { id: 'real', part: 2, title: 'In real things', text: 'Find the ion inside each formula.' },
    { id: 'quiz', part: 3, title: 'Quiz', text: '20 questions, one for each ion. Your first answer counts. The charge has to be right too.' },
    { id: 'results', part: 4, title: 'Results', text: '' },
    { id: 'more', part: 5, title: 'More practice', text: 'Not graded. Come back any time.' }
  ];
  var WORDS = [
    ['Polyatomic ion', 'a group of atoms held together, with one charge for the whole group.'],
    ['-ate and -ite', 'two ions of the same element with O. The -ite has one O fewer. The charge is the same.'],
    ['hypo-', 'under: one O fewer than the -ite (chlorine).'],
    ['per-', 'the most O: one more than the -ate (chlorine).']
  ];

  var el = {}, state = null, preview = false;
  function $(id) { return document.getElementById(id); }
  function say(text, kind) { el.feedback.textContent = text || ''; el.feedback.className = 'feedback' + (kind ? ' ' + kind : ''); }
  function stepIndex(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return i; return -1; }
  /* the student's own date, as 2027-02-08 */
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

  /* ------------------------------------------------------------------ state */

  function zeros() { return new Array(41).join('0'); }
  function newState() { return { v: SCHEMA, seed: Math.floor(Math.random() * 1e9), step: 0, max: 0, done: {}, d: {}, m: zeros(), days: {}, q: {}, best: 0, att: 1, fin: 0 }; }
  function restore(s) {
    if (!s || s.v !== SCHEMA || typeof s.seed !== 'number' || typeof s.m !== 'string' || s.m.length !== 40 || !s.q || !s.d || !s.days) return null;
    s.done = s.done || {};
    return s;
  }
  function persist() { if (!preview) SCORM.saveState(state); }
  function right() { return (state.q.r || '').split('').filter(function (c) { return c === '1'; }).length; }
  function percent() { return 100 * right() / TOTAL; }
  function report() { if (!preview && state.q.r) SCORM.setScore(Math.max(state.best || 0, percent())); }
  function missed(c) { state.m = state.m.slice(0, c) + Math.min(9, +state.m.charAt(c) + 1) + state.m.slice(c + 1); persist(); }

  function newAttempt() {
    state.best = Math.max(state.best || 0, percent());
    state.att++;
    state.fin = 0; delete state.done.quiz; delete state.done.results;
    state.q = { o: Sched.quiz(UI.rng(UI.hash(state.seed + '|quiz|' + state.att)), state.q.o), r: '' };
    persist();
    goTo(stepIndex('quiz'));
  }

  function nav(name, prop, value) { el[name][prop] = value; el[name + 'Top'][prop] = value; }
  function complete() {
    var s = STEPS[state.step], day = { mix: 1, real: 2, quiz: 3 }[s.id];
    state.done[s.id] = 1;
    if (day && !state.days[day]) state.days[day] = today();
    if (state.step + 1 > state.max) state.max = Math.min(state.step + 1, STEPS.length - 1);
    persist();
    nav('next', 'disabled', state.step >= STEPS.length - 1);
    paint();
  }

  /* ----------------------------------------------------------------- chrome */

  /* once the quiz has started, the other days stay closed until it is finished: they show the answers */
  function busy() { return !!state.q.r && !state.done.quiz && !preview; }
  function paint() {
    el.parts.innerHTML = '';
    var cur = STEPS[state.step].part;
    PARTS.forEach(function (name, k) {
      var n = k + 1, list = STEPS.map(function (s, i) { return i; }).filter(function (i) { return STEPS[i].part === n; }), open = list[0] <= state.max && (n === cur || !busy());
      var done = n <= 3 && list.every(function (i) { return state.done[STEPS[i].id]; });
      el.parts.appendChild(h('button', { type: 'button', class: 'tab' + (n === cur ? ' current' : '') + (open ? '' : ' locked') + (done ? ' done' : ''), disabled: !open, 'aria-current': n === cur ? 'step' : null,
        onclick: function () { if (open) goTo(list[0]); } }, [name + (done ? ' ✓' : '')]));
    });
    var r = state.q.r || '';
    el.score.textContent = r ? 'Quiz: ' + right() + ' right of ' + r.length + (state.att > 1 ? '  ·  best ' + Math.round(state.best) + '%' : '') : '';
  }

  function goTo(i) {
    if (i < 0 || i >= STEPS.length || i > state.max) return;
    if (busy() && i !== stepIndex('quiz')) return;
    state.step = i;
    persist();
    var s = STEPS[i];
    el.stepTitle.textContent = s.title + (s.id === 'quiz' && state.att > 1 ? ', try ' + state.att + ': every ion the other way round' : '');
    var mine = STEPS.filter(function (x) { return x.part === s.part; });
    el.counter.textContent = mine.length > 1 ? 'Step ' + (mine.indexOf(s) + 1) + ' of ' + mine.length : '';
    el.instructions.textContent = s.text;
    el.instructions.hidden = !s.text && !s.words;
    if (s.words) el.instructions.appendChild(h('details', { class: 'word-key' }, [h('summary', { text: 'Key words' }),
      h('ul', { class: 'words' }, WORDS.map(function (w) { return h('li', null, [h('b', { text: w[0] + ': ' }), w[1]]); }))]));
    el.stage.innerHTML = '';
    say('');
    nav('back', 'disabled', i === 0 || busy());
    nav('next', 'disabled', !(state.done[s.id] || i < state.max) || i >= STEPS.length - 1);
    paint();
    var gate = GATES[s.id];
    if (gate && !preview && !state.done[s.id] && state.days[gate.after] === today() && !state['g' + gate.after]) wait(gate, i); else draw(s);
    window.scrollTo(0, 0);
  }

  /* asked once, never locked */
  var GATES = {
    cold: { after: 1, day: 2, title: 'Day 2 is best tomorrow', text: 'You finished Day 1 today. Wait for a night of sleep if you can: ions that you pull back after forgetting a little stay much longer.' },
    quiz: { after: 2, day: 3, title: 'The quiz is best tomorrow', text: 'You finished Day 2 today. If you wait a day, the quiz shows what you will still know later.' }
  };
  function wait(g, i) {
    el.stage.appendChild(Steps.panel(g.title, [h('p', { class: 'lead', text: g.text }), h('p', { class: 'muted', text: 'Your work is saved. Close this and open it again tomorrow.' }),
      h('div', { class: 'btnrow' }, [Steps.button('Start Day ' + g.day + ' now', function () { state['g' + g.after] = 1; persist(); goTo(i); }, 'ghostbtn go-now')])]));
  }

  function draw(s) {
    var x = { seed: state.seed, save: persist, say: say, complete: complete, next: function () { goTo(state.step + 1); }, missed: missed, marks: function () { return state.m; } };
    if (s.id === 'results') { results(); return; }
    if (s.id === 'quiz') {
      if (!state.q.o) { state.q = { o: Sched.quiz(UI.rng(UI.hash(state.seed + '|quiz|1'))), r: '' }; persist(); }
      if (state.done.quiz) { el.stage.appendChild(Steps.panel('', [h('p', { class: 'lead', text: 'You have finished this quiz: ' + right() + ' of ' + TOTAL + '.' }), h('div', { class: 'btnrow' }, [Steps.button('See your results', x.next)])])); return; }
      x.count = function (k, ok, code, typed) {
        var c = state.q.o[k], T = Ions.LIST[Sched.ion(c)], f = Sched.dir(c) === 0;
        if (!ok) missed(c);
        if (!preview) SCORM.recordAnswer((state.att > 1 ? 'try' + state.att + '-' : '') + T.n + (f ? '-formula' : '-name'), typed, f ? T.f + ' ' + Ions.charge(T.q) : T.n, ok);
        report(); nav('back', 'disabled', busy()); paint();
      };
      Steps.quiz(el.stage, state.q, x);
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
      nav('next', 'disabled', false);
      paint();
    }
    var q = state.q, pct = Math.round(percent()), best = Math.round(state.best);
    var got = q.o.map(function (c, k) { return { c: c, x: Ions.LIST[Sched.ion(c)], r: q.r.charAt(k) }; });
    var miss = got.filter(function (g) { return g.r !== '1'; }).sort(function (a, b) { return a.x.i - b.x.i; });
    var days = Object.keys(state.days).map(function (d) { return state.days[d]; }).filter(function (d, i, a) { return a.indexOf(d) === i; }).length;
    el.stage.appendChild(h('div', { class: 'grid2' }, [
      Steps.panel(state.att > 1 ? 'Try ' + state.att : 'Your score', [
        h('p', { class: 'big-score', text: right() + ' / ' + TOTAL + '  (' + pct + '%)' }),
        h('table', { class: 'ref-table' }, [h('tbody', null, [1, 2, 3].map(function (s) {
          var all = got.filter(function (g) { return g.x.set === s; });
          return h('tr', null, [h('td', { text: Ions.SETS[s] }), h('td', { class: 'num', text: all.filter(function (g) { return g.r === '1'; }).length + ' / ' + all.length })]);
        }))]),
        state.att > 1 ? h('p', { class: 'best-line', text: 'Best try: ' + best + '%' + (best > pct ? '. That is the score the gradebook keeps.' : '') }) : null,
        h('p', { class: 'muted', text: SCORM.isConnected() ? 'Your ' + (state.att > 1 ? 'best ' : '') + 'score has been sent to the gradebook and the activity is marked complete.' : 'Standalone mode: nothing was sent to a gradebook.' })
      ]),
      Steps.panel('Keep them', [
        h('p', { class: 'days', text: days >= 3 ? 'You spread this over ' + days + ' days. That is what makes it last.' : days === 2 ? 'You used 2 days. For the next list, use 3: it lasts longer.' : 'You did all of it on one day. A list learned in one day fades fast, so come back this week for 10 questions.' }),
        h('p', { text: 'Open this activity again before the next test. More practice has 10 questions on the ions you miss most, and a sprint.' }),
        h('div', { class: 'btnrow' }, [Steps.button('More practice', function () { goTo(stepIndex('more')); }), Steps.button('Take the quiz again', newAttempt, 'ghostbtn retake')]),
        h('p', { class: 'muted', text: 'A new try asks every ion the other way round. Your best score stays.' })
      ])
    ]));
    el.stage.appendChild(Steps.panel(miss.length ? 'Study these (' + miss.length + ')' : 'All 20 right the first time', miss.length ? [h('div', { class: 'cards small review' }, miss.map(function (g) {
      var c = Ask.card(g.x.i, { note: false, scale: 0.8 });
      c.appendChild(h('p', { class: 'slip', text: g.r === 'x' ? 'Did not know' : 'Missed: ' + Judge.WHAT[g.r] }));
      return c;
    }))] : [h('p', { class: 'lead', text: 'You know the whole list.' })]));
  }

  /* ------------------------------------------------------------------- boot */

  function showIntro() {
    var s = STEPS[state.step], fresh = !state.max && !Object.keys(state.d).length, cur = s.part, waitDay = cur < 3 && GATES[(STEPS[state.step + 1] || {}).id] && state.done[s.id];
    var part = state.fin ? 5 : waitDay ? cur + 1 : cur;
    var line = ['Learn the ions, in three small sets.', 'All 20 from memory.', 'The graded quiz: 20 questions, first answer counts.'];
    var box = h('div', { class: 'screen-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'introTitle' }, [
      h('h2', { id: 'introTitle', text: document.title }),
      h('div', { class: 'intro-pics' }, ['nitrate', 'sulfate', 'ammonium', 'hydroxide'].map(function (n) { return Draw.ion(Ions.byName[n].i, { scale: 0.85 }); })),
      h('p', { text: state.fin ? 'You have finished the quiz. Best score: ' + Math.round(state.best) + '%. Come back for a few questions whenever you like.' : 'You will use these 20 ions all year. The goal is to know each one by heart: its formula, its charge and its name.' }),
      h('ol', { class: 'day-list' }, line.map(function (t, k) {
        var n = k + 1, done = !!state.days[n];
        return h('li', { class: done ? 'done' : n === part ? 'now' : '' }, [h('b', { text: 'Day ' + n + (done ? ' ✓' : '') }), h('span', { text: t }), h('span', { class: 'muted', text: 'about ' + CONFIG.minutes[k] + ' min' })]);
      })),
      fresh ? h('p', { text: 'Three short days work better than one long one. You need to know element symbols and that ions have charges. Nothing else.' }) : null,
      h('p', { class: 'screen-note', text: 'Your work is saved when you close it. Works with the keyboard: Enter checks and goes on, Tab moves to the charge, and 1, 2, 3 or + picks it.' })
    ]);
    var go = Steps.button(fresh ? 'Start Day 1' : state.fin ? 'More practice' : waitDay ? 'Go to Day ' + part : 'Continue Day ' + part, function () { close(state.fin ? stepIndex('more') : waitDay ? state.step + 1 : state.step); });
    var row = h('div', { class: 'btnrow' }, [go, state.fin ? Steps.button('See my results', function () { close(stepIndex('results')); }, 'ghostbtn') : null]);
    function close(i) { el.screen.hidden = true; goTo(i); }
    box.appendChild(row);
    el.screen.innerHTML = '';
    el.screen.appendChild(box);
    el.screen.hidden = false;
    go.focus();
  }

  function start() {
    ['parts', 'stepTitle', 'counter', 'instructions', 'stage', 'feedback', 'next', 'back', 'nextTop', 'backTop', 'score', 'lms', 'screen'].forEach(function (id) { el[id] = $(id); });
    var connected = SCORM.init();
    el.lms.textContent = connected ? 'Connected to the LMS' : 'Standalone: no LMS detected';
    el.lms.className = 'lms ' + (connected ? 'on' : 'off');
    var params = new URLSearchParams(location.search), jump = params.get('step');
    [el.next, el.nextTop].forEach(function (b) { b.addEventListener('click', function () { goTo(state.step + 1); }); });
    [el.back, el.backTop].forEach(function (b) { b.addEventListener('click', function () { goTo(state.step - 1); }); });
    if (jump != null) {
      /* teacher links: ?step=<id or number>, &seed=<n>, &stage=<n> for a step with several screens,
         &question=<1 to 20> in the quiz. Nothing is saved or sent. */
      preview = true;
      state = newState();
      if (params.get('seed')) state.seed = +params.get('seed');
      state.max = STEPS.length - 1;
      var idx = /^\d+$/.test(jump) ? +jump - 1 : stepIndex(jump), id = STEPS[state.step = Math.max(0, Math.min(STEPS.length - 1, idx))].id;
      if (params.get('stage')) state.d[id] = { s: Math.max(0, params.get('stage') - 1) };
      if (id === 'quiz' || id === 'results') {
        state.q = { o: Sched.quiz(UI.rng(UI.hash(state.seed + '|quiz|1'))), r: '' };
        var k = id === 'results' ? 20 : Math.max(1, Math.min(20, +params.get('question') || 1)) - 1;
        for (var j = 0; j < k; j++) state.q.r += j % 4 === 3 ? 'oqx'.charAt(j % 3) : '1';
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

  return { start: start, SCHEMA: SCHEMA, STEPS: STEPS, PARTS: PARTS, WORDS: WORDS, TOTAL: TOTAL, GATES: GATES, newState: newState, state: function () { return state; }, right: right };
})();

document.addEventListener('DOMContentLoaded', App.start);
