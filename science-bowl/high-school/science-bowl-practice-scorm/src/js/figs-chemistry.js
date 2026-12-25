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

  F.orders = function () {
    /* one second-order reaction, [A] = 1/(1 + kt), graphed three ways */
    var s = '', A = function (t) { return 1 / (1 + 0.9 * t); };
    [['[A]', function (t) { return A(t); }, [0, 1.05], 'curved'], ['ln [A]', function (t) { return Math.log(A(t)); }, [-1.75, 0.08], 'curved'], ['1/[A]', function (t) { return 1 / A(t); }, [0, 5.7], 'straight: second order']].forEach(function (q, k) {
      var g = plot({ at: [14 + k * 140, 30, 112, 86], x: [0, 5], y: q[2], grid: false }), last = k === 2;
      s += g.s + tx(14 + k * 140 + 56, 18, q[0] + ' and time', { a: 'm', b: 1 }) + g.f(q[1], 0, 5, last ? 'c2' : 'c1', last ? 3.2 : 2.4);
      for (var t = 0.4; t < 5; t += 0.9) s += g.dot(t, q[1](t), last ? 'c2' : 'c1', 3.6);
      s += tx(14 + k * 140 + 56, 134, q[3], { a: 'm', b: last, c: last ? 'c2' : 'ink' }) + tx(14 + k * 140 + 56, 150, last ? 'slope = k' : 'not ' + (k ? 'first' : 'zero') + ' order', { a: 'm', c: last ? 'c2' : S });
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
})(Figs.F, Figs.k);
