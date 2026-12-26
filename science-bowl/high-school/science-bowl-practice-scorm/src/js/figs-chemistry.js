/* figs-chemistry.js: the pictures of the chemistry questions. See figs.js. */
(function (F, K) {
  'use strict';
  var ln = K.ln, pa = K.pa, ci = K.ci, ov = K.ov, bx = K.bx, tx = K.tx, tl = K.tl, ar = K.ar, qa = K.qa, arc = K.arc, smooth = K.smooth, poly = K.poly, many = K.many, plot = K.plot, bars = K.bars, wave = K.wave, mol = K.mol;
  var M = { a: 'm' }, S = 'soft';

  /* a round particle with its name on it */
  function ion(x, y, r, t, l, c, z) { return ci(x, y, r, l, c, 1.5) + tx(x, y + (z || 10) * 0.35, t, { a: 'm', z: z || 10, b: 1 }); }
  function beaker(x, y, w, h, top) { return bx(x + 1, y + top, w - 2, h - top, 'l1', null, 0, 5) + pa('M' + (x - 4) + ' ' + y + 'q4 0 4 6v' + (h - 12) + 'q0 6 6 6h' + (w - 12) + 'q6 0 6 -6v' + (12 - h) + 'q0 -6 4 -6', S, 2); }

  F.commonion = function () {
    var s = '', one = function (x, na, cl, h, solid, t) {
      var out = beaker(x, 26, 168, 140, 22) + tx(x + 84, 14, t, { a: 'm', b: 1 });
      na.forEach(function (p) { out += ion(x + p[0], 26 + p[1], 8.5, 'Na^+', 'l4', 'c4', 8.5); });
      cl.forEach(function (p) { out += ion(x + p[0], 26 + p[1], 12, 'Cl^−', 'l3', 'c3', 9.5); });
      h.forEach(function (p) { out += ion(x + p[0], 26 + p[1], 6.5, 'H^+', 'l2', 'c2', 7.5); });
      for (var k = 0; k < solid; k++) { var cx = x + 84 + (k - (solid - 1) / 2) * 21, a = k % 2; out += ci(cx, a ? 154 : 151, a ? 7 : 11, a ? 'l4' : 'l3', a ? 'c4' : 'c3', 1.5) + ci(cx, a ? 133 : 137, a ? 11 : 7, a ? 'l3' : 'l4', a ? 'c3' : 'c4', 1.5); }
      return out;
    };
    s += one(10, [[24, 42], [104, 34], [72, 68], [146, 74]], [[56, 38], [132, 46], [30, 80], [112, 78]], [], 4, 'Saturated NaCl');
    s += ar(188, 96, 232, 96, S, 2.4) + tx(210, 84, '+ HCl', { a: 'm', b: 1, c: 'c2' });
    s += one(242, [[104, 34], [30, 62]], [[52, 38], [134, 42], [26, 88], [88, 60], [122, 76], [148, 68]], [[24, 36], [78, 34], [58, 74], [152, 92]], 6, 'More Cl^−, so more solid');
    return [420, 174, s];
  };

  F.meniscus = function () {
    var s = '', tube = function (x, c) { return pa('M' + x + ' 14V160M' + (x + 92) + ' 14V160', S, 5) + tx(x + 46, 180, c, { a: 'm', b: 1 }); };
    s += pa('M62 52C64 82 80 88 106 88S148 82 150 52V160H62z', 'c1', 2, 'l1') + tube(60, 'Water');
    s += ar(72, 98, 64, 78, 'c1', 2.4) + ar(140, 98, 148, 78, 'c1', 2.4) + tx(106, 124, 'pulled to the', M) + tx(106, 139, 'glass', M) + tx(160, 38, 'climbs', { c: 'c1' });
    s += pa('M272 110C272 78 290 68 316 68S360 78 360 110V160H272z', S, 2, 'fill') + tube(270, 'Mercury');
    s += ar(284, 104, 304, 118, 'c2', 2.4) + ar(348, 104, 328, 118, 'c2', 2.4) + tx(316, 136, 'pulled to itself', { a: 'm' }) + tx(370, 58, 'bulges', { c: 'c2' });
    s += tx(210, 110, 'glass', { a: 'm', c: S }) + ln(190, 106, 158, 106, S, 1.2) + ln(230, 106, 262, 106, S, 1.2);
    return [420, 188, s];
  };

  F.enegs = function () {
    var s = '', rows = [[['B', 2.04], ['C', 2.55], ['N', 3.04], ['O', 3.44], ['F', 3.98]], [['Al', 1.61], ['Si', 1.90], ['P', 2.19], ['S', 2.58], ['Cl', 3.16]]], hot = { N: 1, Si: 1, P: 1 };
    rows.forEach(function (row, j) { row.forEach(function (e, k) { var x = 62 + k * 62, y = 34 + j * 60; s += bx(x, y, 58, 56, hot[e[0]] ? 'l2' : 'fill', hot[e[0]] ? 'c2' : 'grid', hot[e[0]] ? 2.4 : 1.4, 4) + tx(x + 29, y + 25, e[0], { a: 'm', b: 1, z: 18 }) + tx(x + 29, y + 45, e[1].toFixed(2), { a: 'm', z: 13 }); }); });
    s += ar(62, 18, 368, 18, 'c1', 3) + tx(60, 176, 'higher to the right and higher up', { c: 'c1' }) + ar(384, 150, 384, 34, 'c1', 3);
    return [420, 182, s];
  };

  F.polar = function () {
    var s = '', dots = function (list) { return list.map(function (p) { return ci(p[0], p[1], 2.6, 'c1'); }).join(''); };
    s += ci(92, 82, 54, 'l1', 'c1', 1.8) + ci(92, 82, 8, 'c2') + tx(92, 86.5, '+', { a: 'm', b: 1, c: 'paper' }) + dots([[92, 44], [122, 58], [130, 88], [116, 114], [86, 122], [58, 106], [52, 74], [68, 50], [106, 72], [78, 94]]) + tx(92, 158, 'alone: even', M);
    s += pa('M212 82C212 52 244 36 284 38C318 40 340 58 340 82S318 124 284 126C244 128 212 112 212 82z', 'c1', 1.8, 'l1') + ci(252, 82, 8, 'c2') + tx(252, 86.5, '+', { a: 'm', b: 1, c: 'paper' });
    s += dots([[328, 72], [330, 92], [314, 58], [316, 108], [300, 74], [304, 94], [286, 52], [288, 112], [270, 66], [232, 96]]) + ci(388, 82, 15, 'l2', 'c2', 2) + tx(388, 88, '+', { a: 'm', b: 1, z: 18 });
    s += tx(226, 34, 'δ+', { a: 'm', b: 1, z: 15 }) + tx(330, 34, 'δ−', { a: 'm', b: 1, z: 15 }) + tx(280, 158, 'near a charge: pulled to one side', M);
    return [420, 166, s];
  };

  F.bondE = function () { return [420, 140, bars([['N≡N', 945, '945 kJ/mol', 'c2', 1], ['C≡N', 891, '891 kJ/mol', 'c1'], ['C≡C', 839, '839 kJ/mol', 'c1'], ['H–F', 565, '565 kJ/mol', 'c1']], { left: 60, top: 6, gap: 33, h: 22, right: 92 })]; };

  F.bp3 = function () {
    var X = function (t) { return 24 + (t + 120) * 372 / 320; }, s = ln(24, 118, 396, 118, S, 2);
    [-100, -50, 0, 50, 100, 150, 200].forEach(function (t) { s += ln(X(t), 114, X(t), 122, S, 1.5) + tx(X(t), 137, String(t).replace('-', '−'), { a: 'm', z: 11 }); });
    s += tx(210, 156, 'boiling point (°C)', M);
    s += ci(X(-89), 118, 6, 'c1') + ci(X(65), 118, 6, 'c5') + ci(X(164), 118, 6, 'c2');
    s += tx(X(-89) - 26, 18, 'Ethane', { b: 1, c: 'c1' }) + tx(X(-89) - 26, 34, '18 electrons') + tx(X(-89) - 26, 50, 'dispersion only') + ln(X(-89), 58, X(-89), 110, 'c1', 1.4);
    s += tx(X(65), 18, 'Methanol', { a: 'm', b: 1, c: 'c5' }) + tx(X(65), 34, '18 electrons', M) + tx(X(65), 50, 'and hydrogen bonds', M) + ln(X(65), 58, X(65), 110, 'c5', 1.4);
    s += tx(416, 72, 'Butanoic acid', { a: 'e', b: 1, c: 'c2' }) + tx(416, 88, '48 electrons,', { a: 'e' }) + tx(416, 103, 'hydrogen bonds', { a: 'e' });
    return [420, 162, s];
  };

  F.chelate = function () {
    var s = '', metal = function (x) { return ci(x, 84, 19, 'l5', 'c5', 2) + tx(x, 88.5, 'Cd^{2+}', { a: 'm', b: 1, z: 11.5 }); };
    var at = function (x, a, R) { a = a * Math.PI / 180; return [x + R * Math.cos(a), 84 - R * Math.sin(a)]; };
    var arm = function (x, a, t, c) { var p = at(x, a, 20), q = at(x, a, 37), m = at(x, a, 46); return ln(p[0], p[1], q[0], q[1], c, 2.6) + tx(m[0], m[1] + 4.5, t, { a: 'm', b: 1, c: c }); };
    s += metal(62) + arm(62, 90, 'N', 'c1') + ln(68, 32, 80, 22, 'ink', 1.8) + tx(82, 18, 'CH_3', { z: 11 }) + tx(62, 156, 'methylamine', M) + tx(62, 172, 'one hold', { a: 'm', b: 1 });
    s += metal(186) + arm(186, 125, 'N', 'c1') + arm(186, 55, 'N', 'c1') + pa('M164 40C168 16 204 16 208 40', 'ink', 1.8) + tx(186, 156, 'ethylenediamine', M) + tx(186, 172, 'two holds', { a: 'm', b: 1 });
    var X = 334;
    s += metal(X);
    [[120, 'N', 'c1'], [60, 'N', 'c1'], [180, 'O', 'c2'], [240, 'O', 'c2'], [0, 'O', 'c2'], [300, 'O', 'c2']].forEach(function (q) { s += arm(X, q[0], q[1], q[2]); });
    s += pa('M' + (X - 17) + ' 38C' + (X - 12) + ' 18 ' + (X + 12) + ' 18 ' + (X + 17) + ' 38', 'ink', 1.8);
    s += pa('M' + (X - 30) + ' 42C' + (X - 50) + ' 48 ' + (X - 54) + ' 62 ' + (X - 48) + ' 76M' + (X + 30) + ' 42C' + (X + 50) + ' 48 ' + (X + 54) + ' 62 ' + (X + 48) + ' 76', 'ink', 1.8);
    s += pa('M' + (X - 28) + ' 36C' + (X - 78) + ' 32 ' + (X - 84) + ' 128 ' + (X - 31) + ' 126M' + (X + 28) + ' 36C' + (X + 78) + ' 32 ' + (X + 84) + ' 128 ' + (X + 31) + ' 126', 'ink', 1.8);
    s += tx(X, 156, 'EDTA', M) + tx(X, 172, 'six holds', { a: 'm', b: 1, c: 'c2' });
    return [420, 180, s];
  };

  /* 25.0 mL of 0.100 M strong acid, 0.100 M strong base */
  function pH(v) { var d = (25 - v) * 0.1 / (25 + v), h = d / 2 + Math.sqrt(d * d / 4 + 1e-14); return -Math.log(h) / Math.LN10; }
  F.titration = function () {
    var g = plot({ at: [44, 8, 236, 134], x: [0, 50], y: [0, 14], xt: [0, 25, 50], yt: [0, 7, 14], xl: 'base added (mL)', yl: 'pH', yw: 24 }), s = '';
    s += bx(44, g.Y(10), 236, g.Y(8.2) - g.Y(10), 'l6') + g.s;
    var p = []; for (var v = 0; v <= 50; v += (v > 23.5 && v < 26.5) ? 0.02 : 0.5) p.push([v, pH(v)]);
    s += g.p(p, 'ink', 2.6) + g.dot(25, 7, 'c1', 5.5) + g.dot(25.002, 9, 'c2', 5.5);
    s += tx(290, 46, 'Endpoint', { b: 1, c: 'c2' }) + tx(290, 61, 'the colour changes') + ln(286, 48, g.X(25) + 8, g.Y(9), 'c2', 1.4);
    s += tx(290, 92, 'Equivalence point', { b: 1, c: 'c1' }) + tx(290, 107, 'moles of base =') + tx(290, 122, 'moles of acid') + ln(286, 90, g.X(25) + 8, g.Y(7) + 1, 'c1', 1.4);
    s += tx(50, g.Y(9.1) + 4, 'indicator changes', { z: 11 });
    return [420, 178, s];
  };

  F.vapor = function () { return [420, 148, bars([['with ethanol', 27.3, '27.3', 'c2', 1], ['pure water', 23.8, '23.8', 'c1'], ['with sucrose', 21.4, '21.4', 'c1'], ['with sodium chloride', 19.4, '19.4', 'c1']], { left: 148, top: 4, gap: 31, h: 21, right: 50 }) + tx(148, 142, 'vapour pressure (torr)', { c: S })]; };

  F.bondpol = function () { return [420, 148, bars([['C–C', 0, '0', 'c1'], ['C–H', 0.35, '0.35', 'c1'], ['N–H', 0.84, '0.84', 'c1'], ['F–H', 1.78, '1.78', 'c2', 1]], { left: 60, top: 4, gap: 31, h: 21, right: 60, max: 1.78 }) + tx(60, 142, 'difference in electronegativity', { c: S })]; };

  F.pisystems = function () {
    var s = '', hot = function (pts, r) { return pa(smooth(pts), 'l3', r || 26); };
    var k, ringPts = [];
    for (k = 0; k < 7; k++) { var a = (k * 60 + 30) * Math.PI / 180; ringPts.push([72 + 34 * Math.cos(a), 74 + 34 * Math.sin(a)]); }
    s += pa(poly(ringPts), 'l3', 24) + K.ring(72, 74, 34);
    s += tx(72, 146, 'benzene', { a: 'm', b: 1 }) + tx(72, 162, 'all 6 atoms', { a: 'm', c: 'c3' });
    var d = [[154, 90], [178, 60], [208, 90], [232, 60]];
    s += pa(poly(d), 'l3', 24) + mol({ a: d[0], b: d[1], c: d[2], d: d[3] }, 'a=b b-c c=d');
    s += tx(193, 146, '1,3-butadiene', { a: 'm', b: 1 }) + tx(193, 162, 'all 4 in a row', { a: 'm', c: 'c3' });
    var e = [[280, 90], [304, 60], [334, 90], [364, 60], [388, 90]];
    s += pa(poly([e[0], e[1]]), 'l5', 24) + pa(poly([e[3], e[4]]), 'l5', 24) + mol({ a: e[0], b: e[1], c: e[2], d: e[3], e: e[4] }, 'a=b b-c c-d d=e');
    s += tx(334, 112, 'CH_2: no p orbital', { a: 'm', c: 'c2', z: 11.5 }) + tx(334, 146, '1,4-pentadiene', { a: 'm', b: 1 }) + tx(334, 162, 'two separate pairs', { a: 'm' });
    return [420, 170, s];
  };

  F.orders = function (arg) {
    /* one reaction graphed three ways: first order, [A] = e^(-kt), or second order, [A] = 1/(1 + kt) */
    var one = arg === 'first', s = '', A = function (t) { return one ? Math.exp(-0.42 * t) : 1 / (1 + 0.9 * t); }, win = one ? 1 : 2;
    [['[A]', function (t) { return A(t); }, [0, 1.05]], ['ln [A]', function (t) { return Math.log(A(t)); }, one ? [-2.3, 0.1] : [-1.75, 0.08]], ['1/[A]', function (t) { return 1 / A(t); }, [0, one ? 8.6 : 5.7]]].forEach(function (q, k) {
      var g = plot({ at: [14 + k * 140, 30, 112, 86], x: [0, 5], y: q[2], grid: false }), hit = k === win;
      s += g.s + tx(14 + k * 140 + 56, 18, q[0] + ' and time', { a: 'm', b: 1 }) + g.f(q[1], 0, 5, hit ? 'c2' : 'c1', hit ? 3.2 : 2.4);
      for (var t = 0.4; t < 5; t += 0.9) s += g.dot(t, q[1](t), hit ? 'c2' : 'c1', 3.6);
      s += tx(14 + k * 140 + 56, 134, hit ? 'straight: ' + (one ? 'first' : 'second') + ' order' : 'curved', { a: 'm', b: hit, c: hit ? 'c2' : 'ink' }) + tx(14 + k * 140 + 56, 150, hit ? 'slope = ' + (one ? '−k' : 'k') : 'not ' + ['zero', 'first', 'second'][k] + ' order', { a: 'm', c: hit ? 'c2' : S });
    });
    return [420, 158, s];
  };

  F.triple = function () { return [420, 116, bars([['Methane', 91, '91 K', 'c1'], ['Carbon dioxide', 217, '217 K', 'c1'], ['Water', 273, '273 K: hydrogen bonds', 'c2', 1]], { left: 112, top: 6, gap: 36, h: 23, right: 158 })]; };

  F.phase = function () {
    var T0 = 273.16, P0 = 0.00604, vap = function (t) { return P0 * Math.exp(43350 / 8.314 * (1 / T0 - 1 / (t + 273.15))); }, sub = function (t) { return P0 * Math.exp(51060 / 8.314 * (1 / T0 - 1 / (t + 273.15))); };
    var g = plot({ at: [70, 6, 330, 136], x: [-50, 120], y: [1e-4, 4], logy: true, xt: [-50, 0, 50, 100], yt: [[0.0001, '0.0001'], [0.001, '0.001'], [0.01, '0.01'], [0.1, '0.1'], [1, '1']], xl: 'temperature (°C)', yl: 'pressure (atm)', yw: 50 }), s = g.s;
    s += g.f(sub, -38, 0.01, 'ink', 2.4) + g.f(vap, 0.01, 120, 'ink', 2.4) + g.p([[0.01, P0], [0.01, 4]], 'ink', 2.4) + g.dot(0.01, P0, 'ink', 4.5);
    s += tx(g.X(-27), g.Y(0.3), 'ice', { a: 'm', b: 1 }) + tx(g.X(42), g.Y(0.9), 'liquid', { a: 'm', b: 1 }) + tx(g.X(86), g.Y(0.012), 'vapour', { a: 'm', b: 1 }) + tx(g.X(4), g.Y(P0) + 14, 'triple point, 0.006 atm', { z: 11.5 });
    s += ar(g.X(-46), g.Y(0.0007), g.X(40), g.Y(0.0007), 'c2', 3.4) + tx(g.X(46), g.Y(0.0007) + 4, 'freeze-drying', { b: 1, c: 'c2' });
    return [420, 176, s];
  };

  F.iodo = function () {
    var s = '', num = function (x, y, n, c) { return ci(x, y, 8.5, c || 'c1') + tx(x, y + 4, n, { a: 'm', b: 1, c: 'paper', z: 11 }); };
    s += mol({ I: [44, 90, 'I', 'c4', 1], a: [80, 66], b: [118, 90], c: [156, 66] }, 'I-a a-b b-c', { z: 17 }) + num(80, 46, '1', 'c2') + num(118, 110, '2') + num(156, 46, '3');
    s += tx(100, 144, '1-iodopropane', { a: 'm', b: 1 }) + tx(100, 160, 'common name: propyl iodide', { a: 'm', z: 11.5 });
    s += ln(210, 14, 210, 162, 'grid', 1.2) + mol({ I: [320, 34, 'I', 'c4', 1], a: [282, 100], b: [320, 74], c: [358, 100] }, 'I-b a-b b-c', { z: 17 }) + num(264, 104, '1') + num(320, 96, '2', 'c2') + num(376, 104, '3');
    s += tx(320, 144, '2-iodopropane', { a: 'm', b: 1 }) + tx(320, 160, 'common name: isopropyl iodide', { a: 'm', z: 11.5 });
    return [420, 168, s];
  };

  F.dipoles = function () {
    var s = '', X = [72, 210, 348], Y = 76;
    var wedge = function (x1, y1, x2, y2) { var L = Math.hypot(x2 - x1, y2 - y1), u = -(y2 - y1) / L * 4, v = (x2 - x1) / L * 4; return pa('M' + x1 + ' ' + y1 + 'L' + (x2 + u) + ' ' + (y2 + v) + 'L' + (x2 - u) + ' ' + (y2 - v) + 'Z', 'none', 0, 'ink'); };
    var dash = function (x1, y1, x2, y2) { return many(6, function (k) { var f = (k + 1) / 6.5, L = Math.hypot(x2 - x1, y2 - y1), u = -(y2 - y1) / L * 4 * f, v = (x2 - x1) / L * 4 * f, x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f; return ln(x + u, y + v, x - u, y - v, 'ink', 1.6); }); };
    var tet = function (x, centre, top) {
      return ln(x, Y - 9, x, Y - 30) + ln(x - 8, Y + 4, x - 30, Y + 14) + wedge(x + 5, Y + 8, x + 16, Y + 30) + dash(x + 8, Y + 3, x + 30, Y + 9) +
        tx(x, Y + 5, centre, { a: 'm', b: 1, z: 15 }) + tx(x, Y - 34, top, { a: 'm', b: 1 }) + tx(x - 40, Y + 23, 'Cl', { a: 'm', b: 1 }) + tx(x + 20, Y + 45, 'Cl', { a: 'm', b: 1 }) + tx(x + 40, Y + 16, 'Cl', { a: 'm', b: 1 });
    };
    s += tet(X[0], 'Si', 'Cl') + ar(X[0] + 7, Y - 10, X[0] + 7, Y - 30, 'c1', 1.8, { z: 6.5 }) + ar(X[0] - 11, Y - 3, X[0] - 32, Y + 7, 'c1', 1.8, { z: 6.5 }) + ar(X[0], Y + 14, X[0] + 8, Y + 33, 'c1', 1.8, { z: 6.5 }) + ar(X[0] + 12, Y - 5, X[0] + 33, Y + 2, 'c1', 1.8, { z: 6.5 });
    s += tet(X[1], 'C', 'H') + ar(X[1] + 7, Y - 30, X[1] + 7, Y - 11, 'c1', 1.8, { z: 6.5 }) + ar(X[1] - 11, Y - 3, X[1] - 32, Y + 7, 'c1', 1.8, { z: 6.5 }) + ar(X[1], Y + 14, X[1] + 8, Y + 33, 'c1', 1.8, { z: 6.5 }) + ar(X[1] + 12, Y - 5, X[1] + 33, Y + 2, 'c1', 1.8, { z: 6.5 });
    s += ar(X[1] - 58, Y - 34, X[1] - 58, Y + 24, 'c2', 4, { z: 11 }) + tx(X[1] - 58, Y + 40, 'net', { a: 'm', c: 'c2', b: 1 });
    s += tx(X[2], Y - 20, 'S', { a: 'm', b: 1, z: 15 }) + ln(X[2] - 7, Y - 16, X[2] - 26, Y + 6) + ln(X[2] + 7, Y - 16, X[2] + 26, Y + 6) + tx(X[2] - 33, Y + 19, 'H', { a: 'm', b: 1 }) + tx(X[2] + 33, Y + 19, 'H', { a: 'm', b: 1 });
    s += ar(X[2] - 32, Y, X[2] - 14, Y - 21, 'c1', 1.8, { z: 6.5 }) + ar(X[2] + 32, Y, X[2] + 14, Y - 21, 'c1', 1.8, { z: 6.5 }) + ar(X[2] + 58, Y + 24, X[2] + 58, Y - 34, 'c2', 4, { z: 11 }) + tx(X[2] + 58, Y + 40, 'net', { a: 'm', c: 'c2', b: 1 });
    ['SiCl_4', 'CHCl_3', 'H_2S'].forEach(function (t, k) { s += tx(X[k], 18, t, { a: 'm', b: 1, z: 14 }) + tx(X[k], 152, ['the pulls cancel', 'they do not cancel', 'they do not cancel'][k], { a: 'm', b: k > 0, c: k ? 'c2' : 'ink' }); });
    return [420, 160, s];
  };

  F.carbonate = function () {
    var s = '', one = function (x, dbl) {
      var P = [[0, -42, 'a'], [-37, 22, 'b'], [37, 22, 'c']], a = { C: [x, 72, 'C'] }, b = [];
      P.forEach(function (p, k) { a[p[2]] = [x + p[0], 72 + p[1], 'O', k === dbl ? 'c2' : 'ink']; b.push('C' + (k === dbl ? '=' : '-') + p[2] + (k === dbl ? ':c2' : '')); });
      var out = mol(a, b.join(' '), { z: 17 });
      P.forEach(function (p, k) { if (k !== dbl) out += tx(x + p[0] + 11, 72 + p[1] - 7, '−', { a: 'm', b: 1, z: 13 }); });
      return out;
    };
    s += one(72, 0) + one(210, 1) + one(348, 2) + ar(122, 66, 160, 66, S, 2, { both: 1 }) + ar(260, 66, 298, 66, S, 2, { both: 1 });
    s += tx(210, 136, 'three ways to place one double bond', M) + tx(210, 153, 'the real ion: three equal bonds', { a: 'm', b: 1 });
    return [420, 160, s];
  };

  F.charles = function () {
    var g = plot({ at: [46, 8, 356, 126], x: [-300, 130], y: [0, 34], xt: [-273, -200, -100, 0, 100], yt: [0, 10, 20, 30], xl: 'temperature (°C)', yl: 'volume (L)', yw: 26 }), V = function (t) { return 22.4 * (t + 273.15) / 273.15; }, s = g.s;
    s += g.f(V, -273.15, -190, 'c1', 2.4, '6 5') + g.f(V, -190, 125, 'c1', 3) + g.dot(0, V(0), 'c1', 4.5) + g.dot(100, V(100), 'c1', 4.5) + g.dot(-273.15, 0, 'c2', 6);
    s += tx(g.X(-196), g.Y(2.2), 'zero volume at −273 °C', { c: 'c2', b: 1 }) + tx(g.X(-8), g.Y(23.6), '22.4 L at 0 °C', { a: 'e' }) + tx(g.X(92), g.Y(31.2), '30.6 L at 100 °C', { a: 'e' });
    return [420, 172, s];
  };

  F.effusion = function () {
    var s = '', X = 300;
    [['He', 4, 1256, 7, 'c2'], ['N_2', 28, 475, 11, 'c1'], ['Cl_2', 71, 298, 15, 'c3']].forEach(function (q, k) {
      var y = 34 + k * 48, L = q[2] * 0.155;
      s += ln(X, y - 24, X, y - 5, 'ink', 5) + ln(X, y + 5, X, y + 24, 'ink', 5);
      s += (q[0] === 'He' ? ci(104, y, q[3], 'l' + q[4][1], q[4], 1.8) : ci(104 - q[3] * 0.6, y, q[3], 'l' + q[4][1], q[4], 1.8) + ci(104 + q[3] * 0.6, y, q[3], 'l' + q[4][1], q[4], 1.8));
      s += ar(104 + q[3] * (k ? 1.7 : 1.2) + 2, y, 104 + q[3] * (k ? 1.7 : 1.2) + 2 + L * 0.86, y, q[4], 3);
      s += tx(6, y - 2, q[0], { b: 1, z: 15 }) + tx(6, y + 14, q[1] + ' g/mol', { z: 11.5 }) + tx(316, y - 2, ['fastest:', 'about', 'slowest:'][k]) + tx(316, y + 13, ['about 1,260 m/s', '470 m/s', 'about 300 m/s'][k], { b: k === 0 });
    });
    s += tx(X, 176, 'tiny holes', { a: 'm', c: S });
    return [420, 182, s];
  };

  F.zeff = function () { return [420, 120, bars([['Be (4 protons)', 1.95, '1.95', 'c1'], ['B (5 protons)', 2.60, '2.60', 'c1'], ['O (8 protons)', 4.55, '4.55', 'c2', 1]], { left: 110, top: 6, gap: 36, h: 23, right: 60 }) + tx(110, 116, 'effective nuclear charge', { c: S, z: 11.5 })]; };

  F.formaldehyde = function () {
    var s = '', x = 104, y = 84;
    [[x + 44, y], [x - 24, y - 40], [x - 24, y + 40]].forEach(function (p, k) { s += ov(p[0], p[1], 27, 21, 'l1', 'c1', 1.4, [0, 60, -60][k], '4 3'); });
    s += mol({ C: [x, y, 'C'], O: [x + 48, y, 'O'], a: [x - 26, y - 44, 'H'], b: [x - 26, y + 44, 'H'] }, 'C=O C-a C-b', { z: 18 });
    s += tx(x + 76, y + 4, '1', { a: 'm', c: 'c1', b: 1 }) + tx(x - 58, y - 44, '2', { a: 'm', c: 'c1', b: 1 }) + tx(x - 58, y + 52, '3', { a: 'm', c: 'c1', b: 1 }) + tx(x + 20, y - 34, '120°', { b: 1 }) + tx(x, 166, 'three groups, flat: sp^2', { a: 'm', b: 1 });
    /* from the side */
    var X = 316;
    s += ln(X - 26, y, X + 26, y, 'ink', 2) + [X - 26, X + 26].map(function (q) { return ov(q, y - 28, 12, 22, 'l2', 'c2', 1.8) + ov(q, y + 28, 12, 22, 'l2', 'c2', 1.8); }).join('') + ci(X - 26, y, 9, 'paper', 'ink', 1.6) + ci(X + 26, y, 9, 'paper', 'ink', 1.6) + tx(X - 26, y + 4.5, 'C', { a: 'm', b: 1 }) + tx(X + 26, y + 4.5, 'O', { a: 'm', b: 1 });
    s += pa('M' + (X - 16) + ' ' + (y - 40) + 'q16 -10 32 0M' + (X - 16) + ' ' + (y + 40) + 'q16 10 32 0', 'c2', 1.8, 'none', '4 3') + tx(X, 18, 'from the side', { a: 'm', c: S }) + tx(X, 166, 'p orbitals make the pi bond', { a: 'm', c: 'c2' });
    return [420, 174, s];
  };

  F.barometer = function () {
    var k = 160 / 10.33, y0 = 172, s = '';
    s += ln(6, y0, 414, y0, S, 2) + bx(250, y0 - 160, 26, 160, 'l1', 'c1', 1.8) + bx(250, y0 - 168, 26, 8, 'paper', 'c1', 1.8) + bx(130, y0 - 0.76 * k, 26, 0.76 * k, 'fill', 'ink', 1.8) + bx(130, y0 - 0.76 * k - 6, 26, 6, 'paper', 'ink', 1.8);
    /* a person, 1.7 m */
    var h = 1.7 * k, x = 198; s += ci(x, y0 - h + 3.4, 3.4, S) + ln(x, y0 - h + 7, x, y0 - 11, S, 3) + pa('M' + x + ' ' + (y0 - 11) + 'l-4 11M' + x + ' ' + (y0 - 11) + 'l4 11M' + (x - 6) + ' ' + (y0 - 15) + 'l6 -5l6 5', S, 2);
    s += tx(286, 60, 'water: 10.3 meters', { b: 1, c: 'c1' }) + tx(286, 76, '13.6 times as tall') + tx(122, y0 - 14, 'mercury:', { a: 'e', b: 1 });
    s += tx(10, 60, 'same air pressure,') + tx(10, 76, 'same weight in each') + tx(10, 92, 'column') + tx(122, y0 + 14, '0.76 meters', { a: 'e' }) + tx(198, y0 + 14, 'a person', { a: 'm', c: S });
    return [420, 190, s];
  };

  F.cell = function () {
    var s = '', jar = function (x) { return beaker(x, 72, 124, 96, 26); };
    s += jar(38) + jar(258);
    s += bx(66, 40, 16, 106, 'fill', S, 2, 2) + bx(338, 40, 16, 106, 'l2', 'c2', 2, 2) + tx(74, 118, 'Zn', { a: 'm', b: 1, z: 10 }) + tx(346, 118, 'Cu', { a: 'm', b: 1, z: 10 });
    s += pa('M74 40V14H346V40', 'ink', 2.4) + ar(150, 14, 270, 14, 'c1', 3) + tx(210, 32, 'electrons, through the wire', { a: 'm', c: 'c1' });
    s += pa('M130 128V66Q130 56 140 56H280Q290 56 290 66V128', 'c5', 19) + pa('M130 128V66Q130 56 140 56H280Q290 56 290 66V128', 'l5', 15) + tx(210, 60.5, 'salt bridge', { a: 'm', b: 1 });
    s += ar(130, 98, 130, 138, 'c4', 2.6) + ar(290, 98, 290, 138, 'c2', 2.6);
    s += tx(210, 104, 'negative ions', { a: 'm', c: 'c4' }) + tx(210, 119, 'to the anode', { a: 'm', c: 'c4' }) + tx(210, 142, 'positive ions', { a: 'm', c: 'c2' }) + tx(210, 157, 'to the cathode', { a: 'm', c: 'c2' });
    s += tx(100, 184, 'anode: Zn → Zn^{2+} + 2e^−', { a: 'm', z: 11.5 }) + tx(320, 184, 'cathode: Cu^{2+} + 2e^− → Cu', { a: 'm', z: 11.5 });
    return [420, 190, s];
  };

  F.radial = function () {
    var f = function (r) { var x = 2 * r / 5; return r * x * Math.exp(-x / 2) * (20 - 15 * x + 3 * x * x - x * x * x / 6) / 62; }, s, k, zeros = [], r;
    for (r = 1; r < 45; r += 0.01) if (f(r) * f(r + 0.01) < 0) zeros.push(r);
    var g = plot({ at: [30, 8, 374, 130], x: [0, 60], y: [-0.72, 0.62], grid: false, bare: true });
    s = ln(30, g.Y(0), 404, g.Y(0), S, 1.5) + ln(30, 8, 30, 138, S, 1.5) + g.f(f, 0, 60, 'c1', 2.8, null, 240);
    zeros.forEach(function (z, j) { s += g.dot(z, 0, 'c2', 6) + tx(g.X(z) + (j === 1 ? 10 : 11), g.Y(0) + (j === 1 ? 20 : -9), String(j + 1), { a: 'm', b: 1, z: 15, c: 'c2' }); });
    s += tx(212, 156, 'distance from the nucleus', M) + tx(18, 73, 'wave of 5p', { a: 'm', r: -90 });
    return [420, 164, s];
  };

  F.newman = function () {
    var s = '', one = function (x, back, front, name, e, hot) {
      var R = 32, y = 72, out = '', p = function (a, d) { a = a * Math.PI / 180; return [x + d * Math.sin(a), y - d * Math.cos(a)]; };
      [0, 120, 240].forEach(function (d) { var a = back + d, q = p(a, R), w = p(a, R + 16), t = p(a + (back === 14 ? 14 : 0), R + 26); out += ln(q[0], q[1], w[0], w[1], S, 2.4) + tx(t[0], t[1] + 4.5, d ? 'H' : 'CH_3', { a: 'm', b: !d, c: d ? S : 'c2' }); });
      out += ci(x, y, R, 'paper', S, 2);
      [0, 120, 240].forEach(function (d) { var q = p(front + d, R + 11), t = p(front + d - (back === 14 ? 12 : 0), R + 22); out += ln(x, y, q[0], q[1], 'ink', 2.6) + tx(t[0], t[1] + 4.5, d ? 'H' : 'CH_3', { a: 'm', b: !d, c: d ? 'ink' : 'c2' }); });
      return out + ci(x, y, 3, 'ink') + tx(x, 152, name, { a: 'm', b: 1 }) + tx(x, 168, e, { a: 'm', c: hot });
    };
    s += one(70, 180, 0, 'anti', 'lowest: 0', 'c3') + one(212, 60, 0, 'gauche', '3.8 kJ/mol', 'c5') + one(352, 14, 0, 'eclipsed', '16 to 19 kJ/mol', 'c2');
    return [420, 176, s];
  };

  F.enantio = function () {
    var s = '', y = 88, one = function (x, m) {
      var X = function (d) { return x + d * m; }, out = '';
      out += ln(x, y - 9, x, y - 36, 'ink', 2) + tx(x, y - 42, 'H', { a: 'm', b: 1, z: 16 }) + ln(X(-8), y + 5, X(-34), y + 18, 'ink', 2) + tx(X(-43), y + 28, 'F', { a: 'm', b: 1, z: 16, c: 'c3' });
      out += pa('M' + X(5) + ' ' + (y + 9) + 'L' + X(12) + ' ' + (y + 41) + 'L' + X(23) + ' ' + (y + 36) + 'Z', 'none', 0, 'ink') + tx(X(24), y + 55, 'Cl', { a: 'm', b: 1, z: 16, c: 'c1' });
      out += many(6, function (k) { var f = (k + 1.4) / 6.6, w = 5 * f; return ln(X(9 + 28 * f + w * 0.3), y + 2 + 6 * f - w, X(9 + 28 * f - w * 0.3), y + 2 + 6 * f + w, 'ink', 1.8); }) + tx(X(50), y + 16, 'Br', { a: 'm', b: 1, z: 16, c: 'c2' });
      return out + tx(x, y + 6, 'C', { a: 'm', b: 1, z: 16 });
    };
    s += one(104, 1) + one(316, -1) + ln(210, 14, 210, 152, 'c4', 3, '8 6') + tx(210, 170, 'mirror', { a: 'm', c: 'c4' }) + tx(104, 170, 'one enantiomer', M) + tx(316, 170, 'the other', M);
    return [420, 178, s];
  };

  F.oxyacids = function () {
    var s = '', rows = [['HClO_4', 4, 'perchloric acid', 'perchlorate'], ['HClO_3', 3, 'chloric acid', 'chlorate'], ['HClO_2', 2, 'chlorous acid', 'chlorite'], ['HClO', 1, 'hypochlorous acid', 'hypochlorite']];
    s += tx(12, 16, 'Acid', { b: 1 }) + tx(84, 16, 'Oxygens', { b: 1 }) + tx(176, 16, 'Name', { b: 1 }) + tx(318, 16, 'Its ion', { b: 1 });
    rows.forEach(function (q, k) { var y = 26 + k * 34, hot = k === 2; s += bx(4, y, 412, 30, hot ? 'l2' : 'fill', hot ? 'c2' : null, 2, 5) + tx(12, y + 20, q[0], { b: 1, z: 14 }) + many(q[1], function (j) { return ci(92 + j * 17, y + 15, 7, 'c2'); }) + tx(176, y + 20, q[2], { b: hot }) + tx(318, y + 20, q[3]); });
    return [420, 164, s];
  };

  F.hlevels = function (arg) {
    var E = function (n) { return -13.6 / n / n; }, Y = function (e) { return 14 - e * 142 / 13.6; }, s = '', jumps = arg === 'jumps', L = 92, R = jumps ? 268 : 236;
    s += ln(L, Y(0), R, Y(0), S, 1.5, '5 4') + tx(L - 6, Y(0) + 1, '0 eV', { a: 'e', c: S, z: 11.5 });
    [1, 2, 3, 4, 5].forEach(function (n) { var hot = !jumps && (n === 1 || n === 3); s += ln(L, Y(E(n)), R, Y(E(n)), hot ? 'c2' : 'ink', hot ? 3.4 : 2.2); });
    s += tx(R + 6, Y(E(1)) + 4, 'n = 1', { b: 1 }) + tx(L - 6, Y(E(1)) + 4, '−13.6 eV', { a: 'e' }) + tx(R + 6, Y(E(2)) + 4, 'n = 2', { b: 1 }) + tx(L - 6, Y(E(2)) + 6, '−3.4 eV', { a: 'e' }) + tx(R + 6, Y(E(3)) + 5, 'n = 3', { b: 1 }) + tx(L - 6, Y(E(3)) + 4, '−1.5 eV', { a: 'e' });
    if (jumps) {
      s += ar(130, Y(E(3)), 130, Y(E(2)), 'c2', 3) + tx(138, Y(-2.6), '656 nm: red', { c: 'c2', z: 11.5 }) + ar(214, Y(E(2)), 214, Y(E(1)), 'c4', 3.4) + tx(206, Y(-8.6), 'largest step:', { a: 'e', c: 'c4' }) + tx(206, Y(-8.6) + 15, '122 nm, ultraviolet', { a: 'e', c: 'c4', b: 1, z: 11.5 });
      s += bx(318, 46, 98, 92, 'fill', S, 1.4, 8) + tx(367, 63, 'spin flip', { a: 'm', b: 1 }) + ci(346, 88, 8, 'l2', 'c2', 1.6) + ci(388, 88, 6, 'l1', 'c1', 1.6) + ar(346, 100, 346, 76, 'c2', 2) + ar(388, 76, 388, 100, 'c1', 2) + tx(367, 116, 'tiny step:', M) + tx(367, 131, '21 cm, radio', { a: 'm', b: 1 });
    } else {
      s += tx(300, 34, 'level 3 is one ninth', { c: 'c2', b: 1 }) + tx(300, 50, 'of level 1:') + tx(300, 72, '13.6 ÷ 9 = 1.5');
    }
    return [420, 168, s];
  };

  /* ---------------------------------------------------------------- the second 50 questions */

  F.lindlar = function () {
    var s = bx(20, 104, 180, 26, 'fill', S, 1.5, 4) + tx(110, 122, 'palladium, weakened with lead', { a: 'm', z: 11.5 }), H = function (x, y) { return ci(x, y, 9, 'l2', 'c2', 1.8) + tx(x, y + 4.5, 'H', { a: 'm', b: 1, c: 'c2' }); };
    s += mol({ a: [40, 52, 'R'], b: [88, 52, 'C'], c: [132, 52, 'C'], d: [180, 52, 'R'] }, 'a-b b#c c-d') + H(88, 94) + H(132, 94) + ar(88, 82, 88, 64, 'c2', 2) + ar(132, 82, 132, 64, 'c2', 2) + tx(110, 30, 'alkyne', { a: 'm', b: 1 });
    s += ar(214, 74, 250, 74, 'ink', 2.4);
    s += mol({ a: [272, 42, 'R'], b: [308, 68, 'C'], c: [356, 68, 'C'], d: [392, 42, 'R'], e: [272, 96, 'H', 'c2'], f: [392, 96, 'H', 'c2'] }, 'a-b b=c c-d b-e:c2 c-f:c2') + tx(332, 24, 'cis alkene', { a: 'm', b: 1 }) + tx(332, 124, 'both H on one side', { a: 'm', c: 'c2' });
    s += tx(210, 156, 'It stops here. Plain palladium would go on to the alkane.', { a: 'm', c: S });
    return [420, 164, s];
  };

  F.sigma = function () {
    var s = '', lobe = function (x, y, d, l, c) { return pa('M' + x + ' ' + y + 'c' + 14 * d + ' -22 ' + 40 * d + ' -16 ' + 40 * d + ' 0s' + -26 * d + ' 22 ' + -40 * d + ' 0z', c, 1.8, l); };
    [['s with s', 70, 'H_2'], ['2s with 2s', 210, 'Li_2'], ['p with p, end to end', 350, 'F_2']].forEach(function (q) { s += tx(q[1], 18, q[0], { a: 'm', b: 1 }) + tx(q[1], 142, q[2], { a: 'm', z: 15 }); });
    s += ci(54, 78, 24, 'l1', 'c1', 1.8) + ci(86, 78, 24, 'l1', 'c1', 1.8, '3 3') + ci(54, 78, 3, 'ink') + ci(86, 78, 3, 'ink');
    s += ci(186, 78, 34, 'l1', 'c1', 1.8) + ci(234, 78, 34, 'l1', 'c1', 1.8, '3 3') + ci(186, 78, 9, 'none', 'c1', 1, '2 3') + ci(234, 78, 9, 'none', 'c1', 1, '2 3') + ci(186, 78, 3, 'ink') + ci(234, 78, 3, 'ink');
    s += lobe(316, 78, -1, 'l2', 'c2') + lobe(316, 78, 1, 'l1', 'c1') + lobe(384, 78, 1, 'l2', 'c2') + lobe(384, 78, -1, 'l1', 'c1') + ci(316, 78, 3, 'ink') + ci(384, 78, 3, 'ink');
    s += ln(20, 78, 120, 78, S, 1, '2 4') + ln(142, 78, 278, 78, S, 1, '2 4');
    return [430, 152, s];
  };

  F.twosubs = function () {
    var s = '', m = function (x, l, c) { return tx(x, 65, 'CH_3CH_2', { b: 1, z: 14 }) + ln(x + 60, 60, x + 78, 60, c || 'ink', 2) + tx(x + 82, 65, l, { b: 1, z: 14, c: c || 'ink' }); };
    s += m(4, 'H') + m(156, 'Br', 'c2') + m(312, 'OH', 'c1') + tx(50, 92, 'ethane', M) + tx(204, 92, 'bromoethane', M) + tx(362, 92, 'ethanol', { a: 'm', b: 1 });
    s += ar(110, 60, 146, 60, 'ink', 2) + ar(268, 60, 302, 60, 'ink', 2) + tx(128, 40, 'Br_2, light', { a: 'm', c: 'c2' }) + tx(285, 40, 'OH^−', { a: 'm', c: 'c1' });
    s += tx(128, 124, '1. Br takes the place of H', { a: 'm', b: 1, c: 'c2', z: 12 }) + tx(300, 124, '2. OH for Br', { a: 'm', b: 1, c: 'c1', z: 12 }) + tx(204, 14, 'two substitutions', { a: 'm', c: S });
    return [420, 136, s];
  };

  F.avogadro = function () {
    var s = '', p = [[-34, -26], [-8, -40], [22, -30], [38, -6], [-42, 6], [-14, -10], [12, -4], [-24, 28], [4, 26], [30, 24]];
    [[104, 'l5', 'c5'], [316, 'l1', 'c1']].forEach(function (q, k) {
      s += ov(q[0], 74, 62, 60, 'fill', q[2], 2) + pa('M' + (q[0] - 5) + ' 140l5 -7l5 7z', q[2], 1.5, q[2]);
      p.forEach(function (a) { var x = q[0] + a[0], y = 74 + a[1]; s += k ? ci(x - 5, y, 6.5, 'l1', 'c1', 1.6) + ci(x + 5, y, 6.5, 'l1', 'c1', 1.6) : ci(x, y, 4.6, 'l5', 'c5', 1.8); });
    });
    s += tx(104, 160, '10 g He', { a: 'm', b: 1 }) + tx(104, 176, '10 ÷ 4 = 2.5 mol', M) + tx(316, 160, '? g N_2', { a: 'm', b: 1 }) + tx(316, 176, '2.5 mol × 28 = 70 g', M);
    s += tx(210, 66, 'same volume,', M) + tx(210, 82, 'P and T:', M) + tx(210, 98, 'same moles', { a: 'm', b: 1 });
    return [420, 184, s];
  };

  F.of2 = function () {
    var x = 130, y = 82, s = '';
    s += ln(x, y, x - 62, y + 48, 'ink', 3) + ln(x, y, x + 62, y + 48, 'ink', 3);
    s += ov(x - 24, y - 34, 13, 24, 'l5', 'c5', 1.8, -32) + ov(x + 24, y - 34, 13, 24, 'l5', 'c5', 1.8, 32) + ci(x - 28, y - 42, 2.8, 'c5') + ci(x - 21, y - 38, 2.8, 'c5') + ci(x + 28, y - 42, 2.8, 'c5') + ci(x + 21, y - 38, 2.8, 'c5');
    s += ci(x, y, 19, 'l2', 'c2', 2) + tx(x, y + 5, 'O', { a: 'm', b: 1, z: 15 }) + ci(x - 62, y + 48, 17, 'l3', 'c3', 2) + tx(x - 62, y + 53, 'F', { a: 'm', b: 1, z: 15 }) + ci(x + 62, y + 48, 17, 'l3', 'c3', 2) + tx(x + 62, y + 53, 'F', { a: 'm', b: 1, z: 15 });
    s += tx(250, 40, '2 lone pairs', { b: 1, c: 'c5' }) + tx(250, 62, '2 bonds', { b: 1 }) + ln(248, 74, 392, 74, S, 1.4) + tx(250, 92, '4 electron domains') + tx(250, 118, 's + p + p + p = sp^3', { b: 1, z: 14 }) + tx(250, 140, 'the bent shape of water', { c: S });
    return [420, 160, s];
  };

  F.emp = function () {
    var b = function (x, y, w, h, t, l, c, o) { return bx(x, y, w, h, l, c, 1.8, 7) + t.map(function (q, k) { return tx(x + w / 2, y + 19 + k * 16, q, { a: 'm', b: !k }); }).join(''); };
    var s = b(6, 14, 112, 46, ['percents', 'of each element'], 'l1', 'c1') + b(154, 14, 112, 46, ['ratio of atoms', 'such as C : 2 H'], 'l1', 'c1') + b(298, 14, 118, 46, ['CH_2', 'empirical formula'], 'l3', 'c3');
    s += ar(120, 37, 151, 37, 'ink', 2) + ar(268, 37, 295, 37, 'ink', 2);
    s += b(6, 108, 160, 46, ['mass of the molecule', '56 g/mol ÷ 14 g/mol = 4'], 'l2', 'c2') + b(298, 108, 118, 46, ['C_4H_8', 'molecular formula'], 'l3', 'c3') + ar(168, 131, 295, 131, 'c2', 2) + ar(358, 62, 358, 105, 'c3', 2) + tx(234, 122, '4 times as many', { a: 'm', c: 'c2' });
    return [420, 166, s];
  };

  F.iodides = function () {
    var s = '';
    [['Ag^+', 'AgI', 1, '#d9c74a'], ['Pb^{2+}', 'PbI_2', 1, '#e8b800'], ['Ca^{2+}', 'CaI_2', 0], ['Ba^{2+}', 'BaI_2', 0]].forEach(function (q, k) {
      var x = 56 + k * 102;
      s += pa('M' + (x - 27) + ' 60v64q0 12 12 12h30q12 0 12 -12v-64z', 'none', 0, 'l1') + (q[2] ? pa('M' + (x - 27) + ' 108v16q0 12 12 12h30q12 0 12 -12v-16q-10 -9 -27 -7t-27 7z', 'none', 0, q[3]) : '') + pa('M' + (x - 27) + ' 40v84q0 12 12 12h30q12 0 12 -12v-84', 'soft', 2.2);
      s += tx(x, 20, q[0] + ' + I^−', { a: 'm', b: 1 }) + tx(x, 154, q[1], { a: 'm', b: q[2] }) + tx(x, 170, q[2] ? 'a yellow solid' : 'stays dissolved', { a: 'm', z: 11.5, c: q[2] ? 'c2' : S });
      if (!q[2]) s += [[-14, 78], [10, 72], [0, 96], [-16, 114], [15, 108]].map(function (p, i) { return ci(x + p[0], p[1], i % 2 ? 3.4 : 4.6, i % 2 ? 'c3' : 'c4'); }).join('');
    });
    return [420, 176, s];
  };

  F.kw = function () {
    var T = [0, 25, 50, 75, 100], K0 = [0.114, 1.01, 5.48, 19.9, 54.3], W = [];
    var g = plot({ at: [52, 12, 200, 128], x: [0, 100], y: [0, 8], xt: [0, 25, 50, 75, 100], yt: [0, 2, 4, 6, 8], xl: 'temperature (°C)', yl: '10^{−7} mol/L', yw: 30 });
    T.forEach(function (t, k) { W.push([t, Math.sqrt(K0[k])]); });
    var s = g.s + pa(smooth(W.map(function (q) { return [g.X(q[0]), g.Y(q[1])]; })), 'c1', 3) + W.map(function (q) { return g.dot(q[0], q[1], 'c1', 3.6); }).join('') + tx(g.X(12), g.Y(6.6), '[H^+] = [OH^−]', { b: 1, c: 'c1', h: 1 });
    s += tx(272, 34, 'at 25 °C: 1.0 of each', {}) + tx(272, 50, 'pH 7.00, neutral', { b: 1 }) + tx(272, 84, 'at 100 °C: 7.4 of each') + tx(272, 100, 'pH 6.13, still neutral', { b: 1, c: 'c2' }) + tx(272, 130, 'neutral means equal,', { c: S }) + tx(272, 146, 'not 7', { c: S });
    return [420, 176, s];
  };

  F.rms = function () {
    var v = function (m) { return Math.sqrt(3 * 8.314 * 298 / (m / 1000)); }, a = [['Ne', 20.18, 'c2'], ['N_2', 28.01, 'c1'], ['O_2', 32.00, 'c1'], ['F_2', 38.00, 'c1']];
    return [420, 146, bars(a.map(function (q) { return [q[0] + ', ' + Math.round(q[1]) + ' g/mol', v(q[1]), Math.round(v(q[1]) / 10) * 10 + ' m/s', q[2], q[0] === 'Ne']; }), { left: 118, right: 74, top: 8 }) + tx(210, 140, 'typical (rms) speeds at 25 °C', { a: 'm', c: S })];
  };

  F.shell3 = function () {
    var s = '', w = 30, y = 60, x = 14, n = 0;
    [['3s', 1, 'l1', 'c1'], ['3p', 3, 'l2', 'c2'], ['3d', 5, 'l3', 'c3']].forEach(function (q) {
      s += tx(x + q[1] * w / 2, 46, q[0], { a: 'm', b: 1, c: q[3], z: 14 });
      for (var k = 0; k < q[1]; k++) { s += bx(x + k * w, y, w, 34, q[2], q[3], 1.8) + ar(x + k * w + 10, y + 28, x + k * w + 10, y + 6, 'ink', 1.8) + ar(x + k * w + 20, y + 6, x + k * w + 20, y + 28, 'ink', 1.8); n++; }
      s += tx(x + q[1] * w / 2, 114, 2 * q[1], { a: 'm' });
      x += q[1] * w + 46;
    });
    s += tx(210, 20, 'hydrogen, n = 3: all at the same energy', { a: 'm', c: S }) + tx(210, 142, '1 + 3 + 5 = ' + n + ' orbitals, 2 spins in each: 2n^2 = ' + 2 * n + ' states', { a: 'm', b: 1 });
    return [420, 152, s];
  };

  F.sulfur = function () {
    var s = '', row = function (x, y, t, n, e, hot) { var o = tx(x - 8, y + 18, t, { a: 'e', b: 1, c: hot ? 'c2' : S }), k, w = 24; for (k = 0; k < n; k++) o += bx(x + k * w, y, w, 26, hot ? 'l2' : 'none', hot ? 'c2' : 'soft', 1.6); for (k = 0; k < e; k++) { var i = k % n, up = k < n; o += up ? ar(x + i * w + 8, y + 22, x + i * w + 8, y + 4, 'ink', 1.6) : ar(x + i * w + 16, y + 4, x + i * w + 16, y + 22, 'ink', 1.6); } return o; };
    s += row(60, 120, '1s', 1, 2, 1) + row(60, 78, '2s', 1, 2, 1) + row(150, 70, '2p', 3, 6) + row(60, 36, '3s', 1, 2, 1) + row(150, 28, '3p', 3, 4);
    s += tx(252, 48, '1s^22s^22p^63s^23p^4', { z: 15, b: 1 }) + tx(252, 84, 's electrons: 2 + 2 + 2 = 6', { b: 1, c: 'c2' }) + tx(252, 104, 'p electrons: 6 + 4 = 10', { c: S }) + tx(252, 130, 'together 16: sulfur');
    return [420, 156, s];
  };

  F.reduction = function () {
    return [420, 158, bars([['F_2 → 2 F^−', 2.87, '+2.87 V', 'c2', 1], ['Cl_2 → 2 Cl^−', 1.36, '+1.36 V', 'c1'], ['O_2 → H_2O (acid)', 1.23, '+1.23 V', 'c1'], ['Br_2 → 2 Br^−', 1.07, '+1.07 V', 'c1'], ['I_2 → 2 I^−', 0.54, '+0.54 V', 'c1']], { left: 122, top: 4, gap: 30, right: 66 })];
  };

  F.melts = function () {
    var g = 0.36, s = '', r3 = [['salt, NaCl', 801, 'c2', 'ions, held in every direction'], ['sugar, C_{12}H_{22}O_{11}', 186, 'c1', 'big molecules, many hydrogen bonds'], ['ice, H_2O', 0, 'c1', 'small molecules, hydrogen bonds']];
    r3.forEach(function (q, k) { var y = 12 + k * 48; s += tx(126, y + 15, q[0], { a: 'e', b: !k }) + bx(134, y, Math.max(2, q[1] * 0.27), 20, q[2], null, 0, 2) + tx(142 + q[1] * 0.27, y + 15, q[1] + ' °C', { b: 1 }) + tx(134, y + 35, q[3], { z: 11.5, c: S }); });
    return [420, 154, s];
  };

  F.metathesis = function () {
    var ion = function (x, y, t, l, c, w) { return bx(x - w / 2, y - 16, w, 32, l, c, 2, 16) + tx(x, y + 5, t, { a: 'm', b: 1 }); };
    var s = ion(60, 40, 'Na^+', 'l1', 'c1', 46) + ion(112, 40, 'OH^−', 'l1', 'c1', 50) + ion(60, 112, 'H^+', 'l2', 'c2', 46) + ion(112, 112, 'Cl^−', 'l2', 'c2', 50);
    s += qa(140, 52, 170, 76, 140, 102, 'c4', 2.2) + qa(32, 100, 6, 76, 32, 52, 'c4', 2.2);
    s += ar(190, 76, 236, 76, 'ink', 2.4) + ion(288, 40, 'Na^+', 'l1', 'c1', 46) + ion(340, 40, 'Cl^−', 'l2', 'c2', 50) + ion(288, 112, 'H^+', 'l2', 'c2', 46) + ion(340, 112, 'OH^−', 'l1', 'c1', 50);
    s += tx(372, 45, 'salt', { c: S }) + tx(372, 117, 'water', { c: S }) + tx(86, 82, 'swap', { a: 'm', b: 1, c: 'c4' }) + tx(210, 152, 'every charge is the same before and after: no redox', M);
    return [420, 162, s];
  };

  F.cuamine = function () {
    var s = pa('M14 30v106q0 14 14 14h84q14 0 14 -14v-106', 'soft', 2.2) + pa('M15 56h110v80q0 13 -13 13h-84q-13 0 -13 -13z', 'none', 0, '#cfe3f3') + pa('M24 146q10 -26 46 -26t46 26q-4 3 -10 3h-72q-6 0 -10 -3z', 'none', 0, '#7fb7dc') + tx(70, 141, 'Cu(OH)_2 solid', { a: 'm', z: 11.5, c: '#13202b' });
    s += tx(70, 20, 'before', { a: 'm', b: 1 }) + ar(136, 92, 180, 92, 'ink', 2.4) + tx(158, 78, 'NH_3', { a: 'm', b: 1, c: 'c1' });
    s += pa('M190 30v106q0 14 14 14h84q14 0 14 -14v-106', 'soft', 2.2) + pa('M191 56h110v80q0 13 -13 13h-84q-13 0 -13 -13z', 'none', 0, '#2f55b8') + tx(246, 20, 'after: deep blue', { a: 'm', b: 1 });
    s += tx(246, 106, 'dissolved', { a: 'm', c: '#ffffff', b: 1 });
    s += tx(372, 97, 'Cu', { a: 'm', b: 1, z: 14, c: 'c2' }) + ln(372, 60, 372, 80, 'ink', 1.8) + ln(372, 104, 372, 122, 'ink', 1.8) + ln(346, 92, 359, 92, 'ink', 1.8) + ln(385, 92, 398, 92, 'ink', 1.8);
    s += tx(372, 54, 'NH_3', { a: 'm', b: 1, c: 'c1' }) + tx(372, 136, 'NH_3', { a: 'm', b: 1, c: 'c1' }) + tx(344, 97, 'H_3N', { a: 'e', b: 1, c: 'c1' }) + tx(400, 97, 'NH_3', { b: 1, c: 'c1' }) + tx(436, 48, '2+', { b: 1, a: 'e' });
    return [440, 160, s];
  };

  F.allotropes = function () {
    var s = '', k, i, a = 13, P = [];
    s += tx(70, 16, 'graphite', { a: 'm', b: 1 }) + tx(210, 16, 'buckminsterfullerene', { a: 'm', b: 1 }) + tx(350, 16, 'diamond', { a: 'm', b: 1 });
    for (k = 0; k < 3; k++) for (i = 0; i < 4; i++) { var cx = 30 + i * a * 1.732 + (k % 2) * a * 0.866, cy = 48 + k * a * 1.5, d = []; for (var j = 0; j < 6; j++) { var t = (j * 60 + 30) * Math.PI / 180; d.push([cx + a * Math.cos(t), cy + a * Math.sin(t)]); } s += pa(poly(d) + 'Z', 'c1', 1.8); }
    s += pa('M18 108l84 0l22 -14M18 120l84 0l22 -14M18 132l84 0l22 -14', 'c1', 2) + tx(70, 152, 'flat sheets', { a: 'm', c: S });
    var p5 = function (r5, o) { var q = []; for (var j = 0; j < 5; j++) { var t = (j * 72 + o) * Math.PI / 180; q.push([210 + r5 * Math.cos(t), 80 + r5 * Math.sin(t)]); } return q; };
    var A = p5(15, -90), B = p5(31, -90), C = []; for (k = 0; k < 10; k++) { var t = (k * 36 - 90 + 18) * Math.PI / 180; C.push([210 + 45 * Math.cos(t), 80 + 45 * Math.sin(t)]); }
    s += ci(210, 80, 50, 'none', 'c1', 1.8) + pa(poly(A) + 'Z', 'c1', 1.8, 'l1');
    A.forEach(function (q, k) { s += ln(q[0], q[1], B[k][0], B[k][1], 'c1', 1.8); });
    for (k = 0; k < 5; k++) { var m1 = C[(2 * k + 9) % 10], m2 = C[2 * k]; s += pa(poly([B[k], [(B[k][0] + m2[0]) / 2 + 2 * Math.cos((k * 72 - 60) * Math.PI / 180), (B[k][1] + m2[1]) / 2 + 2 * Math.sin((k * 72 - 60) * Math.PI / 180)], m2]), 'c1', 1.8) + pa(poly([B[k], m1]), 'c1', 1.8); }
    for (k = 0; k < 5; k++) { var a1 = C[2 * k], a2 = C[2 * k + 1], b1 = B[k], b2 = B[(k + 1) % 5]; s += ln(a1[0], a1[1], a2[0], a2[1], 'c1', 1.8); }
    s += tx(210, 152, 'a ball of 60', { a: 'm', c: S });
    var D3 = [[350, 74], [350, 38], [318, 92], [382, 92], [362, 108]]; [1, 2, 3].forEach(function (j) { s += ln(D3[0][0], D3[0][1], D3[j][0], D3[j][1], 'c1', 2.6); });
    s += pa('M350 74l8 34h9z', 'none', 0, 'c1') + ln(350, 38, 326, 26, 'c1', 1.8) + ln(350, 38, 374, 26, 'c1', 1.8) + ln(318, 92, 296, 82, 'c1', 1.8) + ln(318, 92, 314, 120, 'c1', 1.8) + ln(382, 92, 404, 82, 'c1', 1.8) + ln(382, 92, 388, 120, 'c1', 1.8);
    D3.forEach(function (q, k) { s += ci(q[0], q[1], k ? 5.5 : 7, k ? 'c1' : 'c2'); });
    s += tx(350, 152, 'a net in space', { a: 'm', c: S });
    return [420, 160, s];
  };

  F.hund = function () {
    var s = '', w = 32, row = function (x, y, e, t, bad) { var o = ''; for (var k = 0; k < 3; k++) o += bx(x + k * w, y, w, 32, bad ? 'none' : 'l1', bad ? 'soft' : 'c1', 1.8); e.forEach(function (q) { o += q[1] > 0 ? ar(x + q[0] * w + (q[2] || 16), y + 27, x + q[0] * w + (q[2] || 16), y + 5, bad ? 'soft' : 'ink', 2) : ar(x + q[0] * w + (q[2] || 16), y + 5, x + q[0] * w + (q[2] || 16), y + 27, bad ? 'soft' : 'ink', 2); }); return o + tx(x + 1.5 * w, y + 50, t, { a: 'm', c: bad ? S : 'ink' }); };
    s += tx(110, 18, 'right', { a: 'm', b: 1, c: 'c1' }) + tx(320, 18, 'not in the ground state', { a: 'm', b: 1, c: S });
    s += row(62, 30, [[0, 1], [1, 1], [2, 1]], '2p^3 (nitrogen)') + row(272, 30, [[0, 1, 10], [0, -1, 22], [1, 1]], 'paired too early', 1) + row(62, 100, [[0, 1, 10], [0, -1, 22], [1, 1], [2, 1]], '2p^4 (oxygen): now they pair') + row(272, 100, [[0, 1], [1, -1], [2, 1]], 'spins not alike', 1);
    return [420, 160, s];
  };

  F.schar = function () {
    var s = '';
    [['ethane', 'sp^3', 25, 154], ['ethene', 'sp^2', 33.3, 134], ['ethyne', 'sp', 50, 120]].forEach(function (q, k) {
      var y = 34 + k * 44, L = (q[3] - 60) * 0.92;
      s += tx(6, y + 5, q[0], { b: k === 2 }) + tx(66, y + 5, q[1], { b: 1, z: 14 }) + bx(104, y - 10, 100, 20, 'l1', 'c1', 1.2) + bx(104, y - 10, q[2], 20, 'c2') + tx(104 + q[2] + 5, y + 5, 's ' + Math.round(q[2]) + '%', { z: 11.5 });
      s += [0, 1, 2].slice(0, k + 1).map(function (j) { return ln(250, y - 3 * k + 6 * j, 250 + L, y - 3 * k + 6 * j, 'ink', 2.4); }).join('') + ci(250, y, 12, 'fill', 'ink', 1.8) + tx(250, y + 4.5, 'C', { a: 'm', b: 1 }) + ci(250 + L, y, 12, 'fill', 'ink', 1.8) + tx(250 + L, y + 4.5, 'C', { a: 'm', b: 1 }) + tx(354, y + 5, q[3] + ' pm', { b: 1 });
    });
    s += tx(154, 14, 'share of s in the hybrid', { a: 'm', c: S, z: 11.5 }) + tx(300, 14, 'C–C bond', { a: 'm', c: S, z: 11.5 });
    return [420, 142, s];
  };

  F.amsulf = function () {
    var s = mol({ n: [76, 74, 'N', 'c1'], a: [76, 38, 'H'], b: [76, 110, 'H'], c: [40, 74, 'H'], d: [112, 74, 'H'] }, 'n-a n-b n-c n-d') + pa('M26 24h-8v100h8M126 24h8v100h-8', S, 2) + tx(138, 32, '+', { b: 1, z: 16, c: 'c1' });
    s += mol({ s: [250, 74, 'S', 'c2'], a: [250, 34, 'O'], b: [250, 114, 'O'], c: [210, 74, 'O'], d: [290, 74, 'O'] }, 's=a s=b s-c s-d') + pa('M196 20h-8v108h8M304 20h8v108h-8', S, 2) + tx(316, 32, '2−', { b: 1, z: 16, c: 'c2' });
    s += pa('M150 74H180', 'c4', 3, 'none', '1 7') + tx(165, 60, 'ionic', { a: 'm', b: 1, c: 'c4' }) + tx(76, 150, 'covalent inside', M) + tx(250, 150, 'covalent inside', M) + pa('M326 74H350', 'c4', 3, 'none', '1 7') + tx(384, 70, 'another', M) + tx(384, 86, 'NH_4^+', { a: 'm', b: 1, c: 'c1' });
    return [420, 160, s];
  };

  F.weakacid = function () {
    var s = '', k, hot = { 212: 1, 377: 1, 604: 1, 851: 1 };
    for (k = 0; k < 1000; k++) { var x = 8 + (k % 50) * 5.4, y = 10 + Math.floor(k / 50) * 7; s += hot[k] ? ci(x, y, 5, 'c2') : ci(x, y, 1.7, 'c1'); }
    s += tx(294, 30, '1000 acid molecules') + tx(294, 58, '4 have split', { b: 1, c: 'c2', z: 15 }) + tx(294, 80, 'into H^+ and A^−') + tx(294, 116, '4 of 1000 = 0.4%', { b: 1 }) + tx(294, 138, '√(1.6 × 10^{−5}) = 0.0040', { c: S, z: 11.5 });
    return [436, 152, s];
  };

  F.redladder = function () {
    var s = '', n = [['acetic acid', 'CH_3COOH', 'l4', 'c4'], ['ethanal', 'CH_3CHO', 'l1', 'c1'], ['ethanol', 'CH_3CH_2OH', 'l3', 'c3']];
    n.forEach(function (q, k) { var y = 8 + k * 58; s += bx(140, y, 140, 38, q[2], q[3], 2, 8) + tx(210, y + 16, q[0], { a: 'm', b: 1 }) + tx(210, y + 31, q[1], M); if (k) s += ar(168, y - 4, 168, y - 16, 'c2', 2.4) + ar(252, y - 17, 252, y - 4, 'c1', 2.4); });
    s += ar(100, 160, 100, 14, 'c2', 3) + tx(88, 60, 'oxidation:', { a: 'e', b: 1, c: 'c2' }) + tx(88, 76, 'more bonds', { a: 'e' }) + tx(88, 91, 'to oxygen', { a: 'e' });
    s += ar(320, 14, 320, 160, 'c1', 3) + tx(332, 60, 'reduction:', { b: 1, c: 'c1' }) + tx(332, 76, 'LiAlH_4 goes') + tx(332, 91, 'all the way') + tx(332, 106, 'down');
    return [420, 170, s];
  };

  F.heating2 = function () {
    var g = plot({ at: [48, 10, 352, 128], x: [0, 3.3], y: [-40, 145], yt: [[0, '0'], [100, '100']], xl: 'energy added to 1 gram of ice (thousand joules)', yl: 'temperature (°C)', yw: 32, xt: [0, 1, 2, 3] });
    var a = 0.0418, b = a + 0.334, c = b + 0.418, d = c + 2.257, s = g.s;
    s += g.p([[0, -20], [a, 0]], 'c1', 3) + g.p([[a, 0], [b, 0]], 'c2', 4) + g.p([[b, 0], [c, 100]], 'c1', 3) + g.p([[c, 100], [d, 100]], 'c2', 4) + g.p([[d, 100], [d + 0.08, 140]], 'c1', 3);
    s += tx(g.X((c + d) / 2), g.Y(100) - 8, 'boiling: the molecules come apart', { a: 'm', b: 1, c: 'c2', h: 1 }) + tx(g.X((c + d) / 2), g.Y(100) + 17, 'the temperature does not change', { a: 'm', h: 1 }) + tx(g.X(b) + 10, g.Y(0) + 4, 'melting', { b: 1, c: 'c2', h: 1 }) + tx(g.X(0.74), g.Y(42), 'the water warms up: they move faster', { c: 'c1', h: 1 });
    return [420, 170, s];
  };

  F.nmrc = function () {
    var s = '', P = { a: [40, 58], b: [88, 86], o: [136, 58, 'O'], c: [184, 86], d: [232, 58], e: [280, 86], f: [232, 14] };
    s += mol(P, 'a-b b-o o-c c-d d-e d-f', { z: 15 });
    [['a', 1, 'c1', 'l1'], ['b', 2, 'c2', 'l2'], ['c', 3, 'c3', 'l3'], ['d', 4, 'c4', 'l4'], ['e', 5, 'c5', 'l5'], ['f', 5, 'c5', 'l5']].forEach(function (q) { var p = P[q[0]]; s += ci(p[0], p[1], 11, q[3], q[2], 1.8) + tx(p[0], p[1] + 4.5, q[1], { a: 'm', b: 1, c: q[2] }); });
    s += tx(296, 26, 'two carbons alike:', { c: 'c5', b: 1 }) + tx(296, 42, 'the branch and the end', { c: S, z: 11.5 }) + tx(296, 56, 'count as one signal', { c: S, z: 11.5 });
    s += ln(40, 142, 390, 142, 'soft', 1.6);
    [[15, 1], [19, 5, 1], [28, 4], [66, 2], [78, 3]].forEach(function (q) { var x = 390 - q[0] * 3.9; s += ln(x, 142, x, q[2] ? 104 : 118, 'ink', 2.4) + tx(x, q[2] ? 100 : 114, q[1], { a: 'm', b: 1, z: 11.5 }); });
    s += tx(215, 158, '^{13}C NMR: 5 signals', { a: 'm', b: 1 });
    return [430, 166, s];
  };

  F.dgk = function () {
    var g = plot({ at: [60, 12, 210, 128], x: [-20, 20], y: [-10, 10], xt: [-20, -10, 0, 10, 20], yt: [[-7.5, '−3'], [0, '1'], [7.5, '3']].map(function (q, k) { return [q[0], ['0.05', '1', '20'][k]]; }), xl: 'ΔG° (kJ/mol)', yl: 'K', yw: 38 });
    var s = bx(g.X(-20), g.Y(10), g.X(0) - g.X(-20), g.Y(0) - g.Y(10), 'l3') + bx(g.X(0), g.Y(0), g.X(20) - g.X(0), g.Y(-10) - g.Y(0), 'l2') + g.s + g.f(function (x) { return -x * 1000 / (8.314 * 298) * 7.5 / Math.log(20); }, -9.9, 9.9, 'ink', 3) + ln(g.X(-20), g.Y(0), g.X(20), g.Y(0), S, 1.5);
    s += tx(286, 46, 'ΔG° below zero:', { b: 1, c: 'c3' }) + tx(286, 62, 'K above 1, products win') + tx(286, 104, 'ΔG° above zero:', { b: 1, c: 'c2' }) + tx(286, 120, 'K below 1, reactants win');
    return [436, 176, s];
  };

  F.nucleotide = function () {
    var s = '', P = { o: [196, 40, 'O', 'c2'], a: [236, 64], b: [220, 108], c: [172, 108], d: [156, 64], e: [122, 44], f: [88, 60, 'O'], h: [220, 142, 'OH', 'c1'], g: [172, 142, 'OH', 'c1'], n: [274, 50, 'N'] };
    s += ci(196, 40, 14, 'l2') + bx(158, 130, 82, 23, 'l1', null, 0, 10) + mol(P, 'd-o o-a a-b b-c c-d d-e e-f b-h c-g a-n', { z: 15 });
    s += ci(46, 60, 20, 'l5', 'c5', 2) + tx(46, 65, 'P', { a: 'm', b: 1 }) + ln(67, 60, 78, 60, 'ink', 1.8) + bx(284, 32, 76, 36, 'l3', 'c3', 2, 8) + tx(322, 55, 'base', { a: 'm', b: 1 });
    s += tx(196, 16, 'ether: C–O–C', { a: 'm', b: 1, c: 'c2' }) + tx(252, 146, 'alcohol: OH', { b: 1, c: 'c1' }) + tx(46, 98, 'phosphate', { a: 'm', c: S }) + tx(196, 90, 'sugar', { a: 'm', c: S }) + tx(290, 104, 'no sulfur anywhere:', { c: S }) + tx(290, 120, 'no thiol', { c: S });
    return [420, 160, s];
  };

  F.methane = function () {
    var s = '', x = 126, y = 84, H = function (a, b) { return ci(a, b, 13, 'paper', 'ink', 1.8) + tx(a, b + 5, 'H', { a: 'm', b: 1 }); };
    s += ln(x, y, x, 28, 'ink', 3) + ln(x, y, x - 58, y + 26, 'ink', 3) + pa('M' + x + ' ' + y + 'L' + (x + 52) + ' ' + (y + 16) + 'L' + (x + 49) + ' ' + (y + 27) + 'Z', 'none', 0, 'ink');
    [0.25, 0.42, 0.59, 0.76, 0.93].forEach(function (t) { var a = x + 18 * t, b = y + 56 * t; s += ln(a - 5.5 * t, b + 1.8 * t, a + 5.5 * t, b - 1.8 * t, 'ink', 2); });
    s += H(x, 22) + H(x - 62, y + 28) + H(x + 58, y + 24) + H(x + 20, y + 64) + ci(x, y, 17, 'c1') + tx(x, y + 5, 'C', { a: 'm', b: 1, z: 15, c: 'paper' });
    s += K.arc(x, y, 34, 90, 204, 'c2', 2) + tx(x - 38, y - 16, '109.5°', { a: 'e', b: 1, c: 'c2' });
    s += tx(236, 46, '4 bonds, no lone pair', { b: 1 }) + tx(236, 66, 'The four corners are as far') + tx(236, 82, 'apart as they can be.') + tx(236, 112, 'a flat square would leave', { c: S }) + tx(236, 128, 'only 90° between them', { c: S });
    return [420, 164, s];
  };

  F.caphos = function () {
    var s = pa('M40 14v118q0 16 16 16h168q16 0 16 -16v-118', 'soft', 2.4) + bx(42, 36, 196, 111, 'l1', null, 0, 12), io = function (x, y, t, l, c, r2) { return ci(x, y, r2 || 14, l, c, 1.8) + tx(x, y + 4, t, { a: 'm', z: 10.5, b: 1, c: c }); };
    [[66, 58], [214, 54], [146, 50], [92, 92], [222, 92], [176, 82]].forEach(function (q) { s += io(q[0], q[1], 'NH_4^+', 'l3', 'c3', 15); });
    [[104, 56], [180, 52], [128, 86], [58, 96], [200, 74 + 34], [156, 104 - 0]].forEach(function (q) { s += io(q[0], q[1], 'Cl^−', 'l4', 'c4', 11); });
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (k) { s += k % 2 ? ci(74 + k * 18.5, 136, 9, 'c5') : ci(74 + k * 18.5, 134, 10, 'c2'); });
    s += tx(258, 60, 'spectators stay:', { b: 1 }) + tx(258, 77, 'ammonium', { c: 'c3', b: 1 }) + tx(258, 93, 'chloride', { c: 'c4', b: 1 }) + tx(258, 128, 'solid: Ca_3(PO_4)_2', { b: 1, c: 'c2' }) + ln(254, 134, 232, 136, S, 1.2);
    return [420, 156, s];
  };

  F.eka = function () {
    var s = '', w = 54, h = 38, x0 = 20, y0 = 12;
    [[['Al', '27'], ['Si', '28'], ['P', '31']], [['Ga', '70'], ['Ge', '72.6'], ['As', '75']], [['In', '115'], ['Sn', '119'], ['Sb', '122']]].forEach(function (r3, i) { r3.forEach(function (q, j) { var hot = i === 1 && j === 1; s += bx(x0 + j * w, y0 + i * h, w, h, hot ? 'l2' : 'fill', hot ? 'c2' : 'soft', hot ? 2.6 : 1.2) + tx(x0 + j * w + w / 2, y0 + i * h + 19, q[0], { a: 'm', b: 1, z: 15, c: hot ? 'c2' : 'ink' }) + tx(x0 + j * w + w / 2, y0 + i * h + 32, q[1], { a: 'm', z: 10.5, c: S }); }); });
    s += tx(236, 28, 'mass') + tx(236, 50, 'density') + tx(236, 72, 'colour') + tx(236, 94, 'oxide') + tx(318, 12, 'foretold', { a: 'm', b: 1, z: 11.5 }) + tx(390, 12, 'found', { a: 'm', b: 1, z: 11.5, c: 'c2' });
    [['72', '72.6'], ['5.5', '5.3'], ['dark gray', 'gray-white'], ['EsO_2', 'GeO_2']].forEach(function (q, k) { s += tx(318, 28 + k * 22, q[0], M) + tx(390, 28 + k * 22, q[1], { a: 'm', c: 'c2' }); });
    s += tx(326, 120, 'Mendeleev, 1871, and Winkler, 1886', { a: 'm', c: S, z: 11 });
    return [430, 132, s];
  };

  F.dielsalder = function () {
    var s = '', d = { a: [62, 26], b: [32, 50], c: [32, 88], d: [62, 112] }, e = { e: [118, 48], f: [118, 90] };
    s += mol(d, 'a=b b-c c=d', { z: 13 }) + mol(e, 'e=f');
    s += qa(46, 31, 72, 2, 112, 40, 'c2', 2.2) + qa(124, 70, 124 + 12, 122, 68, 118, 'c2', 2.2) + qa(42, 100, 14, 92, 27, 70, 'c2', 2.2);
    s += tx(40, 140, 'diene: 4 C', { a: 'm' }) + tx(136, 140, 'dienophile: 2 C', { a: 'm' }) + ar(176, 70, 226, 70, 'ink', 2.4) + tx(201, 58, 'one step', { a: 'm', z: 11.5 });
    var p = {}, n = 'abcdef'; for (var k = 0; k < 6; k++) { var t = (k * 60 - 90) * Math.PI / 180; p[n[k]] = [288 + 42 * Math.cos(t), 70 + 42 * Math.sin(t)]; }
    s += mol(p, 'a-b:c2 b-c c-d:c2 d-e e=f f-a') + tx(288, 140, 'a ring of six', { a: 'm', b: 1 }) + tx(346, 46, '2 new bonds', { b: 1, c: 'c2' }) + tx(346, 64, 'join them at') + tx(346, 80, 'the same time');
    return [430, 150, s];
  };

  F.homolumo = function () {
    var s = '', lv = function (x, y, c, t, e, a) { return ln(x, y, x + 74, y, c, 3.4) + (e ? ar(x + 30, y + 10, x + 30, y - 13, 'ink', 1.8) + ar(x + 44, y - 13, x + 44, y + 10, 'ink', 1.8) : '') + tx(a ? x + 80 : x - 6, y + 4, t, { a: a ? 's' : 'e', z: 12 }); };
    s += ar(16, 150, 16, 18, S, 1.8) + tx(26, 24, 'energy', { c: S });
    s += lv(90, 128, 'c1', 'HOMO', 1) + tx(127, 152, 'nucleophile', { a: 'm', b: 1, c: 'c1' });
    s += lv(218, 44, 'c2', 'LUMO', 0, 1) + tx(255, 152, 'electrophile', { a: 'm', b: 1, c: 'c2' }) + ar(255, 52, 255, 74, 'c2', 2.4) + ln(218, 80, 292, 80, 'c2', 3.4) + tx(298, 84, 'LUMO, lowered', { b: 1, c: 'c2' }) + tx(298, 98, 'by an acid catalyst', { z: 11.5, c: S });
    s += ln(192, 44, 214, 44, S, 1, '3 3') + ar(178, 124, 178, 48, S, 1.6, { both: 1 }) + ar(200, 124, 200, 84, 'c3', 2.4, { both: 1 }) + tx(206, 118, 'smaller gap: faster', { b: 1, c: 'c3' }) + ln(166, 128, 204, 128, S, 1, '3 3');
    return [420, 160, s];
  };

  F.vanthoff = function () {
    var s = '', d = [['NaCl', ['c1', 'c3'], 'up to 2'], ['MgCl_2', ['c2', 'c3', 'c3'], 'nearly 3'], ['glucose', ['c5'], '1'], ['MgSO_4', ['c2', 'c4'], '1.3 to 2']];
    d.forEach(function (q, k) { var y = 20 + k * 34, hot = k === 1; s += tx(74, y + 5, q[0], { a: 'e', b: hot, z: 14 }) + ar(84, y, 116, y, 'ink', 1.8); q[1].forEach(function (c, i) { var x = 140 + i * (k === 3 ? 24 : 38); s += c === 'c5' ? pa(K.poly([0, 1, 2, 3, 4, 5].map(function (j) { return [x + 14 * Math.cos(j * Math.PI / 3), y + 12 * Math.sin(j * Math.PI / 3)]; })) + 'Z', 'c5', 2, 'l5') : ci(x, y, 12, c, null) + tx(x, y + 5, c === 'c3' || c === 'c4' ? '−' : '+', { a: 'm', b: 1, c: 'paper', z: 15 }); }); s += tx(264, y + 5, 'factor ' + q[2], { b: hot, c: hot ? 'c2' : 'ink' }); });
    s += tx(196, 142, '2 ions, often in pairs', { z: 11.5, c: S }) ;
    return [420, 150, s];
  };

  F.bp4 = function () {
    var g = function (t) { return 96 + (t + 40) * 1.0; }, s = '', b = [['I_2', 184, 'c2', '106 electrons'], ['H_2O', 100, 'c1', 'hydrogen bonds'], ['Br_2', 59, 'c2', '70 electrons'], ['NH_3', -33, 'c1', 'weaker hydrogen bonds']];
    [-33, 0, 50, 100, 150, 200].forEach(function (t, k) { if (k) s += ln(g(t), 8, g(t), 132, 'grid', 1) + tx(g(t), 147, t, { a: 'm', z: 11 }); });
    b.forEach(function (q, k) { var y = 10 + k * 31; s += tx(48, y + 15, q[0], { a: 'e', b: 1, z: 14 }) + bx(56, y, g(q[1]) - 56, 20, q[2], null, 0, 2) + tx(g(q[1]) + 6, y + 15, String(q[1]).replace('-', '−') + ' °C', { b: 1, h: 1 }) + (k < 3 ? tx(64, y + 14.5, q[3], { c: 'paper', z: 11.5, b: 1 }) : tx(g(q[1]) + 54, y + 15, q[3], { z: 11.5, h: 1 })); });
    return [420, 164, s + tx(230, 161, 'boiling point (°C)', { a: 'm', z: 11.5 })];
  };

  F.seesaw = function () {
    var x = 116, y = 84, at = function (a, b) { return ci(a, b, 14, 'l3', 'c3', 2) + tx(a, b + 5, 'F', { a: 'm', b: 1 }); }, s = '';
    s += ln(x, 18, x, 150, 'ink', 3) + pa('M' + x + ' ' + y + 'L' + (x + 58) + ' ' + (y + 20) + 'L' + (x + 54) + ' ' + (y + 31) + 'Z', 'none', 0, 'ink');
    [0.3, 0.45, 0.6, 0.75, 0.9].forEach(function (t) { var a = x + 60 * t, b = y - 26 * t; s += ln(a - 2.5 * t, b - 6 * t, a + 2.5 * t, b + 6 * t, 'ink', 2); });
    s += ov(x - 32, y, 26, 14, 'l5', 'c5', 2) + ci(x - 38, y - 4, 2.8, 'c5') + ci(x - 38, y + 4, 2.8, 'c5') + at(x, 18) + at(x, 150) + at(x + 64, y + 30) + at(x + 66, y - 28) + ci(x, y, 17, 'l2', 'c2', 2) + tx(x, y + 5, 'S', { a: 'm', b: 1 });
    s += tx(50, y - 22, 'lone pair', { a: 'm', b: 1, c: 'c5' }) + ar(222, 84, 252, 84, 'ink', 2.2) + tx(237, 72, 'on its side', { a: 'm', z: 11.5 });
    s += pa('M334 92l-22 44h44z', 'c5', 2, 'l5') + ln(278, 104, 392, 74, 'ink', 4) + at(276, 92).replace(/14"/, '12"') + at(392, 62) + ln(334, 88, 318, 66, 'ink', 3) + ln(334, 88, 352, 66, 'ink', 3) + at(314, 54) + at(356, 54) + ci(334, 88, 12, 'l2', 'c2', 2) + tx(334, 92.5, 'S', { a: 'm', b: 1 }) + tx(334, 156, 'a seesaw', { a: 'm', b: 1 });
    return [420, 172, s];
  };

  F.cubes = function () {
    var s = '', cube = function (x, y, a, extra, t, n, hot) { var d = a * 0.42, v = [[0, 0], [a, 0], [a, a], [0, a]].map(function (q) { return [x + q[0], y + q[1]]; }), b = v.map(function (q) { return [q[0] + d, q[1] - d]; }), o = pa(poly(b) + 'Z', S, 1.4) + v.map(function (q, k) { return ln(q[0], q[1], b[k][0], b[k][1], S, 1.4); }).join('');
      o += b.map(function (q) { return ci(q[0], q[1], 7, 'l1', 'c1', 1.6); }).join('') + extra(x, y, a, d) + pa(poly(v) + 'Z', S, 1.6) + v.map(function (q) { return ci(q[0], q[1], 7, 'l1', 'c1', 1.6); }).join('');
      return o + tx(x + a / 2 + d / 2, y + a + 28, t, { a: 'm', b: hot }) + tx(x + a / 2 + d / 2, y + a + 45, n, { a: 'm', c: S, z: 11.5 }); };
    s += cube(20, 46, 66, function () { return ''; }, 'simple', '8 × 1/8 = 1 atom') + cube(162, 46, 66, function (x, y, a, d) { return ci(x + a / 2 + d / 2, y + a / 2 - d / 2, 9, 'c2'); }, 'body-centered', '1 + 1 = 2 atoms', 1) + cube(304, 46, 66, function (x, y, a, d) { return [[a / 2 + d, a / 2 - d], [d / 2, a / 2 - d / 2], [a / 2 + d / 2, a - d / 2], [a / 2 + d / 2, -d / 2], [a + d / 2, a / 2 - d / 2], [a / 2, a / 2]].map(function (q) { return ci(x + q[0], y + q[1], 6, 'c3'); }).join(''); }, 'face-centered', '1 + 6 × 1/2 = 4 atoms');
    return [420, 164, s];
  };

  F.radii = function () {
    var s = '', k = 0.3;
    [['O', 65, 2, 60, 'l3', 'c3'], ['Ga', 135, 4, 180, 'l1', 'c1'], ['Ba', 220, 6, 330, 'l2', 'c2']].forEach(function (q) { var R = q[1] * k; s += ci(q[3], 74, R, q[4], q[5], 2.2); for (var j = 1; j < q[2]; j++) s += ci(q[3], 74, R * j / q[2], 'none', q[5], 1, '2 3'); s += ci(q[3], 74, 2.4, 'ink') + tx(q[3], 158, q[0], { a: 'm', b: 1, z: 15 }) + tx(q[3], 174, q[2] + ' shells', M) + tx(q[3], 189, 'about ' + q[1] + ' pm', { a: 'm', c: S }); });
    return [420, 196, s];
  };

  F.exoeq = function () {
    var s = bx(12, 40, 128, 40, 'l1', 'c1', 1.8, 8) + tx(76, 65, 'CaO + CO_2', { a: 'm', b: 1, z: 14 }) + tx(166, 58, '⇌', { a: 'm', z: 22 }) + bx(190, 40, 92, 40, 'l3', 'c3', 1.8, 8) + tx(236, 65, 'CaCO_3', { a: 'm', b: 1, z: 14 }) + tx(298, 66, '+', { a: 'm', b: 1, z: 16 }) + bx(314, 40, 72, 40, 'l2', 'c2', 1.8, 8) + tx(350, 65, 'heat', { a: 'm', b: 1, z: 14, c: 'c2' });
    s += tx(350, 14, 'add more heat', { a: 'm', b: 1, c: 'c2' }) + ar(350, 19, 350, 37, 'c2', 2.4) + ar(300, 104, 90, 104, 'c2', 3.4) + tx(196, 124, 'the reaction uses it up: it goes to the left', M) + tx(196, 142, 'the limestone breaks down', { a: 'm', c: S });
    return [400, 152, s];
  };

  F.oxyions = function () {
    var s = '', n = [['perchlorate', 4], ['chlorate', 3], ['chlorite', 2], ['hypochlorite', 1]], ang = { 4: [90, 0, 270, 180], 3: [90, 0, 180], 2: [0, 180], 1: [0] };
    n.forEach(function (q, k) { var x = 54 + k * 104, y = 62; ang[q[1]].forEach(function (a) { var t = a * Math.PI / 180, X = x + 32 * Math.cos(t), Y = y - 32 * Math.sin(t); s += ln(x, y, X, Y, 'ink', 2.4) + ci(X, Y, 11, 'l2', 'c2', 1.8) + tx(X, Y + 4.5, 'O', { a: 'm', b: 1, c: 'c2' }); });
      s += ci(x, y, 14, 'l3', 'c3', 2) + tx(x, y + 4.5, 'Cl', { a: 'm', b: 1 }) + tx(x, 128, ['ClO_4^−', 'ClO_3^−', 'ClO_2^−', 'ClO^−'][k], { a: 'm', b: 1, z: 15 }) + tx(x, 148, q[0], { a: 'm', b: k === 3, c: k === 3 ? 'c2' : 'ink' }); });
    return [420, 156, s];
  };

  /* ---------------------------------------------------------------- the third 50 questions */

  /* words centred on x: plain, and bold */
  function mt(x, y, s, c, z) { return tx(x, y, s, { a: 'm', c: c, z: z }); }
  function mb(x, y, s, c, z) { return tx(x, y, s, { a: 'm', b: 1, c: c, z: z }); }
  /* scattered but always the same: a number from 0 to 1 for item k */
  function rnd(k, salt) { return Math.abs(Math.sin(k * 12.9898 + salt * 78.233) * 43758.5453) % 1; }
  /* a ring of six corners at (x, y): corner 0 at the upper right, then counted against the clock */
  function six(x, y, R) { var p = {}, k; for (k = 0; k < 6; k++) p['r' + k] = [x + R * Math.cos((30 + 60 * k) * Math.PI / 180), y - R * Math.sin((30 + 60 * k) * Math.PI / 180)]; return p; }

  F.hexadentate = function () {
    var X = 120, Y = 92, P = { o1: [120, 22], o2: [120, 162], o3: [64, 64], o4: [176, 64], n1: [80, 124], n2: [160, 124] }, s = '';
    var loop = function (a, b, bx1, by1) { return pa('M' + P[a].join(' ') + 'Q' + bx1 + ' ' + by1 + ' ' + P[b].join(' '), S, 2.4); };
    s += loop('n1', 'n2', 120, 150) + loop('n1', 'o3', 28, 112) + loop('n2', 'o4', 212, 112) + loop('n1', 'o1', -34, 24) + loop('n2', 'o2', 220, 186);
    Object.keys(P).forEach(function (k) { s += ln(X, Y, P[k][0], P[k][1], 'c5', 2.4, '5 3'); });
    Object.keys(P).forEach(function (k) { var n = k[0] === 'n'; s += ion(P[k][0], P[k][1], 12, n ? 'N' : 'O', n ? 'l1' : 'l2', n ? 'c1' : 'c2', 14); });
    s += ion(X, Y, 18, 'M', 'l5', 'c5', 16);
    s += tx(236, 46, 'EDTA holds the metal', { b: 1, z: 14 }) + tx(236, 66, 'at six places:') + tx(236, 90, '2 nitrogens', { b: 1, c: 'c1' }) + tx(236, 108, '4 oxygens', { b: 1, c: 'c2' }) + tx(236, 134, 'The grey loops are the rest') + tx(236, 150, 'of the one long molecule.');
    return [424, 182, s];
  };

  F.nitration = function () {
    var a = six(70, 86, 30), b = six(330, 86, 30), s = K.ring(70, 86, 30) + K.ring(330, 86, 30);
    s += ln(a.r0[0], a.r0[1], a.r0[0] + 14, a.r0[1] - 8, 'ink', 1.8) + mb(a.r0[0] + 23, a.r0[1] - 7, 'H', 'c1', 14) + mt(70, 144, 'benzene');
    s += ar(146, 86, 262, 86, 'ink', 2.4) + mb(204, 76, 'NO_2^+', 'c2', 15) + mt(204, 104, 'made from nitric') + mt(204, 119, 'and sulfuric acid');
    s += ln(b.r0[0], b.r0[1], b.r0[0] + 14, b.r0[1] - 8, 'ink', 1.8) + tx(b.r0[0] + 16, b.r0[1] - 7, 'NO_2', { b: 1, c: 'c2', z: 14 }) + mb(330, 144, 'nitrobenzene') + mb(404, 118, '+ H^+', 'c1');
    return [430, 152, s];
  };

  F.saturated = function () {
    var s = '', col = function (x, t, n, hs, c, note) {
      var A = { a: [x - 20, 78, 'C'], b: [x + 20, 78, 'C'] }, B = ['a' + (n === 1 ? '-' : n === 2 ? '=' : '#') + 'b'], h = { 6: [[-20, 0, -1], [-20, -38, 0], [-20, 0, 1], [20, 0, -1], [20, 38, 0], [20, 0, 1]], 4: [[-20, -26, -0.76], [-20, -26, 0.76], [20, 26, -0.76], [20, 26, 0.76]], 2: [[-20, -38, 0], [20, 38, 0]] }[hs];
      h.forEach(function (q, i) { A['h' + i] = [x + q[0] + q[1], 78 + q[2] * 38, 'H', 'c1']; B.push((q[0] < 0 ? 'a' : 'b') + '-h' + i); });
      return K.mol(A, B.join(' '), { z: 15 }) + mb(x, 18, t, c) + mt(x, 146, note) + mb(x, 163, 'C_2H_' + hs, 'c1');
    };
    s += col(74, 'saturated', 1, 6, 'c3', 'single bonds') + col(214, 'unsaturated', 2, 4, 'c2', 'a double bond') + col(354, 'unsaturated', 3, 2, 'c2', 'a triple bond');
    return [428, 172, s];
  };

  F.p4o6 = function () {
    var P = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], O = [], B = [], i, j, X = 96, Y = 92, s = '';
    for (i = 0; i < 4; i++) for (j = i + 1; j < 4; j++) { var m = [0, 1, 2].map(function (q) { return (P[i][q] + P[j][q]) / 2 * 1.42; }); O.push(m); B.push([P[i], m], [P[j], m]); }
    var rot = function (v) { var a = 0, b = 0.3, x = v[0] * Math.cos(a) - v[2] * Math.sin(a), z = v[0] * Math.sin(a) + v[2] * Math.cos(a); return [X + 46 * x, Y - 46 * (v[1] * Math.cos(b) - z * Math.sin(b)), v[1] * Math.sin(b) + z * Math.cos(b)]; };
    var D = B.map(function (q) { var a = rot(q[0]), b = rot(q[1]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = (b[0] - a[0]) / L, w = (b[1] - a[1]) / L; return [(a[2] + b[2]) / 2, L > 28 ? ln(a[0] + 14 * u, a[1] + 14 * w, b[0] - 12 * u, b[1] - 12 * w, S, 3) : '']; }).concat(P.map(function (v) { var a = rot(v); return [a[2] + 0.1, ion(a[0], a[1], 13, 'P', 'l5', 'c5', 14)]; }), O.map(function (v) { var a = rot(v); return [a[2] + 0.1, ion(a[0], a[1], 11, 'O', 'l2', 'c2', 13)]; }));
    D.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (q) { s += q[1]; });
    s += tx(212, 34, 'one mole is 220 g', { b: 1 }) + tx(212, 66, '56% is P: ' + (220 * 0.56).toFixed(0) + ' g', {}) + tx(212, 84, (220 * 0.56).toFixed(0) + ' ÷ 31 = ' + (220 * 0.56 / 31).toFixed(0) + ' P', { b: 1, c: 'c5' }) + tx(212, 112, 'the rest is O: ' + (220 * 0.44).toFixed(0) + ' g') + tx(212, 130, (220 * 0.44).toFixed(0) + ' ÷ 16 = ' + (220 * 0.44 / 16).toFixed(0) + ' O', { b: 1, c: 'c2' }) + tx(212, 160, 'P_4O_6', { b: 1, z: 16 });
    return [400, 182, s];
  };

  F.catalysthill = function () {
    var L = 46, s = pa('M40 14V160H300', S, 1.5) + tx(30, 90, 'energy', { a: 'm', r: -90 }) + mt(170, 176, 'how far the reaction has gone'), hill = function (top, c, w, d) { return pa('M' + L + ' 112H84C124 112 134 ' + top + ' 168 ' + top + 'S212 142 252 142H290', c, w, 'none', d); };
    s += hill(26, 'c2', 2.8) + hill(74, 'c3', 2.8) + ln(L, 112, 180, 112, 'grid', 1.3, '4 3');
    s += ar(148, 112, 148, 34, 'c2', 2) + ar(172, 112, 172, 78, 'c3', 2) + mb(72, 104, 'start') + mb(272, 134, 'end');
    s += tx(236, 34, 'without a catalyst', { b: 1, c: 'c2' }) + tx(236, 50, 'a high activation energy') + tx(236, 82, 'with a catalyst', { b: 1, c: 'c3' }) + tx(236, 98, 'a lower one');
    return [410, 182, s];
  };

  F.hexenes = function () {
    var s = '', row = function (y, d, t) { var A = {}, B = [], k; for (k = 0; k < 6; k++) A['c' + k] = [40 + k * 34, y + (k % 2 ? 0 : 20)]; for (k = 0; k < 5; k++) B.push('c' + k + (k === d ? '=' : '-') + 'c' + (k + 1)); return K.mol(A, B.join(' '), {}) + tx(238, y + 16, t, { b: 1 }); };
    s += row(16, 0, '1-hexene') + row(66, 1, '2-hexene') + row(116, 2, '3-hexene');
    s += tx(320, 60, 'From the other', { c: S }) + tx(320, 76, 'end the names', { c: S }) + tx(320, 92, 'start again.', { c: S }) + mt(210, 164, 'The double bond can stand in three places: C_6H_{12} each time.');
    return [420, 172, s];
  };

  F.collision = function () {
    var s = '', AB = function (x, y) { return ci(x, y, 14, 'l1', 'c1', 2) + ci(x + 23, y, 10, 'l2', 'c2', 2); }, C = function (x, y) { return ci(x, y, 12, 'l3', 'c3', 2); };
    [['too slow', 12], ['wrong side', 152], ['fast, right side', 292]].forEach(function (q, k) {
      var x = q[1]; s += bx(x - 6, 26, 130, 110, k === 2 ? 'none' : 'none', k === 2 ? 'c3' : S, k === 2 ? 2.4 : 1.4, 8) + mb(x + 59, 18, q[0], k === 2 ? 'c3' : 'ink');
      if (k === 0) s += AB(x + 18, 58) + C(x + 104, 58) + ar(x + 90, 58, x + 72, 58, 'c3', 2) + mt(x + 59, 112, 'they bounce');
      if (k === 1) s += AB(x + 78, 58) + C(x + 14, 58) + ar(x + 28, 58, x + 60, 58, 'c3', 3) + mt(x + 59, 112, 'they bounce');
      if (k === 2) s += AB(x + 18, 54) + C(x + 106, 54) + ar(x + 92, 54, x + 56, 54, 'c3', 3) + ar(x + 59, 70, x + 59, 88, 'ink', 2) + ci(x + 22, 108, 14, 'l1', 'c1', 2) + ci(x + 76, 108, 10, 'l2', 'c2', 2) + C(x + 98, 108);
    });
    s += mt(210, 158, 'Contact is not enough. Most collisions change nothing.');
    return [420, 166, s];
  };

  F.networksolid = function () {
    var s = mb(96, 16, 'diamond: a network solid') + mb(318, 16, 'argon: an atomic solid'), r, k;
    for (r = 0; r < 4; r++) for (k = 0; k < 6; k++) { var x = 26 + k * 28, y = 40 + r * 28; if (k < 5) s += ln(x, y, x + 28, y, 'c1', 3.4); if (r < 3) s += ln(x, y, x, y + 28, 'c1', 3.4); }
    for (r = 0; r < 4; r++) for (k = 0; k < 6; k++) s += ci(26 + k * 28, 40 + r * 28, 7, 'l1', 'c1', 2);
    for (r = 0; r < 4; r++) for (k = 0; k < 6; k++) s += ci(248 + k * 28, 40 + r * 28, 11.5, 'l4', 'c4', 1.8);
    s += mt(96, 152, 'a bond between all neighbours') + mb(96, 169, 'melts above 3,500 °C', 'c1') + mt(318, 152, 'only weak dispersion forces') + mb(318, 169, 'melts at −189 °C', 'c4');
    return [424, 176, s];
  };

  F.electrophile = function () {
    var s = mb(90, 20, 'nucleophile', 'c1', 14) + mb(320, 20, 'electrophile', 'c2', 14);
    s += mb(90, 92, 'HO^−', 'c1', 22) + ci(120, 80, 2.8, 'c1') + ci(120, 90, 2.8, 'c1');
    s += ov(290, 86, 20, 10, 'l2', 'c2', 1.8, 0, '4 3') + mb(322, 92, 'C^+', 'c2', 22) + ln(332, 74, 346, 54, 'ink', 1.8) + ln(332, 98, 346, 116, 'ink', 1.8) + mb(354, 52, 'H') + mb(354, 128, 'H') + ln(338, 86, 358, 86, 'ink', 1.8) + mb(366, 91, 'H');
    s += qa(126, 78, 196, 20, 272, 78, 'c1', 2.6) + mt(196, 104, 'a pair of electrons', 'c1') + ln(286, 98, 268, 126, 'c2', 1.2) + mt(256, 140, 'empty orbital', 'c2') + mt(90, 140, 'gives a pair', 'c1');
    return [420, 152, s];
  };

  F.isobars = function () {
    var s = '', w = 4.6;
    [['cobalt-57', 27], ['iron-57', 26], ['manganese-57', 25]].forEach(function (q, k) { var y = 34 + k * 40, x = 110; s += tx(x - 8, y + 18, q[0], { a: 'e', b: 1 }) + bx(x, y, q[1] * w, 26, 'l2', 'c2', 1.6) + bx(x + q[1] * w, y, (57 - q[1]) * w, 26, 'l1', 'c1', 1.6) + mb(x + q[1] * w / 2, y + 18, q[1], 'c2') + mb(x + q[1] * w + (57 - q[1]) * w / 2, y + 18, 57 - q[1], 'c1') + tx(x + 57 * w + 8, y + 18, '57'); });
    s += mb(172, 22, 'protons', 'c2') + mb(302, 22, 'neutrons', 'c1') + mt(240, 172, 'fewer protons, so more neutrons in the same total');
    return [420, 178, s];
  };

  F.nladder = function () {
    var Y = function (n) { return 160 - 138 * (1 - 1 / (n * n)); }, s = pa('M40 168V10', S, 1.5) + K.head(40, 8, -Math.PI / 2, S, 7) + tx(30, 90, 'energy', { a: 'm', r: -90 }), n, k, nm = ['s', 'p', 'd', 'f'];
    for (n = 1; n < 4; n++) { s += tx(50, Y(n) + 4, 'n = ' + n, { b: 1, c: 'c1' }); for (k = 0; k < n; k++) s += level(100 + k * 62, 146 + k * 62, Y(n), 'c' + (k + 1), 3) + mt(123 + k * 62, Y(n) - 5, n + nm[k], 'c' + (k + 1)); }
    s += tx(306, 34, 'the same n,', { b: 1 }) + tx(306, 50, 'the same energy') + tx(306, 90, 'In larger atoms s, p') + tx(306, 106, 'and d differ a little,') + tx(306, 122, 'and n still decides') + tx(306, 138, 'the most.') + tx(156, 164, 'hydrogen', { c: S });
    return [430, 174, s];
  };
  function level(x1, x2, y, c, w) { return K.level(x1, x2, y, c, w); }

  F.pvst = function () {
    var g = plot({ at: [40, 10, 250, 134], x: [-300, 100], y: [0, 3], xt: [[-273, '−273'], [-200, '−200'], [-100, '−100'], [0, '0'], [100, '100']], xl: 'temperature in °C', yl: 'pressure' }), s = g.s;
    [[2.0, 'c2'], [1.3, 'c1'], [0.7, 'c3']].forEach(function (q) { var f = function (t) { return q[0] * (t + 273.15) / 273.15; }; s += g.f(f, -273.15, -180, q[1], 2, '5 4') + g.f(f, -180, 100, q[1], 2.8); });
    s += g.dot(-273.15, 0, 'ink', 5) + tx(304, 40, 'three gases,') + tx(304, 56, 'one meeting point', { b: 1 }) + tx(304, 88, '−273 °C is the') + tx(304, 104, 'absolute zero:') + tx(304, 120, 'no pressure left');
    return [420, 182, s];
  };

  F.acidsalt = function () {
    var s = beaker(10, 30, 178, 128, 18) + beaker(232, 30, 178, 128, 18) + mb(99, 18, 'in pure water') + mb(321, 18, 'in 1 M HCl', 'c2');
    var solid = function (x, n) { return many(n, function (k) { return bx(x + (k % 7) * 17 - (Math.min(n, 7) * 17) / 2, 142 - Math.floor(k / 7) * 13, 15, 12, 'l5', 'c5', 1.4, 2); }); };
    s += solid(99, 14) + ion(60, 74, 13, 'Ca^2+'.replace('2+', '{2+}'), 'l4', 'c4', 9.5) + ion(136, 78, 19, 'HPO_4^{2−}', 'l3', 'c3', 8.5) + mt(99, 116, 'CaHPO_4 stays solid');
    s += solid(321, 3) + ion(262, 66, 13, 'Ca^{2+}', 'l4', 'c4', 9.5) + ion(382, 118, 13, 'Ca^{2+}', 'l4', 'c4', 9.5) + ion(316, 82, 20, 'H_2PO_4^−', 'l2', 'c2', 8.5) + ion(376, 72, 20, 'H_2PO_4^−', 'l2', 'c2', 8.5) + ion(268, 114, 20, 'H_2PO_4^−', 'l2', 'c2', 8.5);
    s += tx(4, 178, 'H^+ + HPO_4^{2−} → H_2PO_4^−', { b: 1 }) + tx(236, 178, 'so more solid goes into solution');
    return [424, 186, s];
  };

  F.battvscell = function () {
    var s = mb(92, 16, 'battery') + mb(312, 16, 'fuel cell', 'c1');
    s += bx(30, 48, 124, 92, 'fill', 'ink', 2.6, 8) + bx(70, 38, 14, 10, 'ink') + bx(104, 38, 14, 10, 'ink') + bx(42, 60, 40, 68, 'l2', 'c2', 1.6, 3) + bx(102, 60, 40, 68, 'l1', 'c1', 1.6, 3) + mt(92, 158, 'all the fuel is inside') + mt(92, 173, 'then it must be charged');
    s += bx(250, 48, 124, 92, 'fill', 'ink', 2.6, 8) + bx(292, 58, 40, 72, 'l5', 'c5', 1.6, 3) + mt(312, 98, 'cell') + ar(200, 72, 250, 72, 'c1', 3) + mb(216, 62, 'H_2', 'c1') + ar(424, 72, 374, 72, 'c2', 3) + mb(406, 62, 'O_2', 'c2') + ar(374, 122, 424, 122, 'c1', 2.4) + mb(404, 138, 'H_2O', 'c1') + mt(312, 158, 'fuel comes in as it runs') + mt(312, 173, 'no charging');
    return [430, 180, s];
  };

  F.zaitsev = function () {
    var A = function (x, o) { var p = { a: [x, 82], b: [x + 28, 66], c: [x + 56, 82], d: [x + 84, 66], m: o ? [x + 14, 40] : [x + 28, 36] }; if (o) p.i = [x + 42, 38, 'I', 'c4']; return p; };
    var s = K.mol(A(26, 1), 'a-b b-c c-d b-m b-i', { z: 15 }) + mt(66, 110, '2-iodo-2-methylbutane', null, 11.5) + ar(130, 66, 170, 66, 'ink', 2.4) + mb(150, 54, 'OH^−', 'c1') + mt(150, 84, 'heat');
    s += K.mol(A(184), 'a-b b=c c-d b-m', {}) + mb(226, 110, '2-methyl-2-butene', 'c3') + mt(226, 126, 'most of it', 'c3') + K.mol(A(322), 'a=b b-c c-d b-m', {}) + mb(366, 110, '2-methyl-1-butene') + mt(366, 126, 'a little');
    [[184, 82], [212, 36], [268, 66]].forEach(function (p) { s += ci(p[0], p[1], 5, 'c3'); });
    [[350, 36], [378, 82]].forEach(function (p) { s += ci(p[0], p[1], 5, S); });
    s += mt(210, 154, 'Count the carbons on the double bond: three is better than two.');
    return [430, 162, s];
  };

  F.bondlengths = function () {
    var s = '', k = 1.05;
    [['N_2', 110, '#', 'c1', 'l1'], ['O_2', 121, '=', 'c2', 'l2'], ['F_2', 142, '-', 'c3', 'l3'], ['Cl_2', 199, '-', 'c4', 'l4']].forEach(function (q, i) {
      var y = 24 + i * 40, x = 70, X = x + q[1] * k, R = q[0] === 'Cl_2' ? 15 : 11, n = { '#': [-4, 0, 4], '=': [-3, 3], '-': [0] }[q[2]];
      s += tx(36, y + 5, q[0], { a: 'e', b: 1, z: 14 }); n.forEach(function (d) { s += ln(x, y + d, X, y + d, 'ink', 2); });
      s += ci(x, y, R, q[4], q[3], 2) + ci(X, y, R, q[4], q[3], 2) + tx(300, y + 5, q[1] + ' pm', { b: 1 }) + tx(354, y + 5, { '#': 'triple', '=': 'double', '-': 'single' }[q[2]]);
    });
    return [410, 168, s];
  };

  F.h2ions = function () {
    var s = '';
    [['H_2^+', 1, '1/2'], ['H_2^−', 3, '1/2'], ['H_2^{2−}', 4, '0']].forEach(function (q, k) {
      var x = 78 + k * 132, e = function (n, y) { return (n > 0 ? ar(x - 6, y + 13, x - 6, y - 12, 'c1', 2) : '') + (n > 1 ? ar(x + 6, y - 12, x + 6, y + 13, 'c1', 2) : ''); };
      s += mb(x, 20, q[0], null, 16) + level(x - 26, x + 26, 62, 'c2', 2.6) + level(x - 26, x + 26, 122, 'c3', 2.6) + e(Math.min(2, q[1]), 122) + e(q[1] - 2, 62) + mt(x, 152, 'bond order ' + q[2]) + mb(x, 169, q[2] === '0' ? 'no bond' : 'half a bond', q[2] === '0' ? 'c2' : 'c3');
    });
    s += tx(396, 66, 'antibonding', { c: 'c2', b: 1 }) + tx(396, 126, 'bonding', { c: 'c3', b: 1 });
    return [480, 176, s];
  };

  F.cyclohex = function () {
    var a = six(76, 84, 34), b = six(320, 84, 34), s = K.mol(a, 'r0-r1 r1-r2 r2-r3 r3-r4 r4-r5 r5=r0', { ring: ['r5=r0'], side: -5 }) + K.mol(b, 'r0-r1 r1-r2 r2-r3 r3-r4 r4-r5 r5-r0', {});
    s += ln(b.r0[0], b.r0[1], b.r0[0] + 18, b.r0[1] - 12, 'c2', 2) + mb(b.r0[0] + 26, b.r0[1] - 12, 'H', 'c2', 15) + ln(b.r5[0], b.r5[1], b.r5[0] + 18, b.r5[1] + 12, 'c2', 2) + mb(b.r5[0] + 26, b.r5[1] + 24, 'H', 'c2', 15);
    s += ar(142, 84, 252, 84, 'ink', 2.4) + mb(196, 74, 'H_2', 'c2', 15) + mt(196, 102, 'a metal such as Pd') + mt(76, 142, 'cyclohexene') + mb(76, 160, 'C_6H_{10}') + mt(320, 142, 'cyclohexane') + mb(320, 160, 'C_6H_{12}', 'c2');
    return [420, 168, s];
  };

  F.hjumps = function () {
    var E = function (n) { return n ? -13.6 / (n * n) : 0; }, Y = function (e) { return 16 - e * 10.6; }, s = '';
    [1, 2, 3, 4, 0].forEach(function (n) { s += ln(70, Y(E(n)), 300, Y(E(n)), n ? 'ink' : S, n ? 2 : 1.6, n ? null : '5 4'); });
    s += tx(62, Y(E(1)) + 4, 'n = 1', { a: 'e' }) + tx(62, Y(E(2)) + 5, 'n = 2', { a: 'e' }) + tx(62, Y(E(3)) + 6, 'n = 3', { a: 'e', z: 11 }) + tx(62, Y(0) + 2, 'free', { a: 'e', c: S });
    s += ar(110, Y(E(1)), 110, Y(E(2)), 'c1', 3) + tx(120, 104, '1s → 2p', { b: 1, c: 'c1' }) + tx(120, 120, (E(2) - E(1)).toFixed(1) + ' eV');
    s += ar(200, Y(E(2)), 200, Y(E(4)), 'c2', 3) + ar(270, Y(E(3)), 270, Y(0), 'c3', 3) + tx(204, 72, '2s → 4p', { b: 1, c: 'c2', a: 'm' }) + tx(204, 88, (E(4) - E(2)).toFixed(2) + ' eV', M);
    s += tx(308, 22, '3s → free', { b: 1, c: 'c3' }) + tx(308, 38, (-E(3)).toFixed(2) + ' eV') + tx(308, 100, 'The levels crowd') + tx(308, 116, 'together at the top.');
    return [430, 168, s];
  };

  F.nano3 = function () {
    var s = ion(70, 84, 26, 'Na^+', 'l4', 'c4', 18) + mt(70, 132, 'sodium ion') + ar(112, 84, 182, 84, 'c2', 2.4, { both: 1 }) + mb(147, 72, '+ and −', 'c2') + mt(147, 106, 'ionic', 'c2');
    s += K.mol({ n: [282, 92, 'N', 'c1'], a: [282, 48, 'O', 'c2'], b: [240, 116, 'O', 'c2'], c: [324, 116, 'O', 'c2'] }, 'n=a n-b n-c', { z: 18 }) + pa('M214 30H204V134H214M350 30H360V134H350', 'ink', 2) + mb(370, 38, '−', null, 18);
    s += mt(282, 152, 'nitrate ion: shared pairs inside') + mb(282, 169, 'covalent', 'c1');
    return [420, 176, s];
  };

  F.nickel = function () {
    var s = '', X = [8, 150, 292];
    X.forEach(function (x, k) { for (var j = 0; j < 7; j++) s += ci(x + 9 + j * 18.4, 122, 9.6, 'fill', S, 1.6); });
    var H = function (x, y) { return ion(x, y, 9, 'H', 'l2', 'c2', 11); }, C = function (x, y) { return ion(x, y, 11, 'C', 'l1', 'c1', 13); };
    s += ln(30, 54, 50, 54, 'ink', 2.4) + H(28, 54) + H(48, 54) + ar(38, 68, 38, 98, 'c2', 2) + mt(66, 24, 'H_2 lands');
    s += H(168, 104) + H(204, 104) + ln(236, 84, 262, 84, 'ink', 2.4) + ln(236, 90, 262, 90, 'ink', 2.4) + C(236, 87) + C(262, 87) + mt(212, 24, 'the H–H bond breaks,') + mt(212, 40, 'C=C comes near');
    s += ln(332, 80, 366, 80, 'ink', 2.4) + ln(332, 80, 322, 56, 'ink', 2.4) + ln(366, 80, 376, 56, 'ink', 2.4) + C(332, 80) + C(366, 80) + H(322, 54) + H(376, 54) + mt(352, 24, 'an H on each carbon');
    s += mb(212, 154, 'nickel', S) + ar(136, 80, 148, 80, 'ink', 2) + ar(280, 80, 292, 80, 'ink', 2) + mt(212, 172, 'The nickel is not used up.');
    return [426, 178, s];
  };

  F.chair13 = function () {
    var X = 122, Y = 88, U = 46, tilt = 17 * Math.PI / 180, turn = -14 * Math.PI / 180, P = function (x, y, z) { var a = x * Math.cos(turn) - y * Math.sin(turn), b = x * Math.sin(turn) + y * Math.cos(turn); return [X + U * a, Y - U * (z * Math.cos(tilt) + b * Math.sin(tilt)) , b]; };
    var at = [], s = '', k, up; for (k = 0; k < 6; k++) at.push([1.0 * Math.cos(k * Math.PI / 3) * 1.45 / 1.0 * 0.98, Math.sin(k * Math.PI / 3) * 1.42, (k % 2 ? -1 : 1) * 0.25]);
    var q = at.map(function (v) { return P(v[0], v[1], v[2]); });
    for (k = 0; k < 6; k++) { var a = q[k], b = q[(k + 1) % 6], front = (a[2] + b[2]) / 2 < -0.7; s += ln(a[0], a[1], b[0], b[1], 'ink', front ? 4.4 : 2.2); }
    var sub = function (k, t, c) { var v = at[k], r = Math.hypot(v[0], v[1]); up = v[2] > 0 ? 1 : -1; var e = P(v[0] + v[0] / r * 0.94, v[1] + v[1] / r * 0.94, v[2] - up * 0.33), x = P(v[0], v[1], v[2] + up * 0.72); return ln(q[k][0], q[k][1], e[0], e[1], c, 2.8) + ln(q[k][0], q[k][1], x[0], x[1], S, 1.8) + mt(x[0], x[1] + (up > 0 ? -3 : 12), 'H', S) + tx(e[0] + (e[0] > X ? 4 : -4), e[1] + 5, t, { a: e[0] > X ? 's' : 'e', b: 1, c: c, z: 14 }); };
    s += sub(0, 'C(CH_3)_3', 'c1') + sub(4, 'Cl', 'c2');
    s += tx(296, 38, 'cis, and both equatorial', { b: 1 }) + tx(296, 58, 'they point outward and') + tx(296, 74, 'touch no other H') + tx(296, 128, 'After a ring flip both') + tx(296, 144, 'would stand axial,') + tx(296, 160, 'in each other’s way.');
    return [440, 172, s];
  };

  F.amylose = function () {
    var hex = function (x, y, c, t) { var p = [], k; for (k = 0; k < 6; k++) p.push([x + 13 * Math.cos((k * 60 + (t || 0)) * Math.PI / 180), y + 13 * Math.sin((k * 60 + (t || 0)) * Math.PI / 180)]); return pa(poly(p) + 'Z', 'c' + c, 2, 'l' + c); };
    var s = tx(6, 18, 'starch: alpha links', { b: 1, c: 'c5' }) + tx(6, 116, 'cellulose: beta links', { b: 1, c: 'c3' }), k, at = [];
    for (k = 0; k < 19; k++) at.push([20 + k * 13.4 - 11 * Math.sin(k * Math.PI / 3), 60 - 24 * Math.cos(k * Math.PI / 3), Math.sin(k * Math.PI / 3 + Math.PI / 2 * 0)]);
    s += pa(smooth(at), S, 2.4);
    at.slice().sort(function (a, b) { return a[2] - b[2]; }).forEach(function (q) { s += hex(q[0], q[1], 5); });
    for (k = 0; k < 9; k++) s += (k < 8 ? ln(24 + k * 31 + 13, 142 + (k % 2 ? -3 : 3), 24 + (k + 1) * 31 - 13, 142 + (k % 2 ? 3 : -3), 'c2', 3) : '') + hex(24 + k * 31, 142, 3);
    s += tx(300, 56, 'a coil of about six') + tx(300, 72, 'glucoses in each turn') + tx(300, 88, 'we can digest it', { b: 1 }) + tx(300, 136, 'every other one is') + tx(300, 152, 'turned over: straight') + tx(300, 168, 'we cannot', { b: 1 });
    return [436, 176, s];
  };

  F.carbonyls = function () {
    var s = '', X = [58, 162, 266, 370];
    var A = function (x, r, rt) { return K.mol({ m: [x - 30, 92], c: [x, 74], o: [x, 38, 'O', 'c2'], r: [x + 32, 92, r, 'c1'] }, 'm-c c=o c-r', { z: 15 }) + mt(x, 128, rt[0], null, 13) + mt(x, 144, rt[1], S, 11.5); };
    s += A(X[0], 'OH', ['carboxylic', 'acid']) + A(X[1], 'H', ['aldehyde', '']) + A(X[2], 'NH_2', ['amide', '']);
    s += K.mol({ a: [X[3] - 40, 92], b: [X[3] - 20, 74], o: [X[3] + 2, 92, 'O', 'c2'], c: [X[3] + 24, 74], d: [X[3] + 44, 92] }, 'a-b b-o o-c c-d', { z: 15 }) + mt(X[3], 128, 'ether', null, 13);
    X.slice(0, 3).forEach(function (x) { s += ov(x, 54, 17, 32, 'none', 'c3', 2, 0, '5 4'); });
    s += mb(162, 16, 'C=O', 'c3', 14) + mb(370, 16, 'no C=O', S, 14);
    return [430, 152, s];
  };

  F.lewisab = function () {
    var s = '', box = function (x, t, sub, c) { return bx(x, 26, 96, 100, 'none', c, 1.8, 8) + mb(x + 48, 146, t) + mt(x + 48, 162, sub, c); };
    s += mb(54, 18, 'gives a pair', 'c1') + mb(266, 18, 'takes a pair', 'c2') + box(6, 'NH_3', 'Lewis base', 'c1') + box(110, 'AlCl_3', 'Lewis acid', 'c2') + box(214, 'CO_2', 'Lewis acid', 'c2') + box(318, 'Mg^{2+}', 'Lewis acid', 'c2');
    s += K.mol({ n: [54, 74, 'N', 'c1'], a: [26, 94, 'H'], b: [54, 106, 'H'], c: [82, 94, 'H'] }, 'n-a n-b n-c', { z: 15 }) + ov(54, 50, 11, 13, 'l1', 'c1', 1.6) + ci(50, 50, 2.6, 'c1') + ci(58, 50, 2.6, 'c1');
    s += K.mol({ n: [158, 78, 'Al', 'c2'], a: [130, 98, 'Cl'], b: [158, 114, 'Cl'], c: [186, 98, 'Cl'] }, 'n-a n-b n-c', { z: 15 }) + ov(158, 50, 11, 15, 'none', 'c2', 1.8, 0, '4 3') + mt(188, 48, 'empty', 'c2', 11);
    s += K.mol({ c: [262, 78, 'C', 'c2'], a: [232, 78, 'O'], b: [292, 78, 'O'] }, 'a=c c=b', { z: 15 }) + tx(262, 58, 'δ+', { a: 'm', c: 'c2', b: 1 });
    s += ion(366, 76, 24, 'Mg^{2+}', 'l2', 'c2', 15);
    return [420, 168, s];
  };

  F.pkaline = function () {
    var X = function (v) { return 30 + 370 * v / 18; }, s = ln(X(0), 96, X(18), 96, 'ink', 2.4), k;
    for (k = 0; k <= 18; k += 2) s += ln(X(k), 91, X(k), 101, 'ink', 1.4) + mt(X(k), 116, k, null, 11.5);
    [['acetic acid', 4.8, 'O^−, shared by two', 'c2'], ['ethyl mercaptan', 10.6, 'S^−, a large atom', 'c5'], ['ethanol', 16, 'O^−, crowded', 'c1']].forEach(function (q, i) { var y = 30 + (i === 1 ? 0 : 0); s += mb(Math.min(368, X(q[1])), y, q[0], q[3]) + mt(Math.min(368, X(q[1])), y + 16, q[2], null, 11.5) + mb(X(q[1]), y + 36, q[1], q[3], 14) + ln(X(q[1]), 72, X(q[1]), 88, q[3], 2) + ci(X(q[1]), 96, 6, q[3]); });
    s += mt(215, 134, 'pK_a') + ar(190, 158, 40, 158, 'c2', 2.4) + tx(200, 162, 'stronger acid', { b: 1, c: 'c2' });
    return [424, 170, s];
  };

  F.copolymers = function () {
    var s = '', row = function (y, t, w, on) { return tx(6, y + 5, t, { b: on, c: on ? 'c3' : 'ink', z: 14 }) + ln(124, y, 412, y, S, 3) + w.split('').map(function (c, k) { return ci(126 + k * 19, y, 8.6, c === 'A' ? 'l1' : 'l2', c === 'A' ? 'c1' : 'c2', 1.8); }).join(''); };
    s += row(24, 'random', 'ABBABAAABBABAABB') + row(68, 'alternating', 'ABABABABABABABAB') + row(112, 'block', 'AAAAAAAABBBBBBBB', 1);
    s += mt(202, 146, 'one long run', 'c1') + mt(350, 146, 'and then the other', 'c2');
    return [424, 154, s];
  };

  F.osmosis = function () {
    var s = '', tube = function (x, l, r, t, n) {
      var o = pa('M' + x + ' 26V130Q' + x + ' 158 ' + (x + 28) + ' 158H' + (x + 102) + 'Q' + (x + 130) + ' 158 ' + (x + 130) + ' 130V26H' + (x + 86) + 'V114H' + (x + 44) + 'V26Z', 'none', 0, 'paper');
      o += pa('M' + x + ' ' + l + 'V130Q' + x + ' 158 ' + (x + 28) + ' 158H' + (x + 65) + 'V114H' + (x + 44) + 'V' + l + 'Z', 'none', 0, 'l1') + pa('M' + (x + 130) + ' ' + r + 'V130Q' + (x + 130) + ' 158 ' + (x + 102) + ' 158H' + (x + 65) + 'V114H' + (x + 86) + 'V' + r + 'Z', 'none', 0, 'l1');
      o += pa('M' + x + ' 26V130Q' + x + ' 158 ' + (x + 28) + ' 158H' + (x + 102) + 'Q' + (x + 130) + ' 158 ' + (x + 130) + ' 130V26M' + (x + 44) + ' 26V114H' + (x + 86) + 'V26', S, 2.4) + ln(x + 65, 114, x + 65, 158, 'ink', 3, '4 4');
      for (var k = 0; k < 12; k++) o += ci(x + 94 + rnd(k, 1) * 29, 144 - (k + rnd(k, 2)) / 12 * (136 - r), 3.4, 'c2');
      return o + mb(x + 65, 16, t);
    };
    s += tube(10, 72, 72, 'at the start') + ar(158, 92, 190, 92, 'ink', 2.4) + tube(206, 96, 48, 'later');
    s += ar(256, 136, 284, 136, 'c1', 3) + ln(350, 48, 366, 48, S, 1.4, '3 3') + ln(236, 96, 366, 96, S, 1.4, '3 3') + ar(358, 94, 358, 50, 'c3', 2, { both: 1 }) + tx(368, 68, 'this height', { c: 'c3' }) + tx(368, 84, 'pushes back', { c: 'c3' });
    s += tx(6, 176, 'water', { c: 'c1', b: 1 }) + tx(100, 176, 'sugar water', { c: 'c2', b: 1 }) + tx(200, 176, '4 times the sugar: 4 times the pressure');
    return [444, 184, s];
  };

  F.effuse = function () {
    var s = mb(104, 16, 'effusion', 'c1') + mb(318, 16, 'diffusion', 'c2'), k;
    s += bx(8, 28, 92, 112, 'fill', 'none') + pa('M100 76V28H8V140H100V90', 'ink', 3.4);
    for (k = 0; k < 14; k++) s += ci(18 + rnd(k, 3) * 72, 38 + (k + rnd(k, 4)) / 14 * 92, 4.4, 'c1');
    s += ar(84, 83, 146, 83, 'c1', 2.4) + ci(158, 83, 4.4, 'c1') + ci(186, 66, 4.4, 'c1') + mt(152, 116, 'one by one') + mt(152, 132, 'through a hole');
    s += bx(226, 28, 186, 112, 'fill', 'ink', 3.4);
    for (k = 0; k < 40; k++) { var x = 238 + (k % 8 + rnd(k, 5) * 0.8) / 8 * 166, y = 38 + (Math.floor(k / 8) + rnd(k, 6) * 0.8) / 5 * 94, a = (x - 236) / 166 < 0.25 + 0.5 * rnd(k, 7); s += ci(x, y, 4.4, a ? 'c1' : 'c2'); }
    s += mt(104, 162, 'into empty space') + mt(318, 162, 'two gases spread into each other');
    return [420, 170, s];
  };

  F.boyle = function () {
    var a = plot({ at: [40, 26, 150, 112], x: [0, 5], y: [0, 10], xl: 'P', yl: 'V', yw: 24, xt: [1, 2, 3, 4, 5], yt: [0, 5, 10] }), b = plot({ at: [262, 26, 150, 112], x: [0, 1], y: [0, 10], xl: '1/P', yl: 'V', xt: [[0, '0'], [0.5, '0.5'], [1, '1']], yt: [0, 5, 10], yw: 24 }), s = a.s + b.s;
    s += a.f(function (p) { return 8 / p; }, 0.8, 5, 'c2', 2.8) + b.f(function (q) { return 8 * q; }, 0, 1, 'c3', 2.8);
    [1, 2, 4].forEach(function (p) { s += a.dot(p, 8 / p, 'c2', 4.5) + b.dot(1 / p, 8 / p, 'c3', 4.5); });
    s += mb(120, 16, 'V against P: a curve', 'c2') + mb(338, 16, 'V against 1/P: a line', 'c3');
    return [424, 176, s];
  };

  F.zeffperiod = function () {
    var s = '', R = [['Li', 3, 128], ['Be', 4, 96], ['B', 5, 84], ['C', 6, 76], ['N', 7, 71], ['O', 8, 66], ['F', 9, 57]], x = 8;
    R.forEach(function (q) { var r = q[2] * 0.26, X = x + r; s += ci(X, 78, r, 'l1', 'c1', 1.8) + mb(X, 75, q[0]) + mb(X, 90, '+' + q[1], 'c2', 11.5) + mt(X, 130, q[2], null, 12); x += 2 * r + (r > 22 ? 12 : 17); });
    s += mt(210, 20, 'The two inner electrons stay the same.') + mt(210, 148, 'radius in picometers') + ar(60, 162, 360, 162, 'c2', 2.4) + mb(210, 180, 'more protons pull the same shell in', 'c2');
    return [424, 186, s];
  };

  F.isopattern = function () {
    var s = '', fam = function (x, w, t, sum) { return w.map(function (h, k) { return bx(x + k * 40, 132 - h * 30, 22, h * 30, k ? 'c1' : 'c1', null, 0, 2) + mb(x + k * 40 + 11, 126 - h * 30, h, 'c1', 14); }).join('') + ln(x - 14, 132, x + w.length * 40 - 6, 132, 'ink', 2) + mb(x + w.length * 20 - 9, 172, t); };
    s += fam(44, [1, 2, 1], 'two atoms') + fam(244, [1, 3, 3, 1], 'three atoms');
    ['aa', 'ab', 'bb'].forEach(function (t, k) { s += mt(55 + k * 40, 148, t, S); });
    ['aaa', 'aab', 'abb', 'bbb'].forEach(function (t, k) { s += mt(255 + k * 40, 148, t, S); });
    s += tx(4, 16, 'two isotopes, a and b,') + tx(4, 32, 'half and half');
    return [420, 178, s];
  };

  F.ozone = function () {
    var s = K.mol({ a: [60, 84, 'C'], b: [112, 84, 'C'], h1: [36, 54, 'H'], h2: [36, 114, 'H'], h3: [136, 54, 'H'], h4: [136, 114, 'H'] }, 'a=b a-h1 a-h2 b-h3 b-h4', { z: 17 }) + ln(86, 46, 86, 122, 'c2', 2.4, '6 4') + mb(86, 38, 'cut', 'c2') + mt(86, 150, 'ethylene');
    s += ar(160, 84, 226, 84, 'ink', 2.4) + mb(193, 74, 'O_3', 'c2') + mt(193, 102, 'then a') + mt(193, 117, 'reducing agent', null, 11.5);
    s += K.mol({ a: [274, 84, 'C'], o: [318, 84, 'O', 'c2'], h1: [250, 54, 'H'], h2: [250, 114, 'H'], b: [388, 84, 'C'], p: [344, 84, 'O', 'c2'], h3: [412, 54, 'H'], h4: [412, 114, 'H'] }, 'a=o a-h1 a-h2 b=p b-h3 b-h4', { z: 17 }) + mb(331, 150, 'two molecules of formaldehyde');
    return [430, 158, s];
  };

  F.azeotrope = function () {
    /* two liquids that boil at 78 and 100 degrees and dislike each other a little (one Margules constant) */
    var A = 1.25, P1 = function (T) { return Math.exp(4900 * (1 / 351.5 - 1 / T)); }, P2 = function (T) { return Math.exp(4900 * (1 / 373.15 - 1 / T)); }, sol = function (x) {
      var g1 = Math.exp(A * (1 - x) * (1 - x)), g2 = Math.exp(A * x * x), a = 330, b = 390, k, T; for (k = 0; k < 40; k++) { T = (a + b) / 2; if (x * g1 * P1(T) + (1 - x) * g2 * P2(T) > 1) b = T; else a = T; } return [T - 273.15, x * g1 * P1(T)]; };
    var L = [], G = [], i, g = plot({ at: [48, 10, 230, 132], x: [0, 1], y: [76, 101], xt: [[0, 'all water'], [1, 'all ethanol']], yt: [80, 90, 100], xl: 'part of ethanol', yl: 'boils at, °C' }), best = 9, bx0 = 0;
    for (i = 0; i <= 200; i++) { var q = sol(i / 200); L.push([i / 200, q[0]]); G.push([q[1], q[0]]); if (i > 50 && i < 199 && Math.abs(q[1] - i / 200) < best) { best = Math.abs(q[1] - i / 200); bx0 = i / 200; } }
    var s = g.s + g.p(L, 'c1', 2.8) + g.p(G, 'c2', 2.8) + g.dot(bx0, sol(bx0)[0], 'c3', 6);
    s += tx(290, 36, 'vapor', { b: 1, c: 'c2' }) + tx(290, 54, 'liquid', { b: 1, c: 'c1' }) + tx(290, 86, 'the azeotrope:', { b: 1, c: 'c3' }) + tx(290, 102, 'both have the same') + tx(290, 118, 'mixture, so boiling') + tx(290, 134, 'cannot part them');
    return [424, 182, s];
  };

  F.huckel = function () {
    var s = '', X, lev = function (x, y, n) { return ln(x - 17, y, x + 17, y, 'ink', 2.4) + (n > 0 ? ar(x - (n > 1 ? 5 : 0), y + 11, x - (n > 1 ? 5 : 0), y - 11, 'c1', 1.8) : '') + (n > 1 ? ar(x + 5, y - 11, x + 5, y + 11, 'c1', 1.8) : ''); };
    s += K.mol(six(40, 76, 24), 'r0-r1 r1=r2 r2-r3 r3=r4 r4-r5 r5=r0', { ring: ['r1=r2', 'r3=r4', 'r5=r0'], side: -4 }) + mb(110, 16, 'benzene: 6', 'c3') + lev(130, 128, 2) + lev(108, 96, 2) + lev(152, 96, 2) + lev(108, 58, 0) + lev(152, 58, 0) + lev(130, 32, 0) + mt(110, 158, 'all paired: aromatic', 'c3');
    s += K.mol({ a: [236, 58], b: [272, 58], c: [272, 94], d: [236, 94] }, 'a=b b-c c=d d-a', { ring: ['a=b', 'c=d'], side: 4 }) + mb(300, 16, 'cyclobutadiene: 4', 'c2') + lev(340, 122, 2) + lev(318, 82, 1) + lev(362, 82, 1) + lev(340, 42, 0) + mt(310, 158, 'two alone: anti-aromatic', 'c2');
    s += mt(110, 175, '4n + 2: 2, 6, 10, 14') + mt(310, 175, '4n: 4, 8, 12, 16');
    return [420, 182, s];
  };

  F.cuprate = function () {
    var s = ion(38, 90, 20, 'K^+', 'l4', 'c4', 16) + ion(376, 90, 20, 'K^+', 'l4', 'c4', 16), X = 206, Y = 90;
    s += pa('M96 14H84V166H96M316 14H328V166H316', 'ink', 2.2) + tx(332, 24, '2−', { b: 1, z: 15 });
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (d) { var C = [X + d[0] * 44, Y + d[1] * 36], N = [X + d[0] * 82, Y + d[1] * 66], nx = -d[1], ny = d[0]; s += ln(X, Y, C[0], C[1], S, 2.4); [-3.4, 0, 3.4].forEach(function (o) { s += ln(C[0] + nx * o, C[1] + ny * o, N[0] + nx * o, N[1] + ny * o, 'ink', 1.6); }); s += ion(C[0], C[1], 11, 'C', 'fill', S, 13) + ion(N[0], N[1], 11, 'N', 'l1', 'c1', 13); });
    s += ion(X, Y, 18, 'Cu^{2+}', 'l5', 'c5', 13) + mt(148, 38, 'four cyanides', 'c1') + mt(148, 53, '4 × (−1)', 'c1') + mt(268, 150, '+2 − 4 = −2');
    return [414, 178, s];
  };

  F.alwater = function () {
    var s = '', w = function (x, y, a, lose) { var X = x + 42 * Math.cos(a), Y = y + 42 * Math.sin(a), o = ln(x, y, X, Y, S, 1.8, '4 3') + ci(X, Y, 11, 'l2', 'c2', 1.8); [-0.75, 0.75].forEach(function (d, i) { if (lose && i) return; o += ci(X + 13 * Math.cos(a + d), Y + 13 * Math.sin(a + d), 6.5, 'l1', 'c1', 1.6); }); return o; }, k;
    for (k = 0; k < 6; k++) s += w(82, 88, k * Math.PI / 3, 0) + w(312, 88, k * Math.PI / 3, k === 0);
    s += ion(82, 88, 15, 'Al^{3+}', 'l4', 'c4', 12) + ion(312, 88, 15, 'Al^{3+}', 'l4', 'c4', 12) + ar(156, 88, 238, 88, 'ink', 2.4) + ar(372, 100, 396, 116, 'c1', 2.2) + ci(404, 122, 7, 'l1', 'c1', 1.8) + mb(404, 144, 'H^+', 'c1', 15);
    s += mt(82, 172, 'six water molecules') + mt(312, 172, 'one lets a proton go: acidic', 'c1');
    return [424, 180, s];
  };

  F.bp4acid = function () {
    var g = bars([['pentane', 36, '36 °C', 'c1'], ['dipropyl ether', 90, '90 °C', 'c1'], ['1-pentanol', 138, '138 °C', 'c5'], ['pentanoic acid', 186, '186 °C', 'c2', 1]], { left: 104, top: 4, gap: 40, h: 22, w: 330, right: 56 }), s = g;
    s += tx(330, 20, 'no hydrogen', { z: 11.5 }) + tx(330, 36, 'bonds between', { z: 11.5 }) + tx(330, 52, 'its molecules', { z: 11.5 }) + tx(330, 100, 'O–H: one each', { z: 11.5, c: 'c5' }) + tx(330, 140, 'pairs, held twice', { z: 11.5, c: 'c2' });
    s += mt(210, 170, 'Low ones boil off first, so the acid comes last.');
    return [430, 176, s];
  };

  F.clapeyron = function () {
    /* water: 1 atm at 373.15 K, 40.7 kJ/mol */
    var P = function (T) { return Math.exp(-40700 / 8.314 * (1 / T - 1 / 373.15)); }, a = plot({ at: [46, 26, 142, 108], x: [20, 100], y: [0, 1], xt: [20, 60, 100], yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'T in °C', yl: 'P in atm' }), b = plot({ at: [268, 26, 142, 108], x: [2.6, 3.5], y: [-4, 0.5], xt: [[2.8, '2.8'], [3.2, '3.2']], yt: [-4, -2, 0], xl: '1000/T', yl: 'ln P', yw: 26 });
    var s = a.s + b.s + a.f(function (t) { return P(t + 273.15); }, 20, 100, 'c2', 2.8) + b.f(function (q) { return Math.log(P(1000 / q)); }, 2.65, 3.45, 'c3', 2.8);
    [20, 60, 100].forEach(function (t) { s += a.dot(t, P(t + 273.15), 'c2', 4.5) + b.dot(1000 / (t + 273.15), Math.log(P(t + 273.15)), 'c3', 4.5); });
    s += mb(118, 16, 'water: a curve', 'c2') + mb(338, 16, 'the same data: a line', 'c3');
    return [424, 172, s];
  };

  F.oxladder = function () {
    var s = K.mol({ a: [18, 86], b: [44, 70], o: [70, 86, 'OH', 'c2'] }, 'a-b b-o', { z: 16 }) + K.mol({ a: [166, 86], b: [192, 70], o: [192, 36, 'O', 'c2'], h: [218, 86, 'H'] }, 'a-b b=o b-h', { z: 16 }) + K.mol({ a: [320, 86], b: [346, 70], o: [346, 36, 'O', 'c2'], h: [374, 86, 'OH', 'c2'] }, 'a-b b=o b-h', { z: 16 });
    s += ar(92, 70, 148, 70, 'ink', 2.4) + mt(120, 60, '− 2 H') + ar(240, 70, 300, 70, 'ink', 2.4) + mt(270, 60, '+ O');
    s += mb(44, 122, 'alcohol') + mt(44, 138, 'ethanol') + mb(192, 122, 'aldehyde', 'c2') + mt(192, 138, 'acetaldehyde') + mt(192, 153, 'the poisonous one', 'c2') + mb(346, 122, 'carboxylic acid') + mt(346, 138, 'acetic acid');
    return [420, 160, s];
  };

  F.spectrochem = function () {
    var s = '', D = [['Cl^−', 30], ['F^−', 40], ['H_2O', 56], ['CN^−', 104]];
    D.forEach(function (q, k) { var x = 62 + k * 84, m = 84, c = k === 3 ? 'c4' : 'c1'; s += ln(x - 24, m - q[1] * 0.6, x + 24, m - q[1] * 0.6, 'ink', 2.6) + ln(x - 24, m + q[1] * 0.4, x + 24, m + q[1] * 0.4, 'ink', 2.6) + ar(x, m + q[1] * 0.4 - 1, x, m - q[1] * 0.6 + 2, c, 2.6) + mb(x, 148, q[0], c, 15); });
    s += tx(4, 16, 'd orbitals of cobalt, split by the ligand') + mt(62, 166, 'small gap:') + mt(62, 181, 'long wavelength') + mt(314, 166, 'large gap:', 'c4') + mt(314, 181, 'short wavelength', 'c4') + tx(352, 70, 'energy the', { c: 'c4' }) + tx(352, 86, 'light needs', { c: 'c4' });
    return [430, 188, s];
  };

  F.avogadrolaw = function () {
    var s = '', G = [['helium', 'c5', 'l5', function (x, y) { return ci(x, y, 5.5, 'l5', 'c5', 1.8); }, '4 g'], ['nitrogen', 'c1', 'l1', function (x, y) { return ci(x - 5.5, y, 6.5, 'l1', 'c1', 1.8) + ci(x + 5.5, y, 6.5, 'l1', 'c1', 1.8); }, '28 g'], ['carbon dioxide', 'c2', 'l2', function (x, y) { return ci(x - 10, y, 6, 'l2', 'c2', 1.8) + ci(x + 10, y, 6, 'l2', 'c2', 1.8) + ci(x, y, 6.5, 'fill', 'ink', 1.8); }, '44 g']];
    var at = [[24, 24], [66, 18], [100, 34], [36, 56], [80, 62], [22, 88], [62, 92], [102, 88]];
    G.forEach(function (q, k) { var x = 8 + k * 142; s += mb(x + 62, 18, q[0], q[1]) + bx(x, 28, 124, 110, 'none', 'ink', 2.6, 4); at.forEach(function (p) { s += q[3](x + p[0], 28 + p[1]); }); s += mt(x + 62, 156, '8 particles'); });
    s += mt(212, 176, 'the same volume, temperature and pressure');
    return [424, 182, s];
  };

  F.naion = function () {
    var s = '', col = function (x, t, l3) {
      var o = mb(x + 60, 18, t, null, 15), sub = function (y, n, name, e, c) { var i, r = ''; for (i = 0; i < n; i++) { var X = x + 40 + i * 24; r += bx(X, y, 20, 24, 'paper', c, 1.8, 2) + (e > i ? ar(X + (e > n + i ? 6 : 10), y + 20, X + (e > n + i ? 6 : 10), y + 5, c, 1.7) : '') + (e > n + i ? ar(X + 14, y + 4, X + 14, y + 19, c, 1.7) : ''); } return r + tx(x + 34, y + 17, name, { a: 'e', b: 1, c: c }); };
      return o + sub(30, 1, '3s', l3, S) + sub(74, 3, '2p', 6, 'c1') + sub(104, 1, '2s', 2, 'c1') + sub(140, 1, '1s', 2, 'ink');
    };
    s += col(10, 'Na', 1) + col(250, 'Na^+', 0) + ar(150, 42, 224, 42, 'c2', 2.4) + mb(187, 32, '− 1 electron', 'c2');
    s += tx(368, 88, 'now the', { c: 'c1' }) + tx(368, 104, 'highest:', { c: 'c1' }) + tx(368, 120, '2s and 2p', { b: 1, c: 'c1' });
    return [430, 172, s];
  };

  F.cistrans = function () {
    var s = '', X = [[96, 'cis', 'c1'], [320, 'trans', 'c2']];
    X.forEach(function (q, k) { var x = q[0], u = k ? 1 : -1; s += K.mol({ a: [x - 24, 78, 'C'], b: [x + 24, 78, 'C'], m: [x - 52, 42, 'H_3C', q[2]], h: [x - 50, 114, 'H'], n: [x + 52, 78 + u * 36, 'CH_3', q[2]], g: [x + 50, 78 - u * 36, 'H'] }, 'a=b a-m a-h b-n b-g', { z: 16 }) + ln(x - 92, 78, x - 42, 78, S, 1.2, '4 4') + ln(x + 42, 78, x + 92, 78, S, 1.2, '4 4') + mb(x, 18, q[1] + '-2-butene', q[2], 14) + mt(x, 146, k ? 'on opposite sides' : 'on the same side'); });
    return [420, 154, s];
  };

  F.randomwalk = function () {
    var seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, N = 60, W = 500, sum = [], k, j, s = mb(96, 16, 'three paths'), step = 11, shown = 0, colr = ['c1', 'c2', 'c3'];
    for (k = 0; k <= N; k++) sum.push(0);
    for (j = 0; j < W; j++) { var x = 0, y = 0, p = [[96, 94]]; for (k = 1; k <= N; k++) { var a = rnd() * 2 * Math.PI; x += Math.cos(a); y += Math.sin(a); sum[k] += (x * x + y * y) / W; p.push([96 + x * step * 0.8, 94 + y * step * 0.8]); } if (shown < 3 && Math.hypot(x, y) > 4 && p.every(function (q) { return Math.abs(q[0] - 96) < 88 && Math.abs(q[1] - 94) < 68; })) s += pa(poly(p), colr[shown++], 1.8); }
    s += ci(96, 94, 5, 'ink');
    var g = plot({ at: [244, 26, 160, 116], x: [0, N], y: [0, 70], xl: 'time', yl: 'average of (distance)^2' });
    s += g.s + g.f(function (t) { return t; }, 0, N, S, 1.6, '5 4'); for (k = 0; k <= N; k += 5) s += g.dot(k, sum[k], 'c4', 4);
    s += mb(324, 16, W + ' paths together', 'c4');
    return [420, 170, s];
  };

  /* ---------------------------------------------------------------- the fourth 50 questions */

  /* orbital boxes: list is '2' a pair, '1' one electron, '0' none */
  function orb(x, y, list, c, w) { w = w || 30; return list.split('').map(function (n, k) { var X = x + k * (w + 2); return bx(X, y, w, 34, c ? 'l' + c[1] : 'fill', c || S, c ? 2.2 : 1.6, 3) + (n > 0 ? ar(X + w * 0.32, y + 28, X + w * 0.32, y + 6, c || 'ink', 2.2, { z: 8 }) : '') + (n > 1 ? ar(X + w * 0.68, y + 6, X + w * 0.68, y + 28, c || 'ink', 2.2, { z: 8 }) : ''); }).join(''); }

  F.calorie = function () {
    var s = '', tube = function (x, t, hot) { var y = 128 - (t - 13) * 42; return beaker(x, 76, 74, 74, 22) + bx(x + 44, 8, 12, 112, 'paper', S, 1.6, 6) + ci(x + 50, 122, 9, 'c2') + ln(x + 50, 118, x + 50, y, 'c2', 5) + ln(x + 57, y, x + 64, y, 'ink', 1.6) + tx(x + 68, y + 4, t + ' °C', { b: 1, c: hot ? 'c2' : 'ink' }) + mt(x + 22, 126, '1 g', 'c1', 14) + mt(x + 22, 141, 'water', 'c1', 11); };
    s += tube(12, 14.5) + tube(276, 15.5, true) + ar(160, 100, 246, 100, 'c2', 4) + mb(203, 88, '1 calorie', 'c2', 14) + mt(203, 124, '4.184 joules');
    return [420, 156, s];
  };

  F.sulfates = function () {
    return [420, 140, bars([['zinc', 54, '54', 'c2', 1], ['mercury(I)', 0.06, '0.06', 'c1'], ['strontium', 0.014, '0.014', 'c1'], ['lead(II)', 0.004, '0.004', 'c1']], { left: 92, top: 6, gap: 34, h: 23, right: 60 })];
  };

  F.likelike = function () {
    var tube = function (x, top, low, a, b) { return pa('M' + x + ' 20v96q0 22 26 22t26 -22v-96', S, 2, 'fill') + bx(x + 2, 40, 48, 44, top) + pa('M' + (x + 2) + ' 84h48v32q0 20 -24 20t-24 -20z', 'none', 0, low) + (a ? tx(x + 58, 66, a[0], { c: a[1], b: 1 }) : '') + (b ? tx(x + 58, 112, b[0], { c: b[1], b: 1 }) : ''); };
    var s = tube(8, 'l1', 'l5', ['water', 'c1'], ['CCl_4', 'c5']) + tube(150, 'l3', 'l3', ['toluene', 'c3'], ['and CCl_4', 'c3']) + mt(48, 158, 'two layers') + mt(190, 158, 'one solution', 'c3');
    var c = [350, 80], P = [[350, 34], [306, 104], [394, 104], [356, 126]];
    P.forEach(function (p) { s += ln(c[0], c[1], p[0], p[1], 'ink', 2) + ion(p[0], p[1], 14, 'Cl', 'l3', 'c3', 12); s += ar(c[0] + (p[0] - c[0]) * 0.32 + (p[0] > 345 ? 7 : -7), c[1] + (p[1] - c[1]) * 0.32, c[0] + (p[0] - c[0]) * 0.72 + (p[0] > 345 ? 7 : -7), c[1] + (p[1] - c[1]) * 0.72, 'c2', 1.8, { z: 6 }); });
    s += ion(c[0], c[1], 13, 'C', 'fill', 'ink', 12) + mt(350, 158, 'the four pulls cancel', 'c2');
    return [420, 166, s];
  };

  F.vantline = function () {
    var g = plot({ at: [52, 12, 230, 128], x: [0, 3.6], y: [-6, 15], xt: [0, 1, 2, 3], yt: [-5, 0, 5, 10], xl: '1/T, in 1/(1,000 K)', yl: 'ln P', yw: 30 }), s = g.s, f = function (x) { return 13.1 - 4.89 * x; };
    s += ln(g.X(0), g.Y(0), g.X(3.6), g.Y(0), S, 1.2) + g.f(f, 0, 2.5, 'c1', 2, '6 4') + g.f(f, 2.5, 3.6, 'c1', 3); [2.68, 2.83, 3.0, 3.2, 3.41].forEach(function (x) { s += g.dot(x, f(x), 'c1', 4); });
    s += g.dot(0, 13.1, 'c2', 6) + tx(g.X(0) + 12, g.Y(13.1) + 1, 'the entropy over R', { b: 1, c: 'c2' }) + tx(296, 60, 'slope: minus the', { c: 'c1' }) + tx(296, 75, 'enthalpy over R', { c: 'c1' }) + ln(292, 66, g.X(2.2), g.Y(f(2.2)), 'c1', 1.2) + tx(296, 118, 'dots: water, from', { c: S }) + tx(296, 133, '20 to 100 °C', { c: S });
    return [420, 176, s];
  };

  F.conductbulb = function () {
    var one = function (x, t, on, c) {
      var s = beaker(x, 74, 150, 84, 18) + ln(x + 28, 40, x + 28, 134, 'ink', 4) + ln(x + 122, 40, x + 122, 134, 'ink', 4) + pa('M' + (x + 28) + ' 40V22H' + (x + 62) + 'M' + (x + 122) + ' 40V22H' + (x + 88), 'ink', 2) + ci(x + 75, 22, 13, on ? 'c5' : 'fill', on ? 'c5' : S, 2) + mb(x + 75, 178, t, c);
      if (on) for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4 + 0.39; s += ln(x + 75 + 17 * Math.cos(a), 22 + 17 * Math.sin(a), x + 75 + 23 * Math.cos(a), 22 + 23 * Math.sin(a), 'c5', 2.2); }
      return s; };
    var s = one(20, 'sucrose: whole molecules', false, 'c2') + one(240, 'salt: ions', true, 'ink');
    [[72, 108], [104, 100], [122, 124], [84, 136], [112, 146]].forEach(function (p) { s += pa('M' + (p[0] - 11) + ' ' + p[1] + 'l5 -7h7l4 7l-4 7h-7zM' + (p[0] + 5) + ' ' + p[1] + 'l5 -6l7 3v6l-7 3z', 'c4', 1.6, 'l4'); });
    [[292, 104, 1], [330, 116, 0], [340, 98, 1], [300, 132, 0], [324, 144, 1], [346, 136, 0]].forEach(function (p) { s += ion(p[0], p[1], 9, p[2] ? 'Na^+' : 'Cl^−', p[2] ? 'l2' : 'l1', p[2] ? 'c2' : 'c1', 8.5); });
    return [420, 184, s];
  };

  F.ethanamine = function () {
    var s = '', H = function (x, y, X, Y, c) { return ln(x + (X - x) * 0.3, y + (Y - y) * 0.3, x + (X - x) * 0.72, y + (Y - y) * 0.72, 'ink', 1.8) + mb(X, Y + 5, 'H', c, 15); };
    [[84, 70], [146, 70], [208, 70]].forEach(function (p, k) { if (k) s += ln(p[0] - 49, 70, p[0] - 13, 70, 'ink', 1.8); s += mb(p[0], 76, k === 2 ? 'N' : 'C', k === 2 ? 'c1' : 'ink', 17); });
    s += H(84, 70, 84, 24, 'c2') + H(84, 70, 84, 116, 'c2') + H(84, 70, 38, 70, 'c2') + H(146, 70, 146, 24, 'c5') + H(146, 70, 146, 116, 'c5') + H(208, 70, 231, 30, 'c1') + H(208, 70, 231, 110, 'c1');
    s += mb(84, 150, '3', 'c2', 16) + mb(115, 150, '+', S, 16) + mb(146, 150, '2', 'c5', 16) + mb(180, 150, '+', S, 16) + mb(212, 150, '2', 'c1', 16) + tx(240, 150, '= 7 H', { b: 1, z: 16 }) + mb(344, 80, 'C_2H_7N', 'ink', 20);
    return [420, 160, s];
  };

  F.hbradd = function () {
    var s = '', L = function (x, y, t, c) { return mb(x, y + 5, t, c, 14); };
    s += L(22, 78, 'H_2C') + L(88, 78, 'CH_2') + ln(40, 75, 70, 75, 'ink', 1.8) + ln(40, 81, 70, 81, 'c4', 2.2) + L(48, 26, 'H', 'c2') + ln(56, 26, 72, 26, 'ink', 1.8) + L(84, 26, 'Br', 'c1') + qa(55, 71, 40, 54, 46, 38, 'c4', 2) + qa(64, 21, 72, 6, 82, 16, 'c4', 2);
    s += ar(114, 78, 142, 78, S, 2.2) + L(168, 90, 'H_3C', 'c2') + ln(182, 82, 198, 73, 'ink', 1.8) + L(216, 66, 'CH_2') + tx(232, 58, '+', { b: 1, c: 'c2', z: 16 }) + L(252, 20, 'Br^−', 'c1') + qa(238, 20, 214, 26, 216, 52, 'c1', 2);
    s += ar(262, 78, 290, 78, S, 2.2) + L(316, 90, 'H_3C', 'c2') + ln(330, 82, 346, 73, 'ink', 1.8) + L(364, 66, 'CH_2') + ln(382, 73, 396, 81, 'ink', 1.8) + L(406, 88, 'Br', 'c1');
    s += mt(56, 124, 'ethylene and HBr') + mt(200, 124, 'a positive carbon') + mb(360, 124, 'bromoethane', 'c2');
    return [420, 132, s];
  };

  F.smokemix = function () {
    var s = '', k, pair = function (x, y, a, c, l) { return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')">' + ci(x - 3.4, y, 4, l, c, 1.4) + ci(x + 3.4, y, 4, l, c, 1.4) + '</g>'; };
    [8, 220].forEach(function (X, i) { s += bx(X, 24, 192, 110, 'paper', S, 1.8, 6); for (k = 0; k < 24; k++) { var x = X + 18 + (k % 6) * 31 + rnd(k, 3 + i) * 12 - 6, y = 40 + Math.floor(k / 6) * 26 + rnd(k, 5 + i) * 10 - 5, hit = i && ((x > 246 && x < 306 && y > 44 && y < 94) || (x > 334 && x < 398 && y > 66 && y < 122)); if (!hit) s += k % 5 === 2 ? pair(x, y, 60 * k, 'c2', 'l2') : pair(x, y, 50 * k, 'c1', 'l1'); } });
    [[276, 68, 20], [366, 94, 23]].forEach(function (q, i) { for (k = 0; k < 40; k++) { var r = q[2] * Math.sqrt((k + 0.5) / 40), a = k * 2.4; s += ci(q[0] + r * Math.cos(a), q[1] + r * Math.sin(a), 4.2, 'ink', S, 0.8); } });
    s += mb(104, 16, 'air: the same everywhere') + mb(316, 16, 'smoke: bits of solid', 'c2') + mt(104, 152, 'single molecules, too small to see') + mt(316, 152, 'the bits scatter light, and settle');
    return [420, 160, s];
  };

  F.agclmix = function () {
    var s = beaker(16, 34, 160, 116, 20) + beaker(248, 34, 160, 116, 20) + ar(186, 92, 236, 92, S, 2.6) + mb(96, 18, 'just mixed') + mb(328, 18, 'a moment later');
    [[42, 74, 'Ag^+', 'c2'], [84, 80, 'NO_3^−', 'c5'], [130, 72, 'Na^+', 'c3'], [152, 104, 'Cl^−', 'c1'], [46, 112, 'Cl^−', 'c1'], [92, 118, 'Ag^+', 'c2'], [66, 136, 'Na^+', 'c3'], [128, 132, 'NO_3^−', 'c5']].forEach(function (p) { s += ion(p[0], p[1], 12, p[2], 'l' + p[3][1], p[3], 9.5); });
    [[278, 76, 'NO_3^−', 'c5'], [324, 88, 'Na^+', 'c3'], [372, 74, 'NO_3^−', 'c5'], [356, 108, 'Na^+', 'c3']].forEach(function (p) { s += ion(p[0], p[1], 12, p[2], 'l' + p[3][1], p[3], 9.5); });
    [[300, 136, 'Ag^+', 'c2'], [323, 136, 'Cl^−', 'c1'], [346, 136, 'Ag^+', 'c2'], [277, 136, 'Cl^−', 'c1']].forEach(function (p) { s += ion(p[0], p[1], 11.5, p[2], 'l' + p[3][1], p[3], 9.5); });
    s += mt(96, 170, 'four kinds of ions') + mb(328, 170, 'solid AgCl, two spectators', 'c2');
    return [420, 176, s];
  };

  F.h3po3 = function () {
    var s = '', L = function (x, y, t, c) { return mb(x, y + 5, t, c, 15); }, x4 = function (x, c, up, dn, cd, dbl) { var r = L(x, 78, c, 'c5') + ln(x - 3, 65, x - 3, 46, 'ink', 1.8) + ln(x + 3, 65, x + 3, 46, 'ink', 1.8) + L(x, 32, up) + ln(x - 12, 78, x - 30, 78, 'ink', 1.8) + ln(x + 12, 78, x + 30, 78, 'ink', 1.8) + L(x - 44, 78, 'HO', 'c2') + L(x + 44, 78, 'OH', 'c2') + L(x, 124, dn, cd); return r + (dbl ? ln(x - 3, 92, x - 3, 111, 'ink', 1.8) + ln(x + 3, 92, x + 3, 111, 'ink', 1.8) : ln(x, 92, x, 111, 'ink', 1.8)); };
    s += x4(84, 'P', 'O', 'H', 'c1') + tx(98, 128, 'stays', { b: 1, c: 'c1' }) + x4(248, 'Se', 'O', 'O', null, true) + L(366, 78, 'H', 'c2') + ln(375, 78, 392, 78, 'ink', 1.8) + L(400, 78, 'I');
    s += mt(166, 52, 'come off', 'c2') + ln(150, 56, 138, 68, 'c2', 1.2) + ln(182, 56, 194, 68, 'c2', 1.2) + mb(84, 158, 'phosphorous acid: 2') + mb(248, 158, 'selenic acid: 2') + mb(384, 158, 'HI: 1');
    return [424, 166, s];
  };

  F.e1dehyd = function () {
    var s = '', L = function (x, y, t, c) { return mb(x, y + 5, t, c, 14); }, base = function (x) { return ln(x - 26, 83, x, 68, 'ink', 2) + ln(x, 68, x + 26, 83, 'ink', 2); };
    s += base(50) + ln(50, 68, 50, 46, 'ink', 2) + L(58, 34, 'OH_2^+', 'c2') + mt(50, 112, 'water: a good') + mt(50, 127, 'leaving group') + ar(98, 72, 140, 72, S, 2.2) + mt(119, 62, '−H_2O', 'c2', 12);
    s += base(190) + mb(190, 60, '+', 'c2', 18) + mt(190, 112, 'a secondary') + mt(190, 127, 'carbocation') + ar(238, 72, 280, 72, S, 2.2) + mt(259, 62, '−H^+', 'c1', 12);
    s += base(330) + ln(332, 62.5, 355, 76, 'c1', 2.4) + mb(330, 112, 'propene', 'c1');
    s += tx(4, 156, 'The slow step has one molecule in it. That is the 1 in E1.');
    return [420, 164, s];
  };

  F.marko = function () {
    var s = '', L = function (x, y, t, c) { return mb(x, y + 5, t, c, 14); }, zig = function (x, y, a, b, c, ca, cb, cc, dbl) { return L(x, y + 20, a, ca) + ln(x + 15, y + 11, x + 28, y + 4, 'ink', 1.8) + L(x + 44, y - 4, b, cb) + ln(x + 60, y + 4, x + 74, y + 12, 'ink', 1.8) + (dbl ? ln(x + 63, y - 1, x + 77, y + 7, 'c4', 2.2) : '') + L(x + 90, y + 20, c, cc); };
    s += zig(18, 82, 'H_3C', 'CH', 'CH_2', null, null, null, true) + mt(62, 132, 'propene and H^+') + ar(136, 78, 180, 52, 'c3', 3) + ar(136, 100, 180, 126, S, 1.8, { dash: '5 4' });
    s += zig(206, 38, 'H_3C', 'CH', 'CH_3', null, null, 'c3') + mb(250, 22, '+', 'c2', 16) + tx(326, 34, 'two carbon', { b: 1, c: 'c3' }) + tx(326, 49, 'neighbours: stable', { c: 'c3', z: 12 }) + mt(250, 84, 'Br^− goes to the +', 'c2');
    s += zig(206, 124, 'H_3C', 'CH_2', 'CH_2') + tx(311, 136, '+', { b: 1, c: 'c2', z: 16 }) + tx(332, 122, 'one neighbour:', { c: S }) + tx(332, 137, 'hardly any', { c: S });
    return [432, 156, s];
  };

  F.specranges = function () {
    var L = [['microwave', 'the molecule', 'turns', 'c3'], ['infrared', 'bonds stretch', 'and bend', 'c2'], ['visible, UV', 'outer electrons', 'jump', 'c1'], ['X-rays', 'inner electrons', 'are knocked out', 'c4']], s = '';
    L.forEach(function (q, k) { var x = 4 + k * 104, on = k === 1; s += bx(x, 4, 100, 32, on ? q[3] : 'l' + q[3][1], q[3], 1.6, 4) + mb(x + 50, 25, q[0], on ? 'paper' : 'ink') + mt(x + 50, 124, q[1], null, 12) + mt(x + 50, 139, q[2], null, 12); });
    var a = [54, 80]; s += ln(a[0] - 20, a[1], a[0] + 20, a[1], 'ink', 2.4) + ci(a[0] - 20, a[1], 9, 'l1', 'c1', 2) + ci(a[0] + 20, a[1], 9, 'l2', 'c2', 2) + arc(a[0], a[1], 34, 20, 70, 'c3', 2, { head: 1 }) + arc(a[0], a[1], 34, 200, 250, 'c3', 2, { head: 1 });
    var b = 158, z = 'M' + (b - 20) + ' 80l5 0l4 -8l6 16l6 -16l6 16l4 -8l5 0'; s += pa(z, 'ink', 2) + ci(b - 26, 80, 9, 'l1', 'c1', 2) + ci(b + 26, 80, 9, 'l2', 'c2', 2) + ar(b - 40, 60, b - 24, 60, 'c2', 2).replace(/^/, '') + ar(b + 40, 60, b + 24, 60, 'c2', 2);
    s += ln(232, 100, 292, 100, 'ink', 2.4) + ln(232, 62, 292, 62, 'ink', 2.4) + ar(262, 96, 262, 66, 'c1', 2.6) + ci(262, 100, 4.5, 'c1');
    s += ci(366, 80, 6, 'c2') + ci(366, 80, 13, 'none', S, 1.4) + ci(366, 80, 27, 'none', S, 1.4) + ar(374, 70, 406, 50, 'c4', 2.2) + ci(376, 88, 3.6, 'c4') + ci(341, 71, 3.6, 'c1') + ci(380, 103, 3.6, 'c1') + mt(210, 160, 'energy of the light goes up', S) + ar(290, 156, 330, 156, S, 1.8);
    return [420, 168, s];
  };

  F.polarmo = function () {
    var s = ln(24, 104, 94, 104, 'c1', 3.4) + ln(276, 62, 346, 62, 'c5', 3.4) + ln(150, 126, 220, 126, 'c2', 4) + ln(150, 34, 220, 34, S, 3) + ln(94, 104, 150, 126, S, 1.3, '4 4') + ln(94, 104, 150, 34, S, 1.3, '4 4') + ln(276, 62, 220, 126, S, 1.3, '4 4') + ln(276, 62, 220, 34, S, 1.3, '4 4');
    s += ar(178, 140, 178, 114, 'c2', 2.4, { z: 9 }) + ar(192, 114, 192, 140, 'c2', 2.4, { z: 9 }) + mb(59, 94, 'A', 'c1', 16) + mb(311, 52, 'B', 'c5', 16) + mb(185, 160, 'bonding: mostly A', 'c2') + mt(185, 22, 'antibonding: mostly B', S) + tx(20, 30, 'energy', { c: S }) + ar(12, 36, 12, 12, S, 1.6);
    s += pa('M352 116C338 96 366 88 380 104C396 88 414 100 408 118C404 134 384 132 378 124C368 138 356 130 352 116Z', 'none', 0, 'none') + ov(366, 128, 26, 20, 'l2', 'c2', 2) + ov(396, 128, 13, 11, 'l2', 'c2', 2) + bx(370, 118, 20, 20, 'l2') + mb(362, 133, 'A') + mb(398, 133, 'B') + mt(380, 164, 'electrons sit by A', 'c2', 11.5);
    return [436, 170, s];
  };

  F.fischer = function () {
    var s = '', acid = function (x, end) { return mol({ r: [x, 78, 'R'], c: [x + 26, 63], o: [x + 26, 33, 'O'], e: [x + 52, 78, end, end === 'OH' ? 'c2' : 'c1'] }, 'r-c c=o c-e', {}); }, L = function (x, y, t, c) { return mb(x, y + 4.5, t, c, 13); };
    s += acid(20, 'OH') + mb(102, 76, '+', S, 16) + L(124, 63, 'H', 'c2') + ln(131, 67.5, 142, 74, 'ink', 1.8) + L(150, 78, 'O', 'c1') + ln(157, 74, 176, 63, 'ink', 1.8) + ln(176, 63, 202, 78, 'ink', 1.8) + ar(216, 64, 260, 64, S, 2) + ar(260, 74, 216, 74, S, 2) + mt(238, 52, 'H^+', S);
    s += acid(278, 'O') + ln(337, 74, 356, 63, 'ink', 1.8) + ln(356, 63, 382, 78, 'ink', 1.8) + mb(396, 76, '+', S, 16) + tx(406, 76, 'H_2O', { b: 1, c: 'c2', z: 14 });
    s += mt(46, 112, 'acid') + mt(162, 112, 'ethanol, in excess') + mb(330, 112, 'ester', 'c1') + mt(422, 112, 'water', 'c2');
    return [444, 120, s];
  };

  F.order2 = function () {
    var g = plot({ at: [48, 12, 220, 128], x: [0, 1.1], y: [0, 1.1], xt: [[0.25, '1/4'], [0.5, '1/2'], [1, '1']], yt: [[0.0625, '1/16'], [0.25, '1/4'], [1, '1']], xl: 'concentration of A', yl: 'rate', yw: 36 }), s = g.s;
    s += g.f(function (x) { return x * x; }, 0, 1.05, 'c1', 3) + ln(g.X(0.25), g.Y(0), g.X(0.25), g.Y(0.0625), 'c2', 1.8, '4 3') + ln(g.X(0), g.Y(0.0625), g.X(0.25), g.Y(0.0625), 'c2', 1.8, '4 3') + g.dot(1, 1, 'c1', 5) + g.dot(0.5, 0.25, 'c1', 5) + g.dot(0.25, 0.0625, 'c2', 6);
    s += tx(286, 60, 'half: rate 1/4') + tx(286, 84, 'a quarter: rate 1/16', { b: 1, c: 'c2' }) + tx(286, 108, '1/4 × 1/4 = 1/16', { c: 'c2' });
    return [420, 176, s];
  };

  F.cuboxes = function () {
    var s = mb(54, 18, '4s') + mb(238, 18, '3d') + orb(38, 28, '2') + orb(150, 28, '22221') + tx(328, 50, '4s^2 3d^9', { c: S, z: 14 }) + tx(328, 66, 'not this', { c: S, z: 12 });
    s += qa(68, 72, 180, 104, 288, 74, 'c2', 2.4) + orb(38, 112, '1', 'c2') + orb(150, 112, '22222', 'c1') + tx(328, 134, '4s^1 3d^{10}', { b: 1, c: 'c2', z: 15 }) + tx(328, 150, 'copper', { b: 1 }) + mt(230, 164, 'full', 'c1') + mt(54, 164, 'one left', 'c2');
    return [420, 172, s];
  };

  F.racemize = function () {
    var one = function (x, y, m, c) { var P = [[0, -30, 'c1'], [m * 26, 12, 'c2'], [-m * 24, 6, 'c3'], [-m * 6, 26, 'c5']], s = ''; P.forEach(function (p) { s += ln(x, y, x + p[0], y + p[1], 'ink', 2) + ci(x + p[0], y + p[1], 8, p[2], 'paper', 1.2); }); return s + ci(x, y, 5, 'ink'); };
    var s = one(56, 56, 1) + ar(100, 56, 146, 56, S, 2.2) + ov(206, 58, 46, 14, 'fill', S, 1.4);
    [[0, -32, 'c1'], [36, 8, 'c2'], [-36, 8, 'c3']].forEach(function (p) { s += ln(206, 58, 206 + p[0], 58 + p[1], 'ink', 2) + ci(206 + p[0], 58 + p[1], 8, p[2], 'paper', 1.2); });
    s += ci(206, 58, 5, 'ink') + ar(264, 48, 306, 32, S, 2.2) + ar(264, 68, 306, 92, S, 2.2) + one(342, 38, 1) + one(342, 114, -1) + tx(382, 42, '50%', { b: 1 }) + tx(382, 118, '50%', { b: 1 });
    s += mt(56, 118, 'one form:') + mt(56, 133, 'it turns light') + mt(206, 118, 'flat for a moment:') + mt(206, 133, 'open from both sides') + mb(330, 164, 'equal mixture: no turning', 'c2');
    return [420, 172, s];
  };

  F.percentdrop = function () {
    var s = '', v = 100, k, y0 = 128; for (k = 0; k < 6; k++) { var h = v * 1.04, x = 20 + k * 68; s += bx(x, y0 - h, 32, h, 'c1', null, 0, 2) + mb(x + 16, y0 - h - 6, v.toFixed(0) + '%') + mt(x + 16, y0 + 16, k ? k + ' min' : 'start', S, 12); if (k < 5) s += mt(x + 50, y0 - 8, '× 0.8', 'c2', 12); v *= 0.8; }
    return [420, 152, s + ln(10, y0, 410, y0, S, 1.6)];
  };

  F.ammonborane = function () {
    var L = function (x, y, t, c) { return mb(x, y + 5, t, c, 15); }, am = function (x) { return L(x, 74, 'N', 'c1') + L(x - 38, 74, 'H') + L(x, 36, 'H') + L(x, 112, 'H') + ln(x - 11, 74, x - 29, 74, 'ink', 1.8) + ln(x, 62, x, 46, 'ink', 1.8) + ln(x, 86, x, 102, 'ink', 1.8); };
    var s = am(46) + ov(67, 74, 9, 14, 'l1', 'c1', 1.6) + ci(67, 69, 2.6, 'c2') + ci(67, 79, 2.6, 'c2') + ov(112, 74, 9, 14, 'none', 'c5', 1.6, 0, '4 3');
    s += L(134, 74, 'B', 'c5') + L(174, 74, 'F') + L(114, 39, 'F') + L(114, 109, 'F') + ln(145, 74, 165, 74, 'ink', 1.8) + ln(128, 63, 119, 48, 'ink', 1.8) + ln(128, 85, 119, 100, 'ink', 1.8) + mt(50, 146, 'a pair', 'c1') + mt(134, 146, 'an empty place', 'c5') + ar(194, 74, 238, 74, S, 2.4);
    s += am(296) + ln(307, 74, 333, 74, 'c2', 3) + ci(316, 66, 2.6, 'c2') + ci(325, 66, 2.6, 'c2') + L(344, 74, 'B', 'c5') + L(382, 74, 'F') + L(344, 36, 'F') + L(344, 112, 'F') + ln(355, 74, 373, 74, 'ink', 1.8) + ln(344, 62, 344, 46, 'ink', 1.8) + ln(344, 86, 344, 102, 'ink', 1.8) + mb(320, 146, 'both electrons from N', 'c2');
    return [420, 154, s];
  };

  F.micelle = function () {
    var s = '', k, a, soap = function (x, y, t, L) { return ln(x + 5 * Math.cos(t), y + 5 * Math.sin(t), x + L * Math.cos(t), y + L * Math.sin(t), 'c5', 2.4) + ci(x, y, 5, 'l1', 'c1', 1.8); };
    s += soap(18, 38, 0.5, 34) + soap(74, 64, 1.9, 34) + soap(22, 84, 0.9, 34) + soap(80, 126, -2.6, 28);
    s += ar(104, 80, 134, 80, S, 2.2); for (k = 0; k < 18; k++) { a = k * 20 * Math.PI / 180; s += soap(200 + 44 * Math.cos(a), 80 + 44 * Math.sin(a), a + Math.PI, 38); }
    s += ar(262, 80, 288, 80, S, 2.2); for (k = 0; k < 7; k++) s += soap(320 + k * 12, 42, Math.PI / 2, 34) + soap(320 + k * 12, 118, -Math.PI / 2, 34);
    [-1, 1].forEach(function (m) { [-24, 0, 24].forEach(function (d) { s += soap(356 + m * (d ? 53 : 58), 80 + d, m > 0 ? Math.PI : 0, d ? 13 : 18); }); });
    s += mt(50, 158, 'little soap') + mb(200, 158, 'micelle', 'c2') + mt(356, 158, 'much soap: rods') + mt(200, 18, 'heads in the water', 'c1') + mt(356, 24, 'tails inside', 'c5');
    return [424, 166, s];
  };

  F.sameend = function () {
    var s = '', row = function (y, flip, c, t) { var P = [], k, r = ''; for (k = 0; k < 4; k++) P.push([30 + k * 40, y + (k % 2 ? 0 : 23)]); r += pa(poly(P), 'ink', 2.2) + ln(P[3][0], P[3][1], P[3][0] + 30, P[3][1] + 17.3, 'ink', 2.2); r += mb(P[3][0] + 45, P[3][1] + 29, 'OH', 'c4', 15); P.forEach(function (p, k) { var n = flip ? k + 1 : 4 - k; r += tx(p[0], p[1] + (k % 2 ? -8 : 20), n, { a: 'm', b: 1, c: n === (flip ? 4 : 1) ? c : S, z: 15 }); }); return r + tx(232, y + 14, t, { b: 1, c: c, z: 16 }); };
    s += row(26, false, 'c3', '1-butanol') + tx(232, 58, 'the lowest number') + row(100, true, 'c2', '4-butanol') + tx(232, 132, 'counted from the wrong end');
    return [420, 152, s];
  };

  F.xef4 = function () {
    var c = [130, 92], P = [[52, 74], [104, 126], [208, 110], [156, 58]], s = pa(poly([[26, 70], [100, 146], [236, 114], [164, 40]]) + 'Z', 'none', 0, 'fill');
    s += pa('M130 90C104 66 108 22 130 16C152 22 156 66 130 90Z', 'c2', 2, 'l2') + ci(125, 36, 3, 'c2') + ci(136, 36, 3, 'c2');
    P.forEach(function (p) { s += ln(c[0], c[1], p[0], p[1], 'ink', 2.6) + ion(p[0], p[1], 14, 'F', 'l3', 'c3', 13); });
    s += pa('M130 96C104 120 108 164 130 170C152 164 156 120 130 96Z', 'c2', 2, 'l2') + ci(125, 150, 3, 'c2') + ci(136, 150, 3, 'c2') + ion(c[0], c[1], 17, 'Xe', 'l1', 'c1', 14);
    s += tx(262, 40, 'lone pair, above', { c: 'c2', b: 1 }) + ln(258, 36, 156, 34, 'c2', 1.2) + tx(262, 150, 'lone pair, below', { c: 'c2', b: 1 }) + ln(258, 146, 156, 148, 'c2', 1.2) + tx(262, 84, 'four F in a flat square:', { b: 1 }) + tx(262, 100, 'the pulls cancel') + tx(262, 116, 'no net dipole');
    return [420, 180, s];
  };

  F.hpercent = function () {
    return [420, 140, bars([['H_2O', 11.2, '11.2'], ['H_2O_2', 5.9, '5.9', 'c2', 1], ['H_3O^+', 15.9, '15.9'], ['HO_3', 2.1, '2.1']], { left: 64, top: 6, gap: 34, h: 23, right: 60 })];
  };

  F.linears = function () {
    var s = '', A = function (x, y, t, c, r) { return ion(x, y, r || 14, t, 'l' + c[1], c, 12); }, two = function (x1, y1, x2, y2) { var L = Math.hypot(x2 - x1, y2 - y1), u = (y2 - y1) / L * 3.2, v = (x2 - x1) / L * 3.2; return ln(x1 + u, y1 - v, x2 + u, y2 - v, 'ink', 1.9) + ln(x1 - u, y1 + v, x2 - u, y2 + v, 'ink', 1.9); }, row = function (x, y, a, b, dbl) { var r = ''; [-1, 1].forEach(function (m) { r += dbl ? two(x, y, x + m * 40, y) : ln(x, y, x + m * 40, y, 'ink', 2); }); return r + A(x - 40, y, b, 'c3') + A(x + 40, y, b, 'c3') + A(x, y, a, 'c1'); };
    s += row(74, 34, 'C', 'O', true) + mt(74, 66, 'CO_2: two groups') + row(74, 112, 'Be', 'Cl') + mt(74, 144, 'BeCl_2: two groups');
    s += row(216, 72, 'Xe', 'F'); [[216, 40], [198, 100], [234, 100]].forEach(function (p) { s += ov(p[0], p[1], 9, 12, 'l2', 'c2', 1.6) + ci(p[0] - 3, p[1], 2, 'c2') + ci(p[0] + 3, p[1], 2, 'c2'); });
    s += mt(216, 132, 'XeF_2: five groups,') + mt(216, 147, 'three are lone pairs');
    s += two(362, 64, 328, 86) + two(362, 64, 396, 86) + ov(362, 34, 9, 12, 'l2', 'c2', 1.6) + ci(359, 34, 2, 'c2') + ci(365, 34, 2, 'c2') + A(328, 86, 'O', 'c3') + A(396, 86, 'O', 'c3') + A(362, 64, 'Se', 'c1') + mb(362, 132, 'SeO_2: bent', 'c2') + mt(362, 147, 'one lone pair', 'c2');
    return [424, 154, s];
  };

  F.grignard = function () {
    var s = '', L = function (x, y, t, c) { return mb(x, y + 5, t, c, 14); };
    s += L(22, 62, 'R′', 'c2') + ln(33, 62, 45, 62, 'ink', 1.8) + L(68, 62, 'MgBr', 'c5') + tx(14, 46, 'δ−', { c: 'c2', z: 12 }) + mb(104, 67, '+', S, 16);
    s += mol({ r: [130, 78, 'R'], c: [156, 63], o: [156, 33, 'O'], h: [182, 78, 'H'] }, 'r-c c=o c-h', {}) + tx(164, 56, 'δ+', { c: 'c1', z: 12 }) + qa(26, 76, 90, 128, 151, 73, 'c2', 2.2) + ar(204, 62, 250, 62, S, 2.4) + mt(227, 52, 'then H^+', S, 11.5);
    s += mol({ r: [278, 78, 'R'], c: [304, 63], o: [304, 33, 'OH', 'c1'], h: [330, 78, 'R′', 'c2'] }, 'r-c c-o c-h:c2', {});
    s += mt(56, 126, 'Grignard reagent') + mt(156, 126, 'aldehyde') + mb(304, 126, 'secondary alcohol') + tx(342, 52, 'two carbon', { c: 'c2' }) + tx(342, 67, 'neighbours', { c: 'c2' });
    return [420, 134, s];
  };

  F.aminophenol = function () {
    var one = function (x, up, dn, c1, c2) { var s = K.ring(x, 86, 32), k; s += ln(x, 54, x, 38, 'ink', 1.8) + ln(x, 118, x, 134, 'ink', 1.8) + mb(x, 32, 'OH', up ? 'c2' : 'ink', 15) + mb(x, 150, 'NH_2', up ? 'ink' : 'c2', 15); [0, 1, 2, 3].forEach(function (k) { var t = (up ? -90 : 90) * Math.PI / 180 + k * Math.PI / 3 * (up ? 1 : -1), X = x + 46 * Math.cos(t), Y = 86 + 46 * Math.sin(t); if (k % 3 === 0) { X = x + 13; Y = (k === 0) === up ? 48 : 134; } s += tx(X, Y, k + 1, { a: 'm', c: k % 3 ? S : 'c2', b: 1, z: 13 }); }); return s; };
    var s = one(74, true) + one(262, false) + tx(134, 72, '4-aminophenol', { b: 1, c: 'c2' }) + tx(134, 88, 'numbered', {}) + tx(134, 103, 'from the OH') + tx(322, 72, '4-hydroxyaniline', { b: 1, c: 'c2' }) + tx(322, 88, 'numbered', {}) + tx(322, 103, 'from the NH_2') + mt(210, 174, 'p- (para) means the two groups are opposite each other');
    return [430, 180, s];
  };

  F.downscell = function () {
    var s = bx(110, 22, 200, 124, 'l5', S, 2.4, 6) + bx(196, 74, 28, 90, 'ink') + bx(124, 86, 30, 34, 'c1') + bx(266, 86, 30, 34, 'c1') + ln(124, 104, 82, 104, 'c1', 3) + ln(296, 104, 350, 104, 'c1', 3) + ln(210, 164, 210, 176, 'ink', 3);
    s += pa('M176 40V122M244 40V122', 'c4', 2.6, 'none', '5 4') + pa('M182 60V34h56V60', S, 2, 'fill');
    [[200, 66], [220, 62], [206, 50], [226, 48], [212, 38]].forEach(function (p) { s += ci(p[0], p[1], 4, 'paper', 'c3', 1.8); });
    s += bx(118, 34, 44, 14, 'l2', 'c2', 1.8, 3) + bx(258, 34, 44, 14, 'l2', 'c2', 1.8, 3) + ar(139, 82, 139, 52, 'c2', 2) + ar(281, 82, 281, 52, 'c2', 2);
    s += mb(212, 13, 'Cl_2 gas', 'c3') + tx(320, 38, 'liquid sodium', { b: 1, c: 'c2' }) + tx(320, 53, 'floats up', { c: 'c2' }) + tx(356, 108, 'cathode (−)', { c: 'c1' }) + tx(78, 108, 'cathode (−)', { a: 'e', c: 'c1' }) + tx(232, 162, 'anode (+)', {}) + tx(96, 60, 'the screen', { a: 'e', c: 'c4' }) + ln(100, 58, 172, 66, 'c4', 1.2) + tx(320, 136, 'molten NaCl', {}) + tx(320, 151, 'and CaCl_2');
    return [430, 178, s];
  };

  F.shecell = function () {
    var s = beaker(14, 60, 120, 100, 20) + bx(72, 14, 24, 122, 'paper', S, 1.8, 3) + ln(84, 4, 84, 104, 'ink', 2.4) + bx(76, 104, 16, 26, 'ink') + ar(34, 30, 70, 30, 'c1', 2.4) + tx(4, 20, 'H_2, 1 bar', { c: 'c1', b: 1 });
    [[78, 92], [90, 76], [78, 60], [89, 142], [104, 128], [108, 104], [62, 130]].forEach(function (p) { s += ci(p[0], p[1], 3, 'none', 'c1', 1.6); });
    s += tx(142, 112, 'platinum') + ln(140, 110, 93, 116, S, 1.2) + tx(142, 146, 'acid, 1 M H^+', {}) + ln(140, 142, 122, 140, S, 1.2);
    var Y = function (v) { return 74 - v * 74; }; s += ln(290, 8, 290, 166, S, 2);
    [[0.8, '+0.80', 'Ag'], [0.34, '+0.34', 'Cu'], [0, '0', 'H_2'], [-0.76, '−0.76', 'Zn'], [-1.18, '−1.18', 'Mn']].forEach(function (q) { var on = q[0] === 0; s += ln(284, Y(q[0]), 296, Y(q[0]), on ? 'c2' : 'ink', on ? 4 : 2) + tx(278, Y(q[0]) + 5, q[1], { a: 'e', b: on, c: on ? 'c2' : 'ink' }) + tx(304, Y(q[0]) + 5, q[2], { b: on, c: on ? 'c2' : 'ink' }); });
    s += tx(334, 78, 'zero, by', { c: 'c2' }) + tx(334, 93, 'agreement', { c: 'c2' }) + tx(334, 18, 'volts', { c: S });
    return [420, 172, s];
  };

  F.dilute = function () {
    var s = bx(40, 104, 20, 36, 'l2', 'c2', 2) + pa('M40 40V140H60V40', S, 2) + mb(50, 160, '12.5 mL', 'c2') + mt(50, 28, '12 M', 'c2', 14), k;
    for (k = 0; k < 12; k++) s += ci(45 + (k % 3) * 5, 108 + Math.floor(k / 3) * 8, 1.9, 'c2');
    s += ar(92, 90, 176, 90, S, 2.6) + mt(134, 80, 'add water') + mt(134, 112, '120 times') + mt(134, 127, 'the volume');
    s += pa('M250 20V62L206 128Q202 140 214 140H326Q338 140 334 128L290 62V20', S, 2, 'none') + pa('M238 80H302L333 128Q337 139 326 139H214Q203 139 207 128Z', 'none', 0, 'l1');
    for (k = 0; k < 12; k++) s += ci(224 + (k % 6) * 18.5 + (k > 5 ? 6 : 0), k > 5 ? 128 : 106, 1.9, 'c2');
    s += mb(270, 160, '1,500 mL', 'c1') + mt(270, 14, '0.100 M', 'c1', 14) + tx(346, 84, '0.150 mol', { b: 1 }) + tx(346, 100, 'in both');
    return [420, 168, s];
  };

  F.feboxes = function () {
    var s = mb(54, 18, '4s') + mb(238, 18, '3d') + orb(38, 28, '2', 'c2') + orb(150, 28, '21111', 'c1') + tx(328, 50, '4s^2 3d^6', { b: 1, z: 15 }) + tx(328, 67, 'iron atom');
    s += ar(54, 66, 54, 100, 'c2', 2.8) + tx(66, 88, 'these two leave', { b: 1, c: 'c2' }) + orb(38, 112, '0') + orb(150, 112, '21111', 'c1') + tx(328, 134, '3d^6', { b: 1, c: 'c1', z: 15 }) + tx(328, 151, 'Fe^{2+}');
    return [420, 156, s];
  };

  F.surfhyd = function () {
    var s = '', k, H = function (x, y) { return ion(x, y, 8, 'H', 'l2', 'c2', 10); }, C2 = function (x, y, dbl) { return ln(x - 11, y - 2, x + 11, y - 2, 'ink', 2) + (dbl ? ln(x - 11, y + 3, x + 11, y + 3, 'ink', 2) : '') + ion(x - 13, y, 11, 'CH_2', 'fill', 'ink', 8) + ion(x + 13, y, 11, 'CH_2', 'fill', 'ink', 8); };
    for (k = 0; k < 21; k++) s += ci(12 + k * 20, 116, 10, '#b9c2ca', '#6d7b87', 1.4);
    s += H(28, 40) + H(42, 40) + ar(36, 52, 36, 78, S, 2) + H(20, 97) + H(60, 97) + mt(46, 148, 'H_2 splits');
    s += C2(140, 40, true) + ar(140, 56, 140, 80, S, 2) + C2(140, 95, true) + mt(140, 148, 'ethylene sits down');
    s += C2(260, 95) + H(232, 97) + qa(232, 86, 240, 66, 250, 80, 'c2', 2) + H(300, 97) + ar(292, 90, 284, 84, 'c2', 2, { z: 6 }) + mt(262, 148, 'H joins, twice');
    s += C2(368, 44) + H(346, 30) + H(390, 30) + ar(368, 92, 368, 64, S, 2) + mt(368, 148, 'ethane leaves') + mt(368, 18, '', S) + tx(4, 170, 'Not this way: H_2 meeting ethylene in the gas', { c: 'c2', b: 1 });
    return [430, 176, s];
  };

  F.chcl3mass = function () {
    var s = '', x = 14, k = 3.92; [[10.04, 'C', 'c2'], [0.84, 'H', 'ink'], [89.12, 'Cl', 'c3']].forEach(function (q) { s += bx(x, 34, q[0] * k, 44, q[2], 'paper', 1.4); x += q[0] * k; });
    s += mb(34, 26, 'C 10%', 'c2', 14) + tx(56, 98, 'H 1%') + mb(235, 62, 'Cl 89%', 'paper', 16) + tx(14, 128, '12.0 for one C, out of 119.5 for the whole molecule') + ln(55, 80, 60, 88, S, 1.2);
    return [420, 136, s];
  };

  F.nh3buffer = function () {
    var X = function (p) { return 40 + (p - 7) * 76; }, s = ln(X(7), 100, X(11.6), 100, 'ink', 2.4), k; for (k = 7; k <= 11; k++) s += ln(X(k), 94, X(k), 106, 'ink', 2) + mt(X(k), 122, String(k)); s += tx(X(11.6) + 6, 105, 'pH');
    [[8.25, '1 : 10', 'c2'], [9.25, '1 : 1', 'c1'], [10.25, '10 : 1', S]].forEach(function (q, i) { s += ar(X(q[0]), 70, X(q[0]), 96, q[2], i ? 2.2 : 3.4) + mb(X(q[0]), 60, q[1], q[2], 14); });
    s += mt(X(9.25), 40, 'pH = pKa = 9.25', 'c1') + tx(4, 18, 'ammonia : ammonium', { b: 1 }) + mb(X(8.25), 146, 'pH 8.25', 'c2', 15) + qa(X(9.1), 80, X(8.75), 92, X(8.4), 80, 'c2', 2.2);
    return [424, 154, s];
  };

  F.dimerhalf = function () {
    var g = plot({ at: [46, 12, 264, 128], x: [0, 8], y: [0, 1.05], xt: [0, 1, 2, 3, 4, 5, 6, 7, 8], yt: [[0.125, '1/8'], [0.25, '1/4'], [0.5, '1/2'], [1, '1']], grid: false, xl: 'time', yl: 'concentration', yw: 32 }), s = g.s;
    s += g.f(function (t) { return 1 / (1 + t); }, 0, 8, 'c1', 3); [[0, 1, 1, 'c3'], [1, 3, 0.5, 'c5'], [3, 7, 0.25, 'c2']].forEach(function (q) { s += bx(g.X(q[0]), g.Y(0.045), g.X(q[1]) - g.X(q[0]), 7, q[3]) + ln(g.X(q[1]), g.Y(0), g.X(q[1]), g.Y(1 / (1 + q[1])), S, 1.4, '4 3') + ln(g.X(0), g.Y(1 / (1 + q[1])), g.X(q[1]), g.Y(1 / (1 + q[1])), S, 1.4, '4 3') + g.dot(q[1], 1 / (1 + q[1]), 'c1', 4.5); });
    s += tx(322, 40, '1st half-life: 1', { c: 'c3', b: 1 }) + tx(322, 62, '2nd: 2', { c: 'c5', b: 1 }) + tx(322, 84, '3rd: 4', { c: 'c2', b: 1 }) + tx(322, 108, 'fewer partners') + tx(322, 123, 'are left to meet');
    return [430, 176, s];
  };

  F.dynamic = function () {
    var g = plot({ at: [40, 12, 250, 130], x: [0, 10], y: [0, 1.05], xl: 'time', yl: 'rate' }), s = bx(g.X(6), 12, g.X(10) - g.X(6), 130, 'l3') + g.s;
    s += g.f(function (t) { return 0.42 + 0.55 * Math.exp(-t / 1.35); }, 0, 10, 'c2', 3) + g.f(function (t) { return 0.4 * (1 - Math.exp(-t / 1.35)); }, 0, 10, 'c1', 3);
    s += tx(g.X(1.6), g.Y(0.72), 'forward', { b: 1, c: 'c2' }) + tx(g.X(1.7), g.Y(0.12), 'backward', { b: 1, c: 'c1' }) + mb(g.X(8), g.Y(0.85), 'equilibrium', 'c3') + tx(304, 78, 'equal, and', { b: 1 }) + tx(304, 94, 'not zero: both', {}) + tx(304, 110, 'reactions go on');
    return [420, 164, s];
  };

  F.cnformal = function () {
    var s = '', k, d = function (x, y, c) { return ci(x, y, 4, c); };
    s += ov(98, 74, 78, 48, 'l2', 'c2', 1.8, 0, '6 4') + ov(238, 74, 74, 48, 'l1', 'c1', 1.8, 0, '6 4') + mb(98, 85, 'C', 'c2', 32) + mb(238, 85, 'N', 'c1', 32);
    [54, 74, 94].forEach(function (y) { s += d(152, y, 'c2') + d(184, y, 'c1') + ln(157, y, 179, y, S, 1.4); }); s += d(52, 66, 'c2') + d(52, 82, 'c2') + d(286, 66, 'c1') + d(286, 82, 'c1');
    s += mt(98, 142, '5 here, 4 in the free atom') + mb(98, 160, 'charge −1', 'c2', 15) + mt(246, 142, '5 here, 5 in the atom') + mb(246, 160, 'charge 0', 'c1', 15) + tx(326, 62, 'each atom owns') + tx(326, 78, 'its lone pair and') + tx(326, 94, 'half of the bond');
    return [430, 168, s];
  };

  F.sboxes = function () {
    var s = mb(84, 20, '3s', 'ink', 15) + mb(232, 20, '3p', 'c2', 15) + orb(66, 32, '2', null, 36) + orb(176, 32, '211', 'c2', 36) + mb(84, 90, '2', S, 17) + mb(232, 90, '4', 'c2', 17) + tx(312, 50, 'sulfur: six', {}) + tx(312, 66, 'valence electrons') + mt(252, 112, 'two single electrons: two bonds, as in H_2S');
    return [420, 120, s];
  };

  F.cyanohexene = function () {
    var A = { c1: [36, 109], c2: [76, 86], c3: [116, 109], c4: [156, 86], c5: [196, 109], c6: [236, 86], c: [76, 48, 'C'], n: [76, 12, 'N'] }, s = mol(A, 'c1-c2 c2-c3 c3=c4:c2 c4-c5 c5-c6 c2-c c#n:c2', {});
    [[36, 127, 1], [76, 103, 2], [116, 127, 3], [156, 78, 4], [196, 127, 5], [236, 78, 6]].forEach(function (p) { s += mt(p[0], p[1], p[2], S, 12); });
    s += tx(96, 34, 'triple bond: 2 pi', { b: 1, c: 'c2' }) + tx(110, 60, 'double bond: 1 pi', { b: 1, c: 'c2' }) + ln(132, 64, 135, 90, 'c2', 1.2) + tx(290, 92, '2 + 1 = 3', { b: 1, z: 17 }) + tx(290, 110, 'pi bonds');
    return [420, 134, s];
  };

  /* ------------------------------------------------------------------------------------------- the fifth set */
  function pill(x, y, w, h, t, c, z) { return bx(x, y, w, h, 'l' + c[1], c, 2, 7) + (t ? mb(x + w / 2, y + h / 2 + (z || 13) * 0.36, t, c, z) : ''); }

  F.acylladder = function () {
    var s = '', d = [['acid chloride', 'Cl', 'c2', 'water is enough'], ['anhydride', 'O–COR', 'c5', ''], ['ester', 'O–R', 'c1', ''], ['amide', 'NH_2', 'c3', 'as in proteins']];
    d.forEach(function (q, k) { var x = 34 + k * 106; s += mol({ r: [x - 20, 66, 'R'], c: [x + 4, 52], o: [x + 4, 22, 'O'], e: [x + 24, 63] }, 'r-c c=o c-e', {}) + tx(x + 26, 75, q[1], { b: 1, c: q[2] }) + mb(x + 12, 104, q[0], q[2]) + (q[3] ? mt(x + 12, 120, q[3], null, 11.5) : ''); });
    return [430, 160, s + ar(400, 136, 30, 136, 'c2', 3) + mb(215, 154, 'more reactive', 'c2')];
  };

  F.sigmastar = function () {
    var s = mb(24, 85, 'N', 'c1', 16) + ov(58, 80, 22, 12, 'l1', 'c1', 2) + ci(53, 80, 2.8, 'c1') + ci(64, 80, 2.8, 'c1') + mt(50, 116, 'lone pair', 'c1') + ar(86, 80, 124, 80, 'c1', 2.6);
    s += ov(166, 80, 34, 18, 'l4', 'c4', 2, 0, '4 3') + mb(212, 86, 'C', 'ink', 16) + ov(236, 80, 12, 10, 'paper', 'c4', 2, 0, '4 3') + ov(264, 80, 11, 10, 'l4', 'c4', 2, 0, '4 3') + mb(290, 86, 'Br', 'c2', 16) + ov(334, 80, 30, 17, 'paper', 'c4', 2, 0, '4 3');
    s += mt(166, 116, 'big empty lobe', 'c4') + mt(166, 131, 'on the back side', 'c4') + mt(250, 34, 'antibonding orbital of C–Br: empty', 'c4') + ar(290, 98, 330, 122, 'c2', 2.4) + tx(336, 130, 'Br^– leaves', { c: 'c2' });
    return [420, 142, s];
  };

  F.ptblocks = function () {
    var s = '', c = function (col, row, k) { return bx(14 + col * 21.6, 26 + row * 16, 20, 14.4, 'l' + k, 'c' + k, 1.2, 2); }, r, k;
    for (r = 0; r < 7; r++) { for (k = 0; k < 2; k++) if (r || k === 0) s += c(k, r, 1); if (r) for (k = 12; k < 18; k++) s += c(k, r, 3); if (r > 2) for (k = 2; k < 12; k++) s += c(k, r, 2); } s += c(17, 0, 1);
    for (r = 0; r < 2; r++) for (k = 0; k < 14; k++) s += c(3 + k, 7.8 + r, 4);
    s += mb(36, 18, 's', 'c1', 15) + mb(165, 66, 'd: transition metals', 'c2', 13) + mb(334, 34, 'p', 'c3', 15) + mb(52, 170, 'f', 'c4', 15);
    return [420, 188, s];
  };

  F.crowdrate = function () {
    var s = '', put = function (x, w, h, n, salt) { var q = '', k; q += beaker(x, 20, w, 110, 110 - h); for (k = 0; k < n; k++) { var X = x + 12 + (w - 24) * ((k % 4) + 0.2 + 0.6 * rnd(k, salt)) / 4, Y = 20 + 110 - h + 12 + (h - 24) * (Math.floor(k / 4) + 0.5) / (n / 4); q += ci(X, Y, 5.5, k % 2 ? 'c2' : 'c3'); } return q; };
    s += put(34, 100, 48, 12, 3) + put(170, 100, 98, 12, 5) + mt(84, 150, 'they meet often') + mt(220, 150, 'more water: seldom') + mb(152, 90, '→', 'ink', 18);
    s += tx(296, 40, 'warmer:', {}) + tx(296, 56, 'faster', { b: 1, c: 'c3' }) + tx(296, 80, 'more concentrated:', {}) + tx(296, 96, 'faster', { b: 1, c: 'c3' }) + tx(296, 120, 'more solvent:', {}) + tx(296, 136, 'slower', { b: 1, c: 'c2' });
    return [420, 158, s];
  };

  F.ringflat = function () {
    var s = mol(six(92, 70, 44), 'r0-r1 r1=r2 r2-r3 r3=r4 r4-r5 r5=r0', { ring: ['r1=r2', 'r3=r4', 'r5=r0'], side: -6 }) + mb(92, 140, 'benzene', 'c1') + mt(92, 156, 'sp^2, 120°, flat');
    s += pa('M234 44L270 94L330 78L386 96L350 46L290 62Z', 'ink', 2.6) + mb(310, 140, 'cyclohexane', 'c2') + mt(310, 156, 'sp^3, 109.5°, folded') + ar(234, 38, 234, 16, 'c2', 2) + ar(386, 102, 386, 124, 'c2', 2) + tx(244, 26, 'one end up', { c: 'c2', z: 11.5 }) + tx(378, 118, 'the other down', { c: 'c2', z: 11.5, a: 'e' });
    return [420, 164, s];
  };

  F.butenes = function () {
    var X = [[104, 'cis', '4 °C', 'c1'], [316, 'trans', '1 °C', 'c2']], s = '';
    X.forEach(function (q, k) { var x = q[0]; s += mol({ a: [x - 24, 72, 'C'], b: [x + 24, 72, 'C'], m: [x - 54, 38, 'H_3C', q[3]], h: [x - 50, 106, 'H'], n: [x + 56, k ? 106 : 38, 'CH_3', q[3]], g: [x + 50, k ? 38 : 106, 'H'] }, 'a=b a-m a-h b-n b-g', { z: 16 }) + mb(x, 16, q[1] + '-2-butene', q[3], 14) + mt(x, 138, 'boils at ' + q[2]); });
    return [420, 168, s + mt(210, 160, 'Propene has two hydrogens on one carbon: only one form', S, 12)];
  };

  F.grignard3 = function () {
    var s = '', d = [['formaldehyde', 'H', 'H', 'primary'], ['aldehyde', 'R', 'H', 'secondary'], ['ketone', 'R', 'R', 'tertiary']];
    d.forEach(function (q, k) { var x = 58 + k * 146, c = k === 2 ? 'c2' : 'ink'; s += mol({ c: [x, 48], o: [x, 18, 'O'], a: [x - 26, 63, q[1]], b: [x + 26, 63, q[2]] }, 'c=o c-a c-b', {}) + mb(x, 88, q[0], c === 'ink' ? null : c) + ar(x, 96, x, 120, 'c3', 2.4) + tx(x + 8, 113, '+ C_2H_5', { c: 'c3', z: 11.5 }) + mt(x, 137, (k + 1) + (k ? ' carbon groups' : ' carbon group')) + mb(x, 154, q[3] + ' alcohol', c === 'ink' ? null : c); });
    return [420, 162, s];
  };

  F.antichloro = function () {
    var s = mb(60, 96, 'C', 'ink', 16) + mb(116, 96, 'C', 'ink', 16) + ln(70, 90, 106, 90, 'ink', 2) + mb(88, 48, 'Cl^+', 'c2', 16) + ln(66, 80, 80, 54, 'ink', 2) + ln(110, 80, 96, 54, 'ink', 2) + mb(142, 158, 'Cl^–', 'c1', 16) + ar(136, 142, 120, 106, 'c1', 2.6) + mt(88, 20, 'the bridge covers the top', 'c2') + tx(4, 152, 'only the far side', { c: 'c1' }) + tx(4, 167, 'is open', { c: 'c1' });
    s += ar(184, 92, 232, 92, S, 2.6) + mb(292, 96, 'C', 'ink', 16) + mb(348, 96, 'C', 'ink', 16) + ln(302, 90, 338, 90, 'ink', 2) + ln(290, 80, 282, 56, 'ink', 2) + mb(280, 50, 'Cl', 'c2', 16) + ln(350, 102, 358, 126, 'ink', 2) + mb(360, 142, 'Cl', 'c1', 16) + mt(320, 20, 'one on top, one below: anti') ;
    return [420, 174, s];
  };

  F.chalco11 = function () {
    var s = ion(60, 60, 24, 'Ca^{2+}', 'l1', 'c1', 14) + ion(120, 60, 36, 'S^{2–}', 'l5', 'c5', 15) + mb(90, 126, 'CaS', null, 15) + mt(90, 144, 'one to one: group 2') + ln(206, 14, 206, 148, 'grid', 1.5);
    s += ion(248, 60, 26, 'Na^+', 'l2', 'c2', 14) + ion(310, 60, 36, 'S^{2–}', 'l5', 'c5', 15) + ion(372, 60, 26, 'Na^+', 'l2', 'c2', 14) + mb(310, 126, 'Na_2S', null, 15) + mt(310, 144, 'two to one: group 1');
    return [420, 154, s];
  };

  F.oxoacid3 = function () {
    var r = [['HNO_3', 2, 'O_2N(OH)', '−1.4', 'strong', 'c3'], ['HNO_2', 1, 'ON(OH)', '3.4', 'weak', 'c2'], ['H_5IO_6', 1, 'OI(OH)_5', '3.3', 'weak', 'c2'], ['HIO', 0, 'I(OH)', '10.6', 'weak', 'c2']], s = tx(8, 18, 'acid', { c: S }) + tx(84, 18, 'written out', { c: S }) + tx(190, 18, 'O without H', { c: S }) + tx(300, 18, 'pK_a', { c: S });
    r.forEach(function (q, k) { var y = 46 + k * 30, i; s += ln(4, y - 19, 416, y - 19, 'grid', 1.2) + tx(8, y, q[0], { b: 1, z: 14 }) + tx(84, y, q[2], { z: 14 }) + (q[1] ? '' : tx(196, y, 'none', {})); for (i = 0; i < q[1]; i++) s += ci(204 + i * 26, y - 5, 10, 'l2', 'c2', 2) + mb(204 + i * 26, y, 'O', 'c2', 12); s += tx(300, y, q[3], { z: 14 }) + tx(354, y, q[4], { b: 1, c: q[5] }); });
    return [420, 148, s];
  };

  F.o2mo = function () {
    var s = '', L = function (x, y, n, c, t, w) { var k, q = ''; for (k = 0; k < (w || 1); k++) q += K.level(x + k * 46, x + k * 46 + 36, y, c, 3); return q + tx(x + (w || 1) * 46 + 4, y + 4.5, t, { c: c, b: 1 }); }, sp = function (x, y, two, c) { return ar(x + (two ? 12 : 18), y + 11, x + (two ? 12 : 18), y - 13, c || 'ink', 2.2, { z: 7 }) + (two ? ar(x + 24, y - 13, x + 24, y + 11, c || 'ink', 2.2, { z: 7 }) : ''); };
    s += L(110, 14, 0, S, 'σ*, empty') + L(86, 48, 0, 'c2', 'π*: one electron each', 2) + sp(86, 48, 0, 'c2') + sp(132, 48, 0, 'c2') + L(86, 86, 0, 'c1', 'π', 2) + sp(86, 86, 1) + sp(132, 86, 1) + L(110, 118, 0, 'c1', 'σ') + sp(110, 118, 1) + L(110, 150, 0, 'c5', 'σ* from 2s') + sp(110, 150, 1) + L(110, 182, 0, 'c5', 'σ from 2s') + sp(110, 182, 1);
    s += ar(20, 188, 20, 12, S, 2) + tx(28, 20, 'energy', { c: S }) + tx(300, 96, 'bonding: 8', { c: 'c1' }) + tx(300, 112, 'antibonding: 4', { c: 'c2' }) + tx(300, 132, 'bond order:', {}) + tx(300, 148, '(8 − 4)/2 = 2', { b: 1 });
    return [420, 198, s];
  };

  F.ethylenemo = function () {
    var s = '', L = [[24, 'σ*', 'empty', S, 0], [62, 'π*', 'lowest empty one: LUMO', 'c2', 0], [112, 'π', 'highest filled one: HOMO', 'c1', 1], [148, 'σ', 'filled', 'c1', 1]];
    L.forEach(function (q) { s += level(90, 140, q[0], q[3], 3.4) + (q[4] ? ar(108, q[0] + 11, 108, q[0] - 13, 'ink', 2.2, { z: 7 }) + ar(122, q[0] - 13, 122, q[0] + 11, 'ink', 2.2, { z: 7 }) : '') + mb(72, q[0] + 5, q[1], q[3], 15) + tx(178, q[0] + 5, q[2], { c: q[3], b: q[2].length > 8 }); });
    s += ar(156, 110, 156, 66, 'c4', 2.6) + tx(364, 92, '165 nm', { c: 'c4', b: 1 }) + pa(wave(236, 354, 87, 5, 20), 'c4', 2) + ar(180, 87, 166, 87, 'c4', 2) + pa(wave(182, 236, 87, 5, 20), 'c4', 2) + ar(26, 160, 26, 14, S, 2) + tx(12, 172, 'energy', { c: S });
    return [420, 178, s];
  };

  F.carbonorh = function () {
    var A = function (x) { return mb(x, 84, 'C', 'ink', 16) + mb(x + 48, 84, 'C', 'ink', 16) + ln(x + 9, 78, x + 39, 78, 'ink', 2) + ln(x, 70, x, 48, 'ink', 2) + mb(x, 44, 'H', 'c2', 16) + ln(x + 48, 90, x + 48, 112, 'ink', 2) + mb(x + 48, 128, 'Br', 'c5', 16); };
    var s = A(82) + ar(196, 62, 146, 74, 'c1', 2.6) + mb(212, 62, 'Nu', 'c1', 14) + ar(30, 40, 68, 40, 'c2', 2.6) + mb(18, 45, 'B', 'c2', 14);
    s += tx(258, 34, 'attacks the carbon:', { c: 'c1' }) + tx(258, 50, 'substitution', { b: 1, c: 'c1' }) + mb(330, 74, 'H–C–C–Nu', 'c1', 14) + tx(258, 110, 'takes the hydrogen:', { c: 'c2' }) + tx(258, 126, 'elimination', { b: 1, c: 'c2' }) + mb(330, 150, 'C=C', 'c2', 14);
    return [420, 158, s];
  };

  F.oxagents = function () {
    var s = bars([['O_3', 2.08, '2.08 V', 'c1', 1], ['H_2O_2', 1.78, '1.78 V', 'c1', 1], ['MnO_4^–', 1.51, '1.51 V', 'c1', 1], ['O_2', 1.23, '1.23 V, to compare', S]], { left: 76, top: 14, gap: 32, w: 420, h: 20, right: 130, max: 2.08 });
    return [420, 162, s + tx(76, 154, 'the longer the bar, the harder it pulls electrons', { c: S, z: 12 })];
  };

  F.homohetero = function () {
    var s = '', k, b = function (x) { return beaker(x, 24, 130, 100, 20); };
    s += b(20) + b(260); for (k = 0; k < 40; k++) s += ci(30 + (k % 8) * 15.5 + (Math.floor(k / 8) % 2) * 6, 54 + Math.floor(k / 8) * 14, 3, 'c1'); for (k = 0; k < 34; k++) s += ci(268 + (k % 17) * 7.2, 110 + Math.floor(k / 17) * 7, 3.4, 'c5');
    [[28, 50, 'c3'], [104, 88, 'c3'], [268, 50, 'c2'], [344, 92, 'c2']].forEach(function (q) { s += bx(q[0], q[1], 38, 28, 'none', q[2], 2.4, 4); });
    s += mb(85, 144, 'salt water: homogeneous', 'c3') + mt(85, 160, 'the two samples are alike') + mb(325, 144, 'sand in water', 'c2') + mt(325, 160, 'the samples differ: heterogeneous');
    return [430, 168, s];
  };

  F.chlorite = function () {
    var s = tx(6, 16, 'chlorine:', { b: 1 }), k;
    for (k = 0; k < 5; k++) s += ln(20 + k * 30, 42 + k * 22, 50 + k * 30, 42 + k * 22, 'c1', 3) + (k < 4 ? ar(50 + k * 30, 43 + k * 22, 50 + k * 30, 62 + k * 22, 'c2', 2.2) + tx(28 + k * 30, 60 + k * 22, 'e^–', { c: 'c2', z: 12 }) : '');
    s += mb(35, 36, '+3', 'c1') + mb(158, 124, '−1', 'c1') + tx(6, 148, 'ClO_2^–  becomes  Cl^–', {});
    for (k = 0; k < 4; k++) s += ion(232 + k * 26 * 1.9, 40, 18, 'I^–', 'l4', 'c4', 13); s += ar(256, 64, 256, 88, S, 2.2) + ar(356, 64, 356, 88, S, 2.2);
    [256, 356].forEach(function (x) { s += ci(x - 13, 110, 16, 'l4', 'c4', 1.8) + ci(x + 13, 110, 16, 'l4', 'c4', 1.8) + mb(x - 13, 115, 'I', 'c4') + mb(x + 13, 115, 'I', 'c4'); });
    return [420, 156, s + mb(306, 148, 'four electrons, two molecules of I_2', 'c4')];
  };

  F.tbucl = function () {
    var s = mb(70, 96, 'CH_3', 'c1', 16) + mb(140, 96, 'C', 'c1', 16) + mb(210, 96, 'CH_3', 'c1', 16) + mb(140, 44, 'Cl', 'c3', 16) + mb(140, 148, 'CH_3', 'c5', 16) + ln(92, 90, 130, 90, 'c1', 2) + ln(150, 90, 189, 90, 'c1', 2) + ln(140, 50, 140, 80, 'ink', 2) + ln(140, 101, 140, 131, 'ink', 2) + mt(66, 74, '1', 'c1') + mt(126, 74, '2', 'c1') + mt(206, 74, '3', 'c1');
    s += tx(258, 48, '2-chloro', { b: 1, c: 'c3', z: 14 }) + tx(258, 72, '2-methyl', { b: 1, c: 'c5', z: 14 }) + tx(258, 96, 'propane', { b: 1, c: 'c1', z: 14 }) + tx(258, 126, '2-chloro-2-methylpropane', { b: 1 });
    return [430, 156, s];
  };

  F.solthree = function () {
    var s = '', d = [['NH_4Cl', 'dissolves', 'c3', 1], ['AgBr', 'stays solid', 'c2', 0], ['PbSO_4', 'stays solid', 'c2', 0]];
    d.forEach(function (q, k) { var x = 26 + k * 138, i; s += beaker(x, 20, 96, 96, 18); if (q[3]) for (i = 0; i < 12; i++) s += ci(x + 14 + (i % 4) * 22, 54 + Math.floor(i / 4) * 21 + (i % 2) * 6, 6.5, i % 2 ? 'l5' : 'l1', i % 2 ? 'c5' : 'c1', 1.8); else for (i = 0; i < 14; i++) s += bx(x + 9 + (i % 7) * 11.4, 102 - Math.floor(i / 7) * 10.5, 10, 9.5, 'l4', 'c4', 1.4); s += mb(x + 48, 138, q[0], null, 14) + mb(x + 48, 156, q[1], q[2]); });
    return [420, 164, s];
  };

  F.addreact = function () {
    var a = plot({ at: [48, 14, 240, 114], x: [0, 10], y: [0, 4.4], xt: [[4, 'add A here']], yt: [[0, '']], yl: 'concentration', grid: false }), A = 2, B = 2, x, e;
    /* A <-> B with K = 1: 2 and 2, then 1.6 more A: 2.8 and 2.8 */
    e = function (t) { return Math.exp(-(t - 4) * 0.9); };
    var s = a.s + a.f(function () { return 2; }, 0, 4, 'c1', 3) + a.f(function (t) { return 2.8 + 0.8 * e(t); }, 4, 10, 'c1', 3) + a.f(function (t) { return 2.8 - 0.8 * e(t); }, 4, 10, 'c2', 3) + ln(a.X(4), a.Y(2), a.X(4), a.Y(3.6), 'c1', 3) + a.f(function () { return 1.94; }, 0, 4, 'c2', 3);
    s += tx(298, a.Y(2.8) - 4, 'both higher', {}) + tx(298, a.Y(2.8) + 12, 'than before', {}) + tx(a.X(5), a.Y(3.75), 'reactant A', { b: 1, c: 'c1' }) + tx(a.X(5), a.Y(1.6), 'product B', { b: 1, c: 'c2' }) + tx(298, 88, 'B/A = K again', { b: 1 }) + mt(168, 158, 'time');
    return [420, 164, s];
  };

  F.diborane = function () {
    var s = pa('M136 84Q210 -6 284 84Q210 40 136 84Z', 'c2', 2, 'l2') + pa('M136 84Q210 174 284 84Q210 128 136 84Z', 'c2', 2, 'l2');
    s += mol({ b: [130, 84, 'B'], c: [290, 84, 'B'], h: [74, 48, 'H'], i: [74, 120, 'H'], j: [346, 48, 'H'], k: [346, 120, 'H'] }, 'b-h b-i c-j c-k', { z: 17 }) + mb(210, 57, 'H', 'c2', 16) + mb(210, 123, 'H', 'c2', 16) + ci(170, 60, 3, 'c2') + ci(250, 60, 3, 'c2') + ci(170, 109, 3, 'c2') + ci(250, 109, 3, 'c2');
    s += mt(210, 88, 'no B–B bond', S) + mt(62, 158, '4 bonds: 8 electrons') + mb(306, 158, '2 bridges: 4 electrons', 'c2');
    return [420, 166, s];
  };

  F.oxyiso = function () {
    var s = '', d = [['snow at a pole', 1.90, 'c1'], ['sea water', 2.00, 'c1'], ['the oxygen of air', 2.05, 'c1']], a;
    /* atoms of oxygen-18 in every 1,000: 2.005 in sea water; 50 per mil less in polar snow, 23.5 more in air */
    d[0][1] = 2.005 * 0.95; d[1][1] = 2.005; d[2][1] = 2.005 * 1.0235;
    a = function (v) { return 140 + (v - 1.86) / 0.24 * 240; };
    s += ln(140, 116, 390, 116, S, 1.8); [1.9, 2.0, 2.1].forEach(function (v) { s += ln(a(v), 116, a(v), 122, S, 1.5) + mt(a(v), 136, v.toFixed(1)); });
    d.forEach(function (q, k) { var y = 26 + k * 30; s += tx(126, y + 5, q[0], { a: 'e' }) + ln(140, y, a(q[1]), y, 'grid', 2) + ci(a(q[1]), y, 7, q[2]) + tx(a(q[1]) + 13, y + 5, q[1].toFixed(2), { b: 1 }); });
    return [420, 160, s + mt(265, 154, 'atoms of oxygen-18 in every 1,000')];
  };

  F.keesom = function () {
    var a = plot({ at: [50, 14, 200, 122], x: [1, 2.02], y: [0, 1], xt: [[1, 'r'], [1.5, '1.5 r'], [2, '2 r']], yt: [0, 0.5, 1], xl: 'distance', yl: 'strength', yw: 36 });
    var s = a.s + a.f(function (x) { return 1 / x; }, 1, 2, 'c5', 3) + a.f(function (x) { return 1 / x / x / x; }, 1, 2, 'c1', 3) + a.f(function (x) { return Math.pow(x, -6); }, 1, 2, 'c2', 3) + tx(262, 24, 'at twice the distance:', {});
    s += tx(262, 56, 'two ions: 1/2', { b: 1, c: 'c5' }) + tx(262, 88, 'two fixed dipoles: 1/8', { b: 1, c: 'c1' }) + tx(262, 120, 'two rotating ones: 1/64', { b: 1, c: 'c2' });
    return [424, 170, s];
  };

  F.boxlevels = function () {
    var s = '', w = function (x, L, k, c, u) { var q = ln(x, 14, x, 146, 'ink', 3) + ln(x + L, 14, x + L, 146, 'ink', 3) + ln(x, 146, x + L, 146, 'ink', 3), n; for (n = 1; n <= 3; n++) { var y = 146 - n * n * u; q += K.level(x + 3, x + L - 3, y, c, 2.6) + tx(x + L + 8, y + (k && n === 1 ? 12 : 4.5), 'n = ' + n, { c: c, z: 12 }); } return q; };
    s += w(40, 70, 0, 'c1', 13) + w(210, 140, 1, 'c2', 13 / 4) + mt(75, 164, 'L') + mt(280, 164, '2 L') + mt(280, 60, 'each one at a quarter', 'c2') + ar(16, 146, 16, 16, S, 2) + tx(4, 164, 'energy', { c: S, z: 11.5 });
    return [420, 170, s];
  };

  F.microlog = function () {
    var s = '', b = function (x, t, u, c) { return bx(x, 14, 96, 70, 'l' + c[1], c, 2.2, 6) + mb(x + 48, 42, t, c, 15) + mt(x + 48, 64, u, null, 12); };
    s += b(10, '100', 'microstates', 'c1') + mb(124, 54, '×', null, 18) + b(142, '1,000', 'microstates', 'c5') + mb(256, 54, '=', null, 18) + b(274, '100,000', 'microstates', 'c2');
    s += mt(58, 118, 'log = 2', 'c1', 15) + mb(124, 118, '+', null, 18) + mt(190, 118, 'log = 3', 'c5', 15) + mb(256, 118, '=', null, 18) + mt(322, 118, 'log = 5', 'c2', 15);
    return [420, 152, s + mt(210, 146, 'Entropy, S = k ln W, adds up in the same way', S)];
  };

  F.cu2o = function () {
    var s = ion(76, 66, 26, 'Cu^+', 'l2', 'c2', 15) + ion(146, 66, 34, 'O^{2–}', 'l1', 'c1', 16) + ion(216, 66, 26, 'Cu^+', 'l2', 'c2', 15) + mb(146, 128, '2 × (+1) + (−2) = 0', null, 15);
    s += tx(276, 44, 'copper(I) oxide, Cu_2O:', { b: 1, c: 'c2' }) + tx(276, 60, 'a red solid', {}) + tx(276, 92, 'copper(II) oxide, CuO:', { b: 1 }) + tx(276, 108, 'a black solid', {});
    return [424, 146, s];
  };

  F.dgline = function () {
    var RT = 8.314 * 1200 / 1000, a = plot({ at: [56, 14, 210, 122], x: [-2, 2], y: [-50, 50], xt: [[-2, '0.01'], [-1, '0.1'], [0, '1'], [1, '10'], [2, '100']], yt: [-50, 0, 50], xl: 'K, at 1200 kelvins', yl: 'ΔG°, kJ/mol', yw: 44 });
    var g = -RT * Math.log(10), s = a.s + a.f(function (x) { return -RT * x * Math.log(10); }, -2, 2, 'c1', 3) + ln(a.X(1), a.Y(-50), a.X(1), a.Y(g), 'c2', 1.6, '4 3') + ln(a.X(-2), a.Y(g), a.X(1), a.Y(g), 'c2', 1.6, '4 3') + a.dot(1, g, 'c2', 5.5);
    s += tx(280, 40, 'ΔG° = −RT ln K', { b: 1 }) + tx(280, 68, 'RT = ' + RT.toFixed(0) + ' kJ/mol', {}) + tx(280, 86, 'ln 10 = 2.3', {}) + tx(280, 114, 'ΔG° = ' + g.toFixed(0).replace('-', '−') + ' kJ/mol', { b: 1, c: 'c2' });
    return [424, 172, s];
  };

  F.benzres = function () {
    var s = mol(six(68, 66, 40), 'r0-r1 r1=r2 r2-r3 r3=r4 r4-r5 r5=r0', { ring: ['r1=r2', 'r3=r4', 'r5=r0'], side: -6 }) + ar(124, 66, 166, 66, 'c1', 2.6, { both: 1 }) + mol(six(222, 66, 40), 'r0=r1 r1-r2 r2=r3 r3-r4 r4=r5 r5-r0', { ring: ['r0=r1', 'r2=r3', 'r4=r5'], side: -6 }) + mt(146, 136, 'two drawings') + ln(284, 14, 284, 140, 'grid', 1.5);
    s += mol(six(352, 66, 40), 'r0-r1 r1-r2 r2-r3 r3-r4 r4-r5 r5-r0', {}) + ci(352, 66, 23, 'none', 'c2', 3) + mb(352, 136, 'one molecule', 'c2') + mt(352, 152, 'every bond 139 pm') + mt(146, 152, 'with alternating double bonds', S);
    return [420, 158, s];
  };

  F.icepcl5 = function () { return ice5([['', 'PCl_3', 'Cl_2', 'PCl_5'], ['at the start', '1.0', '1.0', '0'], ['change', '−0.2', '−0.2', '+0.2'], ['at equilibrium', '0.8', '0.8', '0.2']], 'K = 0.2 / (0.8 × 0.8) = ' + (0.2 / 0.64).toFixed(4)); };
  F.icehi = function () { return ice5([['', 'H_2', 'I_2', '2 HI'], ['at the start', '0.7', '0.7', '0'], ['change', '−0.3', '−0.3', '+0.6'], ['at equilibrium', '0.4', '0.4', '0.6']], 'K = 0.6^2 / (0.4 × 0.4) = ' + (0.36 / 0.16).toFixed(2)); };
  function ice5(r, k) {
    var X = [30, 190, 270, 360], s = bx(20, 102, 390, 28, 'l1', null, 0, 5);
    r.forEach(function (q, i) { var y = 22 + i * 33; q.forEach(function (t, j) { s += tx(X[j], y - 1, t, { a: j ? 'm' : 's', b: !i || i === 3, z: i ? 13.5 : 14.5, c: i === 2 && j ? 'c2' : 'ink' }); }); if (i) s += ln(20, y - 21, 410, y - 21, 'grid', 1.4); });
    return [430, 160, s + mb(215, 152, k, 'c1', 14)];
  }

  F.openring = function () {
    var s = pa('M34 92L64 114L108 114L136 88L104 66L62 66Z', 'ink', 2.4) + ci(104, 66, 9, 'paper') + mb(104, 71, 'O', 'c1', 14) + ln(136, 88, 160, 100, 'ink', 2) + tx(158, 114, 'OH', { b: 1, c: 'c2', z: 14 }) + ln(62, 66, 62, 44, 'ink', 2) + mt(66, 38, 'CH_2OH', null, 12.5) + mt(92, 150, 'a ring, over 99%') + ar(188, 82, 228, 82, S, 2.4, { both: 1 });
    s += pa(poly([[244, 96], [264, 82], [284, 96], [304, 82], [324, 96], [344, 82]]), 'ink', 2.4) + ln(342, 82, 342, 56, 'c2', 2.2) + ln(347, 82, 347, 56, 'c2', 2.2) + mb(345, 50, 'O', 'c2', 14) + ln(345, 82, 364, 94, 'ink', 2) + mb(374, 103, 'H', 'c2', 14) + mt(318, 134, 'open: an aldehyde at the end', 'c2') + mt(318, 150, 'gives electrons to Cu^{2+}');
    [264, 284, 304, 324].forEach(function (x, k) { s += ln(x, k % 2 ? 96 : 82, x, k % 2 ? 110 : 68, 'ink', 1.6); });
    return [420, 158, s];
  };

  F.ffill = function () {
    var s = '', d = [['lanthanum', '4f^0 5d^1', '0000000'], ['neodymium', '4f^4', '1111000'], ['uranium', '5f^3 6d^1', '1110000']];
    d.forEach(function (q, k) { var y = 14 + k * 50; s += tx(6, y + 16, q[0], { b: 1 }) + tx(6, y + 32, q[1], { z: 13 }) + orb(110, y, q[2], k ? 'c4' : null, 34); });
    return [420, 156, s + tx(366, 36, 'empty', { c: S }) + tx(366, 86, 'partly', { c: 'c4', b: 1 }) + tx(366, 136, 'partly', { c: 'c4', b: 1 })];
  };

  F.indepvar = function () {
    var a = plot({ at: [60, 12, 210, 112], x: [0, 80], y: [0, 100], xt: [0, 20, 40, 60, 80], yt: [0, 50, 100], xl: 'temperature of the water, °C', yl: 'time, s', yw: 40 }), T = [10, 25, 40, 55, 70], g = function (t) { return 95 * Math.exp(-t / 34); };
    var s = a.s + a.f(g, 5, 78, 'grid', 2.4) + T.map(function (t) { return a.dot(t, g(t), 'c1', 5); }).join('') + tx(284, 116, 'he sets this:', {}) + tx(284, 132, 'independent', { b: 1, c: 'c2' }) + tx(284, 34, 'he measures this:', {}) + tx(284, 50, 'dependent', { b: 1, c: 'c1' });
    return [420, 164, s];
  };

  F.lattice2 = function () {
    var s = '', r, k; for (r = 0; r < 4; r++) for (k = 0; k < 4; k++) s += (r + k) % 2 ? ci(30 + k * 24, 34 + r * 24, 13.5, 'l5', 'c5', 1.6) : ci(30 + k * 24, 34 + r * 24, 8.5, 'l1', 'c1', 1.6);
    s += ar(126, 70, 160, 70, S, 2.4) + mt(143, 60, 'energy', S, 11.5); [[182, 26, 0], [214, 50, 1], [176, 76, 1], [212, 98, 0], [190, 122, 1]].forEach(function (q) { s += ci(q[0], q[1], q[2] ? 13.5 : 8.5, q[2] ? 'l5' : 'l1', q[2] ? 'c5' : 'c1', 1.6); });
    s += tx(250, 34, 'NaCl: charges 1 and 1', {}) + bx(250, 42, 160 * 790 / 3800, 16, 'c1', null, 0, 3) + tx(290, 55, '790 kJ/mol', { b: 1 }) + tx(250, 90, 'MgO: charges 2 and 2', {}) + bx(250, 98, 160, 16, 'c2', null, 0, 3) + tx(250, 130, '3,800 kJ/mol', { b: 1, c: 'c2' }) + mt(66, 142, 'crystal') + mt(196, 154, 'ions far apart');
    return [420, 162, s];
  };

  F.hhstep = function () {
    var a = plot({ at: [54, 12, 220, 118], x: [2.8, 6.8], y: [0, 100], xt: [3, 4, 5, 6], yt: [0, 50, 100], xl: 'pH', yl: '% conjugate acid', yw: 40 }), f = function (p) { return 100 / (1 + Math.pow(10, p - 4.8)); };
    var s = a.s + a.f(f, 2.8, 6.8, 'c1', 3) + ln(a.X(4.8), a.Y(0), a.X(4.8), a.Y(50), S, 1.5, '4 3') + ln(a.X(3.8), a.Y(0), a.X(3.8), a.Y(f(3.8)), 'c2', 1.5, '4 3') + a.dot(4.8, 50, 'ink', 5) + a.dot(3.8, f(3.8), 'c2', 5.5) + tx(a.X(4.8) + 10, a.Y(50) - 4, '4.8: equal', { b: 1 }) + tx(a.X(3.8) + 10, a.Y(f(3.8)) - 1, '3.8: ten to one', { b: 1, c: 'c2' });
    s += tx(288, 40, 'pK_a = 14 − 9.2 = 4.8', { b: 1 }) + tx(288, 68, 'pH = 4.8 + log (1/10)', {}) + tx(288, 88, 'pH = 4.8 − 1 = 3.8', { b: 1, c: 'c2' });
    return [430, 168, s];
  };

  F.speedspread = function () {
    var m = 28.0 / 1000 / 6.02e23, kT = 1.381e-23 * 298, f = function (v) { return 4 * Math.PI * Math.pow(m / (2 * Math.PI * kT), 1.5) * v * v * Math.exp(-m * v * v / (2 * kT)) * 1000; }, vp = Math.sqrt(2 * kT / m);
    var a = plot({ at: [40, 14, 340, 112], x: [0, 1300], y: [0, 2.2], xt: [0, 300, 600, 900, 1200], yt: [[0, '']], xl: 'speed of a nitrogen molecule at 25 °C, meters per second', yl: 'how many', yw: 14, grid: false });
    var s = a.s + a.f(f, 0, 1300, 'c1', 3) + ln(a.X(vp), a.Y(0), a.X(vp), a.Y(f(vp)), S, 1.5, '4 3') + tx(a.X(vp) + 60, 28, 'most common: about ' + Math.round(vp / 10) * 10, { b: 1 }) + ln(a.X(vp) + 56, 26, a.X(vp) + 4, a.Y(f(vp)) + 2, S, 1.2) + mt(a.X(120), 74, 'slow', 'c5') + mt(a.X(960), 92, 'fast', 'c2');
    return [420, 164, s];
  };

  F.charles2x = function () {
    var a = plot({ at: [44, 14, 220, 112], x: [-273, 60], y: [0, 2.4], xt: [[-273, '−273'], [-123, '−123'], [27, '27']], yt: [0, 1, 2], xl: 'temperature, °C', yl: 'volume' });
    var g = function (t) { return (t + 273) / 150; }, s = a.s + a.f(g, -123, 60, 'c1', 3) + a.f(g, -273, -123, 'c1', 2.2, '5 4') + ln(a.X(-123), a.Y(0), a.X(-123), a.Y(1), S, 1.4, '4 3') + ln(a.X(27), a.Y(0), a.X(27), a.Y(2), 'c2', 1.4, '4 3') + a.dot(-123, 1, 'ink', 5) + a.dot(27, 2, 'c2', 5.5);
    s += tx(280, 40, '150 K: volume 1', { b: 1 }) + tx(280, 62, '300 K: volume 2', { b: 1, c: 'c2' }) + tx(280, 96, '300 − 273 = 27 °C', {}) + tx(280, 116, 'Never double', {}) + tx(280, 131, 'the Celsius number.', {});
    return [420, 164, s];
  };

  F.doublevol = function () {
    var s = '', k, b = function (x, w) { var q = bx(x, 26, w, 84, 'fill', 'ink', 2.4, 3); for (k = 0; k < 12; k++) q += ci(x + 8 + (w - 16) * ((k % 4) + 0.2 + 0.6 * rnd(k, 3)) / 4, 34 + 68 * (Math.floor(k / 4) + 0.2 + 0.6 * rnd(k, 8)) / 3, 4.6, 'c1'); return q; };
    s += b(20, 80) + ar(112, 68, 150, 68, S, 2.4) + b(162, 160) + ln(242, 26, 242, 110, S, 1.4, '4 4') + mt(60, 130, 'V') + mt(242, 130, '2 V, same temperature') + tx(334, 48, 'places for', {}) + tx(334, 63, 'each molecule:', {}) + tx(334, 80, 'twice as many', { b: 1 }) + tx(334, 106, 'ΔS = R ln 2', { b: 1, c: 'c2' });
    return [430, 140, s];
  };

  F.sameform = function () {
    var s = mb(210, 18, 'C_2H_6O', 'c1', 16) + mol({ a: [52, 86], b: [82, 68], o: [116, 86, 'OH', 'c2'] }, 'a-b b-o', { z: 15 }) + mb(90, 124, 'ethanol') + mt(90, 140, 'boils at 78 °C') + mol({ a: [290, 86], o: [322, 68, 'O', 'c2'], b: [354, 86] }, 'a-o o-b', { z: 15 }) + mb(322, 124, 'dimethyl ether') + mt(322, 140, 'boils at −24 °C') + ar(160, 26, 112, 48, S, 2) + ar(260, 26, 304, 48, S, 2);
    return [420, 172, s + mt(210, 166, 'different compounds, one empirical formula: C_2H_6O', S)];
  };

  F.entropy3 = function () {
    var s = '', k, d = function (x, y, c) { return ci(x, y, 4.4, c); }, loose = function (n, x, y, w, h, c, salt) { var q = '', i; for (i = 0; i < n; i++) q += d(x + w * ((i % 4) + 0.15 + 0.7 * rnd(i, salt)) / 4, y + h * (Math.floor(i / 4) + 0.15 + 0.7 * rnd(i, salt + 5)) / Math.ceil(n / 4), c); return q; };
    for (k = 0; k < 12; k++) s += d(24 + (k % 4) * 9, 100 + Math.floor(k / 4) * 9, 'c1'); s += loose(12, 72, 24, 58, 88, 'c1', 3) + ar(46, 90, 66, 74, S, 2);
    s += loose(12, 160, 28, 62, 90, 'c2', 4); for (k = 0; k < 12; k++) s += d(251 + (k % 4) * 8, 92 + Math.floor(k / 4) * 11, 'c2'); s += bx(156, 24, 70, 98, 'none', S, 1.8, 3) + bx(242, 82, 42, 40, 'none', S, 1.8, 3) + ar(228, 70, 244, 80, S, 2);
    s += beaker(316, 30, 86, 92, 12) + loose(16, 322, 46, 74, 70, 'c5', 6);
    s += mt(76, 142, 'dry ice to gas') + mb(76, 159, 'entropy up', 'c3') + mt(218, 142, 'gas squeezed') + mb(218, 159, 'entropy down', 'c2') + mt(359, 142, 'sugar dissolved') + mb(359, 159, 'entropy up', 'c3');
    return [420, 166, s];
  };

  F.teflon = function () {
    var s = mol({ a: [56, 72, 'C'], b: [100, 72, 'C'], c: [32, 38, 'F', 'c3'], d: [32, 106, 'F', 'c3'], e: [124, 38, 'F', 'c3'], f: [124, 106, 'F', 'c3'] }, 'a=b a-c a-d b-e b-f', { z: 16 }) + ar(146, 72, 188, 72, S, 2.6), k, A = {}, B = [];
    for (k = 0; k < 6; k++) { A['c' + k] = [222 + k * 33, 72, 'C']; A['u' + k] = [222 + k * 33, 36, 'F', 'c3']; A['d' + k] = [222 + k * 33, 108, 'F', 'c3']; B.push('c' + k + '-u' + k, 'c' + k + '-d' + k); if (k) B.push('c' + (k - 1) + '-c' + k); }
    s += mol(A, B.join(' '), { z: 15 }) + ln(200, 72, 212, 72, 'ink', 2) + ln(397, 72, 409, 72, 'ink', 2) + bx(208, 22, 60, 100, 'none', 'c1', 1.8, 6, '5 4') + mt(238, 138, 'one unit', 'c1') + mb(78, 138, 'C_2F_4') + mb(340, 138, 'Teflon, PTFE');
    return [420, 146, s];
  };

  F.hno3ox = function () {
    var s = '', d = [['H', '+1', 'c1'], ['O', '−2', 'c2'], ['O', '−2', 'c2'], ['O', '−2', 'c2']];
    s += tx(4, 24, 'HNO_3 has no charge, so everything adds up to zero:', {}); d.forEach(function (q, k) { var x = 40 + k * 56; s += ci(x, 70, 22, 'l' + q[2][1], q[2], 2) + mb(x, 76, q[0], q[2], 16) + mb(x, 112, q[1], q[2], 14); });
    s += ci(350, 70, 26, 'l4', 'c4', 2.4) + mb(350, 77, 'N', 'c4', 19) + mb(350, 114, '+5', 'c4', 16) + mt(124, 138, '+1 − 6 = −5') + mb(278, 76, 'so', S) + mt(350, 138, 'its highest', 'c4');
    return [420, 146, s];
  };

  F.angles4 = function () {
    var s = '', d = [['CH_4', 109.5, 'no lone pair', 'C'], ['NH_3', 106.7, 'one lone pair', 'N'], ['H_2O', 104.5, 'two lone pairs', 'O'], ['PH_3', 93.5, 'one lone pair', 'P']];
    d.forEach(function (q, k) { var x = 56 + k * 104, h = q[1] / 2 * Math.PI / 180, L = 44, c = k === 3 ? 'c2' : 'c1', y = 50, e = [L * Math.sin(h), L * Math.cos(h)]; s += ln(x, y, x - e[0], y + e[1], 'ink', 2.4) + ln(x, y, x + e[0], y + e[1], 'ink', 2.4) + arc(x, y, 25, 270 - q[1] / 2, 270 + q[1] / 2, c, 2.2) + ci(x, y, k === 3 ? 14 : 11, 'l' + c[1], c, 2) + mb(x, y + 4.5, q[3], c, 12.5) + ci(x - e[0], y + e[1], 7, 'fill', S, 1.8) + ci(x + e[0], y + e[1], 7, 'fill', S, 1.8) + mb(x, 116, q[1] + '°', c, 14) + mb(x, 24, q[0], null, 14) + mt(x, 134, q[2], null, 12); });
    return [430, 142, s];
  };

  F.fourd = function () {
    var s = tx(6, 24, 'n = 4, l = 2: the 4d subshell', { b: 1 }) + orb(80, 44, '00000', 'c1', 50), k; for (k = -2; k <= 2; k++) s += mt(105 + (k + 2) * 52, 98, (k < 0 ? '−' : k > 0 ? '+' : '') + Math.abs(k)) ;
    return [420, 146, s + tx(60, 98, 'm =', { a: 'e' }) + mt(210, 130, 'five boxes, room for ten electrons', S)];
  };

  F.noxides = function () {
    var s = '', d = [['N_2O', '+1'], ['NO', '+2'], ['N_2O_3', '+3'], ['NO_2', '+4'], ['N_2O_5', '+5']];
    d.forEach(function (q, k) { var x = 12 + k * 80, h = 26 + k * 20, c = k === 2 ? 'c2' : 'c1'; s += bx(x, 142 - h, 76, h, 'l' + c[1], c, 2, 3) + mb(x + 38, 142 - h - 8, q[0], c, 14) + mb(x + 38, 137, q[1], c, 14); });
    return [420, 166, s + mt(210, 160, 'oxidation number of nitrogen, on average', S)];
  };

  F.paulibox = function () {
    var s = bx(40, 34, 76, 80, 'l3', 'c3', 2.4, 5) + ar(64, 102, 64, 48, 'c1', 3.4) + ar(92, 48, 92, 102, 'c2', 3.4) + mb(78, 136, 'allowed', 'c3') + mt(78, 152, 'opposite spins');
    s += bx(172, 34, 76, 80, 'fill', 'c2', 2.4, 5) + ar(196, 102, 196, 48, 'c1', 3.4) + ar(224, 102, 224, 48, 'c1', 3.4) + mb(210, 136, 'not allowed', 'c2') + mt(210, 152, 'the same four numbers');
    s += bx(304, 34, 76, 80, 'fill', 'c2', 2.4, 5) + ar(322, 102, 322, 48, 'c1', 3.4) + ar(342, 48, 342, 102, 'c2', 3.4) + ar(362, 102, 362, 48, 'c1', 3.4) + mb(342, 136, 'not allowed', 'c2') + mt(342, 152, 'no room for a third') + mt(210, 20, 'one orbital', S);
    return [420, 160, s];
  };

  F.cellsigns = function () {
    var s = pa('M20 40H70Q110 40 120 80T170 118H190', 'c3', 3.4) + ci(84, 34, 9, 'c3') + ar(104, 48, 134, 84, 'c3', 2.4) + mb(104, 20, 'voltaic: a battery in use', 'c3') + mt(104, 142, 'E positive, ΔG negative') + ln(210, 14, 210, 150, 'grid', 1.5);
    s += pa('M230 118H280Q320 118 330 80T380 40H400', 'c2', 3.4) + ci(292, 104, 9, 'c2') + ar(296, 88, 328, 50, 'c2', 2.4) + mb(316, 20, 'electrolytic: being charged', 'c2') + mt(316, 142, 'E negative, ΔG positive') + ar(12, 122, 12, 32, S, 1.8);
    return [424, 152, s + tx(20, 104, 'free energy', { c: S, z: 11.5 })];
  };

  F.brf3 = function () {
    var s = ov(66, 44, 26, 13, 'l4', 'c4', 2, 35) + ov(66, 116, 26, 13, 'l4', 'c4', 2, -35) + ln(110, 80, 110, 34, 'ink', 2.6) + ln(110, 80, 110, 126, 'ink', 2.6) + ln(110, 80, 168, 80, 'ink', 2.6) + ci(110, 80, 17, 'l2', 'c2', 2.2) + mb(110, 85, 'Br', 'c2', 14) + [[110, 26], [110, 136], [178, 80]].map(function (p) { return ci(p[0], p[1], 12, 'l3', 'c3', 2) + mb(p[0], p[1] + 5, 'F', 'c3', 13); }).join('') + [[58, 38], [66, 50], [58, 122], [66, 110]].map(function (p) { return ci(p[0], p[1], 2.6, 'c4'); }).join('');
    s += tx(226, 42, 'three bonds', { b: 1, c: 'c3' }) + tx(226, 62, '+ two lone pairs', { b: 1, c: 'c4' }) + tx(226, 82, '= five groups: sp^3d', { b: 1 }) + tx(226, 114, 'The lone pairs take the wide places,', { z: 12 }) + tx(226, 129, 'and the atoms form a T.', { z: 12 });
    return [438, 156, s];
  };

  F.coshift = function () {
    var s = mb(210, 24, '2 C(s) + O_2(g)  ⇌  2 CO(g) + heat', null, 16) + mt(210, 42, 'one gas molecule on the left, two on the right', S, 12), d = [['more solid carbon', 'no change', S, 0], ['more heat', 'to the left', 'c2', 1], ['a smaller vessel', 'to the left', 'c2', 1]];
    d.forEach(function (q, k) { var y = 74 + k * 30; s += tx(40, y, q[0], {}) + (q[3] ? ar(258, y - 5, 196, y - 5, 'c2', 3) : ln(196, y - 5, 258, y - 5, S, 3, '3 5')) + tx(282, y, q[1], { b: 1, c: q[2] }); });
    return [420, 146, s];
  };

  F.ethene = function () {
    var s = mol({ a: [96, 78, 'C'], b: [152, 78, 'C'], c: [58, 40, 'H', 'c1'], d: [58, 116, 'H', 'c1'], e: [190, 40, 'H', 'c1'], f: [190, 116, 'H', 'c1'] }, 'a=b:c2 a-c a-d b-e b-f', { z: 18 });
    s += tx(240, 44, 'each carbon makes four bonds:', {}) + tx(240, 64, 'two to the other carbon', { b: 1, c: 'c2' }) + tx(240, 84, 'two to hydrogens', { b: 1, c: 'c1' }) + tx(240, 112, 'alkenes with one C=C: C_nH_{2n}', { z: 12 });
    return [430, 140, s];
  };

  F.twotree = function () {
    var s = '', k, n, y = [82], x0 = 30, nxt; for (n = 0; n < 5; n++) { nxt = []; var dx = 58, sp = 72 / Math.pow(2, n + 1); y.forEach(function (v) { [v - sp, v + sp].forEach(function (u) { s += ln(x0 + n * dx, v, x0 + (n + 1) * dx, u, 'c1', n < 3 ? 1.8 : 1.1); nxt.push(u); }); }); y.forEach(function (v) { s += ci(x0 + n * dx, v, n < 3 ? 4 : 2, 'c2'); }); y = nxt; }
    y.forEach(function (v) { s += ln(x0 + 290, v, x0 + 348, v - 1.1, 'c1', 0.8) + ln(x0 + 290, v, x0 + 348, v + 1.1, 'c1', 0.8); });
    for (k = 0; k < 7; k++) s += mb(x0 + k * 58, 172, Math.pow(2, k), k === 6 ? 'c2' : null, k === 6 ? 15 : 12.5);
    return [420, 194, s + mt(204, 190, 'stereoisomers with 0, 1, 2 ... 6 centres', S) + tx(56, 40, 'R', { c: 'c1', b: 1 }) + tx(56, 134, 'S', { c: 'c1', b: 1 })];
  };
})(Figs.F, Figs.k);
