/* steps.js: the lesson steps and the graded four.
 *
 * Each step is Steps[id](host, st, x): st is what is saved for the step, x has
 * seed, save(), complete() and next(). Nothing in the lesson is graded. The
 * whole lesson uses one reaction, N₂ + 3 H₂ → 2 NH₃.
 */
var Steps = (function () {
  'use strict';
  var h = UI.h;

  function panel(kids, cls) { return h('section', { class: 'panel' + (cls ? ' ' + cls : '') }, kids); }
  function button(text, fn, cls) { return Work.btn(text, fn, cls || 'primary'); }

  /* a choice may be words or a fraction [top, bottom] */
  function face(c) { return Array.isArray(c) ? [h('span', { class: 'frac' }, [h('span', { text: c[0] }), h('span', { class: 'bar' }), h('span', { text: c[1] })])] : [c]; }
  /* a lesson question answered on the click; a wrong choice is struck out with its reason.
     q: { stem, c: [[words or fraction, why it is wrong], ...] (the first is right), why } */
  function choice(host, q, st, seed, done) {
    var order = UI.shuffle(q.c.map(function (c, k) { return k; }), UI.rng(UI.hash(seed + q.stem)));
    var fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }), box = h('div', { class: 'choices n' + q.c.length });
    st.x = st.x || [];
    var btns = order.map(function (k) { return h('button', { type: 'button', class: 'choice', 'data-k': k, 'aria-label': Array.isArray(q.c[k][0]) ? q.c[k][0].join(' over ') : null, onclick: function () { press(k); } }, face(q.c[k][0])); });
    btns.forEach(function (b) { box.appendChild(b); });
    host.appendChild(h('div', { class: 'ask' }, [h('p', { class: 'stem', text: q.stem }), box, fb]));
    function paint() {
      var over = st.x.indexOf(0) >= 0;
      btns.forEach(function (b) { var k = +b.getAttribute('data-k'); if (st.x.indexOf(k) >= 0) { b.classList.add(k ? 'struck' : 'right'); b.disabled = true; } if (over) b.disabled = true; });
      if (over && q.why) { fb.className = 'fb show good'; fb.textContent = q.why; }
    }
    function press(k) {
      st.x.push(k);
      if (k) { fb.className = 'fb show bad'; fb.textContent = q.c[k][1] + ' Pick again.'; } else fb.className = 'fb';
      paint(); done(!k);
    }
    paint();
  }

  /* ----------------------------------------------------- 1. the new road */

  var PREDICT = { stem: 'How many moles of NH₃ form from 6 mol of H₂?',
    c: [['4 mol', ''], ['6 mol', 'That is one for one. In the picture, 3 H₂ make 2 NH₃.'], ['9 mol', 'That is more NH₃ than H₂. In the picture, 3 H₂ make only 2 NH₃.']] };
  var CARD = { stem: 'Which card compares N₂ with NH₃?',
    c: [['1 mol N₂ = 2 mol NH₃', ''], ['2 mol N₂ = 3 mol NH₃', 'Those are the small numbers in N₂ and NH₃. They count atoms. Use the numbers in front.'], ['3 mol N₂ = 2 mol NH₃', 'The 3 belongs to H₂. No number in front of N₂ means 1.']],
    why: 'Yes. Every pair of substances in the equation has its own mole ratio.' };

  /* the equation run once, or twice: a second copy under the first */
  function picture(times) {
    var box = h('div', { class: 'runs' });
    for (var k = 1; k <= 2; k++) {
      var L = h('div', { class: 'pbox' }), R = h('div', { class: 'pbox' }), a = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), b = a.cloneNode();
      [[a, L, '1 N₂ and 3 H₂'], [b, R, '2 NH₃']].forEach(function (p) { p[0].setAttribute('class', 'pbox-svg'); p[0].setAttribute('role', 'img'); p[0].setAttribute('aria-label', p[2]); p[1].appendChild(p[0]); });
      Particles.pair(a, [{ f: 'N2', n: 1 }, { f: 'H2', n: 3 }], b, [{ f: 'NH3', n: 2 }], { w: 270, h: 72, max: 1.2 });
      box.appendChild(h('div', { class: 'pics' + (k > times ? ' wait' : ''), 'aria-hidden': k > times ? 'true' : null }, [L, h('span', { class: 'eq-op', text: '→' }), R]));
    }
    box.appendChild(h('p', { class: 'muted cap', text: times === 1 ? 'Once: 3 H₂ make 2 NH₃.' : 'Twice: 6 H₂ make 4 NH₃.' }));
    return box;
  }
  function road(host, st, x) {
    st.p = st.p || {}; st.q = st.q || {};
    var P = Gen.problem(Gen.LESSON.watch), pic = h('div'), ask = h('div'), rule = h('div');
    host.appendChild(panel([h('div', null, [Work.equation(P), pic]), h('div', null, [ask, rule])], 'lesson two'));
    function right(s) { return (s.x || []).indexOf(0) >= 0; }
    function draw() {
      pic.innerHTML = ''; pic.appendChild(picture(right(st.p) ? 2 : 1));
      ask.innerHTML = ''; rule.innerHTML = '';
      if (!right(st.p)) { choice(ask, PREDICT, st.p, x.seed, function (ok) { x.save(); if (ok) { draw(); var b = rule.querySelector('.choice'); if (b) b.focus({ preventScroll: true }); } }); return; }
      ask.appendChild(h('p', { class: 'fb show good', text: 'Yes, 4 mol. Twice the H₂ makes twice the NH₃. The numbers in front count particles, so they count moles too.' }));
      rule.appendChild(h('div', { class: 'rule' }, [h('div', { class: 'bigcard' }, [h('b', { text: '3 mol H₂' }), h('span', { class: 'eqs', text: '=' }), h('b', { text: '2 mol NH₃' })]),
        h('p', null, [h('b', { text: 'Mole ratio: ' }), 'moles of one substance compared with moles of another, from the numbers in front (the coefficients) of the balanced equation.'])]));
      choice(rule, CARD, st.q, x.seed, function (ok) { x.save(); if (ok) x.complete(); });
      if (right(st.q)) x.complete();
    }
    draw();
  }

  /* --------------------------------------------------------- 2. watch one */

  /* the student chooses each conversion, then it is put in the chain */
  var WATCH = [
    { stem: 'You have grams of H₂. Which conversion comes first?',
      c: [[['1 mol H₂', '2.0 g H₂'], ''], [['2.0 g H₂', '1 mol H₂'], 'Upside down: g H₂ has to be on the bottom to cancel.'], [['2 mol NH₃', '3 mol H₂'], 'Coefficients count moles, not grams. Change to moles first.']] },
    { stem: 'You have moles of H₂. How do you get to moles of NH₃?',
      c: [[['2 mol NH₃', '3 mol H₂'], ''], [['3 mol H₂', '2 mol NH₃'], 'Upside down: mol H₂ has to be on the bottom to cancel.'], [['1 mol NH₃', '1 mol H₂'], 'The equation does not say one for one. Read the numbers in front.']] },
    { stem: 'You have moles of NH₃. The question asks for grams.',
      c: [[['17.0 g NH₃', '1 mol NH₃'], ''], [['34.0 g NH₃', '1 mol NH₃'], 'That is 2 × 17.0. A molar mass is for 1 mol. The 2 is already in the mole ratio.'], [['22.4 L NH₃', '1 mol NH₃'], '22.4 L is for liters of a gas at STP. The question asks for grams.']] }
  ];
  function watch(host, st, x) {
    var P = Gen.problem(Gen.LESSON.watch), map = MoleMap.create(P), chain = h('div'), run = h('p', { class: 'run', 'aria-live': 'polite' }), slot = h('div');
    st.k = st.k || 0; st.w = st.w || {};
    host.appendChild(h('section', { class: 'panel work lesson' }, [h('div', { class: 'work-main' }, [Work.equation(P), h('p', { class: 'prompt', text: Gen.prompt(P) }), chain, run, slot]), h('div', { class: 'work-side' }, [map.el])]));
    /* 12.0 g H₂ → 6.00 mol H₂ → ... */
    function amounts(k) {
      var out = [P.amt + ' ' + Ratio.unit(P, P.start)];
      for (var i = 1; i <= k; i++) { var t = P.path.slice(0, i); out.push(Ratio.sf(Ratio.value(P, t, P.right), 3) + ' ' + Ratio.unit(P, Ratio.top(P, t[i - 1])[1])); }
      return out;
    }
    function draw() {
      var k = st.k, t = P.path.slice(0, k), am = amounts(k);
      chain.innerHTML = ''; chain.appendChild(Work.view(P, t, P.right, { end: k === WATCH.length ? am[k] : '' }));
      run.innerHTML = ''; run.hidden = !k;
      am.forEach(function (a, i) { if (i) run.appendChild(h('span', { class: 'eq-op', text: '→' })); run.appendChild(h(i === k ? 'b' : 'span', { text: a })); });
      map.update(t);
      slot.innerHTML = '';
      if (k >= WATCH.length) {
        slot.appendChild(h('div', { class: 'fb show good', role: 'status' }, [h('p', { text: 'Grams to moles, across by the mole ratio, moles to grams. Every unit cancels except g NH₃.' }), h('p', { text: 'On a calculator: ' + Ratio.keys(P) + ' = ' + P.ans })]));
        x.complete(); return;
      }
      choice(slot, WATCH[k], st.w, x.seed, function (ok) { if (ok) { st.k++; st.w = {}; } x.save(); if (ok) { draw(); var b = slot.querySelector('.choice'); if (b) b.focus({ preventScroll: true }); } });
    }
    draw();
  }

  /* --------------------------------------- 3. fix one, then finish it */

  var MIS = { tiles: [['s0', 1], ['r', 0]], bad: 1, why: 'Look at the units: L N₂ is on the bottom, so it cancels the liters. This one is right.' };
  function fix(host, st, x) {
    var P = Gen.problem(Gen.LESSON.fix);
    st.x = st.x || [];
    if (st.x.indexOf(MIS.bad) < 0) {
      var map = MoleMap.create(P), fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }), slot = h('div');
      host.appendChild(h('section', { class: 'panel work lesson' }, [h('div', { class: 'work-main' }, [Work.equation(P), h('p', { class: 'prompt', text: Gen.prompt(P) }), h('p', { class: 'muted', text: 'A student placed two cards. One is wrong.' }), slot, h('p', { class: 'stem', text: 'Click the conversion that is wrong.' }), fb]), h('div', { class: 'work-side' }, [map.el])]));
      map.update([]);
      var paint = function () { slot.innerHTML = ''; slot.appendChild(Work.view(P, MIS.tiles, P.right, { bad: st.x, pick: function (i) {
        st.x.push(i);
        if (i === MIS.bad) { st.w = { c: MIS.tiles.map(function (t) { return t.slice(); }), n: P.right.slice(), a: '' }; x.save(); host.innerHTML = ''; fix(host, st, x); var f = host.querySelectorAll('.fl')[1]; if (f) f.focus({ preventScroll: true }); return; }
        x.save(); paint(); fb.className = 'fb show bad'; fb.textContent = MIS.why + ' Pick again.';
      } })); };
      paint();
      return;
    }
    Work.create(host, { P: P, work: st.w, prompt: Gen.prompt(P), lead: 'Yes: mol N₂ is on top twice, so it cannot cancel. Flip that card, add the last one, type the answer.', save: x.save, done: function () { x.complete(); } });
  }

  /* ---------------------------------------------------------- the graded 4 */

  /* q: { o: [[id, amount] x 4], w: [work x 4], k: the one on screen }.
     The last problem has no mole map: the student plans the route alone (the teacher). */
  function set(host, q, x) {
    var strip = h('div', { class: 'pstrip', role: 'group', 'aria-label': 'Problems' }), slot = h('div');
    host.appendChild(h('div', { class: 'striprow' }, [strip, h('span', { class: 'muted', text: 'Build the conversions, type both numbers of the mole ratio, then the answer. One card is not needed. Your first Check counts.' })])); host.appendChild(slot);
    function open(k) {
      q.k = k; x.save(); paint();
      slot.innerHTML = '';
      var it = q.o[k], P = Gen.problem(Gen.byId[it[0]], it[1]);
      Work.create(slot, { P: P, work: q.w[k], graded: true, map: k < q.o.length - 1, prompt: Gen.prompt(P), save: x.save, count: function (part, ok, code, typed) { x.count(k, part, ok, code, typed); paint(); },
        done: function (foot) {
          var last = k === q.o.length - 1, b = button(last ? 'See your results' : 'Next problem', function () { if (last) { x.complete(); x.next(); } else open(k + 1); }, 'primary go-next');
          if (last) x.complete();
          paint(); foot.appendChild(b); b.focus({ preventScroll: true });
        } });
    }
    function paint() {
      strip.innerHTML = '';
      q.o.forEach(function (it, i) {
        var w = q.w[i], can = i === 0 || q.w[i - 1].D, both = w.r != null;
        strip.appendChild(h('button', { type: 'button', class: 'pnum' + (i === q.k ? ' on' : '') + (both ? (w.r && w.y ? ' first' : ' shown') : ''), disabled: !can, 'aria-current': i === q.k ? 'step' : null, text: 'Problem ' + (i + 1), onclick: function () { open(i); } }));
      });
    }
    open(q.k || 0);
  }

  return { panel: panel, button: button, road: road, watch: watch, fix: fix, set: set, PREDICT: PREDICT, CARD: CARD, WATCH: WATCH, MIS: MIS };
})();
