/* steps.js: the lesson steps that are not a plain table, and the choice questions.
 *
 *   Steps.warm      three questions from memory about coefficients and subscripts
 *   Steps.react     predict, then run the reaction once at a time until it stops
 *   Steps.worked    the first BCA table, a row at a time, beside its picture
 *   Steps.twins     two mixtures of one reaction: which limits, and what changed?
 *   Steps.mistakes  three tables with one error each: find it, say why, fix it
 *   Steps.recall    the five steps in order, from memory
 *   Steps.quiz      choice questions, one at a time, Submit answer
 *
 * Each takes (host, st, cb): st is this step's saved state; cb.save(),
 * cb.complete(msg), cb.say(msg, kind). No lesson step is graded.
 */
var Steps = (function () {
  'use strict';
  var h = UI.h;

  function panel(title, hint, kids, cls) {
    return h('section', { class: 'panel' + (cls ? ' ' + cls : '') }, [
      h('div', { class: 'panel-head' }, [h('h3', { text: title }), hint ? h('span', { class: 'hint', text: hint }) : null])
    ].concat(kids || []));
  }
  function box(items, label, o) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'pbox-svg'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label + ': ' + Table.say(items));
    Particles.fill(svg, items, o);
    return svg;
  }

  /* ------------------------------------------------------ choice questions */

  /* st.a: [{ p: picked first, ok, x: [wrong ones tried], d: 1 once put right }] */
  function solved(a) { return !!a && !!(a.ok || a.d); }
  function quiz(host, questions, st, cb) {
    st.a = st.a || [];
    var root = h('div', { class: 'quiz' });
    host.appendChild(root);
    function show(i) {
      root.innerHTML = '';
      var q = questions[i], sel = -1, last = i === questions.length - 1;
      var fb = h('p', { class: 'fb', role: 'status' });
      var nextBtn = h('button', { type: 'button', class: 'primary quiz-next', hidden: true, text: last ? cb.label : 'Next question →', onclick: function () { if (last) cb.finish(); else show(i + 1); } });
      var submit = h('button', { type: 'button', class: 'primary submit-answer', disabled: true, text: 'Submit answer', onclick: function () {
        var a = st.a[i];
        if (sel < 0 || solved(a)) return;
        var ok = sel === q.right ? 1 : 0;
        if (!a) {
          a = st.a[i] = { p: sel, ok: ok };
          if (!ok) a.x = [sel];
          if (cb.answer) cb.answer(i, ok, q, q.choices[sel]);
        } else if (ok) a.d = 1;
        else a.x.push(sel);
        mark();
        cb.tried();
      } });
      var buttons = q.choices.map(function (text, k) {
        return h('button', { type: 'button', class: 'choice' + (q.pics ? ' pic' : ''), 'aria-pressed': 'false', onclick: function () {
          if (solved(st.a[i])) return;
          sel = k;
          buttons.forEach(function (b, j) { b.classList.toggle('selected', j === k); b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
          submit.disabled = false;
        } }, [q.pics ? box(q.pics[k], 'Box', { w: 250, h: 92, max: 1.2, scale: scale }) : null, h('span', { text: text })]);
      });
      function mark() {
        var a = st.a[i], end = solved(a), x = a.ok ? [] : a.x || [a.p];
        buttons.forEach(function (b, j) {
          var out = x.indexOf(j) >= 0;
          b.classList.remove('selected'); b.setAttribute('aria-pressed', 'false');
          b.classList.toggle('wrong', out); b.classList.toggle('struck', out);
          b.disabled = end || out;
          if (end && j === q.right) { b.classList.add('right'); b.setAttribute('aria-pressed', 'true'); }
        });
        if (!end) {
          sel = -1; submit.disabled = true;
          fb.textContent = 'Not this one. ' + q.fbs[x[x.length - 1]] + ' Try again.';
          fb.className = 'fb show bad';
          return;
        }
        if (submit.parentNode) submit.parentNode.removeChild(submit);
        fb.textContent = 'Right. ' + q.why + (a.ok || cb.ungraded ? '' : ' (Your first answer is the one that counts.)');
        fb.className = 'fb show good';
        nextBtn.hidden = !cb.label && last;
      }
      root.appendChild(panel(cb.title || 'Question ' + (i + 1) + ' of ' + questions.length, cb.ungraded ? 'not graded' : 'graded: your first Submit counts', [
        q.eq ? h('p', { class: 'pic-eq', text: q.eq }) : null,
        q.fig ? Table.boxes(q.P, { after: q.fig === 'both' ? q.P.after : undefined, w: 420, h: 104, key: true }) : null,
        q.node ? q.node() : null,
        h('p', { class: 'prompt', text: q.stem }),
        h('div', { class: 'choices' + (q.pics ? ' pics' : ''), role: 'group', 'aria-label': 'Choices' }, buttons),
        h('div', { class: 'btnrow' }, [submit, nextBtn]), fb]));
      if (st.a[i]) mark();
    }
    var scale = null;
    questions.forEach(function (q) {
      if (q.pics) scale = Math.min.apply(null, q.pics.map(function (it) { return Particles.fill(null, it, { w: 250, h: 92, max: 1.2, measure: true }); }));
    });
    var at = 0;
    while (at < questions.length - 1 && solved(st.a[at])) at++;
    show(at);
    return { show: show };
  }
  /* a fixed question, its choices in an order of the student's own; the first in q.c is right */
  function shuffled(q, seed) {
    var order = UI.shuffle(q.c.map(function (x, k) { return k; }), UI.rng(UI.hash(q.id + seed))), o = {};
    Object.keys(q).forEach(function (k) { o[k] = q[k]; });
    o.choices = order.map(function (k) { return q.c[k]; }); o.fbs = order.map(function (k) { return q.f[k]; }); o.right = order.indexOf(0);
    if (q.draw) o.pics = order.map(function (k) { return q.draw[k]; });
    return o;
  }

  /* --------------------------------------------------------------- warm-up */

  var WARM = [
    { id: 'w-coef', stem: 'What does the 3 in front of H₂ tell you?', eq: 'N₂ + 3 H₂ → 2 NH₃',
      node: function () { return h('div', { class: 'warm-fig' }, [box([{ f: 'H2', n: 3 }], 'Three hydrogen molecules', { w: 260, h: 64, max: 1.4 })]); },
      c: ['3 molecules of H₂ react each time', '3 atoms of H are in each molecule', '3 grams of H₂ are needed'],
      f: ['', 'The small 2 counts atoms inside a molecule. The number in front counts molecules.', 'Coefficients count particles, or moles of particles. They never count grams.'],
      why: 'A coefficient counts particles: 3 H₂ molecules for every 1 N₂.' },
    { id: 'w-ratio', stem: 'N₂ + 3 H₂ → 2 NH₃. If 2 N₂ molecules react, how many H₂ molecules react with them?',
      node: function () { return h('div', { class: 'warm-fig' }, [box([{ f: 'N2', n: 2 }], 'Two nitrogen molecules', { w: 260, h: 64, max: 1.4 })]); },
      c: ['6', '3', '2'],
      f: ['', '3 is enough for 1 N₂. There are 2 N₂ here.', 'They do not react 1 to 1. Each N₂ needs 3 H₂.'],
      why: 'Each N₂ needs 3 H₂, so 2 N₂ need 6. That is a mole ratio: 3 H₂ to 1 N₂.' },
    { id: 'w-pic', stem: 'Which box is 2 H₂ + O₂, exactly as the equation says?', eq: '2 H₂ + O₂ → 2 H₂O',
      draw: [[{ f: 'H2', n: 2 }, { f: 'O2', n: 1 }], [{ f: 'H2', n: 2 }, { f: 'O2', n: 2 }], [{ f: 'H2', n: 1 }, { f: 'O2', n: 1 }]],
      c: ['2 H₂ and 1 O₂', '2 H₂ and 2 O₂', '1 H₂ and 1 O₂'],
      f: ['', 'O₂ has no number in front, so its coefficient is 1.', 'The 2 in front of H₂ means two H₂ molecules.'],
      why: 'Two H₂ molecules and one O₂ molecule: the recipe for running the reaction once.' }
  ];
  function warm(host, st, cb) {
    var done = function () { return WARM.every(function (q, i) { return solved((st.a || [])[i]); }); };
    quiz(host, WARM.map(function (q) { return shuffled(q, cb.seed); }), st, { ungraded: true, title: 'From memory', label: 'Next →',
      tried: function () { cb.save(); if (done()) cb.complete(); }, finish: cb.next });
    return { done: done() };
  }

  /* ----------------------------------------------------------------- react */

  function react(host, st, cb) {
    var P = Bca.make(Gen.LESSON.react), root = h('div');
    st.n = st.n || 0;
    host.appendChild(root);
    var PRE = [
      { t: 'Only water', fb: 'It would be, if there were exactly enough of both. Run it and see.' },
      { t: 'Water and some H₂', fb: 'There is more H₂, but the reaction also uses more of it. Run it and see.' },
      { t: 'Water and some O₂', fb: 'Run it and see if you are right.' }
    ];
    function items(n) { return P.sp.map(function (f, i) { return { f: f, n: i < 2 ? P.n[i] - P.coefs[i] * n : P.coefs[i] * n }; }); }
    function draw(was) {
      root.innerHTML = '';
      var order = UI.shuffle([0, 1, 2], UI.rng(UI.hash('react' + cb.seed)));
      var now = items(st.n), over = st.n === P.runs, svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'pbox-svg'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'In the box: ' + Table.say(now));
      Particles.fill(svg, now, { w: 460, h: 170, max: 1.7, was: was == null ? null : items(was).map(function (x) { return x.n; }) });
      var log = [];
      for (var k = 0; k <= st.n; k++) {
        log.push(h('tr', { class: k === st.n ? 'now' : '' }, [h('th', { scope: 'row', text: k ? 'After run ' + k : 'Start' })].concat(items(k).map(function (x) { return h('td', { text: String(x.n) }); }))));
      }
      var go = h('button', { type: 'button', class: 'primary react-once', disabled: st.p == null || over, text: over ? 'No H₂ left: it stops' : 'Run the reaction once', onclick: function () {
        st.n++; cb.save(); draw(st.n - 1);
        if (st.n === P.runs) { root.querySelector('.react-q .tile').focus({ preventScroll: true }); }
      } });
      var guess = h('div', { class: 'tiles', role: 'group', 'aria-label': 'Prediction' }, order.map(function (k) {
        return h('button', { type: 'button', class: 'tile guess' + (st.p === k ? ' on' : ''), disabled: st.p != null, 'data-k': String(k), text: PRE[k].t, onclick: function () { st.p = k; cb.save(); draw(); root.querySelector('.react-once').focus({ preventScroll: true }); } });
      }));
      var ends = [{ t: 'H₂, even though there was more of it', ok: 1 }, { t: 'O₂, because there was less of it' }];
      if (UI.hash('end' + cb.seed) % 2) ends.reverse();
      var q = !over ? null : h('div', { class: 'react-q' }, [h('p', { class: 'prompt', text: 'Which reactant ran out and stopped the reaction?' }),
        h('div', { class: 'tiles' }, ends.map(function (c) {
          return h('button', { type: 'button', class: 'tile end' + (st.r && c.ok ? ' on' : ''), disabled: !!st.r, text: c.t, onclick: function (ev) {
            if (!c.ok) { ev.currentTarget.classList.add('wrong'); cb.say('Look at the last row: there is still 1 O₂ in the box. H₂ is the one at 0.', 'bad'); return; }
            st.r = 1; draw(); end();
          } });
        }))]);
      root.appendChild(h('div', { class: 'grid2' }, [
        panel(P.n[0] + ' H₂ and ' + P.n[1] + ' O₂', 'not graded', [h('p', { class: 'pic-eq', text: Chem.equation(P.rx, P.coefs) }), h('figure', { class: 'pbox' }, [svg]), Particles.key(Chem.elements(P.rx))]),
        panel('Predict, then run it', null, [
          h('p', { class: 'prompt', text: 'The reaction runs until it cannot run again. What will be in the box at the end?' }), guess,
          st.p != null && !over ? h('p', { class: 'fb show tip', text: PRE[st.p].fb }) : null,
          h('div', { class: 'btnrow' }, [go]),
          h('table', { class: 'runlog' }, [h('thead', null, [h('tr', null, [h('th', { text: 'In the box' })].concat(P.sp.map(function (f) { return h('th', { scope: 'col', text: Chem.pretty(f) }); })))]), h('tbody', null, log)]), q])
      ]));
    }
    function end() { cb.complete('It ran 2 times: each run needs 2 H₂, so 4 H₂ last for 2 runs, while 3 O₂ would last for 3. H₂ is the limiting reactant (it runs out first). O₂ is the excess reactant (some is left).'); }
    draw();
    if (st.r) end();
    return { done: !!st.r };
  }

  /* -------------------------------------------------------- worked example */

  var WORKED = [
    { n: 'Before', upto: 'B', now: 'B', t: 'Count what is in the box before anything reacts: 4 H₂, 3 O₂ and no water yet.' },
    { n: 'Times it can run', upto: 'R', now: 'R', hideL: true, t: 'Divide each reactant by its coefficient. 4 H₂ is enough for 2 runs. 3 O₂ is enough for 3.' },
    { n: 'Limiting reactant', upto: 'R', now: 'L', t: 'The smaller number stops the reaction. H₂ allows only 2 runs, so H₂ is limiting, even though there is more of it.' },
    { n: 'Change', upto: 'C', now: 'C', t: 'It runs 2 times. Multiply each coefficient by 2. Reactants are used up (−) and the product is made (+).' },
    { n: 'After', upto: 'A', now: 'A', after: true, t: 'Before + Change. H₂ is 0, 1 O₂ is left over, and there are 4 H₂O: the same box you saw.' }
  ];
  function worked(host, st, cb) {
    var P = Bca.make(Gen.LESSON.worked), root = h('div');
    host.appendChild(root);
    function show(first) {
      root.innerHTML = '';
      var k = st.k || 0, now = WORKED[k], last = k === WORKED.length - 1;
      var btn = h('button', { type: 'button', class: 'primary worked-next', hidden: last, text: 'Show the next step →', onclick: function () { st.k = k + 1; if (st.k === WORKED.length - 1) st.r = 1; cb.save(); show(); } });
      root.appendChild(panel('Worked example', 'step ' + (k + 1) + ' of ' + WORKED.length, [
        h('div', { class: 'bca-grid' }, [
          h('div', { class: 'bca-left' }, [Table.still(P, { upto: now.upto, now: now.now, hideL: now.hideL, work: true }),
            h('p', { class: 'todo' }, [h('b', { text: (k + 1) + '. ' + now.n + ': ' }), now.t]), h('div', { class: 'btnrow' }, [btn])]),
          Table.boxes(P, { after: now.after ? P.after : null, stack: true, w: 330, h: 104 })])], 'worked'));
      if (last) cb.complete('BCA means Before, Change, After. Those five steps work for every reaction.');
      else if (!first) btn.focus({ preventScroll: true });
    }
    show(true);
    return { done: !!st.r };
  }

  /* ----------------------------------------------------------------- twins */

  var TWINQ = { id: 'twin', stem: 'Same equation, and the same amount of O₂. Why did the limiting reactant change?',
    c: ['More CO raised its moles of reaction above that of O₂', 'More CO changed the coefficients in the equation', 'There is now more CO than there is O₂ in the Before row'],
    f: ['', 'The coefficients are the recipe. They stay 2, 1, 2 whatever you mix.', 'There was more CO than O₂ in both mixtures. Compare moles of reaction.'],
    why: 'CO went from 1.50 to 2.50 moles of reaction. O₂ stayed at 2.00, so it is now the smaller one.' };
  var BOTHQ = { id: 'both', stem: 'Keep the 2.00 mol of O₂. How much CO would make both reactants run out together?',
    c: ['4.00 mol', '2.00 mol', '1.00 mol'],
    f: ['', 'Equal moles is not equal moles of reaction: 2.00 ÷ 2 = 1.00 for CO, but O₂ has 2.00.', 'That is half as much CO. The coefficients say twice as much: 2 CO for every O₂.'],
    why: '4.00 ÷ 2 = 2.00, the same as O₂. When the moles of reaction match, both run out and nothing is left over.' };
  function twins(host, st, cb) {
    var Ps = Gen.LESSON.twins.map(Bca.make);
    st.l = st.l || [null, null]; st.q = st.q || { a: [] };
    var root = h('div');
    host.appendChild(root);
    function draw() {
      root.innerHTML = '';
      var both = st.l[0] === Ps[0].lim && st.l[1] === Ps[1].lim;
      root.appendChild(h('div', { class: 'grid2 twins' }, Ps.map(function (P, m) {
        var right = st.l[m] === P.lim;
        var tiles = h('div', { class: 'tiles', role: 'group', 'aria-label': 'Limiting reactant, mixture ' + (m + 1) }, [0, 1].map(function (v) {
          return h('button', { type: 'button', class: 'tile' + (right && v === P.lim ? ' on' : ''), disabled: right, text: Bca.show(P, v), onclick: function (ev) {
            if (v !== P.lim) { ev.currentTarget.classList.add('wrong'); fb.className = 'fb show bad'; fb.textContent = Bca.judgeLimit(P, v).msg; return; }
            st.l[m] = v; cb.save(); draw();
          } });
        }));
        var fb = h('p', { class: 'fb' + (right ? ' show good' : ''), text: right ? P.t.B[0] + ' ÷ ' + P.coefs[0] + ' = ' + P.t.R[0] + ' and ' + P.t.B[1] + ' ÷ ' + P.coefs[1] + ' = ' + P.t.R[1] + '. ' + Bca.show(P, P.lim) + ' limits.' : '' });
        return panel('Mixture ' + (m + 1) + ': ' + P.t.B[0] + ' mol CO, ' + P.t.B[1] + ' mol O₂', null, [h('p', { class: 'pic-eq', text: Chem.equation(P.rx, P.coefs) }),
          Table.boxes(P, { after: right ? P.after : null, w: 300, h: 100, key: false }), both ? null : h('p', { class: 'prompt', text: 'Which is limiting?' }), both ? null : tiles, fb]);
      })));
      if (both) quiz(root, [shuffled(TWINQ, cb.seed), shuffled(BOTHQ, cb.seed)], st.q, { ungraded: true, title: 'Compare the two', label: '',
        tried: function () { cb.save(); if (solved(st.q.a[1])) end(); }, finish: function () {} });
      if (solved(st.q.a[1])) end();
    }
    function end() { st.r = 1; cb.complete('Always compare moles of reaction. The same reaction can have a different limiting reactant every time.'); }
    draw();
    return { done: !!st.r };
  }

  /* ------------------------------------------------------ find the mistake */

  var ROWS = [['B', 'Before'], ['R', 'Limiting reactant'], ['C', 'Change'], ['A', 'After']];
  function mistakes(host, st, cb) {
    var list = Gen.LESSON.mistakes;
    st.c = st.c || [];
    var root = h('div');
    host.appendChild(root);
    function show(k) {
      root.innerHTML = '';
      var M = list[k], P = Bca.make(M), w = st.c[k] || (st.c[k] = { a: [] }), last = k === list.length - 1;
      var fb = h('p', { class: 'fb', role: 'status' });
      var title = 'Table ' + (k + 1) + ' of ' + list.length;
      if (w.f && solved(w.a[0])) {
        /* the student puts that row right */
        root.appendChild(h('p', { class: 'fb show good', text: title + ': ' + M.why + ' Now fix that row.' }));
        Table.create(root, P, w.t || (w.t = {}), { start: M.row, only: true, limitOnly: M.row === 'R', pics: 'both', help: true, onSave: cb.save,
          onResolve: function () { w.r = 1; cb.save(); if (last) end(); },
          next: last ? null : { label: 'Next table →', onClick: function () { show(k + 1); } } });
        return;
      }
      var side = w.f ? h('div', { class: 'why-side' }) : Table.boxes(P, { after: undefined, stack: true, w: 330, h: 104 });
      root.appendChild(panel(title, 'one mistake; not graded', [
        h('p', { class: 'given-line', text: Bca.prompt(P) }),
        h('div', { class: 'bca-grid' }, [Table.still(P, { bad: M.bad, L: M.L, now: w.f ? (M.row === 'R' ? 'L' : M.row) : null }), side]),
        w.f ? null : h('p', { class: 'prompt', text: 'Another student filled this in. Which is the first row that is wrong?' }),
        w.f ? null : h('div', { class: 'tiles rowpick', role: 'group', 'aria-label': 'Which row is wrong?' }, ROWS.map(function (r) {
          return h('button', { type: 'button', class: 'tile', 'data-row': r[0], text: r[1], onclick: function (ev) {
            if (r[0] === M.row) { w.f = 1; cb.save(); show(k); return; }
            ev.currentTarget.classList.add('wrong');
            fb.className = 'fb show bad';
            fb.textContent = Bca.STAGES.indexOf(r[0]) > Bca.STAGES.indexOf(M.row) ? 'That row follows from an earlier mistake. Look further up.' : 'That row is right. ' + CHECK[r[0]];
          } });
        })), fb]));
      if (w.f) quiz(side, [shuffled({ id: 'm' + k, stem: M.q, c: M.c, f: M.fbs, why: M.why }, cb.seed)], w, { ungraded: true, title: 'Right row. Now, why?', label: '',
        tried: function () { cb.save(); if (solved(w.a[0])) show(k); }, finish: function () {} });
    }
    var CHECK = { B: 'It matches the amounts in the problem. Check the next one.', R: 'The smaller moles of reaction was chosen. Check the next one.', C: 'Check the After row.', A: '' };
    function end() { st.r = 1; cb.complete('Three mistakes to look for in your own tables: coefficients in Before, fewer moles instead of fewer moles of reaction, and the same number all along Change.'); }
    var at = 0;
    while (at < list.length - 1 && st.c[at] && st.c[at].r) at++;
    show(at);
    if (st.r) end();
    return { done: !!st.r };
  }

  /* ----------------------------------------------------------- from memory */

  var ORDER = ['Write the amounts in Before', 'Divide each reactant by its coefficient', 'Pick the smaller moles of reaction', 'Multiply it by each coefficient for Change', 'Add Before and Change to get After'];
  var RECALLQ = { id: 'recall', stem: 'Finish the sentence. The limiting reactant is the one with the smaller number of ...',
    c: ['moles of reaction', 'moles in Before', 'particles in its formula'], f: ['', 'More moles can still run out first, like 4 H₂ with 3 O₂.', 'The formula does not decide it. Think of how many times the reaction can run.'],
    why: 'Moles of reaction = moles ÷ coefficient. The smaller one stops the reaction.' };
  function recall(host, st, cb) {
    st.o = st.o || 0; st.q = st.q || { a: [] };
    var root = h('div'), order = UI.shuffle([0, 1, 2, 3, 4], UI.rng(UI.hash('order' + cb.seed)));
    if (order.every(function (x, i) { return x === i; })) order.reverse();
    host.appendChild(root);
    function draw() {
      root.innerHTML = '';
      var done = st.o >= ORDER.length;
      root.appendChild(panel('Put the five steps in order', 'not graded', [
        h('ol', { class: 'worked-lines ordered' }, ORDER.slice(0, st.o).map(function (t, i) { return h('li', null, [h('span', { class: 'w-name', text: (i + 1) + '.' }), t]); })),
        done ? null : h('p', { class: 'prompt', text: 'Tap step ' + (st.o + 1) + '.' }),
        done ? null : h('div', { class: 'tiles order' }, order.filter(function (k) { return k >= st.o; }).map(function (k) {
          return h('button', { type: 'button', class: 'tile', 'data-k': String(k), text: ORDER[k], onclick: function (ev) {
            if (k !== st.o) { ev.currentTarget.classList.add('wrong'); cb.say('Not yet. Something has to come before that. What do you need first?', 'bad'); return; }
            st.o++; cb.save(); cb.say('', null); draw();
            var f = root.querySelector('.order .tile, .choice'); if (f) f.focus({ preventScroll: true });
          } });
        }))]));
      if (done) quiz(root, [shuffled(RECALLQ, cb.seed)], st.q, { ungraded: true, title: 'And the key idea', label: '',
        tried: function () { cb.save(); if (solved(st.q.a[0])) end(); }, finish: function () {} });
      if (solved(st.q.a[0])) end();
    }
    function end() { st.r = 1; cb.complete('That is the whole method. Next, the graded part.'); }
    draw();
    return { done: !!st.r };
  }

  return { warm: warm, react: react, worked: worked, twins: twins, mistakes: mistakes, recall: recall, quiz: quiz, solved: solved,
           WARM: WARM, WORKED: WORKED, TWINQ: TWINQ, BOTHQ: BOTHQ, ORDER: ORDER, RECALLQ: RECALLQ, ROWS: ROWS };
})();
