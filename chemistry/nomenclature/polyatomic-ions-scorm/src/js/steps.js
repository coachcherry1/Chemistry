/* steps.js: the screens of the three days. Each is Steps[kind](host, st, x):
 * st is the step's own saved state, x has { seed, save, say, complete, next,
 * missed(cell), state }. A screen with several stages keeps the stage in st.s.
 */
var Steps = (function () {
  'use strict';
  var h = UI.h, S = {};
  function at(n) { return Ions.byName[n].i; }
  function panel(title, kids, cls) { return h('section', { class: 'panel' + (cls ? ' ' + cls : '') }, [title ? h('div', { class: 'panel-head' }, [h('h3', { text: title })]) : null].concat(kids || [])); }
  function button(text, fn, cls) { return h('button', { type: 'button', class: cls || 'primary', text: text, onclick: fn }); }
  function cards(list, o) { return h('div', { class: 'cards n' + list.length }, list.map(function (n) { return Ask.card(at(n), o); })); }
  function cells(names, dir) { return names.map(function (n) { return Ions.cell(at(n), dir); }); }
  /* a step made of stages: fns[k](host, go) draws stage k; go() moves on */
  function stages(host, st, x, fns) {
    st.s = st.s || 0;
    function show() {
      host.innerHTML = '';
      if (st.s >= fns.length) { x.complete(); st.s = fns.length; }
      fns[Math.min(st.s, fns.length - 1)](host, function () { st.s++; x.save(); if (st.s >= fns.length) { x.complete(); x.next(); } else { x.say(''); show(); } });
    }
    show();
  }
  /* a pile of formulas to write, then on */
  function writeDrill(host, st, x, id, names, go, label, after, extra) {
    st.d = st.d || {};
    var d = st.d[id] || (st.d[id] = {});
    Ask.drill(host, d, {
      id: id, seed: x.seed, save: x.save, missed: x.missed, extra: cells(extra || [], 0),
      pile: function (rand) { return Sched.order(cells(names(rand), 0), rand); },
      done: function (slot) { slot.appendChild(panel('', [h('p', { class: 'lead', text: 'All right' + (d.m.length ? ', some after coming back' : ' on the first try') + '.' }), h('div', { class: 'btnrow' }, [button(label, go)])])); if (after) slot.appendChild(cards(after, { note: false, scale: 0.9 })); slot.querySelector('.primary').focus({ preventScroll: true }); }
    });
  }

  /* ------------------------------------------------------------- Day 1 */

  var PIECE = {
    stem: 'Sodium sulfate is Na₂SO₄. In water, its ions come apart. Which pieces float around?',
    fig: function (done) { return h('figure', { class: 'water-fig' }, [Draw.water(done), h('figcaption', { class: 'muted', text: done ? 'In water: SO₄²⁻ stays in one piece' : 'Solid sodium sulfate' })]); },
    c: [
      ['Na⁺ ions and SO₄²⁻ ions'],
      ['Na⁺ ions, S²⁻ ions and O²⁻ ions', 'The five atoms of SO₄ are held together. They do not come apart in water.'],
      ['Na⁺ ions, SO₂ molecules and O₂ molecules', 'Nothing new is made. The pieces that were in the solid come apart, and that is all.'],
      ['Na₂SO₄ units that stay whole', 'Then no ions would come apart. Look for the two kinds of ion in the picture.']
    ],
    why: 'Right. The S and the four O stay together, and the whole group has one charge, 2−.'
  };
  S.piece = function (host, st, x) {
    Ask.choice(host, PIECE, st, x.seed, function (ok) { x.save(); if (ok) { word(); x.complete(); } });
    function word() { host.appendChild(h('p', { class: 'word' }, [h('b', { text: 'Polyatomic ion: ' }), 'a group of atoms held together, with one charge for the whole group. Poly means many. There are 20 to learn, but 6 of them follow a rule.'])); }
    if ((st.x || []).indexOf(0) >= 0) word();
  };

  var ATES = ['nitrate', 'chlorate', 'bromate', 'carbonate', 'sulfate', 'phosphate'];
  var ALIKE = {
    stem: 'What is true of all six?',
    c: [
      ['One element with O around it'],
      ['Four O around one other element', 'Count again. Only sulfate and phosphate have four.'],
      ['A charge of 1−', 'Three of them have 1−. The other three do not.']
    ],
    why: 'Right. The name starts with that element and ends in -ate. The number of O and the charge you have to learn.'
  };
  S.ates = function (host, st, x) {
    stages(host, st, x, [
      function (el, go) {
        el.appendChild(cards(ATES));
        st.c = st.c || {};
        var row = h('div', { class: 'btnrow' }, [button('Hide them and write each one', go)]);
        row.hidden = (st.c.x || []).indexOf(0) < 0;
        Ask.choice(el, ALIKE, st.c, x.seed, function (ok) { x.save(); if (ok) { row.hidden = false; row.firstChild.focus({ preventScroll: true }); } });
        el.appendChild(row);
      },
      function (el, go) { writeDrill(el, st, x, 'a', function () { return ATES; }, go, 'Next: count the O', ATES); }
    ]);
  };

  var MAKE = ['sulfite', 'phosphite', 'chlorite'], FOUR = ['hypochlorite', 'chlorite', 'chlorate', 'perchlorate'], TAPS = ['chlorate', 'hypochlorite', 'perchlorate', 'chlorite'];
  var SIX = ['nitrite', 'chlorite', 'sulfite', 'phosphite', 'hypochlorite', 'perchlorate'];
  var TAPWHY = {
    chlorate: 'Chlorate is one of the six you just wrote. How many O did it have?', chlorite: '-ite has one O fewer than -ate.',
    hypochlorite: 'hypo- means under. It has one O fewer than chlorite.', perchlorate: 'per- goes with the most O: one more than chlorate.'
  };
  S.count = function (host, st, x) {
    var list = [
      /* the rule, shown once on nitrate */
      function (el, go) {
        var right = h('div', { class: 'pair-to' }), b = button('Take one O away', function () { st.t = 1; x.save(); after(); });
        el.appendChild(h('div', { class: 'pair' }, [Ask.card(at('nitrate'), { scale: 1.25 }), h('div', { class: 'pair-arrow' }, [h('span', { text: '→' })]), right]));
        var foot = h('div', { class: 'btnrow' });
        el.appendChild(h('div', { class: 'rule-host' })); el.appendChild(foot);
        function after() {
          right.innerHTML = ''; right.appendChild(Ask.card(at('nitrite'), { scale: 1.25, ghost: true }));
          el.querySelector('.rule-host').innerHTML = '';
          el.querySelector('.rule-host').appendChild(h('p', { class: 'word' }, [h('b', { text: '-ate to -ite: ' }), 'one O fewer, same charge.']));
          foot.innerHTML = ''; foot.appendChild(button('Your turn', go)); foot.firstChild.focus({ preventScroll: true });
        }
        if (st.t) after(); else right.appendChild(b);
      }
    ];
    MAKE.forEach(function (n, k) {
      list.push(function (el, go) {
        var T = Ions.byName[n], w = st['w' + k] || (st['w' + k] = {});
        Ask.create(el, { i: T.i, dir: 0, work: w, ghost: true, beside: Ask.card(at(T.from), { scale: 1.1, note: false }), onSave: x.save,
          onCount: function (ok) { if (!ok) x.missed(Ions.cell(T.i, 0)); }, next: go });
      });
    });
    /* chlorine's four: tap the picture for each name */
    list.push(function (el, go) {
      st.f = st.f || 0;
      var fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }), ask = h('p', { class: 'prompt' }), foot = h('div', { class: 'btnrow' });
      var row = h('div', { class: 'cards n4 taps' }, FOUR.map(function (n) {
        var i = at(n);
        return h('button', { type: 'button', class: 'card tap', 'data-ion': n, onclick: function () { tap(n); } }, [h('div', { class: 'card-pic' }, [Draw.ion(i, { scale: 1.1 })]), Ask.formulaNode(Ions.LIST[i]), h('span', { class: 'ion-name slot', text: '?' })]);
      }));
      el.appendChild(panel('', [ask, row, fb, foot]));
      function paint() {
        FOUR.forEach(function (n, k) {
          var b = row.children[k], known = TAPS.indexOf(n) < st.f, s = b.querySelector('.slot');
          b.classList.toggle('known', known); b.disabled = known;
          if (known && s.textContent === '?') { s.textContent = ''; s.appendChild(Ask.nameNode(Ions.byName[n])); }
        });
        if (st.f < 4) { ask.innerHTML = ''; ask.appendChild(document.createTextNode('Chlorine makes four. Tap ')); ask.appendChild(h('b', { text: TAPS[st.f] })); ask.appendChild(document.createTextNode(st.f === 1 ? '. hypo- means under.' : st.f === 2 ? '. per- is at the other end from hypo-.' : '.')); }
        else {
          ask.textContent = 'Fewest O to most: hypo- -ite, -ite, -ate, per- -ate. All four have a charge of 1−.';
          foot.innerHTML = ''; foot.appendChild(button('Hide them and write each one', go)); foot.firstChild.focus({ preventScroll: true });
        }
      }
      function tap(n) {
        var want = TAPS[st.f];
        if (n === want) { st.f++; x.save(); fb.className = 'fb'; fb.textContent = ''; }
        else { fb.className = 'fb show bad'; fb.textContent = 'Not that one. ' + TAPWHY[want]; }
        paint();
      }
      paint();
    });
    list.push(function (el, go) { writeDrill(el, st, x, 's', function (rand) { return SIX.concat(UI.shuffle(['nitrate', 'sulfate', 'phosphate', 'chlorate'], rand).slice(0, 2)); }, go, 'Next: one question', SIX, ATES); });
    stages(host, st, x, list);
  };

  var ALWAYS = {
    stem: 'Sulfite and nitrate both have three O. So what does -ate tell you?',
    fig: function () { return h('div', { class: 'cards n2' }, [Ask.card(at('sulfite'), { note: false }), Ask.card(at('nitrate'), { note: false })]); },
    c: [
      ['One more O than the -ite of that element'],
      ['Four O around the element, whatever the element is', 'Nitrate has three.'],
      ['More O than any ion whose name ends in -ite', 'Nitrate and sulfite have the same number of O.'],
      ['A charge of 2−', 'Nitrate is 1−. The ending says nothing about the charge.']
    ],
    why: 'Right. -ate and -ite compare two ions of the same element. The number itself you learn with each -ate.'
  };
  S.four = function (host, st, x) { Ask.choice(host, ALWAYS, st, x.seed, function (ok) { x.save(); if (ok) x.complete(); }); };

  var E1 = ['ammonium', 'hydroxide', 'cyanide', 'acetate'], E2 = ['peroxide', 'permanganate', 'chromate', 'dichromate'];
  S.eight = function (host, st, x) {
    function study(names) { return function (el, go) { el.appendChild(cards(names, { mini: true, scale: 1.1 })); el.appendChild(h('div', { class: 'btnrow' }, [button('Hide them and write each one', go)])); }; }
    stages(host, st, x, [
      study(E1), function (el, go) { writeDrill(el, st, x, 'e', function () { return E1; }, go, 'The other four', E1, ATES); },
      study(E2), function (el, go) { writeDrill(el, st, x, 'f', function () { return E2; }, go, 'Next: all 20, mixed', E1.concat(E2), ATES.concat(E1)); }
    ]);
  };

  /* the ions that were missed in a drill, as cards */
  function missedCards(m, max) {
    if (!m.length) return h('p', { class: 'lead', text: 'Every one was right on the first try.' });
    return h('div', null, [h('p', { class: 'muted', text: m.length > max ? 'Some of the ones to look at once more:' : 'Look at these once more:' }), h('div', { class: 'cards small' }, m.slice(0, max).map(function (i) { return Ask.card(i, { note: false, scale: 0.8 }); }))]);
  }
  S.mix = function (host, st, x) {
    Ask.drill(host, st, {
      id: 'mix', seed: x.seed, save: x.save, missed: x.missed,
      pile: function (rand) { return Sched.order(Ions.LIST.reduce(function (a, q) { return a.concat([Ions.cell(q.i, 0), Ions.cell(q.i, 1)]); }, []), rand); },
      done: function (slot) {
        x.complete();
        slot.appendChild(panel('Day 1 is done', [h('p', { class: 'lead', text: 'Stop here and come back tomorrow. By then you will have forgotten some, and pulling them back is what makes them stay.' }), missedCards(st.m, 6)]));
      }
    });
  };

  /* ------------------------------------------------------------- Day 2 */

  S.cold = function (host, st, x) {
    Ask.drill(host, st, {
      id: 'cold', seed: x.seed, save: x.save, missed: x.missed, both: true,
      pile: function (rand) { return Sched.harder(x.marks(), rand); },
      done: function (slot) { x.complete(); slot.appendChild(panel('All 20 are back', [missedCards(st.m, 8), h('div', { class: 'btnrow' }, [button('Next: in real things', x.next)])])); }
    });
  };
  var REAL = [
    { n: 'hypochlorite', f: 'NaClO', t: 'Bleach', after: 'NaClO is Na⁺ and ClO⁻.' },
    { n: 'carbonate', f: 'CaCO3', t: 'Eggshells', after: 'CaCO₃ is Ca²⁺ and CO₃²⁻.' },
    { n: 'nitrite', f: 'NaNO2', t: 'The salt that cures bacon', after: 'NaNO₂ is Na⁺ and NO₂⁻.' },
    { n: 'hydroxide', f: 'Mg(OH)2', t: 'Milk of magnesia, for an upset stomach', after: 'Mg(OH)₂ is Mg²⁺ and two OH⁻.' },
    { n: 'ammonium', f: 'NH4NO3', t: 'Fertilizer', after: 'NH₄NO₃ is NH₄⁺ and NO₃⁻.', what: 'Write the name of the positive ion in it.' }
  ];
  function compound(f) {
    var kids = [];
    f.replace(/([A-Za-z()]+)(\d*)/g, function (m, e, k) { kids.push(e); if (k) kids.push(h('sub', { text: k })); return ''; });
    return h('span', { class: 'formula' }, kids);
  }
  S.real = function (host, st, x) {
    stages(host, st, x, REAL.map(function (r, k) {
      return function (el, go) {
        var w = st['w' + k] || (st['w' + k] = {}), T = Ions.byName[r.n];
        el.appendChild(h('p', { class: 'hint', text: (k + 1) + ' of ' + REAL.length }));
        Ask.create(el, { i: T.i, dir: 1, work: w, onSave: x.save, what: r.what || 'Write the name of the polyatomic ion in it.', after: r.after,
          prompt: h('span', { class: 'thing' }, [h('b', { text: r.t }), compound(r.f)]),
          onCount: function (ok) { if (!ok) x.missed(Ions.cell(T.i, 1)); }, next: go, nextLabel: k === REAL.length - 1 ? 'Finish Day 2' : null });
      };
    }));
  };

  /* ------------------------------------------------------- Day 3, the quiz */

  /* q: { o: 20 cells in order, r: one letter each (1 right, else Judge.WHAT),
     w: work on the one on screen, b: missed cells to put right, bi } */
  S.quiz = function (host, q, x) {
    var bar = h('div', { class: 'progress', role: 'img' }, [h('i')]), label = h('span', { class: 'hint' }), slot = h('div', { class: 'drill-slot' });
    host.appendChild(h('div', { class: 'drill-head' }, [bar, label])); host.appendChild(slot);
    q.w = q.w || {};
    function step() {
      slot.innerHTML = '';
      var n = q.o.length, k = q.r.length, held = k > 0 && q.w.h;      /* held: counted, still on screen */
      if (held) k--;
      if (k < n) {
        label.textContent = 'Question ' + (k + 1) + ' of ' + n; bar.firstChild.style.width = 100 * k / n + '%';
        ask(q.o[k], function (ok, code, typed) { q.r += ok ? '1' : code; q.w.h = 1; x.count(k, ok, code, typed); }, function () { q.w = {}; x.save(); step(); }, k === n - 1 ? 'Finish' : null);
        return;
      }
      if (!q.b) { q.b = q.o.filter(function (c, i) { return q.r.charAt(i) !== '1'; }); q.bi = 0; x.save(); }
      if (q.bi < q.b.length) {
        label.textContent = 'The ones you missed, once more (' + (q.bi + 1) + ' of ' + q.b.length + '). These do not count.'; bar.firstChild.style.width = '100%';
        ask(q.b[q.bi], null, function () { q.bi++; q.w = {}; x.save(); step(); }, null, true);
        return;
      }
      x.complete(); x.next();
    }
    function ask(c, count, next, last, help) {
      Ask.create(slot, { i: Sched.ion(c), dir: Sched.dir(c), work: q.w, plain: !help, onSave: x.save, onCount: count, next: next, nextLabel: last });
    }
    step();
  };

  /* ---------------------------------------------------------- more practice */

  S.more = function (host, st, x) {
    host.innerHTML = '';
    if (st.q) { refresher(); return; }
    host.appendChild(h('div', { class: 'grid2' }, [
      panel('10 questions', [h('p', { text: 'The ions you have missed most, asked the way you missed them.' }), h('div', { class: 'btnrow' }, [button('Start', refresher, 'primary go-ten')])]),
      panel('Sprint', [h('p', { text: 'All 20 against the clock. A miss adds 5 seconds.' }), h('p', { class: 'best-line sprint-best', text: st.t ? 'Your best time: ' + clock(st.t) : 'No time yet.' }), h('div', { class: 'btnrow' }, [button('Start', sprint, 'primary go-sprint')])])
    ]));
    function refresher() {
      host.innerHTML = '';
      Ask.drill(host, st, {
        id: 'more', seed: x.seed + (st.c || 0), save: x.save, missed: x.missed,
        pile: function (rand) { return Sched.harder(x.marks(), rand, Sched.worst(x.marks(), 10, rand)); },
        done: function (slot) { st.c = (st.c || 0) + 1; var m = st.m; delete st.q; delete st.m; delete st.k; x.save(); slot.appendChild(panel('Done', [missedCards(m, 8), h('div', { class: 'btnrow' }, [button('Back to practice', function () { S.more(host, st, x); })])])); }
      });
    }
    function sprint() {
      host.innerHTML = '';
      var rand = UI.rng(UI.hash(x.seed + '|' + Date.now())), pile = Sched.quiz(rand), k = 0, extra = 0, t0 = Date.now();
      var time = h('span', { class: 'clock', text: clock(0) }), label = h('span', { class: 'hint' }), slot = h('div', { class: 'drill-slot' });
      host.appendChild(h('div', { class: 'drill-head' }, [time, label])); host.appendChild(slot);
      var tick = setInterval(function () { if (!document.body.contains(time)) { clearInterval(tick); return; } time.textContent = clock(now()); }, 200);
      function now() { return (Date.now() - t0) / 1000 + extra; }
      (function step() {
        slot.innerHTML = '';
        if (k >= pile.length) {
          clearInterval(tick);
          var total = Math.round(10 * now()) / 10, best = !st.t || total < st.t, was = st.t;
          time.textContent = clock(total);
          if (best) st.t = total;
          x.save();
          slot.appendChild(panel(best && was ? 'A new best time' : 'Finished', [h('p', { class: 'big-score', text: clock(total) }), h('p', { class: 'muted', text: (extra ? extra + ' seconds of it for ' + extra / 5 + (extra > 5 ? ' misses. ' : ' miss. ') : 'No misses. ') + (was ? 'Best before this: ' + clock(was) + '.' : '') }), h('div', { class: 'btnrow' }, [button('Again', sprint), button('Back to practice', function () { S.more(host, st, x); }, 'ghostbtn')])]));
          return;
        }
        label.textContent = (k + 1) + ' of ' + pile.length + (extra ? '  ·  ' + extra + ' s added' : '');
        var c = pile[k];
        Ask.create(slot, { i: Sched.ion(c), dir: Sched.dir(c), work: {}, plain: true, quick: true, onCount: function (ok) { if (!ok) extra += 5; }, next: function () { k++; step(); } });
      })();
    }
  };
  function clock(t) { var m = Math.floor(t / 60), s = (t - 60 * m); return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }

  S.EARLIER = { a: [], s: ATES, e: ATES, f: ATES.concat(E1) }; S.PILES = { a: ATES, s: SIX.concat(['nitrate', 'sulfate']), e: E1, f: E2 };
  S.TEXT = { PIECE: PIECE, ALIKE: ALIKE, ALWAYS: ALWAYS, REAL: REAL, TAPWHY: TAPWHY, TAPS: TAPS };
  S.panel = panel; S.button = button; S.clock = clock;
  S.STAGES = { ates: 2, count: 6, eight: 4, real: 5 };
  return S;
})();
