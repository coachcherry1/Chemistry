/* steps.js: the lesson steps and checkpoint 1.
 *
 *   Steps.decay     from package 1, from memory: what iodine-131 becomes
 *   Steps.watch     64 dots of iodine-131; each press, one half-life passes: half of what is left turns into
 *                   xenon-131 (which ones is random), the arrows gain a box and the graph a point, together
 *   Steps.graphs    read a half-life off a graph: guided (start, half of it, across, down; then check with
 *                   the next half), then a percent graph with the guide lines only on request
 *   Steps.draw      words to picture: the time and mass at each half-life, plotted as they are typed
 *   Steps.calcs     a run of problems on the arrows: worked, faded, alone
 *   Steps.mistake   find the mistake in a worked problem, then say why
 *   Steps.quiz      graded choice questions (select, Submit answer; a wrong answer is struck out and put right)
 */
var Steps = (function () {
  'use strict';
  var h = UI.h;
  var LETTERS = 'ABCD';

  function panel(title, hint, kids, cls) {
    return h('section', { class: 'panel' + (cls ? ' ' + cls : '') }, [
      h('div', { class: 'panel-head' }, [h('h3', { text: title }), hint ? h('span', { class: 'hint', text: hint }) : null])
    ].concat(kids || []));
  }
  function fbEl() { return h('p', { class: 'fb', role: 'status' }); }
  function show(fb, text, kind) { Nuc.setRich(fb, text); fb.className = 'fb show ' + kind; }

  /* ------------------------------------------------------- cards in a step */
  function cards(host, count, st, render, cb) {
    st.i = Math.min(st.i || 0, count - 1);
    st.ok = st.ok || [];
    var bar = h('nav', { class: 'cardbar', 'aria-label': 'Cards' });
    var body = h('div', { class: 'card-body' });
    host.appendChild(bar); host.appendChild(body);
    var cur = null;
    function paintBar() {
      bar.innerHTML = '';
      for (var k = 0; k < count; k++) (function (k) {
        var open = k === 0 || st.ok[k - 1];
        bar.appendChild(h('button', { type: 'button', class: 'pnum' + (st.ok[k] ? ' right' : '') + (k === st.i ? ' on' : ''), disabled: !open,
          'aria-label': 'Card ' + (k + 1) + (st.ok[k] ? ', done' : ''), onclick: function () { go(k); } }, [String(k + 1) + (st.ok[k] ? '✓' : '')]));
      })(k);
    }
    function go(k) {
      if (cur && cur.destroy) cur.destroy();
      st.i = k; body.innerHTML = '';
      paintBar();
      var last = k === count - 1;
      var next = h('button', { type: 'button', class: 'primary card-next', hidden: !st.ok[k] || last, text: 'Next one →', onclick: function () { go(k + 1); } });
      cur = render(body, k, function done() {
        st.ok[k] = 1; cb.save(); paintBar();
        if (!last) next.hidden = false;
        if (st.ok.filter(Boolean).length >= count) cb.complete();
      }, next);
      if (!next.parentNode) body.appendChild(h('div', { class: 'btnrow' }, [next]));
    }
    go(st.i);
    return { destroy: function () { if (cur && cur.destroy) cur.destroy(); } };
  }

  /* --------------------------------------------------- the 64-dot sample */
  function dots(n0, k, key) {
    var s = Nucleus.svgEl, N = Nuc.get(key), d = Nuc.daughter(N);
    var order = UI.shuffle(Array.apply(null, { length: n0 }).map(function (x, i) { return i; }), UI.rng(UI.hash('dots:' + key)));
    var gone = n0 - n0 / Math.pow(2, k), decayed = {};
    order.slice(0, gone).forEach(function (i) { decayed[i] = 1; });
    var W = 260, H = 270, cols = 8, gap = 28, x0 = 32, y0 = 20;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'dots-svg', role: 'img',
      'aria-label': (n0 - gone) + ' of ' + n0 + ' dots are still ' + N.name + '; ' + gone + ' have become ' + Nuc.el(d.Z).name + '-' + d.A });
    for (var i = 0; i < n0; i++) {
      var cx = x0 + (i % cols) * gap, cy = y0 + Math.floor(i / cols) * gap;
      svg.appendChild(s('circle', { cx: cx, cy: cy, r: 10, class: decayed[i] ? 'dot daughter' : 'dot parent' }));
    }
    var ly = y0 + 8 * gap + 2;
    svg.appendChild(s('circle', { cx: 16, cy: ly, r: 7, class: 'dot parent' }));
    svg.appendChild(s('text', { x: 28, y: ly + 5, class: 'dot-label' }, [N.name + ': ' + (n0 - gone)]));
    svg.appendChild(s('circle', { cx: 150, cy: ly, r: 7, class: 'dot daughter' }));
    svg.appendChild(s('text', { x: 162, y: ly + 5, class: 'dot-label' }, [Nuc.el(d.Z).name + '-' + d.A + ': ' + gone]));
    return svg;
  }
  function chainPic(boxes, label) {
    return h('div', { class: 'arrow-row static', 'aria-label': 'Arrows: ' + boxes.join(', then ') }, boxes.map(function (b, i) {
      var box = h('span', { class: 'abox static' }, [h('span', { class: 'abox-v', text: b })]);
      return i ? [h('span', { class: 'arrow', 'aria-hidden': 'true' }, [h('span', { class: 'arrow-label', text: label || '1 half-life' }), h('span', { class: 'arrow-shaft', text: '⟶' })]), box] : [box];
    }).reduce(function (a, b) { return a.concat(b); }, []));
  }

  /* ------------------------------------------------------------- decay */
  function decay(host, st, cb) {
    var key = Gen.LESSON.decay, N = Nuc.get(key);
    st.w = st.w || {};
    host.appendChild(h('div', { class: 'card-tag' }, [h('b', { text: 'From the alpha and beta decay activity: ' }), N.name + ' gives off a beta particle. Write the daughter from memory.']));
    var b = Builder.create(host, { parent: key, mode: N.mode, unknown: 'd' }, st.w, { graded: false, onSave: cb.save, onDone: function () { cb.complete(); } });
    return { destroy: b.destroy, done: !!st.w.r };
  }

  /* ------------------------------------------------------------- watch */
  function watch(host, st, cb) {
    var L = Gen.LESSON.watch, N = Nuc.get(L.key), hl = HL.hl(L.key), d = Nuc.daughter(N);
    st.k = st.k || 0;
    var fb = fbEl();
    var dotBox = h('div', { class: 'dot-box' });
    var chainBox = h('div', { class: 'chain-box' });
    var graphBox = h('div', { class: 'calc-graph' });
    var lbl = hl.s + ' ' + HL.unitWord(hl.unit, 2);
    var pass = h('button', { type: 'button', class: 'primary pass-btn', text: 'One half-life passes →', disabled: st.pick == null || st.k >= L.n, onclick: function () {
      st.k++; cb.save(); paint();
      if (st.k === 2) {
        var t = TILES[st.pick];
        show(fb, (t[1] ? 'Right, as you predicted: ' : 'You predicted ' + t[0].toLowerCase() + '. Look: ') + '16.0 g is left, a quarter. The second half-life halved what was LEFT.', t[1] ? 'good' : 'tip');
      }
      if (st.k >= L.n) {
        pass.disabled = true;
        show(fb, 'Each half-life halves what is left: ' + masses().join(' → ') + '. Every half-life is ' + lbl + '. Which atoms decay is random; how many is not.', 'good');
        cb.complete();
      }
    } });
    function masses() { var out = []; for (var i = 0; i <= st.k; i++) out.push(HL.mass(L.m0 / Math.pow(2, i)) + ' g'); return out; }
    function paint() {
      dotBox.innerHTML = ''; dotBox.appendChild(dots(L.m0, st.k, L.key));
      chainBox.innerHTML = ''; chainBox.appendChild(chainPic(masses(), lbl));
      graphBox.innerHTML = '';
      var ax = Graph.forDecay(L.m0, hl, false);
      var pts = []; for (var i = 0; i <= st.k; i++) pts.push([i * hl.v, L.m0 / Math.pow(2, i)]);
      graphBox.appendChild(Graph.draw({ x: ax.x, y: ax.y, points: pts, curve: st.k >= L.n ? { m0: L.m0, h: hl } : null, brackets: st.k,
        xlabel: 'time (days)', ylabel: 'iodine-131 left (g)', width: 360, height: 260, aria: 'Graph: ' + masses().join(', ') + ', one point per half-life' }));
    }
    var TILES = [['16.0 g, a quarter', true, 'Press the button twice and watch.'],
                 ['0 g: two halves make the whole', false, 'Press the button twice and watch what the second half-life does.'],
                 ['21.3 g, a third', false, 'Press the button twice and watch.'],
                 ['32.0 g, a half', false, 'That is after ONE half-life. Press the button twice and watch.']];
    var tiles = h('div', { class: 'tiles stack', role: 'group', 'aria-label': 'Your prediction' }, TILES.map(function (t, i) {
      return h('button', { type: 'button', class: 'tile' + (st.pick === i ? (t[1] ? ' on' : ' wrong') : ''), disabled: st.pick != null, text: t[0], onclick: function () {
        st.pick = i; cb.save();
        Array.prototype.forEach.call(tiles.children, function (b, j) { b.disabled = true; if (j === i) b.classList.add(t[1] ? 'on' : 'wrong'); });
        show(fb, t[2], t[1] ? 'good' : 'tip');
        pass.disabled = st.k >= L.n;
      } });
    }));
    host.appendChild(h('div', { class: 'watch' }, [
      panel(N.name + ': ' + L.m0 + '.0 g', 'each dot is 1.00 g, billions of billions of atoms', [h('div', { class: 'watch-row' }, [dotBox, graphBox]), chainBox, h('div', { class: 'btnrow' }, [pass])]),
      h('div', { class: 'side-col' }, [
        panel('Predict first', null, [h('p', { class: 'prompt', text: 'The half-life of ' + N.name + ' is ' + lbl + '. After two half-lives (' + HL.times(2, hl) + ' days), how much of the 64.0 g is left?' }), tiles, fb]),
        panel('New words', null, [h('dl', { class: 'vocab' }, [
          h('dt', { text: 'Half-life' }), h('dd', { text: 'the time for half of the radioactive atoms in a sample to decay.' }),
          h('dt', { text: 'The arrows' }), h('dd', { text: 'one arrow for each half-life: the mass after it is half the mass before.' }),
          h('dt', { text: 'Daughter' }), h('dd', { text: N.name + ' becomes ' + Nuc.el(d.Z).name + '-' + d.A + ' (beta decay).' })
        ])])
      ])
    ]));
    paint();
    if (st.k >= L.n) show(fb, 'Each half-life halves what is left: ' + masses().join(' → ') + '. Every half-life is ' + lbl + '.', 'good');
    return { done: st.k >= L.n };
  }

  /* ------------------------------------------------------------- graphs */
  function guided(body, p, st, done, next) {
    st.v = st.v || {};
    var ax = Graph.forDecay(+p.m0, p.h, p.pct);
    var gBox = h('div', { class: 'calc-graph' });
    var stepsBox = h('div', { class: 'guided' });
    var half = +p.m0 / 2, quarter = +p.m0 / 4;
    var STEPS = [
      { q: 'Where does the curve start? Read the mass at time 0.', want: +p.m0, unit: 'g', why: 'At time 0 the curve is at ' + p.m0 + ' g.' },
      { q: 'What is half of it?', want: half, unit: 'g', why: 'Half of ' + p.m0 + ' g is ' + HL.mass(half) + ' g. The dashed line goes across from ' + HL.mass(half) + ' g to the curve, then down.' },
      { q: 'Read the time where the dashed line meets the time axis: the half-life.', want: p.h.v, unit: HL.unitShort(p.h.unit), tol: Graph.tol(p.h), why: 'About ' + p.h.s + ' ' + HL.unitWord(p.h.unit, 2) + '.' },
      { q: 'Check it: from ' + HL.mass(half) + ' g to ' + HL.mass(quarter) + ' g, how long does it take?', want: p.h.v, unit: HL.unitShort(p.h.unit), tol: Graph.tol(p.h) * 2, why: 'The second half-life is the same length: the time axis reads about ' + HL.mass(2 * p.h.v) + ' at ' + HL.mass(quarter) + ' g, and ' + HL.mass(2 * p.h.v) + ' − ' + p.h.s + ' = ' + p.h.s + '.' }
    ];
    st.at = st.at || 0;
    function drawG() {
      var guides = [];
      if (st.at >= 2) guides.push({ level: half, t: p.h.v, mlabel: HL.mass(half) + ' g' });
      if (st.at >= 3) guides.push({ level: quarter, t: 2 * p.h.v, mlabel: HL.mass(quarter) + ' g' });
      gBox.innerHTML = '';
      gBox.appendChild(Graph.draw({ x: ax.x, y: ax.y, curve: { m0: +p.m0, h: p.h }, guides: guides, brackets: st.at >= 4 ? 2 : 0, title: Nuc.get(p.key).name,
        xlabel: 'time (' + HL.unitWord(p.h.unit, 2) + ')', ylabel: 'mass left (g)', aria: 'Decay graph of ' + Nuc.get(p.key).name }));
    }
    function paint() {
      stepsBox.innerHTML = '';
      STEPS.forEach(function (S, i) {
        if (i > st.at) return;
        var fb = fbEl();
        var inp = h('input', { class: 'ans-in g-in', inputmode: 'decimal', autocomplete: 'off', 'aria-label': S.q, value: st.v[i] || '' });
        var btn = h('button', { type: 'button', class: 'primary g-check', text: 'Check', onclick: function () { chk(); } });
        inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); chk(); } });
        inp.addEventListener('input', function () { st.v[i] = inp.value.trim(); });
        function chk() {
          var a = HL.num(inp.value);
          if (a == null) { show(fb, 'Type a number.', 'tip'); return; }
          var ok = S.tol ? Math.abs(a - S.want) <= S.tol + 1e-9 : HL.near(a, S.want);
          if (ok) { st.at = Math.max(st.at, i + 1); done.save(); drawG(); paint(); if (st.at >= STEPS.length) done.ok(); }
          else show(fb, (i === 2 && HL.near(a, ax.x.max / 2, 0.1) ? 'Use the dashed line, not the middle of the axis. ' : i === 1 && HL.near(a, ax.y.max / 2, 0.02) && ax.y.max !== +p.m0 ? 'Half of the START, ' + p.m0 + ' g, not half of the top of the axis. ' : '') + 'Try again.', 'bad');
        }
        var done_ = i < st.at;
        /* a finished step shrinks to one line, so the graph and the next step stay in view */
        if (done_) { inp.value = st.v[i] || HL.mass(S.want); inp.readOnly = true; btn.hidden = true; if (i === st.at - 1) show(fb, S.why, 'good'); }
        stepsBox.appendChild(h('div', { class: 'gstep' + (done_ ? ' done' : '') }, [
          h('p', { class: 'gq' }, [h('b', { text: (i + 1) + '. ' }), S.q]),
          h('div', { class: 'btnrow' }, [inp, h('span', { class: 'ans-unit', text: S.unit }), btn]), fb]));
      });
      if (st.at >= STEPS.length) stepsBox.appendChild(h('div', { class: 'btnrow' }, [next]));
    }
    body.appendChild(h('div', { class: 'calc-grid' }, [panel('Reading a half-life', 'start, half of it, across, down', [stepsBox]), gBox]));
    drawG(); paint();
  }
  function graphs(host, st, cb) {
    var list = Gen.LESSON.graphs;
    st.w = st.w || list.map(function () { return {}; });
    return cards(host, list.length, st, function (body, k, done, next) {
      if (list[k].guided) {
        guided(body, list[k], st.w[k], { save: cb.save, ok: function () { done(); } }, next);
        if (st.w[k].at >= 4 && !st.ok[k]) done();
        return null;
      }
      var c = Calc.create(body, list[k], st.w[k], { graded: false, onSave: cb.save, onDone: function () { done(); } });
      body.querySelector('.calc-main').appendChild(h('div', { class: 'btnrow' }, [next]));
      return c;
    }, cb);
  }

  /* --------------------------------------------------------------- draw */
  /* card 1: sodium-24 from words to points; card 2: actinium-228 on the same graph, sodium-24's curve still drawn,
     then which falls faster (the exam's second curve on one graph) */
  function draw(host, st, cb) {
    var L = Gen.LESSON, list = [L.draw, L.draw2];
    st.c = st.c || [{}, {}];
    return cards(host, 2, st, function (body, k, done, next) { drawCard(body, list[k], k ? list[0] : null, st.c[k], cb, done, next); return null; }, cb);
  }
  function drawCard(body, p, ghost, st, cb, done, next) {
    var ax = Graph.forDecay(+(ghost || p).m0, (ghost || p).h, false);
    st.v = st.v || [];
    var rows = [], fb = fbEl(), gBox = h('div', { class: 'calc-graph' }), ask = h('div', { class: 'compare' });
    var tbl = h('table', { class: 'draw-table' }, [h('tr', null, [h('th', { text: 'Half-lives' }), h('th', { text: 'Time (' + HL.unitShort(p.h.unit) + ')' }), h('th', { text: 'Mass left (g)' })])]);
    for (var i = 0; i <= p.n; i++) (function (i) {
      st.v[i] = st.v[i] || (i === 0 ? { t: '0', m: p.m0 } : { t: '', m: '' });
      var ti = h('input', { class: 'ans-in d-t', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'time after ' + i + ' half-lives', value: st.v[i].t });
      var mi = h('input', { class: 'ans-in d-m', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'mass after ' + i + ' half-lives', value: st.v[i].m });
      if (i === 0 || st.done) { ti.readOnly = mi.readOnly = true; ti.classList.add('given'); mi.classList.add('given'); }
      [ti, mi].forEach(function (x) { x.addEventListener('input', function () { st.v[i] = { t: ti.value.trim(), m: mi.value.trim() }; cb.save(); drawG(); }); });
      rows.push({ t: ti, m: mi });
      tbl.appendChild(h('tr', null, [h('td', { text: String(i) }), h('td', null, [ti]), h('td', null, [mi])]));
    })(i);
    function drawG() {
      gBox.innerHTML = '';
      var pts = st.v.map(function (r, i) {
        var t = HL.num(r.t), m = HL.num(r.m), ok = t != null && m != null && Math.abs(t - i * p.h.v) < 1e-6 + 0.01 * p.h.v && HL.near(m, +p.m0 / Math.pow(2, i));
        return [t, m, st.checked ? (ok ? 'ok' : 'no') : ''];
      });
      gBox.appendChild(Graph.draw({ x: ax.x, y: ax.y, points: pts, curve: st.done ? { m0: +p.m0, h: p.h } : null,
        ghost: ghost ? { m0: +ghost.m0, h: ghost.h, label: Nuc.get(ghost.key).name } : null, title: Nuc.get(p.key).name + (ghost ? ' and ' + Nuc.get(ghost.key).name : ''),
        xlabel: 'time (hours)', ylabel: 'mass left (g)', aria: 'Your points: ' + st.v.map(function (r) { return r.t + ' h, ' + r.m + ' g'; }).join('; ') + (ghost ? '; the grey curve is ' + Nuc.get(ghost.key).name : '') }));
    }
    function compare() {
      if (!ghost) { done(); return; }
      ask.innerHTML = '';
      var mine = Nuc.get(p.key).name, other = Nuc.get(ghost.key).name, fb2 = fbEl();
      st.pick = st.pick || [];
      var TILES = [[cap(mine) + ': its half-life is shorter, so it halves sooner', true],
                   [cap(other) + ': it has the longer half-life', false, 'A longer half-life means it takes LONGER to halve: its curve falls more slowly.'],
                   ['Neither: both halve, so the curves fall the same way', false, 'Both halve, but not in the same time: compare where each curve reaches 40 g.']];
      var tiles = h('div', { class: 'tiles stack', role: 'group', 'aria-label': 'Which falls faster?' }, TILES.map(function (t, i) {
        return h('button', { type: 'button', class: 'tile' + (st.pick.indexOf(i) >= 0 ? (t[1] ? ' on' : ' wrong') : ''), disabled: st.pick.indexOf(i) >= 0 || st.cmp, text: t[0], onclick: function (ev) {
          st.pick.push(i); cb.save();
          if (t[1]) { st.cmp = 1; ev.currentTarget.classList.add('on'); Array.prototype.forEach.call(tiles.children, function (x) { x.disabled = true; }); show(fb2, 'Right: ' + mine + ' (' + Gen.hlText(p) + ') reaches half in less time than ' + other + ' (' + Gen.hlText(ghost) + '), so its curve drops faster.', 'good'); done(); }
          else { ev.currentTarget.classList.add('wrong'); ev.currentTarget.disabled = true; show(fb2, t[2] + ' Pick again.', 'bad'); }
        } });
      }));
      ask.appendChild(h('p', { class: 'prompt', text: 'Which curve falls faster?' }));
      ask.appendChild(tiles); ask.appendChild(fb2);
      if (st.cmp) { show(fb2, 'Right: ' + mine + ' has the shorter half-life, so its curve drops faster.', 'good'); done(); }
    }
    var check = h('button', { type: 'button', class: 'primary draw-check', text: 'Check my points', hidden: !!st.done, onclick: function () {
      st.checked = 1;
      var bad = -1;
      for (var i = 1; i <= p.n; i++) {
        var t = HL.num(st.v[i].t), m = HL.num(st.v[i].m);
        if (t == null || m == null || Math.abs(t - i * p.h.v) > 0.01 * p.h.v || !HL.near(m, +p.m0 / Math.pow(2, i))) { bad = i; break; }
      }
      drawG();
      if (bad < 0) {
        st.done = 1; cb.save();
        rows.forEach(function (r) { r.t.readOnly = r.m.readOnly = true; });
        check.hidden = true;
        drawG();
        show(fb, 'Right: a point every ' + Gen.hlText(p) + ', the mass halving each time. The curve goes through them all and never reaches zero.', 'good');
        compare();
      } else {
        var t = HL.num(st.v[bad].t), m = HL.num(st.v[bad].m);
        var msg = t == null || Math.abs(t - bad * p.h.v) > 0.01 * p.h.v ? 'Row ' + bad + ': the time. Each half-life adds ' + Gen.hlText(p) + ': after ' + bad + ' half-lives it is ' + bad + ' × ' + p.h.s + '.'
          : 'Row ' + bad + ': the mass. Each row is half of the row before.';
        show(fb, msg, 'bad');
        cb.save();
      }
    } });
    var name = cap(Nuc.get(p.key).name);
    body.appendChild(h('div', { class: 'calc-grid' }, [
      panel(ghost ? 'A second isotope on the same graph' : 'Draw the curve', 'words to picture', [h('p', { class: 'prompt', text: name + ' has a half-life of ' + Gen.hlText(p) + '. A sample starts with ' + p.m0 + ' g. Fill in the time and the mass after each half-life; each row is plotted as you type.' + (ghost ? ' The grey curve is ' + Nuc.get(ghost.key).name + ' from the last card.' : '') }),
        tbl, h('div', { class: 'btnrow' }, [check]), fb, ask, h('div', { class: 'btnrow' }, [next])]),
      gBox]));
    drawG();
    if (st.done) { show(fb, 'Right: a point every ' + Gen.hlText(p) + ', the mass halving each time.', 'good'); compare(); }
  }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

  /* ------------------------------------------------- a run of problems */
  function calcs(list) {
    return function (host, st, cb) {
      st.w = st.w || list.map(function () { return {}; });
      return cards(host, list.length, st, function (body, k, done, next) {
        var p = list[k];
        body.appendChild(h('div', { class: 'card-tag' }, [h('b', { text: 'Problem ' + (k + 1) + ' of ' + list.length + ': ' }), p.worked ? 'the arrows are worked for you' : p.pre ? 'the first arrow is given' : k >= 2 ? 'your turn (after two right boxes the rest fill in)' : 'your turn']));
        var c = Calc.create(body, p, st.w[k], { graded: false, auto: k >= 2, onSave: cb.save, onDone: function () { done(); } });
        var m = body.querySelector('.calc-main');
        if (m) m.appendChild(h('div', { class: 'btnrow' }, [next]));
        return c;
      }, cb);
    };
  }

  /* ------------------------------------------------------- find the mistake */
  function mistakeCards() {
    var a = Gen.LESSON.mistake[0], b = Gen.LESSON.mistake[1];
    var aw = HL.mass(+a.m0 / Math.pow(2, a.n)), bTime = HL.times(b.n, b.h), wrongTime = HL.times(b.n + 1, b.h);
    return [
      { p: a, ask: Gen.prompt(a), lines: [
          a.time + ' ' + HL.unitWord(a.h.unit, 2) + ' ÷ ' + a.h.s + ' ' + HL.unitWord(a.h.unit, 2) + ' = ' + a.n + ' half-lives',
          a.m0 + ' g ÷ ' + a.n + ' = ' + HL.mass(+a.m0 / a.n) + ' g left'], wrong: 1,
        reasons: [['It divided by ' + a.n + '. Halve ' + a.n + ' times instead: ' + Gen.chainText(a) + ', so ' + aw + ' g is left.', true],
                  ['The number of half-lives is wrong: it should be ' + a.time + ' × ' + a.h.s + '.', false],
                  ['It should be ' + a.m0 + ' − ' + a.n + ' = ' + (+a.m0 - a.n) + ' g.', false]] },
      { p: b, ask: Gen.prompt(b), lines: [
          Gen.chainText(b),
          (b.n + 1) + ' masses, so ' + (b.n + 1) + ' half-lives',
          (b.n + 1) + ' × ' + b.h.s + ' ' + HL.unitShort(b.h.unit) + ' = ' + wrongTime + ' ' + HL.unitShort(b.h.unit)], wrong: 1,
        reasons: [['Count the arrows, not the masses: ' + b.n + ' arrows, so ' + b.n + ' half-lives and ' + bTime + ' ' + HL.unitWord(b.h.unit, 2) + '.', true],
                  ['It should halve ' + (b.n + 1) + ' times.', false],
                  ['It should divide ' + b.h.s + ' by ' + (b.n + 1) + '.', false]] }
    ];
  }
  function mistake(host, st, cb) {
    var list = mistakeCards();
    st.s = st.s || [];
    return cards(host, list.length, st, function (body, k, done, next) {
      var c = list[k], s = st.s[k] || (st.s[k] = { line: [], why: [] });
      var fb = fbEl();
      var reasons = h('div', { class: 'tiles stack', role: 'group', 'aria-label': 'Why is it wrong?', hidden: s.line.indexOf(c.wrong) < 0 });
      var lines = h('ol', { class: 'mistake-lines' }, c.lines.map(function (t, i) {
        var b = h('button', { type: 'button', class: 'choice line-choice' + (s.line.indexOf(i) >= 0 ? (i === c.wrong ? ' right' : ' wrong') : ''), disabled: s.line.indexOf(c.wrong) >= 0 || s.line.indexOf(i) >= 0, text: t, onclick: function () {
          s.line.push(i); cb.save();
          if (i === c.wrong) {
            b.classList.add('right');
            Array.prototype.forEach.call(lines.querySelectorAll('button'), function (x) { x.disabled = true; });
            show(fb, 'Yes, that line is the mistake. Why?', 'good');
            reasons.hidden = false;
          } else {
            b.classList.add('wrong'); b.disabled = true;
            show(fb, i < c.wrong ? 'That line is right. Look further on.' : 'That line only follows from an earlier mistake. Find the first wrong line.', 'bad');
          }
        } });
        return h('li', null, [b]);
      }));
      c.reasons.forEach(function (r, i) {
        reasons.appendChild(h('button', { type: 'button', class: 'tile' + (s.why.indexOf(i) >= 0 ? (r[1] ? ' on' : ' wrong') : ''), disabled: s.why.indexOf(i) >= 0 || st.ok[k], text: r[0], onclick: function (ev) {
          s.why.push(i); cb.save();
          if (r[1]) {
            ev.currentTarget.classList.add('on');
            Array.prototype.forEach.call(reasons.children, function (x) { x.disabled = true; });
            show(fb, 'Right. ' + Gen.explain(c.p), 'good'); rightWay(); done();
          } else { ev.currentTarget.classList.add('wrong'); ev.currentTarget.disabled = true; show(fb, 'Not that. Look at the line again and pick another reason.', 'bad'); }
        } }));
      });
      /* the right way, drawn once the mistake has been found and explained */
      var gBox = h('div', { class: 'calc-graph' }, [h('p', { class: 'muted placeholder', text: 'The right way is drawn here once you have found the mistake.' })]);
      function rightWay() {
        gBox.innerHTML = '';
        gBox.appendChild(Graph.draw({ x: { max: c.p.n + 1, minor: 1, major: 1 }, y: Graph.axis(+c.p.m0 * 1.04, 10, [1, 2, 5]),
          points: Array.apply(null, { length: c.p.n + 1 }).map(function (x, i) { return [i, +c.p.m0 / Math.pow(2, i)]; }), curve: { m0: +c.p.m0, h: { v: 1 } },
          xlabel: 'half-lives', ylabel: 'mass left (g)', width: 330, height: 240, title: 'The right way: halve once per half-life', aria: 'The right arrows as a graph: ' + Gen.chainText(c.p) }));
      }
      body.appendChild(h('div', { class: 'calc-grid' }, [
        panel('Card ' + (k + 1) + ' of ' + list.length, 'find the first wrong line, then say why', [
          h('p', { class: 'prompt' }, Nuc.rich(c.ask)), h('p', { class: 'muted', text: 'A student wrote:' }), lines, reasons, fb, h('div', { class: 'btnrow' }, [next])]),
        gBox
      ]));
      if (st.ok[k]) { show(fb, 'Right. ' + Gen.explain(c.p), 'good'); rightWay(); }
      return null;
    }, cb);
  }

  /* ---------------------------------------------------------------- quiz */
  function fig(spec) {
    var row = h('div', { class: 'fig-row' });
    if (spec.dots != null) row.appendChild(dots(64, spec.dots, 'I-131'));
    if (spec.graph) {
      var p = spec.graph, ax = Graph.forDecay(+p.m0, p.h, p.pct);
      row.appendChild(Graph.draw({ x: ax.x, y: ax.y, pct: p.pct, curve: { m0: +p.m0, h: p.h }, brackets: spec.brackets || 0, width: 380, height: 270, title: Nuc.get(p.key).name,
        xlabel: 'time (' + HL.unitWord(p.h.unit, 2) + ')', ylabel: p.pct ? 'percent left' : 'mass left (g)', aria: 'Decay graph of ' + Nuc.get(p.key).name }));
    }
    if (spec.chain) row.appendChild(chainPic(spec.chain.map(function (x) { return x === '?' ? '?' : x + ' g'; })));
    return h('div', { class: 'q-pic' }, [row]);
  }
  function quiz(host, questions, st, cb, opts) {
    opts = opts || {};
    st.a = st.a || [];
    var box = h('div', { class: 'quiz' });
    host.appendChild(box);
    function showQ(i) {
      box.innerHTML = '';
      var q = questions[i], last = i === questions.length - 1, sel = -1;
      var fb = fbEl();
      var nextBtn = h('button', { type: 'button', class: 'primary quiz-next', hidden: true, text: last ? (opts.lastLabel || 'Done →') : 'Next question →', onclick: function () {
        if (last) cb.finish(); else showQ(i + 1);
      } });
      var submit = h('button', { type: 'button', class: 'primary submit-answer', disabled: true, text: 'Submit answer', onclick: function () {
        if (sel < 0) return;
        var a = st.a[i];
        if (a && a.r) return;
        if (!a) { a = st.a[i] = { p: sel, ok: sel === q.right ? 1 : 0, x: [] }; cb.answer(i, a.ok, q, q.choices[sel]); }
        if (sel === q.right) a.r = 1; else if (a.x.indexOf(sel) < 0) a.x.push(sel);
        sel = -1; cb.save(); mark();
      } });
      var buttons = q.choices.map(function (text, k) {
        return h('button', { type: 'button', class: 'choice', 'aria-pressed': 'false', onclick: function () {
          var a = st.a[i];
          if ((a && a.r) || (a && a.x.indexOf(k) >= 0)) return;
          sel = k;
          buttons.forEach(function (b, j) { b.classList.toggle('selected', j === k); b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
          submit.disabled = false;
        } }, Nuc.rich(text));
      });
      function mark() {
        var a = st.a[i];
        buttons.forEach(function (b, j) {
          b.classList.remove('selected'); b.setAttribute('aria-pressed', 'false');
          if (a.r && j === q.right) b.classList.add('right');
          if (a.x.indexOf(j) >= 0) { b.classList.add('wrong'); b.disabled = true; }
          if (a.r) b.disabled = true;
        });
        submit.disabled = true;
        if (a.r) {
          if (submit.parentNode) submit.parentNode.removeChild(submit);
          show(fb, (a.ok ? 'Right. ' : 'Now it is right (your first answer counted). ') + q.why, a.ok ? 'good' : 'tip');
          nextBtn.hidden = false;
        } else show(fb, (a.x.length === 1 && !a.ok ? 'Not this time (that first answer counts). ' : '') + q.wrong[a.x[a.x.length - 1]] + ' Pick again and submit.', 'bad');
      }
      box.appendChild(panel((opts.title || 'Question') + ' ' + (i + 1) + ' of ' + questions.length, 'graded: your first Submit counts', [
        h('div', { class: 'q-grid' }, [
          h('div', { class: 'q-main' }, [h('p', { class: 'prompt' }, Nuc.rich(q.stem)), h('div', { class: 'choices', role: 'group', 'aria-label': 'Choices' }, buttons),
            h('div', { class: 'btnrow' }, [submit, nextBtn]), fb]),
          q.fig ? fig(q.fig) : null
        ])
      ]));
      if (st.a[i]) mark();
    }
    var at = 0;
    while (at < questions.length - 1 && st.a[at] && st.a[at].r) at++;
    showQ(at);
    return { show: showQ };
  }

  return { decay: decay, watch: watch, graphs: graphs, draw: draw, calcs: calcs, mistake: mistake, mistakeCards: mistakeCards, quiz: quiz, fig: fig, dots: dots };
})();
