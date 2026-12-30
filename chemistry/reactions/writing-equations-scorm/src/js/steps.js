/* steps.js: the lesson steps and the graded four.
 *
 * Each step is Steps[id](host, st, x): st is what is saved for the step, x has
 * seed, save(), complete() and next(). Nothing in the lesson is graded.
 */
var Steps = (function () {
  'use strict';
  var h = UI.h;

  function panel(title, kids, cls) { return h('section', { class: 'panel' + (cls ? ' ' + cls : '') }, [title ? h('h3', { text: title }) : null].concat(kids)); }
  function button(text, fn, cls) { return h('button', { type: 'button', class: cls || 'primary', text: text, onclick: fn }); }

  /* a lesson question answered on the click; a wrong choice is struck out with its reason.
     q: { stem, c: [[text, why it is wrong], ...] (the first is right), why } */
  function choice(host, q, st, seed, done) {
    var order = UI.shuffle(q.c.map(function (c, k) { return k; }), UI.rng(UI.hash(seed + q.stem)));
    var fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }), box = h('div', { class: 'choices n' + q.c.length });
    st.x = st.x || [];
    var btns = order.map(function (k) { return h('button', { type: 'button', class: 'choice', 'data-k': k, text: q.c[k][0], onclick: function () { press(k); } }); });
    btns.forEach(function (b) { box.appendChild(b); });
    host.appendChild(h('div', { class: 'ask' }, [h('p', { class: 'prompt', text: q.stem }), box, fb]));
    function paint() {
      var over = st.x.indexOf(0) >= 0;
      btns.forEach(function (b) { var k = +b.getAttribute('data-k'); if (st.x.indexOf(k) >= 0) { b.classList.add(k ? 'struck' : 'right'); b.disabled = true; } if (over) b.disabled = true; });
    }
    function press(k) {
      st.x.push(k); paint();
      fb.className = 'fb show ' + (k ? 'bad' : 'good'); fb.textContent = k ? q.c[k][1] + ' Pick again.' : q.why || '';
      if (!k && !q.why) fb.className = 'fb';
      done(!k);
    }
    paint();
    if (st.x.indexOf(0) >= 0 && q.why) { fb.className = 'fb show good'; fb.textContent = q.why; }
  }

  /* --------------------------------------------- 1. elements on their own */

  var ELEMENTS = [['H2', 'Hydrogen gas'], ['Cu', 'Copper metal'], ['Br2', 'Bromine'], ['N2', 'Nitrogen gas'], ['Na', 'Sodium metal']];
  var CONTRAST = { stem: 'Magnesium bromide is MgBr₂. Why the 2?',
    c: [['The charges: two 1− cancel one 2+', ''],
      ['Bromine always comes in pairs, Br₂', 'Only on its own. In a compound there can be one Br, two or three: KBr, MgBr₂, AlBr₃.'],
      ['It makes the equation balance', 'A formula is fixed before you balance. Only the numbers in front change.']],
    why: 'On its own: a pair. In a compound: the charges decide.' };
  function elements(host, st, x) {
    st.a = st.a || ELEMENTS.map(function () { return ''; }); st.ok = st.ok || []; st.q = st.q || {};
    var main = h('div', { class: 'bench-main' }), grid = h('div', { class: 'bench-grid' }, [main]), row = h('div', { class: 'els' }), fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }), foot = h('div', { class: 'btnrow' }), slot = h('div');
    host.appendChild(h('section', { class: 'panel' }, [grid]));
    [row, fb, foot].forEach(function (k) { main.appendChild(k); });
    host.appendChild(slot);
    var boxes = ELEMENTS.map(function (e, i) {
      var pic = h('div', { class: 'el-pic' }), input = h('input', { type: 'text', class: 'ans', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', maxlength: 8, 'aria-label': 'Formula of ' + e[1].toLowerCase() });
      input.value = Write.subs(st.a[i]);
      Write.digits(input);
      input.addEventListener('input', function () { st.a[i] = Judge.clean(input.value); input.classList.remove('bad'); x.save(); draw(); });
      input.addEventListener('keydown', function (ev) {
        if (ev.key !== 'Enter') return;
        ev.preventDefault();
        var nxt = boxes.filter(function (b, k) { return k > i && !st.ok[k] && !b.input.value; })[0];
        if (nxt) nxt.input.focus(); else check();
      });
      /* the picture is of what was typed */
      function draw() { pic.innerHTML = ''; var t = st.a[i]; if (t && !Judge.unreadable(t) && Rx.size(t) <= 12) pic.appendChild(Particles.one(t, 1)); }
      draw();
      row.appendChild(h('div', { class: 'el', 'data-f': e[0] }, [h('b', { text: e[1] }), input, pic]));
      return { input: input, lock: function () { input.disabled = true; input.classList.add('ok'); } };
    });
    var go = button('Check', check, 'primary check');
    var refs = Ref.attach(grid, ['table']);
    foot.appendChild(go); foot.appendChild(refs);
    function check() {
      var bad = [], tip = null;
      boxes.forEach(function (b, i) {
        if (st.ok[i]) return;
        var r = Judge.formula(ELEMENTS[i][0], st.a[i], { name: ELEMENTS[i][1].toLowerCase().replace(/ (gas|metal)$/, '') });
        if (r.kind === 'right') { st.ok[i] = 1; b.lock(); }
        else if (r.kind === 'back') tip = tip || [r.code === 'empty' ? 'Fill in every box.' : r.line, b];
        else { b.input.classList.add('bad'); bad.push([r.line, b]); }
      });
      x.save();
      if (bad.length || tip) {
        var first = bad[0] || tip; fb.className = 'fb show ' + (bad.length ? 'bad' : 'tip'); fb.innerHTML = '';
        (bad.length ? bad : [tip]).slice(0, 2).forEach(function (l) { fb.appendChild(h('p', { text: l[0] })); });
        first[1].input.focus(); first[1].input.select();
        return;
      }
      end();
    }
    function end() {
      boxes.forEach(function (b) { b.lock(); });
      foot.hidden = true; refs.close(); row.classList.add('over');
      fb.className = 'fb show good'; fb.textContent = 'Seven elements come in pairs on their own: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂. The others here are just the symbol.';
      slot.innerHTML = '';
      var p = h('div', { class: 'pickgrid' }), left = h('div', { class: 'units' }, [['Br2', 'bromine, on its own'], ['MgBr2', 'magnesium bromide']].map(function (u) { return h('figure', null, [Particles.one(u[0], 0.95), h('figcaption', null, [h('b', { text: Chem.pretty(u[0]) }), ' ' + u[1]])]); })), right = h('div');
      p.appendChild(left); p.appendChild(right);
      slot.appendChild(panel('', [p]));
      choice(right, CONTRAST, st.q, x.seed, function (ok) { x.save(); if (ok) x.complete(); });
      if ((st.q.x || []).indexOf(0) >= 0) x.complete();
    }
    if (ELEMENTS.every(function (e, i) { return st.ok[i]; })) end();
    else { boxes.forEach(function (b, i) { if (st.ok[i]) b.lock(); }); boxes.filter(function (b, i) { return !st.ok[i]; })[0].input.focus({ preventScroll: true }); }
  }

  /* --------------------------------------------------------- 2. watch one */

  /* the student answers, then that piece of the equation appears */
  var WATCH = [
    { stem: 'Which side does sodium chloride go on?', c: [['The right: it forms', ''], ['The left: it reacts', 'The sentence says “to form sodium chloride”. What forms goes on the right.']] },
    { stem: 'Sodium metal is an element on its own. What do you write?', c: [['Na', ''], ['Na₂', 'Sodium is not one of the seven that come in pairs.'], ['Na⁺', 'The metal has no charge. Na⁺ is the ion inside a compound.']] },
    { stem: 'Chlorine gas is an element on its own. What do you write?', c: [['Cl₂', ''], ['Cl', 'Chlorine is one of the seven that come in pairs.'], ['Cl⁻', 'The gas has no charge. Cl⁻ is the ion inside a compound.']] },
    { stem: 'Sodium is 1+ and chloride is 1−. What is sodium chloride?', c: [['NaCl', ''], ['NaCl₂', 'The 2 of Cl₂ stays behind. One 1+ and one 1− already cancel.']] },
    { stem: 'Now balance. Cl: 2 on the left, 1 on the right. What do you change?', c: [['Put a 2 in front of NaCl', ''], ['Put a small 2 after Cl: NaCl₂', 'That is a different substance, and it does not exist. Never change a formula to balance.'], ['Change Cl₂ to Cl', 'Chlorine gas is Cl₂. Never change a formula to balance.']] },
    { stem: 'Now Na: 1 on the left, 2 on the right. What do you change?', c: [['Put a 2 in front of Na', ''], ['Take the 2 away from NaCl', 'Then Cl does not match again.']] }
  ];
  function watch(host, st, x) {
    var s = Say.byId.nacl, eq = h('div'), slot = h('div');
    st.k = st.k || 0; st.w = st.w || {};
    var bar = h('div');
    host.appendChild(h('section', { class: 'panel bench', 'data-id': s.id }, [h('p', { class: 'say', text: Say.plain(s.say) }), bar, eq, slot]));
    function blank(t) { return h('span', { class: 'term' }, [h('span', { class: 'term-f gap', text: '?' }), h('small', { text: t })]); }
    function term(f, n) { return h('span', { class: 'term' }, [h('span', { class: 'term-f' }, [n > 1 ? h('b', { class: 'num', text: String(n) }) : null, Chem.pretty(f)]), h('small', { text: s.name[f] })]); }
    function draw() {
      var k = st.k, nNa = k > 5 ? 2 : 1, nNaCl = k > 4 ? 2 : 1;
      bar.innerHTML = ''; bar.appendChild(h('ol', { class: 'two' }, Write.STEP.map(function (t, i) { var on = k >= WATCH.length ? 2 : k > 3 ? 1 : 0; return h('li', { class: i < on ? 'done' : i === on ? 'on' : '' }, [h('b', { text: (i + 1) + '. ' }), t]); })));
      eq.innerHTML = '';
      function col(title, kids) { return h('div', { class: 'col' }, [h('span', { class: 'col-t', text: title }), h('div', { class: 'side' }, kids)]); }
      eq.appendChild(h('div', { class: 'eqline boxes' }, [
        col('What reacts', k < 1 ? [] : [k > 1 ? term('Na', nNa) : blank('sodium'), h('span', { class: 'plus', text: '+' }), k > 2 ? term('Cl2', 1) : blank('chlorine')]),
        h('span', { class: 'arrow', text: '→' }), col('What forms', k < 1 ? [] : [k > 3 ? term('NaCl', nNaCl) : blank('sodium chloride')])]));
      eq.appendChild(Write.picture([k > 1 ? { f: 'Na', n: nNa } : null, k > 2 ? { f: 'Cl2', n: 1 } : null].filter(Boolean), k > 3 ? [{ f: 'NaCl', n: nNaCl }] : [], { key: false, h: 74 }));
      slot.innerHTML = '';
      if (k >= WATCH.length) {
        slot.appendChild(h('div', { class: 'fb show good', role: 'status', text: 'Balanced: 2 Na and 2 Cl on each side. First the formulas, then the numbers in front. A formula never changes in step 2.' }));
        x.complete(); return;
      }
      choice(slot, WATCH[k], st.w, x.seed, function (ok) { if (ok) { st.k++; st.w = {}; } x.save(); if (ok) { draw(); var b = slot.querySelector('.choice'); if (b) b.focus({ preventScroll: true }); } });
    }
    draw();
  }

  /* -------------------------------------------------------- 3. finish one */

  function finish(host, st, x) {
    st.w = st.w || {};
    Write.create(host, { s: Say.byId.ali3, work: st.w, given: true, live: true, save: x.save, after: 'Balanced. I comes in pairs on the left and in threes on the right, so 6 is the smallest number that works for both.',
      done: function () { x.complete(); } });
  }

  /* ----------------------------------------------- 4. read the sentence */

  var ELSE = { stem: 'What else reacts?', c: [['Oxygen gas, O₂', ''], ['Nothing else reacts', 'Burning always uses something from the air.'], ['Heat', 'Heat is not a substance, so it has no formula to write.']] };
  function read(host, st, x) {
    st.r = st.r || [{}, {}]; st.q = st.q || {};
    var row = h('div', { class: 'grid2' }); host.appendChild(row);
    var list = [Say.byId.hbr, Say.byId.butane];
    list.forEach(function (s, i) {
      var said = Say.read(s.say).filter(function (p) { return p.f; }), fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }), slot = h('div'), a = st.r[i], rows = h('div', { class: 'sorts' });
      var card = panel('', [h('p', { class: 'say', text: Say.plain(s.say) }), rows, fb, slot]);
      card.setAttribute('data-id', s.id);
      row.appendChild(card);
      function paint() {
        rows.innerHTML = '';
        said.forEach(function (p) {
          var f = p.f, left = s.l.indexOf(f) >= 0, ok = a[f] === 1;
          rows.appendChild(h('div', { class: 'sort', 'data-f': f }, [h('span', { class: 'sort-n' }, [h('b', { text: Chem.pretty(f) }), ' ' + s.name[f]])].concat([['reacts', true], ['forms', false]].map(function (b) {
            return h('button', { type: 'button', class: 'mini' + (ok && b[1] === left ? ' yes' : ''), disabled: ok, 'data-side': b[0], 'aria-label': s.name[f] + ' ' + b[0], text: b[0], onclick: function () { press(f, b[1] === left, b[0]); } });
          }))));
        });
      }
      function press(f, ok, side) {
        if (ok) { a[f] = 1; fb.className = 'fb'; } else { fb.className = 'fb show bad'; fb.textContent = 'Read it again: ' + s.name[f] + (side === 'forms' ? ' is there at the start. It reacts.' : ' is what you end up with. It forms.'); if (s.id === 'hbr' && side === 'reacts') fb.textContent += ' The first word is not always what reacts.'; }
        x.save(); paint(); after();
        var n = rows.querySelector('button:not(:disabled)'); if (ok && n) n.focus({ preventScroll: true });
      }
      function show() {
        slot.innerHTML = '';
        slot.appendChild(Write.line(s, s.l, s.r, null, 'small'));
        slot.appendChild(h('p', { class: 'muted', text: i ? 'Not balanced yet. To burn is to react with O₂, so O₂ is on the left. The sentence never names it.' : 'Not balanced yet. The sentence named the product first. It still goes on the right.' }));
      }
      function after() {
        if (!said.every(function (p) { return a[p.f] === 1; })) return;
        if (!i) { show(); end(); return; }
        if ((st.q.x || []).indexOf(0) >= 0) { show(); end(); return; }
        slot.innerHTML = '';
        choice(slot, ELSE, st.q, x.seed, function (ok) { x.save(); if (ok) { show(); end(); } });
      }
      paint(); after();
    });
    function end() { if (list.every(function (s, i) { return s.eq && Say.read(s.say).every(function (p) { return !p.f || st.r[i][p.f] === 1; }); }) && (st.q.x || []).indexOf(0) >= 0) x.complete(); }
  }

  /* ------------------------------------------------- 5. find the mistake */

  function mistake(host, st, x) {
    var s = Say.byId.zni2, wrote = ['Zn', 'I', 'ZnI2'];
    st.x = st.x || []; st.w = st.w || {};
    if (st.x.indexOf(1) < 0) {
      var fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' });
      var why = { 0: 'Zinc metal is Zn: it does not come in pairs.', 2: 'Zinc is 2+ and iodide is 1−, so ZnI₂ is right.' };
      function pick(i) { return h('button', { type: 'button', class: 'choice formula-pick' + (st.x.indexOf(i) >= 0 ? ' struck' : ''), disabled: st.x.indexOf(i) >= 0, 'data-i': i, onclick: function () { st.x.push(i); x.save(); if (i === 1) redo(); else { this.classList.add('struck'); this.disabled = true; fb.className = 'fb show bad'; fb.textContent = why[i] + ' Pick again.'; } } }, [(i === 1 ? '2 ' : '') + Chem.pretty(wrote[i])]); }
      host.appendChild(h('section', { class: 'panel bench' }, [h('p', { class: 'say', text: Say.plain(s.say) }), h('p', { class: 'muted', text: 'A student wrote this. The atoms match, but one formula is wrong.' }),
        h('div', { class: 'eqline picks' }, [h('div', { class: 'side' }, [pick(0), h('span', { class: 'plus', text: '+' }), pick(1)]), h('span', { class: 'arrow', text: '→' }), h('div', { class: 'side' }, [pick(2)])]),
        Write.picture([{ f: 'Zn', n: 1 }, { f: 'I', n: 2 }], [{ f: 'ZnI2', n: 1 }], { key: false, h: 96 }), h('p', { class: 'prompt', text: 'Click the formula that is wrong.' }), fb]));
      return;
    }
    host.appendChild(h('p', { class: 'fb show tip', text: 'Yes. Two separate I atoms are not iodine. Matching atoms are not enough: every formula has to be a real substance. Fix the equation.' }));
    Write.create(host, { s: s, work: st.w, start: { L: ['Zn', 'I'], R: ['ZnI2'] }, live: true, save: x.save, after: 'Right. I₂ brings two I atoms, so nothing needs a number: every box stays blank.', done: function () { x.complete(); } });
    function redo() { host.innerHTML = ''; mistake(host, st, x); var b = host.querySelectorAll('input.ans')[1]; if (b) { b.focus(); b.select(); } }
  }

  /* ---------------------------------------------------------- the graded 4 */

  /* q: { o: [[id, rev] x 4], w: [work x 4], k: the one on screen } */
  function set(host, q, x) {
    var strip = h('div', { class: 'pstrip', role: 'group', 'aria-label': 'Equations' }), slot = h('div');
    host.appendChild(strip); host.appendChild(slot);
    function open(k) {
      q.k = k; x.save(); paint();
      slot.innerHTML = '';
      var it = q.o[k], s = Say.byId[it[0]];
      Write.create(slot, { s: s, rev: it[1], work: q.w[k], graded: true, save: x.save, count: function (part, ok, code, typed) { x.count(k, part, ok, code, typed); paint(); },
        done: function (go) {
          var last = k === q.o.length - 1, b = button(last ? 'See your results' : 'Next equation', function () { if (last) { x.complete(); x.next(); } else open(k + 1); }, 'primary go-next');
          if (last) x.complete();
          paint(); go.insertBefore(b, go.firstChild); b.focus({ preventScroll: true });
        } });
    }
    function paint() {
      strip.innerHTML = '';
      q.o.forEach(function (it, i) {
        var w = q.w[i], open2 = i === 0 || q.w[i - 1].D, both = w.f != null && w.b != null;
        strip.appendChild(h('button', { type: 'button', class: 'pnum' + (i === q.k ? ' on' : '') + (both ? (w.f && w.b ? ' first' : ' shown') : ''), disabled: !open2, 'aria-current': i === q.k ? 'step' : null, 'aria-label': 'Equation ' + (i + 1),
          text: 'Equation ' + (i + 1), onclick: function () { open(i); } }));
      });
    }
    open(q.k || 0);
  }

  return { panel: panel, button: button, elements: elements, watch: watch, finish: finish, read: read, mistake: mistake, set: set, ELEMENTS: ELEMENTS, CONTRAST: CONTRAST, WATCH: WATCH, ELSE: ELSE };
})();
