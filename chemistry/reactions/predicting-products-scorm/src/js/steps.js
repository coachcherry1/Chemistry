/* steps.js: the lesson steps that are not a ladder, and the screen for the
 * graded choice questions.
 *
 *   Steps.willit   eight pairs: will the lone element replace the other? (the series)
 *   Steps.plate    predict, then watch zinc in copper(II) sulfate; then copper in zinc sulfate
 *   Steps.sol      eight compounds: soluble or insoluble? (the table)
 *   Steps.mix      predict, then watch AgNO3 + NaCl; then NaCl + KNO3
 *   Steps.rules    six rules from memory, with no reference on screen: a wrong
 *                  choice is struck out with its reason and the student picks again
 *   Steps.quiz     graded choice questions, one at a time, Submit answer
 *
 * Each takes (host, st, cb): st is this step's saved state; cb.save(),
 * cb.complete(msg), cb.say(msg, kind). None of the lesson steps is graded.
 */
var Steps = (function () {
  'use strict';
  var h = UI.h;

  function panel(title, hint, kids, cls) {
    return h('section', { class: 'panel' + (cls ? ' ' + cls : '') }, [
      h('div', { class: 'panel-head' }, [h('h3', { text: title }), hint ? h('span', { class: 'hint', text: hint }) : null])
    ].concat(kids || []));
  }
  function beside(main, which) { return h('div', { class: 'ladder' }, [main, Ref.panel(which).el]); }

  /* cards answered on the click, one at a time: list of { q, big, choices: [{ t, ok }], why } */
  function cards(host, st, cb, list, title, which, doneMsg) {
    st.a = st.a || [];
    var box = h('div');
    host.appendChild(beside(box, which));
    function show(i) {
      box.innerHTML = '';
      var c = list[i], last = i === list.length - 1, answered = st.a[i] != null;
      var fb = h('p', { class: 'fb' });
      var nextBtn = h('button', { type: 'button', class: 'primary', hidden: true, text: 'Next one →', onclick: function () { show(i + 1); } });
      var tiles = h('div', { class: 'tiles', role: 'group', 'aria-label': 'Your answer' }, c.choices.map(function (ch) {
        return h('button', { type: 'button', class: 'tile' + (answered && ch.ok ? ' on' : ''), disabled: answered, text: ch.t, onclick: function (ev) {
          st.a[i] = ch.ok ? 1 : 0;
          Array.prototype.forEach.call(tiles.children, function (b) { b.disabled = true; });
          ev.currentTarget.classList.add(ch.ok ? 'on' : 'wrong');
          fb.textContent = (ch.ok ? 'Right. ' : 'Not this time. ') + c.why;
          fb.className = 'fb show ' + (ch.ok ? 'good' : 'bad');
          cb.save();
          if (last) { st.r = 1; cb.complete(doneMsg); } else { nextBtn.hidden = false; nextBtn.focus(); }
        } });
      }));
      if (answered) { fb.textContent = c.why; fb.className = 'fb show good'; nextBtn.hidden = last; }
      box.appendChild(panel(title + ' ' + (i + 1) + ' of ' + list.length, 'not graded', [
        h('p', { class: 'pic-eq', text: c.big }), h('p', { class: 'prompt', text: c.q }), tiles, fb, h('div', { class: 'btnrow' }, [nextBtn])]));
    }
    var first = 0;
    while (first < list.length - 1 && st.a[first] != null) first++;
    show(first);
    return { done: !!st.r };
  }

  var WILLIT = Gen.LESSON.willit;
  function willit(host, st, cb) {
    var list = WILLIT.map(function (w) {
      var p = Gen.make(w[0], w[1]);
      return { big: Chem.pretty(w[0]) + ' + ' + Chem.pretty(w[1]) + ' → ?', q: p.prompt + ' Will there be a reaction?',
        choices: [{ t: 'A reaction happens', ok: p.reacts }, { t: 'No reaction', ok: !p.reacts }], why: p.why };
    });
    return cards(host, st, cb, list, 'Pair', 'series', 'An element only replaces one that comes AFTER it on the series. For cold water, only the metals from lithium to sodium react.');
  }

  var SOL = ['NaNO3', 'AgCl', 'BaSO4', 'K2CO3', 'CaCO3', 'Ca(OH)2', '(NH4)3PO4', 'Ba(OH)2'];
  function sol(host, st, cb) {
    var list = SOL.map(function (f) {
      var pr = Ions.parts(f), s = Ions.soluble(pr.cat, pr.an);
      var x = Ions.row(pr.an), exc = (x.soluble ? x.r.not : x.r.but).indexOf(pr.cat) >= 0;
      var always = Ions.TABLE.always.indexOf(pr.cat) >= 0;
      var why = always ? 'Compounds of ' + Ions.CATIONS[pr.cat][2] + ' are always soluble: (aq).'
        : 'The rules list ' + Ions.ANIONS[pr.an][2] + ' as ' + (x.soluble ? 'soluble' : 'insoluble') + ', and ' + Ions.CATIONS[pr.cat][2].replace(/\(.*/, '') +
          (exc ? ' IS one of its exceptions' : ' is not one of its exceptions') + ': ' + (s ? 'soluble, (aq).' : 'insoluble, a solid, (s).');
      return { big: Chem.pretty(f), q: 'Is ' + Ions.name(f) + ' soluble in water?', choices: [{ t: 'Soluble: (aq)', ok: s }, { t: 'Insoluble: (s)', ok: !s }], why: why };
    });
    return cards(host, st, cb, list, 'Compound', 'table', 'Find the negative ion in the rules first, then check whether the positive ion is one of its exceptions.');
  }

  /* predict, then two animations */
  function watch(host, st, cb, o) {
    var sceneBox = h('div');
    var fb = h('p', { class: 'fb' });
    function scenes() {
      sceneBox.innerHTML = '';
      st.seen = st.seen || {};
      var grid = h('div', { class: 'grid2' });
      o.scenes.forEach(function (sc, k) {
        var box = h('div');
        grid.appendChild(panel(sc.title, 'press Play', [h('p', { class: 'pic-eq', text: Gen.equation(sc.p, true) }), box]));
        Scene.show(box, sc.p, { onDone: function () {
          st.seen[k] = 1; cb.save();
          if (o.scenes.every(function (x, j) { return st.seen[j]; })) { st.r = 1; cb.complete(o.done); }
        } });
      });
      sceneBox.appendChild(grid);
    }
    /* in an order of the student's own, so the right prediction is not always first; st.pick is the choice's own number */
    var order = UI.shuffle(o.choices.map(function (c, i) { return i; }), UI.rng((cb.seed || 0) ^ UI.hash(o.q)));
    var tiles = h('div', { class: 'tiles', role: 'group', 'aria-label': 'Prediction' }, order.map(function (i) {
      var c = o.choices[i];
      return h('button', { type: 'button', class: 'tile' + (st.pick === i ? (c.ok ? ' on' : ' wrong') : ''), disabled: st.pick != null, text: c.t, onclick: function (ev) {
        st.pick = i;
        Array.prototype.forEach.call(tiles.children, function (b) { b.disabled = true; });
        ev.currentTarget.classList.add(c.ok ? 'on' : 'wrong');
        fb.textContent = c.fb; fb.className = 'fb show ' + (c.ok ? 'good' : 'bad');
        cb.save();
        scenes();
      } });
    }));
    /* the prediction is made from the reference, so the reference is beside it */
    host.appendChild(beside(panel('Predict first', 'not graded', [h('p', { class: 'prompt', text: o.q }), tiles, fb]), o.kind === 'mix' ? 'table' : 'series'));
    host.appendChild(sceneBox);
    if (st.pick != null) { fb.textContent = o.choices[st.pick].fb; fb.className = 'fb show ' + (o.choices[st.pick].ok ? 'good' : 'bad'); scenes(); }
    return { done: !!st.r };
  }
  function plate(host, st, cb) {
    return watch(host, st, cb, { kind: 'plate',
      q: 'A strip of zinc sits in a blue solution of copper(II) sulfate. Zinc comes before copper on the activity series. What will you see at the particle level?',
      choices: [
        { t: 'Copper ions become copper atoms on the strip; zinc atoms leave as ions', ok: 1, fb: 'Yes. Zinc takes copper\'s place in the compound, so copper is set free as the metal.' },
        { t: 'Nothing: a solid metal cannot react with a solution', fb: 'It can. Zinc comes before copper on the series, so zinc atoms go into solution as ions and copper ions come out as copper metal.' },
        { t: 'Sulfate ions stick to the zinc strip', fb: 'The sulfate ions do nothing here. Zinc comes before copper on the series, so zinc replaces the copper: copper metal forms on the strip.' }],
      scenes: [{ title: 'Zinc in copper(II) sulfate', p: Gen.make.apply(null, Gen.LESSON.plate[0]) }, { title: 'Copper in zinc sulfate', p: Gen.make.apply(null, Gen.LESSON.plate[1]) }],
      done: 'It only goes one way: the more active metal ends up in the compound, the less active one as the metal.' });
  }
  function mix(host, st, cb) {
    return watch(host, st, cb, { kind: 'mix',
      q: 'Solutions of silver nitrate and sodium chloride are mixed. The positive ions trade partners. Which two ions come together as a solid? (Use the solubility rules.)',
      choices: [
        { t: 'Ag⁺ and Cl⁻', ok: 1, fb: 'Yes. Silver chloride is insoluble (chloride is soluble except with Ag⁺ and Pb²⁺), so it forms as a solid.' },
        { t: 'Na⁺ and NO₃⁻', fb: 'Sodium compounds and nitrates are always soluble, so those two stay dissolved. Silver chloride, AgCl, is the insoluble one.' },
        { t: 'Ag⁺ and Na⁺', fb: 'Two positive ions repel each other. A compound needs a positive and a negative ion: Ag⁺ with Cl⁻ makes insoluble AgCl.' }],
      scenes: [{ title: 'Silver nitrate + sodium chloride', p: Gen.make.apply(null, Gen.LESSON.mix[0]) }, { title: 'Sodium chloride + potassium nitrate', p: Gen.make.apply(null, Gen.LESSON.mix[1]) }],
      done: 'A double replacement only happens if a product leaves the solution. Here that means a solid. No solid: no reaction.' });
  }

  /* ------------------------------------------------- nearly the same (pairs) */
  /* Two problems that look alike, one that reacts and one that does not. The student opens the table it
     needs, decides both, then says which one difference decided it. ask: the right one first, never the
     longest; the sides and the order of the choices are the student's own. */
  var PAIRS = [
    { ask: 'Both have the same two metals and the same sulfate. What makes the answers different?', c: [
      { t: 'Which metal is the lone element', ok: 1, fb: 'Zinc comes before copper, so lone zinc can take copper\'s place, and lone copper cannot take zinc\'s.' },
      { t: 'How well the sulfate dissolves in water', fb: 'Both sulfates dissolve. A lone element is trying to replace another, so the activity series decides, not the solubility rules.' },
      { t: 'The charges on the zinc and copper ions', fb: 'Both ions are 2+, so the charges are the same in the two problems. Look at who is alone.' }] },
    { ask: 'Both have sodium sulfate and a chloride. What makes the answers different?', c: [
      { t: 'The ion that meets sulfate', ok: 1, fb: 'Ba²⁺ is an exception: barium sulfate is a solid. Mg²⁺ is not one, so magnesium sulfate stays dissolved.' },
      { t: 'Barium is more active than magnesium', fb: 'It is, but the activity series is for a lone element. Here two compounds trade partners, so the solubility rules decide.' },
      { t: 'The sodium chloride that could form', fb: 'It could form in both, and it always stays dissolved. Look at the other product.' }] },
    { ask: 'Both have potassium, chlorine and bromine. What makes the answers different?', c: [
      { t: 'Which halogen is on its own', ok: 1, fb: 'Chlorine comes before bromine in the halogens, so Cl₂ can take bromine\'s place, and Br₂ cannot take chlorine\'s.' },
      { t: 'Potassium is close to the top of the series', fb: 'Potassium is in both compounds and stays an ion. A halogen can only replace a halogen.' },
      { t: 'Whether the potassium compound dissolves', fb: 'Potassium compounds always dissolve, so that is the same in both. A lone element is trying to replace another: use the activity series.' }] }
  ];
  function pairs(host, st, cb) {
    st.p = st.p || []; st.i = st.i || 0;
    var room = h('div');
    host.appendChild(room);
    function show(i) {
      st.i = i;
      var w = st.p[i] || (st.p[i] = { a: [], x: [] }), P = PAIRS[i], last = i === PAIRS.length - 1;
      var rand = UI.rng((cb.seed || 0) ^ UI.hash('pair' + i));
      var two = UI.shuffle(Gen.LESSON.pairs[i], rand).map(function (l) { return Gen.make(l[0], l[1]); });
      var need = two[0].kind === 'sr' ? 'series' : 'table';
      room.innerHTML = '';
      var ref = Ref.choose(false, w.ref, function (k) { w.ref = k; cb.save(); });
      var fb = h('p', { class: 'fb', role: 'status' }), more = h('div'), scenes = h('div');
      function tell(t, k) { fb.textContent = t; fb.className = 'fb show ' + k; }
      var cards = two.map(function (p, k) {
        var btns = [true, false].map(function (v) {
          return h('button', { type: 'button', class: 'tile', 'aria-pressed': 'false', text: v ? 'A reaction happens' : 'No reaction', onclick: function () { if (w.r) return; w.a[k] = v ? 1 : 0; paint(); cb.save(); } });
        });
        return { p: p, btns: btns, el: h('div', { class: 'pair-card' }, [h('p', { class: 'pic-eq', text: Gen.equation(p).replace(/→.*/, '→ ?') }),
          h('div', { class: 'tiles', role: 'group', 'aria-label': p.prompt }, btns)]) };
      });
      function paint() {
        cards.forEach(function (c, k) { c.btns.forEach(function (b, j) {
          var v = j === 0, on = w.a[k] != null && !!w.a[k] === v;
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
          b.classList.toggle('selected', on && !w.r); b.classList.toggle('on', on && !!w.r);
          b.disabled = !!w.r;
        }); });
        check.hidden = !!w.r;
      }
      var check = h('button', { type: 'button', class: 'primary pair-check', text: 'Check both', onclick: function () {
        if (w.a[0] == null || w.a[1] == null) { tell('Decide both first.', 'tip'); return; }
        var bad = cards.filter(function (c, k) { return !!w.a[k] !== c.p.reacts; });
        if (bad.length) {
          var off = ref.open() && ref.open() !== need;
          tell((bad.length === 2 ? 'Neither is right yet. ' : 'One is not right yet: ' + Chem.pretty(bad[0].p.l[0]) + ' + ' + Chem.pretty(bad[0].p.l[1]) + '. ') +
            (off ? 'Look at the table you opened. ' : '') +
            (need === 'series' ? 'A lone element replaces only an element that comes after it on the series.' : 'Trade the partners, then look up both new compounds.'), 'bad');
          return;
        }
        w.r = 1; cb.save(); paint(); ask(true);
      } });
      function ask(fresh) {
        tell('Both right. Now the reason.', 'good');
        fb.hidden = true;
        var order = UI.shuffle([0, 1, 2], rand), note = h('p', { class: 'fb', role: 'status' });
        var next = h('button', { type: 'button', class: 'primary pair-next', hidden: true, text: 'Next pair →', onclick: function () { show(i + 1); } });
        var btns = order.map(function (n) {
          var c = P.c[n];
          return h('button', { type: 'button', class: 'choice', text: c.t, onclick: function (ev) {
            if (w.d) return;
            if (c.ok) { w.d = 1; cb.save(); finish(); return; }
            w.x.push(n); cb.save();
            strike(ev.currentTarget, c);
          } });
        });
        function strike(b, c) { b.disabled = true; b.classList.add('wrong', 'struck'); note.textContent = 'Not that. ' + c.fb + ' Try again.'; note.className = 'fb show bad'; }
        function finish() {
          btns.forEach(function (b, k) { b.disabled = true; if (P.c[order[k]].ok) b.classList.add('right'); });
          note.textContent = 'Right. ' + P.c[0].fb; note.className = 'fb show good';
          next.hidden = last;
          var grid = h('div', { class: 'grid2' });
          scenes.innerHTML = '';
          two.forEach(function (p) { var b = h('div'); grid.appendChild(panel(Chem.pretty(p.l[0]) + ' + ' + Chem.pretty(p.l[1]), 'press Play', [h('p', { class: 'pic-eq', text: Gen.equation(p, true) }), b])); Scene.show(b, p, {}); });
          scenes.appendChild(grid);
          if (last) { st.r = 1; cb.complete('A lone element: the activity series. Two compounds: the solubility rules. Then find the one thing that differs.'); }
        }
        more.appendChild(h('p', { class: 'prompt', text: P.ask }));
        more.appendChild(h('div', { class: 'choices three', role: 'group', 'aria-label': 'What makes the difference' }, btns));
        more.appendChild(h('div', { class: 'pair-foot' }, [note, next]));
        btns.forEach(function (b, k) { if (w.x.indexOf(order[k]) >= 0) strike(b, P.c[order[k]]); });
        if (w.d) finish(); else if (fresh) btns[0].focus({ preventScroll: true });
      }
      room.appendChild(h('div', { class: 'ladder' }, [panel('Pair ' + (i + 1) + ' of ' + PAIRS.length, 'not graded', [
        h('p', { class: 'prompt', text: 'Choose the table you need, then decide both.' }),
        h('div', { class: 'pair-row' }, cards.map(function (c) { return c.el; })), h('div', { class: 'btnrow' }, [check]), fb, more], 'pairs'), ref.el]));
      room.appendChild(scenes);
      paint();
      if (w.r) ask(false);
    }
    show(Math.min(st.i, PAIRS.length - 1));
    return { done: !!st.r };
  }

  /* ------------------------------------------------------- a worked example */
  /* Al + CuCl2 worked a step at a time beside the series, by the same steps as every single replacement;
     the equations come from the model, the last step plays it as particles */
  var WORKED = [
    { n: 'Will it react?', t: 'Find both metals on the series. Aluminum comes before copper, so it takes copper\'s place: a reaction happens.' },
    { n: 'The new compound', t: 'Aluminum joins chloride. Al³⁺ needs three Cl⁻ for the charges to cancel: AlCl₃. The 2 in CuCl₂ belonged to copper, so it is not copied.' },
    { n: 'The element set free', t: 'Copper is pushed out. A metal on its own is written as single atoms: Cu.', eq: 0 },
    { n: 'Balance', t: 'Cl is 2 and 3. Both go into 6, so write 3 CuCl₂ and 2 AlCl₃. That makes 2 Al and 3 Cu.', eq: 1, inv: 1 },
    { n: 'See it', t: 'Copper ions reach the strip and become copper atoms. Aluminum atoms leave as Al³⁺ ions.', eq: 1, play: 1 }
  ];
  function worked(host, st, cb) {
    var p = Gen.make(Gen.LESSON.sr1[0], Gen.LESSON.sr1[1]);
    var main = h('div', { class: 'worked' }), root = h('div', { class: 'ladder' }, [main, Ref.panel('series').el]);
    host.appendChild(root);
    function show() {
      main.innerHTML = '';
      var k = st.k || 0, now = WORKED[k], last = k === WORKED.length - 1, pic = h('div');
      root.classList.toggle('wide', !!(now.inv || now.play));
      var lines = h('ol', { class: 'worked-lines' }, WORKED.slice(0, k + 1).map(function (x, j) {
        return h('li', { class: j === k ? 'now' : '' }, [h('span', { class: 'w-name', text: x.n + (/\?$/.test(x.n) ? '' : ':') }), x.t,
          x.eq == null || (x.play && !last) ? null : h('span', { class: 'w-eq', text: Gen.equation(p, !!x.eq) })]);
      }));
      var btn = h('button', { type: 'button', class: 'primary worked-next', hidden: last, text: 'Show the next step →', onclick: function () { st.k = k + 1; if (st.k === WORKED.length - 1) st.r = 1; cb.save(); show(); } });
      var left = h('div', null, [lines, h('div', { class: 'btnrow' }, [btn])]);
      main.appendChild(panel('Worked example', 'step ' + (k + 1) + ' of ' + WORKED.length, [
        h('p', { class: 'prompt', text: p.prompt }), h('p', { class: 'pic-eq', text: p.l.map(Chem.pretty).join(' + ') + ' → ?' }),
        now.inv || now.play ? h('div', { class: 'worked-grid' }, [left, pic]) : left]));
      if (now.inv) pic.appendChild(Bench.picture(Bench.items(p.rx, p.coefs), { tally: true, h: 190, w: 300 }));
      if (now.play) Scene.show(pic, p, { auto: true });
      if (last) cb.complete('Those are the steps for every single replacement. Your turn next.'); else btn.focus({ preventScroll: true });
    }
    show();
    return { done: !!st.r };
  }

  /* ------------------------------------------------------- rules from memory */
  /* The students have to know how to use the tables by heart for assessments (the teacher), so they
     say the rules without the reference before the graded part, where the reference has no how-to
     notes. st.a[i]: 1 once rule i is right; st.w[i]: the choices already struck out. */
  var RULES = [
    { q: 'A lone element replaces an element in a compound only if, on the activity series, it comes ...', c: [
      { t: 'before that element', ok: 1, fb: 'Before means more active, so it takes the other one\'s place.' },
      { t: 'after that element', fb: 'After means less active: it cannot push the other element out.' },
      { t: 'anywhere, as long as both are metals', fb: 'Copper and magnesium are both metals, but copper cannot replace magnesium. The order decides.' }] },
    { q: 'Which metals replace the hydrogen of an acid?', c: [
      { t: 'the ones before hydrogen', ok: 1, fb: 'Hydrogen has its own place on the series. A metal before it takes its place, and H₂ forms.' },
      { t: 'the ones after hydrogen', fb: 'Those are copper, silver, mercury, platinum and gold: they do not replace hydrogen.' },
      { t: 'every metal', fb: 'Copper and silver do not. The metal\'s place compared with hydrogen decides.' }] },
    { q: 'How do you find the two possible products of a double replacement?', c: [
      { t: 'the positive ions trade partners', ok: 1, fb: 'Each positive ion ends up with the other negative ion.' },
      { t: 'the two positive ions join together', fb: 'Two positive ions repel. A compound needs a positive and a negative ion.' },
      { t: 'each compound breaks into its elements', fb: 'That would be two decompositions. Here the ions only change partners.' }] },
    { q: 'Where do the subscripts of a new compound come from?', c: [
      { t: 'the charges of its ions', ok: 1, fb: 'The charges have to cancel, in the lowest whole-number ratio.' },
      { t: 'the subscripts of the reactants', fb: 'The old subscripts fitted the old partner. The new pair of charges has to cancel.' },
      { t: 'the coefficients of the equation', fb: 'Coefficients come last, when you balance. The charges set the subscripts.' }] },
    { q: 'You look up a product in the solubility rules. What do you do first?', c: [
      { t: 'find its negative ion, then check the exceptions', ok: 1, fb: 'The rules are listed by negative ion. The positive ion only matters if it is an exception.' },
      { t: 'find its positive ion, then check the exceptions', fb: 'The rules are listed by negative ion. The positive ion is what you look for in the exceptions.' },
      { t: 'check whether the reactants dissolved', fb: 'The reactants are already solutions. What matters is whether a product dissolves.' }] },
    { q: 'When does a double replacement happen?', c: [
      { t: 'when at least one product is insoluble', ok: 1, fb: 'A solid forms and leaves the solution. If both products are soluble: no reaction.' },
      { t: 'when both products are soluble', fb: 'Then every ion just stays in the solution: no reaction.' },
      { t: 'every time two solutions are mixed', fb: 'Often nothing happens. A product has to be insoluble.' }] }
  ];
  function rules(host, st, cb) {
    st.a = st.a || []; st.w = st.w || [];
    var box = h('div', { class: 'rules-card' });
    host.appendChild(box);
    function show(i) {
      box.innerHTML = '';
      var r = RULES[i], last = i === RULES.length - 1, struck = st.w[i] || (st.w[i] = []);
      var fb = h('p', { class: 'fb', role: 'status' });
      var nextBtn = h('button', { type: 'button', class: 'primary rule-next', hidden: true, text: 'Next rule →', onclick: function () { show(i + 1); } });
      var order = UI.shuffle(r.c.map(function (c, k) { return k; }), UI.rng(UI.hash(r.q)));
      function tell(c) { fb.textContent = (c.ok ? 'Right. ' : 'Not that one. ') + c.fb + (c.ok ? '' : ' Try again.'); fb.className = 'fb show ' + (c.ok ? 'good' : 'bad'); }
      function lock() { btns.forEach(function (b) { b.disabled = true; }); if (!last) nextBtn.hidden = false; }
      var btns = order.map(function (k) {
        var c = r.c[k];
        return h('button', { type: 'button', class: 'choice' + (struck.indexOf(k) >= 0 ? ' wrong struck' : '') + (st.a[i] && c.ok ? ' right' : ''), disabled: struck.indexOf(k) >= 0, text: c.t, onclick: function (ev) {
          if (st.a[i]) return;
          var b = ev.currentTarget;
          if (!c.ok) { struck.push(k); b.classList.add('wrong', 'struck'); b.disabled = true; tell(c); cb.save(); return; }
          st.a[i] = 1; b.classList.add('right'); tell(c); lock(); cb.save();
          if (last) { st.r = 1; cb.complete('Those are the rules you need by heart. In the graded part the tables stay on screen, but not how to use them.'); } else nextBtn.focus();
        } });
      });
      box.appendChild(panel('Rule ' + (i + 1) + ' of ' + RULES.length, 'from memory; not graded', [h('p', { class: 'prompt', text: r.q }), h('div', { class: 'choices', role: 'group', 'aria-label': 'Choices' }, btns), h('div', { class: 'btnrow' }, [nextBtn]), fb]));
      if (st.a[i]) { lock(); tell(r.c.filter(function (c) { return c.ok; })[0]); }
    }
    var at = 0;
    while (at < RULES.length - 1 && st.a[at]) at++;
    show(at);
    return { done: !!st.r };
  }

  /* ------------------------------------------------------------------- quiz */
  /* st.a: [{ p: index picked first, ok: 1 or 0, x: [wrong ones tried], d: 1 once put right }]. Clicking a choice only selects it; Submit answer grades it, once. */
  /* a question is finished once it is right: a.ok on the first Submit, a.d after a miss */
  function solved(a) { return !!a && !!(a.ok || a.d); }
  function quiz(host, questions, st, cb) {
    st.a = st.a || [];
    var box = h('div', { class: 'quiz' });
    /* neither table is open when a question starts: choosing it is part of the question */
    var ref = Ref.choose(true);
    host.appendChild(h('div', { class: 'ladder' }, [box, ref.el]));
    function show(i) {
      ref.show('closed');
      box.innerHTML = '';
      var q = questions[i], done = st.a[i], sel = -1, last = i === questions.length - 1;
      var fb = h('p', { class: 'fb', role: 'status' });
      var nextBtn = h('button', { type: 'button', class: 'primary quiz-next', hidden: true, text: last ? 'On to the problems →' : 'Next question →', onclick: function () {
        if (last) cb.finish(); else show(i + 1);
      } });
      var submit = h('button', { type: 'button', class: 'primary submit-answer', disabled: true, text: 'Submit answer', onclick: function () {
        var a = st.a[i];
        if (sel < 0 || solved(a)) return;
        var ok = sel === q.right ? 1 : 0;
        /* the first Submit is the one that counts; after a miss the student goes on until it is right */
        if (!a) {
          a = st.a[i] = { p: sel, ok: ok };
          if (!ok) a.x = [sel];
          cb.answer(i, ok, q, q.choices[sel]);
        } else if (ok) a.d = 1;
        else a.x.push(sel);
        cb.tried();
        mark();
      } });
      var buttons = q.choices.map(function (text, k) {
        return h('button', { type: 'button', class: 'choice' + (q.pairs ? ' pic-choice' : ''), 'aria-pressed': 'false', text: text, onclick: function () {
          if (solved(st.a[i])) return;
          sel = k;
          buttons.forEach(function (b, j) { b.classList.toggle('selected', j === k); b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
          submit.disabled = false;
        } });
      });
      /* two solutions as choices: the ions just poured together; what happened to them shows only once
         that choice is struck out or the question is finished */
      var pics = (q.pairs || []).map(function (l, k) { var b = h('span', { class: 'pic-mix' }); buttons[k].appendChild(b); return b; });
      function drawMix(k, after) { pics[k].innerHTML = ''; pics[k].appendChild(Scene.still(Gen.make(q.pairs[k][0], q.pairs[k][1]), after)); }
      pics.forEach(function (b, k) { drawMix(k, false); });
      /* a wrong choice is struck out with its own reason; the right one shows only once it is chosen */
      function mark() {
        var a = st.a[i], end = solved(a), x = a.ok ? [] : a.x || [a.p];
        buttons.forEach(function (b, j) {
          var out = x.indexOf(j) >= 0;
          b.classList.remove('selected');
          b.setAttribute('aria-pressed', 'false');
          b.classList.toggle('wrong', out); b.classList.toggle('struck', out);
          b.disabled = end || out;
          if (q.pairs && b.disabled) drawMix(j, true);
          if (end && j === q.right) { b.classList.add('right'); b.setAttribute('aria-pressed', 'true'); }
        });
        if (!end) {
          sel = -1; submit.disabled = true;
          fb.textContent = 'Not this one. ' + q.fbs[x[x.length - 1]] + ' Try again.';
          fb.className = 'fb show bad';
          return;
        }
        if (submit.parentNode) submit.parentNode.removeChild(submit);
        fb.textContent = 'Right. ' + q.why + (a.ok ? '' : ' (Your first answer is the one that counts.)');
        fb.className = 'fb show good';
        nextBtn.hidden = false;
      }
      box.appendChild(panel('Question ' + (i + 1) + ' of ' + questions.length, 'graded: your first Submit counts', [
        h('p', { class: 'prompt', text: q.stem }),
        h('div', { class: 'choices', role: 'group', 'aria-label': 'Choices' }, buttons),
        q.pairs ? h('div', { class: 'quiz-row' }, [h('div', { class: 'btnrow' }, [submit, nextBtn]), fb]) : h('div', { class: 'btnrow' }, [submit, nextBtn]),
        q.pairs ? null : fb]));
      if (done) mark();
    }
    var at = 0;
    while (at < questions.length - 1 && solved(st.a[at])) at++;
    show(at);
    return { show: show };
  }

  return { pairs: pairs, PAIRS: PAIRS, willit: willit, sol: sol, plate: plate, mix: mix, worked: worked, WORKED: WORKED, rules: rules, RULES: RULES, quiz: quiz, solved: solved, WILLIT: WILLIT, SOL: SOL };
})();
