/* steps.js: the lesson steps, none of them graded.
 *
 *   Steps.convert   grams to moles, moles to grams, liters of a gas to moles, one line each
 *   Steps.predict   who runs out? a guess from the grams, then the particles
 *   Steps.worked    one whole problem from grams, a line at a time
 *   Steps.check     the mass check: why grams add up and moles do not
 *   Steps.yields    theoretical, actual and percent yield, on a bar
 *   Steps.causes    what lowers or raises a percent yield, sorted
 *   Steps.mistakes  three solutions with one error each: find it, say why, fix it
 *   Steps.recall    the whole method in order, from memory
 *   Steps.quiz      choice questions, one at a time, Submit answer
 *
 * Each takes (host, st, cb): st is this step's saved state; cb.save(),
 * cb.complete(msg), cb.say(msg, kind), cb.next().
 */
var Steps = (function () {
  'use strict';
  var h = UI.h;

  function panel(title, hint, kids, cls) {
    return h('section', { class: 'panel' + (cls ? ' ' + cls : '') }, [
      h('div', { class: 'panel-head' }, [h('h3', { text: title }), hint ? h('span', { class: 'hint', text: hint }) : null])
    ].concat(kids || []));
  }
  function eq(P) { return h('p', { class: 'pic-eq', text: Chem.equation(P.rx, P.coefs) }); }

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
        return h('button', { type: 'button', class: 'choice', 'aria-pressed': 'false', onclick: function () {
          if (solved(st.a[i])) return;
          sel = k;
          buttons.forEach(function (b, j) { b.classList.toggle('selected', j === k); b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
          submit.disabled = false;
        } }, [h('span', { text: text })]);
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
        fb.textContent = 'Right. ' + q.why;
        fb.className = 'fb show good';
        nextBtn.hidden = !cb.label && last;
      }
      root.appendChild(panel(cb.title || 'Question ' + (i + 1) + ' of ' + questions.length, 'not graded', [
        q.eq ? h('p', { class: 'pic-eq', text: q.eq }) : null,
        q.node ? q.node() : null,
        h('p', { class: 'prompt', text: q.stem }),
        h('div', { class: 'choices', role: 'group', 'aria-label': 'Choices' }, buttons),
        h('div', { class: 'btnrow' }, [submit, nextBtn]), fb]));
      if (st.a[i]) mark();
    }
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
    return o;
  }

  /* --------------------------------------------- grams to moles and back */

  function convert(host, st, cb) {
    var LS = Gen.LESSON.convert, root = h('div', { class: 'conv' });
    st.t = st.t || {}; st.k = st.k || 0;
    host.appendChild(root);
    var ASK = ['How many moles are in ' + LS[0].from + ' g of water, ' + Chem.pretty(LS[0].f) + '?', 'What is the mass of ' + LS[1].from + ' mol of carbon dioxide, ' + Chem.pretty(LS[1].f) + '?',
      'How many moles are in ' + LS[2].from + ' L of nitrogen gas, ' + Chem.pretty(LS[2].f) + ', at STP?'];
    var WHY = ['Dividing by the molar mass cancels the grams.', 'Multiplying by the molar mass cancels the moles.',
      'Dividing by 22.4 L cancels the liters. It is the same for every gas at STP, so no molar mass is needed.'];
    var n0 = '';
    function draw(focus) {
      root.innerHTML = '';
      LS.forEach(function (L, k) {
        if (k > st.k) return;
        var done = k < st.k, F = Chem.pretty(L.f);
        var body = [h('p', { class: 'prompt', text: ASK[k] })];
        var pic = h('div', { class: 'conv-pic' }, Gram.inL(L) ? [Figs.gas(L, done), h('p', { class: 'muted', text: 'STP is 0 °C and 1 atm.' })]
          : [Figs.molar(L.f), h('p', { class: 'muted', text: 'One ' + F + '. Add up its atomic masses for the molar mass.' })]);
        if (done) {
          body.push(Work.math(Gram.texLine(L)));
          body.push(h('p', { class: 'fb show good' }, ['Right. ' + (Gram.inL(L) ? '' : Mass.sum(L.f) + ' = ' + Mass.text(L.f) + '. ') + WHY[k], k === st.k - 1 && n0 ? h('span', { class: 'sf', text: n0 }) : null]));
        } else {
          var fb = h('p', { class: 'fb', role: 'status' });
          var go = function () {
            var r = ln.judge();
            if (r.kind !== 'right') setTimeout(function () { Work.reveal(fb.parentNode, fb); }, 0);
            if (r.kind === 'blank') { fb.className = 'fb show tip'; fb.textContent = 'Fill in both boxes with a number, then Check.'; return; }
            if (r.kind === 'round') { fb.className = 'fb show tip'; fb.textContent = 'Rounded too far. Keep 3 significant figures.'; return; }
            if (r.kind === 'wrong') { ln.mark(r); fb.className = 'fb show bad'; fb.textContent = r.msg; return; }
            n0 = r.note || ''; st.k = k + 1; cb.save(); draw(true);
            if (st.k >= LS.length) end();
          };
          var ln = Work.line(L, st.t, String(k), { onType: cb.save, onEnter: go });
          body.push(h('div', { class: 'da-rows now' }, [ln.node]));
          body.push(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary conv-check', text: 'Check', onclick: go }), Work.tableBtn()]));
          body.push(fb);
        }
        root.appendChild(h('section', { class: 'panel' }, [h('div', { class: 'conv-grid' }, [h('div', null, body), pic])]));
      });
      if (focus) { var f = root.querySelector('input.cell'); if (f) f.focus({ preventScroll: true }); }
    }
    function end() { cb.complete('To moles: divide grams by the molar mass, and liters of a gas at STP by 22.4. Back from moles: multiply. The coefficients are not used here.'); }
    draw();
    if (st.k >= LS.length) end();
    return { done: st.k >= LS.length };
  }

  /* --------------------------------------------------------------- predict */

  var GUESS = ['N₂ runs out first', 'H₂ runs out first', 'Both run out together'];
  function predict(host, st, cb) {
    var P = Gram.make(Gen.LESSON.worked), root = h('div');
    host.appendChild(root);
    var order = UI.shuffle([0, 1, 2], UI.rng(UI.hash('guess' + cb.seed)));
    function draw() {
      root.innerHTML = '';
      var side;
      if (st.p == null) side = panel('The particles', null, [h('p', { class: 'no-pic muted', text: 'Predict first. Then you will see the particles.' })]);
      else side = panel('The same two masses, as particles', null, [Table.boxes(P, { w: 420, h: 130 }),
        h('p', { class: 'todo', text: P.g[0] + ' g of N₂ is only ' + P.t.B[0] + ' mol, because each N₂ is heavy. ' + P.g[1] + ' g of H₂ is ' + P.t.B[1] + ' mol, because each H₂ is light.' })]);
      var fb = h('p', { class: 'fb', role: 'status' });
      root.appendChild(h('div', { class: 'grid2' }, [
        panel('By mass', 'not graded', [eq(P), Figs.amounts(P),
          h('p', { class: 'prompt', text: 'These two react until one runs out. What do you predict?' }),
          h('div', { class: 'tiles', role: 'group', 'aria-label': 'Prediction' }, order.map(function (k) {
            return h('button', { type: 'button', class: 'tile guess' + (st.p === k ? ' on' : ''), disabled: st.p != null, 'data-k': String(k), text: GUESS[k], onclick: function () { st.p = k; cb.save(); draw(); root.querySelector('.runs').focus({ preventScroll: true }); } });
          })),
          st.p == null ? null : h('p', { class: 'prompt', text: 'Now decide from the particles. Each N₂ reacts with 3 H₂. Which one runs out?' }),
          st.p == null ? null : h('div', { class: 'tiles', role: 'group', 'aria-label': 'Which runs out' }, [0, 1].map(function (k) {
            return h('button', { type: 'button', class: 'tile runs' + (st.r && k === P.lim ? ' on' : ''), disabled: !!st.r, text: Bca.show(P, k), onclick: function (ev) {
              if (k !== P.lim) { ev.currentTarget.classList.add('wrong'); fb.className = 'fb show bad'; fb.textContent = 'Count them: 2 N₂ need 6 H₂, and there are 8. Which one is left?'; return; }
              st.r = 1; cb.save(); draw(); end();
            } });
          })), fb]), side]));
    }
    function end() { cb.complete((st.p === 0 ? 'Your prediction was right. ' : '') + 'N₂ runs out, although there are more grams of it. Grams cannot be compared, because the particles have different masses. Change to moles first.'); }
    draw();
    if (st.r) end();
    return { done: !!st.r };
  }

  /* -------------------------------------------------------- worked example */

  var WORKED = [
    { n: 'Grams to moles', t: 'Divide each mass by its molar mass. Now the amounts count particles.', math: ['g0', 'g1'] },
    { n: 'Limiting reactant', t: 'The moles go in Before. Divide by the coefficients: N₂ has fewer moles of reaction, so N₂ is limiting.', math: ['g0', 'g1'], upto: 'R', now: 'R' },
    { n: 'Change and After', t: 'Exactly as in the last activity: 0.500 × each coefficient, then Before + Change.', math: ['g0', 'g1'], upto: 'A', now: 'A' },
    { n: 'Moles to grams', t: 'Go back to grams only at the end. The most NH₃ that can form is 17.0 g, and 1.0 g of H₂ is left over.', math: ['m2', 'm1'], upto: 'A', now: 'A' }
  ];
  function worked(host, st, cb) {
    var P = Gram.make(Gen.LESSON.worked), root = h('div');
    host.appendChild(root);
    function tex(k) { var i = +k.charAt(1); return Work.math(Gram.texLine(k.charAt(0) === 'g' ? Gram.lineG(P, i) : Gram.lineM(P, 'A', i))); }
    function show(first) {
      root.innerHTML = '';
      var k = st.k || 0, now = WORKED[k], last = k === WORKED.length - 1;
      var btn = h('button', { type: 'button', class: 'primary worked-next', hidden: last, text: 'Show the next step →', onclick: function () { st.k = k + 1; if (st.k === WORKED.length - 1) st.r = 1; cb.save(); show(); } });
      root.appendChild(panel('Worked example', 'step ' + (k + 1) + ' of ' + WORKED.length, [
        h('p', { class: 'given-line', text: Gram.prompt(P) }),
        h('p', { class: 'todo top' }, [h('b', { text: (k + 1) + '. ' + now.n + ': ' }), now.t]),
        now.upto ? h('div', { class: 'given-math' }, now.math.map(tex)) : null,
        now.upto ? h('div', { class: 'bca-grid' }, [Table.still(P, { upto: now.upto, now: now.now, work: true }), Table.boxes(P, { after: now.upto === 'A' ? P.after : null, stack: true, w: 330, h: 80 })])
          : h('div', { class: 'bca-grid' }, [h('div', null, [h('p', { class: 'pic-eq left', text: Chem.equation(P.rx, P.coefs) }), h('div', { class: 'given-math big' }, now.math.map(tex))]), Table.boxes(P, { stack: true, w: 330, h: 104 })]),
        h('div', { class: 'btnrow' }, [btn])], 'worked'));
      if (last) cb.complete('Grams to moles, table in moles, moles back to grams. The table itself never holds grams.');
      else if (!first) btn.focus({ preventScroll: true });
    }
    show(true);
    return { done: !!st.r };
  }

  /* -------------------------------------------------------- the mass check */

  var CHECKQ = [
    { id: 'c-why', stem: 'There were 2.50 mol before and only 1.50 mol after, but the grams still add up. Why?',
      c: ['The same atoms are all still there, joined up differently', 'One gram of product counts as more than one mole', 'The leftover H₂ makes up for all the moles that went missing'],
      f: ['', 'Grams and moles are different units. Think about what happens to the atoms.', 'The leftover H₂ is already counted in the 1.50 mol. What happens to the atoms themselves?'],
      why: '4 molecules (N₂ + 3 H₂) become 2 (2 NH₃), so the moles drop. No atom is lost, so the mass stays the same.' },
    { id: 'c-use', stem: '10.0 g of one reactant and 6.0 g of another are mixed. A student works out 18.4 g of product. What does the mass check say?',
      c: ['Something is wrong: 18.4 g cannot come from 16.0 g', 'It is fine: one of the reactants must be in excess', 'It is fine: a product is heavier than its reactants'],
      f: ['', 'Excess reactant is left over. It makes the product lighter than 16.0 g, never heavier.', 'A product particle can be heavier, but there are fewer of them. The total mass cannot grow.'],
      why: 'Product and leftovers together weigh what you started with. Use this on every problem from grams.' }
  ];
  function check(host, st, cb) {
    var P = Gram.make(Gen.LESSON.worked);
    st.a = st.a || [];
    host.appendChild(panel('The worked example, in grams', null, [Figs.mass(P)]));
    var done = function () { return CHECKQ.every(function (q, i) { return solved(st.a[i]); }); };
    quiz(host, CHECKQ.map(function (q) { return shuffled(q, cb.seed); }), st, { title: 'Mass check', label: 'Next →', tried: function () { cb.save(); if (done()) cb.complete(); }, finish: cb.next });
    return { done: done() };
  }

  /* ----------------------------------------------------------------- yield */

  function yields(host, st, cb) {
    st.w = st.w || [{}, {}]; st.k = st.k || 0;
    var root = h('div');
    host.appendChild(root);
    function show() {
      root.innerHTML = '';
      var k = st.k, P = Gram.make(k ? Gen.LESSON.faded2 : Gen.LESSON.yield);
      Work.create(root, P, st.w[k], { start: k ? 'M' : 'Y', help: true, onSave: cb.save, hint: (k + 1) + ' of 2, not graded',
        onResolve: function () { if (k) end(); },
        next: { label: k ? 'Next →' : 'One more →', onClick: function () { if (k) { cb.next(); return; } st.k = 1; cb.save(); show(); window.scrollTo(0, 0); } } });
    }
    function end() { st.r = 1; cb.complete('The table gives the theoretical yield. The lab gives the actual yield. Percent yield compares them, in grams of the same product.'); }
    show();
    if (st.r) end();
    return { done: !!st.r };
  }

  var CAUSES = [
    { id: 'spill', t: 'Some of the product is spilled before it is weighed.', a: 0, x: 82, why: 'Less is weighed than was made, so the actual yield is smaller.' },
    { id: 'wet', t: 'The product is still wet when it is weighed.', a: 2, x: 109, why: 'The water is weighed too, so the actual yield looks too big. Over 100% means something else is on the balance.' },
    { id: 'early', t: 'The reaction is stopped before it is finished.', a: 0, x: 68, why: 'Some of the limiting reactant never reacts, so less product is made.' },
    { id: 'more', t: 'More of the excess reactant is added at the start.', a: 1, x: 90, why: 'The limiting reactant sets how much can form. Extra excess reactant is only left over.' },
    { id: 'side', t: 'Some of the limiting reactant makes a different product.', a: 0, x: 76, why: 'That part never becomes the product you collect, so the actual yield is smaller.' }
  ];
  var SORT = ['Lowers it', 'No change', 'Raises it'];
  function causes(host, st, cb) {
    var root = h('div'), order = UI.shuffle(CAUSES.map(function (c, i) { return i; }), UI.rng(UI.hash('cause' + cb.seed)));
    st.n = st.n || 0;
    host.appendChild(root);
    function bar(x) { return Figs.yields({ p: x, pct: x, act: (x / 5).toFixed(1), th: '20.0', f: 'of product' }); }
    function draw() {
      root.innerHTML = '';
      var over = st.n >= order.length, c = over ? null : CAUSES[order[st.n]], was = st.n ? CAUSES[order[st.n - 1]] : null;
      var fb = h('p', { class: 'fb', role: 'status' });
      root.appendChild(h('div', { class: 'grid2' }, [
        panel(over ? 'All sorted' : 'Card ' + (st.n + 1) + ' of ' + order.length, 'not graded', over ? [h('ul', { class: 'keylist' }, CAUSES.map(function (x) { return h('li', null, [h('b', { text: SORT[x.a] + ': ' }), x.t]); }))] : [
          h('p', { class: 'prompt card', text: c.t }), h('p', { class: 'todo', text: 'What does this do to the percent yield?' }),
          h('div', { class: 'tiles sort', role: 'group', 'aria-label': 'What it does to the percent yield' }, SORT.map(function (t, k) {
            return h('button', { type: 'button', class: 'tile', 'data-k': String(k), text: t, onclick: function (ev) {
              if (k !== c.a) {
                ev.currentTarget.classList.add('wrong'); fb.className = 'fb show bad';
                fb.textContent = c.a === 1 ? 'Which reactant decides how much product can form? Is that the one being added?' : 'Would the balance show more product than was made, or less?';
                return;
              }
              st.n++; cb.save(); draw();
              var f = root.querySelector('.sort .tile'); if (f) f.focus({ preventScroll: true });
              if (st.n >= order.length) end();
            } });
          })), fb]),
        panel('The bar', null, [h('p', { class: 'muted', text: was ? 'After "' + was.t + '"' : 'A careful run of this reaction usually gives 90%.' }), bar(was ? was.x : 90),
          was ? h('p', { class: 'fb show good', text: SORT[was.a] + '. ' + was.why }) : null])]));
    }
    function end() { cb.complete('Real yields are nearly always under 100%. A result over 100% means what was weighed is not all product.'); }
    draw();
    if (st.n >= order.length) end();
    return { done: st.n >= order.length };
  }

  /* ------------------------------------------------------ find the mistake */

  var LINES = [['G', 'Grams to moles'], ['B', 'Before row'], ['L', 'Limiting reactant'], ['A', 'Change and After'], ['M', 'Moles to grams'], ['Y', 'Percent yield']];
  function mistakes(host, st, cb) {
    var list = Gen.LESSON.mistakes, root = h('div');
    st.c = st.c || [];
    host.appendChild(root);
    /* the student's solution, written out */
    function solution(M, P, mark) {
      var top = M.line === 'B' ? h('p', { class: 'sol-line muted', text: 'No grams to moles step.' })
        : h('div', { class: 'did-row' }, [0, 1].map(function (i) { var L = Gram.lineG(P, i); return h('span', { class: 'did' }, [L.from + ' g ' + Bca.show(P, i) + ' = ' + L.to + ' mol ' + Bca.show(P, i)]); }));
      var end = [h('p', { class: 'sol-line' + (mark && M.line === 'M' ? ' now' : ''), text: 'Moles to grams: ' + (M.last || P.mol + ' mol × ' + Mass.text(P.sp[P.want]) + ' g/mol = ' + P.gt + ' g of ' + Bca.show(P, P.want)) })];
      if (M.line === 'Y') { var sum = (Gram.val(P.g[0]) + Gram.val(P.g[1])).toFixed(1); end.push(h('p', { class: 'sol-line' + (mark ? ' now' : ''), text: 'Percent yield: ' + P.act + ' ÷ ' + sum + ' × 100 = ' + Gram.sf(100 * Gram.val(P.act) / +sum, 3) + '%' })); }
      return [top, Table.still(P, { bad: M.bad, now: mark && M.line === 'B' ? 'B' : null })].concat(end);
    }
    function show(k) {
      root.innerHTML = '';
      var M = list[k], P = Gram.make(M), w = st.c[k] || (st.c[k] = { a: [] }), last = k === list.length - 1, title = 'Solution ' + (k + 1) + ' of ' + list.length;
      if (w.f && solved(w.a[0])) {
        root.appendChild(h('p', { class: 'fb show good', text: M.why + ' Now do that step right.' }));
        Work.create(root, P, w.t || (w.t = {}), { start: M.fix, only: true, help: true, onSave: cb.save, hint: title,
          onResolve: function () { w.r = 1; cb.save(); if (last) end(); },
          next: last ? null : { label: 'Next solution →', onClick: function () { show(k + 1); window.scrollTo(0, 0); } } });
        return;
      }
      var fb = h('p', { class: 'fb', role: 'status' }), side = h('div', { class: 'why-side' });
      if (!w.f) {
        side.appendChild(h('p', { class: 'prompt', text: 'Another student wrote this. Which is the first step that is wrong?' }));
        side.appendChild(h('div', { class: 'tiles linepick', role: 'group', 'aria-label': 'Which step is wrong?' }, LINES.filter(function (l) { return (l[0] !== 'Y' || P.ask === 'yield') && (l[0] !== 'G' || M.line !== 'B'); }).map(function (l) {
          return h('button', { type: 'button', class: 'tile', 'data-line': l[0], text: l[1], onclick: function (ev) {
            if (l[0] === M.line) { w.f = 1; cb.save(); show(k); return; }
            ev.currentTarget.classList.add('wrong'); fb.className = 'fb show bad';
            var order = LINES.map(function (x) { return x[0]; });
            fb.textContent = order.indexOf(l[0]) > order.indexOf(M.line) ? 'That step follows from an earlier mistake. Look further up.' : 'That step is right. Check the next one.';
          } });
        })));
        side.appendChild(fb);
      }
      root.appendChild(panel(title, 'one mistake; not graded', [h('p', { class: 'given-line', text: Gram.prompt(P) }),
        h('div', { class: 'sol-grid' }, [h('div', { class: 'sol' }, solution(M, P, w.f)), side])]));
      if (w.f) quiz(side, [shuffled({ id: 'm' + k, stem: M.q, c: M.c, f: M.fbs, why: M.why }, cb.seed)], w, { title: 'Right step. Now, why?', label: '',
        tried: function () { cb.save(); if (solved(w.a[0])) show(k); }, finish: function () {} });
    }
    function end() { st.r = 1; cb.complete('Three things to look for in your own work: grams in the table, a molar mass times a coefficient, and dividing by the starting mass.'); }
    var at = 0;
    while (at < list.length - 1 && st.c[at] && st.c[at].r) at++;
    show(at);
    if (st.r) end();
    return { done: !!st.r };
  }

  /* ----------------------------------------------------------- from memory */

  var ORDER = ['Change both reactants to moles', 'Write the moles in the Before row', 'Divide by the coefficients to find the limiting reactant', 'Fill in Change and After', 'Change the moles you need back to grams or liters', 'Divide the actual yield by the theoretical yield, × 100'];
  var RECALLQ = { id: 'recall', stem: 'Which number is the theoretical yield?',
    c: ['The grams of product the table says could form', 'The grams of product collected and weighed in the lab', 'The grams of both reactants added together'],
    f: ['', 'That is the actual yield. Theoretical means worked out, not weighed.', 'Some of that is often left over. Only the limiting reactant decides how much can form.'],
    why: 'It is the most that could form if the limiting reactant all became product.' };
  function recall(host, st, cb) {
    st.o = st.o || 0; st.q = st.q || { a: [] };
    var root = h('div'), order = UI.shuffle([0, 1, 2, 3, 4, 5], UI.rng(UI.hash('order' + cb.seed)));
    if (order.every(function (x, i) { return x === i; })) order.reverse();
    host.appendChild(root);
    function draw() {
      root.innerHTML = '';
      var done = st.o >= ORDER.length;
      root.appendChild(panel('Put the six steps in order', 'a percent yield problem from grams; not graded', [
        h('ol', { class: 'worked-lines ordered' }, ORDER.slice(0, st.o).map(function (t, i) { return h('li', null, [h('span', { class: 'w-name', text: (i + 1) + '.' }), t]); })),
        done ? null : h('p', { class: 'prompt', text: 'Tap step ' + (st.o + 1) + '.' }),
        done ? null : h('div', { class: 'tiles order' }, order.filter(function (k) { return k >= st.o; }).map(function (k) {
          return h('button', { type: 'button', class: 'tile', 'data-k': String(k), text: ORDER[k], onclick: function (ev) {
            if (k !== st.o) { ev.currentTarget.classList.add('wrong'); cb.say('Not yet. Something has to come before that. What do you need first?', 'bad'); return; }
            st.o++; cb.save(); cb.say('', null); draw();
            var f = root.querySelector('.order .tile, .choice'); if (f) f.focus({ preventScroll: true });
          } });
        }))]));
      if (done) quiz(root, [shuffled(RECALLQ, cb.seed)], st.q, { title: 'And the key idea', label: '', tried: function () { cb.save(); if (solved(st.q.a[0])) end(); }, finish: function () {} });
      if (solved(st.q.a[0])) end();
    }
    function end() { st.r = 1; cb.complete('That is the whole method. Next, the graded problems.'); }
    draw();
    return { done: !!st.r };
  }

  return { convert: convert, predict: predict, worked: worked, check: check, yields: yields, causes: causes, mistakes: mistakes, recall: recall, quiz: quiz, solved: solved,
           GUESS: GUESS, WORKED: WORKED, CHECKQ: CHECKQ, CAUSES: CAUSES, SORT: SORT, LINES: LINES, ORDER: ORDER, RECALLQ: RECALLQ };
})();
