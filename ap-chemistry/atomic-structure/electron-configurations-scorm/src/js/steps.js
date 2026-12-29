/* steps.js: the four lesson steps. Each saves its place in st and calls
 * cb.done() when finished.
 *
 *   clouds  the orbitals themselves: 1s, then 2s predicted (and 3s); the three 2p
 *           orbitals switched on from their boxes; then which cloud is which
 *   words   shell, subshell, orbital: a definition with an example outlined on
 *           phosphorus's diagram, then the student finds one; then what each
 *           part of 3p3 means
 *   read    reading the periodic table: S worked, As partly worked
 *   ions    S2- worked, which electrons Fe loses predicted, Zn2+ alone, in noble gas form
 */
var Steps = (function () {
  'use strict';
  var h = UI.h;
  var L = Gen.LESSON;

  function fbBox() { return h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }); }
  function show(f, m, k) { f.className = 'fb show ' + k; f.textContent = m; }

  /* a run of cards: st.k is the card being worked on; earlier ones can be looked at again */
  function cards(host, st, list, cb) {
    var bar = h('nav', { class: 'cardbar', 'aria-label': 'Parts of this step' }), body = h('div', { class: 'card-body' });
    host.appendChild(bar); host.appendChild(body);
    st.k = st.k || 0; st.c = st.c || [];
    var view = Math.min(st.k, list.length - 1);
    function paint() {
      bar.innerHTML = '';
      list.forEach(function (c, i) {
        bar.appendChild(h('button', { type: 'button', class: 'pnum' + (i < st.k ? ' right' : '') + (i === view ? ' on' : ''), disabled: i > st.k, 'aria-current': i === view ? 'true' : null,
          text: c.name, onclick: function () { view = i; draw(); } }));
      });
    }
    function draw() {
      paint();
      body.innerHTML = '';
      var c = st.c[view] || (st.c[view] = {}), last = view === list.length - 1;
      list[view].draw(body, c, {
        save: cb.save,
        label: last ? null : 'Next: ' + list[view + 1].name + ' →',
        go: function () { view++; draw(); },
        done: function () { if (st.k === view) { st.k = view + 1; paint(); } cb.save(); if (st.k >= list.length) cb.done(); }
      });
    }
    draw();
  }

  /* ---------------------------------------------------------------- clouds */
  function cloudPanel(s, i, o) {
    var v = Clouds.view(o), cap = h('b', { text: o.name });
    return { el: h('section', { class: 'panel cloudbox' }, [h('div', { class: 'pic-head' }, [cap, h('span', { class: 'hint', text: '90% boundary' })]), v.el]), view: v, draw: function (build) { v.show([{ s: s, i: i }], build); } };
  }
  var SIZE = { name: '1s, 2s, 3s', draw: function (host, c, k) {
    var f = fbBox(), row = h('div', { class: 'choices one' }), pics = h('div', { class: 'clouds3' });
    var nx = h('button', { type: 'button', class: 'primary card-next', text: k.label, hidden: true, onclick: k.go });
    var OPT = ['Bigger, and still round', 'The same size, but a different shape', 'Smaller, and still round'];
    function add(s, build) { var p = cloudPanel(s, 0, { name: s + ' orbital', label: s + ' cloud' }); pics.appendChild(p.el); p.draw(build); }
    function reveal(build) {
      add('2s', build); add('3s', build);
      show(f, (c.g === 0 ? 'Right. ' : 'It is bigger, and still round. ') + 'The number is the shell: a higher shell means a bigger 90% region, so its electrons are farther out on average. The letter s means round.', c.g === 0 ? 'good' : 'tip');
      Array.prototype.forEach.call(row.children, function (b, i) { b.disabled = true; if (i === 0) b.classList.add('right'); else if (i === c.g) b.classList.add('wrong'); });
      nx.hidden = false;
    }
    OPT.forEach(function (t, i) { row.appendChild(h('button', { type: 'button', class: 'choice', text: t, onclick: function () { c.g = i; c.r = 1; reveal(true); k.done(); nx.focus({ preventScroll: true }); } })); });
    host.appendChild(h('div', { class: 'cloudgrid' }, [h('section', { class: 'panel work' }, [
      h('p', { class: 'note', text: 'An orbital is the region where there is a 90% chance of finding the electron. Each dot is one place the same electron could be, so 9 of every 10 dots are inside the boundary. The edge is soft because it is not a wall: 1 dot in 10 is outside it. The red dot is the nucleus.' }),
      h('p', { class: 'prompt', text: 'This is 1s. What do you predict 2s looks like?' }), row, f, h('div', { class: 'btnrow' }, [nx])]), pics]));
    add('1s', !c.r);
    if (c.r) reveal(false);
  } };

  var WD = ['', 'one', 'two', 'three', 'four', 'five'];
  var SHAPES = { name: '2s and 2p', draw: function (host, c, k) {
    var on = { '2s:0': 1 }, f = fbBox(), dia = h('div', { class: 'dia' }), v = Clouds.view({ label: 'Clouds showing' }), now = h('b');
    var nx = h('button', { type: 'button', class: 'primary card-next', text: k.label, hidden: !c.r, onclick: k.go });
    var ask = h('p', { class: 'prompt', text: 'Each box is one orbital. You start with 2s on; click the three 2p boxes to see theirs.' });
    c.s = c.s || {};
    function list() { return Object.keys(on).filter(function (x) { return on[x]; }).map(function (x) { var p = x.split(':'); return { s: p[0], i: +p[1] }; }); }
    function name() {
      var n = {}, t = [];
      list().forEach(function (x) { n[x.s] = (n[x.s] || 0) + 1; });
      EC.ORDER.forEach(function (s) { if (n[s]) t.push(s[1] === 's' ? s : n[s] === Diagram.N[s[1]] ? 'all ' + WD[n[s]] + ' ' + s + ' orbitals' : WD[n[s]] + ' of the ' + WD[Diagram.N[s[1]]] + ' ' + s + ' orbitals'); });
      return t.length ? 'Showing ' + t.join(', ') : 'Nothing showing: click a box';
    }
    function pick(p) {
      var keys = [];
      ['s', 'p', 'd'].forEach(function (l) { for (var n = 1; n <= 3; n++) { if ((l === 'p' && n < 2) || (l === 'd' && n < 3)) continue; for (var i = 0; i < Diagram.N[l]; i++) {
        if (p.t === 'shell' ? p.n === n : p.s === n + l && (p.t === 'sub' || p.i === i)) keys.push(n + l + ':' + i); } } });
      var all = keys.every(function (x) { return on[x]; });
      /* the first 2p cloud takes the place of 2s, so the shape is seen to change in place */
      if (!Object.keys(c.s).length && p.s === '2p') on['2s:0'] = 0;
      keys.forEach(function (x) { on[x] = all ? 0 : 1; if (!all && x.slice(0, 2) === '2p') c.s[x] = 1; });
      paint();
      if (!c.r && Object.keys(c.s).length === 3) {
        c.r = 1; told(); nx.hidden = false; k.done();
      } else k.save();
    }
    function told() { ask.textContent = 'Each box is one orbital. Click any box or label to see more, 3d too, or go on.'; show(f, 'The letter is the shape: every p orbital has two lobes. The three orbitals point in three directions, and together they are one p subshell. The number is the size: 2p is about as big as 2s, and 3p is bigger.', 'good'); }
    function paint() {
      var old = document.activeElement && document.activeElement.getAttribute('data-part');
      dia.innerHTML = '';
      dia.appendChild(Diagram.draw({ counts: {}, rows: 3, bare: true, lit: on, pick: pick, label: 'Boxes for shells 1 to 3: each box switches its cloud on or off' }));
      if (old) { var e = dia.querySelector('[data-part="' + old + '"]'); if (e) e.focus({ preventScroll: true }); }
      now.textContent = name(); v.show(list());
    }
    host.appendChild(h('div', { class: 'two shapes' }, [
      h('section', { class: 'panel work' }, [ask, dia, f, h('div', { class: 'btnrow' }, [nx])]),
      h('section', { class: 'panel cloudbox big' }, [h('div', { class: 'pic-head' }, [now, h('span', { class: 'hint', text: 'drag to turn it' })]), v.el])]));
    paint(); if (c.r) told();
  } };

  /* which cloud is which: shape and size have to be used together */
  var WHICH = { name: 'Which is which?', draw: function (host, c, k) {
    var SET = [['3p', 0], ['1s', 0], ['2p', 0], ['2s', 0]], ASK = ['2s'];
    c.i = c.i || 0;
    var f = fbBox(), q = h('p', { class: 'prompt' }), pics = h('div', { class: 'clouds4' }), caps = [];
    function draw() {
      q.textContent = c.i < ASK.length ? 'Which one is a ' + ASK[c.i] + ' orbital? All four are at the same scale.' : 'The number gives the size and the letter gives the shape.';
      SET.forEach(function (x, i) { if (c.i >= ASK.length || ASK.slice(0, c.i).indexOf(x[0]) >= 0) caps[i].textContent = x[0]; });
    }
    SET.forEach(function (x, i) {
      var v = Clouds.view({ still: true, label: 'Orbital ' + 'ABCD'[i] }), cap = h('b', { text: 'Orbital ' + 'ABCD'[i] });
      caps.push(cap);
      pics.appendChild(h('button', { type: 'button', class: 'panel cloudbox pickcloud', 'data-s': x[0], onclick: function () {
        if (c.i >= ASK.length) return;
        var w = ASK[c.i];
        if (x[0] === w) { c.i++; draw(); show(f, 'Right. ' + '2s is round like 1s, but bigger. 2p and 3p have two lobes.', 'good'); if (c.i >= ASK.length) k.done(); else k.save(); return; }
        show(f, (x[0][1] !== w[1] ? 'Check the shape: ' + w[1] + ' orbitals ' + (w[1] === 's' ? 'are round.' : 'have two lobes.') : 'Right shape. Now check the size: shell ' + w[0] + ' is ' + (x[0][0] < w[0] ? 'bigger.' : 'smaller.')) + ' Try again.', 'bad');
      } }, [h('div', { class: 'pic-head' }, [cap]), v.el]));
      v.show([{ s: x[0], i: x[1] }]);
      v.el.setAttribute('aria-label', 'Orbital ' + 'ABCD'[i] + ': ' + Clouds.SHAPE[x[0][1]] + ', reaching ' + { 1: 'a short way', 2: 'a medium way', 3: 'a long way' }[x[0][0]] + ' from the nucleus');
    });
    host.appendChild(h('section', { class: 'panel work' }, [q, f])); host.appendChild(pics);
    draw();
  } };
  function clouds(host, st, cb) { cards(host, st, [SIZE, SHAPES, WHICH], cb); }

  /* ---------------------------------------------------------------- words */
  var P3 = EC.fill(L.words);
  var WORDS = [
    { w: 'Shell', d: 'how far out the electrons are, on average (the size of the orbital). The whole row. (Also called an energy level.)' },
    { w: 'Subshell', d: 'the orbitals of one shape inside a shell: s, p or d. One group of boxes. (Also called a sublevel.)' },
    { w: 'Orbital', d: 'one region with a 90% chance of finding an electron. It holds up to 2. One box. An arrow is one electron; electrons spread out, one per orbital, before they pair.' }
  ];
  function wordCard(i, ex, want, ask) {
    return { name: WORDS[i].w, draw: function (host, c, k) {
      var f = fbBox(), dia = h('div', { class: 'dia' }), sel = null;
      var nx = h('button', { type: 'button', class: 'primary card-next', text: k.label, hidden: !c.r, onclick: k.go });
      function paint() {
        dia.innerHTML = '';
        dia.appendChild(Diagram.draw({ counts: P3, Z: L.words, hl: ex, sel: c.r ? want : sel, pick: c.r ? null : function (p) {
          if (p.t === want.t && (p.t === 'shell' ? p.n === want.n : p.s === want.s)) {
            c.r = 1; if (p.t === 'orb') want = p;
            show(f, 'Right. ' + ask.why, 'good'); paint(); nx.hidden = false; k.done(); nx.focus();
          } else { sel = p; paint(); show(f, Gen.partSlip(want.t, want.n || +want.s[0], want.s, p) + ' Try again.', 'bad'); }
        } }));
      }
      host.appendChild(h('div', { class: 'two' }, [
        h('section', { class: 'panel work' }, [
          h('dl', { class: 'vocab words' }, [].concat.apply([], WORDS.slice(0, i + 1).map(function (x, j) { return [h('dt', { class: j === i ? 'now' : '', text: x.w }), h('dd', { class: j === i ? 'now' : '', text: x.d })]; }))),
          h('p', { class: 'note', text: ask.ex }), h('p', { class: 'prompt', text: ask.q }), h('div', { class: 'btnrow' }, [nx]), f]),
        h('section', { class: 'panel pic' }, [h('div', { class: 'pic-head' }, [h('b', { text: 'Orbital diagram of P' }), h('span', { class: 'hint', text: EC.text(P3) })]), dia])
      ]));
      paint();
      if (c.r) show(f, 'Right. ' + ask.why, 'good');
    } };
  }
  /* what each part of 3p3 means: three quick matches */
  var PARTS = [
    { ask: 'the 3 in front', ok: 'The shell', hl: { t: 'shell', n: 3 } },
    { ask: 'the letter p', ok: 'The type of subshell', hl: { t: 'sub', s: '3p' } },
    { ask: 'the raised ³', ok: 'The number of electrons', hl: { t: 'sub', s: '3p' } }
  ];
  var MEAN = ['The number of electrons', 'The number of orbitals', 'The shell', 'The type of subshell'];
  var MEANWHY = {
    'The shell': 'The shell is the number in front.', 'The type of subshell': 'The letter gives the type of subshell.',
    'The number of electrons': 'The raised number counts the electrons.', 'The number of orbitals': 'The number of orbitals is not written: every p subshell has 3.'
  };
  var notation = { name: 'Read 3p³', draw: function (host, c, k) {
    c.i = c.i || 0;
    var f = fbBox(), dia = h('div', { class: 'dia' }), ask = h('p', { class: 'prompt' }), row = h('div', { class: 'choices' }), done = h('ul', { class: 'keylist' });
    function paint(hl) { dia.innerHTML = ''; dia.appendChild(Diagram.draw({ counts: P3, Z: L.words, hl: hl })); }
    function draw() {
      done.innerHTML = '';
      PARTS.slice(0, c.i).forEach(function (p) { done.appendChild(h('li', { text: p.ask[0].toUpperCase() + p.ask.slice(1) + ': ' + p.ok.toLowerCase() + '.' })); });
      row.innerHTML = '';
      if (c.i >= PARTS.length) { ask.textContent = '3p³: 3 electrons in the p subshell of shell 3.'; return; }
      ask.textContent = 'In 3p³, what does ' + PARTS[c.i].ask + ' tell you?';
      MEAN.forEach(function (m) {
        row.appendChild(h('button', { type: 'button', class: 'choice', text: m, onclick: function (ev) {
          var p = PARTS[c.i];
          if (m !== p.ok) { ev.currentTarget.disabled = true; ev.currentTarget.classList.add('wrong'); show(f, MEANWHY[m] + ' Try again.', 'bad'); return; }
          c.i++;
          paint(p.hl); show(f, 'Right: ' + p.ok.toLowerCase() + '.', 'good'); draw();
          if (c.i >= PARTS.length) k.done(); else { k.save(); row.firstChild.focus(); }
        } }));
      });
    }
    host.appendChild(h('div', { class: 'two' }, [
      h('section', { class: 'panel work' }, [ask, row, f, done]),
      h('section', { class: 'panel pic' }, [h('div', { class: 'pic-head' }, [h('b', { text: 'Orbital diagram of P' }), h('span', { class: 'hint', text: EC.text(P3) })]), dia])]));
    paint(c.i ? PARTS[c.i - 1].hl : null); draw();
  } };
  function words(host, st, cb) {
    cards(host, st, [
      wordCard(0, { t: 'shell', n: 2 }, { t: 'shell', n: 3 }, { ex: 'Example: shell 2 is outlined.', q: 'Click shell 3 (its label).', why: 'Shell 3 is the whole row: 3s, 3p and 3d.' }),
      wordCard(1, { t: 'sub', s: '2p' }, { t: 'sub', s: '3p' }, { ex: 'Example: the 2p subshell is outlined.', q: 'Click the 3p subshell (its label).', why: 'The 3p subshell is all 3 boxes together. It holds up to 6 electrons.' }),
      wordCard(2, { t: 'orb', s: '2p', i: 0 }, { t: 'orb', s: '3p', i: 0 }, { ex: 'Example: one 2p orbital is outlined.', q: 'Click one 3p orbital.', why: 'One box is one orbital. In P each 3p orbital has 1 electron, because electrons spread out before they pair.' }),
      notation
    ], cb);
  }

  /* ---------------------------------------------------------------- worked examples */
  /* stages: [{ counts, gone, text }], one more each time Show next is pressed */
  function worked(host, c, k, o) {
    c.n = c.n || 1;
    var dia = h('div', { class: 'dia' }), list = h('ol', { class: 'worklist' }), cfg = h('div', { class: 'echo big' });
    var table = Ptable.create({ blocks: true });
    var more = h('button', { type: 'button', class: 'primary show-next', text: 'Show next' });
    var nx = h('button', { type: 'button', class: 'primary card-next', text: k.label, hidden: true, onclick: k.go });
    function paint(focus) {
      var s = o.stages[c.n - 1], before = c.n > 1 ? o.stages[c.n - 2].counts : {};
      list.innerHTML = '';
      o.stages.slice(0, c.n).forEach(function (x, i) { list.appendChild(h('li', { class: i === c.n - 1 ? 'now' : '', text: x.text })); });
      dia.innerHTML = ''; dia.appendChild(Diagram.draw({ counts: s.counts, Z: o.Z, prev: before, hl: s.hl }));
      table.light(s.light || s.counts);
      cfg.textContent = EC.text(s.counts);
      var end = c.n >= o.stages.length;
      more.hidden = end;
      if (end) { nx.hidden = !k.label; k.done(); if (focus && k.label) nx.focus(); }
    }
    more.addEventListener('click', function () { c.n++; k.save(); paint(true); });
    host.appendChild(h('div', { class: 'ask worked' }, [
      h('section', { class: 'panel work' }, [h('p', { class: 'prompt', text: o.title }), cfg, list, h('div', { class: 'btnrow' }, [more, nx])]),
      h('section', { class: 'panel pic' }, [h('div', { class: 'pic-head' }, [h('b', { text: 'Orbital diagram' })]), dia]),
      h('div', { class: 'panel pic-t' }, [table.el])]));
    paint();
  }
  function some(c, list) { var o = {}; list.split(' ').forEach(function (s) { o[s] = c[s]; }); return o; }
  var S = EC.fill(16);
  var READ_S = { Z: 16, title: 'Worked example: an S atom', stages: [
    { counts: some(S, '1s'), text: 'S has 16 electrons. Start at H and read across. Row 1, s block: 1s².' },
    { counts: some(S, '1s 2s 2p'), text: 'Row 2: the s block is 2s², then the p block is 2p⁶.' },
    { counts: some(S, '1s 2s 2p 3s'), text: 'Row 3, s block: 3s². That is 12 electrons so far.' },
    { counts: S, text: 'S is the 4th element in the p block of row 3: 3p⁴. Now all 16 are placed.' },
    { counts: S, hl: { t: 'shell', n: 3 }, text: 'Valence electrons are the ones in the highest shell: 3s² 3p⁴, so 6. The other 10 are core electrons.' }
  ] };

  function askCard(name, q, o) {
    return { name: name, draw: function (host, c, k) {
      var opts = { blocks: true, count: true, onSave: k.save, onDone: k.done, next: k.label ? { label: k.label, onClick: k.go } : null };
      Object.keys(o || {}).forEach(function (x) { opts[x] = o[x]; });
      Ask.create(host, q, c, opts);
    } };
  }

  var READ = function () {
    return [
      { name: 'S, worked', draw: function (host, c, k) { worked(host, c, k, READ_S); } },
      askCard('As, finish it', { kind: 'write', type: 'full', sp: { Z: 33, q: 0 }, form: 'full', prompt: 'Finish the electron configuration of an As atom.',
        note: 'Shells 1 to 3p are done. Keep reading across row 4. In the d block the shell number is one less than the row.',
        why: 'Row 4 is 4s², 3d¹⁰, 4p³. Noble gas form: [Ar] 4s² 3d¹⁰ 4p³, where [Ar] stands for argon’s 18 electrons.' }, { prefill: '1s2 2s2 2p6 3s2 3p6 ' }),
      askCard('As, valence', valenceAs(), { count: false })
    ];
  };
  function valenceAs() {
    var c = EC.fill(33);
    return { kind: 'number', type: 'valence', want: 5, prompt: 'How many valence electrons does an As atom have?', given: { sp: { Z: 33, q: 0 }, atom: c, shell: 4 }, fig: { counts: c, Z: 33, hl: { t: 'shell', n: 4 } },
      why: 'The highest shell is shell 4: 4s² 4p³, 5 valence electrons. The 3d electrons are in shell 3, so they are core electrons.',
      slip: function (x) {
        return x === 15 ? '3d is in shell 3, not in the highest shell, so its electrons are core electrons here.' : x === 3 ? 'That is only 4p. Shell 4 includes 4s too.'
          : x === 33 ? 'That is all of the electrons. Count only the highest shell.' : x === 28 ? 'That is the core electrons. Count the highest shell.' : 'Find the highest shell with electrons, shell 4, and count every electron in that row.';
      } };
  }
  function read(host, st, cb) { cards(host, st, READ(), cb); }

  /* ---------------------------------------------------------------- ions */
  var S2 = EC.counts({ Z: 16, q: -2 });
  var ION_S = { Z: 16, title: 'Worked example: the S²⁻ ion', stages: [
    { counts: S, text: 'Start with the S atom: 16 electrons, 1s² 2s² 2p⁶ 3s² 3p⁴.' },
    { counts: S2, text: 'A 2− charge means it gained 2 electrons: 18. A negative ion keeps filling, so 3p⁴ becomes 3p⁶.' },
    { counts: S2, text: 'S²⁻ now has the same configuration as Ar. Species with the same configuration are isoelectronic.' }
  ] };
  var FE = EC.fill(26), FE2 = EC.counts({ Z: 26, q: 2 });
  var fe = { name: 'Fe²⁺, predict', draw: function (host, c, k) {
    var G = { sp: { Z: 26, q: 2 }, atom: FE, ion: FE2 };
    var f = fbBox(), dia = h('div', { class: 'dia' }), table = Ptable.create({ blocks: true }), row = h('div', { class: 'choices' }), cfg = h('div', { class: 'echo big' });
    var nx = h('button', { type: 'button', class: 'primary card-next', text: k.label, hidden: !c.r, onclick: k.go });
    table.light(FE);
    function paint() {
      dia.innerHTML = '';
      dia.appendChild(c.r ? Diagram.draw(Ask.leaving(G)) : h('p', { class: 'muted', text: 'Predict from the configuration first. Then the diagram shows which electrons leave.' }));
      cfg.innerHTML = ''; cfg.appendChild(Ask.configLine(G, c.r));
    }
    function reveal() {
      paint();
      show(f, (c.g === '4s' ? 'Right. ' : c.g === '3d' ? '3d is a natural guess, because it is written last. But it is 4s. ' : 'It is 4s. ') +
        'Written last is not farthest out: look for the biggest shell number. 4s is in shell 4 and 3d is in shell 3, so 4s empties first. A third electron (Fe³⁺) would come from 3d.', c.g === '4s' ? 'good' : 'tip');
      Array.prototype.forEach.call(row.children, function (b) { b.disabled = true; if (b.textContent === '4s') b.classList.add('right'); else if (b.textContent === c.g) b.classList.add('wrong'); });
      nx.hidden = false;
    }
    ['3p', '3d', '4s'].forEach(function (s) { row.appendChild(h('button', { type: 'button', class: 'choice', text: s, onclick: function () { c.g = s; c.r = 1; reveal(); k.done(); nx.focus(); } })); });
    host.appendChild(h('div', { class: 'ask worked' }, [
      h('section', { class: 'panel work' }, [h('p', { class: 'prompt', text: 'Fe loses 2 electrons to become Fe²⁺. Which subshell do you predict they leave from?' }), cfg, row, f, h('div', { class: 'btnrow' }, [nx])]),
      h('section', { class: 'panel pic' }, [h('div', { class: 'pic-head' }, [h('b', { text: 'Orbital diagram' })]), dia]),
      h('div', { class: 'panel pic-t' }, [table.el])]));
    paint(); if (c.r) reveal();
  } };
  function ions(host, st, cb) {
    cards(host, st, [
      { name: 'S²⁻, worked', draw: function (hst, c, k) { worked(hst, c, k, ION_S); } },
      fe,
      askCard('Zn²⁺, on your own', { kind: 'write', type: 'dIon', sp: { Z: 30, q: 2 }, form: 'noble', prompt: 'Write the electron configuration of the Zn²⁺ ion in noble gas form.',
        note: 'Write the atom first (on paper or in your head), then take 2 electrons from the highest shell. Start with the last noble gas before Zn in brackets.', why: EC.explain({ Z: 30, q: 2 }) })
    ], cb);
  }

  return { clouds: clouds, words: words, read: read, ions: ions, WORDS: WORDS, READ: READ, READ_S: READ_S, ION_S: ION_S };
})();
