/* figs-families.js: the pictures made for the question families (the variations of missed questions). See figs.js.
 * Many of them take an argument, because the variations of one family share a picture and look at different parts of it. */
(function (F, K) {
  'use strict';
  var ln = K.ln, pa = K.pa, ci = K.ci, ov = K.ov, bx = K.bx, tx = K.tx, ar = K.ar, qa = K.qa, arc = K.arc, smooth = K.smooth, poly = K.poly, many = K.many, plot = K.plot, bars = K.bars, wave = K.wave, mol = K.mol, nucleus = K.nucleus;
  var S = 'soft', M = { a: 'm' };
  function mt(x, y, s, c, z) { return tx(x, y, s, { a: 'm', c: c, z: z }); }
  function mb(x, y, s, c, z) { return tx(x, y, s, { a: 'm', b: 1, c: c, z: z }); }
  function ball(x, y, r, t, c, z) { return ci(x, y, r, 'l' + c[1], c, 2) + (t ? mb(x, y + (z || 13) * 0.36, t, c, z || 13) : ''); }
  function box(x, y, w, h, t, c, z) { return bx(x, y, w, h, c ? 'l' + c[1] : 'fill', c || S, c ? 2 : 1.4, 6) + (t ? mb(x + w / 2, y + h / 2 + (z || 13) * 0.36, t, c, z) : ''); }
  function clip(x, y, w, h, s) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + x + ' ' + y + ' ' + w + ' ' + h + '" style="overflow:hidden">' + s + '</svg>'; }

  /* ---------- biology ---------- */

  F.inhibitnon = function () {
    var g = plot({ at: [104, 12, 262, 130], x: [0, 20], y: [0, 1.12], xl: '' }), v = function (top) { return function (x) { return top * x / (3 + x); }; }, s = g.s, L = 0.55;
    [[1, 'V-max', 'c1'], [L, 'lower V-max', 'c2']].forEach(function (q) { s += ln(104, g.Y(q[0]), 366, g.Y(q[0]), S, 1.3, '5 4') + tx(100, g.Y(q[0]) + 4, q[1], { a: 'e', c: q[2] }); });
    s += g.f(v(1), 0, 20, 'c1') + g.f(v(L), 0, 20, 'c2') + ln(g.X(3), g.Y(0.5), g.X(3), g.Y(0), 'ink', 1.5, '3 3') + g.dot(3, 0.5, 'c1') + g.dot(3, L / 2, 'c2');
    s += tx(g.X(9.4), g.Y(0.62), 'no inhibitor', { c: 'c1', b: 1 }) + tx(g.X(9.4), g.Y(0.24), 'with the inhibitor', { c: 'c2', b: 1 });
    return [420, 164, s + mt(g.X(3), 157, 'the same K_m') + tx(284, 157, 'substrate concentration', M) + tx(20, 118, 'rate', { a: 'm', r: -90 })];
  };

  F.testcross = function () {
    var s = tx(8, 20, 'AaBb × aabb', { b: 1, z: 14 }) + tx(8, 84, 'ab', { b: 1, z: 15 }) + tx(8, 100, 'the only kind', { z: 11 }) + tx(8, 113, 'from aabb', { z: 11 });
    [['AB', 'AaBb', 'both', 'dominant'], ['Ab', 'Aabb', 'only A', 'dominant'], ['aB', 'aaBb', 'only B', 'dominant'], ['ab', 'aabb', 'both', 'recessive']].forEach(function (q, k) {
      var x = 96 + k * 80, c = k ? null : 'c2';
      s += mb(x + 38, 46, q[0], c, 15) + bx(x, 56, 76, 48, c ? 'l2' : 'fill', c || S, c ? 2.4 : 1.4, 5) + mb(x + 38, 85, q[1], c, 15) + mt(x + 38, 122, q[2], c) + mt(x + 38, 137, q[3], c) + mb(x + 38, 156, '1/4', c);
    });
    return [420, 164, s];
  };

  F.threegenes = function () {
    /* a square of 64 small ones: a quarter, then a quarter of that, and again */
    var s = '', x = 14, y = 8, w = 148;
    s += bx(x, y, w, w, 'fill', S, 1.4) + many(7, function (k) { var d = (k + 1) * w / 8; return ln(x + d, y, x + d, y + w, 'grid', 1) + ln(x, y + d, x + w, y + d, 'grid', 1); });
    s += bx(x, y + w / 2, w / 2, w / 2, 'l1', 'c1', 2) + bx(x, y + w * 3 / 4, w / 4, w / 4, 'l5', 'c5', 2) + bx(x, y + w * 7 / 8, w / 8, w / 8, 'c2', 'c2', 2);
    [['aa: 1 in 4', 40, 'c1', x + w / 2 - 8, y + w / 2 + 10], ['aa and bb: 1 in 16', 84, 'c5', x + w / 4 - 6, y + w * 3 / 4 + 8], ['aa, bb and cc: 1 in 64', 136, 'c2', x + w / 8, y + w * 15 / 16]].forEach(function (q) { s += ln(q[3], q[4], 196, q[1] - 4, q[2], 1.4) + tx(202, q[1], q[0], { b: 1, c: q[2], z: 14 }); });
    s += tx(202, 56, 'a quarter of all of them') + tx(202, 100, 'a quarter of that') + tx(202, 152, 'one box of the 64');
    return [420, 164, s];
  };

  F.barrcount = function (arg) {
    var s = '', X = function (x, y, c) { return pa('M' + (x - 7) + ' ' + (y - 11) + 'q8 11 0 22M' + (x + 7) + ' ' + (y - 11) + 'q-8 11 0 22M' + (x - 3) + ' ' + y + 'h6', c, 4.5); };
    [['X', 'Turner', 'syndrome'], ['XY', 'typical', 'male'], ['XX', 'typical', 'female'], ['XXY', 'Klinefelter', 'syndrome'], ['XXX', 'triple X', '']].forEach(function (q, k) {
      var x = 42 + k * 84, n = q[0].split('X').length - 1, hit = q[0] === arg, y = 52;
      s += ci(x, y, 34, hit ? 'l5' : 'fill', hit ? 'c5' : S, hit ? 2.6 : 1.5) + X(x - (q[0].indexOf('Y') > 0 ? 9 : 0), y, 'c1');
      if (q[0].indexOf('Y') > 0) s += pa('M' + (x + 10) + ' ' + (y - 6) + 'l5 6l5 -6M' + (x + 15) + ' ' + y + 'v8', 'c3', 4);
      for (var j = 0; j < n - 1; j++) s += ov(x + (j ? -22 : 20), y + (j ? 20 : -20), 7, 5.5, 'c2', 'c2', 1, j ? 40 : 40);
      s += mb(x, 104, q[0], hit ? 'c5' : 'ink', 14) + mt(x, 119, q[1], null, 11.5) + mt(x, 132, q[2], null, 11.5) + mb(x, 151, n - 1 === 1 ? '1 Barr body' : n - 1 + ' Barr bodies', 'c2', 11.5);
    });
    return [420, 158, s];
  };

  F.allosym = function (arg) {
    var s = '', sym = arg === 'sym', dot = function (x, y, c) { return ci(x, y, 5, c); };
    [['Allopatric', 'a barrier between two places', 8, !sym], ['Sympatric', 'one place, no barrier', 216, sym]].forEach(function (q, k) {
      var x = q[2], c = q[3] ? 'c2' : 'ink';
      s += tx(x + 98, 18, q[0], { a: 'm', b: 1, c: c, z: 14 }) + bx(x, 28, 196, 104, 'l3', q[3] ? 'c2' : S, q[3] ? 2.4 : 1.4, 10) + mt(x + 98, 150, q[1], c);
      if (!k) s += pa('M' + (x + 90) + ' 29q18 26 2 52t2 50', 'c1', 13) + many(9, function (j) { return dot(x + 20 + (j % 3) * 24, 48 + Math.floor(j / 3) * 32 + (j % 2) * 7, 'c4') + dot(x + 128 + (j % 3) * 24, 48 + Math.floor(j / 3) * 32 + (j % 2) * 7, 'c5'); });
      else s += many(18, function (j) { return dot(x + 20 + (j % 6) * 31, 48 + Math.floor(j / 6) * 32 + (j % 2) * 7, (j * 5 + Math.floor(j / 6)) % 2 ? 'c4' : 'c5'); });
    });
    return [420, 158, s];
  };

  F.ripening = function () {
    var s = '', fruit = function (x, y, c, l) { return pa('M' + x + ' ' + (y - 22) + 'q4 -14 14 -16', 'ink', 2.5) + pa('M' + x + ' ' + (y - 20) + 'c-12 -10 -34 -4 -32 18c2 18 16 30 24 28c5 -1 11 -1 16 0c8 2 22 -10 24 -28c2 -22 -20 -28 -32 -18z', c, 2, l); };
    s += fruit(56, 72, '#b91c1c', '#ef6b5a') + many(9, function (k) { return ci(110 + k * 14 + (k % 2) * 4, 52 + (k * 19) % 40, 3.6, 'c1'); }) + mb(168, 34, 'ethylene', 'c1', 14) + mt(168, 118, 'C_2H_4, a gas') + fruit(278, 72, '#4d7c0f', '#a3c95a') + ar(318, 72, 350, 72, 'ink', 2) + fruit(386, 72, '#b91c1c', '#ef6b5a');
    s += mt(56, 134, 'ripe') + mt(278, 134, 'unripe') + mt(376, 134, 'ripe, and gives') + mt(376, 149, 'off gas too');
    return [420, 158, s];
  };

  F.bendlight = function () {
    var s = '', k, L = [], R = [], p = [];
    /* the stem: a curve that bends to the light on the right; the left side is longer */
    for (k = 0; k <= 10; k++) { var t = k / 10 * 1.15, r = 96; p.push([232 - r + 0 + r * (1 - Math.cos(t)) + 60, 150 - r * Math.sin(t)]); }
    p.forEach(function (q, i) { var t = i / 10 * 1.15, nx = Math.cos(t), ny = Math.sin(t); L.push([q[0] - 13 * nx, q[1] - 13 * ny]); R.push([q[0] + 13 * nx, q[1] + 13 * ny]); });
    s += pa(poly(L.concat(R.slice().reverse())) + 'Z', 'c3', 2, 'l3') + pa(poly(p), 'c3', 1.4);
    for (k = 1; k < 10; k++) if (k % 2 === 0) s += ln(L[k][0], L[k][1], p[k][0], p[k][1], 'c3', 1.3);
    for (k = 1; k < 10; k++) s += ln(R[k][0], R[k][1], p[k][0], p[k][1], 'c3', 1.3);
    for (k = 1; k < 10; k += 1) s += ci((L[k][0] + p[k][0]) / 2, (L[k][1] + p[k][1]) / 2 + 4, 3, 'c2');
    var e = p[10]; s += pa('M' + e[0] + ' ' + e[1] + 'q30 -26 44 -2q-24 14 -44 2zM' + e[0] + ' ' + e[1] + 'q6 -34 34 -34q-4 24 -34 34z', 'c3', 1.8, 'l3');
    s += ci(388, 34, 18, 'l5', 'c5', 2.4) + ar(364, 46, 318, 66, 'c5', 2.4) + ar(372, 62, 326, 84, 'c5', 2.4) + ln(150, 152, 260, 152, 'ink', 2);
    s += tx(10, 58, 'shaded side:', { b: 1, c: 'c2' }) + tx(10, 75, 'more auxin (dots),') + tx(10, 91, 'longer cells') + tx(282, 122, 'lit side:', { b: 1 }) + tx(282, 138, 'less auxin, short cells');
    return [420, 160, s];
  };

  /* codons for each, out of the 64 of the genetic code (a sample) */
  F.codoncount = function () {
    return [420, 172, bars([['methionine', 1, '1: AUG', 'c2', 1], ['tryptophan', 1, '1'], ['tyrosine', 2, '2'], ['stop', 3, '3: no amino acid', 'c5'], ['glycine', 4, '4'], ['leucine', 6, '6']], { left: 104, gap: 28, h: 17, right: 130 })];
  };

  F.nonsense = function () {
    var stop = ['UAA', 'UAG', 'UGA'], s = tx(20, 16, 'codon', { b: 1 }) + tx(150, 16, 'nearest stop codon', { b: 1 }) + tx(312, 16, 'letters to change', { b: 1 });
    ['GGA', 'UCG', 'CAA', 'AGG'].forEach(function (q, k) {
      var best = stop.map(function (t) { return [t.split('').filter(function (a, i) { return a !== q[i]; }).length, t]; }).sort()[0], y = 42 + k * 34, hit = best[0] > 1;
      s += many(3, function (i) { return bx(16 + i * 26, y - 17, 24, 25, 'fill', S, 1.3, 3) + mb(28 + i * 26, y + 1, q[i], 'ink', 15); }) + ar(104, y - 4, 146, y - 4, 'ink', 1.8);
      s += many(3, function (i) { var d = best[1][i] !== q[i]; return bx(156 + i * 26, y - 17, 24, 25, d ? 'l2' : 'fill', d ? 'c2' : S, d ? 2 : 1.3, 3) + mb(168 + i * 26, y + 1, best[1][i], d ? 'c2' : 'ink', 15); }) + mb(356, y + 2, String(best[0]), hit ? 'c2' : 'ink', 17);
    });
    return [420, 160, s];
  };

  F.germchart = function (arg) {
    var s = '', cx = 74, cy = 76;
    s += ci(cx, cy, 64, 'l1', 'c1', 2.4) + ci(cx, cy, 47, 'l2', 'c2', 2.4) + ci(cx, cy, 29, 'l5', 'c5', 2.4) + ci(cx, cy, 14, 'paper', S, 1.3) + mt(cx, cy + 4, 'gut', null, 10.5);
    [['ecto', 'Ectoderm, outside', ['skin, brain, spinal cord,', 'lens of the eye'], 'c1', 24, 56], ['meso', 'Mesoderm, in the middle', ['muscle, bone, blood,', 'lining of the coelom'], 'c2', 76, 38], ['endo', 'Endoderm, inside', ['lining of the gut and lungs,', 'liver, pancreas'], 'c5', 128, 21]].forEach(function (q) {
      var hit = q[0] === arg, a = (q[4] - cy) / 95, ax = cx + q[5] * Math.cos(a), ay = cy + q[5] * Math.sin(a);
      s += ln(ax, ay, 172, q[4] - 4, q[3], hit ? 2.2 : 1.2) + bx(174, q[4] - 19, 238, 48, hit ? 'l' + q[3][1] : 'none', hit ? q[3] : null, 2, 6) + tx(182, q[4] - 3, q[1], { b: 1, c: q[3] }) + tx(182, q[4] + 11, q[2][0], { z: 12 }) + tx(182, q[4] + 24, q[2][1], { z: 12 });
    });
    return [420, 162, s];
  };

  /* ---------- chemistry ---------- */

  F.commonshift = function (arg) {
    var ac = arg === 'acetate', s = '', y = 88;
    var L = ac ? 'CH_3COOH' : 'CaF_2', a = ac ? 'H^+' : 'Ca^{2+}', b = ac ? 'CH_3COO^-' : '2 F^-';
    s += box(8, y - 20, 104, 40, L, null, 15) + tx(56, y + 36, ac ? 'whole molecules' : 'the solid', { a: 'm' }) + ar(128, y - 6, 184, y - 6, S, 2) + ar(184, y + 6, 128, y + 6, 'c2', 4) + box(198, y - 20, 70, 40, a, null, 15) + mt(282, y + 5, '+', null, 16) + box(296, y - 20, 112, 40, b, 'c2', 15);
    s += tx(352, 14, ac ? 'from sodium acetate:' : 'from sodium fluoride:', { a: 'm' }) + mb(352, 32, ac ? 'more CH_3COO^-' : 'a lot of F^-', 'c2', 13) + ar(352, 40, 352, y - 24, 'c2', 3) + mb(158, y + 24, 'pushed', 'c2') + mb(158, y + 38, 'back', 'c2') + tx(300, y + 36, ac ? 'fewer H^+: the pH goes up' : 'less of the solid dissolves', { a: 'm' });
    return [420, 134, s];
  };

  F.hfsalts = function () {
    var s = tx(210, 18, 'HF  ⇌  H^+  +  F^-', { a: 'm', b: 1, z: 15 });
    [['sodium fluoride', 'brings F^-', 'pH up', 0], ['potassium fluoride', 'brings F^-', 'pH up', 0], ['sodium acetate', 'takes H^+ away', 'pH up', 0], ['sodium chloride', 'touches nothing here', 'pH the same', 1]].forEach(function (q, k) {
      var y = 42 + k * 30; s += bx(8, y - 15, 404, 27, q[3] ? 'l3' : 'none', q[3] ? 'c3' : 'grid', q[3] ? 2 : 1.2, 5) + tx(18, y + 3, q[0], { b: q[3], c: q[3] ? 'c3' : 'ink' }) + tx(160, y + 3, q[1]) + (q[3] ? '' : ar(318, y + 7, 318, y - 9, 'c2', 2.6)) + tx(330, y + 3, q[2], { b: 1, c: q[3] ? 'c3' : 'c2' });
    });
    return [420, 150, s];
  };

  /* the pH of 0.1-molar salts from the constant of the weak partner: Ka of the ion that gives H+, or Ka of the acid behind the ion that takes it */
  function ionpH(c, ka, base) { var k = base ? 1e-14 / ka : ka, x = (-k + Math.sqrt(k * k + 4 * k * c)) / 2; return base ? 14 + Math.log(x) / Math.LN10 : -Math.log(x) / Math.LN10; }
  F.saltph = function () {
    var X = function (p) { return 24 + (p - 1) * 36; }, s = '', y = 84;
    s += bx(X(1), y - 7, X(7) - X(1), 14, 'l2') + bx(X(7), y - 7, X(11) - X(7), 14, 'l1') + many(11, function (k) { return ln(X(k + 1), y - 7, X(k + 1), y + 7, S, 1.2) + mt(X(k + 1), y + 22, String(k + 1), null, 11.5); }) + mb(X(3.4), y + 42, 'acidic', 'c2') + mb(X(7), y + 42, 'neutral:') + mb(X(7), y + 57, 'sodium chloride') + mb(X(9.4), y + 42, 'basic', 'c1');
    [['iron(III) chloride', ionpH(0.1, 6e-3), 'c2', 30], ['ammonium chloride', ionpH(0.1, 5.6e-10), 'c2', 14], ['', 7, 'ink', 78], ['sodium fluoride', ionpH(0.1, 6.8e-4, 1), 'c1', 14], ['sodium acetate', ionpH(0.1, 1.8e-5, 1), 'c1', 46]].forEach(function (q, k) {
      var x = X(q[1]); s += ln(x, q[3] + 4, x, y - 9, q[2], 1.6) + ci(x, y, 5.5, q[2], 'paper', 1.5) + tx(k === 0 ? x - 26 : k === 1 ? x - 14 : k === 4 ? x + 5 : x, q[3], q[0], { a: k === 0 || k === 4 ? 's' : 'm', b: 1, c: q[2], z: 12 });
    });
    return [420, 148, s];
  };

  F.nh3squeeze = function () {
    var s = '', N = function (x, y) { return ci(x - 6, y, 7.5, 'c1') + ci(x + 6, y, 7.5, 'c1'); }, H = function (x, y) { return ci(x - 4, y, 4.5, 'paper', 'ink', 1.5) + ci(x + 4, y, 4.5, 'paper', 'ink', 1.5); }, A = function (x, y) { return ci(x - 8, y + 5, 4.5, 'paper', 'ink', 1.5) + ci(x + 8, y + 5, 4.5, 'paper', 'ink', 1.5) + ci(x, y + 9, 4.5, 'paper', 'ink', 1.5) + ci(x, y, 7.5, 'c1'); };
    var jar = function (x, top) { return pa('M' + x + ' 14V150H' + (x + 104) + 'V14', 'ink', 2.4) + bx(x + 2, top - 10, 100, 10, 'soft') + ln(x + 52, top - 10, x + 52, 8, 'soft', 5); };
    s += jar(20, 26) + [[40, 44], [96, 118]].map(function (p) { return N(p[0], p[1]); }).join('') + [[78, 52], [108, 76], [46, 84], [74, 96], [38, 132], [66, 126]].map(function (p) { return H(p[0], p[1]); }).join('');
    s += ar(140, 90, 176, 90, 'ink', 2.4) + jar(192, 88) + N(214, 104) + [[246, 102], [278, 108], [212, 134]].map(function (p) { return H(p[0], p[1]); }).join('') + A(250, 126) + A(280, 132);
    s += N(326, 34) + tx(344, 38, 'N_2') + H(326, 58) + tx(344, 62, 'H_2') + A(326, 80) + tx(344, 88, 'NH_3') + tx(306, 118, 'before: 8 molecules', { z: 11.5 }) + tx(306, 135, 'after: 6 molecules', { z: 11.5, b: 1 });
    return [420, 158, s];
  };

  F.n2o4tubes = function () {
    var s = '', two = function (x, y) { return ci(x - 5, y, 5.5, 'paper', 'ink', 1.6) + ci(x + 5, y, 5.5, 'paper', 'ink', 1.6); }, one = function (x, y) { return ci(x, y, 5.5, '#9a5b22', '#5e3510', 1.4); };
    var tube = function (x, op) { return pa('M' + x + ' 12V120a28 28 0 0 0 56 0V12z', 'ink', 2.2, '#c98a4b').replace('<path', '<path fill-opacity="' + op + '"') + pa('M' + (x - 5) + ' 12h66', 'ink', 2.6); };
    s += tube(44, 0.16) + [[62, 34], [82, 52], [60, 72], [84, 92], [62, 112], [80, 130]].map(function (p) { return two(p[0], p[1]); }).join('') + [[84, 30], [60, 92]].map(function (p) { return one(p[0], p[1]); }).join('') + mb(72, 166, 'cold: pale');
    s += ar(120, 76, 160, 76, 'c2', 3) + mt(140, 64, 'heat', 'c2') + tube(178, 0.72) + [[196, 40], [216, 104]].map(function (p) { return two(p[0], p[1]); }).join('') + [[214, 28], [212, 56], [194, 66], [218, 78], [198, 90], [192, 112], [208, 124], [204, 138], [222, 122], [224, 44]].map(function (p) { return one(p[0], p[1]); }).join('') + mb(206, 166, 'hot: dark');
    s += two(270, 56) + tx(286, 60, 'N_2O_4, colourless') + one(270, 84) + tx(286, 88, 'NO_2, brown') + tx(262, 118, 'heat  +  N_2O_4  ⇌  2 NO_2', { b: 1, z: 13 });
    return [420, 174, s];
  };

  F.heatside = function () {
    var s = '';
    [['Exothermic: heat is a product', 'reactants', 'products', 1], ['Endothermic: heat is a reactant', 'reactants', 'products', 0]].forEach(function (q, k) {
      var y = 48 + k * 82, x = q[3] ? 60 : 110;
      s += tx(10, y - 32, q[0], { b: 1 }) + (q[3] ? '' : box(10, y - 15, 62, 30, 'heat', 'c2') + mt(86, y + 5, '+', null, 15)) + box(q[3] ? 10 : 100, y - 15, 92, 30, q[1]) + mt(q[3] ? 122 : 212, y + 6, '⇌', null, 20) + box(q[3] ? 142 : 232, y - 15, 92, 30, q[2]) + (q[3] ? mt(248, y + 5, '+', null, 15) + box(260, y - 15, 62, 30, 'heat', 'c2') : '');
      s += (q[3] ? ar(168, y + 27, 72, y + 27, 'c2', 3.4) : ar(172, y + 27, 268, y + 27, 'c2', 3.4)) + tx(q[3] ? 180 : 280, y + 31, q[3] ? 'heated: back, and K falls' : 'heated: ahead', { c: 'c2', b: 1 });
    });
    return [420, 166, s];
  };

  F.ratecurves = function () {
    var g = plot({ at: [52, 10, 190, 126], x: [0, 2.2], y: [0, 4.6], xt: [1, 2], yt: [1, 2, 4], xl: 'concentration', yl: 'rate' }), s = g.s;
    [[0, 'S', 'zero order: the same'], [1, 'c2', 'first order: 2 times'], [2, 'c1', 'second order: 4 times']].forEach(function (q) {
      var c = q[0] ? q[1] : 'soft'; s += g.f(function (x) { return Math.pow(x, q[0]); }, q[0] ? 0 : 0.01, q[0] === 2 ? 2.12 : 2.15, c, q[0] === 1 ? 3.2 : 2.2) + g.dot(2, Math.pow(2, q[0]), c, q[0] === 1 ? 5.5 : 4) + tx(252, g.Y(Math.pow(2, q[0])) + 4, q[2], { c: c === 'soft' ? 'ink' : c, b: q[0] === 1, z: 12 });
    });
    return [420, 172, s + g.dot(1, 1, 'ink', 4)];
  };

  F.zeroline = function () {
    var g = plot({ at: [58, 10, 236, 118], x: [0, 21], y: [0, 1.08], xt: [5, 10, 15, 20], yt: [[0.25, '0.25'], [0.5, '0.50'], [1, '1.00']], xl: 'time in seconds', yl: 'molar', yw: 40 }), s = g.s + g.p([[0, 1], [20, 0]], 'c1', 3);
    [[10, 0.5, 'half is gone', 'ink'], [15, 0.25, '0.25 molar at 15 s', 'c2']].forEach(function (q) { s += ln(g.X(q[0]), g.Y(q[1]), g.X(q[0]), g.Y(0), q[3], 1.4, '4 3') + g.dot(q[0], q[1], q[3], 5.5) + tx(g.X(q[0]) + 9, g.Y(q[1]) - 6, q[2], { b: 1, c: q[3] }); });
    return [420, 164, s + tx(306, 30, '0.05 molar', { z: 12 }) + tx(306, 45, 'in every second', { z: 12 })];
  };

  F.vslopes = function () {
    var g = plot({ at: [40, 10, 236, 118], x: [-300, 120], y: [0, 70], xt: [-273, 0, 100], xl: 'temperature in °C', yl: 'volume' }), s = g.s, R = 0.08206;
    [[1, 'c1', '1 mole'], [2, 'c2', '2 moles: twice as steep']].forEach(function (q) { var v = function (t) { return q[0] * R * (t + 273); }; s += g.p([[-273, 0], [-150, v(-150)]], q[1], 2, '4 4') + g.p([[-150, v(-150)], [115, v(115)]], q[1], 3) + tx(g.X(115) + 6, g.Y(v(115)) + 4, q[2], { b: 1, c: q[1], z: 12 }); });
    return [420, 164, s];
  };

  F.freezedrop = function () {
    var s = ln(16, 34, 404, 34, 'ink', 1.6) + tx(16, 24, 'pure water freezes at 0 °C') + '', Kf = 1.86;
    [['glucose', 1, 'c3'], ['sodium chloride', 2, 'c5'], ['calcium chloride', 3, 'c1']].forEach(function (q, k) {
      var x = 30 + k * 130, d = Kf * 0.1 * q[1], h = d * 170; s += bx(x, 34, 40, h, q[2]) + mb(x + 20, 34 + h + 16, '−' + d.toFixed(2) + ' °C', q[2]) + many(q[1], function (j) { return ci(x + 58 + (j % 2) * 18, 52 + Math.floor(j / 2) * 18 + (j % 2) * 4, 7, 'l' + q[2][1], q[2], 2); }) + tx(x - 4, 164, q[0], { b: 1 }) + tx(x - 4, 180, q[1] === 1 ? '1 particle' : q[1] + ' ions');
    });
    return [420, 188, s];
  };

  F.vshape = function (arg) {
    var s = '', x = 130, y = 84, wedge = function (x1, y1, x2, y2) { var L = Math.hypot(x2 - x1, y2 - y1), u = -(y2 - y1) / L * 6, v = (x2 - x1) / L * 6; return pa('M' + x1 + ' ' + y1 + 'L' + K.r(x2 + u) + ' ' + K.r(y2 + v) + 'L' + K.r(x2 - u) + ' ' + K.r(y2 - v) + 'Z', 'none', 0, 'ink'); };
    var dash = function (x1, y1, x2, y2) { var L = Math.hypot(x2 - x1, y2 - y1), u = -(y2 - y1) / L, v = (x2 - x1) / L; return many(6, function (k) { var t = 0.3 + k * 0.13, w = 1.5 + 5 * t; return ln(x1 + (x2 - x1) * t - u * w, y1 + (y2 - y1) * t - v * w, x1 + (x2 - x1) * t + u * w, y1 + (y2 - y1) * t + v * w, 'ink', 2); }); };
    var lobe = function (a, b, turn) { return ov(a, b, 24, 13, 'l5', 'c5', 2, turn); };
    if (arg === 'nitrate') {
      [90, 210, 330].forEach(function (d) { var t = d * Math.PI / 180, X = x + 62 * Math.cos(t), Y = y + 14 - 62 * Math.sin(t); s += ln(x, y + 14, X, Y, 'ink', 3) + ball(X, Y, 16, 'O', 'c2', 15); });
      s += arc(x, y + 14, 27, 40, 80, 'c4', 2) + arc(x, y + 14, 27, -20, 40, 'c4', 2) + tx(x + 28, y - 6, '120°', { c: 'c4', b: 1 }) + ball(x, y + 14, 17, 'N', 'c1', 15);
      s += tx(240, 62, 'trigonal planar', { b: 1, z: 15 }) + tx(240, 84, '3 groups, no lone pair') + tx(240, 102, 'flat, all angles equal');
      return [420, 158, s];
    }
    var cl = arg === 'clf3', t = cl ? 'F' : 'Cl', c = cl ? 'c3' : 'c3', A = function (a, b) { return ball(a, b, 15, t, c, cl ? 14 : 12.5); };
    s += ln(x, 20, x, 148, 'ink', 3) + ln(x, y, x - 62, y, 'ink', 3);
    if (cl) s += lobe(x + 36, y - 18, -26) + ci(x + 40, y - 24, 2.8, 'c5') + ci(x + 44, y - 16, 2.8, 'c5') + lobe(x + 36, y + 20, 28) + ci(x + 44, y + 19, 2.8, 'c5') + ci(x + 40, y + 27, 2.8, 'c5') + tx(x + 66, y - 26, 'lone pair', { c: 'c5', b: 1 }) + tx(x + 66, y + 36, 'lone pair', { c: 'c5', b: 1 });
    else s += dash(x, y, x + 54, y - 26) + wedge(x, y, x + 50, y + 30) + A(x + 58, y - 29) + A(x + 56, y + 34);
    s += A(x, 18) + A(x, 150) + A(x - 66, y) + ball(x, y, 17, cl ? 'Cl' : 'P', 'c2', 14);
    s += cl ? tx(272, 74, 'T-shaped', { b: 1, z: 15 }) + tx(272, 94, 'only the atoms count') + tx(272, 110, 'for the name') : tx(236, 62, 'trigonal bipyramidal', { b: 1, z: 15 }) + tx(236, 84, '3 around the middle,') + tx(236, 100, '120° apart') + tx(236, 120, '1 above and 1 below, at 90°');
    return [420, 170, s];
  };

  F.groupcount = function (arg) {
    var s = '', ring = function (x, y, r) { return ci(x, y, r || 17, 'none', 'c2', 2.6); };
    if (arg === 'pe') {
      s += mol({ a: [0, 50], b: [54, 50, 'C'], c: [108, 50, 'C', 'c2'], d: [162, 50, 'C'], e: [216, 50], h1: [54, 12, 'H'], h2: [54, 88, 'H'], h3: [108, 12, 'H'], h4: [108, 88, 'H'], h5: [162, 12, 'H'], h6: [162, 88, 'H'] }, 'a-b b-c c-d d-e b-h1 b-h2 c-h3 c-h4 d-h5 d-h6', { x: 16, y: 18, z: 16 }) + ring(124, 68, 14);
      s += tx(258, 52, '4 groups around', { z: 14 }) + tx(258, 70, 'each carbon', { z: 14 }) + tx(258, 100, 'sp^3', { b: 1, c: 'c2', z: 22 });
      return [420, 132, s];
    }
    if (arg === 'co2') {
      s += mol({ a: [0, 0, 'O'], b: [64, 0, 'C', 'c2'], c: [128, 0, 'O'] }, 'a=b b=c', { x: 50, y: 56, z: 18 }) + ring(114, 56) + mb(50, 92, '1 group') + mb(178, 92, '1 group') + tx(258, 48, '2 groups around', { z: 14 }) + tx(258, 66, 'the carbon', { z: 14 }) + tx(258, 98, 'sp', { b: 1, c: 'c2', z: 22 });
      return [420, 112, s];
    }
    s += mol({ h1: [0, 0, 'H'], h2: [0, 72, 'H'], a: [40, 36, 'C', 'c2'], b: [104, 36, 'C', 'c2'], h3: [104, 82, 'H'], c: [164, 6, 'C'], h4: [164, -36, 'H'], h5: [206, 6, 'H'], h6: [196, 44, 'H'] }, 'h1-a h2-a a=b b-h3 b-c c-h4 c-h5 c-h6', { x: 24, y: 48, z: 16 }) + ring(64, 84, 14) + ring(128, 84, 14);
    s += tx(258, 40, '4 groups: sp^3', { z: 14 }) + ln(252, 38, 204, 48, S, 1.3) + tx(258, 94, '3 groups each: sp^2', { b: 1, c: 'c2', z: 14 }) + tx(258, 112, 'two of these', { c: 'c2' });
    return [420, 150, s];
  };

  F.trendmap = function (arg) {
    if (arg === 'ie') {
      var E = [['Na', 496], ['Mg', 738], ['Al', 578], ['Si', 786], ['P', 1012], ['S', 1000], ['Cl', 1251], ['Ar', 1521]], g = plot({ at: [52, 12, 350, 112], x: [0.5, 8.5], y: [300, 1650], xt: E.map(function (q, k) { return [k + 1, q[0]]; }), yt: [500, 1000, 1500], xl: '' }), s1 = g.s + g.p(E.map(function (q, k) { return [k + 1, q[1]]; }), S, 1.8);
      E.forEach(function (q, k) { var hit = /^(Mg|P|Cl)$/.test(q[0]); s1 += g.dot(k + 1, q[1], hit ? 'c2' : 'soft', hit ? 6 : 3.5) + (hit ? mb(g.X(k + 1), g.Y(q[1]) - 11, q[0] + ' ' + q[1], 'c2') : ''); });
      return [420, 158, s1 + ar(150, 154, 300, 154, S, 1.8) + tx(142, 158, 'the pull gets stronger', { a: 'e', z: 11.5 })];
    }
    var s = '', k = 0.21, at = function (x, y, n, r, c) { return ci(x, y, r * k, 'l' + c[1], c, 2) + mb(x, y + 5, n, c, 15) + mt(x, y + r * k + 15, r + ' pm'); };
    s += tx(8, 48, 'period 3', { b: 1 }) + tx(8, 146, 'period 4', { b: 1 }) + at(110, 42, 'Mg', 160, 'c1') + at(380, 42, 'Cl', 99, 'c3') + ar(152, 48, 350, 48, S, 2) + mt(250, 38, 'five more protons, the same shell') + at(110, 140, 'Ca', 197, 'c2') + tx(166, 138, 'one more shell') + tx(166, 154, 'makes the largest atom');
    return [420, 202, s];
  };

  F.isoions = function () {
    var s = '', x = 52; [['O^{2-}', 140, 8], ['F^-', 133, 9], ['Na^+', 102, 11], ['Mg^{2+}', 72, 12]].forEach(function (q, k) {
      var r = q[1] * 0.31, X = 58 + k * 102, c = k === 3 ? 'c2' : 'c1'; s += ci(X, 56, r, 'l' + c[1], c, 2.2) + ci(X, 56, 11, 'paper', 'ink', 1.6) + mb(X, 60, q[2] + '+', 'ink', 11.5) + mb(X, 120, q[0], c, 16) + mt(X, 140, q[2] + ' protons', null, 11.5) + mt(X, 155, '10 electrons', null, 11.5);
    });
    return [420, 162, s];
  };

  F.gtlines = function (arg) {
    var fr = arg === 'freeze', up = fr || arg === 'nn', g = plot({ at: [48, 10, 220, 116], x: fr ? [243, 303] : [0, 600], y: [-1, 1], grid: false, xt: fr ? [[253, '253'], [273, '273'], [293, '293']] : [], xl: fr ? 'temperature in kelvins' : 'temperature' }), s = '', f = fr ? function (T) { return (T - 273) / 32; } : up ? function (T) { return -0.8 + T * 1.6 / 600; } : function (T) { return 0.8 - T * 1.6 / 600; }, z = fr ? 273 : 300;
    var a = fr ? 243 : 0, b = fr ? 303 : 600;
    s += bx(g.X(a), g.Y(0), g.X(b) - g.X(a), g.Y(-1) - g.Y(0), 'l3') + g.s + ln(g.X(a), g.Y(0), g.X(b), g.Y(0), 'ink', 1.4) + tx(g.X(a) - 5, g.Y(0) + 4, '0', { a: 'e' }) + tx(g.X(a) - 8, 20, 'ΔG', { a: 'e', b: 1 }) + g.p([[a, f(a)], [b, f(b)]], 'c2', 3) + g.dot(z, 0, 'ink', 5);
    s += tx(g.X(up ? b : a) + (up ? -6 : 6), g.Y(-0.78), 'favorable', { a: up ? 'e' : 's', b: 1, c: 'c3' }) + tx(g.X(up ? a : b) + (up ? 6 : -6), g.Y(0.72), 'not favorable', { a: up ? 's' : 'e' });
    s += tx(284, 40, fr ? 'freezing water' : up ? 'ΔH and ΔS: both −' : 'ΔH and ΔS: both +', { b: 1, c: 'c2' }) + tx(284, 58, fr ? 'ΔG = 0 at 273 K,' : up ? 'favorable only' : 'favorable only', {}) + tx(284, 74, fr ? 'so ΔH = TΔS' : up ? 'when it is cold' : 'when it is hot') + tx(284, 100, 'slope = −ΔS', { c: S });
    return [420, fr ? 166 : 152, s];
  };

  /* ---------- physics ---------- */

  F.gravpair = function (arg) {
    var s = '', A = 'ink';
    if (arg === 'stars') {
      s += ball(30, 36, 13, '', 'c5') + ball(130, 36, 13, '', 'c1') + ln(43, 36, 117, 36, S, 1.4, '4 4') + mt(80, 28, 'r') + mt(30, 66, 'm') + mt(130, 66, 'm') + tx(262, 40, 'force F', { b: 1, z: 14 });
      s += ball(30, 112, 17, '', 'c5') + ball(230, 112, 13, '', 'c1') + ln(47, 112, 217, 112, S, 1.4, '4 4') + mt(130, 104, '2r') + mb(30, 146, '2m', 'c5') + mt(230, 146, 'm') + tx(262, 106, 'mass: × 2', { c: 'c5', b: 1 }) + tx(262, 123, 'distance: ÷ 2 ÷ 2', { c: 'c4', b: 1 }) + tx(262, 144, 'force F/2', { b: 1, z: 14 });
      return [420, 156, s];
    }
    if (arg === 'planet') {
      s += ci(90, 100, 36, 'l1', 'c1', 2.2) + mb(90, 104, 'Earth', 'c1') + ar(90, 18, 90, 62, 'c2', 4) + tx(100, 34, 'g', { b: 1, c: 'c2', z: 16 }) + mt(90, 164, 'M and R');
      s += pa(K.arcd(250, 122, 72, 200, -20) + '', 'c5', 2.2, 'l5') + mb(250, 104, 'the planet', 'c5') + ar(250, 26, 250, 48, 'c2', 4) + tx(260, 40, 'g/2', { b: 1, c: 'c2', z: 16 }) + mt(250, 164, '2M and 2R') + tx(338, 72, 'mass: × 2') + tx(338, 90, 'radius: ÷ 4');
      return [420, 170, s];
    }
    var v = 300000 / (400 * 400);
    s += ci(210, 48, 15, 'fill', S, 2) + mt(210, 26, 'the Moon') + ar(195, 48, 195 - 60, 48, 'c1', 6) + ar(225, 48, 225 + 60 * v, 48, 'c5', 6) + ball(50, 48, 22, 'Earth', 'c1', 11.5) + pa('M420 4A48 48 0 0 0 420 92', 'c5', 2.4, 'l5') + tx(418, 52, 'Sun', { a: 'e', b: 1, c: 'c5', z: 11.5 }) + mb(165, 74, '1', 'c1', 15) + mb(280, 74, v.toFixed(1), 'c5', 15);
    s += tx(12, 118, 'mass of the Sun: × 300,000') + tx(12, 137, 'distance: ÷ 400 ÷ 400') + tx(232, 128, '300,000 / 160,000 = ' + v.toFixed(1), { b: 1 });
    return [420, 146, s];
  };

  function zig(x1, x2, y, c) { var a = (x1 + x2) / 2 - 17, p = [[x1, y], [a, y]]; for (var k = 0; k < 6; k++) p.push([a + 2.8 + k * 5.67, y + (k % 2 ? -6 : 6)]); p.push([a + 34, y], [x2, y]); return pa(poly(p), c || 'ink', 2.2); }
  function capat(x1, x2, y, c) { var m = (x1 + x2) / 2; return ln(x1, y, m - 5, y, 'ink', 2.2) + ln(m + 5, y, x2, y, 'ink', 2.2) + ln(m - 5, y - 13, m - 5, y + 13, c, 3.2) + ln(m + 5, y - 13, m + 5, y + 13, c, 3.2); }
  function batt(x, y1, y2, t) { var m = (y1 + y2) / 2; return ln(x, y1, x, m - 4, 'ink', 2.2) + ln(x, m + 4, x, y2, 'ink', 2.2) + ln(x - 15, m - 4, x + 15, m - 4, 'ink', 2.2) + ln(x - 8, m + 4, x + 8, m + 4, 'ink', 4.5) + tx(x - 20, m + 5, t, { a: 'e', b: 1 }); }

  F.capcircuit = function (arg) {
    var s = '';
    if (arg === 'mixed') {
      s += capat(12, 104, 66, 'c1') + mb(58, 42, '3 μF', 'c1') + pa('M104 66V34H112M104 66V98H112M204 34h8V98h-8M212 66h20', 'ink', 2.2) + capat(112, 204, 34, 'c2') + capat(112, 204, 98, 'c2') + mb(158, 14, '2 μF', 'c2') + mb(158, 126, '4 μF', 'c2');
      s += ar(242, 66, 262, 66, S, 2) + capat(270, 336, 40, 'c1') + capat(336, 402, 40, 'c2') + mb(303, 18, '3 μF', 'c1') + mb(369, 18, '6 μF', 'c2') + tx(336, 88, 'side by side: 2 + 4 = 6', { a: 'm' }) + tx(336, 106, 'in a row: 1/3 + 1/6 = 1/2', { a: 'm' }) + mb(336, 128, 'together: 2 μF');
      return [420, 136, s];
    }
    s += batt(62, 30, 110, '10 V') + pa('M62 30H100M280 30V110H62', 'ink', 2.2) + capat(100, 190, 30, 'c1') + capat(190, 280, 30, 'c1') + mb(145, 60, '8 μF', 'c1') + mb(235, 60, '8 μF', 'c1') + mt(145, 77, '40 μC') + mt(235, 77, '40 μC') + mt(145, 94, '5 V') + mt(235, 94, '5 V');
    s += tx(300, 42, 'together: 4 μF', { b: 1 }) + tx(300, 62, '4 μF × 10 V') + tx(300, 79, '= 40 μC on each');
    return [420, 126, s];
  };

  F.capfour = function () {
    return [420, 132, bars([['4 in parallel', 4, '4 C', 'c2', 1], ['2 rows of 2 in series', 1, '1 C'], ['3 in parallel, 1 in series', 0.75, '3/4 C'], ['4 in series', 0.25, '1/4 C']], { left: 176, gap: 31, h: 20, right: 60 })];
  };

  F.rescircuit = function (arg) {
    var s = batt(62, 24, 116, arg === 'branch' ? '' : '12 V') + pa('M62 24H262V116H62M150 24V116M150 70H156M256 70h6', 'ink', 2.2).replace('M62 24H262V116H62M150 24V116M150 70H156M256 70h6', 'M62 24H120V116H62M120 24H130M120 116H130'), y1 = 24, y2 = 116;
    s = batt(62, 30, 110, arg === 'branch' ? '' : '12 V') + pa('M62 30H112V22H122M62 110H282V22H272M112 30V78H122M272 78H282', 'ink', 2.2);
    if (arg === 'branch') s += zig(122, 272, 22, 'c1') + zig(122, 197, 78, 'c2') + zig(197, 272, 78, 'c2') + mb(197, 46, '2 Ω', 'c1') + mb(160, 98, '3 Ω', 'c2') + mb(235, 98, '3 Ω', 'c2') + tx(300, 26, '2 Ω', { b: 1, c: 'c1' }) + tx(300, 82, '3 + 3 = 6 Ω', { b: 1, c: 'c2' }) + tx(300, 114, 'together 3/2 Ω', { b: 1 });
    else if (arg === 'volts') s += zig(122, 272, 22, 'c1') + zig(122, 272, 78, 'c2') + mb(197, 46, '12 V across it', 'c1') + mb(197, 100, '12 V across it', 'c2') + tx(300, 48, 'the same two') + tx(300, 64, 'ends for both');
    else s += zig(122, 272, 22, 'c1') + zig(122, 272, 78, 'c2') + mb(197, 46, '3 Ω: 4 A', 'c1') + mb(197, 100, '6 Ω: 2 A', 'c2') + ar(74, 16, 100, 16, 'c3', 3) + tx(66, 20, '6 A', { a: 'e', b: 1, c: 'c3' }) + tx(300, 48, '12/3 + 12/6') + tx(300, 66, '= 4 + 2 = 6 A', { b: 1, c: 'c3' });
    return [420, 126, s];
  };

  F.twopend = function () {
    var s = ln(40, 14, 380, 14, 'ink', 4);
    [[120, 13, 'B: mass m', 'c1'], [290, 18, 'A: mass 2m', 'c2']].forEach(function (q) { var L = 100, t = 0.42, x = q[0] + L * Math.sin(t), y = 14 + L * Math.cos(t); s += ln(q[0], 14, q[0], 114, 'grid', 1.6, '4 4') + ln(q[0], 14, x, y, 'ink', 2) + ln(q[0], 14, q[0] - L * Math.sin(t), y, S, 1.4, '3 4') + ci(x, y, q[1], 'l' + q[3][1], q[3], 2.4) + ci(q[0] - L * Math.sin(t), y, q[1], 'none', S, 1.3, '3 3') + tx(q[0] + 32, 58, 'L', { b: 1, i: 1, z: 15 }) + mb(q[0], 146, q[2], q[3]); });
    return [420, 154, s];
  };

  F.springmass = function () {
    var g = plot({ at: [150, 12, 256, 108], x: [0, 8], y: [-1.15, 1.15], xt: [2, 4, 6, 8], xl: 'time in seconds' }), s = g.s, spring = function (x, len, w, h, c, t) { var p = [[x, 10]]; for (var k = 0; k < 10; k++) p.push([x + (k % 2 ? -7 : 7), 16 + (len - 12) * (k + 0.5) / 10]); p.push([x, 10 + len]); return pa(poly(p), 'ink', 1.8) + bx(x - w / 2, 10 + len, w, h, 'l' + c[1], c, 2.2, 3) + mb(x, 10 + len + h / 2 + 5, t, c); };
    s += ln(14, 10, 130, 10, 'ink', 4) + spring(42, 48, 24, 24, 'c1', 'm') + spring(98, 60, 44, 48, 'c2', '4m') + mt(42, 138, '2 s', 'c1') + mt(98, 138, '4 s', 'c2');
    s += g.f(function (t) { return Math.cos(Math.PI * t); }, 0, 8, 'c1', 2.2) + g.f(function (t) { return Math.cos(Math.PI * t / 2); }, 0, 8, 'c2', 3);
    return [420, 156, s];
  };

  F.moonclock = function () {
    var s = '', T = Math.sqrt(9.81 / 1.62);
    [['block on', 'a spring', 1], ['pendulum', '', T]].forEach(function (q, k) {
      var g = plot({ at: [92, 14 + k * 74, 238, 50], x: [0, 5], y: [-1.1, 1.1], xt: k ? [1, 2, 3, 4, 5] : [], xl: k ? 'time in seconds' : '' });
      s += g.s + tx(10, 38 + k * 74, q[0], { b: 1 }) + tx(10, 53 + k * 74, q[1], { b: 1 }) + g.f(function (t) { return Math.cos(2 * Math.PI * t); }, 0, 5, 'c1', 2) + g.f(function (t) { return Math.cos(2 * Math.PI * t / q[2]); }, 0, 5, 'c2', 2.8, '7 5', 160);
      s += tx(338, 32 + k * 74, 'Earth: 1 s', { c: 'c1', b: 1, z: 11.5 }) + tx(338, 50 + k * 74, 'Moon: ' + (k ? T.toFixed(1) : '1') + ' s', { c: 'c2', b: 1, z: 11.5 });
    });
    return [420, 170, s];
  };

  F.photocolors = function () {
    var s = '', X = function (e) { return 84 + e * 92; };
    [['red', 1.8, '#dc2626'], ['yellow', 2.1, '#d6a800'], ['blue', 2.7, '#2563eb'], ['violet', 3.1, '#7c3aed']].forEach(function (q, k) { var y = 26 + k * 28; s += tx(76, y + 14, q[0], { a: 'e' }) + bx(84, y, q[1] * 92, 19, q[2], null, 0, 2) + tx(X(q[1]) + 7, y + 14, q[1] > 2.4 ? 'yes' : 'no', { b: 1, c: q[1] > 2.4 ? 'c3' : 'ink' }); });
    s += ln(X(2.4), 20, X(2.4), 138, 'ink', 2.4, '6 4') + mb(X(2.4), 14, 'enough to free an electron') + tx(X(1.2), 154, 'energy of one photon', M);
    return [420, 160, s];
  };

  F.photobright = function () {
    var s = '';
    [['dim', 2, 8], ['twice as bright', 4, 218]].forEach(function (q) {
      var x = q[2], n = q[1]; s += mb(x + 97, 16, q[0]) + bx(x, 112, 194, 26, 'fill', S, 1.6, 3) + mt(x + 97, 130, 'metal');
      for (var k = 0; k < n; k++) { var a = x + 14 + k * (n === 2 ? 78 : 41); s += pa(wave(a, a + 24, 0, 4, 12), 'c4', 2).replace('<path', '<path transform="rotate(68 ' + a + ' 0) translate(0 0)"').replace('rotate(68 ' + a + ' 0) translate(0 0)', 'translate(0 60) rotate(68 ' + a + ' 0)') + ar(a + 9, 82, a + 16, 108, 'c4', 1.8) + ar(a + 26, 108, a + 34, 66, 'c1', 2.6) + ci(a + 35, 58, 6.5, 'c1') + tx(a + 35, 61.5, '−', { a: 'm', c: 'paper', b: 1, z: 11 }); }
    });
    return [420, 164, s + mt(210, 157, 'twice as many electrons, and every arrow is as long as before')];
  };

  F.photobudget = function () {
    var k = 88, s = tx(66, 38, 'photon', { a: 'e', b: 1 }) + bx(76, 18, 3.5 * k, 30, 'l4', 'c4', 2, 3) + mb(76 + 1.75 * k, 38, '3.5 eV', 'c4', 14);
    s += bx(76, 62, 2 * k, 30, 'fill', S, 2, 3) + mb(76 + k, 82, '2.0 eV', 'ink', 14) + bx(76 + 2 * k, 62, 1.5 * k, 30, 'l2', 'c2', 2, 3) + mb(76 + 2.75 * k, 82, '1.5 eV', 'c2', 14) + mt(76 + k, 110, 'to get out of the metal') + mb(76 + 2.75 * k, 110, 'left for motion', 'c2');
    return [420, 120, s];
  };

  F.loops = function (arg) {
    var n = +arg, s = '', x0 = 30, W = 360, y = 66, w = W / n, A = 32;
    var c = function (sg) { return poly(many(91, function (k) { return (x0 + W * k / 90) + ',' + (y - sg * A * Math.sin(Math.PI * n * k / 90)) + ';'; }).split(';').filter(Boolean).map(function (q) { return q.split(',').map(Number); })); };
    s += pa(c(1), 'c1', 3) + pa(c(-1), 'c1', 1.8, 'none', '5 5') + bx(x0 - 12, y - 22, 12, 44, 'soft') + bx(x0 + W, y - 22, 12, 44, 'soft');
    for (var k = 0; k <= n; k++) s += ci(x0 + k * w, y, 6, 'c2') + (n === 4 ? mb(x0 + k * w, y + 60, String(k + 1), 'c2', 14) : '');
    if (n === 4) s += mt(210, 148, 'nodes, the two ends included') + many(4, function (j) { return mt(x0 + (j + 0.5) * w, 22, 'loop ' + (j + 1)); });
    else s += ar(x0, y + 50, x0 + 2 * w, y + 50, 'c2', 2.4, { both: 1 }) + mb(x0 + w, y + 68, 'one wavelength: 1.0 m', 'c2') + ar(x0, 18, x0 + W, 18, S, 1.8, { both: 1 }) + mb(x0 + W / 2, 12, '1.5 m', 'ink');
    return [420, n === 4 ? 156 : 142, s];
  };

  F.quarters = function () {
    var s = '';
    [[1, '100 Hz', 'one quarter of a wave'], [3, '300 Hz', 'three quarters of a wave']].forEach(function (q, k) {
      var y = 40 + k * 74, x0 = 20, W = 210, f = function (sg) { return poly(many(61, function (j) { return (x0 + W * j / 60) + ',' + (y - sg * 20 * Math.sin(Math.PI / 2 * q[0] * j / 60)) + ';'; }).split(';').filter(Boolean).map(function (r) { return r.split(',').map(Number); })); };
      s += pa('M' + (x0 + W) + ' ' + (y - 26) + 'H' + x0 + 'V' + (y + 26) + 'H' + (x0 + W), 'ink', 3.4) + pa(f(1), 'c1', 2.8) + pa(f(-1), 'c1', 1.8, 'none', '5 5') + many((q[0] + 1) / 2, function (j) { return ci(x0 + W * 2 * j / q[0], y, 5, 'c2'); }) + tx(252, y - 4, q[1], { b: 1, z: 17, c: k ? 'c2' : 'ink' }) + tx(252, y + 14, q[2]);
    });
    return [420, 148, s];
  };

  F.enginesplit = function (arg) {
    var c = arg === 'carnot', whole = c ? 8 : 500, cold = c ? 1 : 300, H = 96, y = 26, hc = H * cold / whole, hw = H - hc, s = '';
    s += box(8, y, 104, H, '', 'c2') + mb(60, y + 40, c ? '8 joules' : '500 J', 'c2', 15) + mt(60, y + 58, 'of heat in') + pa('M112 ' + y + 'H190L240 ' + (y - 14) + 'V' + (y - 14 + hw) + 'L190 ' + (y + hw) + 'H112z', 'none', 0, 'l3') + pa('M112 ' + (y + hw) + 'H190L240 ' + (y + hw + 14) + 'V' + (y + H + 14) + 'L190 ' + (y + H) + 'H112z', 'none', 0, 'l1');
    s += tx(250, y - 14 + hw / 2 + 0, c ? '7 joules of work' : '200 J of work', { b: 1, c: 'c3', z: 15 }) + tx(250, y - 14 + hw / 2 + 18, c ? '7/8 = 87.5%' : '200/500 = 40%', { b: 1, c: 'c3' }) + tx(250, y + hw + 14 + hc / 2 + 5, c ? '1 joule to the cold side' : '300 J to the cold side', { b: 1, c: 'c1' });
    s += mb(170, y + hw / 2 + 5, 'work', 'c3') + (c ? '' : mb(170, y + hw + hc / 2 + 5, 'heat', 'c1'));
    return [420, 146, s];
  };

  F.carnotbars = function () {
    var e = function (h, c) { return 100 * (1 - c / h); }, row = function (t, h, c, k) { return [t, e(h, c), Math.round(e(h, c)) + '%', k, k === 'c2']; };
    return [420, 160, bars([row('now: 500 and 300 K', 500, 300, S), row('hot side + 100', 600, 300, 'c1'), row('cold side − 100', 500, 200, 'c2'), row('both + 100', 600, 400, 'c1'), row('both − 100', 400, 200, 'c1')], { left: 150, gap: 31, h: 20, right: 60 })];
  };

  F.be8split = function () {
    var s = nucleus(66, 60, 4, 4, 14) + ar(130, 60, 176, 60, 'ink', 2.4) + nucleus(232, 60, 2, 2, 14) + mt(290, 66, '+', null, 20) + nucleus(346, 60, 2, 2, 14);
    return [420, 136, s + mb(66, 124, 'beryllium-8') + mb(232, 112, 'alpha particle', 'c2') + mb(346, 112, 'helium-4', 'c2') + mt(289, 130, 'the same thing')];
  };

  F.decaychart = function (arg) {
    var pb = arg === 'pb', s = '', x0 = 96, w = 96, step = pb ? [['Pb', 82, 210], ['Bi', 83, 210], ['Po', 84, 210], ['Pb', 82, 206]] : [['Th', 90, 234], ['Pa', 91, 234]], z0 = step[0][1] - (pb ? 0 : 0);
    var X = function (z) { return x0 + (z - z0) * w * (pb ? 1.15 : 1.6); }, Y = function (a) { return pb ? 34 + (210 - a) * 17 : 62; };
    s += many(3, function (k) { return k > 1 && !pb ? '' : ln(X(z0 + k), 8, X(z0 + k), 128, 'grid', 1.3) + mt(X(z0 + k), 146, String(z0 + k)); }) + tx(pb ? 350 : 300, 146, 'protons', { b: 1 });
    step.forEach(function (q, k) { if (k) { var p = step[k - 1], al = q[2] < p[2], x1 = X(p[1]), y1 = Y(p[2]), x2 = X(q[1]), y2 = Y(q[2]), L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L; s += ar(x1 + u * 25, y1 + v * 25, x2 - u * 27, y2 - v * 27, al ? 'c2' : 'c1', 3) + mb((x1 + x2) / 2 + (al ? 40 : 0), (y1 + y2) / 2 + (al ? 18 : -9), al ? 'alpha' : 'beta', al ? 'c2' : 'c1', 13); } });
    step.forEach(function (q, k) { s += bx(X(q[1]) - 23, Y(q[2]) - 17, 46, 34, k === step.length - 1 ? 'l5' : 'fill', k === step.length - 1 ? 'c5' : S, 2, 5) + mb(X(q[1]), Y(q[2]) + 5, q[0], 'ink', 15); });
    s += pb ? tx(64, 39, '210', { a: 'e' }) + tx(64, 107, '206', { a: 'e' }) + tx(8, 16, 'mass number', { b: 1, z: 11.5 }) : tx(64, 67, '234', { a: 'e' }) + tx(8, 38, 'mass number', { b: 1, z: 11.5 }) + tx(300, 50, 'one proton more,') + tx(300, 66, 'the same') + tx(300, 82, 'mass number');
    return [420, 154, s];
  };

  function pool(x, y, w, h) { return bx(x, y, w, h, 'l1') + ln(x, y, x + w, y, 'c1', 2) + pa('M' + x + ' ' + (y - 24) + 'V' + (y + h) + 'H' + (x + w) + 'V' + (y - 24), 'ink', 2.4); }
  F.pushunder = function () {
    /* a ball with two thirds of its volume under water: h^2 (3 - h) = 8/3 in units of the radius */
    var h = 1.2263, r = 27, s = pool(8, 66, 194, 84) + pool(220, 66, 192, 84), y1 = 66 - r + h * r, y2 = 108;
    s += ci(105, y1, r, 'l5', 'c5', 2.2) + ln(8, 66, 202, 66, 'c1', 1.6) + ar(99, y1, 99, y1 + 40, 'c2', 4) + ar(112, y1, 112, y1 - 40, 'c3', 4) + ci(316, y2, r, 'l5', 'c5', 2.2) + ar(310, y2, 310, y2 + 38, 'c2', 4) + ar(323, y2, 323, y2 - 57, 'c3', 4);
    s += mb(105, 14, 'afloat: 2/3 under') + mb(316, 14, 'pushed under') + tx(124, 38, 'water', { c: 'c3', b: 1 }) + tx(94, 112, 'weight', { a: 'e', c: 'c2', b: 1 }) + tx(332, 60, '3/2 as much', { c: 'c3', b: 1 }) + tx(286, 144, 'weight', { a: 'e', c: 'c2', b: 1 });
    return [420, 156, s];
  };

  F.floatpart = function () {
    var w = 104, h = 100, x = 60, y = 14 + 0.2 * h, s = pool(16, y + 0, 192, 130 - 18) + bx(x, 14, w, h, 'l5', 'c5', 2.2, 3) + bx(x, y, w, 0.8 * h, 'c1').replace('<rect', '<rect fill-opacity="0.22"') + ln(x, y, x + w, y, 'c1', 2) + mb(x + w / 2, 29, '20%', 'c2', 14) + mb(x + w / 2, y + 45, '80%', 'ink', 17);
    s += tx(230, 30, 'above: 20%', { b: 1, c: 'c2', z: 14 }) + tx(230, 76, 'density of the block: 800') + tx(230, 94, 'density of the fluid: 1000') + tx(230, 118, '800/1000 = 80% under', { b: 1 });
    return [420, 154, s];
  };

  F.anchorpool = function () {
    var s = '', boat = function (x, y) { return pa('M' + (x - 44) + ' ' + (y - 14) + 'h88l-12 28h-64z', 'ink', 2, 'l5'); }, anc = function (x, y) { return pa('M' + x + ' ' + (y - 13) + 'v26M' + (x - 7) + ' ' + (y - 6) + 'h14M' + (x - 12) + ' ' + (y + 3) + 'q1 11 12 11q11 0 12 -11', 'ink', 3); };
    s += pool(8, 56, 190, 74) + boat(103, 62) + anc(103, 50) + pool(222, 70, 190, 60) + boat(317, 66) + anc(372, 114) + ln(200, 56, 420, 56, 'c2', 1.6, '5 4') + ar(212, 56, 212, 70, 'c2', 2.2, { z: 7 });
    s += mb(103, 16, 'in the boat') + mb(317, 16, 'on the bottom') + mt(103, 148, 'pushes aside its weight in water') + mt(317, 148, 'pushes aside only its size');
    return [420, 156, s];
  };

  F.impulsebox = function (arg) {
    if (arg === 'catch') {
      var g = plot({ at: [56, 12, 190, 108], x: [0, 0.16], y: [0, 26], xt: [[0.1, '0.1']], yt: [20], xl: 'time in seconds', yl: 'force in N' }), s = g.s + bx(g.X(0), g.Y(20), g.X(0.1) - g.X(0), g.Y(0) - g.Y(20), 'l2', 'c2', 2.4) + mb((g.X(0) + g.X(0.1)) / 2, g.Y(9), '2 kg m/s', 'c2', 15);
      return [420, 156, s + tx(268, 56, 'the ball loses') + tx(268, 73, '0.5 kg × 4 m/s') + tx(268, 98, '20 N × 0.1 s = 2 kg m/s', { b: 1, z: 12 })];
    }
    /* the same area twice: ten times as high, or ten times as long */
    var w = 16, h = 120, a = bx(34, 12, w, h, 'l2', 'c2', 2.2) + bx(118, 12 + h - h / 10, w * 10, h / 10, 'l3', 'c3', 2.2) + pa('M26 12V132H400', S, 1.6);
    return [420, 156, a + tx(58, 40, 'no bag:', { b: 1, c: 'c2' }) + tx(58, 56, 'large force') + tx(118, 92, 'air bag: 10 times the time,', { b: 1, c: 'c3' }) + tx(118, 108, 'a tenth of the force') + mt(210, 150, 'time') + tx(16, 72, 'force', { a: 'm', r: -90 })];
  };

  F.bounceback = function () {
    var s = bx(366, 8, 20, 78, 'soft') + ball(70, 26, 14, '', 'c1') + ar(90, 26, 170, 26, 'c1', 4) + tx(182, 30, 'before: +6', { b: 1, c: 'c1' }) + ball(330, 64, 14, '', 'c2') + ar(310, 64, 230, 64, 'c2', 4) + tx(222, 68, 'after: −6', { b: 1, c: 'c2', a: 'e' });
    var X = function (v) { return 210 + v * 26; };
    s += ln(X(-7), 112, X(7), 112, 'ink', 1.6) + [-6, 0, 6].map(function (v) { return ln(X(v), 107, X(v), 117, 'ink', 1.8) + mt(X(v), 132, v > 0 ? '+6' : v < 0 ? '−6' : '0'); }).join('') + ar(X(6), 100, X(-6), 100, 'c4', 3) + mb(210, 152, 'change: 12 kg m/s', 'c4', 14);
    return [420, 160, s];
  };

  /* ---------- mathematics ---------- */

  function axes(ox, oy, u, a, b, c, d, v) {
    var X = function (x) { return ox + x * u; }, Y = function (y) { return oy - y * (v || u); };
    return { X: X, Y: Y, s: ar(X(a), oy, X(b), oy, S, 1.6) + ar(ox, Y(c), ox, Y(d), S, 1.6) + tx(X(b) + 5, oy + 4, 'x', { i: 1 }) + tx(ox + 7, Y(d) + 8, 'y', { i: 1 }) };
  }

  F.worstluck = function (arg) {
    var s = '';
    if (arg === 'months') {
      'JFMAMJJASOND'.split('').forEach(function (q, k) { var x = 12 + k * 27; s += bx(x, 44, 24, 50, 'fill', S, 1.4, 4) + mb(x + 12, 110, q) + ci(x + 12, 62, 6, 'c1') + pa('M' + (x + 3) + ' 88q0 -15 9 -15q9 0 9 15z', 'none', 0, 'c1'); });
      s += ci(368, 62, 8, 'c2') + pa('M355 92q0 -18 13 -18q13 0 13 18z', 'none', 0, 'c2') + pa('M368 46Q300 6 184 34', 'c2', 2, 'none', '5 4') + K.head(182, 34.5, Math.PI - 0.2, 'c2', 8) + mb(368, 110, '13th', 'c2') + mt(170, 132, 'one person born in each month: 12');
      return [400, 140, s];
    }
    if (arg === 'each') {
      [['#dc2626', 5], ['#2563eb', 5], ['#16a34a', 1]].forEach(function (q, k) { s += many(q[1], function (j) { return ci(22 + (k * 5 + j) * 36, 44, 14, q[0]) + mt(22 + (k * 5 + j) * 36, 78, String(k * 5 + j + 1)); }); });
      return [406, 122, s + pa('M8 88v8h352v-8', S, 1.6) + mt(184, 114, 'two colours, all of them: 10') + tx(404, 114, 'the third', { a: 'e', b: 1, c: 'c3' })];
    }
    var sock = function (x, c) { return pa('M' + x + ' 18h26v40l22 18q10 10 -2 18q-10 6 -20 0l-26 -20z', 'ink', 2, c); };
    ['#1f2937', '#8b5e34', '#f3f4f6'].forEach(function (c, k) { s += sock(20 + k * 88, c) + mt(40 + k * 88, 118, ['1st', '2nd', '3rd'][k]); });
    return [420, 126, s + ar(284, 56, 312, 56, S, 2) + sock(330, '#8b5e34') + mb(350, 118, '4th: a pair', 'c2')];
  };

  F.combislots = function (arg) {
    var s = '', slot = function (x, y, t, c) { return bx(x, y, 46, 42, c ? 'l' + c[1] : 'fill', c || S, 2, 5) + mb(x + 23, y + 28, t, c, 20); };
    if (arg === 'three') {
      [8, 7, 6].forEach(function (n, k) { s += slot(20 + k * 66, 14, String(n), 'c1') + slot(20 + k * 66, 76, String(3 - k), 'c2') + (k ? mb(20 + k * 66 - 10, 42, '×') + mb(20 + k * 66 - 10, 104, '×') : ''); });
      return [420, 132, s + ln(14, 66, 206, 66, 'ink', 2.4) + tx(218, 40, '= 336 ways to pick in order', { c: 'c1', b: 1 }) + tx(218, 102, '= 6 orders of the same three', { c: 'c2', b: 1 }) + tx(218, 126, '336/6 = 56', { b: 1, z: 15 })];
    }
    s += slot(30, 26, '6', 'c1') + mb(92, 54, '×', null, 16) + slot(108, 26, '5', 'c1') + tx(166, 54, '= 30', { b: 1, z: 20 }) + mt(53, 86, 'first') + mt(131, 86, 'second') + tx(240, 44, 'AB and BA are different,') + tx(240, 61, 'so both are counted');
    return [420, 102, s];
  };

  F.clubgrid = function () {
    var s = '', j = [], a, b; for (a = 1; a < 6; a++) for (b = a + 1; b < 6; b++) j.push('' + a + b);
    j.forEach(function (q, k) { s += mt(98 + k * 32, 20, q, 'c1', 12); for (var m = 0; m < 4; m++) s += bx(84 + k * 32, 28 + m * 25, 28, 21, 'l3', 'c3', 1.3, 3); });
    'ABCD'.split('').forEach(function (q, m) { s += tx(74, 44 + m * 25, 'senior ' + q, { a: 'e', c: 'c2', b: 1 }); });
    return [420, 152, s + tx(74, 20, 'juniors', { a: 'e', c: 'c1', b: 1 }) + mb(242, 146, '10 × 4 = 40 committees')];
  };

  F.givenboth = function () {
    var x = 20, w = 240, s = bx(x, 12, w, 120, 'fill', S, 1.6, 6) + bx(x + w * 0.4, 12, w * 0.6, 120, 'l1', 'c1', 2.4, 6) + bx(x + w * 0.4, 12, w * 0.3, 120, 'l2', 'c2', 2.4, 6);
    s += mt(x + w * 0.2, 76, 'not B') + mb(x + w * 0.55, 68, 'A and B', 'c2') + mb(x + w * 0.55, 88, '0.3', 'c2', 16) + mb(x + w * 0.85, 68, 'just B', 'c1') + mb(x + w * 0.85, 88, '0.3', 'c1', 16) + pa('M' + (x + w * 0.4) + ' 138v7h' + w * 0.6 + 'v-7', 'c1', 2) + mb(x + w * 0.7, 162, 'B: 0.6', 'c1');
    return [420, 168, s + tx(282, 66, 'inside B:') + tx(282, 88, '0.3/0.6 = 1/2', { b: 1, z: 16 })];
  };

  F.fourflips = function () {
    var s = ''; [['H', 'H'], ['H', 'T'], ['T', 'H'], ['T', 'T']].forEach(function (q, k) { var x = 58 + k * 100, out = k === 3, hit = !k; s += bx(x - 42, 14, 84, 78, hit ? 'l2' : 'none', hit ? 'c2' : out ? 'grid' : S, hit ? 2.6 : 1.5, 7) + q.map(function (t, j) { var X = x - 19 + j * 38; return ci(X, 53, 17, out ? 'none' : 'l5', out ? S : 'c5', 2) + mb(X, 58.5, t, out ? 'soft' : 'ink', 15); }).join('') + (out ? ln(x - 40, 16, x + 40, 90, 'ink', 2.4) + mt(x, 112, 'ruled out') : ''); });
    return [420, 122, s + mb(58, 112, '1 of the 3', 'c2')];
  };

  F.twelvetries = function () {
    var s = '', all = [['fair coin 1', ['HH', 'HT', 'TH', 'TT']], ['fair coin 2', ['HH', 'HT', 'TH', 'TT']], ['two heads', ['HH', 'HH', 'HH', 'HH']]];
    all.forEach(function (q, k) { var y = 12 + k * 40; s += tx(96, y + 21, q[0], { a: 'e', b: k === 2 }); q[1].forEach(function (t, j) { var hit = t === 'HH', c = k === 2 ? 'c2' : 'c1'; s += bx(106 + j * 48, y, 42, 32, hit ? 'l' + c[1] : 'none', hit ? c : 'grid', hit ? 2.4 : 1.4, 5) + mb(127 + j * 48, y + 21, t, hit ? c : 'soft', 14); }); });
    return [420, 136, s + tx(310, 54, 'HH: 6 times') + tx(310, 74, '4 of them from', { c: 'c2', b: 1 }) + tx(310, 90, 'this coin', { c: 'c2', b: 1 }) + tx(310, 114, '4/6 = 2/3', { b: 1, z: 16 })];
  };

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  F.rootlist = function (arg) {
    var q = arg === 'four' ? 4 : 3, p = arg === 'four' ? 10 : 7, div = function (n) { return many(n, function (k) { return n % (k + 1) ? '' : (k + 1) + ' '; }).trim().split(' ').map(Number); }, P = div(p), Q = div(q), s = '', seen = {}, n = 0, w = 74;
    s += tx(12, 16, 'factors of ' + p, { b: 1, c: 'c1' });
    P.forEach(function (a, i) { s += mb(150 + i * w, 16, String(a), 'c1', 15); });
    Q.forEach(function (b, j) { var y = 26 + j * 34; s += tx(84, y + 21, 'over ' + b, { a: 'e', b: 1, c: 'c2' }); P.forEach(function (a, i) { var g = gcd(a, b), t = b / g === 1 ? String(a / g) : a / g + '/' + b / g, twice = seen[t]; seen[t] = 1; if (!twice) n++; s += bx(118 + i * w, y, 64, 29, twice ? 'none' : 'l3', twice ? 'grid' : 'c3', 1.6, 4) + mb(150 + i * w, y + 20, t, twice ? 'soft' : 'ink', 15); }); });
    return [420, 30 + Q.length * 34 + 18, s + mt(118 + P.length * w / 2, 26 + Q.length * 34 + 14, n + ' different numbers')];
  };

  F.cubicthree = function () {
    var g = axes(112, 78, 58, -1.3, 4, -1.4, 1.35, 5.2), Y = function (y) { return 78 - y * 5.2; }, f = function (x) { return 2 * x * x * x - 9 * x * x + 7 * x + 6; }, p = [], x;
    for (x = -0.93; x <= 3.42; x += 0.03) p.push([g.X(x), Y(f(x))]);
    var s = ar(g.X(-1.4), 78, g.X(4), 78, S, 1.6) + ar(112, 152, 112, 10, S, 1.6) + tx(g.X(4) + 5, 82, 'x', { i: 1 }) + pa(poly(p), 'c1', 3);
    [[-0.5, '−1/2', 'c2', -16], [2, '2', 'ink', 10], [3, '3', 'c2', -10]].forEach(function (q) { s += ci(g.X(q[0]), 78, 5.5, q[2]) + mb(g.X(q[0]) + q[3], q[0] < 0 ? 66 : 98, q[1], q[2], 15); });
    return [420, 160, clip(0, 0, 420, 160, s)];
  };

  F.circleplot = function (arg) {
    var s, g;
    if (arg === 'origin') {
      g = axes(150, 44, 11.5, -4, 11, -10, 3); s = g.s + ci(g.X(3), g.Y(-4), 5 * 11.5, 'none', 'c1', 2.8) + ln(g.X(3), g.Y(-4), g.X(0), g.Y(0), 'c2', 2.6) + ci(g.X(3), g.Y(-4), 4.5, 'c1') + ci(g.X(0), g.Y(0), 4.5, 'c2') + tx(g.X(3) + 8, g.Y(-4) + 5, '(3, −4)', { b: 1, c: 'c1' });
      return [420, 164, s + tx(296, 78, '3 across, 4 down:') + tx(296, 100, 'r = 5', { b: 1, c: 'c2', z: 16 })];
    }
    if (arg === 'point') {
      g = axes(96, 128, 9, -4, 12, -1.6, 13); s = g.s + ln(g.X(2), g.Y(-1), g.X(7), g.Y(-1), 'c5', 2.6) + ln(g.X(7), g.Y(-1), g.X(7), g.Y(11), 'c3', 2.6) + ln(g.X(2), g.Y(-1), g.X(7), g.Y(11), 'c2', 3) + ci(g.X(2), g.Y(-1), 4.5, 'c1') + ci(g.X(7), g.Y(11), 4.5, 'c1') + arc(g.X(2), g.Y(-1), 117, 52, 84, 'c1', 2.6);
      return [420, 160, s + mb(g.X(4.5), g.Y(-1) + 17, '5', 'c5', 14) + tx(g.X(7) + 8, g.Y(5) + 5, '12', { b: 1, c: 'c3', z: 14 }) + tx(g.X(4) - 12, g.Y(5.6), '13', { b: 1, c: 'c2', z: 15, a: 'e' }) + tx(228, 72, '25 + 144 = 169', {}) + tx(228, 94, 'r = 13', { b: 1, c: 'c2', z: 16 })];
    }
    g = axes(70, 138, 11.5, -2, 14, -1, 11.6); s = g.s + ci(g.X(6), g.Y(8), 3 * 11.5, 'none', 'c1', 2.8) + ln(g.X(0), g.Y(0), g.X(4.2), g.Y(5.6), 'c2', 3.4) + ln(g.X(4.2), g.Y(5.6), g.X(6), g.Y(8), S, 2, '4 4') + ci(g.X(6), g.Y(8), 4, 'c1') + ci(g.X(4.2), g.Y(5.6), 5, 'c2') + ci(g.X(0), g.Y(0), 4, 'ink') + tx(g.X(2.1) + 10, g.Y(2.6) + 8, '7', { b: 1, c: 'c2', z: 16 }) + tx(g.X(5.6) + 6, g.Y(6.6) + 7, '3', { b: 1, z: 14 }) + tx(g.X(9) + 8, g.Y(8) + 4, '(6, 8)', { b: 1, c: 'c1' });
    return [420, 158, s + tx(262, 78, 'to the centre: 10') + tx(262, 98, 'radius: 3') + tx(262, 120, '10 − 3 = 7', { b: 1, c: 'c2', z: 16 })];
  };

  F.circleangle = function (arg) {
    var D = Math.PI / 180, X = 110, Y = 84, R = 70, P = function (a) { return [X + R * Math.cos(a * D), Y - R * Math.sin(a * D)]; }, s = ci(X, Y, R, 'none', S, 2), ang = function (V, A, B, r, c) { var a = Math.atan2(V[1] - A[1], A[0] - V[0]) / D, b = Math.atan2(V[1] - B[1], B[0] - V[0]) / D; while (b < a) b += 360; if (b - a > 180) { var t = a; a = b; b = t + 360; } return arc(V[0], V[1], r, a, b, c, 2.6); }, dot = function (p, t, dx, dy) { return ci(p[0], p[1], 4.5, 'ink') + tx(p[0] + dx, p[1] + dy, t, { a: 'm', b: 1, z: 15 }); };
    if (arg === 'half') {
      var A = P(180), C = P(0), B = P(56), u = [(A[0] - B[0]), (A[1] - B[1])], L = Math.hypot(u[0], u[1]); u = [u[0] / L * 11, u[1] / L * 11]; var v = [C[0] - B[0], C[1] - B[1]]; L = Math.hypot(v[0], v[1]); v = [v[0] / L * 11, v[1] / L * 11];
      s += pa(poly([A, B, C]) + 'Z', 'ink', 2.4) + pa('M' + K.r(B[0] + u[0]) + ' ' + K.r(B[1] + u[1]) + 'L' + K.r(B[0] + u[0] + v[0]) + ' ' + K.r(B[1] + u[1] + v[1]) + 'L' + K.r(B[0] + v[0]) + ' ' + K.r(B[1] + v[1]), 'c1', 2) + ang(A, C, B, 32, 'c4') + ang(C, A, B, 22, 'c2') + tx(A[0] + 48, A[1] - 7, '28°', { a: 'm', b: 1, c: 'c4' }) + tx(C[0] - 32, C[1] - 12, '62°', { a: 'm', b: 1, c: 'c2' }) + dot(A, 'A', -13, 5) + dot(C, 'C', 13, 5) + dot(B, 'B', 8, -8);
      return [420, 166, s + tx(222, 66, 'angle B = 90°', { b: 1, c: 'c1', z: 14 }) + tx(222, 90, '180 − 90 − 28 = 62°', { b: 1, c: 'c2', z: 14 })];
    }
    var a = P(200), b = P(82), c = P(5), d = P(282 - 24);
    /* the angle at A looks at the arc from B over C to D: 2 x 75 = 150 */
    b = P(75); d = P(-75); a = P(196); c = P(8);
    s += arc(X, Y, R, -75, 75, 'c1', 5.5) + arc(X, Y, R, 75, 285, 'c2', 5.5) + pa(poly([a, b, c, d]) + 'Z', 'ink', 2.4) + ang(a, d, b, 24, 'c1') + ang(c, b, d, 20, 'c2') + tx(a[0] + 38, a[1] + 3, '75°', { a: 'm', b: 1, c: 'c1' }) + tx(c[0] - 38, c[1] + 8, '105°', { a: 'm', b: 1, c: 'c2' }) + dot(a, 'A', -14, 7) + dot(b, 'B', 9, -7) + dot(c, 'C', 14, 3) + dot(d, 'D', 9, 17);
    return [420, 178, s + tx(222, 58, 'A looks at 150° of the circle', { c: 'c1', b: 1 }) + tx(222, 80, 'C looks at the other 210°', { c: 'c2', b: 1 }) + tx(222, 108, 'half of 360° together: 180°')];
  };

  F.powertiles = function () {
    var s = '', row = function (n, y, c) { var o = '', p = 1; for (var k = 0; k < 4; k++) { o += bx(20 + k * 66, y, 46, 32, k === 3 ? 'l' + c[1] : 'fill', k === 3 ? c : S, 2, 5) + mb(43 + k * 66, y + 22, String(p), k === 3 ? c : 'ink', 15); if (k < 3) o += ar(67 + k * 66, y + 16, 85 + k * 66, y + 16, c, 2) + mt(76 + k * 66, y - 1, '×' + n, c, 11.5); p *= n; } return o; };
    return [420, 126, s + row(4, 14, 'c1') + row(5, 72, 'c2') + tx(282, 36, 'log_4 64 = 3', { b: 1, c: 'c1', z: 14 }) + tx(282, 94, 'log_5 125 = 3', { b: 1, c: 'c2', z: 14 }) + tx(282, 120, '3 + 3 = 6', { b: 1, z: 15 })];
  };

  F.logsum = function () {
    var L = function (n) { return Math.log(n) / Math.LN10; }, X = function (v) { return 40 + v * 160; }, s = ln(X(0), 120, X(2.05), 120, 'ink', 1.6) + [0, 0.5, 1, 1.5, 2].map(function (v) { return ln(X(v), 116, X(v), 124, 'ink', 1.5) + mt(X(v), 138, v ? v.toFixed(1) : '0'); }).join('');
    s += bx(X(0), 16, X(L(9)) - X(0), 24, 'l1', 'c1', 2) + mb(X(L(9) / 2), 33, 'log 9 = 0.954', 'c1') + bx(X(L(9)), 16, X(1) - X(0), 24, 'l3', 'c3', 2) + mb(X(L(9) + 0.5), 33, 'log 10 = 1', 'c3') + bx(X(L(45)), 46, X(L(2)) - X(0), 24, 'l2', 'c2', 2) + tx(X(L(45)) - 6, 63, 'less log 2 = 0.301', { a: 'e', b: 1, c: 'c2' }) + bx(X(0), 76, X(L(45)) - X(0), 26, 'l5', 'c5', 2.4) + mb(X(L(45) / 2), 94, 'log 45 = ' + L(45).toFixed(3), 'ink', 14) + ln(X(L(45)), 46, X(L(45)), 120, S, 1.3, '4 3') + ln(X(L(90)), 40, X(L(90)), 70, S, 1.3, '4 3');
    return [420, 146, s];
  };

  F.logchain = function () {
    var s = ''; ['2', '3', '8'].forEach(function (t, k) { var x = 60 + k * 150; s += ci(x, 78, 24, k === 1 ? 'fill' : 'l5', k === 1 ? S : 'c5', 2.2) + mb(x, 84, t, 'ink', 18); if (k) s += ar(x - 122, 78, x - 28, 78, 'c1', 2.6) + mb(x - 75, 68, k === 1 ? 'log_2 3 = 1.585' : 'log_3 8 = 1.893', 'c1', 12); });
    return [420, 130, s + pa('M66 50Q210 -14 354 48', 'c2', 2.8) + K.head(355, 49, 0.42, 'c2', 9) + mb(210, 40, 'log_2 8 = 3', 'c2', 15) + mt(210, 124, '1.585 × 1.893 = 3')];
  };

  F.solidtop = function (arg) {
    var s = '', D = Math.PI / 180, P = function (n, R, x, y, o) { return many(n, function (k) { var t = (90 + (o || 0) + 360 * k / n) * D; return K.r(x + R * Math.cos(t)) + ',' + K.r(y - R * Math.sin(t)) + ';'; }).split(';').filter(Boolean).map(function (q) { return q.split(',').map(Number); }); };
    if (arg === 'pyramid') {
      var p = P(7, 66, 90, 78); s += pa(poly(p) + 'Z', 'c1', 3, 'fill') + p.map(function (q) { return ln(q[0], q[1], 90, 78, 'c2', 2.6); }).join('') + p.map(function (q) { return ci(q[0], q[1], 4.5, 'ink'); }).join('') + ci(90, 78, 5.5, 'ink');
      return [420, 156, s + tx(190, 48, '8 vertices: 7 around and the tip') + tx(190, 76, '7 edges around the base', { b: 1, c: 'c1' }) + tx(190, 96, '7 edges up to the tip', { b: 1, c: 'c2' }) + tx(190, 122, '7 + 7 = 14', { b: 1, z: 16 })];
    }
    if (arg === 'icosa') {
      var o = P(6, 70, 90, 82), i = P(3, 41, 90, 82, 0), e = function (a, b) { return ln(a[0], a[1], b[0], b[1], 'c1', 2.4); };
      s += pa(poly(o) + 'Z', 'c1', 3, 'fill') + pa(poly(i) + 'Z', 'c1', 2.6, 'l1') + i.map(function (q, k) { return [0, 1, 5].map(function (d) { return e(q, o[(2 * k + d) % 6]); }).join(''); }).join('') + o.concat(i).map(function (q) { return ci(q[0], q[1], 4, 'ink'); }).join('');
      return [420, 164, s + tx(190, 44, '20 triangles × 3 sides = 60') + tx(190, 64, 'two triangles share each edge:') + tx(190, 84, '60/2 = 30 edges', { b: 1 }) + tx(190, 114, 'V = 2 + 30 − 20 = 12', { b: 1, c: 'c2', z: 15 }) + mt(90, 162, '')];
    }
    var top = P(13, 62, 100, 50).map(function (q) { return [q[0], 50 + (q[1] - 50) * 0.42]; }), bot = top.map(function (q) { return [q[0], q[1] + 66]; });
    s += pa(poly(bot) + 'Z', 'c1', 2, 'none', '4 4') + top.map(function (q, k) { return ln(q[0], q[1], bot[k][0], bot[k][1], q[1] > 48 ? 'c1' : S, q[1] > 48 ? 2 : 1.2, q[1] > 48 ? '' : '4 4'); }).join('') + pa(poly(top) + 'Z', 'c1', 2.8, 'l1') + top.concat(bot).map(function (q) { return ci(q[0], q[1], 3.6, 'c2'); }).join('');
    return [420, 152, s + tx(190, 44, '15 faces: 2 bases') + tx(190, 62, 'and 13 sides') + tx(190, 90, 'so each base has 13 corners') + tx(190, 118, '13 + 13 = 26', { b: 1, c: 'c2', z: 16 })];
  };

  F.quadpoint = function (arg) {
    var sn = arg === 'sine', u = sn ? 24 : 4.6, a = sn ? -4 : -7, b = sn ? 3 : 24, g = axes(150, 132, u, sn ? -5.4 : -26, sn ? 3 : 16, sn ? -0.6 : -3, sn ? 4.7 : 26), s = g.s, X = g.X(a), Y = g.Y(b);
    s += ln(X, Y, X, g.Y(0), 'c3', 2.6) + ln(g.X(0), g.Y(0), X, g.Y(0), 'c2', 3) + ln(g.X(0), g.Y(0), X, Y, 'c1', 3) + ci(X, Y, 5, 'ink') + tx(X - 9, (Y + g.Y(0)) / 2 + 5, String(b), { a: 'e', b: 1, c: 'c3', z: 15 }) + mb((X + g.X(0)) / 2, g.Y(0) + 17, a < 0 ? '−' + -a : a, 'c2', 15) + tx(sn ? (X + g.X(0)) / 2 + 6 : X + 11, sn ? (Y + g.Y(0)) / 2 - 8 : Y + 20, String(Math.hypot(a, b)), { b: 1, c: 'c1', z: 15 }) + arc(g.X(0), g.Y(0), sn ? 26 : 22, 0, Math.atan2(b, a) * 180 / Math.PI, 'c4', 2.2);
    return [420, 156, s + (sn ? tx(256, 60, 'sine = 3/5', { b: 1, c: 'c3', z: 14 }) + tx(256, 82, 'cosine = −4/5', { b: 1, c: 'c2', z: 14 }) + tx(256, 108, 'tangent = −3/4', { b: 1, z: 16 }) : tx(256, 50, 'sine = 24/25', { c: 'c3', z: 14 }) + tx(256, 74, 'cosine = −7/25', { b: 1, c: 'c2', z: 16 }) + tx(256, 98, 'tangent = −24/7', { z: 14 }))];
  };

  F.quadsigns = function () {
    var s = ''; [['II', -1, 1], ['I', 1, 1], ['III', -1, -1], ['IV', 1, -1]].forEach(function (q, k) {
      var x = 60 + (k % 2) * 152, y = 6 + Math.floor(k / 2) * 80, hit = q[0] === 'III', sg = function (v) { return v > 0 ? '+' : '−'; };
      s += bx(x, y, 148, 76, hit ? 'l2' : 'fill', hit ? 'c2' : null, 2.6, 4) + tx(x + 20, y + 32, q[0], { a: 'm', b: 1, z: 16, serif: 1, c: hit ? 'c2' : 'ink' }) + tx(x + 44, y + 23, 'sine ' + sg(q[2]), {}) + tx(x + 44, y + 42, 'cosine ' + sg(q[1]), { b: q[1] < 0, c: q[1] < 0 ? 'c2' : 'ink' }) + tx(x + 44, y + 61, 'tangent ' + sg(q[1] * q[2]), { b: q[1] * q[2] > 0, c: q[1] * q[2] > 0 ? 'c3' : 'ink' });
    });
    return [420, 168, s + ln(210, 2, 210, 166, 'ink', 1.8) + ln(56, 84, 364, 84, 'ink', 1.8)];
  };

  F.slantgraph = function (arg) {
    var q = { a: { f: function (x) { return (x * x + 7 * x) / (x + 2); }, l: function (x) { return x + 5; }, v: -2, x: [-16, 14], y: [-16, 22], t: 'y = x + 5' }, b: { f: function (x) { return (4 * x * x - 10 * x) / (2 * x + 1); }, l: function (x) { return 2 * x - 6; }, v: -0.5, x: [-6, 9], y: [-24, 14], t: 'y = 2x − 6' }, c: { f: function (x) { return (x * x + 1) / (x - 4); }, l: function (x) { return x + 4; }, v: 4, x: [-14, 22], y: [-16, 32], t: 'y = x + 4' } }[arg];
    var L = 20, T = 8, W = 270, H = 140, X = function (x) { return L + (x - q.x[0]) * W / (q.x[1] - q.x[0]); }, Y = function (y) { return T + (q.y[1] - y) * H / (q.y[1] - q.y[0]); }, one = function (a, b) { var p = [], k, x; for (k = 0; k <= 160; k++) { x = a + (b - a) * k / 160; if (Math.abs(q.f(x)) < 60) p.push([X(x), Y(q.f(x))]); } return pa(poly(p), 'c1', 2.8); };
    var s = clip(L, T, W, H, ln(X(0), T, X(0), T + H, S, 1.3) + ln(L, Y(0), L + W, Y(0), S, 1.3) + ln(X(q.x[0]), Y(q.l(q.x[0])), X(q.x[1]), Y(q.l(q.x[1])), 'c2', 2.4, '7 5') + ln(X(q.v), T, X(q.v), T + H, 'ink', 1.4, '3 5') + one(q.x[0], q.v - 0.02) + one(q.v + 0.02, q.x[1])) + bx(L, T, W, H, 'none', 'grid', 1.4);
    return [420, 156, s + tx(302, 42, q.t, { b: 1, c: 'c2', z: 16 }) + tx(302, 60, 'the slant asymptote', { c: 'c2', z: 12 }) + tx(302, 96, 'x = ' + (q.v < 0 ? '−' : '') + (Math.abs(q.v) === 0.5 ? '1/2' : Math.abs(q.v)), { b: 1, z: 14 }) + tx(302, 113, 'the vertical one', { z: 12 })];
  };

  /* ---------- Earth and space: fixed colours for rock, sky and sea, with a dark line ---------- */
  var INK = '#26323d', SAND = '#e9cf9a', SHALE = '#a9b2bb', LIME = '#d3dbc0', GRAN = '#e3b7a5', BAS = '#5b6470', NIGHT = '#10182b', SUN = '#f6c945';

  F.remnants = function (arg) {
    var s = '', X = function (m) { return 26 + m * 112; }, sun = arg === 'sun', m = sun ? 0.54 : 1.8;
    s += bx(X(0), 58, X(1.4) - X(0), 40, sun ? 'l1' : 'fill', sun ? 'c1' : S, sun ? 2.4 : 1.4) + bx(X(1.4), 58, X(2.4) - X(1.4), 40, sun ? 'fill' : 'l1', sun ? S : 'c1', sun ? 1.4 : 2.4) + bx(X(2.4), 58, X(3.3) - X(2.4), 40, 'fill', S, 1.4);
    s += mb(X(0.7), 83, 'white dwarf', sun ? 'c1' : 'ink') + mb(X(1.9), 83, 'neutron star', sun ? 'ink' : 'c1') + mb(X(2.85), 83, 'black hole') + [0, 1, 2, 3].map(function (k) { return ln(X(k), 98, X(k), 104, 'ink', 1.5) + mt(X(k), 118, String(k)); }).join('') + ln(X(1.4), 52, X(1.4), 104, 'ink', 2.4) + mt(X(1.4), 118, '1.4', null, 12);
    s += ar(X(m), 26, X(m), 54, 'c2', 3) + mb(X(m), 18, sun ? 'the Sun: about half' : 'this core: 1.8', 'c2');
    return [420, 142, s + mt(210, 138, 'mass of the core that is left, in masses of the Sun')];
  };

  F.moonclockday = function () {
    var s = '', C = 74, W = 62, y0 = 40;
    ['rises', 'highest', 'sets'].forEach(function (t, k) { s += mb(166 + k * 84, 24, t); });
    [['new', ['6 am', 'noon', '6 pm']], ['first quarter', ['noon', '6 pm', 'midnight']], ['full', ['6 pm', 'midnight', '6 am']], ['third quarter', ['midnight', '6 am', 'noon']]].forEach(function (q, k) {
      var y = y0 + k * 30, hit = k === 3; if (hit) s += bx(6, y - 5, 372, 27, 'l2', 'c2', 2.2, 5);
      s += tx(112, y + 13, q[0], { a: 'e', b: hit, c: hit ? 'c2' : 'ink' }) + q[1].map(function (t, j) { return tx(166 + j * 84, y + 13, t, { a: 'm', b: hit && j === 1, c: hit ? 'c2' : 'ink' }); }).join('');
    });
    return [420, 164, s];
  };

  F.tidemonth = function () {
    var g = plot({ at: [50, 24, 350, 92], x: [0, 29.5], y: [0, 1.15], grid: false, xt: [[0, '0'], [7.4, '7'], [14.8, '15'], [22.1, '22'], [29.5, '29.5']], xl: 'days', yl: 'tidal range' }), s = g.s;
    s += g.f(function (t) { return 0.7 + 0.3 * Math.cos(4 * Math.PI * t / 29.5); }, 0, 29.5, 'c1', 3);
    [['new', 0, 1], ['first quarter', 7.375, 0], ['full', 14.75, 1], ['third quarter', 22.125, 0], ['new', 29.5, 1]].forEach(function (q, k) { s += g.dot(q[1], q[2] ? 1 : 0.4, q[2] ? 'c2' : 'c3', 5.5) + tx(g.X(q[1]), 14, q[0], { a: k === 0 ? 's' : k === 4 ? 'e' : 'm', z: 11.5 }); });
    s += ar(g.X(0.4), g.Y(0.16), g.X(7.1), g.Y(0.16), 'ink', 2, { both: 1 }) + mb(g.X(3.7), g.Y(0.27), 'a week') + mb(g.X(14.75), g.Y(0.62), 'spring tide', 'c2') + mb(g.X(22.1), g.Y(0.2), 'neap tide', 'c3');
    return [420, 152, s];
  };

  F.faultkinds = function (arg) {
    var s = '', LAY = [SAND, SHALE, LIME, GRAN];
    var blk = function (x, k, left, dy) { /* one side of a fault that leans to the right */ var o = '', j, h = 16, f = function (y) { return x + 58 + y * 0.45; }; for (j = 0; j < 4; j++) { var y = j * h, a = left ? x : f(y + dy), b = left ? f(y + dy) : x + 116, a2 = left ? x : f(y + h + dy), b2 = left ? f(y + h + dy) : x + 116; o += pa(poly([[a, 52 + y + dy], [b, 52 + y + dy], [b2, 52 + y + h + dy], [a2, 52 + y + h + dy]]) + 'Z', INK, 1.1, LAY[j]); } return o; };
    [['Normal', 'pulled apart', 'normal'], ['Reverse', 'pushed together', 'reverse'], ['Strike-slip', 'sliding past', 'strike']].forEach(function (q, k) {
      var x = 10 + k * 140, hit = q[2] === arg, c = hit ? 'c2' : 'ink';
      if (hit) s += bx(x - 6, 2, 130, 158, 'none', 'c2', 2.4, 8);
      s += mb(x + 58, 18, q[0], c, 14);
      if (k < 2) { var d = k ? -12 : 12; s += blk(x, k, 1, 0) + blk(x, k, 0, d) + ln(x + 58 - 9, 32, x + 58 + 34, 128, 'c2', 2.6) + ar(x + 96, k ? 66 : 74, x + 96, k ? 48 : 92, INK, 2.4); s += k ? ar(x, 140, x + 34, 140, 'c1', 3) + ar(x + 116, 140, x + 82, 140, 'c1', 3) : ar(x + 34, 140, x, 140, 'c1', 3) + ar(x + 82, 140, x + 116, 140, 'c1', 3); }
      else { s += bx(x, 44, 56, 78, LIME, INK, 1.1) + bx(x + 60, 44, 56, 78, LIME, INK, 1.1) + bx(x, 88, 56, 9, '#5da0d6', INK, 1) + bx(x + 60, 64, 56, 9, '#5da0d6', INK, 1) + ln(x + 58, 34, x + 58, 128, 'c2', 2.8) + ar(x + 28, 56, x + 28, 82, INK, 2.4) + ar(x + 88, 108, x + 88, 82, INK, 2.4) + mt(x + 58, 143, 'from above', null, 11.5); }
      s += mt(x + 58, 156, q[1], c, 12);
    });
    return [420, 164, s];
  };

  F.parallaxpair = function (arg) {
    var q = { twenty: [[1, '1 parsec', '1″', 'ink'], [20, '20 parsecs', '0.05″', 'c2']], stars: [[1 / 0.6, 'A: 1.7 parsecs', '0.6″', 'c1'], [5, 'B: 5 parsecs', '0.2″', 'c2']], ten: [[1, '1 parsec', '1″', 'ink'], [10, '10 parsecs', '0.1″', 'c2']] }[arg], far = q[1][0], s = '', Y = 66, W = 300, H = 40;
    var X = function (d) { var z = arg === 'stars' ? d / far : [0.3, 1][q.map(function (r) { return r[0]; }).indexOf(d)]; return 44 + W * z; };
    s += ci(44, Y, 10, SUN, '#a8741a', 1.6) + ln(44, Y - H, 44, Y + H, 'ink', 1.6) + ci(44, Y - H, 5, 'c1') + ci(44, Y + H, 5, 'c1') + tx(8, Y - H - 9, 'January') + tx(8, Y + H + 19, 'July');
    q.forEach(function (r, k) { var x = X(r[0]), a = Math.atan2(H, x - 44) * 180 / Math.PI; s += ln(44, Y - H, x, Y, r[3], 1.8) + ln(44, Y + H, x, Y, r[3], 1.8) + arc(x, Y, k ? 56 : 30, 180, 180 - a, r[3], 2.6) + ci(x, Y, 6.5, r[3]) + (k ? tx(x + 12, Y - 4, r[1], { b: 1, c: r[3], z: 12 }) + tx(x + 12, Y + 14, 'p = ' + r[2], { b: 1, c: r[3], z: 12 }) : ln(x, Y + 8, x, Y + 40, r[3], 1.2, '2 4') + tx(x - 8, Y + 53, r[1], { b: 1, c: r[3], z: 12 }) + tx(x - 8, Y + 69, 'p = ' + r[2], { b: 1, c: r[3], z: 12 })); });
    if (arg === 'ten') s += mb(230, 158, '10 parsecs × 3.26 = 33 light years', null, 14); else if (arg === 'twenty') s += mb(230, 158, '20 times as far: 1/20 of the angle', null, 14); else s += mb(230, 158, 'a third of the angle: 3 times as far', null, 14);
    return [440, 166, s + (arg === 'stars' ? '' : tx(434, 14, 'not to scale', { a: 'e', z: 11, c: S }))];
  };

  F.wientwo = function () {
    var B = function (T) { return function (nm) { var x = 1.4388e7 / (nm * T); return Math.pow(500 / nm, 5) / (Math.exp(x) - 1); }; }, pk = function (T) { return 2.898e6 / T; }, a = B(5800), b = B(11600), A = a(pk(5800)), C = b(pk(11600));
    var g = plot({ at: [40, 14, 260, 112], x: [0, 1200], y: [0, 1.15], grid: false, xt: [250, 500, 750, 1000], xl: 'wavelength in nm', yl: 'light' });
    var s = pa('M' + g.X(380) + ' 14V126H' + g.X(700) + 'V14z', 'none', 0, 'fill') + g.s + g.f(function (x) { return a(x) / A; }, 60, 1200, 'c5', 3) + g.f(function (x) { return b(x) / C; }, 40, 1200, 'c1', 3) + ln(g.X(500), g.Y(1), g.X(500), g.Y(0), 'c5', 1.5, '4 3') + ln(g.X(250), g.Y(1), g.X(250), g.Y(0), 'c1', 1.5, '4 3') + mt(g.X(560), 118, 'visible', null, 11.5);
    return [420, 164, s + tx(310, 48, '11,600 kelvins:', { b: 1, c: 'c1' }) + tx(310, 64, '250 nm', { b: 1, c: 'c1' }) + tx(310, 92, '5,800 kelvins:', { b: 1, c: 'c5' }) + tx(310, 108, '500 nm', { b: 1, c: 'c5' }) + tx(310, 128, 'peaks drawn alike', { z: 11, c: S })];
  };

  F.starsurface = function () {
    var k = 19, s = ci(50, 74, k, SUN, '#a8741a', 2) + ci(170, 74, 3 * k, SUN, '#a8741a', 2) + mt(50, 146, 'diameter 1') + mt(170, 146, 'diameter 3') + bx(276, 65, 18, 18, SUN, '#a8741a', 1.5) + many(9, function (j) { return bx(326 + (j % 3) * 20, 45 + Math.floor(j / 3) * 20, 18, 18, SUN, '#a8741a', 1.5); }) + mb(285, 124, '1') + mb(355, 124, '9', 'c2', 15);
    return [420, 154, s + mt(320, 146, 'surface, and light')];
  };

  F.rockpairs = function () {
    var s = '', rnd = function (k, z) { return Math.abs(Math.sin(k * 12.9898 + z * 78.233) * 43758.5453) % 1; }, tile = function (x, y, base, sp, big, salt) { var n = big ? 34 : 150, o = bx(x, y, 118, 46, base, INK, 1.4, 3); return o + clip(x + 1, y + 1, 116, 44, many(n, function (k) { var a = x + rnd(k, salt) * 118, b = y + rnd(k, salt + 3) * 46, r = big ? 5 + 4 * rnd(k, salt + 5) : 1.1; return big ? pa('M' + K.r(a - r) + ' ' + K.r(b) + 'L' + K.r(a - r * 0.2) + ' ' + K.r(b - r) + 'L' + K.r(a + r) + ' ' + K.r(b - r * 0.3) + 'L' + K.r(a + r * 0.4) + ' ' + K.r(b + r) + 'Z', INK, 0.5, sp[k % sp.length]) : ci(a, b, r, sp[k % sp.length]); })); };
    s += mb(172, 16, 'mafic') + mb(312, 16, 'felsic') + tx(100, 42, 'cooled fast,', { a: 'e' }) + tx(100, 58, 'as lava', { a: 'e' }) + tx(100, 114, 'cooled slowly,', { a: 'e' }) + tx(100, 130, 'deep down', { a: 'e' });
    s += tile(113, 24, '#5b6470', ['#39424d', '#7c8794'], 0, 1) + mb(172, 84, 'basalt') + tile(253, 24, '#d9b7ab', ['#b48876', '#efe0d8'], 0, 2) + mb(312, 84, 'rhyolite') + tile(113, 98, '#5b6470', ['#39424d', '#8f9aa6', '#2c343d', '#6f7a86'], 1, 3) + mb(172, 160, 'gabbro', 'c2') + tile(253, 98, '#e3c2b4', ['#f2ece6', '#d99f8d', '#4a4a50', '#e7d6cb'], 1, 4) + mb(312, 160, 'granite');
    return [420, 168, s + bx(109, 94, 126, 72, 'none', 'c2', 2.6, 5)];
  };

  F.crosscut = function (arg) {
    var s = '', x = 14, w = 236, lay = function (y, h, c) { return bx(x, y, w, h, c, INK, 1.3); }, rnd = function (k, z) { return Math.abs(Math.sin(k * 12.9898 + z * 78.233) * 43758.5453) % 1; };
    if (arg === 'dike') {
      s += lay(12, 40, SAND) + lay(52, 40, '#d9b97c') + lay(92, 40, '#efdcb4') + pa('M118 132L146 12h22L142 132z', INK, 1.6, BAS) + tx(270, 40, 'sandstone:', { b: 1 }) + tx(270, 57, 'older') + tx(270, 90, 'dike of basalt:', { b: 1, c: 'c2' }) + tx(270, 107, 'younger', { c: 'c2', b: 1 }) + ln(264, 86, 154, 76, 'c2', 1.6);
      return [420, 144, s];
    }
    if (arg === 'pebbles') {
      s += lay(12, 34, SHALE) + lay(46, 86, SAND) + many(13, function (k) { var a = x + 24 + (k % 5) * 46 + rnd(k, 2) * 14, b = 64 + Math.floor(k / 5) * 24 + rnd(k, 4) * 8, r = 8 + rnd(k, 6) * 5; return ov(a, b, r * 1.25, r, GRAN, INK, 1.3, rnd(k, 7) * 50 - 25) + ci(a - 3, b - 1, 1.5, '#7a4a3c') + ci(a + 4, b + 2, 1.5, '#4a4a50'); }) + tx(270, 56, 'conglomerate:', { b: 1 }) + tx(270, 73, 'younger') + tx(270, 104, 'granite pebbles:', { b: 1, c: 'c2' }) + tx(270, 121, 'older', { b: 1, c: 'c2' });
      return [420, 144, s];
    }
    var t = 0.42, tilt = function (dy, a, b) { var o = '', j, C = [SHALE, '#8d98a3', '#bcc4cb', '#98a3ad', SHALE, '#8d98a3']; for (j = -2; j < 6; j++) { var y1 = 44 + j * 24 + dy; o += pa(poly([[a, y1 + (a - x) * t], [b, y1 + (b - x) * t], [b, y1 + 24 + (b - x) * t], [a, y1 + 24 + (a - x) * t]]) + 'Z', INK, 1.1, C[(j + 2) % 6]); } return o; };
    s += clip(x, 46, w, 100, bx(x, 46, w, 100, SHALE) + clip(x, 46, 130, 100, tilt(0, x, x + 130)) + clip(x + 130, 46, w - 130, 100, tilt(22, x + 130, x + w)) + ln(x + 130, 46, x + 130, 146, '#c2410c', 4)) + bx(x, 46, w, 100, 'none', INK, 1.3) + lay(14, 32, SAND);
    return [420, 156, s + tx(270, 34, '2: sandstone, youngest', { b: 1, z: 12 }) + tx(270, 76, '1: fault', { b: 1, c: 'c2', z: 12 }) + ln(264, 72, 148, 76, 'c2', 1.6) + tx(270, 124, '3: shale, oldest', { b: 1, z: 12 })];
  };

  F.aperturepair = function (arg) {
    var s = '', R, r;
    if (arg === 'light') {
      r = 34; R = r * Math.SQRT2; s += ci(70, 70, r, 'l1', 'c1', 2.6) + ci(196, 70, R, 'l2', 'c2', 2.6) + ar(70 - r, 70, 70 + r, 70, 'c1', 2, { both: 1 }) + ar(196 - R, 70, 196 + R, 70, 'c2', 2, { both: 1 }) + mb(70, 62, '1', 'c1', 15) + mb(196, 62, '√2 = 1.41', 'c2', 15) + mt(70, 142, 'telescope B') + mt(196, 142, 'telescope A') + tx(268, 62, 'light: (√2)^2 = 2 times', { b: 1, c: 'c2' }) + tx(268, 82, 'width: 1.41 times');
      return [420, 150, s];
    }
    var spot = function (x, w, q) { var o = ci(x, 72, 52, NIGHT), k, j; for (k = -1; k < 2; k += 2) for (j = 4; j > 0; j--) o += ci(x + k * q, 72, w * j / 4, '#ffffff').replace('/>', ' opacity="' + (0.16 + (4 - j) * 0.16) + '"/>'); return o; };
    s += spot(70, 33, 13) + spot(200, 11, 13) + mb(70, 142, 'telescope B: D') + mb(200, 142, 'telescope A: 3D', 'c2') + tx(276, 56, 'the spot of a star') + tx(276, 73, 'is λ/D wide:') + tx(276, 98, '1/3 as wide', { b: 1, c: 'c2', z: 15 });
    return [420, 150, s];
  };

  F.seismogram = function () {
    var p = [], x, t, a; for (x = 10; x <= 410; x += 1) { t = x; a = t < 90 ? 0.6 : t < 190 ? 8 * Math.exp(-(t - 90) / 70) + 1.5 : t < 270 ? 20 * Math.exp(-(t - 190) / 60) + 3 : 40 * Math.exp(-Math.pow((t - 318) / 40, 2)) + 5; p.push([x, 78 + a * Math.sin(t < 190 ? t * 0.9 : t < 270 ? t * 0.55 : t * 0.36)]); }
    var s = pa(poly(p), 'ink', 1.6); [['P: first', 90, 'c1'], ['S: second', 190, 'c3'], ['surface waves: last', 276, 'c2']].forEach(function (q) { s += ln(q[1], 26, q[1], 126, q[2], 2, '5 4') + tx(q[1] + 4, 22, q[0], { b: 1, c: q[2] }); });
    return [420, 146, s + ar(300, 138, 400, 138, S, 1.8) + tx(292, 142, 'time', { a: 'e' })];
  };

  F.shadowzone = function (arg) {
    var X = 112, Y = 88, R = 78, Rc = 42, Ri = 15, D = Math.PI / 180, P = function (a, r) { return [X + (r || R) * Math.sin(a * D), Y - (r || R) * Math.cos(a * D)]; }, s = ci(X, Y, R, '#e8b48f', INK, 1.6) + ci(X, Y, Rc, '#f6a13a', INK, 1.4) + ci(X, Y, Ri, '#ffe08a', INK, 1.2), both = arg === 'both';
    var zone = function (a, b, c, w, r) { var A = P(a, r), B = P(b, r); return pa('M' + K.r(A[0]) + ' ' + K.r(A[1]) + 'A' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + K.r(B[0]) + ' ' + K.r(B[1]), c, w); };
    /* mantle rays curve up; one ray just touches the core */
    [40, 72, 103].forEach(function (d) { [1, -1].forEach(function (z) { var e = P(d * z), m = P(d * z / 2, R * Math.cos(d / 2 * D) * 0.9); s += pa('M' + X + ' ' + (Y - R) + 'Q' + K.r(m[0]) + ' ' + K.r(m[1]) + ' ' + K.r(e[0]) + ' ' + K.r(e[1]), INK, 1.5); }); });
    if (both) [1, -1].forEach(function (z) { s += pa('M' + X + ' ' + (Y - R) + 'L' + (X + z * 16) + ' ' + (Y - 38.8) + 'L' + (X + z * 14) + ' ' + (Y + 39.6) + 'L' + K.r(P(z * 168)[0]) + ' ' + K.r(P(z * 168)[1]), '#0f5fa0', 2); });
    s += ci(X, Y - R, 5, '#c2410c') + zone(104, 256, 'c2', 6, R + 7);
    if (both) s += zone(104, 140, 'c1', 5, R + 15) + zone(220, 256, 'c1', 5, R + 15);
    s += tx(228, 28, 'earthquake at the top') + tx(228, 62, 'no S waves arrive:', { b: 1, c: 'c2' }) + tx(228, 78, 'beyond 104°', { c: 'c2' });
    s += both ? tx(228, 104, 'no P waves arrive:', { b: 1, c: 'c1' }) + tx(228, 120, 'from 104° to 140°', { c: 'c1' }) + tx(228, 146, 'P waves bend in the liquid') : tx(228, 106, 'the liquid outer core') + tx(228, 122, 'stops them');
    return [420, 190, s];
  };

  /* ---------- energy ---------- */

  F.mesophases = function (arg) {
    var s = '', rnd = function (k, z) { return Math.abs(Math.sin(k * 12.9898 + z * 78.233) * 43758.5453) % 1; }, rod = function (x, y, a, c, L) { a *= Math.PI / 180; L = L || 9; return ln(x - L * Math.cos(a), y - L * Math.sin(a), x + L * Math.cos(a), y + L * Math.sin(a), c, 4); };
    [['smectic', 'direction', 'and layers'], ['nematic', 'direction,', 'no layers'], ['cholesteric', 'direction', 'that turns'], ['isotropic', 'no direction', '']].forEach(function (q, k) {
      var x = 8 + k * 103, hit = q[0] === arg, c = hit ? 'c2' : 'c1', b = '';
      if (!k) b = many(3, function (j) { return ln(x + 2, 47.5 + j * 27, x + 93, 47.5 + j * 27, S, 1.2, '3 4'); }) + many(20, function (j) { return rod(x + 12 + (j % 5) * 18, 34 + Math.floor(j / 5) * 27, 90 + (rnd(j, 1) - 0.5) * 8, c); });
      if (k === 1) b = many(20, function (j) { return rod(x + 12 + (j % 5) * 18, 32 + Math.floor(j / 5) * 25 + (rnd(j, 2) - 0.5) * 22 + (j % 2) * 8, 90 + (rnd(j, 1) - 0.5) * 14, c); });
      if (k === 2) b = many(6, function (r) { var w = Math.abs(Math.cos(r * 36 * Math.PI / 180)); return many(4, function (j) { return w < 0.12 ? ci(x + 14 + j * 22, 28 + r * 17, 2.6, c) : rod(x + 14 + j * 22, 28 + r * 17, 0, c, 9 * w); }); });
      if (k === 3) b = many(20, function (j) { return rod(x + 14 + (j % 5) * 17.5, 34 + Math.floor(j / 5) * 25, rnd(j, 5) * 180, c); });
      s += clip(x, 14, 95, 112, b) + bx(x, 14, 95, 112, 'none', hit ? 'c2' : S, hit ? 2.8 : 1.3, 5) + mb(x + 47, 142, q[0], hit ? 'c2' : 'ink') + mt(x + 47, 157, q[1], null, 11.5) + mt(x + 47, 170, q[2], null, 11.5);
    });
    return [420, 176, s];
  };

  F.supercurve = function () {
    var g = plot({ at: [48, 12, 236, 108], x: [0, 8], y: [0, 1.1], grid: false, xt: [2, 4, 6, 8], xl: 'temperature in kelvins', yl: 'resistance' }), s = g.s;
    s += g.p([[0, 0.24], [2, 0.245], [4, 0.27], [6, 0.32], [8, 0.4]], S, 2.6) + g.p([[8, 0.98], [4.2, 0.8]], 'c2', 3.2) + g.p([[4.2, 0.8], [4.2, 0], [0, 0]], 'c2', 3.6);
    return [420, 158, s + tx(g.X(4.2) + 8, g.Y(0.56), 'gone at 4.2 K', { b: 1, c: 'c2' }) + tx(292, g.Y(0.98) + 4, 'mercury', { b: 1, c: 'c2' }) + tx(292, g.Y(0.4) + 4, 'a normal metal') + mb(g.X(2), g.Y(0.07), '0 ohms', 'c2')];
  };

  F.londondepth = function () {
    var g = plot({ at: [40, 14, 280, 104], x: [-160, 400], y: [0, 1.15], grid: false, xt: [[0, '0'], [100, '100'], [200, '200'], [300, '300']], xl: 'depth in nanometers', yl: 'magnetic field' }), s = bx(g.X(0), 14, g.X(400) - g.X(0), 104, 'l1') + g.s + g.p([[-160, 1], [0, 1]], 'c2', 3.2) + g.f(function (x) { return Math.exp(-x / 100); }, 0, 400, 'c2', 3.2) + ln(g.X(0), 14, g.X(0), 118, 'ink', 2) + ln(g.X(100), g.Y(Math.exp(-1)), g.X(100), g.Y(0), 'ink', 1.6, '4 3') + g.dot(100, Math.exp(-1), 'ink', 4.5);
    return [420, 158, s + mt(g.X(-80), 52, 'outside') + mt(g.X(240), 34, 'inside the') + mt(g.X(240), 49, 'superconductor') + tx(g.X(100) + 8, g.Y(0.4), 'London depth', { b: 1 }) + tx(328, 60, 'the field', { b: 1, c: 'c2' }) + tx(328, 76, 'fades away', { c: 'c2', b: 1 })];
  };

  F.floatmagnet = function () {
    var s = '', mag = function (x, y) { return bx(x - 22, y - 9, 22, 18, '#dc2626', INK, 1.3) + bx(x, y - 9, 22, 18, '#cbd5e1', INK, 1.3); };
    [['cold', 104, 1], ['too warm', 312, 0]].forEach(function (q) {
      var x = q[1], y = q[2] ? 46 : 92; s += mb(x, 16, q[0], q[2] ? 'c1' : 'c2', 14) + bx(x - 62, 102, 124, 20, q[2] ? 'l1' : 'l2', q[2] ? 'c1' : 'c2', 2.2, 4);
      if (q[2]) s += [1, 2].map(function (k) { return pa('M' + (x - 24 - k * 4) + ' ' + y + 'C' + (x - 60 - k * 14) + ' ' + (y + 30 + k * 7) + ' ' + (x - 40) + ' ' + (98 - k * 4 + 2) + ' ' + x + ' ' + (98 - k * 4 + 2) + 'S' + (x + 60 + k * 14) + ' ' + (y + 30 + k * 7) + ' ' + (x + 24 + k * 4) + ' ' + y, S, 1.7); }).join('');
      else s += [1, 2, 3].map(function (k) { return pa('M' + (x - 24) + ' ' + y + 'C' + (x - 30 - k * 22) + ' ' + (y + 14 + k * 10) + ' ' + (x - 24) + ' ' + (y + 22 + k * 12) + ' ' + x + ' ' + (y + 22 + k * 12) + 'S' + (x + 30 + k * 22) + ' ' + (y + 14 + k * 10) + ' ' + (x + 24) + ' ' + y, S, 1.7); }).join('');
      s += mag(x, y);
    });
    return [420, 172, s + mt(104, 150, 'field kept out: it floats') + mt(312, 168, 'field goes through: it lies there')];
  };

  F.neutronpaths = function (arg) {
    var s = ci(46, 84, 26, 'l5', 'c5', 2.4) + mb(46, 80, 'fission', 'c5', 11.5) + mt(46, 94, '2 or 3 n', null, 10.5), rows = [['critical', 34, 'c1', 'splits another nucleus', 'exactly 1: critical'], ['rods', 84, 'c2', 'taken by a control rod', 'rods farther in: more'], ['out', 134, 'soft', 'leaks out, or is taken', 'by something else']];
    rows.forEach(function (q, k) { var hit = q[0] === arg || (arg === 'moderator' && !k), c = hit ? q[2] : 'soft'; s += ar(76, 84 + (k - 1) * 14, 170, q[1], c, hit ? 3.4 : 2) + bx(176, q[1] - 21, 238, 42, hit ? 'l' + (q[2] === 'c1' ? 1 : 2) : 'none', hit ? q[2] : 'grid', hit ? 2.4 : 1.5, 6) + tx(188, q[1] - 3, q[3], { b: hit, c: hit ? q[2] : 'ink' }) + tx(188, q[1] + 13, arg === 'moderator' && !k ? 'only after it has been slowed' : q[4], {}); });
    if (arg === 'moderator') s += bx(112, 40, 34, 34, 'l3', 'c3', 2.2, 5) + mb(129, 56, 'heavy', 'c3', 10) + mb(129, 68, 'water', 'c3', 10) + tx(129, 32, 'slowed', { a: 'm', b: 1, c: 'c3', z: 12 });
    return [420, 162, s];
  };

  F.dtfusion = function () {
    var a = 14, s = nucleus(50, 62, 1, 1, a) + mt(98, 68, '+', null, 20) + nucleus(146, 62, 1, 2, a) + ar(196, 62, 238, 62, 'ink', 2.6) + nucleus(286, 62, 2, 2, a) + mt(336, 68, '+', null, 20) + ci(376, 62, a, 'l1', 'c1', 1.5);
    s += mb(50, 112, 'deuterium') + mb(146, 112, 'tritium') + mb(286, 112, 'helium-4') + mb(376, 112, 'neutron', 'c1') + mt(50, 129, '1 p, 1 n') + mt(146, 129, '1 p, 2 n') + mt(286, 129, '2 p, 2 n') + mt(376, 129, '1 n', 'c1');
    return [420, 138, s];
  };

  F.coulombhill = function () {
    var g = plot({ at: [44, 10, 240, 128], x: [0, 10], y: [-0.7, 1.15], grid: false, xl: 'distance between the nuclei', yl: 'energy' }), s = g.s + ln(g.X(0), g.Y(0), g.X(10), g.Y(0), 'grid', 1.5), h = function (x) { return x < 1.6 ? -0.62 : x < 2.1 ? -0.62 + (x - 1.6) / 0.5 * 1.62 : 2.1 / x; };
    s += g.f(h, 0.2, 10, 'ink', 3) + ci(g.X(8.2), g.Y(0.45), 7, 'c1') + ar(g.X(7.8), g.Y(0.45), g.X(5.0), g.Y(0.45), 'c1', 2.6) + ar(g.X(5.0), g.Y(0.62), g.X(7.4), g.Y(0.62), 'c1', 2, {}) + ci(g.X(9.2), g.Y(1.06), 7, 'c2') + pa('M' + g.X(8.8) + ' ' + g.Y(1.06) + 'H' + g.X(2.2) + 'Q' + g.X(0.9) + ' ' + g.Y(1.0) + ' ' + g.X(0.9) + ' ' + g.Y(-0.42), 'c2', 2.6) + K.head(g.X(0.9), g.Y(-0.5), Math.PI / 2, 'c2', 8);
    return [420, 166, s + tx(292, g.Y(1.06) + 4, 'hot: they fuse', { b: 1, c: 'c2' }) + tx(292, g.Y(0.5) + 4, 'too cool:', { b: 1, c: 'c1' }) + tx(292, g.Y(0.5) + 20, 'turned back', { c: 'c1', b: 1 })];
  };

  F.liionflow = function (arg) {
    var s = '', hit = function (n) { return arg === n; }, an = hit('anode') || hit('graphite');
    s += bx(52, 58, 296, 86, 'none', S, 2, 6) + bx(54, 60, 92, 82, an ? 'l2' : 'fill') + bx(254, 60, 92, 82, hit('cathode') ? 'l1' : 'fill') + many(6, function (k) { return ln(62, 68 + k * 13, 138, 68 + k * 13, hit('graphite') ? 'c2' : 'ink', hit('graphite') ? 3.4 : 2); }) + many(4, function (k) { return bx(262, 66 + k * 19, 76, 11, 'soft', null, 0, 2); });
    s += [[82, 74.5], [118, 87.5], [96, 113.5]].map(function (p) { return ci(p[0], p[1], 5, 'c3'); }).join('') + [[166, 84], [200, 108], [222, 84]].map(function (p) { return ci(p[0], p[1], 5, 'c3'); }).join('') + ar(172, 96, 232, 96, 'c3', 3) + mb(200, 132, 'Li^+', 'c3') + ln(200, 60, 200, 74, S, 1.4, '3 3');
    s += pa('M100 58V28H300V58', 'ink', 2.2) + ar(128, 20, 182, 20, 'c4', 2.8) + mb(155, 12, 'electrons', 'c4', 12) + ci(226, 28, 11, 'l5', 'c5', 2.2) + ln(219, 21, 233, 35, 'c5', 1.8) + ln(219, 35, 233, 21, 'c5', 1.8);
    s += mb(100, 160, 'anode: graphite', an ? 'c2' : 'ink') + mb(300, 160, 'cathode', hit('cathode') ? 'c1' : 'ink') + mt(100, 176, 'oxidation') + mt(300, 176, 'reduction');
    return [420, 184, s];
  };

  F.dopes = function (arg) {
    var s = '', one = function (x, t, extra, hit) { var o = '', i, j, d = 38, c = extra > 0 ? 'c1' : 'c2'; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) { var X = x + i * d, Y = 32 + j * d; if (i < 2) o += (extra < 0 && i === 1 && j === 1 ? ci(X + 15, Y, 2.6, 'ink') + ci(X + 24, Y, 4, 'paper', 'c2', 2) : ci(X + 15, Y, 2.6, 'ink') + ci(X + 23, Y, 2.6, 'ink')); if (j < 2) o += ci(X, Y + 15, 2.6, 'ink') + ci(X, Y + 23, 2.6, 'ink'); } for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) o += i === 1 && j === 1 ? ci(x + d, 32 + d, 11, 'l' + c[1], c, 2.2) + mb(x + d, 32 + d + 5, t, c, 13) : ci(x + i * d, 32 + j * d, 10, 'fill', S, 1.3) + mt(x + i * d, 32 + j * d + 4, 'Si', null, 11); if (extra > 0) o += ci(x + d + 20, 32 + d - 18, 5, 'c1') + tx(x + d + 27, 32 + d - 21, '−', { b: 1, c: 'c1' }); return o + (hit ? bx(x - 18, 12, 112, 150, 'none', c, 2.6, 8) : ''); };
    s += one(30, 'B', -1, arg === 'boron') + one(236, 'P', 1, arg === 'phosphorus') + mb(68, 140, 'boron: 3', 'c2') + mb(68, 155, 'p-type', 'c2') + mb(274, 140, 'phosphorus: 5', 'c1') + mb(274, 155, 'n-type', 'c1');
    s += tx(130, 66, 'an electron', {}) + tx(130, 82, 'is missing:') + tx(130, 98, 'a hole', { b: 1, c: 'c2' }) + tx(338, 66, 'one electron') + tx(338, 82, 'too many,') + tx(338, 98, 'free to move', { b: 1, c: 'c1' });
    return [420, 168, s];
  };

  F.diode = function () {
    var s = '';
    [['+ on the p-type side', 1], ['+ on the n-type side', 0]].forEach(function (q, k) {
      var y = 40 + k * 82, on = q[1], x = 60; s += tx(x, y - 22, q[0], { b: 1 }) + bx(x, y - 14, 90, 40, 'l2', 'c2', 1.8) + bx(x + 90, y - 14, 90, 40, 'l1', 'c1', 1.8) + (on ? '' : bx(x + 56, y - 14, 68, 40, 'paper', S, 1.4));
      s += [0, 1, 2].map(function (j) { var a = x + (on ? 22 + j * 26 : 12 + j * 16), b = x + 180 - (on ? 22 + j * 26 : 12 + j * 16); return ci(a, y - 2 + (j % 2) * 14, 5, 'paper', 'c2', 2.2) + ci(b, y - 2 + (j % 2) * 14, 5, 'c1'); }).join('');
      s += tx(x - 10, y + 11, on ? '+' : '−', { a: 'e', b: 1, z: 20 }) + tx(x + 190, y + 11, on ? '−' : '+', { b: 1, z: 20 }) + (on ? ar(x + 24, y + 19, x + 62, y + 19, 'c2', 2.2) + ar(x + 156, y + 19, x + 118, y + 19, 'c1', 2.2) : '');
      s += tx(282, y + 2, on ? 'they meet:' : 'an empty middle:', { b: 1 }) + tx(282, y + 19, on ? 'current flows' : 'no current', { b: 1, c: on ? 'c3' : 'c2' });
    });
    return [420, 164, s + ci(292, 86, 0.1, 'none')];
  };

  F.quarkbags = function (arg) {
    var s = '', T = { u: ['u', '+2/3', 'c2'], d: ['d', '−1/3', 'c1'], s: ['s', '−1/3', 'c4'] };
    [['proton', 'uud', '+1'], ['neutron', 'udd', '0'], ['sigma', 'uus', '+1']].forEach(function (q, k) { var x = 76 + k * 134, hit = q[0] === arg, o = [[-24, -16], [24, -16], [0, 24]]; s += ci(x, 74, 58, hit ? 'l5' : 'fill', hit ? 'c5' : S, hit ? 2.8 : 1.4) + q[1].split('').map(function (c, j) { var t = T[c]; return ci(x + o[j][0], 74 + o[j][1], 21, 'l' + t[2][1], t[2], 2) + mb(x + o[j][0], 74 + o[j][1] - 1, t[0], t[2], 15) + mt(x + o[j][0], 74 + o[j][1] + 13, t[1], 'ink', 10.5); }).join('') + mb(x, 150, q[0] === 'sigma' ? 'sigma plus' : q[0], hit ? 'c5' : 'ink', 14) + mb(x, 168, 'charge ' + q[2], hit ? 'c5' : 'ink'); });
    return [420, 176, s];
  };

  F.specline = function (arg) {
    var w = [['radio', 10], ['micro', 60], ['infrared', 112], ['visible', 178], ['UV', 230], ['X-rays', 282], ['gamma', 346]], hot = { uv: ['UV'], rank: ['micro', 'infrared', 'X-rays'], photon: ['UV', 'visible', 'infrared', 'radio'] }[arg], num = { rank: { micro: '3rd', infrared: '2nd', 'X-rays': '1st' } }[arg] || {}, s = '', p = [], x, ph = 0;
    for (x = 10; x <= 410; x += 0.5) { ph += 0.5 * 2 * Math.PI / (58 * Math.pow(0.075, (x - 10) / 400)); p.push([x, 34 + 18 * Math.sin(ph)]); }
    s += pa(poly(p), 'c1', 1.8); w.forEach(function (q, k) { var W = (w[k + 1] ? w[k + 1][1] : 410) - q[1], h = hot.indexOf(q[0]) >= 0, top = arg !== 'photon' || q[0] === 'UV'; s += bx(q[1], 66, W, 30, h ? (top ? 'l2' : 'l1') : 'fill', h ? (top ? 'c2' : 'c1') : S, h ? 2.4 : 1.2) + mb(q[1] + W / 2, 86, q[0], h ? (top ? 'c2' : 'c1') : 'ink', 12) + (num[q[0]] ? mb(q[1] + W / 2, 112, num[q[0]], 'c2') : ''); });
    s += arg === 'rank' ? '' : arg === 'uv' ? mt(255, 112, 'between visible and X-rays', 'c2') : mb(256, 112, 'most energy of the four', 'c2');
    return [420, 146, s + tx(10, 138, 'long waves') + ar(96, 134, 262, 134, S, 2) + tx(410, 138, 'more energy per photon', { a: 'e', z: 12 }).replace('x="410"', 'x="414"')];
  };

  F.battvscell = function () {
    var s = bx(30, 40, 130, 76, 'l1', 'c1', 3, 8) + mb(95, 66, 'fuel inside', 'c1') + mt(95, 86, 'used up:') + mt(95, 102, 'empty, or recharge') + mb(95, 24, 'battery', null, 14) + mt(95, 138, 'sealed') + mb(312, 24, 'fuel cell', null, 14) + bx(266, 40, 92, 76, 'l3', 'c3', 3, 8);
    s += ar(212, 62, 262, 62, 'c2', 3) + tx(208, 66, 'H_2', { a: 'e', b: 1, c: 'c2' }) + ar(212, 96, 262, 96, 'c1', 3) + tx(208, 100, 'O_2', { a: 'e', b: 1, c: 'c1' }) + ar(360, 78, 386, 78, 'ink', 2.6) + tx(390, 82, 'H_2O', { b: 1, z: 11.5 }) + mb(312, 74, 'runs while', 'c3') + mb(312, 90, 'it is fed', 'c3') + mt(312, 138, 'open: fuel comes in');
    return [424, 146, s];
  };

  F.sulfurphoto = function () {
    var s = ''; [['plants', 'H_2O', 'O_2 gas', 'c1', ''], ['these bacteria', 'H_2S', 'sulfur, a solid', 'c5', '']].forEach(function (q, k) { var y = 40 + k * 66; s += tx(96, y + 5, q[0], { a: 'e', b: 1 }) + box(108, y - 18, 64, 36, q[1], q[3], 15) + ar(178, y, 246, y, 'ink', 2.4) + mt(212, y - 8, 'split') + box(254, y - 18, 118, 36, q[2], q[3], 14); });
    return [420, 156, s + mt(210, 148, 'both take the electrons and hydrogen for making sugar')];
  };

  F.lightdark = function () {
    var s = box(96, 26, 96, 74, '', 'c5') + mb(144, 60, 'light', 'c5') + mb(144, 76, 'reactions', 'c5') + box(262, 26, 96, 74, '', 'c3') + mb(310, 60, 'Calvin', 'c3') + mb(310, 76, 'cycle', 'c3');
    s += ar(196, 46, 258, 46, 'c2', 2.8) + mb(227, 22, 'ATP', 'c2') + mb(227, 38, 'NADPH', 'c2') + ar(258, 82, 196, 82, S, 2.2) + mt(227, 97, 'ADP') + mt(227, 111, 'NADP^+');
    s += ar(56, 63, 92, 63, 'c1', 2.8) + tx(52, 67, 'H_2O', { a: 'e', b: 1, c: 'c1', z: 14 }) + ar(144, 104, 144, 130, 'c1', 2.8) + mb(144, 146, 'O_2', 'c1', 14) + ar(394, 63, 362, 63, 'ink', 2.4) + tx(424, 52, 'CO_2', { a: 'e', b: 1, z: 13 }) + ar(310, 104, 310, 130, 'c3', 2.8) + mb(310, 146, 'sugar', 'c3', 14);
    return [430, 154, s];
  };
})(Figs.F, Figs.k);
