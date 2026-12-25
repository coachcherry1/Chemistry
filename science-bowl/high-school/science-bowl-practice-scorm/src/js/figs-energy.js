/* figs-energy.js: the pictures of the energy questions (forces and spectrum are with physics, okazaki with biology). See figs.js. */
(function (F, K) {
  'use strict';
  var ln = K.ln, pa = K.pa, ci = K.ci, ov = K.ov, bx = K.bx, tx = K.tx, ar = K.ar, qa = K.qa, arc = K.arc, smooth = K.smooth, poly = K.poly, many = K.many, plot = K.plot, bars = K.bars;
  var M = { a: 'm' }, S = 'soft', D = Math.PI / 180;
  function lamp(x, y) { return ci(x, y, 12, 'l5', 'c5', 2) + ln(x - 8, y - 8, x + 8, y + 8, 'c5', 1.8) + ln(x - 8, y + 8, x + 8, y - 8, 'c5', 1.8); }

  F.steroid = function () {
    var A = { c19: [-1.64, 0.25], c10: [-1.64, -0.75], c1: [-2.51, -0.25], c2: [-3.38, -0.75], c3: [-3.38, -1.75], o3: [-4.24, -2.25, 'O', 'c2'], c4: [-2.51, -2.25], c5: [-1.64, -1.75], c6: [-0.78, -2.25], c7: [0.09, -1.76], c8: [0.09, -0.76], c9: [-0.78, -0.26], c11: [-0.78, 0.75], o11: [-1.64, 1.25, 'HO', 'c2'], c12: [0.09, 1.24], c13: [0.96, 0.74], c18: [0.99, 1.73], c17: [1.91, 1.04], o17: [1.69, 1.95, 'OH', 'c2'], c20: [2.79, 1.52], o20: [2.8, 2.5, 'O', 'c2'], c21: [3.65, 1.03], o21: [4.55, 1.54, 'OH', 'c2'], c16: [2.5, 0.23], c15: [1.9, -0.57], c14: [0.95, -0.26] };
    Object.keys(A).forEach(function (n) { A[n][1] = -A[n][1]; });
    var k = 25, x = 150, y = 88, s = '', P = function (n) { return [x + A[n][0] * k, y + A[n][1] * k]; }, face = function (a, c) { return pa(poly(a.map(P)) + 'Z', 'none', 0, c); };
    s += face(['c1', 'c2', 'c3', 'c4', 'c5', 'c10'], 'l1') + face(['c5', 'c6', 'c7', 'c8', 'c9', 'c10'], 'l3') + face(['c8', 'c9', 'c11', 'c12', 'c13', 'c14'], 'l5') + face(['c13', 'c14', 'c15', 'c16', 'c17'], 'l4');
    s += K.mol(A, 'c19-c10 c10-c1 c1-c2 c2-c3 c3=o3 c3-c4 c4=c5 c5-c6 c6-c7 c7-c8 c8-c9 c9-c11 c11-o11 c11-c12 c12-c13 c13-c18 c13-c17 c17-o17 c17-c20 c20=o20 c20-c21 c21-o21 c17-c16 c16-c15 c15-c14 c5-c10 c14-c8 c9-c10 c14-c13', { k: k, x: x, y: y, z: 13 });
    s += tx(300, 26, 'cortisol', { b: 1, z: 15 }) + tx(300, 62, 'four rings,') + tx(300, 78, 'mostly C and H:', {}) + tx(300, 94, 'it slips through', {}) + tx(300, 110, 'the membrane') + tx(300, 142, 'the skeleton comes', { c: S }) + tx(300, 158, 'from cholesterol', { c: S });
    return [420, 170, s];
  };

  /* water split into its elements. arg 'oxidation' puts the half-reactions in place of the whole */
  F.electrolysis = function (arg) {
    var ox = arg === 'oxidation', s = '', y0 = 26, tube = function (x, gas, c, l, n) {
      return pa('M' + (x - 17) + ' 150V' + (y0 + 10) + 'Q' + (x - 17) + ' ' + y0 + ' ' + x + ' ' + y0 + 'T' + (x + 17) + ' ' + (y0 + 10) + 'V150z', 'none', 0, 'l1') + pa('M' + (x - 17) + ' ' + (y0 + gas) + 'V' + (y0 + 10) + 'Q' + (x - 17) + ' ' + y0 + ' ' + x + ' ' + y0 + 'T' + (x + 17) + ' ' + (y0 + 10) + 'V' + (y0 + gas) + 'z', c, 1.6, l) + pa('M' + (x - 17) + ' 150V' + (y0 + 10) + 'Q' + (x - 17) + ' ' + y0 + ' ' + x + ' ' + y0 + 'T' + (x + 17) + ' ' + (y0 + 10) + 'V150', S, 2) + tx(x, y0 + Math.min(gas - 6, gas / 2 + 8), n, { a: 'm', b: 1, c: c }) + bx(x - 4, 118, 8, 44, 'ink', null, 0, 2) + many(gas > 40 ? 10 : 5, function (k) { return ci(x - 11 + (k * 9) % 23, y0 + gas + 8 + (k * 13) % 40, 2.6, 'paper', c, 1.4); });
    };
    s += pa('M22 96V166H178V96', S, 2) + bx(23, 104, 154, 61, 'l1') + tube(66, 62, 'c1', 'fill', 'H_2') + tube(134, 31, 'c2', 'l2', 'O_2');
    s += pa('M66 162V180H92M108 180H134V162', 'ink', 2) + ln(92, 172, 92, 188, 'ink', 4) + ln(108, 168, 108, 192, 'ink', 2) + tx(66, 16, '−', { a: 'm', b: 1, z: 18, c: 'c1' }) + tx(134, 16, '+', { a: 'm', b: 1, z: 18, c: 'c2' });
    if (ox) s += tx(196, 40, '+ electrode: oxidation', { b: 1, c: 'c2' }) + tx(196, 60, '2 H_2O → O_2 + 4 H^+ + 4 e^−', { b: 1 }) + tx(196, 110, '− electrode: reduction', { b: 1, c: 'c1' }) + tx(196, 130, '4 H^+ + 4 e^− → 2 H_2') + tx(196, 166, 'the products of one feed the other', { c: S, z: 11.5 });
    else s += tx(196, 40, '− electrode: hydrogen', { b: 1, c: 'c1' }) + tx(196, 58, '+ electrode: oxygen', { b: 1, c: 'c2' }) + tx(196, 94, '2 H_2O → 2 H_2 + O_2', { b: 1, z: 15 }) + tx(196, 130, 'electro: by electricity', {}) + tx(196, 147, 'lysis: splitting', {});
    return [420, 194, s];
  };

  F.melting = function () { return [420, 130, bars([['cast iron', 1200, 'about 1,200 °C', 'c1'], ['stainless steel', 1450, 'about 1,450 °C', 'c1'], ['alumina', 2070, '2,070 °C', 'c2', 1]], { left: 108, top: 6, gap: 36, h: 24, right: 108 }) + tx(108, 124, 'Al_2O_3, a ceramic', { c: S, z: 11.5 })]; };

  F.superc = function () {
    var g = plot({ at: [56, 14, 212, 118], x: [0, 20], y: [0, 1.15], xt: [[0, '0'], [4, '4'], [9.3, '9.3'], [15, '15'], [20, '20']], xl: 'temperature (K)', yl: 'resistance' }), s = bx(56, 14, g.X(9.3) - 56, 118, 'l3') + g.s;
    s += g.f(function (t) { return 0.62 + 0.0011 * t * t; }, 9.3, 20, 'c1', 3) + ln(g.X(9.3), g.Y(0.62 + 0.0011 * 86.5), g.X(9.3), g.Y(0), 'c1', 3) + ln(g.X(0), g.Y(0), g.X(9.3), g.Y(0), 'c1', 4.4) + g.dot(4, 0, 'c2', 6);
    s += tx(g.X(4.65), 34, 'super-', { a: 'm', b: 1, c: 'c3' }) + tx(g.X(4.65), 49, 'conductor', { a: 'm', b: 1, c: 'c3' }) + tx(g.X(4), g.Y(0) - 12, 'here', { a: 'm', b: 1, c: 'c2' });
    s += tx(284, 38, 'niobium at 4 K:', { b: 1, c: 'c2' }) + tx(284, 54, 'no resistance at all') + tx(284, 88, 'P = I^2R, so with') + tx(284, 104, 'R = 0 no heat is lost');
    return [420, 168, s];
  };

  F.scatter = function () {
    var X = function (k) { return 150 + k * 58; }, s = '', a = [['H', 1, 3.74], ['C', 6, 6.65], ['N', 7, 9.36], ['O', 8, 5.8], ['S', 16, 2.85]];
    s += bx(X(0) - 27, 4, 54, 158, 'l2', null, 0, 8) + tx(8, 60, 'X-rays', { b: 1, c: 'c1' }) + tx(8, 75, 'see the electrons', { z: 11 }) + tx(8, 126, 'neutrons', { b: 1, c: 'c3' }) + tx(8, 141, 'see the nucleus', { z: 11 });
    a.forEach(function (q, k) { s += tx(X(k), 22, q[0], { a: 'm', b: 1, z: 15, c: k ? 'ink' : 'c2' }) + ci(X(k), 62, q[1] * 1.6, 'c1') + ci(X(k), 128, q[2] * 2.4, 'c3'); });
    s += ln(110, 95, 412, 95, 'grid', 1.2) + tx(262, 178, 'larger circle: scatters more strongly', { a: 'm', c: S, z: 11.5 });
    return [420, 184, s];
  };

  F.fridge = function () {
    var s = bx(12, 6, 176, 34, 'l2', 'c2', 2, 6) + tx(100, 27, 'the warm kitchen', { a: 'm', b: 1, c: 'c2' }) + bx(12, 146, 176, 34, 'l1', 'c1', 2, 6) + tx(100, 167, 'the cold inside', { a: 'm', b: 1, c: 'c1' });
    s += ar(78, 146, 78, 112, 'c1', 9, { z: 15 }) + ar(78, 74, 78, 41, 'c2', 14, { z: 20 }) + ar(170, 93, 112, 93, 'c5', 6, { z: 13 }) + ci(78, 93, 23, 'paper', 'ink', 2.4) + tx(78, 97.5, 'fridge', { a: 'm', z: 11.5 });
    s += tx(92, 134, '30 J of heat', { b: 1, c: 'c1' }) + tx(98, 62, '50 J of heat', { b: 1, c: 'c2' }) + tx(176, 90, '20 J', { b: 1, c: 'c5' }) + tx(176, 105, 'of work', { b: 1, c: 'c5' });
    s += tx(252, 52, 'work = 50 − 30 = 20 J') + tx(252, 88, 'moved from the cold side', { z: 11.5, c: S }) + tx(252, 104, '÷ work put in', { z: 11.5, c: S }) + tx(252, 130, '30 ÷ 20 = 1.5', { b: 1, z: 16, c: 'c1' });
    return [420, 186, s];
  };

  F.tokamak = function () {
    var X = 150, Y = 92, R = 98, a = 34, e = 24 * D, ce = Math.cos(e), se = Math.sin(e), s = '', back = '', front = '', k, f;
    var pt = function (th, ph) { var d = R + a * Math.cos(ph); return [X + d * Math.cos(th), Y - d * Math.sin(th) * se - a * Math.sin(ph) * ce]; };
    for (k = 0; k < 14; k++) {
      var th = k * Math.PI / 7 + 0.12, b = [], fr = [], last = null;
      for (f = 0; f <= 360; f += 6) { var ph = f * D, seen = -Math.cos(ph) * Math.sin(th) * ce + Math.sin(ph) * se > 0, p = pt(th, ph); if (last !== null && last !== seen) { (last ? fr : b).push('L' + K.r(p[0]) + ' ' + K.r(p[1])); } (seen ? fr : b).push((last === seen ? 'L' : 'M') + K.r(p[0]) + ' ' + K.r(p[1])); last = seen; }
      if (b.length) back += pa(b.join(''), S, 3); if (fr.length) front += pa(fr.join(''), 'c1', 4.4);
    }
    s += back + ov(X, Y, R, R * se, 'none', 'c6', 26) + ov(X, Y, R, R * se, 'none', 'l6', 13) + front;
    s += ar(X - 26, Y + R * se, X + 24, Y + R * se, 'c6', 3, { z: 9 });
    s += tx(296, 42, 'magnet coils', { b: 1, c: 'c1' }) + ln(292, 38, 250, 56, 'c1', 1.3) + tx(296, 92, 'hot plasma', { b: 1, c: 'c6' }) + tx(296, 107, 'in a ring') + ln(292, 92, 262, 97, 'c6', 1.3) + tx(296, 150, 'torus: the shape', {}) + tx(296, 165, 'of a doughnut');
    return [420, 178, s];
  };

  F.group16 = function () {
    var T = [['B', 'C', 'N', 'O', 'F', 'Ne'], ['Al', 'Si', 'P', 'S', 'Cl', 'Ar'], ['Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'], ['In', 'Sn', 'Sb', 'Te', 'I', 'Xe'], ['Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn']], w = 38, h = 28, s = '';
    [0, 1].forEach(function (pass) { T.forEach(function (row, j) { row.forEach(function (e, k) { var hot = k === 3, as = e === 'As'; if ((hot || as) !== !!pass) return; s += bx(6 + k * w, 24 + j * h, w, h, hot ? 'l2' : as ? 'l1' : 'paper', hot ? 'c2' : as ? 'c1' : 'grid', hot || as ? 2 : 1.2) + tx(6 + k * w + w / 2, 24 + j * h + 19, e, { a: 'm', b: hot || as, c: hot ? 'c2' : as ? 'c1' : S, z: 14, serif: e === 'I' }); }); }); });
    [13, 14, 15, 16, 17, 18].forEach(function (n, k) { s += tx(6 + k * w + w / 2, 17, String(n), { a: 'm', b: n === 16, c: n === 16 ? 'c2' : S, z: 11.5 }); });
    s += tx(250, 44, 'group 16: the chalcogens', { b: 1, c: 'c2' }) + tx(250, 62, 'O, S, Se, Te, Po') + tx(250, 80, '6 valence electrons each') + tx(250, 116, 'arsenic, As: group 15', { b: 1, c: 'c1' }) + tx(250, 134, '5 valence electrons');
    return [420, 170, s];
  };

  F.porphyrin = function () {
    /* bond lengths of a real ring of this kind, in angstroms; one of the four small rings has a C–C in place of the C=C */
    var A = { Mg: [0, 0, 'Mg', 'c2'] }, B = [], k, put = function (n, x, y, l, c) { var t = k * Math.PI / 2, X = x * Math.cos(t) - y * Math.sin(t), Y = x * Math.sin(t) + y * Math.cos(t); A[n + k] = l ? [X, Y, l, c] : [X, Y]; };
    for (k = 0; k < 4; k++) { put('N', 0, -2.05, 'N', 'c1'); put('A', -1.1, -2.88); put('B', -0.68, -4.2); put('C', 0.68, -4.2); put('D', 1.1, -2.88); put('M', 2.42, -2.42); }
    ['A0=B0', 'C0=D0', 'M0=A1', 'B1=C1', 'D1=N1', 'M1=A2', 'D2=M2', 'A3=N3', 'B3=C3', 'D3=M3'].forEach(function (b) { B.push(b); });
    for (k = 0; k < 4; k++) { var j = (k + 1) % 4;[['N', 'A', k, k], ['A', 'B', k, k], ['B', 'C', k, k], ['C', 'D', k, k], ['D', 'N', k, k], ['D', 'M', k, k], ['M', 'A', k, j]].forEach(function (q) { var a = q[0] + q[2], c = q[1] + q[3]; if (B.indexOf(a + '=' + c) < 0 && B.indexOf(c + '=' + a) < 0) B.push(a + '-' + c); }); }
    var s = '', u = 19.5, X = 112, Y = 90;
    for (k = 0; k < 4; k++) s += ln(X + A['N' + k][0] * u * 0.38, Y + A['N' + k][1] * u * 0.38, X + A['N' + k][0] * u * 0.78, Y + A['N' + k][1] * u * 0.78, 'c2', 2, '3 4');
    s += K.mol(A, B.join(' '), { k: u, x: X, y: Y, z: 14 });
    s += tx(232, 40, 'Mg: magnesium ion', { b: 1, c: 'c2' }) + tx(232, 58, 'held by four nitrogens', { b: 1, c: 'c1' }) + tx(232, 94, 'The double bonds around the') + tx(232, 110, 'ring absorb the light.') + tx(232, 144, 'Iron here instead: heme', { c: S });
    return [420, 182, s];
  };

  F.doping = function () {
    var s = '', d = 46, X = 96, Y = 90, at = function (i, j) { return [X + i * d, Y + j * d]; }, i, j;
    for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) {
      var p = at(i, j), e = function (dx, dy, c) { return ci(p[0] + dx, p[1] + dy, 2.7, c); };
      if (i < 1) s += [-3.6, 3.6].map(function (o) { return e(d / 2, o, i === 0 && j === 0 || i === -1 && j === 0 ? 'c1' : S); }).join('');
      if (j < 1) s += [-3.6, 3.6].map(function (o) { return e(o, d / 2, i === 0 && j === 0 || j === -1 && i === 0 ? 'c1' : S); }).join('');
    }
    for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) { p = at(i, j); var hot = !i && !j; s += ci(p[0], p[1], hot ? 15 : 13, hot ? 'l2' : 'paper', hot ? 'c2' : S, hot ? 2.4 : 1.6) + tx(p[0], p[1] + 4.5, hot ? 'Sb' : 'Si', { a: 'm', b: hot, c: hot ? 'c2' : 'ink' }); }
    s += ci(X + 23, Y - 23, 5.5, 'c2', 'paper', 1.4) + ln(X + 31, Y - 25, 210, 40, 'c2', 1.6);
    s += tx(214, 42, 'the fifth electron is free', { b: 1, c: 'c2' }) + tx(214, 58, 'n for negative') + tx(214, 100, 'antimony: 5 valence electrons', { b: 1 }) + tx(214, 116, '4 of them make the bonds', { c: 'c1' }) + tx(214, 152, 'B, Ga and In have only 3: p-type', { c: S });
    return [420, 172, s];
  };

  F.fuelcell = function () {
    var s = bx(106, 56, 34, 116, 'l2', 'c2', 2, 3) + bx(140, 56, 96, 116, 'fill', S, 1.4) + bx(236, 56, 34, 116, 'l1', 'c1', 2, 3);
    s += pa('M123 56V24H176M200 24H253V56', 'ink', 2.4) + lamp(188, 24) + ar(132, 24, 164, 24, 'c5', 2.6) + tx(146, 16, 'e^−', { a: 'm', b: 1, c: 'c5' });
    s += ar(232, 92, 144, 92, 'c4', 3) + ar(232, 134, 144, 134, 'c4', 3) + tx(188, 116, 'O^{2−}', { a: 'm', b: 1, c: 'c4', z: 14 }) + tx(188, 164, 'electrolyte', { a: 'm', z: 11.5, c: S });
    s += tx(4, 72, 'fuel in:', { b: 1, c: 'c2' }) + tx(4, 88, 'H_2, CO or CH_4', { z: 12 }) + ar(64, 100, 102, 100, 'c2', 2.6) + tx(4, 140, 'out: H_2O', { z: 12 }) + tx(4, 155, 'and CO_2', { z: 12 }) + ar(102, 126, 66, 126, S, 2.2);
    s += ar(318, 100, 274, 100, 'c1', 2.6) + tx(326, 96, 'oxygen in,', { b: 1, c: 'c1' }) + tx(326, 111, 'from the air') + tx(326, 150, 'like a battery', { c: S, z: 11.5 }) + tx(326, 164, 'that is refilled', { c: S, z: 11.5 });
    return [420, 178, s];
  };

  F.upconvert = function () {
    var y0 = 158, h = 33, s = ln(40, y0, 250, y0, 'ink', 2.6) + ln(40, y0 - 4 * h, 250, y0 - 4 * h, 'ink', 2.6);
    s += many(4, function (k) { return ar(100, y0 - k * h, 100, y0 - (k + 1) * h, 'c2', 4.4) + (k < 3 ? ln(80, y0 - (k + 1) * h, 120, y0 - (k + 1) * h, 'grid', 1.6) : '') + tx(88, y0 - k * h - 12, '1,600 nm', { a: 'e', z: 11.5, c: 'c2' }); });
    s += ar(196, y0 - 4 * h, 196, y0, 'c4', 5.4, { z: 14 }) + tx(208, 96, '400 nm', { b: 1, c: 'c4' }) + tx(110, y0 + 17, '4 go in', { a: 'm', b: 1, c: 'c2' }) + tx(196, y0 + 17, '1 comes out', { a: 'm', b: 1, c: 'c4' });
    s += tx(272, 56, 'arrow length = energy', { c: S }) + tx(272, 90, '4 times the wavelength:') + tx(272, 106, 'a quarter of the energy') + tx(272, 136, '1,600 ÷ 400 = 4', { b: 1 });
    return [420, 180, s];
  };

  F.thylakoid = function () {
    var s = '', stack = function (x, y, n) { return many(n, function (k) { return bx(x - 17, y + k * 7, 34, 5.4, 'c3', null, 0, 2.7); }); };
    s += bx(8, 26, 176, 104, 'l1', 'c1', 3, 50) + [12, 20, 28].map(function (d) { return bx(8 + d, 26 + d, 176 - 2 * d, 104 - 2 * d, 'none', 'c3', 3.4, 50 - d); }).join('') + pa('M64 86c10 -10 20 10 30 -1s20 9 32 0', S, 1.8) + tx(96, 76, 'DNA', { a: 'm', z: 10.5 });
    s += ov(312, 78, 100, 54, 'l3', 'c3', 2.6) + ov(312, 78, 94, 48, 'none', 'c3', 1.4) + pa('M250 74H374M276 105H350', 'c3', 2.4) + stack(262, 58, 5) + stack(312, 48, 6) + stack(362, 58, 5) + stack(287, 98, 3) + stack(338, 98, 3);
    s += tx(96, 16, 'cyanobacterium', { a: 'm', b: 1 }) + tx(312, 16, 'chloroplast of a plant', { a: 'm', b: 1 }) + tx(96, 150, 'thylakoids in layers', { a: 'm', c: 'c3', b: 1 }) + tx(96, 166, 'under the cell wall', M) + tx(312, 150, 'thylakoids in stacks:', { a: 'm', c: 'c3', b: 1 }) + tx(312, 166, 'grana', M);
    return [420, 174, s];
  };

  F.blocks = function () {
    var w = 13, x0 = 8, y0 = 8, s = '', c = { s: ['l5', 'c5'], p: ['l1', 'c1'], d: ['fill', S], f: ['l2', 'c2'] }, cell = function (g, p, b, hot) { return bx(x0 + g * w, y0 + p * w, w, w, hot ? 'c2' : c[b][0], c[b][1], 0.9); }, g, p;
    for (p = 0; p < 7; p++) { s += cell(0, p, 's'); if (p) s += cell(1, p, 's'); else s += cell(17, 0, 's'); if (p) for (g = 12; g < 18; g++) s += cell(g, p, 'p'); if (p > 2) for (g = 2; g < 12; g++) s += cell(g, p, 'd'); }
    for (g = 0; g < 14; g++) s += cell(g + 2, 7.8, 'f', 1) + cell(g + 2, 8.8, 'f');
    s += tx(x0 + 13, y0 + 4.4 * w, 's', { a: 'm', b: 1, c: 'c5', z: 15 }) + tx(x0 + 7 * w, y0 + 5.4 * w, 'd', { a: 'm', b: 1, c: S, z: 15 }) + tx(x0 + 15 * w, y0 + 4.4 * w, 'p', { a: 'm', b: 1, c: 'c1', z: 15 }) + tx(x0 + 16.6 * w, y0 + 9.2 * w, 'f', { b: 1, c: 'c2', z: 15 });
    s += tx(x0 + 2 * w, y0 + 10.9 * w, 'lanthanoids: 4f is filling', { b: 1, c: 'c2' });
    s += tx(258, 34, 'neodymium, 4f^4', { b: 1 }) + many(7, function (k) { return bx(258 + k * 22, 44, 22, 26, 'paper', 'ink', 1.5) + (k < 4 ? ar(269 + k * 22, 65, 269 + k * 22, 48, 'c2', 2.2, { z: 7 }) : ''); }) + tx(258, 92, 'seven f orbitals') + tx(258, 118, '4 unpaired electrons,') + tx(258, 134, '4 tiny magnets', { b: 1, c: 'c2' });
    return [420, 158, s];
  };

  F.catalyst = function () {
    var g = plot({ at: [40, 10, 240, 146], x: [0, 10], y: [0, 10], xl: 'reaction coordinate', yl: 'energy', grid: false }), P = function (a) { return smooth(a.map(function (q) { return [g.X(q[0]), g.Y(q[1])]; })); }, s = g.s;
    s += pa(P([[0, 4], [1.6, 4.05], [3, 6], [4.6, 9.1], [6.2, 5.4], [7.6, 1.8], [8.6, 1.5], [10, 1.5]]), 'c1', 3) + pa(P([[0, 4], [1.6, 4.05], [3, 5.1], [4.2, 6.3], [5.4, 4.7], [6.8, 2.2], [8.2, 1.55], [10, 1.5]]), 'c2', 3);
    s += ln(g.X(0), g.Y(4), g.X(5.2), g.Y(4), S, 1.2, '4 4') + ar(g.X(4.6), g.Y(4), g.X(4.6), g.Y(9.1), 'c1', 2, { both: 1 }) + ar(g.X(3.5), g.Y(4), g.X(3.5), g.Y(5.75), 'c2', 2, { both: 1, z: 6 });
    s += tx(g.X(0.1), g.Y(4) + 15, 'reactants', { z: 11.5 }) + tx(g.X(10), g.Y(1.5) - 8, 'products', { a: 'e', z: 11.5 }) + tx(296, 34, 'without a catalyst', { b: 1, c: 'c1' }) + tx(296, 58, 'with a catalyst:', { b: 1, c: 'c2' }) + tx(296, 74, 'a lower hill') + tx(296, 110, 'arrows: the') + tx(296, 126, 'activation energy');
    return [420, 178, s];
  };

  F.hisotopes = function () {
    var s = '';
    [['H-1', 'hydrogen', 0, 72], ['H-2', 'deuterium', 1, 210], ['H-3', 'tritium', 2, 348]].forEach(function (q) { var x = q[3], hot = q[2] > 0; s += ci(x, 68, 50, 'none', S, 1.4, '5 5') + K.nucleus(x, 68, 1, q[2], 13) + ci(x + 50 * Math.cos(0.7), 68 - 50 * Math.sin(0.7), 5.5, 'c3') + tx(x, 140, q[1], { a: 'm', b: 1, z: 14 }) + tx(x, 158, q[2] + (q[2] === 1 ? ' neutron' : ' neutrons'), { a: 'm', b: hot, c: 'c1' }); });
    s += ci(100, 175, 6, 'l2', 'c2', 1.4) + tx(110, 179, 'proton') + ci(186, 175, 6, 'l1', 'c1', 1.4) + tx(196, 179, 'neutron') + ci(278, 175, 4.5, 'c3') + tx(287, 179, 'electron');
    return [420, 186, s];
  };

  F.cherenkov = function () {
    /* water, n = 1.33, an electron at 95% of the speed of light: the front makes an angle whose sine is 1/(0.95 n) */
    var q = 1 / (0.95 * 1.33), a = Math.asin(q), X = 226, Y = 91, s = '', L = 106;
    s += [28, 54, 80, 104].map(function (d) { return ci(X - d, Y, d * q, 'none', 'c1', 1.5) + ci(X - d, Y, 1.8, 'c1'); }).join('');
    var ex = X - L * Math.cos(a), ey = L * Math.sin(a);
    s += ln(X, Y, ex, Y - ey, 'c4', 3.6) + ln(X, Y, ex, Y + ey, 'c4', 3.6) + ln(60, Y, X, Y, S, 1.4, '4 4') + ar(X + 8, Y, X + 48, Y, 'c2', 3) + ci(X, Y, 6, 'c2');
    s += tx(290, 84, 'electron:', { b: 1, c: 'c2' }) + tx(290, 99, 'faster than light', {}) + tx(290, 114, 'goes in water') + tx(252, 26, 'the light piles up', { b: 1, c: 'c4' }) + tx(252, 41, 'into a cone') + ln(248, 30, X - 34, Y - 34 * Math.tan(a) + 1, 'c4', 1.3) + tx(252, 160, 'circles: light sent out', { c: 'c1' }) + tx(252, 175, 'a moment ago', { c: 'c1' });
    return [420, 182, s];
  };

  F.liion = function () {
    var s = bx(88, 56, 214, 118, 'fill', S, 1.4, 4), k;
    s += many(5, function (k) { return ln(24, 66 + k * 24, 88, 66 + k * 24, 'ink', 3.4); }) + bx(24, 56, 64, 118, 'none', 'ink', 2, 3) + many(4, function (k) { return ci(k % 2 ? 44 : 38, 78 + k * 24, 6.5, 'l6', 'c6', 1.8) + (k === 1 || k === 2 ? ci(66, 78 + k * 24, 6.5, 'l6', 'c6', 1.8) : ''); });
    s += bx(302, 56, 64, 118, 'l1', 'c1', 2, 3) + many(4, function (k) { return bx(308, 62 + k * 28, 52, 14, 'c1', null, 0, 3); }) + [[322, 84], [346, 112]].map(function (q) { return ci(q[0], q[1], 6.5, 'l6', 'c6', 1.8); }).join('') + ln(195, 56, 195, 174, S, 1.6, '5 5');
    s += [92, 138].map(function (y) { return ar(106, y, 284, y, 'c6', 3) + ci(150, y, 11, 'l6', 'c6', 2) + tx(150, y + 4, 'Li^+', { a: 'm', b: 1, c: 'c6', z: 10.5 }); }).join('');
    s += pa('M56 56V24H184M208 24H334V56', 'ink', 2.4) + lamp(196, 24) + ar(96, 24, 140, 24, 'c5', 3) + tx(118, 16, 'e^−', { a: 'm', b: 1, c: 'c5' }) + ar(240, 24, 284, 24, 'c5', 3);
    s += tx(4, 190, 'graphite: the anode', { b: 1, c: 'c2' }) + tx(195, 190, 'electrolyte', { a: 'm', c: S }) + tx(412, 190, 'metal oxide: the cathode', { a: 'e', b: 1, c: 'c1' });
    return [420, 194, s];
  };

  F.quarks = function () {
    var s = '', one = function (x, name, q, sum, hot) {
      var P = [[0, -30], [-28, 18], [28, 18]], o = ci(x, 74, 64, hot ? 'l2' : 'fill', hot ? 'c2' : S, 2);
      o += pa('M' + x + ' 44L' + (x - 28) + ' 92H' + (x + 28) + 'Z', S, 2, 'none', '2 5');
      q.forEach(function (u, k) { var up = u === 'u'; o += ci(x + P[k][0], 74 + P[k][1], 20, up ? 'c1' : 'c3', 'paper', 1.5) + tx(x + P[k][0], 74 + P[k][1] - 1, up ? 'up' : 'down', { a: 'm', b: 1, z: 11.5, c: 'paper' }) + tx(x + P[k][0], 74 + P[k][1] + 11, up ? '+2/3' : '−1/3', { a: 'm', z: 10.5, c: 'paper' }); });
      return o + tx(x, 156, name, { a: 'm', b: 1, z: 14 }) + tx(x, 174, sum, M);
    };
    s += one(106, 'proton', ['u', 'u', 'd'], '2/3 + 2/3 − 1/3 = +1') + one(314, 'neutron', ['d', 'd', 'u'], '−1/3 − 1/3 + 2/3 = 0');
    return [420, 182, s];
  };

  F.fiber = function () {
    var s = bx(4, 30, 412, 22, 'fill', S, 1.2) + bx(4, 52, 412, 64, 'l1', 'c1', 1.6) + bx(4, 116, 412, 22, 'fill', S, 1.2), x = [4, 74, 194, 314, 416], y = [81, 52, 116, 52, 106];
    s += pa('M4 90L74 52L194 116L314 52L400 98', 'c2', 3.2, 'none').replace('stroke-linejoin="round"', 'stroke-linejoin="miter"') + K.head(408, 102, Math.atan2(46, 86), 'c2', 11);
    s += ln(194, 116, 194, 62, S, 1.5, '4 4') + arc(194, 116, 30, 90, 151, 'c4', 2) + arc(194, 116, 30, 29, 90, 'c4', 2) + tx(178, 80, 'i', { a: 'm', i: 1, b: 1, c: 'c4', z: 14, serif: 1 }) + tx(210, 80, 'i', { a: 'm', i: 1, b: 1, c: 'c4', z: 14, serif: 1 });
    s += tx(12, 46, 'coating: light is faster here', { c: S, z: 11.5 }) + tx(12, 110, 'glass core', { c: 'c1', b: 1 }) + tx(210, 160, 'the angle i is past the critical angle: all of the light bounces back', { a: 'm', z: 11.5 }).replace('x="210"', 'x="208"') + tx(408, 20, 'nothing leaks out, bounce after bounce', { a: 'e', c: 'c2', b: 1 });
    return [420, 168, s];
  };

  F.fusion = function () {
    var s = '', r = 12, y = 70;
    s += K.nucleus(46, y, 1, 1, r) + tx(46, y + 44, 'deuterium', { a: 'm', b: 1 }) + tx(98, y + 6, '+', { a: 'm', z: 18 }) + K.nucleus(146, y, 1, 2, r) + tx(146, y + 44, 'tritium', { a: 'm', b: 1 }) + ar(188, y, 236, y, S, 3);
    s += K.nucleus(280, y, 2, 2, r) + tx(280, y + 44, 'helium', { a: 'm', b: 1 }) + tx(280, y + 60, '3.5 MeV', { a: 'm', c: S }) + tx(322, y + 6, '+', { a: 'm', z: 18 }) + K.nucleus(350, y, 0, 1, r) + ar(364, y, 412, y, 'c2', 4) + tx(362, y + 44, 'neutron', { a: 'm', b: 1, c: 'c2' }) + tx(362, y + 60, '14.1 MeV', { a: 'm', b: 1, c: 'c2' });
    s += tx(96, 22, '5 nucleons in', { a: 'm', c: S }) + tx(320, 22, '5 nucleons out', { a: 'm', c: S }) + ci(150, 156, 6, 'l2', 'c2', 1.4) + tx(160, 160, 'proton') + ci(230, 156, 6, 'l1', 'c1', 1.4) + tx(240, 160, 'neutron');
    return [420, 168, s];
  };

  F.decaymap = function () {
    var X = function (z) { return 72 + (z - 87) * 62; }, Y = function (a) { return 34 + (227 - a) * 28; }, s = '', z, a, box = function (z, a, t, n, c, l) { return bx(X(z) - 20, Y(a) - 17, 40, 34, l, c, 2.2, 6) + tx(X(z), Y(a) + 5, t, { a: 'm', b: 1, c: c, z: 14 }); };
    for (z = 87; z <= 90; z++) s += ln(X(z), 14, X(z), 166, 'grid', 1) + tx(X(z), 180, String(z), { a: 'm', z: 11.5 }); for (a = 223; a <= 227; a++) s += ln(38, Y(a), 292, Y(a), 'grid', 1) + tx(32, Y(a) + 4, String(a), { a: 'e', z: 11 });
    s += ar(X(89) + 21, Y(227), X(90) - 21, Y(227), 'c1', 3.4, { z: 9 }) + ar(X(90) - 10, Y(227) + 18, X(88) + 21, Y(223) - 14, 'c2', 3.4) + ar(X(89) - 14, Y(227) + 18, X(87) + 14, Y(223) - 18, 'c2', 2, { dash: '5 4' }) + ar(X(87) + 21, Y(223), X(88) - 21, Y(223), 'c1', 2, { dash: '4 3', z: 8 });
    s += box(89, 227, 'Ac', '', 'ink', 'fill') + box(90, 227, 'Th', '', 'ink', 'paper') + box(88, 223, 'Ra', '', 'c3', 'l3') + box(87, 223, 'Fr', '', S, 'paper');
    s += tx(304, 40, 'beta:', { b: 1, c: 'c1' }) + tx(340, 40, '1 right') + tx(304, 78, 'alpha:', { b: 1, c: 'c2' }) + tx(346, 78, '2 left,') + tx(346, 93, '4 down') + tx(304, 130, 'dashed: the rare', { c: S, z: 11.5 }) + tx(304, 144, 'way, alpha first', { c: S, z: 11.5 }) + tx(304, 180, 'protons', { z: 11.5 }) + tx(4, 12, 'mass number', { z: 11.5 });
    return [420, 186, s];
  };

  F.adsorb = function () {
    var s = '', gas = function (x, y, t) { var c = Math.cos(t || 0) * 9, d = Math.sin(t || 0) * 9; return ci(x - c, y - d, 5, 'l2', 'c2', 1.3) + ci(x + c, y + d, 5, 'l2', 'c2', 1.3) + ci(x, y, 6, 'c2'); };
    s += pa('M8 164V76Q24 60 40 78T74 82T106 74T140 84T170 74T196 78V164z', S, 1.8, 'fill') + many(3, function (k) { return ov(46 + k * 54, 122 + (k % 2) * 12, 17, 11, 'paper', S, 1.4); });
    s += [[24, 62, 0.1], [60, 70, 0.2], [90, 68, -0.2], [124, 68, 0.3], [156, 66, -0.3], [186, 66, 0]].map(function (q) { return gas(q[0], q[1], q[2]); }).join('') + many(3, function (k) { return gas(46 + k * 54, 118 + (k % 2) * 12, 0); }) + gas(70, 34, 0.8) + ar(82, 40, 94, 54, 'c2', 2) + gas(150, 32, 2.2);
    s += pa('M226 164V72H412V164z', 'c1', 1.8, 'l1') + [[246, 94, 0.5], [286, 88, 1.6], [330, 98, 0.1], [376, 90, 2.2], [262, 128, 1.1], [308, 124, 0.4], [350, 134, 1.9], [394, 128, 0.7], [284, 152, 0], [334, 154, 2.6]].map(function (q) { return gas(q[0], q[1], q[2]); }).join('') + gas(300, 36, 0.3) + ar(300, 48, 300, 66, 'c2', 2);
    s += tx(102, 14, 'adsorption: on the surface', { a: 'm', b: 1, c: 'c2' }) + tx(318, 14, 'absorption: into the inside', { a: 'm', b: 1, c: 'c1' }) + tx(102, 182, 'holes add surface', { a: 'm', c: S }) + tx(318, 182, 'like a sponge, or a gas in water', { a: 'm', c: S, z: 11.5 });
    return [420, 188, s];
  };
})(Figs.F, Figs.k);
