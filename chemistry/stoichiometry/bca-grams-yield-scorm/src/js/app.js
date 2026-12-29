/* app.js: the steps, their order, saving, scoring.
 *
 * Parts 1 to 4 are the lesson (nothing graded): a BCA table and two
 * conversions from memory, whole problems from grams, percent yield, and
 * mistakes and recall. Part 5 is graded: four problems (a gas in liters at STP
 * in two of them), an item for each step (to moles, the three rows of the table,
 * back from moles, and percent yield where it is asked), where the first Check
 * counts.
 *
 * Score = items right the first time / 22, sent as cmi.core.score.raw (0 to
 * 100) after every item, with one cmi.interactions record each. Retakes give
 * new problems; the gradebook keeps the best.
 */
var App = (function () {
  'use strict';

  /* Bump whenever the steps, the pools or a reaction change: a save from an
     older release is then discarded. */
  var SCHEMA = 2;
  var h = UI.h;

  var PARTS = ['Warm-up', 'From grams', 'Percent yield', 'Check yourself', 'Graded', 'Results'];
  var STEPS = [
    { id: 'warm', part: 1, kind: 'bca', title: 'From memory: a BCA table',
      text: 'A table like the ones in the last activity, with nothing filled in but Before. Not graded.' },
    { id: 'convert', part: 1, kind: 'convert', title: 'From memory: grams, liters and moles',
      text: 'Fill in the blanks, with molar masses to the tenths place. Use any calculator and the periodic table button.' },
    { id: 'predict', part: 2, kind: 'predict', title: 'Can you tell from the grams?', words: true,
      text: 'A balance reads grams, not moles. Nitrogen and hydrogen make ammonia.' },
    { id: 'worked', part: 2, kind: 'worked', title: 'Grams in, grams out', words: true,
      text: 'The same mixture, worked from start to finish.' },
    { id: 'check', part: 2, kind: 'check', title: 'The mass check', words: true,
      text: 'A quick way to catch a mistake in any problem from grams.' },
    { id: 'faded', part: 2, kind: 'work', o: 'faded', opts: { start: 'T', pics: 'both', help: true }, title: 'Your turn, with some help', words: true,
      text: 'Carbon monoxide burns to make carbon dioxide. The grams and the liters are already changed to moles. Fill in the table, then go back to liters.' },
    { id: 'alone', part: 2, kind: 'work', o: 'alone', opts: { start: 'G', pics: 'before' }, title: 'A whole problem on your own', words: true,
      text: 'Copper and oxygen make copper(II) oxide. Read the units, and what the question asks for.' },
    { id: 'yields', part: 3, kind: 'yields', title: 'How much did you really get?', words: true,
      lead: ['Theoretical yield: ', 'the most product that could form, from the table. ', 'Actual yield: ', 'the product really collected and weighed. ', 'Percent yield: ', 'actual ÷ theoretical × 100.'] },
    { id: 'causes', part: 3, kind: 'causes', title: 'Why is it not 100%?', words: true,
      text: 'Five things that happen in a lab. Decide what each one does to the percent yield.' },
    { id: 'mistakes', part: 4, kind: 'mistakes', title: 'Find the mistake', words: true,
      text: 'Three solutions from other students, each with one mistake. Find the step, say why it is wrong, then do it right.' },
    { id: 'recall', part: 4, kind: 'recall', title: 'From memory: the whole method',
      text: 'The key words are put away for this one.' },
    { id: 'set', part: 5, kind: 'set', title: 'Graded problems',
      text: Gen.COUNT + ' problems. Your first Check of each step counts. Significant figures never cost you a point. Read the units and what each question asks for, and have a calculator ready.' },
    { id: 'results', part: 6, kind: 'results', title: 'Results', text: '' }
  ];
  var WORDS = [
    ['Limiting reactant', 'the reactant that runs out first and stops the reaction.'],
    ['Excess reactant', 'the reactant that is left over.'],
    ['Moles of reaction', 'how much the reaction can run: moles ÷ coefficient.'],
    ['Molar mass', 'the grams in 1 mol of a substance.'],
    ['Gas at STP', '0 °C and 1 atm. 1 mol of any gas takes up 22.4 L.'],
    ['Theoretical yield', 'the most product that could form, worked out from the table.'],
    ['Actual yield', 'the product really collected and weighed.'],
    ['Percent yield', 'actual yield ÷ theoretical yield × 100.']
  ];
  var ITEMS = Gen.ITEMS;

  var el = {}, state = null, ctl = null, preview = false;
  function $(id) { return document.getElementById(id); }
  function say(text, kind) { el.feedback.textContent = text || ''; el.feedback.className = 'feedback' + (kind ? ' ' + kind : ''); }
  function stepIndex(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return i; return -1; }
  function panel(title, hint, kids) {
    return h('section', { class: 'panel' }, [h('div', { class: 'panel-head' }, [h('h3', { text: title }), hint ? h('span', { class: 'hint', text: hint }) : null])].concat(kids || []));
  }

  /* ------------------------------------------------------------------ state */

  function newState() { return { v: SCHEMA, seed: Math.floor(Math.random() * 1e9), step: 0, max: 0, done: {}, d: {}, p: [], view: 0, fin: 0, best: 0, att: 1 }; }
  function restore(saved) {
    if (!saved || saved.v !== SCHEMA || typeof saved.seed !== 'number' || !Array.isArray(saved.p)) return null;
    saved.done = saved.done || {}; saved.d = saved.d || {};
    return saved;
  }
  function problems() { return Gen.set(state.seed); }
  function persist() { if (!preview) SCORM.saveState(state); }

  /* items right the first time: in one stage (every problem has it but percent yield), or in all */
  function rightStage(k) { return state.p.filter(function (w) { return w && w.g && w.g[k] === 1; }).length; }
  function rightItems() { return ['G', 'R', 'C', 'A', 'M', 'Y'].reduce(function (a, k) { return a + rightStage(k); }, 0); }
  function clean(w, p) { return !!w && !!w.r && Gen.items(p).every(function (k) { return w.g[k] === 1; }); }
  function finished(i) { return !!(state.p[i] && state.p[i].r); }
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
    Ptable.hide();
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
  ['convert', 'predict', 'worked', 'check', 'yields', 'causes', 'mistakes', 'recall'].forEach(function (name) {
    RENDER[name] = function (s) {
      if (s.lead) el.stage.appendChild(h('p', { class: 'word' }, s.lead.map(function (t, i) { return i % 2 ? t : h('b', { text: t }); })));
      var st = state.d[s.id] || (state.d[s.id] = {});
      var r = Steps[name](el.stage, st, { seed: state.seed, save: persist, say: say, complete: complete, next: function () { goTo(state.step + 1); } });
      if (r && r.done && !state.done[s.id]) complete();
    };
  });

  /* ---- the warm-up table, in moles; not graded */
  RENDER.bca = function (s) {
    var work = state.d[s.id] || (state.d[s.id] = {});
    ctl = Table.create(el.stage, Bca.make(Gen.LESSON.warm), work, { start: 'R', pics: 'both', onSave: persist,
      onResolve: function () { work.t = {}; complete(); }, next: { label: 'Next →', onClick: function () { goTo(state.step + 1); } } });
  };
  /* ---- a lesson problem from grams, not graded */
  RENDER.work = function (s) {
    var work = state.d[s.id] || (state.d[s.id] = {}), o = { onSave: persist, hint: 'not graded' };
    Object.keys(s.opts).forEach(function (k) { o[k] = s.opts[k]; });
    o.onResolve = function () { complete(); };
    o.next = { label: 'Next →', onClick: function () { goTo(state.step + 1); } };
    ctl = Work.create(el.stage, Gram.make(Gen.LESSON[s.o]), work, o);
  };

  /* ---- graded problems */
  function mark(w, p) { return w && w.r ? (clean(w, p) ? '★' : '✓') : ''; }
  RENDER.set = function () {
    var list = problems(), cur = current(), view = Math.min(state.view != null ? state.view : cur, cur, Gen.COUNT - 1);
    state.view = view;
    var strip = h('nav', { class: 'pstrip', 'aria-label': 'Problems' });
    list.forEach(function (p, i) {
      var w = state.p[i], r = w && w.r, what = r ? (clean(w, p) ? 'every step right on the first Check' : 'finished after a miss') : i === cur ? 'current' : 'not reached';
      strip.appendChild(h('button', { type: 'button', class: 'pnum' + (r ? (clean(w, p) ? ' first' : ' right') : '') + (i === view ? ' on' : ''), disabled: i > cur,
        'aria-label': 'Problem ' + (i + 1) + ': ' + what, 'aria-current': i === view ? 'true' : null, title: what, onclick: function () { state.view = i; goTo(state.step); } }, [String(i + 1) + mark(w, p)]));
    });
    el.stage.appendChild(strip);
    el.counter.textContent = 'Problem ' + (view + 1) + ' of ' + Gen.COUNT + '  ·  step ' + (state.step + 1) + ' of ' + STEPS.length;
    var p = list[view], work = state.p[view] || (state.p[view] = {}), last = view === Gen.COUNT - 1;
    ctl = Work.create(el.stage, p, work, {
      pics: Gen.fade(view), onSave: persist, hint: 'graded: your first Check of each step counts',
      onFirst: function (s, ok, typed, want) {
        if (!preview) SCORM.recordAnswer('p' + (view + 1) + '-' + p.id + '-' + s, typed, want, ok);
        reportScore(); paintParts();
      },
      onResolve: function () {
        var m = strip.children[view];
        m.className = 'pnum on' + (clean(work, p) ? ' first' : ' right'); m.textContent = String(view + 1) + mark(work, p);
        if (strip.children[view + 1]) strip.children[view + 1].disabled = false;
        if (solvedCount() >= Gen.COUNT) complete();
      },
      next: { label: last ? 'See your results →' : 'Next problem →', onClick: function () {
        if (last) { if (solvedCount() >= Gen.COUNT) goTo(state.step + 1); return; }
        state.view = view + 1; goTo(state.step);
      } }
    });
  };

  /* ---- results */
  function solution(p) {
    var lines = [0, 1].map(function (i) { return Gram.texLine(Gram.lineG(p, i)); });
    var end = [Gram.texLine(Gram.lineM(p, 'A', p.want))].concat(p.ask === 'yield' ? [Gram.texYield(p)] : []);
    return [h('div', { class: 'given-math' }, lines.map(Work.math)), h('div', { class: 'bca-grid' }, [Table.still(p, { work: true }), Table.boxes(p, { after: p.after, stack: true, w: 330, h: 96 })]),
      h('div', { class: 'given-math' }, end.map(Work.math)), p.ask === 'yield' ? Figs.yieldOf(p, true) : Figs.mass(p)];
  }
  RENDER.results = function () {
    if (!state.fin) {
      state.fin = 1; state.done.results = 1;
      state.best = Math.max(state.best || 0, attemptPercent());
      persist();
      if (!preview) { reportScore(); SCORM.markComplete(); }
      paintParts();
    }
    var list = problems(), right = rightItems(), pct = Math.round(100 * right / ITEMS), best = Math.round(state.best || 0);
    var ys = list.filter(function (p) { return p.ask === 'yield'; }).length;
    var SKILL = [
      ['Grams or liters to moles', rightStage('G'), Gen.COUNT, 'convert'],
      ['Moles of reaction and the limiting reactant', rightStage('R'), Gen.COUNT, 'predict'],
      ['The Change row', rightStage('C'), Gen.COUNT, 'warm'],
      ['The After row', rightStage('A'), Gen.COUNT, 'warm'],
      ['Choosing the amount, then grams or liters', rightStage('M'), Gen.COUNT, 'worked'],
      ['Percent yield', rightStage('Y'), ys, 'yields']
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
      'Grams cannot be compared. Change both reactants to moles first.',
      'The table is always in moles. Go back to grams or liters only at the end.',
      'At STP, 1 mol of any gas is 22.4 L. That is only for gases.',
      'A molar mass is for 1 mol. The coefficients are used in the table and nowhere else.',
      'Mass check: product and leftovers together weigh what you started with.',
      'Percent yield = actual ÷ theoretical × 100, both in grams of the same product.'
    ];
    el.stage.appendChild(h('div', { class: 'grid2' }, [box, panel('Big ideas', null, [h('ul', { class: 'keylist' }, ideas.map(function (t) { return h('li', { text: t }); }))])]));
    el.stage.appendChild(panel('Your problems, worked', '★ every step right on the first Check', [h('div', { class: 'review-tables' }, list.map(function (p, i) {
      var w = state.p[i] || {}, ok = clean(w, p);
      return h('details', { class: ok ? 'right' : 'wrong' }, [h('summary', null, [(ok ? '★ ' : '✓ ') + (i + 1) + '. ' + Chem.equation(p.rx, p.coefs) + '  (' + (p.ask === 'yield' ? p.pt + '% yield' : p.gt + ' ' + p.uo + ' ' + Bca.show(p, p.want) + (p.ask === 'left' ? ' left over' : '')) + ')']),
        h('p', { class: 'given-line', text: Gram.prompt(p) })].concat(solution(p)));
    }))]));
    var again = h('button', { type: 'button', class: 'primary', text: 'Start a new attempt' });
    var sure = h('div', { class: 'confirm', hidden: true }, [
      h('p', { text: 'This gives you new problems. Your best score so far (' + Math.max(best, pct) + '%) stays in the gradebook.' }),
      h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: 'Yes, start again', onclick: newAttempt }),
        h('button', { type: 'button', class: 'ghostbtn', text: 'Cancel', onclick: function () { sure.hidden = true; again.hidden = false; again.focus(); } })])]);
    again.addEventListener('click', function () { again.hidden = true; sure.hidden = false; sure.querySelector('.primary').focus(); });
    el.stage.appendChild(panel('Try it again?', null, [h('p', { class: 'muted', text: 'Parts you have already reached stay open, so you can go straight to the graded part.' }), h('div', { class: 'btnrow' }, [again]), sure]));
    say('Activity complete.', 'good');
  };

  /* ------------------------------------------------------------------ boot */

  function showIntro() {
    var P = Gram.make(Gen.LESSON.yield);
    var box = h('div', { class: 'screen-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'introTitle' }, [
      h('h2', { id: 'introTitle', text: document.title }),
      Figs.yieldOf(P, true),
      h('p', { text: 'In a lab you weigh things in grams, but reactions run in moles. Here you take grams (or liters of a gas) to moles, use a BCA table, come back from moles, and find out how much of the possible product you really got.' }),
      h('p', { text: 'You need two things you already know: BCA tables in moles, and changing grams and liters of a gas at STP to moles. Have a calculator ready.' }),
      h('p', { text: 'The lesson comes first and is not graded. Then ' + Gen.COUNT + ' graded problems. Your first Check of each step counts. About ' + CONFIG.minutes + ' minutes. Your progress is saved if you leave.' }),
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
      /* teacher links: ?step=<id or number>, &seed=<n>, &problem=<1 to 4> (add &done). Nothing is saved or sent. */
      preview = true;
      state = newState();
      if (params.get('seed')) state.seed = +params.get('seed');
      state.max = STEPS.length - 1;
      var idx = /^\d+$/.test(jump) ? +jump - 1 : stepIndex(jump);
      state.step = Math.max(0, Math.min(STEPS.length - 1, idx < 0 ? 0 : idx));
      if (params.get('problem')) {
        state.view = Math.max(0, Math.min(Gen.COUNT - 1, +params.get('problem') - 1));
        for (var k = 0; k < state.view + (params.has('done') ? 1 : 0); k++) {
          var g = {}, q = problems()[k];
          Gen.items(q).forEach(function (x) { g[x] = 1; });
          state.p[k] = { s: q.ask === 'yield' ? 'Y' : 'M', t: {}, tb: { s: 'A', t: {}, g: {}, m: 0, r: 1 }, g: g, m: 0, r: 1 };
        }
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

  return { start: start, SCHEMA: SCHEMA, STEPS: STEPS, PARTS: PARTS, ITEMS: ITEMS, WORDS: WORDS, problems: problems,
           state: function () { return state; }, ctl: function () { return ctl; }, rightItems: rightItems };
})();

document.addEventListener('DOMContentLoaded', App.start);
