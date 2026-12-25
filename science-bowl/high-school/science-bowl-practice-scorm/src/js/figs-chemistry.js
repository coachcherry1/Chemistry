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
})(Figs.F, Figs.k);
