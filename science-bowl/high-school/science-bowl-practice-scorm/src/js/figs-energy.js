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

  /* ---------------------------------------------------------------- the second 50 questions */

  function clip(x, y, w, h, s) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + x + ' ' + y + ' ' + w + ' ' + h + '" style="overflow:hidden">' + s + '</svg>'; }

  F.fuelcell2 = function (arg) {
    var s = bx(130, 52, 34, 92, 'l1', 'c1', 1.8) + bx(164, 52, 60, 92, 'fill', S, 1.4) + bx(224, 52, 34, 92, 'l2', 'c2', 1.8);
    s += pa('M147 52V22H180M208 22H241V52', 'ink', 2) + lamp(194, 22) + ar(156, 22, 176, 22, 'c1', 2) + tx(140, 16, 'electrons', { a: 'e', c: 'c1', b: 1 });
    s += ar(66, 74, 126, 74, 'c1', 2.6) + tx(60, 79, 'H_2 in', { a: 'e', b: 1, c: 'c1' }) + ar(322, 74, 262, 74, 'c2', 2.6) + tx(328, 79, 'O_2 in', { b: 1, c: 'c2' }) + ar(262, 126, 322, 126, 'c3', 2.6) + tx(328, 131, 'H_2O out', { b: 1, c: 'c3' });
    s += [72, 98, 124].map(function (y) { return ar(172, y, 216, y, 'c5', 2) ; }).join('') + tx(194, 92, 'H^+', { a: 'm', b: 1, c: 'c5', h: 'fill' }) + (arg === 'anode' ? tx(147, 162, 'anode', { a: 'm', b: 1, c: 'c1' }) + tx(147, 178, 'H_2 → 2 H^+ + 2 e^-', { a: 'm', c: 'c1', z: 12 }) + tx(241, 162, 'cathode', { a: 'm', b: 1, c: 'c2' }) : tx(194, 162, 'only H^+ can cross', { a: 'm', c: S }));
    if (arg === 'anode') return [420, 184, s];
    return [420, 170, s];
  };

  F.efflux = function () {
    var s = '', k; for (k = 0; k < 28; k++) if (k < 11 || k > 15) { var x = 12 + k * 14.6; s += ci(x, 72, 5.4, 'l5', 'c5', 1.4) + ci(x, 104, 5.4, 'l5', 'c5', 1.4) + ln(x - 2, 78, x - 2, 87, 'c5', 1.2) + ln(x + 2, 78, x + 2, 87, 'c5', 1.2) + ln(x - 2, 98, x - 2, 89, 'c5', 1.2) + ln(x + 2, 98, x + 2, 89, 'c5', 1.2); }
    s += pa('M172 116Q166 88 178 60H196Q188 88 194 116Z', 'c1', 2, 'l1') + pa('M242 116Q248 88 236 60H218Q226 88 220 116Z', 'c1', 2, 'l1') + ar(207, 128, 207, 34, 'c2', 3) ;
    [[60, 32], [330, 18], [250, 24], [207, 146], [150, 26]].forEach(function (q) { s += pa(K.poly([0, 1, 2, 3, 4, 5].map(function (j) { return [q[0] + 8 * Math.cos(j * Math.PI / 3), q[1] + 8 * Math.sin(j * Math.PI / 3)]; })) + 'Z', 'c2', 2, 'l2'); });
    s += tx(272, 50, 'antibiotic, thrown out', { b: 1, c: 'c2' }) + tx(254, 134, 'the pump', { b: 1, c: 'c1' }) + tx(12, 50, 'outside', { c: S }) + tx(12, 134, 'inside the bacterium', { c: S });
    return [420, 160, s];
  };

  F.epicenter = function () {
    var s = bx(10, 40, 400, 120, '#dfc7a3') + ln(10, 40, 410, 40, '#5d8a3a', 5) + clip(10, 42, 400, 118, [17, 32, 47, 62].map(function (r2, k) { return ci(230, 114, r2, 'none', '#c2410c', 2.6 - k * 0.5); }).join('') + ln(196, 42, 268, 160, '#13202b', 2.4)) + ln(230, 42, 230, 108, '#13202b', 1.8, '5 4');
    s += pa('M230 104l4 7l8 1l-6 5l2 8l-8 -4l-8 4l2 -8l-6 -5l8 -1z', 'none', 0, '#d42a2a') + ci(230, 39, 6, 'c2') + tx(230, 26, 'epicenter: on the surface', { a: 'm', b: 1, c: 'c2' }) + tx(304, 100, 'focus:', { b: 1, c: '#13202b' }) + tx(304, 117, 'the break starts', { c: '#13202b' }) + tx(304, 133, 'here, deep down', { c: '#13202b' }) + ln(298, 97, 242, 111, '#13202b', 1.3) + tx(186, 60, 'fault', { a: 'e', c: '#13202b' });
    return [420, 166, s];
  };

  F.antibody = function () {
    var s = '', d = function (p, l, c) { return ln(p[0], p[1], p[2], p[3], c, 15) + ln(p[0], p[1], p[2], p[3], l, 11); };
    s += d([140, 86, 140, 148], 'l1', 'c1') + d([140, 86, 104, 26], 'l1', 'c1') + d([162, 86, 162, 148], 'l1', 'c1') + d([162, 86, 198, 26], 'l1', 'c1') + d([110, 78, 84, 34], 'l2', 'c2') + d([192, 78, 218, 34], 'l2', 'c2');
    s += pa('M145 96h12M145 104h12', 'c5', 3) + ci(94, 14, 9, 'c4') + ci(208, 14, 9, 'c4');
    s += tx(236, 20, 'the tips fit one target', { c: 'c4', b: 1 }) + tx(236, 64, 'light chain', { b: 1, c: 'c2' }) + tx(236, 80, 'one on each arm', { c: S }) + tx(236, 118, 'heavy chain', { b: 1, c: 'c1' }) + tx(236, 134, 'two of them make the stem', { c: S });
    return [420, 160, s];
  };

  function sheet(cx, cy, n, a, th, c, w) { // a sheet of hexagons: every bond once
    var s = '', i, j, h = a * Math.sqrt(3), R = function (x, y) { return [cx + x * Math.cos(th) - y * Math.sin(th), cy + x * Math.sin(th) + y * Math.cos(th)]; };
    for (i = -n; i <= n; i++) for (j = -n; j <= n; j++) { var x = i * h + (j & 1) * h / 2, y = j * 1.5 * a, A = R(x, y - a / 2), B = R(x, y + a / 2), C = R(x + h / 2, y + a), E = R(x - h / 2, y + a); s += 'M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + 'L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) + 'L' + C[0].toFixed(1) + ' ' + C[1].toFixed(1) + 'M' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) + 'L' + E[0].toFixed(1) + ' ' + E[1].toFixed(1); }
    return pa(s, c, w);
  }

  F.graphene = function () {
    var a = 26, s = clip(6, 8, 220, 150, sheet(116, 83, 5, a, 0, 'c1', 2.6)), x = 116, y = 96, h = a * Math.sqrt(3) / 2;
    s += ln(x, y, x, y - a, 'c2', 4.4) + ln(x, y, x - h, y + a / 2, 'c2', 4.4) + ln(x, y, x + h, y + a / 2, 'c2', 4.4) + ci(x, y, 7, 'c2') + arc(x, y, 15, -28, 88, 'ink', 1.8) + tx(x + 15, y - 9, '120°', { b: 1, h: 1, z: 12 });
    s += tx(246, 40, 'three neighbours, flat:', {}) + tx(246, 58, 's + p + p = sp^2', { b: 1, c: 'c2', z: 15 }) + tx(246, 92, 'the fourth electron is') + tx(246, 108, 'shared by the whole sheet') + tx(246, 140, 'diamond has four: sp^3', { c: S });
    return [420, 166, s];
  };

  F.bragg = function () {
    var s = '', k, j, th = 30 * D, d = 44, y0 = 62, x0 = 150, c = Math.cos(th), n = Math.sin(th);
    for (j = 0; j < 3; j++) for (k = 0; k < 9; k++) s += ci(22 + k * 32, y0 + j * d, 5, j < 2 ? 'c1' : 'l1', 'c1', 1.2);
    var ray = function (y) { return ln(x0 - 104 * c, y - 104 * n, x0, y, 'c5', 2.4) + ar(x0, y, x0 + 104 * c, y - 104 * n, 'c5', 2.4); };
    s += ray(y0) + ray(y0 + d) + ln(x0, y0, x0 - d * n * c, y0 + d - d * n * n, S, 1.4, '3 3') + ln(x0, y0, x0 + d * n * c, y0 + d - d * n * n, S, 1.4, '3 3') + ln(x0 - d * n * c, y0 + d - d * n * n, x0, y0 + d, 'c2', 4.4) + ln(x0, y0 + d, x0 + d * n * c, y0 + d - d * n * n, 'c2', 4.4) + ar(290, y0, 290, y0 + d, 'ink', 1.6, { both: 1 }) + tx(298, y0 + 27, 'd', { i: 1, b: 1, z: 15 });
    s += tx(318, 40, 'the lower ray', {}) + tx(318, 56, 'goes farther', { b: 1, c: 'c2' }) + tx(318, 100, 'one wave longer:') + tx(318, 116, 'they add up') + tx(318, 144, 'atoms: 1 to 3 Å', { b: 1 }) + tx(318, 160, 'X-rays: about 1 Å', { b: 1 });
    return [436, 168, s];
  };

  F.twist = function () {
    var s = clip(6, 6, 236, 160, sheet(124, 86, 15, 6.4, -4 * D, 'c1', 1.2) + sheet(124, 86, 15, 6.4, 4 * D, 'c2', 1.2)) + bx(6, 6, 236, 160, 'none', S, 1.4);
    s += tx(258, 34, 'one sheet', { b: 1, c: 'c1' }) + tx(258, 52, 'another, turned', { b: 1, c: 'c2' }) + tx(258, 84, 'a large new pattern') + tx(258, 100, 'appears (8° here)') + tx(258, 130, 'the magic angle: 1.1°', { b: 1 }) + tx(258, 146, 'the pattern is larger still', { c: S, z: 12 });
    return [420, 172, s];
  };

  F.adamantane = function () {
    var q3 = Math.sqrt(1 / 3), q2 = Math.sqrt(1 / 2), q6 = Math.sqrt(1 / 6), U = [q3, q3, q3], X = [q2, -q2, 0], Z = [q6, q6, -2 * q6], V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], s = '', B = [], T = [], k, j;
    var dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }, P = function (v) { var x = dot(v, X), y = dot(v, U), z = dot(v, Z), a = 20 * D, b = 17 * D, x2 = x * Math.cos(a) + z * Math.sin(a), z2 = z * Math.cos(a) - x * Math.sin(a); return [106 + x2 * 37, 84 - (y * Math.cos(b) - z2 * Math.sin(b)) * 37, z2]; };
    V.forEach(function (v) { T.push([P(v), 'c2', 8.5]); });
    for (k = 0; k < 4; k++) for (j = k + 1; j < 4; j++) { var m = P([0, 1, 2].map(function (i) { return V[k][i] + V[j][i]; })); T.push([m, 'c1', 7]); B.push([P(V[k]), m], [P(V[j]), m]); }
    B.sort(function (a, b) { return a[0][2] + a[1][2] - b[0][2] - b[1][2]; }).forEach(function (q) { var f = q[0][2] + q[1][2] > 0; s += ln(q[0][0], q[0][1], q[1][0], q[1][1], f ? 'ink' : 'soft', f ? 3.2 : 2); });
    T.sort(function (a, b) { return a[0][2] - b[0][2]; }).forEach(function (q) { s += ci(q[0][0], q[0][1], q[2], q[1], 'paper', 1.2); });
    s += tx(236, 46, '4 corners', { b: 1, c: 'c2' }) + tx(236, 68, '6 bridges, one for each', { b: 1, c: 'c1' }) + tx(236, 84, 'pair of corners') + tx(236, 116, '4 + 6 = 10 carbons', { b: 1, z: 15 }) + tx(236, 138, 'the smallest piece of diamond', { c: S });
    return [430, 172, s];
  };

  F.histonetail = function () {
    var s = '', one = function (x) { var o = ''; o += pa('M' + (x - 44) + ' 62Q' + (x - 40) + ' 44 ' + x + ' 46Q' + (x + 42) + ' 48 ' + (x + 42) + ' 62', 'c1', 5); [[-15, 66], [15, 66], [-15, 92], [15, 92]].forEach(function (p, k) { o += ci(x + p[0] + 5, p[1] - 5, 15, 'l3', 'c3', 1.4) + ci(x + p[0], p[1], 16, ['l2', 'l5', 'l5', 'l2'][k], ['c2', 'c5', 'c5', 'c2'][k], 1.8); }); o += pa('M' + (x + 42) + ' 62Q' + (x + 40) + ' 78 ' + x + ' 79Q' + (x - 42) + ' 80 ' + (x - 42) + ' 92Q' + (x - 40) + ' 106 ' + x + ' 108Q' + (x + 40) + ' 108 ' + (x + 46) + ' 98', 'c1', 5); return o; };
    s += pa('M4 70Q14 58 24 62', 'c1', 5) + one(68) + pa('M114 98Q130 84 142 64', 'c1', 5) + one(186) + pa('M232 98Q244 92 252 82', 'c1', 5) + ln(172, 88, 160, 128, 'c2', 2.6) + ci(159, 133, 7, 'c2');
    s += tx(150, 154, 'a methyl group on the tail', { a: 'm', b: 1, c: 'c2' }) + tx(268, 46, 'DNA, wound almost twice', { b: 1, c: 'c1' }) + tx(268, 78, '8 histones in the middle', { b: 1 }) + tx(268, 110, 'more methyl groups:') + tx(268, 126, 'packed tight, not read');
    return [440, 162, s];
  };

  F.rareearth = function () {
    var s = '', w = 19, h = 15.5, x0 = 12, y0 = 6, p, g, X = function (g) { return x0 + g * w; }, Y = function (p) { return y0 + p * h; }, c = function (g, p, t, l, k, b) { return bx(X(g), Y(p), w, h, l, k, b) + (t ? tx(X(g) + w / 2, Y(p) + 12, t, { a: 'm', z: 10.5, b: b > 1 }) : ''); };
    for (p = 0; p < 7; p++) for (g = 0; g < 18; g++) if (p > 2 || g === 0 || g === 17 || (p > 0 && (g < 2 || g > 11))) s += c(g, p, '', p > 4 && g === 2 && p < 6 ? 'l3' : 'fill', 'soft', 0.8);
    s += c(2, 3, 'Sc', 'l3', 'c3', 1.4) + c(2, 4, 'Y', 'l3', 'c3', 1.4) + c(0, 5, 'Cs', 'l1', 'c1', 2.2) + c(15, 4, 'Te', 'l1', 'c1', 2.2);
    ['La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu'].forEach(function (t, k) { if (k !== 1) s += c(k + 2.5, 7.8, t, 'l3', 'soft', 0.8); });
    s += c(3.5, 7.8, 'Ce', 'l2', 'c2', 2.4) + pa('M' + X(2.5) + ' ' + Y(5.6) + 'V' + (Y(7.8) + 6) + 'H' + X(2.5), 'c3', 1.6) + tx(X(10), Y(7.8) + 34, 'the rare earths: this row, with Sc and Y', { a: 'm', c: 'c3', b: 1 });
    return [364, 168, s];
  };

  F.fissionyield = function () {
    var P = [[72, 0.00003], [76, 0.0003], [80, 0.13], [84, 1.0], [88, 3.6], [90, 5.8], [95, 6.5], [99, 6.1], [102, 4.3], [105, 0.96], [108, 0.06], [111, 0.02], [118, 0.012], [124, 0.027], [127, 0.16], [130, 1.8], [133, 6.7], [135, 6.5], [138, 6.8], [140, 6.2], [143, 6.0], [146, 3.0], [150, 0.65], [154, 0.074], [158, 0.0033]];
    var g = plot({ at: [40, 10, 260, 124], x: [70, 160], y: [0, 9], xt: [80, 100, 120, 140, 160], yt: [0, 2, 4, 6, 8], xl: 'mass number of the piece', yl: '% of fissions', yw: 20 }), s = bx(g.X(131), 10, g.X(137) - g.X(131), 124, 'l2') + g.s + pa(smooth(P.map(function (p) { return [g.X(p[0]), g.Y(p[1])]; })), 'c1', 3);
    s += tx(g.X(134), 24, 'xenon', { a: 'm', b: 1, c: 'c2', h: 1 }) + tx(g.X(91), g.Y(7.3), 'krypton', { a: 'm', b: 1, c: 'c1', h: 1 }) + tx(312, 48, 'two humps:') + tx(312, 64, 'one light piece and') + tx(312, 80, 'one heavy piece') + tx(312, 112, 'uranium-235, slow', { c: S, z: 12 }) + tx(312, 127, 'neutrons', { c: S, z: 12 });
    return [430, 170, s];
  };

  F.hetero = function () {
    var s = '', k, at = function (x, y, c, r2) { return ci(x, y, r2 || 9, c, 'ink', 1.2); };
    for (k = 0; k < 20; k++) s += ci(24 + k * 19.6, 122, 10, 'fill', S, 1.4) + ci(14 + k * 19.6, 138, 10, 'fill', S, 1.4);
    s += at(52, 40, 'c2') + at(68, 40, 'c5') + ar(62, 54, 72, 82, 'ink', 2) + at(104, 102, 'c2') + at(120, 102, 'c5') + at(170, 102, 'c2') + at(202, 102, 'c5', 9) + at(232, 100, 'c5') + at(246, 92, 'c2') + at(260, 100, 'c5') + ar(268, 82, 296, 56, 'ink', 2) + at(312, 44, 'c5') + at(326, 36, 'c2') + at(340, 44, 'c5');
    s += tx(60, 22, 'gas in', { a: 'm', b: 1 }) + tx(112, 84, '1. lands', M) + tx(186, 84, '2. comes apart', { a: 'm' }) + tx(262, 68, '3. reacts', { a: 'e' }) + tx(326, 22, '4. leaves', { a: 'm', b: 1 }) + tx(210, 166, 'the solid catalyst stays as it was', { a: 'm', c: S });
    return [420, 174, s];
  };

  F.acc = function () {
    var X = 112, Y = 88, L = '#c9a27a', INK = '#13202b', P = function (r2, a) { return (X + r2 * Math.cos(a * D)).toFixed(1) + ' ' + (Y - r2 * Math.sin(a * D)).toFixed(1); }, land = function (a1, a2, m) { return pa('M' + P(83, a1) + 'A83 83 0 0 0 ' + P(83, a2) + m + 'Z', INK, 1, L); };
    var s = ci(X, Y, 84, '#8fc1e6', '#2f78b7', 1.6);
    s += land(140, 170, 'Q' + P(66, 166) + ' ' + P(55, 160) + 'Q' + P(64, 152) + ' ' + P(83, 140)) + land(62, 78, 'Q' + P(74, 70) + ' ' + P(83, 62)) + land(-60, -30, 'Q' + P(76, -34) + ' ' + P(77, -44) + 'Q' + P(72, -52) + ' ' + P(83, -60)) + pa('M' + P(80, -82) + 'L' + P(68, -80) + 'L' + P(70, -86) + 'L' + P(81, -88) + 'Z', INK, 1, L);
    s += pa('M' + P(40, 150) + 'Q' + P(28, 132) + ' ' + P(31, 100) + 'Q' + P(35, 60) + ' ' + P(33, 20) + 'Q' + P(35, -20) + ' ' + P(32, -60) + 'Q' + P(26, -92) + ' ' + P(20, -120) + 'Q' + P(28, -160) + ' ' + P(29, 178) + 'Q' + P(26, 160) + ' ' + P(40, 150) + 'Z', INK, 1.4, '#ffffff');
    s += [20, 110, 200, 290].map(function (a) { return arc(X, Y, 46, a + 64, a, 'c2', 4, { head: 1, z: 11 }); }).join('') + tx(X, Y + 4, 'Antarctica', { a: 'm', b: 1, c: INK, z: 10.5 });
    s += tx(214, 28, 'the world seen from', {}) + tx(214, 44, 'below the South Pole') + tx(214, 78, 'west winds push the water', {}) + tx(214, 94, 'around and around', { b: 1, c: 'c2' }) + tx(214, 128, 'more than 100 times all', { c: S }) + tx(214, 144, 'the rivers of the world', { c: S }) + tx(0, 14, 'South', { z: 11.5 }) + tx(0, 28, 'America', { z: 11.5 }) + ar(22, 33, 36, 50, S, 1.2);
    return [420, 176, s];
  };

  F.meissner = function () {
    var s = '', X = [102, 318], Y = 84, k;
    [-48, -32, -16, 0, 16, 32, 48].forEach(function (d) { s += ln(X[0] + d, 148, X[0] + d, 26, 'c1', 2) + K.head(X[0] + d, 26, -Math.PI / 2, 'c1', 7); });
    s += ci(X[0], Y, 32, 'l2', 'c2', 2.2).replace(/<circle /, '<circle opacity="0.75" ');
    [4, 14, 26, 39].forEach(function (d) { [-1, 1].forEach(function (g) { var p = [], t; for (t = -62; t <= 58; t += 4) { var lo = 0, hi = 120, m, n; for (n = 0; n < 40; n++) { m = (lo + hi) / 2; if (m * (1 - 1156 / (m * m + t * t + 1e-9)) < d) lo = m; else hi = m; } p.push([X[1] + g * lo, Y - t]); } s += pa(smooth(p), 'c1', 2) + K.head(p[p.length - 1][0], p[p.length - 1][1], -Math.PI / 2, 'c1', 7); }); });
    s += ci(X[1], Y, 32, 'l2', 'c2', 2.2) + tx(X[0], 166, 'warm: the field goes through', { a: 'm' }) + tx(X[1], 166, 'cold: the field is pushed out', { a: 'm', b: 1 }) + tx(210, 16, 'magnetic field lines', { a: 'm', c: 'c1' }) + ar(188, Y, 224, Y, 'ink', 2.2) + tx(206, Y - 10, 'cool', { a: 'm' });
    return [420, 174, s];
  };

  F.nodules = function () {
    var s = '', G = '#3b8f4a', R = '#a9825c';
    s += bx(6, 66, 200, 104, '#efe3cf') + ln(6, 66, 206, 66, R, 3) + ln(104, 66, 104, 14, G, 4) + [[84, 34, -28], [124, 28, 28], [86, 16, -20], [122, 50, 24]].map(function (q) { return ov(q[0], q[1], 17, 8, G, null, 0, q[2]); }).join('');
    s += pa('M104 66V164M104 84Q80 96 58 128M104 92Q130 100 152 134M104 114Q84 124 78 154M104 120Q122 130 130 158', R, 3.4) + [[86, 93], [70, 110], [60, 124], [124, 100], [142, 118], [84, 132], [122, 134], [104, 144], [150, 130]].map(function (q) { return ci(q[0], q[1], 6.5, 'l2', 'c2', 2); }).join('');
    s += ln(148, 118, 226, 98, S, 1.2) + ci(262, 98, 36, 'l2', 'c2', 2.4) + [[248, 86, 20], [272, 90, -30], [256, 108, 60], [276, 110, 10], [262, 74, 0], [244, 102, 80]].map(function (q) { return ov(q[0], q[1], 7, 3.4, 'c2', null, 0, q[2]); }).join('') + tx(262, 150, 'Rhizobia in a knot', { a: 'm', b: 1 });
    s += ar(346, 60, 296, 78, 'c1', 2.4) + tx(350, 56, 'N_2 from air', { c: 'c1' }) + ar(300, 96, 342, 96, 'c3', 2.4) + tx(346, 100, 'ammonia to', { b: 1, c: 'c3' }) + tx(346, 115, 'the plant', { b: 1, c: 'c3' }) + ar(342, 134, 296, 120, 'c5', 2.4) + tx(346, 142, 'sugar back', { c: 'c5' });
    return [434, 174, s];
  };

  F.soil = function () {
    var s = '', H = [['O', 'leaves and humus', 18, '#3f3021'], ['A', 'topsoil, dark and rich', 32, '#6b4f35'], ['B', 'subsoil, clay collects here', 40, '#a8703f'], ['C', 'broken rock', 36, '#cdb38f'], ['R', 'bedrock', 34, '#9aa1a8']], y = 12;
    s += [30, 52, 74, 96, 118].map(function (x) { return pa('M' + x + ' 12q-4 -5 -3 -10M' + (x + 4) + ' 12q3 -5 5 -9', '#3b8f4a', 2); }).join('');
    H.forEach(function (q, k) { s += bx(14, y, 126, q[2], q[3], '#13202b', 1); if (k === 3) s += many(9, function (j) { return pa('M' + (22 + j * 13) + ' ' + (y + 10 + (j % 3) * 8) + 'l8 -5l6 5l-3 6h-8z', '#13202b', 1, '#9aa1a8'); }); if (k === 4) s += pa('M14 ' + (y + 14) + 'l40 4l30 -6l56 5', '#13202b', 1); s += tx(158, y + q[2] / 2 + 5, q[0], { b: 1, z: 15, c: k === 4 ? 'c2' : 'ink' }) + tx(180, y + q[2] / 2 + 5, q[1], { c: k === 4 ? 'c2' : 'ink', b: k === 4 }); y += q[2]; });
    return [420, 180, s];
  };

  F.coronavirus = function () {
    var s = '', X = 104, Y = 86, k;
    for (k = 0; k < 18; k++) { var a = k * 20 * D, c = Math.cos(a), n = Math.sin(a); s += ln(X + 48 * c, Y + 48 * n, X + 64 * c, Y + 64 * n, 'c2', 3) + ci(X + 68 * c, Y + 68 * n, 6.5, 'c2'); }
    s += ci(X, Y, 48, 'l5', 'c5', 5); var p = []; for (k = 0; k <= 60; k++) { var t = k * 0.32; p.push([X + (7 + k * 0.45) * Math.cos(t), Y + (7 + k * 0.45) * Math.sin(t)]); }
    s += pa(smooth(p), 'c1', 3) + ln(168, 60, 208, 38, S, 1.4) + tx(214, 40, 'spikes: the crown', { b: 1, c: 'c2' }) + tx(214, 56, 'they hold on to our cells', { c: S }) + ln(152, 88, 208, 90, S, 1.4) + tx(214, 94, 'a coat of fat and protein', { b: 1, c: 'c5' }) + ln(124, 106, 208, 128, S, 1.4) + tx(214, 132, 'RNA: the instructions', { b: 1, c: 'c1' });
    return [420, 172, s];
  };

  F.squeeze = function () {
    var s = '';
    [[84, 34, 34, 'equal'], [214, 17, 68, 'position sharper'], [346, 60, 19.3, 'momentum sharper']].forEach(function (q, k) { s += ln(q[0] - 62, 84, q[0] + 62, 84, S, 1.2) + ln(q[0], 12, q[0], 156, S, 1.2) + ov(q[0], 84, q[1], q[2], k ? 'l2' : 'l1', k ? 'c2' : 'c1', 2.4) + tx(q[0], 174, q[3], { a: 'm', b: !!k }); });
    s += tx(84 + 62, 100, 'x', { a: 'e', i: 1 }) + tx(90, 20, 'p', { i: 1 }) + tx(276, 100, 'x', { a: 'e', i: 1 }) + tx(220, 12, 'p', { i: 1, h: 1 }) + tx(420, 108, 'x', { a: 'e', i: 1 }) + tx(352, 20, 'p', { i: 1 });
    return [424, 182, s];
  };

  F.cladding = function () {
    var s = bx(0, 14, 300, 130, 'l1', null, 0, 4), rod = function (x) { return bx(x, 22, 46, 114, 'soft', null, 0, 4) + bx(x + 7, 22, 32, 114, 'c5', null, 0, 2) + [44, 68, 92, 116].map(function (y) { return ln(x + 7, y, x + 39, y, 'paper', 1.4); }).join(''); };
    s += rod(30) + rod(222) + pa('M62 80L118 60L142 92L166 74L238 84', 'c2', 2.4, 'none') + K.head(238, 84, 8 * D, 'c2', 10) + ci(62, 80, 5, 'c2') + tx(148, 48, 'neutron', { a: 'm', b: 1, c: 'c2' }) + tx(148, 124, 'water slows it', { a: 'm' }) + tx(53, 160, 'fuel rod', { a: 'm' }) + tx(245, 160, 'the next rod', { a: 'm' });
    s += tx(314, 42, 'cladding: a metal', { b: 1 }) + tx(314, 58, 'tube around the fuel', { b: 1 }) + tx(314, 90, 'it keeps the fuel in') + tx(314, 106, 'but lets neutrons out:') + tx(314, 128, 'low cross-section', { b: 1, c: 'c2' });
    return [440, 168, s];
  };

  F.tcells = function () {
    var s = '', cell = function (x, y, r2, l, c, t, z) { return ci(x, y, r2, l, c, 2.4) + tx(x, y + 5, t, { a: 'm', b: 1, z: z || 13 }); };
    s += cell(58, 62, 34, 'l1', 'c1', 'helper') + tx(58, 116, 'HIV attacks these', { a: 'm', c: S, z: 12 }) + ar(98, 48, 150, 34, 'c1', 2.4) + ar(98, 76, 150, 106, 'c1', 2.4) + tx(118, 66, 'alarm', { b: 1, c: 'c1' }) + cell(188, 32, 27, 'l3', 'c3', 'B cell') + cell(188, 118, 31, 'l2', 'c2', 'killer') + tx(224, 28, 'makes antibodies', {}) + ar(224, 118, 268, 118, 'c2', 2.8);
    s += ci(308, 118, 31, 'fill', S, 2, '5 4') + [[298, 106], [318, 112], [304, 130], [322, 128]].map(function (q) { return ci(q[0], q[1], 4, 'c4'); }).join('') + tx(308, 166, 'infected cell dies', { a: 'm', b: 1 }) + tx(188, 166, 'cytotoxic T cell', { a: 'm' }) + tx(348, 114, 'virus', { c: 'c4', b: 1 }) + tx(348, 129, 'inside', { c: 'c4' });
    return [420, 174, s];
  };

  F.barns = function () {
    var v = [['boron', 767, 'c2'], ['iron', 2.56, 'c1'], ['aluminum', 0.231, 'c1'], ['zirconium', 0.185, 'c1']], x = function (b) { return 90 + (Math.log10(b) + 1) * 62; }, s = '';
    [0.1, 1, 10, 100, 1000].forEach(function (b) { s += ln(x(b), 8, x(b), 128, 'grid', 1.2) + tx(x(b), 143, b === 1000 ? '1,000' : b, { a: 'm', z: 11.5 }); });
    v.forEach(function (q, k) { var y = 14 + k * 29; s += tx(82, y + 15, q[0], { a: 'e', b: !k }) + bx(90, y, x(q[1]) - 90, 20, q[2], null, 0, 2) + tx(x(q[1]) + 6, y + 15, q[1] >= 100 ? 'about 770' : q[1] >= 1 ? '2.6' : '0.2', { b: 1, h: 1 }); });
    return [420, 164, s + tx(214, 160, 'slow neutrons caught (barns), each line 10 times the last', { a: 'm', c: S, z: 11.5 })];
  };

  F.qgp = function () {
    var s = '', C = ['c1', 'c2', 'c3'], k, tr = function (x, y) { return ci(x, y, 21, 'fill', S, 1.8) + ci(x - 8, y - 6, 6, C[0]) + ci(x + 8, y - 6, 6, C[1]) + ci(x, y + 9, 6, C[2]); };
    s += tr(54, 48) + tr(104, 60) + tr(66, 96) + tr(118, 108) + tx(86, 150, 'protons and neutrons', { a: 'm', b: 1 }) + ar(156, 78, 214, 78, 'c2', 3) + tx(185, 62, 'over a', { a: 'm', c: 'c2' }) + tx(185, 98, 'trillion °C', { a: 'm', b: 1, c: 'c2' }) + ci(316, 74, 62, 'l5', 'c5', 2);
    for (k = 0; k < 24; k++) { var a = k * 2.4, r2 = 11 * Math.sqrt(k); s += ci(316 + r2 * Math.cos(a), 74 + r2 * Math.sin(a), 5.2, C[k % 3]); if (k % 3 === 1 && k > 2) { var x = 316 + (r2 + 5) * Math.cos(a + 0.42), y = 74 + (r2 + 5) * Math.sin(a + 0.42); s += pa('M' + (x - 7) + ' ' + y + 'q2 -5 4 0t4 0t4 0', 'ink', 1.6); } }
    s += tx(316, 156, 'quarks and gluons, set free', { a: 'm', b: 1 }) + tx(316, 171, 'the wavy lines are gluons', { a: 'm', c: S, z: 11.5 });
    return [420, 178, s];
  };

  F.alphacen = function () {
    var s = bx(0, 0, 420, 130, '#15212c', null, 0, 6);
    s += ov(92, 62, 42, 24, 'none', '#7f93a5', 1.4) + ci(56, 58, 13, '#ffe27a') + ci(128, 66, 10.5, '#ffb765') + ci(330, 78, 4, '#e8553a') + ln(142, 66, 322, 78, '#7f93a5', 1.2, '4 4') + tx(56, 36, 'A', { a: 'm', b: 1, c: '#ffffff' }) + tx(130, 46, 'B', { a: 'm', b: 1, c: '#ffffff' }) + tx(330, 62, 'Proxima Centauri', { a: 'm', b: 1, c: '#ffffff' }) + tx(98, 110, 'like the Sun, 80 years around', { a: 'm', c: '#ffffff', z: 11.5 }) + tx(330, 104, 'a red dwarf, the closest', { a: 'm', c: '#ffffff', z: 11.5 }) + tx(206, 54, 'about 0.2 light-years', { a: 'm', c: '#c9d6e2', z: 11.5 });
    return [420, 152, s + tx(210, 148, 'not to scale: 2 + 1 = 3 stars', { a: 'm', c: S })];
  };

  F.thz = function () {
    var s = '', x = function (e) { return 20 + (e - 8) * 38; }, B = [['radio', 8, 9.5, 'fill'], ['microwave', 9.5, 11.5, 'l1'], ['', 11.5, 12.5, 'l2'], ['infrared', 12.5, 14.6, 'l5'], ['', 14.6, 14.9, 'c3'], ['ultraviolet', 14.9, 17, 'l4'], ['X', 17, 18, 'fill']];
    B.forEach(function (q) { s += bx(x(q[1]), 50, x(q[2]) - x(q[1]), 38, q[3], S, 1.2) + tx((x(q[1]) + x(q[2])) / 2, 74, q[0], { a: 'm', z: 12 }); });
    s += ar(x(12), 28, x(12), 48, 'c2', 3) + tx(x(12), 18, '1 terahertz: 0.3 mm waves', { a: 'm', b: 1, c: 'c2' }) + tx(x(14.75), 40, 'visible', { a: 'm', b: 1, c: 'c3', z: 12 });
    [8, 10, 12, 14, 16, 18].forEach(function (e) { s += ln(x(e), 88, x(e), 94, 'ink', 1.4) + tx(x(e), 109, '10^{' + e + '}', { a: 'm', b: e === 12, c: e === 12 ? 'c2' : 'ink' }); });
    return [420, 136, s + tx(210, 130, 'frequency (hertz)', { a: 'm', c: S, z: 11.5 })];
  };

  F.cooper = function () {
    var s = '', i, j;
    for (i = 0; i < 9; i++) for (j = 0; j < 3; j++) { var x = 34 + i * 42, y = 26 + j * 46, d = 139 - x, near = Math.abs(d) < 30, dx = Math.abs(d) < 70 ? (d > 0 ? 1 : -1) * (near ? 7 : 5) : 0, dy = near ? (1 - j) * 10 : 0; s += ci(x + dx, y + dy, 11, 'l2', 'c2', 1.6) + tx(x + dx, y + dy + 5, '+', { a: 'm', b: 1, c: 'c2', z: 14 }); }
    s += ci(226, 50, 9, 'c1') + tx(226, 54.5, '−', { a: 'm', b: 1, c: 'paper' }) + ar(238, 50, 272, 50, 'c1', 2.4) + ci(56, 50, 9, 'c1') + tx(56, 54.5, '−', { a: 'm', b: 1, c: 'paper' }) + ar(68, 50, 100, 50, 'c1', 2.4);
    s += tx(226, 150, 'the first one has passed', { a: 's' }) + tx(82, 150, 'the second is pulled', { a: 'm' }) + tx(200, 168, 'the ions between them have moved closer: more positive there', { a: 'm', c: S, z: 12 });
    return [420, 176, s];
  };

  F.methyl = function () {
    var s = '', ring = function (x, me) { var P = { n1: [x, 132, 'N'], c2: [x - 36, 111], n3: [x - 36, 69, 'N'], c4: [x, 48], c5: [x + 36, 69], c6: [x + 36, 111], o: [x - 70, 131, 'O'], a: [x, 16, 'NH_2'] }, L = 'n1-c2 c2-n3 n3=c4 c4-c5 c5=c6 c6-n1 c2=o c4-a'; if (me) { P.m = [x + 78, 48, 'CH_3', 'c2']; L += ' c5-m:c2'; } return K.mol(P, L, { z: 14 }) + ln(x, 140, x, 156, 'ink', 1.8); };
    s += ring(92, 0) + ring(290, 1) + ar(166, 92, 208, 92, 'ink', 2.4) + tx(187, 80, 'the mark', { a: 'm', b: 1, c: 'c2' }) + tx(92, 172, 'cytosine', { a: 'm', b: 1 }) + tx(290, 172, 'methylcytosine', { a: 'm', b: 1 }) + tx(350, 94, 'still the', { c: S }) + tx(350, 110, 'letter C', { c: S });
    return [420, 180, s];
  };

  F.glueball = function () {
    var s = '', w = function (a, b, c, d, col) { var n = 9, L = Math.hypot(c - a, d - b), o = [], k, ux = (c - a) / L, uy = (d - b) / L; for (k = 0; k <= n * 12; k++) { var t = k / (n * 12), q = Math.sin(t * n * 2 * Math.PI) * 5; o.push([a + ux * L * t - uy * q, b + uy * L * t + ux * q]); } return pa(smooth(o), col, 2.2); };
    s += ov(82, 74, 60, 38, 'fill', S, 1.6) + w(56, 74, 108, 74, 'c5') + ci(50, 74, 12, 'c1') + tx(50, 79, 'q', { a: 'm', b: 1, c: 'paper' }) + ci(114, 74, 12, 'paper', 'c1', 2.4) + tx(114, 79, 'q', { a: 'm', b: 1 }) + ln(109, 70, 119, 70, 'ink', 1.6) + tx(82, 134, 'a meson: two quarks', { a: 'm' }) + tx(82, 150, 'held by gluons', { a: 'm' });
    s += ci(226, 74, 48, 'l5', 'c5', 2) + [[0, 1], [1, 2], [2, 0]].map(function (q) { var p = [[226, 40], [256, 92], [196, 92]]; return w(p[q[0]][0], p[q[0]][1], p[q[1]][0], p[q[1]][1], 'c5'); }).join('') + tx(226, 142, 'a glueball:', { a: 'm', b: 1, c: 'c2' }) + tx(226, 158, 'gluons only', { a: 'm', b: 1, c: 'c2' });
    s += tx(296, 44, 'photons:', { b: 1 }) + tx(296, 60, 'no electric charge,') + tx(296, 76, 'so no pull') + tx(296, 106, 'gluons:', { b: 1, c: 'c5' }) + tx(296, 122, 'they carry colour') + tx(296, 138, 'charge, so they pull');
    return [424, 166, s];
  };

  F.cosmicrays = function () {
    var s = bx(0, 0, 250, 104, 'l1') + bx(0, 104, 250, 72, '#c9a27a') + ln(0, 104, 250, 104, '#5d8a3a', 4), F0 = function (x, y, x2, y2, c, w) { return ln(x, y, x2, y2, c, w); };
    s += ar(96, 0, 104, 26, 'c2', 3) + [[104, 26, 70, 56], [104, 26, 106, 58], [104, 26, 140, 54], [70, 56, 44, 102], [70, 56, 78, 102], [106, 58, 100, 102], [106, 58, 124, 102], [140, 54, 146, 102], [140, 54, 178, 102]].map(function (q) { return F0(q[0], q[1], q[2], q[3], 'c2', 2); }).join('');
    s += [[44, 102, 34, 122], [100, 102, 98, 126], [146, 102, 150, 122], [178, 102, 188, 118], [78, 102, 82, 116]].map(function (q) { return F0(q[0], q[1], q[2], q[3], 'c2', 1.4); }).join('') + F0(124, 102, 140, 150, 'c2', 1.4) + bx(178, 140, 50, 26, 'paper', '#13202b', 1.8, 3) + tx(203, 157, 'lab', { a: 'm', b: 1 });
    s += tx(112, 14, 'a proton from space', { c: 'c2', b: 1 }) + tx(8, 38, 'air', { b: 1 }) + tx(8, 168, 'ground', { b: 1, c: '#13202b' }) + tx(264, 40, 'at the surface:', { b: 1 }) + tx(264, 56, 'about one muon a second') + tx(264, 72, 'through your hand') + tx(264, 122, 'below:', { b: 1 }) + tx(264, 138, 'the rock stops many') + tx(264, 154, 'of them');
    return [420, 176, s];
  };

  F.exciton = function () {
    var s = bx(20, 14, 190, 30, 'l1', 'c1', 1.8, 3) + bx(20, 122, 190, 30, 'l2', 'c2', 1.8, 3) + tx(200, 34, 'empty', { a: 'e', c: S }) + tx(200, 142, 'full of electrons', { a: 'e', c: S, z: 12 }), k;
    s += pa(K.wave(2, 54, 84, 6, 13), 'c5', 2.4) + K.head(60, 84, 0, 'c5', 9) + tx(10, 72, 'light', { b: 1, c: 'c5' }) + ar(80, 124, 80, 44, 'c1', 2.6) + ci(80, 32, 9, 'c1') + tx(80, 36.5, '−', { a: 'm', b: 1, c: 'paper' }) + ci(80, 137, 9, 'paper', 'c2', 2.4) + tx(80, 141.5, '+', { a: 'm', b: 1, c: 'c2' }) + pa('M96 36Q124 84 96 132', 'c4', 2.6, 'none', '5 4') + tx(118, 88, 'they attract', { c: 'c4', b: 1 });
    s += ci(312, 60, 36, 'none', 'c4', 2, '5 4') + ci(312, 60, 10, 'paper', 'c2', 2.4) + tx(312, 65, '+', { a: 'm', b: 1, c: 'c2' }) + ci(337, 34, 9, 'c1') + tx(337, 38.5, '−', { a: 'm', b: 1, c: 'paper' }) + tx(312, 120, 'an exciton: electron and', { a: 'm' }) + tx(312, 136, 'hole, moving as a pair', { a: 'm' });
    return [420, 162, s];
  };

  F.dryair = function () {
    var v = [['nitrogen', 78.08, 'c1', '78%'], ['oxygen', 20.95, 'c1', '21%'], ['argon', 0.934, 'c2', '0.93%'], ['CO_2', 0.042, 'c1', '0.04%'], ['xenon', 0.0000087, 'c1', 'less than 0.00001%']];
    var s = '', x = 74, W = 326;
    v.forEach(function (q, k) { var y = 8 + k * 29, w = q[1] * W / 100; s += tx(x - 8, y + 15, q[0], { a: 'e', b: k === 2 }) + bx(x, y, Math.max(w, 1), 20, q[2], null, 0, k < 2 ? 2 : 0) + tx(x + w + 6, y + 15, q[3], { b: 1, c: k === 2 ? 'c2' : 'ink' }); });
    return [420, 170, s + tx(238, 166, 'share of dry air, by volume', { a: 'm', c: S, z: 11.5 })];
  };

  F.telescopes = function () {
    var s = '', x = function (e) { return 26 + (e + 12) * 27; }, B = [['gamma', -13, -11.2, 'l3'], ['X-ray', -11.2, -8, 'l1'], ['UV', -8, -6.4, 'l4'], ['', -6.4, -6.15, 'c5'], ['infrared', -6.15, -3, 'l2'], ['radio', -3, 1.6, 'l5']];
    B.forEach(function (q) { var a = Math.max(x(q[1]), 6); s += bx(a, 74, x(q[2]) - a, 30, q[3], S, 1.2) + tx((a + x(q[2])) / 2, 93, q[0], { a: 'm', z: 11.5 }); });
    [['Fermi', -12.4, 'c3', 58, 'gamma rays'], ['Chandra', -9.4, 'c1', 58, 'X-rays'], ['Hubble', -6.8, 'c4', 32, 'mostly visible'], ['Spitzer', -4.7, 'c2', 58, 'infrared']].forEach(function (q) { s += ar(Math.max(x(q[1]), 16), q[3] + 4, Math.max(x(q[1]), 16), 72, q[2], 2) + tx(q[0] === 'Fermi' ? 6 : x(q[1]), q[3] - 2, q[0], { a: q[0] === 'Fermi' ? 's' : 'm', b: 1, c: q[2] }); });
    s += pa('M296 60Q312 34 336 40L316 64ZM312 60l-6 12h20l-8 -10', 'ink', 2, 'fill') + pa('M346 60Q362 34 386 40L366 64ZM362 60l-6 12h20l-8 -10', 'ink', 2, 'fill') + tx(342, 24, 'Very Large Array', { a: 'm', b: 1 }) + tx(6, 124, 'short waves', { c: S }) + tx(390, 124, 'long waves', { a: 'e', c: S }) + tx(200, 146, '27 dishes work together, because radio waves are long', { a: 'm' });
    return [420, 154, s];
  };

  F.sigmapi = function () {
    var s = ln(16, 78, 196, 78, S, 1.4, '5 4') + ln(228, 78, 408, 78, S, 1.4, '5 4');
    s += ov(106, 78, 66, 25, 'l1', 'c1', 2.6) + ci(76, 78, 5, 'ink') + ci(136, 78, 5, 'ink') + ov(318, 46, 58, 19, 'l2', 'c2', 2.6) + ov(318, 110, 58, 19, 'l4', 'c4', 2.6) + ci(288, 78, 5, 'ink') + ci(348, 78, 5, 'ink');
    s += tx(106, 20, 'sigma, σ', { a: 'm', b: 1, z: 15, c: 'c1' }) + tx(318, 20, 'pi, π', { a: 'm', b: 1, z: 15, c: 'c2' }) + tx(106, 148, 'on the line: the same', { a: 'm' }) + tx(106, 164, 'all the way around', { a: 'm' }) + tx(318, 148, 'above and below:', { a: 'm' }) + tx(318, 164, 'nothing on the line', { a: 'm' });
    return [420, 172, s];
  };

  F.cloudseed = function () {
    var s = '', w = function (x, y) { return ci(x, y, 3.4, 'c1'); }, k, X = [66, 196, 330], g = function (x, y) { return pa('M' + (x - 9) + ' ' + (y - 8) + 'h15l4 7l-5 9h-14l-4 -8z', 'c5', 2, 'l5'); };
    s += [[24, 40], [44, 22], [92, 26], [110, 56], [26, 84], [104, 94], [70, 106], [38, 62]].map(function (q) { return w(q[0], q[1]); }).join('') + g(X[0], 66);
    s += ci(X[1], 66, 24, 'l1', 'c1', 1.6) + g(X[1], 66) + many(11, function (k) { var a = k * 33 * D; return w(X[1] + 19 * Math.cos(a), 66 + 19 * Math.sin(a)); }) + ci(X[2], 66, 46, 'l1', 'c1', 2.2) + g(X[2], 66) + ar(116, 74, 158, 70, 'ink', 2) + ar(230, 66, 274, 66, 'ink', 2);
    s += tx(X[0], 136, 'a grain of salt or dust', { a: 'm', b: 1, c: 'c5' }) + tx(X[1], 152, 'vapour settles on it', { a: 'm' }) + tx(X[2], 136, 'a droplet of cloud', { a: 'm', b: 1, c: 'c1' });
    return [420, 160, s];
  };

  F.watergas = function () {
    var s = '', at = function (x, y, t, l, c, r2) { return ci(x, y, r2 || 16, l, c, 2) + tx(x, y + 5, t, { a: 'm', b: 1 }); };
    s += at(34, 70, 'C', 'fill', 'ink') + at(64, 70, 'O', 'l2', 'c2') + tx(98, 76, '+', { a: 'm', b: 1, z: 18 }) + at(142, 56, 'O', 'l5', 'c5', 17) + at(124, 78, 'H', 'l1', 'c1', 11) + at(160, 78, 'H', 'l1', 'c1', 11) + ar(188, 70, 230, 70, 'ink', 2.6) + at(256, 70, 'O', 'l5', 'c5') + at(286, 70, 'C', 'fill', 'ink') + at(316, 70, 'O', 'l2', 'c2') + tx(350, 76, '+', { a: 'm', b: 1, z: 18 }) + at(376, 70, 'H', 'l1', 'c1', 11) + at(395, 70, 'H', 'l1', 'c1', 11);
    s += qa(136, 34, 96, 8, 42, 48, 'c5', 2.4) + tx(150, 20, 'this oxygen moves over', { b: 1, c: 'c5' }) + tx(57, 116, 'carbon monoxide', { a: 'm' }) + tx(146, 116, 'steam', { a: 'm' }) + tx(286, 116, 'carbon dioxide', { a: 'm' }) + tx(386, 116, 'hydrogen', { a: 'm', b: 1, c: 'c1' });
    return [420, 126, s];
  };

  /* ---------------------------------------------------------------- the third 50 questions */

  /* words centred on x: plain, and bold */
  function mt(x, y, s, c, z) { return tx(x, y, s, { a: 'm', c: c, z: z }); }
  function mb(x, y, s, c, z) { return tx(x, y, s, { a: 'm', b: 1, c: c, z: z }); }
  /* scattered but always the same: a number from 0 to 1 for item k */
  function rnd(k, salt) { return Math.abs(Math.sin(k * 12.9898 + salt * 78.233) * 43758.5453) % 1; }
  var wave = K.wave, INK = '#13202b'; /* INK: words on a fixed light fill */
  /* a labelled ball */
  function ball(x, y, r, t, c, z) { return ci(x, y, r, 'l' + c[1], c, 2) + (t ? mb(x, y + (z || 13) * 0.36, t, c, z || 13) : ''); }
  /* a rounded box with words in the middle */
  function box(x, y, w, h, t, c, z) { return bx(x, y, w, h, c ? 'l' + c[1] : 'fill', c || S, c ? 2.2 : 1.6, 6) + (t ? mb(x + w / 2, y + h / 2 + (z || 13) * 0.36, t, c, z) : ''); }
  /* a little spin arrow, up or down */
  function spin(x, y, up, c) { return ar(x, y + (up ? 11 : -11), x, y + (up ? -11 : 11), c, 3, { z: 9 }); }

  F.entangle = function () {
    var s = '', r = [1, 0, 0, 1, 0, 1, 1, 0], k; s += ball(70, 32, 17, 'A', 'c1', 15) + ball(210, 32, 17, 'B', 'c2', 15) + pa(wave(90, 190, 32, 5, 14), 'c4', 2) + mt(140, 16, 'one pair', 'c4');
    s += tx(8, 88, 'A', { b: 1, c: 'c1', z: 15 }) + tx(8, 130, 'B', { b: 1, c: 'c2', z: 15 }); r.forEach(function (u, k) { var x = 40 + k * 28; s += bx(x - 12, 66, 24, 78, 'fill', null, 0, 4) + spin(x, 84, u, 'c1') + spin(x, 126, u, 'c2'); }); s += mt(138, 164, 'measured again and again');
    s += tx(286, 44, 'each row alone:') + tx(286, 60, 'random') + tx(286, 94, 'the two rows:') + tx(286, 112, 'always the same', { b: 1, c: 'c4', z: 14.5 });
    return [410, 172, s];
  };

  F.entropysum = function () {
    var Y = 100, s = ln(20, Y, 270, Y, S, 1.8), u = 2.2, T = 263.15, h = 6010 - 37.6 * 10, a = -(6010 / 273.15 - 37.6 * Math.log(273.15 / T)), b = h / T; s += bx(40, Y, 54, -a * u, 'c1', null, 0, 2) + bx(118, Y - b * u, 54, b * u, 'c2', null, 0, 2) + bx(196, Y - (a + b) * u * 1, 54, (a + b) * u, 'c3', null, 0, 1);
    s += mb(67, Y - 8, 'water', 'c1') + mt(67, Y + 64, 'loses ' + (-a).toFixed(1)) + mb(145, Y + 18, 'around it', 'c2') + mt(145, Y - 54, 'gains ' + b.toFixed(1)) + mb(223, Y + 18, 'together', 'c3') + mt(223, Y - 10, '+' + (a + b).toFixed(1));
    s += tx(286, 40, 'Freezing puts the water') + tx(286, 56, 'in order.', { c: 'c1' }) + tx(286, 88, 'It also gives off heat.') + tx(286, 104, 'In cold surroundings', {}) + tx(286, 120, 'that counts for more.', { b: 1, c: 'c2' }) + tx(20, 16, 'entropy, J/(mol K), at −10 °C');
    return [430, 176, s];
  };

  F.ppchain = function () {
    var P = function (x, y) { return ci(x, y, 7.5, 'l2', 'c2', 1.8) + mb(x, y + 4.4, '+', 'c2', 12); }, N = function (x, y) { return ci(x, y, 7.5, 'l1', 'c1', 1.8); }, s = '', row = function (y, d) { return P(20, y - 9) + P(20, y + 9) + ar(36, y, 74, y, 'ink', 2.2) + P(94, y - 5) + N(94, y + 8) + P(94, y - 24 * d + (d > 0 ? -2 : 6)) + ar(110, y, 162, y, 'ink', 2.2) + P(184, y - 7) + P(176, y + 6) + N(191, y + 6); };
    s += row(46, 1) + row(126, -1) + ar(206, 52, 256, 80, 'ink', 2.2) + ar(206, 120, 256, 98, 'ink', 2.2) + P(284, 82) + N(299, 82) + N(284, 97) + P(299, 97) + mb(292, 126, 'helium-4', 'c2') + ar(312, 80, 350, 56, S, 1.8) + P(364, 48) + ar(312, 100, 350, 122, S, 1.8) + P(364, 130);
    s += mt(28, 88, 'protons') + mt(104, 88, 'deuterium') + mt(196, 88, 'helium-3') + tx(338, 82, 'two protons') + tx(338, 98, 'come back') + tx(8, 176, 'First step: very slow. A positron and a neutrino fly away.');
    return [424, 182, s];
  };

  F.skyblue = function () {
    var g = plot({ at: [48, 12, 220, 130], x: [380, 720], y: [0, 10.4], xt: [400, 500, 600, 700], yt: [1, 5, 10], xl: 'wavelength in nm', yl: 'scattering, red = 1', yw: 24 }), s = g.s, f = function (x) { return Math.pow(700 / x, 4); }, c = [[400, '#7a4fd0'], [450, '#2f6fe0'], [500, '#1f9e8a'], [550, '#3fae3a'], [600, '#e8a020'], [650, '#e06020'], [700, '#d02a2a']];
    s += g.f(f, 392, 720, S, 2.4); c.forEach(function (q) { s += ci(g.X(q[0]), g.Y(f(q[0])), 6.5, q[1], 'paper', 1.4); }); s += tx(g.X(460) + 8, g.Y(6.4), 'blue: ' + f(450).toFixed(0) + ' times', { b: 1, c: 'c1' }) + tx(g.X(700) + 4, g.Y(2.5), 'red: 1', { a: 'e', b: 1, c: 'c2' });
    s += tx(286, 40, 'Half the wavelength:') + tx(286, 58, '2 × 2 × 2 × 2 = 16 times', { b: 1 }) + tx(286, 92, 'So the sky is blue,') + tx(286, 108, 'and the setting Sun,') + tx(286, 124, 'whose blue is gone,') + tx(286, 140, 'is red.');
    return [436, 178, s];
  };

  F.nandgate = function () {
    var s = pa('M112 26H146A26 26 0 0 1 146 78H112Z', 'c1', 2.6, 'l1') + ci(178, 52, 5.5, 'paper', 'c2', 2.6) + ln(80, 40, 112, 40, 'ink', 2.2) + ln(80, 64, 112, 64, 'ink', 2.2) + ln(184, 52, 214, 52, 'ink', 2.2) + mb(72, 45, 'A') + mb(72, 69, 'B') + mb(136, 57, 'AND', 'c1') + tx(166, 28, 'NOT', { b: 1, c: 'c2' }) + ln(178, 34, 178, 45, 'c2', 1.4) + tx(218, 57, 'out', {});
    var X = [276, 306, 346, 396], T = [[0, 0], [0, 1], [1, 0], [1, 1]]; ['A', 'B', 'AND', 'NAND'].forEach(function (t, k) { s += mb(X[k], 24, t, k === 3 ? 'c2' : k === 2 ? 'c1' : null); }); s += bx(370, 32, 52, 108, 'l2') + ln(262, 32, 424, 32, S, 1.8);
    T.forEach(function (q, k) { var y = 52 + k * 27, a = q[0] & q[1]; [q[0], q[1], a, 1 - a].forEach(function (v, j) { s += mb(X[j], y, v, j === 3 ? 'c2' : j === 2 ? 'c1' : null, 15); }); });
    s += tx(60, 116, 'a 0 comes out only when') + tx(60, 132, 'both of them are 1');
    return [430, 150, s];
  };

  F.ricinbind = function () {
    var s = bx(4, 112, 236, 14, 'l5', 'c5', 1.8) + tx(12, 146, 'inside the cell'), k, hex = function (x, y, c) { return pa('M' + (x - 7) + ' ' + y + 'l3.5 -6h7l3.5 6l-3.5 6h-7z', c, 1.6, 'paper'); }; for (k = 0; k < 6; k++) { var x = 24 + k * 40; s += ln(x, 112, x, 98, 'c3', 2) + hex(x, 92, 'c3') + hex(x + 8, 81, 'c3'); }
    s += pa('M112 76C96 60 100 34 126 34C152 34 154 60 142 72L134 66L126 74Z', 'c1', 2.2, 'l1') + mb(126, 56, 'B', 'c1', 15) + ci(178, 44, 21, 'l2', 'c2', 2.2) + mb(178, 50, 'A', 'c2', 15) + ln(150, 48, 157, 47, 'ink', 2.6) + ar(200, 56, 220, 156, 'c2', 2.2) + tx(156, 160, 'ribosome', { c: 'c2' });
    s += tx(256, 44, 'B holds on to sugars', { b: 1, c: 'c1' }) + tx(256, 60, 'on the cell: a lectin') + tx(256, 94, 'A gets inside and', { b: 1, c: 'c2' }) + tx(256, 110, 'stops the ribosomes', { b: 1, c: 'c2' }) + tx(28, 26, 'ricin', { b: 1, z: 15 }) + ln(66, 24, 98, 38, 'ink', 1.4) + tx(256, 146, 'green: chains of sugar', { c: 'c3' });
    return [410, 168, s];
  };

  F.primaryen = function () {
    var s = mb(152, 16, 'primary: straight from nature') + mb(352, 16, 'secondary: made from it'), y = [28, 98]; s += '<g transform="rotate(-90 14 62)">' + mb(14, 66, 'renewable', 'c3') + '</g><g transform="rotate(-90 14 132)">' + mb(14, 136, 'runs out', 'c5') + '</g>';
    s += bx(30, 28, 244, 64, 'l3', 'c3', 2) + bx(30, 98, 244, 64, 'l5', 'c5', 2) + bx(282, 28, 142, 64, 'fill', S, 1.6) + bx(282, 98, 142, 64, 'fill', S, 1.6);
    s += mb(152, 54, 'geothermal heat', 'c3', 15) + mt(152, 76, 'sunlight, wind, falling water') + mt(152, 126, 'coal, oil, natural gas') + mt(152, 146, 'uranium') + mt(353, 56, 'power from wind') + mt(353, 76, 'ethanol from corn') + mt(353, 126, 'gasoline') + mt(353, 146, 'power from coal');
    return [430, 168, s];
  };

  F.mu2e = function () {
    var s = mb(100, 18, 'seen every day') + mb(310, 18, 'the one they look for', 'c2'), a = function (x) { return ball(x, 88, 17, 'μ^−', 'c4', 16); };
    s += a(36) + ar(58, 80, 118, 48, 'c1', 2.6) + ball(134, 42, 13, 'e^−', 'c1', 13) + ar(60, 88, 118, 88, S, 2) + tx(124, 93, 'neutrino', { c: S }) + ar(58, 96, 118, 128, S, 2) + tx(124, 134, 'antineutrino', { c: S });
    s += a(246) + ar(268, 88, 346, 88, 'c1', 3.4) + ball(364, 88, 14, 'e^−', 'c1', 13) + mt(306, 62, 'all of the energy') + mb(310, 134, 'never seen so far', 'c2') + ln(208, 28, 208, 140, 'grid', 1.6) + mt(210, 164, 'If it is found, there is something beyond the known particles.');
    return [420, 172, s];
  };

  F.sacrifice = function () {
    var L = [['copper', 'Cu', 0.34], ['iron', 'Fe', -0.44], ['zinc', 'Zn', -0.76], ['aluminum', 'Al', -1.66], ['magnesium', 'Mg', -2.37], ['cesium', 'Cs', -3.03]], X = function (v) { return 118 + (v + 3.2) * 66; }, s = ln(X(0), 8, X(0), 148, S, 1.8);
    L.forEach(function (q, k) { var y = 12 + k * 23, hot = k === 5, m = k === 4, a = Math.min(X(q[2]), X(0)), w = Math.abs(X(q[2]) - X(0)); s += bx(a, y, w, 16, hot ? 'c2' : m ? 'c1' : 'grid', null, 0, 2) + tx(8, y + 13, q[0], { b: hot || m, c: hot ? 'c2' : m ? 'c1' : null }) + tx(q[2] > 0 ? X(q[2]) + 6 : X(0) + 8, y + 13, (q[2] > 0 ? '+' : '−') + Math.abs(q[2]).toFixed(2) + ' V', { b: hot, c: hot ? 'c2' : null }); });
    s += mt(X(0), 166, '0') + ar(290, 162, 130, 162, 'c2', 2.2) + tx(8, 166, 'gives electrons', { c: 'c2', z: 12 });
    return [410, 174, s];
  };

  F.susy = function () {
    var s = mb(110, 18, 'known particle') + mb(310, 18, 'its partner', 'c4'), L = [['electron', 'spin 1/2, fermion', 'selectron', 'spin 0, boson'], ['quark', 'spin 1/2, fermion', 'squark', 'spin 0, boson'], ['photon', 'spin 1, boson', 'photino', 'spin 1/2, fermion']];
    L.forEach(function (q, k) { var y = 30 + k * 42, f = k < 2; s += bx(14, y, 176, 34, f ? 'l1' : 'l2', f ? 'c1' : 'c2', 1.8, 6) + tx(24, y + 22, q[0], { b: 1, c: f ? 'c1' : 'c2' }) + tx(182, y + 22, q[1], { a: 'e', z: 12 }) + pa('M194 ' + (y + 17) + 'H222', 'c4', 2.2, 'none', '5 4') + pa('M226 ' + y + 'h186v34h-186z', f ? 'c2' : 'c1', 1.8, 'none', '6 4') + tx(236, y + 22, q[2], { b: 1, c: f ? 'c2' : 'c1' }) + tx(404, y + 22, q[3], { a: 'e', z: 12 }); });
    s += mt(210, 172, 'dashed: none has been found so far', S);
    return [420, 178, s];
  };

  F.brakesgas = function () {
    var s = '', one = function (x, a, b, t, u, c) { var o = '', q = [a, b]; q.forEach(function (ok, k) { var y = 40 + k * 26; o += bx(x + 14, y, 100, 14, ok ? 'l3' : 'l2', ok ? 'c3' : 'c2', 1.8, 7) + bx(x + 52, y - 2, 26, 18, ok ? 'c3' : 'paper', ok ? 'c3' : 'c2', 1.8, 3) + (ok ? '' : ln(x + 54, y + 14, x + 76, y, 'c2', 2.4) + ln(x + 54, y, x + 76, y + 14, 'c2', 2.4)); }); return o + mb(x + 64, 24, t) + mb(x + 64, 170, u, c); };
    s += one(4, 1, 1, 'two copies', 'divides when asked', 'c3') + one(144, 0, 1, 'one is lost', 'still one brake', 'c3') + one(284, 0, 0, 'both are lost', 'divides on and on', 'c2');
    s += ci(56, 126, 14, 'l3', 'c3', 2) + ci(80, 126, 14, 'l3', 'c3', 2) + ci(196, 126, 14, 'l3', 'c3', 2) + ci(220, 126, 14, 'l3', 'c3', 2) + many(13, function (k) { var a = k * 2.4, r = 9.5 * Math.sqrt(k); return ci(348 + r * Math.cos(a) * 1.25, 126 + r * Math.sin(a) * 0.72, 9, 'l2', 'c2', 1.6); });
    return [418, 178, s];
  };

  F.qdots = function () {
    var s = '', L = [[2, 'blue', '#3b6fe0'], [3, 'green', '#2fae5a'], [4.5, 'yellow', '#e5b91f'], [6, 'red', '#d63a2a']]; L.forEach(function (q, k) { var x = 48 + k * 78, r = q[0] * 5, i, j; s += ci(x, 66, r + 13, q[2]).replace('/>', ' opacity="0.28"/>') + ci(x, 66, r, q[2], INK, 1.4) + mb(x, 132, q[0] + ' nm') + mt(x, 150, q[1]); });
    s += ar(20, 168, 320, 168, S, 1.8) + tx(326, 172, 'larger', { c: S }) + tx(338, 40, 'cadmium', {}) + tx(338, 56, 'selenide', {}) + tx(338, 90, 'only the size') + tx(338, 106, 'is different');
    return [424, 178, s];
  };

  F.adacage = function () {
    /* the ten carbons of adamantane, with the threefold axis upright, turned a little and tilted, back bonds first */
    var P = [], t = 0.3, u = 0.22, s = '', B = [], i, j, q = function (o) { var p = [(o[0] - o[1]) / Math.SQRT2, (o[0] + o[1] + o[2]) / Math.sqrt(3), (o[0] + o[1] - 2 * o[2]) / Math.sqrt(6)], x = p[0] * Math.cos(t) + p[2] * Math.sin(t), z = -p[0] * Math.sin(t) + p[2] * Math.cos(t), y = p[1] * Math.cos(u) - z * Math.sin(u); z = p[1] * Math.sin(u) + z * Math.cos(u); return [104 + x * 40, 92 - y * 40, z]; };
    var V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1], [2, 0, 0], [-2, 0, 0], [0, 2, 0], [0, -2, 0], [0, 0, 2], [0, 0, -2]].map(function (p) { return p.map(function (v) { return v * 0.89; }); });
    for (i = 0; i < 4; i++) for (j = 4; j < 10; j++) if (Math.hypot(V[i][0] - V[j][0], V[i][1] - V[j][1], V[i][2] - V[j][2]) < 1.6) B.push([i, j]);
    P = V.map(q); B.sort(function (a, b) { return P[a[0]][2] + P[a[1]][2] - P[b[0]][2] - P[b[1]][2]; }).forEach(function (b) { var f = P[b[0]][2] + P[b[1]][2] > 0; s += ln(P[b[0]][0], P[b[0]][1], P[b[1]][0], P[b[1]][1], f ? 'ink' : S, f ? 4 : 2.6); });
    P.map(function (p, k) { return [p, k]; }).sort(function (a, b) { return a[0][2] - b[0][2]; }).forEach(function (p) { s += ci(p[0][0], p[0][1], 8.4 + p[0][2] * 1.2, p[1] < 4 ? 'c2' : 'c1', 'paper', 1.6); });
    s += tx(212, 40, 'ten carbon atoms:', { b: 1 }) + tx(212, 60, '4 with three neighbours', { c: 'c2' }) + tx(212, 76, 'in the cage') + tx(212, 98, '6 with two', { c: 'c1' }) + tx(212, 132, 'In diamond the open places') + tx(212, 148, 'are filled with more carbon,') + tx(212, 164, 'and the cage goes on.');
    return [410, 178, s];
  };

  F.nvcenter = function () {
    var s = '', r, c, n = [2, 2], v = [2, 3]; for (r = 0; r < 5; r++) for (c = 0; c < 7; c++) { var x = 26 + c * 34, y = 24 + r * 32; if (c < 6 && !(r === v[0] && (c === v[1] || c + 1 === v[1]))) s += ln(x, y, x + 34, y, S, 2); if (r < 4 && !(c === v[1] && (r === v[0] || r + 1 === v[0]))) s += ln(x, y, x, y + 32, S, 2); }
    for (r = 0; r < 5; r++) for (c = 0; c < 7; c++) { var X = 26 + c * 34, Y = 24 + r * 32; if (r === v[0] && c === v[1]) s += ci(X, Y, 11, 'paper', 'c2', 2, '4 3'); else if (r === n[0] && c === n[1]) s += ci(X, Y, 11, 'c1') + mb(X, Y + 5, 'N', 'paper', 13); else s += ci(X, Y, 8, S); }
    s += spin(26 + 3 * 34, 88, 1, 'c2') + tx(250, 40, 'nitrogen', { b: 1, c: 'c1' }) + tx(250, 56, 'in the place of a carbon') + tx(250, 88, 'an empty place', { b: 1, c: 'c2' }) + tx(250, 104, 'beside it, with electrons') + tx(250, 120, 'that act like a magnet') + tx(250, 152, '(drawn flat)', { c: S });
    return [418, 176, s];
  };

  F.goldfoil = function () {
    var s = '', r, c, k; for (r = 0; r < 4; r++) for (c = 0; c < 3; c++) s += ci(150 + c * 44, 26 + r * 43, 21, 'fill', S, 1, '3 3') + ci(150 + c * 44, 26 + r * 43, 3.4, 'c5');
    [9, 47, 58, 90, 101, 132, 176].forEach(function (y) { s += ar(10, y, 296, y, 'c2', 1.8); }); s += pa('M10 71C70 71 160 71 184 70C210 70 250 88 296 116', 'c2', 1.8) + K.head(297, 117, 0.55, 'c2', 9) + pa('M10 155L143 155.4', 'c2', 1.8) + ln(143, 155.4, 60, 166, 'c2', 1.8) + K.head(56, 166.5, Math.PI - 0.12, 'c2', 9);
    s += tx(8, 34, 'alpha', { c: 'c2', b: 1 }) + tx(308, 36, 'most: straight', { b: 1 }) + tx(308, 52, 'through') + tx(308, 104, 'a few: bent') + tx(308, 144, '1 in 8,000:') + tx(308, 160, 'thrown back', { b: 1, c: 'c2' });
    return [414, 184, s];
  };

  F.decayside = function () {
    var g = function (m) { return 150 - (Math.log(m) / Math.LN10 + 0.6) * 31; }, s = ar(34, 158, 34, 14, S, 1.8) + tx(42, 20, 'mass', { c: S }), L = [['neutron', 939.6, 96, 'c1'], ['proton', 938.3, 236, 'c2'], ['muon', 105.7, 96, 'c1'], ['electron', 0.511, 236, 'c3']];
    s += ln(66, 46, 126, 46, 'c1', 4) + mb(96, 38, 'neutron', 'c1') + ln(206, 54, 266, 54, 'c2', 4) + mb(236, 46, 'proton', 'c2') + ln(66, 88, 126, 88, 'c1', 4) + mb(96, 80, 'muon', 'c1') + ln(206, 146, 266, 146, 'c3', 4) + mb(236, 166, 'electron', 'c3');
    s += ar(130, 47, 202, 53, 'ink', 2.2) + ar(130, 92, 202, 140, 'ink', 2.2) + mt(166, 42, '15 min', null, 11.5) + tx(120, 128, '2 µs', { z: 11.5 }) + tx(286, 44, 'The free neutron and') + tx(286, 60, 'the muon fall to', {}) + tx(286, 76, 'something lighter.') + tx(286, 112, 'No charged particle is') + tx(286, 128, 'lighter than the electron:') + tx(286, 146, 'it stays forever', { b: 1, c: 'c3' });
    return [436, 174, s];
  };

  F.flavors = function () {
    var s = '', L = [['e^−', 'ν_e', 'electron', 'c1'], ['μ^−', 'ν_μ', 'muon', 'c2'], ['τ^−', 'ν_τ', 'tau', 'c4']]; L.forEach(function (q, k) { var x = 120 + k * 84; s += ball(x, 42, 21, q[0], q[3], 16) + ball(x, 118, 21, q[1], q[3], 16) + ln(x, 65, x, 95, q[3], 1.8, '4 3') + mb(x, 164, q[2], q[3]); if (k) s += ar(x - 60, 118, x - 24, 118, S, 1.8, { both: 1 }); });
    s += tx(8, 40, 'charged', { b: 1 }) + tx(8, 56, 'partner') + tx(8, 116, 'neutrino', { b: 1 }) + tx(8, 132, 'no charge') + tx(326, 66, 'made together') + tx(326, 112, 'on the way they') + tx(326, 128, 'change into') + tx(326, 144, 'one another');
    return [430, 174, s];
  };

  F.ferroflip = function () {
    var s = '', cell = function (x, up) { var o = bx(x, 38, 84, 84, 'fill', S, 1.8), y = up ? 68 : 92; [[0, 0], [84, 0], [0, 84], [84, 84]].forEach(function (p) { o += ci(x + p[0], 38 + p[1], 10, 'l1', 'c1', 1.8); }); [[42, 0], [42, 84], [0, 42], [84, 42]].forEach(function (p) { o += ci(x + p[0], 38 + p[1], 6.5, 'l2', 'c2', 1.6); }); return o + ln(x + 14, 80, x + 70, 80, S, 1.2, '4 3') + ci(x + 42, y, 8.5, 'c4') + mb(x + 42, 152, up ? 'up: 1' : 'down: 0', 'c4', 15); };
    s += cell(20, 1) + cell(172, 0) + ar(116, 72, 158, 72, 'ink', 2.4) + ar(158, 90, 116, 90, 'ink', 2.4) + mt(138, 60, 'field') + tx(284, 44, 'The small ion sits') + tx(284, 60, 'off the centre.', { c: 'c4', b: 1 }) + tx(284, 94, 'A field pushes it to') + tx(284, 110, 'the other side.') + tx(284, 144, 'Without power it stays.', { b: 1 });
    return [434, 162, s];
  };

  F.nuosc = function () {
    var g = plot({ at: [44, 12, 250, 128], x: [0, 1300], y: [0, 1.05], xt: [0, 400, 800, 1300], yt: [[0, '0'], [0.5, '50%'], [1, '100%']], xl: 'km from the source, for a beam of 2 GeV', yw: 38 }), P = function (L) { return 1 - Math.pow(Math.sin(1.267 * 0.0025 * L / 2.0), 2) * 0.98; }, s = g.s;
    s += g.f(P, 0, 1300, 'c2', 3) + g.f(function (L) { return 0.95 * (1 - P(L)); }, 0, 1300, 'c4', 3) + tx(g.X(300), g.Y(0.9), 'muon', { b: 1, c: 'c2' }) + tx(g.X(1010), g.Y(0.62), 'tau', { b: 1, c: 'c4', a: 'e' });
    s += tx(304, 40, 'It leaves as a', {}) + tx(304, 56, 'muon neutrino', { b: 1, c: 'c2' }) + tx(304, 90, 'and turns into other') + tx(304, 106, 'flavors on the way.') + tx(304, 140, 'So it must have mass.', { b: 1 });
    return [446, 176, s];
  };

  F.moderator = function () {
    var s = mb(104, 16, 'water slows them') + mb(320, 16, 'fast reactor: no moderator', 'c2'), k, y0 = 92, p = [[14, 92], [40, 50], [62, 104], [84, 58], [102, 118], [122, 84], [138, 106], [152, 90]]; s += bx(6, 28, 196, 126, 'l1', null, 0, 6) + bx(220, 28, 200, 126, 'fill', null, 0, 6);
    s += pa(poly(p), 'ink', 1.8) + K.head(156, 88, -0.4, 'ink', 8); p.slice(1, 7).forEach(function (q) { s += ci(q[0], q[1], 8, 'paper', 'c1', 1.8) + mb(q[0], q[1] + 4, 'H', 'c1', 10.5); }); s += ci(176, 88, 14, 'l5', 'c5', 2.2) + mb(176, 92, '235', 'c5', 11) + mt(60, 146, 'fast') + mt(166, 146, 'slow') + ci(14, 92, 4.5, 'ink');
    s += ci(234, 88, 4.5, 'ink') + ar(240, 88, 366, 88, 'c2', 3.4) + ci(386, 88, 14, 'l5', 'c5', 2.2) + mb(386, 92, '238', 'c5', 11) + mt(300, 76, 'stays fast', 'c2') + mt(300, 112, 'more enriched fuel') + mt(320, 146, 'can make new fuel') + mt(104, 172, 'splits uranium-235 well') + mt(320, 172, 'needs more neutrons', 'c2');
    return [424, 178, s];
  };

  F.sunzones = function () {
    var X = 112, Y = 90, s = ci(X, Y, 84, '#f3a43a', '#a85a10', 1.8) + ci(X, Y, 60, '#f7c95a', '#a85a10', 1.2) + ci(X, Y, 21, '#fff0b8', '#a85a10', 1.2), k; for (k = 0; k < 10; k++) { var a = k * 36 * D, x = X + 72 * Math.cos(a), y = Y + 72 * Math.sin(a); s += arc(x, y, 7, 200, 500, '#8a2a08', 2, { head: 1 }); }
    var p = [[X + 14, Y - 14]], q; for (k = 1; k < 60; k++) { var h = rnd(k, 11) * 2 * Math.PI, l = p[k - 1]; q = [l[0] + 6.5 * Math.cos(h) + 0.55, l[1] + 6.5 * Math.sin(h) - 0.45]; var far = Math.hypot(q[0] - X, q[1] - Y); if (far < 24 || far > 58) q = [l[0] - 6.5 * Math.cos(h) * 0.6, l[1] - 6.5 * Math.sin(h) * 0.6]; far = Math.hypot(q[0] - X, q[1] - Y); if (far < 23 || far > 59) q = l; p.push(q); } s += pa(poly(p), '#6a4a10', 1.4) + mb(X, Y + 5, 'core', INK, 12);
    s += ln(X + 40, Y - 20, 212, 78, 'ink', 1.4) + ln(X + 66, Y - 46, 212, 32, 'ink', 1.4) + tx(218, 36, 'convection zone', { b: 1, c: 'c2' }) + tx(218, 52, 'hot gas rises, cool gas sinks') + tx(218, 82, 'radiative zone', { b: 1, c: 'c5' }) + tx(218, 98, 'light goes from atom to atom,') + tx(218, 114, 'for 100,000 years or more') + tx(218, 144, 'between them: the tachocline');
    return [420, 180, s];
  };

  F.tatabox = function () {
    var s = '', q = 'GCGTATAAAAGGC', X0 = 20, k; s += ln(10, 124, 410, 124, 'c1', 3) + ln(10, 136, 410, 136, 'c1', 3); for (k = 0; k < 40; k++) s += ln(16 + k * 10, 124, 16 + k * 10, 136, S, 1);
    s += bx(70, 118, 76, 24, 'l2', 'c2', 2.2, 4) + mb(108, 135, 'TATAAA', 'c2') + bx(286, 118, 124, 24, 'l3', 'c3', 2, 4) + mb(348, 135, 'gene', 'c3') + pa('M286 118V92H308', 'c3', 2.4) + K.head(312, 92, 0, 'c3', 9) + ar(146, 156, 286, 156, S, 1.8, { both: 1 }) + mt(216, 172, 'about 25 bases');
    s += pa('M78 114C72 84 98 74 110 84C124 72 146 86 138 114Z', 'c5', 2, 'l5') + mb(108, 104, 'TBP', 'c5') + ov(192, 90, 52, 23, 'l4', 'c4', 2) + mb(192, 95, 'RNA polymerase', 'c4', 11.5) + ov(156, 52, 27, 14, 'l1', 'c1', 1.8) + ov(214, 50, 26, 13, 'l1', 'c1', 1.8);
    s += tx(10, 24, '1. one protein grips the box') + tx(10, 40, '2. others join') + tx(258, 30, '3. the polymerase comes') + tx(258, 46, 'and starts to read');
    return [420, 178, s];
  };

  F.pbbi = function () {
    var s = '', L = [['Sn', 50, 'tin'], ['Sb', 51, 'antimony'], ['Te', 52, 'tellurium'], ['Pb', 82, 'lead'], ['Bi', 83, 'bismuth'], ['Po', 84, 'polonium']]; L.forEach(function (q, k) { var x = 12 + (k % 3) * 70, y = 14 + Math.floor(k / 3) * 72, c = q[0] === 'Pb' ? 'c1' : q[0] === 'Bi' ? 'c2' : null; s += bx(x, y, 66, 68, c ? 'l' + c[1] : 'fill', c || S, c ? 2.4 : 1.4, 4) + tx(x + 6, y + 15, q[1], { z: 11 }) + mb(x + 33, y + 41, q[0], c, 20) + mt(x + 33, y + 59, q[2], null, 11); });
    s += tx(240, 40, 'Pb^{2+}: 82 − 2 = 80 electrons', { b: 1, c: 'c1' }) + tx(240, 62, 'Bi^{3+}: 83 − 3 = 80 electrons', { b: 1, c: 'c2' }) + tx(240, 98, 'the same electrons,') + tx(240, 114, 'a similar way to bond,') + tx(240, 130, 'and far less poison');
    return [430, 164, s];
  };

  F.purex = function () {
    var s = pa('M60 26V156A10 10 0 0 0 70 166H170A10 10 0 0 0 180 156V26', S, 2.4) + bx(61.5, 40, 117, 52, 'l5') + bx(61.5, 92, 117, 73, 'l1', null, 0, 0) + ln(60, 92, 180, 92, S, 1.8), k;
    for (k = 0; k < 9; k++) s += ci(74 + (k + rnd(k, 1) * 0.6) * 11.4, 52 + rnd(k, 2) * 30, 5.2, k % 3 ? 'c3' : 'c4'); for (k = 0; k < 11; k++) s += ci(72 + (k + rnd(k, 3) * 0.6) * 9.4, 104 + rnd(k, 4) * 50, 4.4, 'c2'); s += ar(98, 122, 98, 78, 'c3', 2.6) + ar(140, 122, 140, 78, 'c4', 2.6);
    s += tx(196, 56, 'oily solvent (TBP)', { b: 1, c: 'c5' }) + tx(196, 74, 'uranium', { c: 'c3', b: 1 }) + tx(252, 74, 'and') + tx(280, 74, 'plutonium', { c: 'c4', b: 1 }) + tx(196, 118, 'nitric acid', { b: 1, c: 'c1' }) + tx(196, 136, 'the waste from the splitting', { c: 'c2', b: 1 }) + tx(196, 160, 'stays here') + mt(120, 18, 'used fuel, dissolved');
    return [406, 174, s];
  };

  F.impedance = function () {
    var a = [40, 138], b = [180, 138], c = [180, 44], s = ln(a[0], a[1], b[0], b[1], 'c1', 4) + ln(b[0], b[1], c[0], c[1], 'c2', 4) + ln(a[0], a[1], c[0], c[1], 'c3', 4) + pa('M168 138v-12h12', 'ink', 1.6) + mb(110, 160, 'R, resistance', 'c1') + tx(190, 88, 'X, coils and', { b: 1, c: 'c2' }) + tx(190, 104, 'capacitors', { b: 1, c: 'c2' }) + tx(96, 78, 'Z', { a: 'm', b: 1, c: 'c3', z: 18 });
    s += tx(300, 46, 'steady current:', {}) + tx(300, 64, 'V = I R', { b: 1, c: 'c1', z: 15 }) + tx(300, 100, 'back and forth:') + tx(300, 118, 'V = I Z', { b: 1, c: 'c3', z: 15 }) + tx(300, 148, 'Z is measured') + tx(300, 164, 'in ohms too');
    return [410, 172, s];
  };

  F.glomfilter = function () {
    var s = bx(4, 26, 296, 62, 'l2') + bx(4, 104, 296, 62, 'l5'), k; for (k = 0; k < 14; k++) s += bx(6 + k * 21.2, 88, 14, 16, 'ink', null, 0, 3);
    for (k = 0; k < 16; k++) s += ci(16 + (k + rnd(k, 1) * 0.7) * 17.6, 34 + rnd(k, 2) * 48, 2.8, 'c1'); for (k = 0; k < 20; k++) s += ci(16 + (k + rnd(k, 3) * 0.7) * 14, 112 + rnd(k, 4) * 46, 2.8, 'c1');
    [[34, 58], [92, 48], [150, 62], [210, 48], [268, 60]].forEach(function (p, i) { s += ci(p[0], p[1], i % 2 ? 13 : 15, 'c2', 'paper', 1.4); });
    [44, 129, 214].forEach(function (x) { s += ar(x - 20.7, 78, x - 20.7, 122, 'c1', 2.4); }); s += tx(8, 18, 'blood', { b: 1, c: 'c2' }) + tx(312, 52, 'larger than', { c: 'c2', b: 1 }) + tx(312, 68, '6 nm: stays', { c: 'c2', b: 1 }) + tx(312, 100, 'the filter') + tx(312, 130, 'water, salts,', { c: 'c1', b: 1 }) + tx(312, 146, 'small things', { c: 'c1', b: 1 }) + tx(312, 162, 'go into urine');
    return [410, 172, s];
  };

  F.tnt = function () {
    var X = 130, Y = 96, r = 32, s = '', k, P = function (k, q) { var a = (90 - k * 60) * D; return [X + q * Math.cos(a), Y - q * Math.sin(a)]; }, t = [['CH_3', 'c1'], ['NO_2', 'c2'], ['', S], ['NO_2', 'c2'], ['', S], ['O_2N', 'c2']];
    for (k = 0; k < 6; k++) { var a = P(k, r), b = P((k + 1) % 6, r); s += ln(a[0], a[1], b[0], b[1], 'ink', 2.4); if (k % 2 === 0) { var c = P(k, r - 7), d = P((k + 1) % 6, r - 7), m = 0.12; s += ln(c[0] + (d[0] - c[0]) * m, c[1] + (d[1] - c[1]) * m, d[0] + (c[0] - d[0]) * m, d[1] + (c[1] - d[1]) * m, 'ink', 2); } }
    t.forEach(function (q, k) { if (!q[0]) return; var a = P(k, r), b = P(k, r + 22), c = P(k, r + 34); s += ln(a[0], a[1], b[0], b[1], 'ink', 2.2) + tx(c[0] + (k === 1 ? -8 : k === 5 ? 8 : 0), c[1] + 5, q[0], { a: k === 1 ? null : k === 5 ? 'e' : 'm', b: 1, c: q[1], z: 15 }); }); [0, 1, 2, 3, 4, 5].forEach(function (k) { var a = P(k, r - 17); s += mt(a[0], a[1] + 4, k + 1, S, 11); });
    s += tx(230, 46, 'toluene: a ring with CH_3', { b: 1, c: 'c1' }) + tx(230, 76, '3 nitro groups, NO_2,', { b: 1, c: 'c2' }) + tx(230, 92, 'at places 2, 4 and 6') + tx(230, 126, '2,4,6-trinitrotoluene') + tx(230, 146, 'TNT: Tri, Nitro, Toluene', { b: 1 });
    return [410, 178, s];
  };

  F.neuralnet = function () {
    var s = '', L = [[4, 40, 'c1'], [5, 116, 'c2'], [5, 192, 'c2'], [2, 268, 'c3']], Y = function (n, i) { return 84 + (i - (n - 1) / 2) * 28; }, i, j, k; for (k = 0; k < 3; k++) for (i = 0; i < L[k][0]; i++) for (j = 0; j < L[k + 1][0]; j++) s += ln(L[k][1], Y(L[k][0], i), L[k + 1][1], Y(L[k + 1][0], j), 'grid', 1.5);
    L.forEach(function (q) { for (i = 0; i < q[0]; i++) s += ci(q[1], Y(q[0], i), 9.5, 'l' + q[2][1], q[2], 2); }); s += bx(96, 10, 116, 148, 'none', 'c2', 1.8, 10, '5 4') + mb(40, 176, 'input', 'c1') + mb(154, 176, 'hidden layers', 'c2') + mb(268, 176, 'output', 'c3');
    s += tx(300, 50, 'pixels go in,') + tx(300, 66, 'a name comes out') + tx(300, 100, 'edges, shapes', { c: 'c2' }) + tx(300, 116, 'and faces are', { c: 'c2' }) + tx(300, 132, 'found in between', { c: 'c2' });
    return [412, 184, s];
  };

  F.atbonds = function () {
    var s = '', hexR = function (x, y, a, c, l) { var p = [], k; for (k = 0; k < 6; k++) p.push([x + a * Math.cos((k * 60 + 30) * D), y + a * Math.sin((k * 60 + 30) * D)]); return pa(poly(p) + 'Z', c, 2.4, l); }, pent = function (x, y, a, c, l) { var p = [], k; for (k = 0; k < 5; k++) p.push([x + a * Math.cos(k * 72 * D), y + a * Math.sin(k * 72 * D)]); return pa(poly(p) + 'Z', c, 2.4, l); }, pair = function (y, a, b, n) { var o = pent(54, y, 20, 'c1', 'l1') + hexR(90, y, 24, 'c1', 'l1') + hexR(182, y, 24, 'c2', 'l2') + mb(90, y + 6, a, 'c1', 17) + mb(182, y + 6, b, 'c2', 17), k; for (k = 0; k < n; k++) o += ln(114, y + (k - (n - 1) / 2) * 13, 158, y + (k - (n - 1) / 2) * 13, 'c4', 2.6, '4 4'); return o + ln(34, y, 14, y, S, 5) + ln(206, y, 226, y, S, 5); };
    s += pair(46, 'A', 'T', 2) + pair(122, 'G', 'C', 3) + ln(14, 14, 14, 154, S, 5) + ln(226, 14, 226, 154, S, 5);
    s += tx(246, 42, '2 hydrogen bonds', { b: 1, c: 'c4', z: 15 }) + tx(246, 60, 'easy to pull apart') + tx(246, 118, '3 hydrogen bonds', { b: 1, c: 'c4', z: 15 }) + tx(246, 136, 'holds a little better');
    return [400, 166, s];
  };

  F.dynamoloop = function () {
    var X = 200, Y = 92, s = '', q = [[X, 28, 'moving metal', 'c5', 'driven by heat and rotation'], [X + 116, 132, 'electric current', 'c1', ''], [X - 116, 132, 'magnetic field', 'c4', '']]; q.forEach(function (b) { s += bx(b[0] - 66, b[1] - 18, 132, 36, 'l' + b[3][1], b[3], 2.2, 8) + mb(b[0], b[1] + 5, b[2], b[3], 14); });
    s += qa(270, 30, 322, 50, 322, 108, 'ink', 2.6) + qa(248, 142, 200, 156, 154, 142, 'ink', 2.6) + qa(78, 110, 78, 50, 130, 30, 'ink', 2.6) + mt(200, 64, 'driven by heat and rotation', S) + tx(334, 66, 'cuts across') + tx(334, 82, 'the field') + mt(200, 174, 'every current has a field') + mt(200, 104, 'It keeps itself going.', 'c3');
    return [410, 182, s];
  };

  F.genether = function () {
    var s = '', gene = function (x, y, w, c, d) { return bx(x, y, w, 10, d ? 'paper' : c, c, 2, 5, d); }, hx = function (x, y, a) { var p = [], k; for (k = 0; k < 6; k++) p.push([x + a * Math.cos((k * 60 + 30) * D), y + a * Math.sin((k * 60 + 30) * D)]); return pa(poly(p) + 'Z', 'c4', 2.4, 'l4'); };
    s += hx(66, 60, 34) + gene(46, 55, 40, 'c3') + mt(66, 112, 'a harmless virus') + mt(66, 128, 'with a healthy gene', 'c3') + ar(106, 60, 148, 76, 'ink', 2.6) + ov(222, 92, 72, 62, 'l1', 'c1', 2.2) + ci(222, 94, 34, 'paper', 'c1', 1.8) + gene(200, 82, 44, 'c3') + gene(200, 100, 44, 'c2', '4 3') + mt(222, 172, 'the cell');
    s += tx(306, 50, 'healthy copy:', { b: 1, c: 'c3' }) + tx(306, 66, 'the cell can make') + tx(306, 82, 'the protein again') + tx(306, 114, 'faulty copy', { b: 1, c: 'c2' }) + tx(306, 130, 'may stay');
    return [420, 178, s];
  };

  F.basidia = function () {
    var s = pa('M14 84C16 46 104 46 106 84Z', 'c2', 2.2, 'l2') + pa('M50 84H70V150H50Z', S, 2, 'paper') + ci(38, 66, 4, 'paper') + ci(62, 60, 5, 'paper') + ci(84, 70, 4, 'paper') + mt(60, 168, 'mushroom'), k;
    s += pa('M162 150C156 116 150 96 156 82H194C200 96 194 116 188 150Z', 'c1', 2.2, 'l1'); [156, 168, 182, 194].forEach(function (x, k) { var X = 151 + k * 16; s += ln(x + (k < 2 ? 3 : -3), 84, X, 64, 'c1', 2) + ov(X, 56, 6.4, 8.4, 'c2'); }); s += mb(175, 168, 'club: basidium', 'c1') + mt(175, 32, '4 spores, outside', 'c2') + ln(106, 90, 146, 104, S, 1.4, '4 4');
    s += pa('M270 150C258 110 262 50 282 46C302 50 306 110 294 150Z', 'c3', 2.2, 'l3'); for (k = 0; k < 8; k++) s += ov(282, 58 + k * 11, 7, 4.6, 'c5'); s += mb(282, 168, 'sac: ascus', 'c3') + mt(282, 32, '8 spores, inside', 'c5');
    s += tx(334, 80, 'clubs: Amanita', { b: 1, c: 'c1', z: 11.5 }) + tx(334, 110, 'sacs: yeasts,', { c: 'c3', z: 11.5 }) + tx(334, 125, 'morels, molds', { c: 'c3', z: 11.5 });
    return [430, 176, s];
  };

  F.hadronsort = function () {
    var s = '', q = function (x, y, t, c) { return ci(x, y, 10, 'l' + c[1], c, 1.8) + mb(x, y + 4.5, t, c, 12); }; s += bx(6, 26, 250, 144, 'fill', S, 1.8, 8) + mb(131, 18, 'hadrons: made of quarks') + bx(268, 26, 146, 144, 'fill', S, 1.8, 8) + mb(341, 18, 'leptons: no parts');
    s += ci(66, 84, 34, 'paper', 'c1', 2) + q(66, 66, 'u', 'c1') + q(52, 92, 'u', 'c1') + q(80, 92, 'd', 'c2') + mb(66, 138, 'proton') + mt(66, 156, 'three quarks: baryon', null, 11.5) + ci(190, 84, 30, 'paper', 'c4', 2) + q(177, 84, 'u', 'c1') + q(203, 84, 'd', 'c4') + ln(199, 74, 207, 74, 'c4', 1.8) + mb(190, 138, 'pion') + mt(190, 156, 'a pair: meson', null, 11.5);
    s += ci(306, 84, 5, 'c3') + ci(376, 84, 5, 'c3') + mb(306, 112, 'electron') + mb(376, 112, 'muon') + mt(341, 142, 'do not feel the') + mt(341, 158, 'strong force');
    return [420, 176, s];
  };

  F.shinedal = function () {
    var s = '', m = 'AGGAGGUAUACAAUGAAA'.split(''), r = 'UCCUCC'.split(''), X = function (k) { return 34 + k * 17.4; }; s += pa('M10 50C10 -6 320 -10 330 50Z', 'c1', 2, 'l1') + tx(166, 34, 'small part of the ribosome', { a: 'm', c: 'c1', b: 1 });
    r.forEach(function (t, k) { s += bx(X(k) - 8, 54, 16, 20, 'l5', 'c5', 1.6, 3) + mb(X(k), 69, t, 'c5') + ln(X(k), 76, X(k), 92, 'c4', 2, '3 3'); }); m.forEach(function (t, k) { var a = k < 6, b = k > 11 && k < 15; s += bx(X(k) - 8, 94, 16, 20, a ? 'l2' : b ? 'l3' : 'fill', a ? 'c2' : b ? 'c3' : S, a || b ? 1.8 : 1.2, 3) + mb(X(k), 109, t, a ? 'c2' : b ? 'c3' : null); });
    s += ln(8, 104, 26, 104, S, 2.4) + ar(X(17) + 9, 104, 366, 104, S, 2.4) + tx(X(6) + 2, 69, 'end of the 16S RNA', { c: 'c5', b: 1 }) + mb(X(2.5), 132, 'Shine-Dalgarno', 'c2') + mb(X(13), 132, 'start', 'c3') + mt(X(8.5), 132, 'a few bases', S, 11.5) + tx(26, 160, 'The pairing puts the ribosome in the right place to start.');
    return [420, 170, s];
  };

  F.smectic = function () {
    var s = '', k, one = function (x, t, u, f, c) { return bx(x, 24, 122, 108, 'fill', S, 1.6, 4) + f() + mb(x + 61, 150, t, c) + mt(x + 61, 167, u); }, rod = function (x, y, a, c) { var u = 9 * Math.sin(a * D), v = 9 * Math.cos(a * D); return ln(x - u, y - v, x + u, y + v, c, 5); };
    s += one(6, 'smectic', 'layers, one direction', function () { return many(27, function (k) { var r = Math.floor(k / 9), c = k % 9; return rod(18 + c * 12.4, 44 + r * 34, (rnd(k, 1) - 0.5) * 14, 'c2'); }) + ln(6, 61, 128, 61, S, 1.2, '4 4') + ln(6, 95, 128, 95, S, 1.2, '4 4'); }, 'c2');
    s += one(148, 'nematic', 'one direction', function () { return many(26, function (k) { var c = k % 9; return rod(160 + c * 12.4, 42 + Math.floor(k / 9) * 34 + (rnd(k, 2) - 0.5) * 24 + (c % 2 ? 6 : -4), (rnd(k, 3) - 0.5) * 24, 'c1'); }); }, 'c1');
    s += one(290, 'liquid', 'no order', function () { return many(20, function (k) { return rod(306 + (k % 5) * 23 + (rnd(k, 5) - 0.5) * 7, 40 + Math.floor(k / 5) * 26 + (rnd(k, 6) - 0.5) * 6, rnd(k, 7) * 180, S); }); });
    s += ar(130, 14, 288, 14, 'c5', 2.6) + tx(8, 16, 'with more heat', { c: 'c5', b: 1 });
    return [418, 174, s];
  };

  F.chlamy = function () {
    var s = pa('M92 48C78 26 54 34 40 14M108 48C122 26 146 34 160 14', 'ink', 2.4) + ov(100, 104, 46, 58, 'l3', 'c3', 2.4) + pa('M66 84C62 132 78 152 100 152C122 152 138 132 134 84C126 106 118 120 100 120C82 120 74 106 66 84Z', 'c3', 1.6, 'c3') + ci(100, 92, 13, 'paper', 'c1', 2) + ci(128, 72, 4.5, 'c2') + ci(100, 136, 7, 'paper', S, 1.4);
    s += tx(176, 24, 'two flagella to swim') + ln(172, 20, 160, 22, 'ink', 1.4) + tx(176, 62, 'eyespot', { c: 'c2' }) + ln(172, 60, 134, 70, 'c2', 1.4) + tx(176, 94, 'nucleus', { c: 'c1' }) + ln(172, 90, 114, 92, 'c1', 1.4) + tx(176, 126, 'one large chloroplast,', { c: 'c3', b: 1 }) + tx(176, 142, 'chlorophylls a and b', { c: 'c3' }) + ln(172, 122, 132, 122, 'c3', 1.4);
    s += tx(306, 24, '', {}) + mt(100, 176, 'Chlamydomonas') + tx(316, 62, 'Green algae are') + tx(316, 78, 'the closest kin') + tx(316, 94, 'of land plants.');
    return [416, 182, s];
  };

  F.spintron = function () {
    var s = '', one = function (y, same) { var o = bx(66, y, 62, 50, 'l1', 'c1', 2) + bx(128, y, 34, 50, 'fill', S, 1.6) + bx(162, y, 62, 50, same ? 'l1' : 'l2', same ? 'c1' : 'c2', 2) + ar(97, y + 40, 97, y + 10, 'c1', 4) + (same ? ar(193, y + 40, 193, y + 10, 'c1', 4) : ar(193, y + 10, 193, y + 40, 'c2', 4)); return o + ar(14, y + 25, 62, y + 25, 'c3', 3) + (same ? ar(228, y + 25, 282, y + 25, 'c3', 3) : ln(230, y + 14, 246, y + 36, 'c2', 3) + ln(230, y + 36, 246, y + 14, 'c2', 3)); };
    s += one(26, 1) + one(110, 0) + mt(97, 16, 'magnet') + mt(193, 16, 'magnet') + tx(8, 40, 'electrons', { c: 'c3', z: 11.5 }) + tx(294, 48, 'the same way:', { b: 1, c: 'c1' }) + tx(294, 64, 'current flows, a 1') + tx(294, 132, 'one turned over:', { b: 1, c: 'c2' }) + tx(294, 148, 'most is blocked, a 0');
    return [420, 168, s];
  };

  F.hayashi = function () {
    var g = plot({ at: [40, 12, 214, 130], x: [10500, 2800], y: [0.03, 60], logy: 1, xt: [[10000, '10,000'], [7000, '7,000'], [4000, '4,000']], yt: [[0.1, '0.1'], [1, '1'], [10, '10']], xl: 'surface temperature in K', yl: 'light, Sun = 1', yw: 28 }), P = function (a) { return a.map(function (p) { return [g.X(p[0]), g.Y(p[1])]; }); }, s = g.s;
    s += pa(smooth(P([[10200, 45], [8000, 8], [5800, 1], [4500, 0.2], [3300, 0.035]])), 'grid', 13) + pa(smooth(P([[4200, 40], [4300, 10], [4350, 3], [4450, 0.9]])), 'c2', 3.2) + pa(smooth(P([[4450, 0.9], [4900, 0.72], [5400, 0.85], [5700, 0.95]])), 'c1', 3.2) + K.head(g.X(4390), g.Y(2.2), 1.5, 'c2', 10) + ci(g.X(5760), g.Y(1), 6, 'c5') + ci(g.X(4200), g.Y(38), 7, 'c2');
    s += tx(g.X(5900) - 8, g.Y(0.42), 'Sun', { a: 'e', b: 1, c: 'c5' }) + tx(g.X(10300), g.Y(0.06), 'grey: main sequence', { c: S, z: 12 }) + tx(268, 40, 'T Tauri star:', { b: 1, c: 'c2' }) + tx(268, 56, 'it shrinks and gets dimmer,') + tx(268, 72, 'almost straight down') + tx(268, 106, 'then:', { b: 1, c: 'c1' }) + tx(268, 122, 'over to the main sequence,') + tx(268, 138, 'where hydrogen burns');
    return [436, 178, s];
  };

  F.phonon = function () {
    var s = '', k, r, z = function (x, y, X, Y) { var L = Math.hypot(X - x, Y - y), u = (X - x) / L, v = (Y - y) / L, a = 9, n = 6, p = [[x + u * a, y + v * a]], i; for (i = 1; i < n; i++) { var d = a + (L - 2 * a) * i / n, h = i % 2 ? 4 : -4; p.push([x + u * d - v * h, y + v * d + u * h]); } p.push([X - u * a, Y - v * a]); return pa(poly(p), S, 1.5); }, P = function (r, k) { return [22 + k * 35, 34 + r * 42 + 11 * Math.sin(k * 2 * Math.PI / 7)]; };
    for (r = 0; r < 3; r++) for (k = 0; k < 8; k++) { var a = P(r, k), b; if (k < 7) { b = P(r, k + 1); s += z(a[0], a[1], b[0], b[1]); } if (r < 2) { b = P(r + 1, k); s += z(a[0], a[1], b[0], b[1]); } } for (r = 0; r < 3; r++) for (k = 0; k < 8; k++) s += ci(P(r, k)[0], P(r, k)[1], 9, r === 1 ? 'c2' : 'c1', 'paper', 1.4);
    s += ar(90, 152, 200, 152, 'c2', 3) + mt(146, 172, 'one packet of the wave: a phonon', 'c2') + tx(288, 44, 'light', { b: 1 }) + tx(288, 60, 'comes in photons') + tx(288, 94, 'vibration', { b: 1, c: 'c2' }) + tx(288, 110, 'comes in phonons') + tx(288, 144, 'heat and sound');
    return [408, 180, s];
  };

  F.darkpie = function () {
    var X = 92, Y = 88, r = 72, a = 0.157 * 2 * Math.PI, s = ci(X, Y, r, '#22303c', S, 1.8) + pa('M' + X + ' ' + Y + 'V' + (Y - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + K.r(X + r * Math.sin(a)) + ' ' + K.r(Y - r * Math.cos(a)) + 'Z', 'paper', 2, 'c5') + tx(X - 8, Y + 26, 'dark matter', { a: 'm', b: 1, c: '#ffffff', z: 15 }) + tx(X - 8, Y + 44, 'about 85%', { a: 'm', b: 1, c: '#ffffff', z: 15 });
    s += tx(180, 34, 'all we can see or touch: about 15%', { b: 1, c: 'c5' }) + ln(130, 32, 176, 30, 'c5', 1.4); var g = plot({ at: [222, 62, 158, 78], x: [0, 10], y: [0, 1.25], xl: 'distance from the galaxy’s centre', yl: 'speed', grid: false });
    s += g.s + g.f(function (x) { return 1 - Math.exp(-x * 1.3); }, 0, 10, 'c2', 2.8) + g.f(function (x) { return x < 2 ? 1 - Math.exp(-x * 1.3) : 0.926 * Math.sqrt(2 / x); }, 0, 10, 'c1', 2, '5 4') + tx(g.X(9.9), g.Y(1.08), 'measured', { a: 'e', b: 1, c: 'c2' }) + tx(g.X(9.9), g.Y(0.13), 'stars and gas alone', { a: 'e', c: 'c1', z: 12 });
    return [412, 176, s];
  };

  F.lanthrow = function () {
    var s = '', L = 'La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'.split(' '), A = 'Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' '); [[L, 57, 'c1', 34, 'lanthanides: rare earths'], [A, 89, 'c2', 106, 'actinides: all radioactive']].forEach(function (R) { s += tx(8, R[3] - 10, R[4], { b: 1, c: R[2] }); R[0].forEach(function (e, k) { var x = 8 + k * 27.4, hot = e === 'Pa'; s += bx(x, R[3], 25.4, 36, hot ? 'c2' : 'l' + R[2][1], R[2], 1.3, 3) + mb(x + 12.7, R[3] + 26, e, hot ? 'paper' : null, 12.5) + tx(x + 12.7, R[3] + 11, R[1] + k, { a: 'm', z: 9, c: hot ? 'paper' : null }); }); });
    s += tx(8, 162, 'With scandium and yttrium they are the 17 rare earths.', {}) + tx(8, 179, 'Protactinium is number 91, between thorium and uranium.');
    return [424, 186, s];
  };

  F.ploidy = function () {
    var s = '', c = ['c1', 'c2', 'c5'], h = [40, 30, 21], one = function (x, n, t, u) { var o = ov(x + 64, 78, 40 + n * 4, 40 + n * 3.4, 'fill', S, 1.8), k, j; for (j = 0; j < 3; j++) for (k = 0; k < n; k++) { var X = x + 64 + (j - 1) * 28 + ((k % 2) - 0.5) * 8 + (n > 4 ? 0 : 0), rows = Math.ceil(n / 2), y = 78 + (Math.floor(k / 2) - (rows - 1) / 2) * (h[j] * 0.52 + 5), g = h[j] * (n === 2 ? 1 : n === 4 ? 0.62 : 0.5); o += ln(X, y - g / 2, X, y + g / 2, c[j], 4.6); } return o + mb(x + 64, 162, t) + mt(x + 64, 178, u); };
    s += one(4, 2, '2 sets: diploid', 'people') + one(146, 4, '4 sets: tetraploid', 'durum wheat') + one(290, 6, '6 sets: hexaploid', 'bread wheat');
    return [424, 184, s];
  };

  F.mofcage = function () {
    var a = 74, d = 30, O = [44, 58], V = [], s = '', i, j, x, y, z, E = []; for (x = 0; x < 3; x++) for (y = 0; y < 2; y++) for (z = 0; z < 2; z++) V.push([x, y, z]); var P = function (v) { return [O[0] + v[0] * a + v[2] * d, O[1] + v[1] * a - v[2] * d]; };
    V.forEach(function (p, i) { V.forEach(function (q, j) { if (j > i && Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) === 1) E.push([p, q]); }); }); E.sort(function (m, n) { return n[0][2] + n[1][2] - m[0][2] - m[1][2]; }).forEach(function (e) { var p = P(e[0]), q = P(e[1]); s += ln(p[0], p[1], q[0], q[1], e[0][2] + e[1][2] ? S : 'c1', e[0][2] + e[1][2] ? 3 : 5); });
    V.sort(function (m, n) { return n[2] - m[2]; }).forEach(function (v) { var p = P(v); s += ci(p[0], p[1], v[2] ? 8 : 10, 'c2', 'paper', 1.6); }); s += ci(O[0] + 0.5 * a + 15, O[1] + 0.5 * a - 14, 17, 'l5', 'c5', 1.6) + mb(O[0] + 0.5 * a + 15, O[1] + 0.5 * a - 9, 'CO_2', 'c5', 12) + ci(O[0] + 1.5 * a + 15, O[1] + 0.5 * a - 14, 17, 'l5', 'c5', 1.6) + mb(O[0] + 1.5 * a + 15, O[1] + 0.5 * a - 9, 'H_2', 'c5', 12);
    s += tx(254, 40, 'metal ions: joints', { b: 1, c: 'c2' }) + tx(254, 62, 'organic molecules: rods', { b: 1, c: 'c1' }) + tx(254, 84, 'in between: room', { b: 1, c: 'c5' }) + tx(254, 118, 'One gram has a surface') + tx(254, 134, 'as large as a football field.');
    return [430, 160, s];
  };

  F.pylori = function () {
    var s = bx(6, 24, 258, 88, 'l5') + bx(6, 112, 258, 20, 'l3') + bx(6, 132, 258, 34, 'l2', 'c2', 1.8), k; for (k = 0; k < 18; k++) { var x = 14 + rnd(k, 1) * 244, y = 30 + rnd(k, 2) * 74; if (Math.hypot(x - 134, (y - 78) * 1.5) > 74) s += tx(x, y + 5, 'H^+', { a: 'm', z: 10.5, c: 'c5' }); }
    s += ov(134, 80, 66, 34, 'paper', 'c1', 1.8, '4 3') + pa('M100 84C108 70 118 94 128 82C138 70 148 94 158 80C162 74 166 76 168 80', 'c4', 8) + pa('M100 84C92 90 88 82 82 90M100 84C94 80 90 74 84 76', 'c4', 1.8) + tx(146, 62, 'NH_3', { a: 'm', b: 1, c: 'c1', z: 12 }) + tx(106, 104, 'NH_3', { a: 'm', b: 1, c: 'c1', z: 12 });
    s += tx(14, 18, 'stomach acid') + tx(14, 126, 'mucus', { z: 12 }) + tx(14, 154, 'stomach wall') + tx(278, 44, 'The bacteria split', {}) + tx(278, 60, 'urea into ammonia.', { b: 1, c: 'c1' }) + tx(278, 94, 'The ammonia takes') + tx(278, 110, 'up the acid.') + tx(278, 144, 'An antibiotic cures', {}) + tx(278, 160, 'the ulcer.');
    return [414, 174, s];
  };

  F.glycosteps = function () {
    var s = '', hx = function (x, y) { var p = [], k; for (k = 0; k < 6; k++) p.push([x + 20 * Math.cos(k * 60 * D), y + 20 * Math.sin(k * 60 * D)]); return pa(poly(p) + 'Z', 'c1', 2.2, 'l1'); }, ph = function (x, y) { return ci(x, y, 8, 'c5') + mb(x, y + 4.5, 'P', 'paper', 11.5); };
    s += hx(36, 74) + mt(36, 116, 'glucose') + ar(62, 74, 112, 74, 'ink', 2.4) + hx(142, 74) + ph(168, 74) + ph(116, 74).slice(0, 0) + mt(146, 116, 'glucose-6-') + mt(146, 131, 'phosphate') + ar(184, 74, 236, 74, 'ink', 2.4, { z: 9 }) + mt(210, 64, '9 steps', S, 11.5); [[56], [92]].forEach(function (q) { s += bx(246, q[0] - 11, 44, 22, 'l3', 'c3', 2, 5); }); s += mt(268, 131, '2 pyruvates', 'c3');
    s += qa(74, 26, 88, 62, 104, 28, 'c2', 2.4) + tx(70, 18, 'ATP', { a: 'm', b: 1, c: 'c2' }) + tx(112, 18, 'ADP', { a: 'm' }) + tx(310, 44, 'pays 2 ATP', { b: 1, c: 'c2' }) + tx(310, 66, 'earns 4 ATP', { b: 1, c: 'c3' }) + tx(310, 88, 'left over: 2') + tx(310, 122, 'The charge keeps', {}) + tx(310, 138, 'the sugar in the', {}) + tx(310, 154, 'cell.') + mt(104, 160, 'hexokinase does the first step', 'c2');
    return [420, 168, s];
  };

  F.petscan = function () {
    var X = 128, Y = 88, s = ci(X, Y, 78, 'fill', S, 9), k; s += ov(X, Y, 44, 52, 'l1', 'c1', 1.8) + ci(X + 14, Y - 10, 8, 'l2', 'c2', 2); var a = 28 * D, x0 = X + 14, y0 = Y - 10; [1, -1].forEach(function (d) { s += '<g transform="translate(' + x0 + ' ' + y0 + ') rotate(' + (d > 0 ? -28 : 152) + ')">' + pa(wave(10, d > 0 ? 58 : 84, 0, 4, 9), 'c4', 2) + K.head(d > 0 ? 64 : 90, 0, 0, 'c4', 8) + '</g>'; });
    s += tx(X - 18, Y + 42, 'patient', { z: 12 }) + mt(X, 182, 'ring of detectors', S) + tx(230, 34, '1. sugar with fluorine-18', {}) + tx(230, 50, 'collects in the tumor', { b: 1, c: 'c2' }) + tx(230, 82, '2. a positron comes out and') + tx(230, 98, 'meets an electron') + tx(230, 130, '3. two gamma rays fly off', { b: 1, c: 'c4' }) + tx(230, 146, 'in opposite directions');
    return [410, 188, s];
  };

  /* ---------------------------------------------------------------- the fourth 50 questions */

  F.cocci = function () {
    var s = '', k, c = [[24, 70], [44, 58], [66, 52], [88, 57], [106, 70], [126, 80], [149, 80], [168, 68]]; c.forEach(function (p) { s += ci(p[0], p[1], 12.5, 'l2', 'c2', 2); }); [[56, 106], [78, 114], [100, 112], [121, 121]].forEach(function (p) { s += ci(p[0], p[1], 12.5, 'l2', 'c2', 2); });
    [[284, 56], [308, 50], [332, 58], [272, 78], [296, 74], [320, 78], [344, 82], [284, 98], [308, 98], [331, 103], [300, 120], [322, 123]].forEach(function (p) { s += ci(p[0], p[1], 12.5, 'l1', 'c1', 2); });
    s += mb(96, 22, 'Streptococcus: chains', 'c2') + mb(308, 22, 'Staphylococcus: clusters', 'c1') + mt(96, 158, 'strep throat') + mt(308, 158, 'many skin infections');
    return [420, 166, s];
  };

  /* retinal on its protein: a zigzag of true 120 degree angles; at C11=C12 the chain turns twice the same way (cis) or not (trans) */
  function retinal(x, y, k, dirs, c) {
    var P = [[x, y]], s = '', dbl = [1, 3, 5, 7, 9], q = function (d) { return [Math.cos(d * D), Math.sin(d * D)]; }; dirs.forEach(function (d) { var u = q(d), p = P[P.length - 1]; P.push([p[0] + k * u[0], p[1] + k * u[1]]); });
    P.slice(1).forEach(function (p, i) { var a = P[i], u = q(dirs[i]), m = i === dirs.length - 1 ? 9 : 0, on = i === 5; s += ln(a[0], a[1], p[0] - u[0] * m, p[1] - u[1] * m, on ? c : 'ink', on ? 2.8 : 1.8); if (dbl.indexOf(i) >= 0) s += ln(a[0] + u[0] * 3 - u[1] * 4, a[1] + u[1] * 3 + u[0] * 4, p[0] - u[0] * (m + 3) - u[1] * 4, p[1] - u[1] * (m + 3) + u[0] * 4, on ? c : 'ink', on ? 2.8 : 1.8); });
    [3, 7].forEach(function (i) { var t = dirs[i] - dirs[i - 1], u = q(dirs[i - 1] - t); s += ln(P[i][0], P[i][1], P[i][0] + k * u[0], P[i][1] + k * u[1], 'ink', 1.8); });
    /* the ring: C6 is the start of the chain */
    var e = q(dirs[0]), ox = x - k * e[0], oy = y - k * e[1], R = [], j, a0 = dirs[0]; for (j = 0; j < 6; j++) { var v = q(a0 + j * 60); R.push([ox + k * v[0], oy + k * v[1]]); } s += pa(poly(R) + 'Z', 'ink', 1.8); var A = R[0], B = R[1], n = [(ox - (A[0] + B[0]) / 2) / k, (oy - (A[1] + B[1]) / 2) / k]; s += ln(A[0] + n[0] * 4.6 + (B[0] - A[0]) * 0.13, A[1] + n[1] * 4.6 + (B[1] - A[1]) * 0.13, B[0] + n[0] * 4.6 - (B[0] - A[0]) * 0.13, B[1] + n[1] * 4.6 - (B[1] - A[1]) * 0.13, 'ink', 1.8);
    var w = q(a0 + 60), g1 = q(a0 - 60 - 30), g2 = q(a0 - 60 + 30); s += ln(R[1][0], R[1][1], R[1][0] + k * w[0], R[1][1] + k * w[1], 'ink', 1.8) + ln(R[5][0], R[5][1], R[5][0] + k * g1[0], R[5][1] + k * g1[1], 'ink', 1.8) + ln(R[5][0], R[5][1], R[5][0] + k * g2[0], R[5][1] + k * g2[1], 'ink', 1.8);
    var L = P[P.length - 1], l = dirs[dirs.length - 1], d2 = l + (l - dirs[dirs.length - 2] > 0 ? -60 : 60), h = q(d2); return s + mb(L[0], L[1] + 4.6, 'N', 'c1') + ln(L[0] + 9 * h[0], L[1] + 9 * h[1], L[0] + 22 * h[0], L[1] + 22 * h[1], 'c1', 2) + mb(L[0] + 22 * h[0], L[1] + 22 * h[1] - 5, 'protein', 'c1');
  }
  F.retinalturn = function () {
    var s = retinal(40, 96, 16, [30, -30, 30, -30, 30, -30, -90, -30, -90, -30], 'c2') + retinal(246, 88, 16, [-30, 30, -30, 30, -30, 30, -30, 30, -30, 30], 'c2') + ar(170, 92, 200, 92, 'c5', 3) + mb(185, 80, 'light', 'c5') + mb(84, 158, 'bent: cis', 'c2') + mb(318, 158, 'straight: trans', 'c2');
    return [432, 166, s];
  };

  F.operonmrna = function () {
    var s = '', G = [['gene 1', 'c1'], ['gene 2', 'c3'], ['gene 3', 'c4']], k; s += tx(4, 34, 'DNA', { b: 1 }) + ln(50, 30, 414, 30, S, 3) + bx(62, 18, 40, 24, 'l5', 'c5', 2, 4) + mt(82, 34.5, 'start', 'c5', 12) + tx(4, 88, 'one mRNA', { b: 1 }) + ln(82, 84, 414, 84, 'c2', 3) + ar(240, 48, 240, 72, S, 2.4);
    G.forEach(function (g, i) { var x = 114 + i * 100; s += box(x, 18, 88, 24, g[0], g[1]) + bx(x, 75, 88, 18, 'l' + g[1][1], g[1], 1.6, 3) + ar(x + 44, 98, x + 44, 122, S, 2) + ci(x + 34, 136, 9, g[1]) + ci(x + 48, 131, 10, g[1]) + ci(x + 56, 143, 8, g[1]); }); s += tx(4, 142, 'three enzymes', { b: 1 });
    return [420, 158, s];
  };

  F.magnon = function () {
    var s = '', k, T = [], n = 11; for (k = 0; k < n; k++) { var x = 30 + k * 36, f = k / (n - 1) * 2 * Math.PI, dx = 15 * Math.cos(f), dy = 6 * Math.sin(f); s += ov(x, 62, 15, 6, 'none', S, 1.2, 0, '3 3') + ci(x, 108, 5, 'c1') + ar(x, 108, x + dx, 62 + dy, 'c1', 3, { z: 9 }); T.push([x + dx, 62 + dy]); } s += pa(smooth(T), 'c2', 2.4) + ar(150, 26, 270, 26, 'c2', 2.8) + mb(210, 18, 'the flip travels', 'c2') + mt(210, 136, 'neighbouring spins in a crystal') + mt(210, 156, 'all together the wave takes away one unit of spin');
    return [420, 164, s];
  };

  F.labelsets = function () {
    var s = '', P = [[22, 22], [38, 16], [54, 26], [28, 38], [44, 36], [60, 42], [20, 54], [38, 54], [54, 58], [78, 70], [94, 62], [110, 72], [72, 86], [88, 82], [104, 88], [82, 100], [98, 102], [114, 98]];
    [['supervised', 'every dot has an answer'], ['semi-supervised', 'only a few have one'], ['unsupervised', 'none: it finds the groups']].forEach(function (q, i) { var x = 4 + i * 140; s += bx(x, 22, 130, 116, 'fill', null, 0, 8) + mb(x + 65, 14, q[0]) + mt(x + 65, 156, q[1], null, 11.5); P.forEach(function (p, k) { var on = i === 0 || (i === 1 && (k === 4 || k === 13)), c = k > 8 ? 'c2' : 'c1'; s += ci(x + p[0], 22 + p[1], 5.6, on ? c : 'paper', on ? c : S, 1.6); }); if (i === 2) s += ov(x + 40, 60, 33, 32, 'none', 'ink', 1.4, 0, '5 4') + ov(x + 94, 105, 33, 28, 'none', 'ink', 1.4, 0, '5 4'); });
    return [420, 164, s];
  };

  F.islet = function () {
    var s = ov(120, 88, 112, 80, 'fill', S, 1.6), k, i = 0, c; for (var r = -4; r <= 4; r++) for (k = -6; k <= 6; k++) { var x = 120 + (k + (r & 1) / 2) * 18.6, y = 88 + r * 16.6; if (Math.pow((x - 120) / 102, 2) + Math.pow((y - 88) / 71, 2) > 1) continue; i++; var u = rnd(i, 7); c = u < 0.6 ? 'c2' : u < 0.9 ? 'c1' : 'c3'; s += ci(x + rnd(i, 2) * 2 - 1, y + rnd(i, 4) * 2 - 1, 8.4, c === 'c2' ? 'l2' : c === 'c1' ? 'l1' : 'l3', c, 1.8); }
    s += ci(258, 44, 8, 'l2', 'c2', 1.8) + tx(274, 49, 'beta: insulin', { b: 1, c: 'c2' }) + tx(274, 65, 'sugar goes down') + ci(258, 96, 8, 'l1', 'c1', 1.8) + tx(274, 101, 'alpha: glucagon', { b: 1, c: 'c1' }) + tx(274, 117, 'sugar goes up') + ci(258, 146, 8, 'l3', 'c3', 1.8) + tx(274, 151, 'others');
    return [420, 176, s];
  };

  F.plumjelly = function () {
    var s = '', k, dots = function (x, y, r, n, z) { var q = '', i; for (i = 0; i < n; i++) { var a = i * 2.4, d = r * Math.sqrt((i + 0.5) / n) * 0.86; q += ci(x + d * Math.cos(a), y + d * Math.sin(a), z || 4.6, 'c1'); } return q; }; s += bx(8, 32, 118, 100, 'l2', 'c2', 1.8, 4); for (k = 0; k < 12; k++) s += ci(26 + (k % 4) * 27 + rnd(k, 1) * 6, 50 + Math.floor(k / 4) * 31 + rnd(k, 2) * 6, 4.6, 'c1');
    s += ci(210, 82, 52, 'l2', 'c2', 1.8) + dots(210, 82, 52, 11) + ci(352, 82, 52, 'none', S, 1.4, '4 4') + ci(352, 82, 5, 'c2') + [[322, 50], [390, 62], [368, 122], [316, 104]].map(function (p) { return ci(p[0], p[1], 4.6, 'c1'); }).join('');
    s += mb(67, 20, 'jellium: a metal', 'c2') + mb(210, 20, 'plum pudding', 'c2') + mb(352, 20, 'Rutherford') + mt(138, 156, 'the positive charge is spread out', 'c2') + mt(352, 156, 'packed into a nucleus') + ci(16, 172, 4.6, 'c1').slice(0, 0);
    return [420, 164, s];
  };

  F.fsmovie = function () {
    var s = '', T = ['0', '50', '100', '150'], G = [30, 36, 46, 60]; T.forEach(function (t, i) { var x = 4 + i * 104, m = x + 49; s += bx(x, 24, 98, 78, 'fill', S, 1.6, 6) + ln(m - G[i] / 2, 63, m + G[i] / 2, 63, i < 3 ? 'ink' : S, [4, 3, 2, 0.01][i], i > 0 ? '5 4' : '') + ci(m - G[i] / 2, 63, 13, 'l1', 'c1', 2.2) + ci(m + G[i] / 2, 63, 13, 'l2', 'c2', 2.2) + mb(m, 118, t + ' fs') + pa('M' + (m - 5) + ' 2h10l-6 9h7l-13 13l5 -10h-6z', 'none', 0, 'c5'); });
    s += ar(4, 132, 416, 132, S, 2) + mt(210, 152, 'each flash is one picture; 1 fs is a millionth of a billionth of a second', null, 12);
    return [420, 160, s];
  };

  F.methprefix = function () {
    var s = '', k = 24, dx = k * Math.cos(30 * D), dy = k / 2, L = [['meth', 1, 'c2'], ['eth', 2], ['prop', 3], ['but', 4]]; L.forEach(function (q, i) { var y = 34 + i * 39, x = 214, n = q[1], P = [], j; s += (i ? '' : bx(4, y - 22, 412, 36, 'l2', null, 0, 6)) + tx(14, y + 2, q[0] + 'anol', { b: 1, c: q[2] || 'ink', z: 15 }) + tx(112, y + 2, n + (n > 1 ? ' carbons' : ' carbon'), { c: q[2] || 'ink' }); if (n === 1) { s += tx(x - 4, y + 2, 'CH_3–OH', { b: 1, c: 'c2', z: 15 }); return; } for (j = 0; j <= n; j++) P.push([x + j * dx, y + (j & 1 ? -dy : 0)]); s += pa(poly(P.slice(0, n)), 'ink', 2) + ln(P[n - 1][0], P[n - 1][1], P[n][0] - 7, P[n][1] + (n & 1 ? 4 : -4), 'ink', 2) + tx(P[n][0] - 5, P[n][1] + 5, 'OH', { b: 1, c: 'c1' }); });
    return [420, 170, s];
  };

  F.sizeladder = function () {
    var s = '', X = function (i) { return 34 + i * 58; }, L = [['1 nm', 'sugar'], ['10 nm', 'antibody'], ['100 nm', 'virus', 1], ['1 μm', 'bacterium'], ['10 μm', 'red cell'], ['100 μm', 'hair'], ['1 mm', 'pinhead']]; s += bx(X(2) - 28, 6, 56, 132, 'l2', null, 0, 8) + ln(X(0), 104, X(6), 104, S, 2.2); L.forEach(function (q, i) { s += ln(X(i), 98, X(i), 110, S, 2) + mb(X(i), 128, q[0], q[2] ? 'c2' : null, 12) + mt(X(i), 88, q[1], q[2] ? 'c2' : null, 12); });
    s += ov(X(0) - 6, 62, 6, 5, 'l1', 'c1', 1.6) + ov(X(0) + 6, 62, 6, 5, 'l1', 'c1', 1.6) + pa('M' + X(1) + ' 72V56L' + (X(1) - 11) + ' 44M' + X(1) + ' 56L' + (X(1) + 11) + ' 44', 'c1', 5) + many(9, function (k) { var a = k * 40 * D; return ln(X(2) + 14 * Math.cos(a), 52 + 14 * Math.sin(a), X(2) + 20 * Math.cos(a), 52 + 20 * Math.sin(a), 'c2', 2) + ci(X(2) + 21 * Math.cos(a), 52 + 21 * Math.sin(a), 2.6, 'c2'); }) + ci(X(2), 52, 14, 'paper', 'c2', 2.2) + bx(X(3) - 20, 42, 40, 19, 'l3', 'c3', 2, 9.5) + ov(X(4), 52, 21, 15, 'l2', 'c2', 2) + ov(X(4), 52, 9, 6, 'paper', 'c2', 1.4) + bx(X(5) - 7, 22, 14, 52, 'l5', 'c5', 1.8) + ci(X(6), 48, 22, 'fill', S, 2);
    s += mt(210, 154, 'not drawn to one scale: each step is ten times larger', S);
    return [420, 160, s];
  };

  F.evoloop = function () {
    var s = '', mix = function (x, y, a, on) { var c = ['c1', 'c2', 'c3', 'c5', 'c4'], r = '', u = 0; a.forEach(function (v, i) { r += bx(x + u, y, v * 7, 13, c[i]); u += v * 7; }); return r + bx(x - 1.5, y - 1.5, u + 3, 16, 'none', on ? 'ink' : S, on ? 2.4 : 0.8, 2); }, A = [[2, 2, 2, 2, 2], [4, 1, 1, 3, 1], [1, 3, 4, 1, 1], [1, 1, 2, 1, 5]];
    s += mb(48, 14, 'random mixes'); A.forEach(function (a, i) { s += mix(13, 26 + i * 24, a); }); s += ar(94, 66, 120, 66, S, 2.4) + mb(162, 14, 'keep the best', 'c2') + mix(127, 50, A[1], 1) + mix(127, 74, A[2], 1) + ar(208, 66, 234, 66, S, 2.4) + mb(272, 14, 'mix them') + mix(240, 62, [4, 1, 4, 1, 0]) + ar(322, 66, 340, 66, S, 2.4) + mb(382, 14, 'change') + mix(347, 62, [4, 1, 3, 1, 1]);
    s += pa('M382 84V140H48V126', 'c2', 2.8) + K.head(48, 122, -Math.PI / 2, 'c2', 12) + mb(216, 133, 'again and again', 'c2') + mt(210, 162, 'each bar: how much of five metals is in the alloy');
    return [424, 168, s];
  };

  F.protonscale = function () {
    var X = function (e) { return 30 + (-10 - e) * 72; }, s = ln(X(-10), 98, X(-15), 98, S, 2.4), e; for (e = -10; e >= -15; e--) s += ln(X(e), 91, X(e), 105, S, 2) + mt(X(e), 124, '10^{−' + -e + '}', e === -15 ? 'c2' : null, 13); s += ci(X(-10), 54, 26, 'none', S, 1.6, '4 3') + ci(X(-10), 54, 2, 'c2') + mb(X(-10) + 4, 18, 'atom') + many(14, function (k) { var a = k * 2.4, d = 13 * Math.sqrt((k + 0.5) / 14); return ci(X(-14) + d * Math.cos(a), 60 + d * Math.sin(a), 4.6, k & 1 ? 'c1' : 'c2'); }) + mb(X(-14), 36, 'gold nucleus') + ci(X(-15), 66, 11, 'l2', 'c2', 2.4) + mb(X(-15), 71, 'p', 'c2') + mb(X(-15), 18, 'proton', 'c2') + ln(X(-15), 24, X(-15), 52, 'c2', 1.4);
    s += pa('M' + X(-10) + ' 134v8H' + X(-15) + 'v-8', S, 1.6) + mt((X(-10) + X(-15)) / 2, 160, 'radius in meters: 100,000 times smaller');
    return [424, 168, s];
  };

  F.ncapture = function () {
    var X = function (a) { return 74 + (a - 244) * 40; }, Y = { 96: 138, 97: 86, 98: 34 }, s = '', P = [[244, 96], [245, 96], [246, 96], [247, 96], [248, 96], [249, 96], [249, 97], [250, 97], [250, 98], [251, 98], [252, 98]], k; [['Cm', 96], ['Bk', 97], ['Cf', 98]].forEach(function (q) { s += tx(4, Y[q[1]] + 5, q[0] + ', ' + q[1], { b: 1 }) + ln(56, Y[q[1]], 410, Y[q[1]], 'grid', 1.4); });
    for (k = 0; k < P.length - 1; k++) { var a = P[k], b = P[k + 1], up = b[1] > a[1]; s += up ? ar(X(a[0]), Y[a[1]] - 11, X(b[0]), Y[b[1]] + 11, 'c3', 3) : ar(X(a[0]) + 10, Y[a[1]], X(b[0]) - 10, Y[b[1]], 'c1', 2.8, { z: 9 }); } P.forEach(function (p, i) { s += ci(X(p[0]), Y[p[1]], 8, i === P.length - 1 ? 'c2' : 'fill', i === P.length - 1 ? 'c2' : S, 2); }); for (k = 244; k <= 252; k += 2) s += mt(X(k), 166, k, null, 11.5);
    s += mb(X(246), Y[96] - 15, 'one neutron each', 'c1') + tx(X(249) + 12, 116, 'beta', { b: 1, c: 'c3' }) + mb(X(252) - 6, 16, 'Cf-252', 'c2') + mt(210, 183, 'mass number');
    return [424, 188, s];
  };

  F.deepnet = function () {
    var L = [[60, 4], [130, 5], [200, 5], [270, 5], [340, 2]], s = '', y = function (n, i) { return 82 + (i - (n - 1) / 2) * 27; }, i, j, k; s += bx(108, 8, 184, 148, 'l2', null, 0, 10); for (k = 0; k < 4; k++) for (i = 0; i < L[k][1]; i++) for (j = 0; j < L[k + 1][1]; j++) s += ln(L[k][0], y(L[k][1], i), L[k + 1][0], y(L[k + 1][1], j), S, 0.8);
    L.forEach(function (l, k) { for (i = 0; i < l[1]; i++) s += ci(l[0], y(l[1], i), 9, k === 0 ? 'l1' : k === 4 ? 'l3' : 'paper', k === 0 ? 'c1' : k === 4 ? 'c3' : 'c2', 2.2); }); s += mb(60, 174, 'input', 'c1') + mb(200, 174, 'several hidden layers: deep', 'c2') + mb(340, 174, 'output', 'c3');
    return [420, 180, s];
  };

  F.droughtfork = function () {
    var tree = function (x, c, l) { return bx(x - 4, 60, 8, 34, '#8c6f55') + ci(x, 42, 22, l, c, 2) + pa('M' + (x - 14) + ' 96L' + x + ' 88L' + (x + 14) + ' 96', '#8c6f55', 3); }, s = tree(40, 'c3', 'l3') + mt(40, 114, 'drought', 'c5') + pa('M72 52H92V26H112M92 52V126H112', S, 2.2) + K.head(116, 26, 0, S, 9) + K.head(116, 126, 0, S, 9);
    var sto = function (x, y, o) { return ov(x - (o ? 9 : 4.5), y, 7, 17, 'l3', 'c3', 2) + ov(x + (o ? 9 : 4.5), y, 7, 17, 'l3', 'c3', 2); }; s += sto(142, 26, 0) + tx(166, 20, 'stomata closed:', { b: 1 }) + tx(166, 36, 'no CO_2 gets in') + ar(276, 26, 296, 26, S, 2.2) + tx(302, 20, 'carbon', { b: 1, c: 'c2' }) + tx(302, 36, 'starvation', { b: 1, c: 'c2' }) + sto(142, 126, 1) + tx(166, 120, 'stomata open:', { b: 1 }) + tx(166, 136, 'water gets out') + ar(276, 126, 296, 126, S, 2.2) + tx(302, 120, 'hydraulic', { b: 1, c: 'c2' }) + tx(302, 136, 'failure', { b: 1, c: 'c2' });
    s += bx(390, 78, 18, 80, 'l1', 'c1', 1.8, 3) + ov(399, 116, 7, 12, 'paper', S, 1.6) + mt(399, 72, 'air', S, 11.5) + tx(166, 80, 'both are worse in hot, dry air', { c: S });
    return [420, 164, s];
  };

  F.confine = function () {
    var q = function (x, y, a, c) { return ci(x, y, 13, 'l' + c[1], c, 2.2) + mb(x, y + 5, a ? 'q̅' : 'q', c, 14); }, str = function (x1, x2, y, w) { return ln(x1 + 13, y, x2 - 13, y, 'c5', w); }, s = '';
    s += str(40, 78, 28, 7) + q(40, 28, 0, 'c2') + q(78, 28, 1, 'c1') + tx(290, 33, 'a pair') + ar(36, 80, 10, 80, S, 2.4).replace(/^/, '') + str(52, 208, 80, 7) + q(52, 80, 0, 'c2') + q(208, 80, 1, 'c1') + ar(224, 80, 252, 80, S, 2.4) + tx(290, 77, 'pulled: the energy') + tx(290, 92, 'in the string grows');
    s += str(40, 88, 134, 7) + q(40, 134, 0, 'c2') + q(88, 134, 1, 'c1') + str(176, 224, 134, 7) + q(176, 134, 0, 'c2') + q(224, 134, 1, 'c1') + tx(290, 131, 'it snaps: two pairs,', { b: 1, c: 'c2' }) + tx(290, 146, 'never a single quark', { b: 1, c: 'c2' });
    return [430, 160, s];
  };

  F.wimpboard = function () {
    var s = '', R = [['gravity', 1, 'it has mass'], ['weak', 1, 'very rarely'], ['electromagnetic', 0, 'no charge, no light'], ['strong', 0, 'not made of quarks']]; s += mb(196, 14, 'does it feel it?') + tx(272, 14, 'why', { b: 1 }); R.forEach(function (r, i) { var y = 42 + i * 34; s += bx(4, y - 19, 412, 30, r[1] ? 'l2' : 'fill', null, 0, 6) + tx(14, y + 1, r[0], { b: 1, c: r[1] ? 'c2' : 'ink' }) + mb(196, y + 2, r[1] ? 'yes' : 'no', r[1] ? 'c2' : S, 15) + tx(272, y + 1, r[2]); });
    return [420, 160, s];
  };

  F.rhizo = function () {
    var s = '', k, B = '#8c6f55', root = 'M96 0C100 40 88 78 96 116C98 130 100 142 100 150C104 142 110 130 110 116C104 78 114 40 116 0Z'; s += pa('M0 0H248V172H0Z', 'none', 0, '#b89b7c') + pa('M58 0C62 40 50 80 58 118C62 150 88 166 102 166S146 150 150 116C146 80 156 40 156 0Z', '#5a452e', 1.6, '#d9b98f', '5 4') + pa(root, INK, 1.4, '#f3ead6'); for (k = 0; k < 9; k++) { var y = 16 + k * 14; s += pa('M' + (98 - k % 2) + ' ' + y + 'q-12 -2 -24 ' + (k % 3 * 4 - 4) + 'M' + (110 + k % 2) + ' ' + (y + 5) + 'q12 -2 24 ' + (4 - k % 3 * 4), '#f3ead6', 1.6); }
    for (k = 0; k < 90; k++) { var a = rnd(k, 1), d = 14 + rnd(k, 2) * 26, sd = k & 1 ? 1 : -1, yy = 6 + a * 128; s += bx(104 + sd * d - 2.4, yy, 5, 2.6, k % 3 ? '#1c63a5' : '#b8262e', null, 0, 1.3); } for (k = 0; k < 16; k++) s += bx(k & 1 ? 8 + rnd(k, 3) * 40 : 168 + rnd(k, 3) * 70, 6 + rnd(k, 4) * 156, 5, 2.6, k % 3 ? '#1c63a5' : '#b8262e', null, 0, 1.3); s = clip(0, 0, 248, 172, s) + bx(0, 0, 248, 172, 'none', S, 1.4);
    s += tx(260, 34, 'the root gives sugar', { b: 1, c: 'c5' }) + tx(260, 64, 'microbes give nitrogen,', { b: 1, c: 'c1' }) + tx(260, 80, 'phosphate and water', { b: 1, c: 'c1' }) + tx(260, 116, 'inside the dashed line:') + tx(260, 132, 'the rhizosphere', { b: 1, c: 'c2' }) + tx(260, 162, 'outside: few microbes', { c: S });
    return [424, 172, s];
  };

  F.spinorders = function () {
    var s = '', R = [1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1]; [['ferromagnet', 0], ['antiferromagnet', 1], ['paramagnet', 2]].forEach(function (q, i) { var x = 6 + i * 140, k, a; s += bx(x, 24, 128, 104, i === 1 ? 'l2' : 'fill', i === 1 ? 'c2' : S, 1.6, 6) + mb(x + 64, 16, q[0], i === 1 ? 'c2' : null); for (k = 0; k < 16; k++) { var cx = x + 19 + (k % 4) * 30, cy = 38 + Math.floor(k / 4) * 25.4; a = i === 0 ? 90 : i === 1 ? ((k + Math.floor(k / 4)) % 2 ? -90 : 90) : rnd(k, 11) * 360; s += ar(cx - 10 * Math.cos(a * D), cy + 10 * Math.sin(a * D), cx + 10 * Math.cos(a * D), cy - 10 * Math.sin(a * D), a === 90 ? 'c1' : a === -90 ? 'c2' : S, 2.6, { z: 8 }); } });
    s += mt(70, 146, 'they add up') + mt(210, 146, 'they cancel, in order', 'c2') + mt(350, 146, 'no order');
    return [420, 154, s];
  };

  F.camday = function () {
    var s = '', one = function (x, night) { var r = bx(x, 0, 204, 172, night ? NIGHTE : '#cfe3f2', null, 0, 8), T = night ? '#ffffff' : INK, o = night; r += (night ? pa('M' + (x + 182) + ' 12a11 11 0 1 0 8 17a9 9 0 1 1 -8 -17z', 'none', 0, '#ffe08a') : ci(x + 182, 22, 11, '#f2b632')) + tx(x + 10, 22, night ? 'night: open' : 'day: closed', { b: 1, c: T, z: 14 }) + bx(x + 62, 38, 132, 88, '#9cc48e', INK, 1.4, 10) + ci(x + 150, 82, 30, '#eaf5e2', INK, 1.4) + tx(x + 150, 80, 'malic', { a: 'm', c: INK, b: 1 }) + tx(x + 150, 95, 'acid', { a: 'm', c: INK, b: 1 }); r += ov(x + 62, 82 - (o ? 13 : 8), 6, 11, '#3f7a3f', INK, 1.2) + ov(x + 62, 82 + (o ? 13 : 8), 6, 11, '#3f7a3f', INK, 1.2); if (night) r += ar(x + 40, 82, x + 114, 82, '#1c63a5', 3) + tx(x + 6, 87, 'CO_2', { b: 1, c: T }) + tx(x + 10, 152, 'cool: little water is lost', { c: T }); else r += ar(x + 122, 66, x + 98, 56, '#1c63a5', 3) + tx(x + 72, 56, 'CO_2', { b: 1, c: INK, z: 12 }).replace(/$/, '') + tx(x + 74, 112, 'sugar', { b: 1, c: INK }) + ar(x + 84, 64, x + 88, 98, '#b8262e', 2.6) + tx(x + 10, 152, 'hot: no water gets out', { c: T }); return r; }, NIGHTE = '#16222e';
    s += one(4, true) + one(212, false);
    return [420, 172, s];
  };

  F.terpeneunits = function () {
    var k = 25, u = [k * Math.cos(30 * D), k / 2], s = '', x = 14, y = 74; /* isopentenyl pyrophosphate, twice */
    [[0, 'c1'], [84, 'c2']].forEach(function (q) { var Y = y + q[0] - 30, c = q[1]; s += pa(poly([[x + u[0], Y], [x + 2 * u[0], Y + u[1]], [x + 3 * u[0], Y]]), c, 2.6) + ln(x, Y + u[1], x + u[0], Y, c, 2.6) + ln(x + 2.2, Y + u[1] - 5.4, x + u[0] - 1, Y - 5, c, 2.4).replace(/^/, '') + ln(x + u[0], Y, x + u[0], Y - k, c, 2.6) + ln(x + 3 * u[0], Y, x + 4 * u[0] - 8, Y + u[1] - 4.6, 'ink', 1.8) + tx(x + 4 * u[0] - 6, Y + u[1] + 5, 'O–PP', { b: 1 }); });
    s += ar(172, 86, 206, 86, S, 2.8) + tx(4, 172, 'PP: two phosphates', { c: S });
    var a = 27, cx = 262, cy = 82, V = function (d, r) { return [cx + r * Math.cos(d * D), cy + r * Math.sin(d * D)]; }, C = [-90, -30, 30, 90, 150, 210].map(function (d) { return V(d, a); }), me = [cx, cy - 2 * a], c8 = [cx, cy + 2 * a], h = a * Math.cos(30 * D), c9 = [cx - h, cy + 2.5 * a], c10 = [cx + h, cy + 2.5 * a], L = function (p, q, c) { return ln(p[0], p[1], q[0], q[1], c, 2.8); };
    s += L(C[2], C[3], 'ink') + L(C[4], C[5], 'ink') + L(me, C[0], 'c1') + L(C[0], C[1], 'c1') + L(C[1], C[2], 'c1') + L(C[5], C[0], 'c1') + L(C[3], C[4], 'c2') + L(C[3], c8, 'c2') + L(c8, c9, 'c2') + L(c8, c10, 'c2'); var I = function (p, q, ox, oy, c) { var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dd = Math.hypot(ox - mx, oy - my), nx = (ox - mx) / dd * 5, ny = (oy - my) / dd * 5; return ln(p[0] + (q[0] - p[0]) * 0.14 + nx, p[1] + (q[1] - p[1]) * 0.14 + ny, q[0] - (q[0] - p[0]) * 0.14 + nx, q[1] - (q[1] - p[1]) * 0.14 + ny, c, 2.4); }; s += I(C[0], C[1], cx, cy, 'c1') + I(c8, c10, cx, cy + 3.4 * a, 'c2');
    s += tx(318, 62, 'limonene:', { b: 1, z: 14 }) + tx(318, 79, 'the scent of') + tx(318, 94, 'oranges') + tx(318, 124, '5 + 5 carbons', { b: 1, c: 'c2' }) + tx(318, 144, 'no colour: the', { c: S }) + tx(318, 159, 'new bonds', { c: S });
    return [420, 178, s];
  };

  F.syngas = function () {
    var s = '', k, H = function (x, y) { return ci(x, y, 10, 'paper', S, 2) + mb(x, y + 4.5, 'H', null, 12); }, O = function (x, y) { return ci(x, y, 16, 'c2') + mb(x, y + 5, 'O', 'paper'); }, C = function (x, y) { return ci(x, y, 16, '#3a3f46', S, 1.4) + mb(x, y + 5, 'C', '#ffffff'); }; for (k = 0; k < 7; k++) s += C(24 + (k % 3) * 28 + (k > 2 && k < 5 ? 14 : 0) - (k > 4 ? 0 : 0) + (k > 4 ? 28 * 0 : 0), 104 - Math.floor(k / 3) * 25); s = ''; [[24, 104], [54, 104], [84, 104], [39, 78], [69, 78], [54, 52]].forEach(function (p) { s += C(p[0], p[1]); });
    s += mb(112, 84, '+', S, 20) + H(130, 93) + H(168, 93) + O(149, 78) + ar(186, 80, 236, 80, 'c5', 3.4) + mb(211, 68, 'hot', 'c5') + C(262, 80) + O(290, 80) + mb(324, 86, '+', S, 20) + H(348, 80) + H(366, 80) + mb(54, 142, 'coal') + mb(149, 142, 'steam') + mb(270, 142, 'carbon monoxide', 'c2') + mb(368, 142, 'hydrogen') + mb(210, 170, 'C + H_2O → CO + H_2', null, 15);
    return [420, 178, s];
  };

  F.topo = function () {
    var s = '', one = function (x, st, t) { var g = '', mid = x + 58, y = 74; if (st === 0) g = ln(mid, 22, mid, 126, 'c2', 8) + ln(x + 8, y, x + 108, y, 'paper', 15) + ln(x + 8, y, x + 108, y, 'c1', 8); if (st === 1) g = ln(mid, 22, mid, 126, 'c2', 8) + ln(x + 8, y, x + 36, y, 'c1', 8) + ln(x + 80, y, x + 108, y, 'c1', 8) + ci(x + 38, y, 11, 'l3', 'c3', 2) + ci(x + 78, y, 11, 'l3', 'c3', 2) + pa('M' + (mid - 22) + ' 110H' + (mid + 22), 'none', 0) ; if (st === 2) g = ln(x + 8, y, x + 108, y, 'c1', 8) + ln(mid, 22, mid, 126, 'paper', 15) + ln(mid, 22, mid, 126, 'c2', 8); return g + mb(x + 58, 148, t); };
    s += one(4, 0, 'red lies behind') + one(152, 1, 'cut: red comes through') + one(300, 2, 'closed: red in front') + ar(118, 40, 148, 40, S, 2.4) + ar(266, 40, 296, 40, S, 2.4) + mb(210, 12, 'the enzyme holds both ends', 'c3') + mt(210, 170, 'the twist in the DNA is let out, a little each time');
    return [424, 176, s];
  };

  F.seebeck = function () {
    var s = bx(30, 16, 200, 30, 'l2', 'c2', 2, 4) + mb(130, 36, 'hot: from plutonium', 'c2') + bx(52, 46, 44, 76, 'l1', 'c1', 1.8) + bx(164, 46, 44, 76, 'l5', 'c5', 1.8) + bx(36, 122, 76, 18, 'fill', S, 1.8) + bx(148, 122, 76, 18, 'fill', S, 1.8) + mt(130, 160, 'cold: space', 'c1'), k; for (k = 0; k < 9; k++) s += ci(62 + (k % 3) * 12, 58 + Math.floor(k / 3) * 26 - (k % 2) * 4, 3.4, 'c1') + ci(174 + (k % 3) * 12, 58 + Math.floor(k / 3) * 26 - (k % 2) * 4, 3.2, 'none', 'c5', 1.6);
    s += ar(130, 56, 130, 112, 'ink', 2.6) + pa('M36 131H12V178H92M168 178H248V131H224', 'ink', 2) + lamp(130, 178) + ln(92, 178, 118, 178, 'ink', 2) + ln(142, 178, 168, 178, 'ink', 2) + tx(264, 62, 'the charges move', {}) + tx(264, 78, 'away from the heat', {}) + tx(264, 110, 'so a voltage appears', { b: 1, c: 'c2' }) + tx(264, 144, 'no moving parts');
    return [420, 194, s];
  };

  F.leptontable = function () {
    var s = '', L = [['e', 'electron', '0.511 MeV'], ['μ', 'muon', '106 MeV'], ['τ', 'tau', '1,777 MeV']]; L.forEach(function (q, i) { var x = 92 + i * 110; s += box(x, 8, 100, 66, '', 'c1') + mb(x + 50, 36, q[0], 'c1', 20) + mt(x + 50, 53, q[1]) + mt(x + 50, 68, q[2], S, 11.5) + box(x, 84, 100, 66, '', 'c2') + mb(x + 50, 110, 'ν_' + q[0], 'c2', 20) + mt(x + 50, 129, q[1] + ' neutrino', null, 11.5) + mt(x + 50, 144, 'almost no mass', S, 11.5); }); s += tx(4, 38, 'charge −1', { b: 1, c: 'c1' }) + tx(4, 114, 'charge 0', { b: 1, c: 'c2' });
    return [420, 158, s];
  };

  F.iceflow = function () {
    var g = plot({ at: [40, 10, 210, 126], x: [0, 10], y: [0, 5], xt: [], yt: [], xl: 'how far it is bent', yl: 'push', grid: false, bare: true }), s = ln(40, 10, 40, 136, S, 1.6) + ln(40, 136, 250, 136, S, 1.6) + g.s; s += g.p([[0, 0], [2.4, 3.2]], 'c1', 3.4) + pa(smooth([[2.4, 3.2], [3.2, 3.75], [4.6, 3.95], [6.5, 4.05], [8.6, 4.15]].map(function (p) { return [g.X(p[0]), g.Y(p[1])]; })), 'c2', 3.4) + ln(g.X(8.6), g.Y(4.15), g.X(8.6 - 3.11), g.Y(0), S, 2, '5 4') + g.dot(2.4, 3.2, 'ink', 5) + tx(g.X(0.2) + 2, g.Y(4.45), 'the limit', { b: 1 }) + ln(g.X(1.6), g.Y(4.3), g.X(2.3), g.Y(3.4), S, 1.2) + ar(g.X(0), 128, g.X(5.35), 128, 'c2', 1.8, { both: 1 }) + mt(g.X(2.7), 122, 'stays bent', 'c2', 12);
    s += tx(266, 44, 'Hooke’s law:', { b: 1, c: 'c1' }) + tx(266, 60, 'the ice springs back', { c: 'c1' }) + tx(266, 92, 'plastic flow:', { b: 1, c: 'c2' }) + tx(266, 108, 'layers of crystals slide', { c: 'c2' }) + tx(266, 140, 'dashed: the push is', { c: S }) + tx(266, 155, 'taken away', { c: S });
    return [424, 164, s];
  };

  F.solanflower = function () {
    var s = ''; [['pepper', '#ffffff', '#6f8f5a'], ['tomato', '#ffd94a', '#e0a800'], ['potato', '#f3ecfa', '#f0b429'], ['eggplant', '#a884cf', '#f0c040']].forEach(function (q, i) { var x = 54 + i * 104, y = 64, k; s += ci(x, y, 48, '#dfe8d4'); for (k = 0; k < 5; k++) { var a = (-90 + k * 72) * D, l = a - 0.5, r = a + 0.5; s += pa('M' + (x + 9 * Math.cos(a - 0.62)) + ' ' + (y + 9 * Math.sin(a - 0.62)) + 'Q' + (x + 29 * Math.cos(l)) + ' ' + (y + 29 * Math.sin(l)) + ' ' + (x + 42 * Math.cos(a)) + ' ' + (y + 42 * Math.sin(a)) + 'Q' + (x + 29 * Math.cos(r)) + ' ' + (y + 29 * Math.sin(r)) + ' ' + (x + 9 * Math.cos(a + 0.62)) + ' ' + (y + 9 * Math.sin(a + 0.62)) + 'Z', INK, 1.3, q[1]); } s += ci(x, y, 9.5, q[2], INK, 1.3) + ci(x, y, 2.4, INK) + mb(x, 134, q[0], i ? null : 'c2', 14); });
    s += mt(210, 158, 'five petals like a star, and a cone in the middle');
    return [420, 166, s];
  };

  F.thiolgold = function () {
    var s = '', k, b = 22, dx = b * Math.sin(30 * D), dy = b * Math.cos(30 * D); for (k = 0; k < 18; k++) s += ci(18 + (k % 9) * 27 + (k > 8 ? 13.5 : 0), 160 - (k > 8 ? 0 : 0) + (k > 8 ? 21 : 0), 13.5, '#e8b923', '#8a6500', 1.4); for (k = 0; k < 5; k++) { var x = 32 + k * 50, y = 134, P = [[x, y]], j; for (j = 1; j <= 4; j++) P.push([x + (j & 1 ? dx : 0), y - j * dy]); s += pa(poly(P), 'ink', 2.4) + ci(x, y, 10, '#f5e04a', INK, 1.4) + tx(x, y + 5, 'S', { a: 'm', b: 1, c: INK }); }
    s = clip(0, 0, 262, 200, s) + tx(274, 40, 'four carbons', {}) + tx(274, 56, 'and their hydrogens') + tx(274, 126, 'sulfur holds on', { b: 1, c: 'c2' }) + tx(274, 142, 'to the gold', { b: 1, c: 'c2' }) + tx(274, 172, 'gold') + ln(270, 122, 248, 130, 'c2', 1.3);
    return [420, 200, s];
  };

  F.montecarlo = function () {
    var s = '', k, i; for (k = 0; k < 100; k++) s += ci(14 + (k % 10) * 10.4, 34 + Math.floor(k / 10) * 10.4, 2.3, 'c1'); s += bx(6, 26, 110, 110, 'none', S, 1.6) + mb(61, 16, 'a grid', 'c1') + tx(128, 48, '1 direction: 10') + tx(128, 68, '2 directions: 100') + tx(128, 88, '3 directions: 1,000') + tx(128, 118, '20 directions: 10^{20}', { b: 1, c: 'c2' });
    for (k = 0; k < 100; k++) s += ci(302 + rnd(k, 21) * 102, 30 + rnd(k, 34) * 102, 2.3, 'c3'); s += bx(298, 26, 110, 110, 'none', S, 1.6) + mb(353, 16, 'random points', 'c3') + mt(210, 158, 'random points: the error shrinks as 1/√N in any number of directions', null, 12);
    return [420, 166, s];
  };

  F.hippo = function () {
    var s = pa('M26 96C16 58 50 18 112 14C176 8 228 34 236 78C242 104 226 122 200 124C190 138 170 142 150 138C120 146 84 142 70 124C46 122 30 114 26 96Z', '#a9708a', 2, '#f3d3de') + pa('M178 126C190 128 204 126 212 122C222 134 214 152 194 152C176 152 170 138 178 126Z', '#a9708a', 1.8, '#e6bccb') + pa('M150 138C158 152 162 166 162 178H178C178 160 174 146 170 138Z', '#a9708a', 1.8, '#e6bccb') + pa('M46 86C70 76 100 92 128 90C150 88 176 74 196 80', '#c890a6', 1.8) + pa('M70 44C84 58 82 70 74 78M112 24C116 44 126 52 120 74M160 24C158 42 170 52 166 68', '#c890a6', 1.8);
    s += pa('M112 122C140 126 164 116 160 98C156 86 142 90 144 100', '#b8262e', 9) + tx(254, 48, 'the hippocampus', { b: 1, c: 'c2' }) + ln(250, 46, 164, 94, 'c2', 1.4) + tx(254, 64, '(Greek: seahorse)') + tx(254, 98, 'new experiences') + tx(254, 113, 'become memories') + tx(254, 146, 'one in each half') + mt(52, 162, 'front', S) + tx(100, 164, '', {});
    return [420, 184, s];
  };

  F.bosefermi = function () {
    var s = '', one = function (x, t, c) { var r = '', k; for (k = 0; k < 5; k++) r += ln(x, 146 - k * 27, x + 150, 146 - k * 27, S, 2); return r + mb(x + 75, 16, t, c); }, k; s += one(20, 'bosons', 'c2') + one(236, 'fermions', 'c1'); for (k = 0; k < 7; k++) s += ci(35 + k * 20, 136, 9, 'c2'); s += ci(95, 109, 9, 'c2'); for (k = 0; k < 8; k++) { var y = 146 - Math.floor(k / 2) * 27; s += ci(295 + (k & 1) * 32, y - 10, 9, 'l1', 'c1', 2) + ar(295 + (k & 1) * 32, y - 10 + (k & 1 ? -6 : 6), 295 + (k & 1) * 32, y - 10 + (k & 1 ? 6 : -6), 'c1', 2, { z: 6 }); }
    s += mt(95, 168, 'as many as you like in one level', 'c2', 12.5) + mt(311, 168, 'two at most, with opposite spins', 'c1', 12.5);
    return [420, 176, s];
  };

  F.basaltstore = function () {
    var s = bx(0, 0, 250, 176, '#d8c6a4') + bx(0, 0, 250, 22, '#cfe3f2') + bx(0, 60, 250, 24, '#4a4d54') + bx(0, 84, 250, 60, '#6d6f76') + bx(0, 144, 250, 32, '#4a4d54'), k; for (k = 0; k < 44; k++) { var x = 8 + rnd(k, 1) * 234, y = 91 + rnd(k, 2) * 46, near = Math.abs(x - 90) < 64; s += ov(x, y, 5.4, 3.8, near ? '#fff6d8' : '#3a3c42', near ? '#c9a227' : null, 1.2); } s += bx(84, 8, 12, 98, '#c3ccd4', INK, 1.3) + ar(90, 14, 90, 100, '#1c63a5', 3) + ar(98, 112, 138, 118, '#1c63a5', 2.4) + ar(82, 112, 42, 118, '#1c63a5', 2.4) + tx(104, 17, 'CO_2', { b: 1, c: INK }) + tx(156, 77, 'dense basalt', { c: '#ffffff', z: 11.5 }) + bx(0, 0, 250, 176, 'none', S, 1.4);
    s += tx(262, 32, 'about 850 m down', {}) + tx(262, 66, 'Ca, Mg, Fe from the rock', { b: 1, z: 12.5 }) + tx(262, 83, '+ CO_2 and water') + tx(262, 104, '= carbonates', { b: 1, c: 'c2' }) + tx(262, 120, 'white grains in the holes', { c: 'c2', z: 12.5 }) + tx(262, 154, 'as a rock it cannot leak');
    return [424, 176, s];
  };

  F.moderate = function () {
    var P = [[16, 40], [92, 24], [140, 66], [104, 104], [146, 122], [186, 106], [206, 128], [226, 120]], s = bx(60, 4, 180, 158, 'l1', null, 0, 10), k; P.slice(1, 7).forEach(function (p, i) { s += ci(p[0] + [6, 9, -9, 3, 5, 0][i], p[1] + [-9, 4, 5, 10, -9, 10][i], 9, 'paper', 'c1', 1.8) + mb(p[0] + [6, 9, -9, 3, 5, 0][i], p[1] + [-9, 4, 5, 10, -9, 10][i] + 4.4, 'H', 'c1', 11.5); });
    for (k = 0; k < P.length - 1; k++) s += k === P.length - 2 ? ar(P[k][0], P[k][1], 268, 104, 'c2', 1.4) : ar(P[k][0], P[k][1], P[k + 1][0], P[k + 1][1], 'c2', 4.4 - k * 0.55, { z: 11 - k }); s += ci(16, 40, 7, 'c2') + tx(4, 66, 'fast', { b: 1, c: 'c2' }) + tx(66, 156, 'water: about 18 bounces', { c: 'c1' }) + many(20, function (k) { var a = k * 2.4, d = 24 * Math.sqrt((k + 0.5) / 20); return ci(298 + d * Math.cos(a), 98 + d * Math.sin(a), 6, k & 1 ? 'c5' : S); }) + mb(298, 146, 'U-235') + mt(276, 62, 'slow', 'c2') + tx(342, 56, 'slow:', { b: 1 }) + tx(342, 72, 'splits easily') + tx(342, 104, 'fast:', { b: 1 }) + tx(342, 120, 'about 500') + tx(342, 135, 'times less');
    return [430, 166, s];
  };

  F.tracerlines = function () {
    var g = plot({ at: [52, 26, 246, 112], x: [1, 1e5], y: [0, 100], logx: 1, xt: [[1, '1'], [10, '10'], [100, '100'], [1000, '1,000'], [10000, '10^4'], [100000, '10^5']], yt: [0, 50, 100], xl: 'age of the water, years', yl: '% left', yw: 30 }), s = bx(g.X(50), 26, g.X(1000) - g.X(50), 112, 'l2') + g.s, L = function (h, c, w) { var p = [], e; for (e = 0; e <= 5.001; e += 0.05) p.push([Math.pow(10, e), 100 * Math.pow(0.5, Math.pow(10, e) / h)]); return g.p(p, c, w); }; s += L(12.3, 'c1', 2.4) + L(268, 'c2', 3.6) + L(5730, 'c3', 2.4) + mb((g.X(50) + g.X(1000)) / 2, 18, '50 to 1,000', 'c2');
    s += tx(312, 44, 'hydrogen-3: 12 years', { c: 'c1', b: 1, z: 12 }) + tx(312, 60, 'already gone', { c: 'c1' }) + tx(312, 88, 'argon-39: 268 years', { c: 'c2', b: 1, z: 12 }) + tx(312, 104, 'just right', { c: 'c2' }) + tx(312, 132, 'carbon-14: 5,730', { c: 'c3', b: 1, z: 12 }) + tx(312, 148, 'hardly changed yet', { c: 'c3' });
    return [440, 174, s];
  };

  F.excitonpair = function () {
    var s = '', i, j; for (i = 0; i < 9; i++) for (j = 0; j < 6; j++) s += ci(20 + i * 27, 16 + j * 27, 3.4, 'grid'); s += ov(136, 84, 62, 44, 'none', 'c4', 2, 0, '6 4') + ci(74, 84, 15, 'l1', 'c1', 2.4) + mb(74, 90, '−', 'c1', 18) + ci(198, 84, 15, 'paper', 'c2', 2.4, '4 3') + mb(198, 90, '+', 'c2', 18) + ar(92, 84, 118, 84, S, 2.4) + ar(180, 84, 154, 84, S, 2.4) + K.head(142, 40, 0, 'c4', 11) + K.head(130, 128, Math.PI, 'c4', 11) + tx(54, 74, 'electron', { a: 'e', b: 1, c: 'c1' }) + tx(218, 74, 'hole', { b: 1, c: 'c2' });
    s += tx(270, 54, 'electron: −1', { b: 1, c: 'c1' }) + tx(270, 74, 'hole: +1', { b: 1, c: 'c2' }) + ln(270, 84, 372, 84, S, 1.6) + tx(270, 104, 'exciton: 0', { b: 1, z: 15 }) + tx(270, 134, 'it travels as one');
    return [420, 168, s];
  };

  F.benzadd = function () {
    var s = '', a = 27, one = function (x, dbl, d, t, c) { var y = 82, C = [-90, -30, 30, 90, 150, 210].map(function (g) { return [x + a * Math.cos(g * D), y + a * Math.sin(g * D)]; }), r = pa(poly(C) + 'Z', 'ink', 2); dbl.forEach(function (i) { var p = C[i], q = C[(i + 1) % 6], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, n = [(x - mx) / (a * 0.866) * 5, (y - my) / (a * 0.866) * 5]; r += ln(p[0] + (q[0] - p[0]) * 0.14 + n[0], p[1] + (q[1] - p[1]) * 0.14 + n[1], q[0] - (q[0] - p[0]) * 0.14 + n[0], q[1] - (q[1] - p[1]) * 0.14 + n[1], 'ink', 2); }); d.forEach(function (i) { var g = [-90, -30, 30, 90, 150, 210][i] * D; r += ln(x + a * Math.cos(g), y + a * Math.sin(g), x + (a + 14) * Math.cos(g), y + (a + 14) * Math.sin(g), 'c2', 2.2) + mb(x + (a + 23) * Math.cos(g), y + (a + 23) * Math.sin(g) + 4.8, 'D', 'c2', 14); }); return r + mb(x, 160, t, c); };
    /* corners 0 top, 1 and 2 right, 3 bottom, 4 and 5 left */
    s += one(48, [0, 2, 4], [], 'benzene') + ar(86, 82, 122, 82, S, 2.6) + mb(104, 70, '+ 2 D', 'c2') + one(180, [5, 3], [1, 2], 'one double bond gone') + ar(240, 82, 276, 82, S, 2.6) + mb(258, 70, '+ 2 D', 'c2') + one(334, [4], [0, 1, 2, 3], 'cyclohexene', 'c2') + tx(392, 86, '1 left', { c: S, z: 12 });
    return [430, 168, s];
  };

  F.crosslink = function () {
    var s = '', k, r, hex = function (x, y, c) { var p = [], i; for (i = 0; i < 6; i++) p.push([x + 11 * Math.cos((i * 60 + 30) * D), y + 11 * Math.sin((i * 60 + 30) * D)]); return pa(poly(p) + 'Z', c, 1.8, 'l' + c[1]); }; [24, 88, 152].forEach(function (y, r) { s += ln(10, y, 236, y, S, 2); for (k = 0; k < 10; k++) s += hex(20 + k * 23, y, k & 1 ? 'c3' : 'c1'); }); [[1, 0], [5, 0], [9, 0], [3, 1], [7, 1]].forEach(function (q) { var x = 20 + q[0] * 23, y = 24 + q[1] * 64; s += many(2, function (i) { return ci(x, y + 17 + i * 9, 3.6, S); }) + many(2, function (i) { return ci(x, y + 47 - i * 9, 3.6, S); }) + ln(x, y + 28, x, y + 36, 'c2', 5); });
    s += tx(254, 34, 'strands of sugars', { b: 1 }) + tx(254, 64, 'red: the cross-links', { b: 1, c: 'c2' }) + tx(254, 80, 'the enzyme makes them') + tx(254, 114, 'penicillin blocks', { b: 1 }) + tx(254, 130, 'the enzyme: weak wall,') + tx(254, 146, 'the cell bursts');
    return [420, 172, s];
  };

  F.alkcell = function () {
    var s = bx(40, 26, 128, 144, '#b9c0c7', INK, 1.6, 8) + bx(86, 14, 36, 13, '#b9c0c7', INK, 1.6, 3) + bx(48, 36, 112, 122, '#3b3f45') + bx(72, 36, 64, 122, '#efe9da', INK, 1) + bx(78, 36, 52, 122, '#c9d3dc'), k; for (k = 0; k < 70; k++) s += ci(82 + rnd(k, 1) * 44, 42 + rnd(k, 2) * 112, 2.2, '#7a8792'); s += bx(101, 60, 6, 110, '#c9a227', INK, 1) + bx(60, 170, 88, 6, '#b9c0c7', INK, 1.4) + mb(74, 23, '+', 'c2', 15) + mb(104, 190, '−', 'c1', 15);
    s += tx(204, 48, 'manganese dioxide', { b: 1, c: 'c2' }) + tx(204, 64, 'takes electrons: + pole') + ln(200, 50, 150, 60, S, 1.3) + tx(204, 98, 'paper with KOH') + ln(200, 95, 134, 96, S, 1.3) + tx(204, 130, 'zinc powder', { b: 1, c: 'c1' }) + tx(204, 146, 'gives electrons: − pole') + ln(200, 127, 120, 122, S, 1.3) + tx(204, 176, 'a brass pin collects them') + ln(200, 172, 106, 160, S, 1.3);
    return [420, 194, s];
  };

  F.enhloop = function () {
    var s = tx(4, 16, 'stretched out', { b: 1 }) + ln(10, 40, 414, 40, S, 4) + bx(24, 30, 52, 20, 'l2', 'c2', 2, 4) + bx(300, 30, 96, 20, 'l1', 'c1', 2, 4) + mt(50, 66, 'enhancer', 'c2') + mt(348, 66, 'the gene', 'c1') + mt(186, 32, 'thousands of base pairs', S), k; s += tx(4, 98, 'in the cell', { b: 1 });
    s += pa('M110 158H150C120 60 236 60 206 134', S, 4) + pa('M176 158H414', S, 4) + pa('M110 158H176', S, 4).slice(0, 0); s = s.replace(pa('M110 158H150C120 60 236 60 206 134', S, 4), pa('M60 166C96 166 116 150 120 128C126 86 200 78 214 104C222 122 206 132 190 132H150C130 132 134 158 160 158H200', S, 4)) + bx(152, 122, 44, 20, 'l2', 'c2', 2, 4) + bx(236, 148, 96, 20, 'l1', 'c1', 2, 4) + mb(284, 162.5, 'gene', 'c1') + ov(200, 146, 15, 9, 'l3', 'c3', 2) + ov(222, 146, 13, 10, 'l5', 'c5', 2) + ar(240, 138, 268, 138, 'c1', 2.6) + tx(276, 134, 'on', { b: 1, c: 'c1' }) + tx(228, 104, 'the loop brings them together', { c: 'c2' });
    return [420, 178, s];
  };

  F.nanoroll = function () {
    var s = '', a = 13, h = a * Math.sqrt(3), i, j, d = '', R = 38, X0 = 296, f = function (x, y) { return Math.abs(x) < R * Math.PI / 2 ? [X0 + R * Math.sin(x / R), y] : null; }, seg = function (x1, y1, x2, y2) { var A = f(x1, y1), B = f(x2, y2); if (A && B && Math.max(y1, y2) < 152 && Math.min(y1, y2) > 14) d += 'M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + 'L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1); }; s += clip(6, 14, 170, 138, sheet(91, 83, 7, a, 0, 'c1', 2)) + bx(6, 14, 170, 138, 'none', S, 1.4, 4) + ar(188, 83, 232, 83, S, 3) + mt(210, 72, 'roll it');
    for (i = -7; i <= 7; i++) for (j = -7; j <= 7; j++) { var x = i * h + (j & 1) * h / 2, y = 83 + j * 1.5 * a; seg(x, y - a / 2, x, y + a / 2); seg(x, y + a / 2, x + h / 2, y + a); seg(x, y + a / 2, x - h / 2, y + a); } s += pa('M' + (X0 - R) + ' 18V148A' + R + ' 9 0 0 0 ' + (X0 + R) + ' 148V18', S, 1.4, 'l1') + pa(d, 'c1', 2) + ov(X0, 18, R, 9, 'paper', 'c1', 2) + mb(91, 172, 'graphene') + mb(X0, 176, 'nanotube', 'c2') + tx(346, 66, 'one atom') + tx(346, 81, 'thick') + tx(346, 112, 'about 1 nm') + tx(346, 127, 'wide');
    return [420, 184, s];
  };

  /* ------------------------------------------------------------------------------------------- the fifth set */
  function xy(p) { return K.r(p[0]) + ' ' + K.r(p[1]); }

  F.thfwood = function () {
    var s = '', thf = function (x, y, a) { return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')">' + pa(poly([0, 1, 2, 3, 4].map(function (k) { return [x + 7 * Math.cos((90 + k * 72) * D), y - 7 * Math.sin((90 + k * 72) * D)]; })) + 'Z', 'c5', 1.8, 'l5') + ci(x, y - 7, 3, 'c2') + '</g>'; }, h2o = function (x, y, a) { return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')">' + ln(x, y, x - 5, y + 5, 'c1', 1.6) + ln(x, y, x + 5, y + 5, 'c1', 1.6) + ci(x, y, 3.6, 'c1') + '</g>'; }, k;
    s += pa('M54 84C44 60 70 46 90 56C108 40 140 50 138 72C156 86 140 112 118 108C98 124 58 114 54 84Z', '#6d4a2c', 2, '#b98d63') + tx(97, 85, 'lignin', { a: 'm', b: 1, c: INK, z: 14 }); for (k = 0; k < 13; k++) { var a = k * 360 / 13 * D; s += thf(97 + 66 * Math.cos(a), 82 - 50 * Math.sin(a), 90 - k * 360 / 13); }
    [62, 82, 102].forEach(function (y, j) { for (k = 0; k < 7; k++) s += (k ? ln(260 + (k - 1) * 18 + 7, y, 260 + k * 18 - 7, y, 'c3', 2) : '') + pa(poly([0, 1, 2, 3, 4, 5].map(function (i) { return [260 + k * 18 + 7 * Math.cos(i * 60 * D), y - 7 * Math.sin(i * 60 * D)]; })) + 'Z', 'c3', 1.8, 'l3'); });
    for (k = 0; k < 9; k++) s += h2o(250 + k * 16, 40, k * 47) + h2o(250 + k * 16, 122, 180 + k * 53); s += h2o(236, 62, 90) + h2o(236, 84, 70) + h2o(236, 104, 110) + h2o(386, 62, -80) + h2o(386, 84, -90) + h2o(386, 104, -60);
    return [420, 163, s + tx(97, 157, 'THF around the lignin', { a: 'm', b: 1, c: 'c5' }) + tx(312, 157, 'water around the cellulose', { a: 'm', b: 1, c: 'c1' }) + ar(196, 82, 174, 82, S, 2) + ar(204, 82, 226, 82, S, 2)];
  };

  F.thcycle = function () {
    var s = '', L = [['thorium', '232', 'c1'], ['thorium', '233', S], ['protactinium', '233', S], ['uranium', '233', 'c2']]; L.forEach(function (q, k) { var x = 4 + k * 108; s += bx(x, 40, 92, 54, k === 0 ? 'l1' : k === 3 ? 'l2' : 'fill', q[2], k % 3 ? 1.6 : 2.4, 7) + mt(x + 46, 62, q[0], q[2] === S ? null : q[2], 13) + mb(x + 46, 83, q[1], q[2] === S ? null : q[2], 17) + (k ? ar(x - 15, 67, x - 1, 67, 'ink', 2.2, { z: 8 }) : ''); });
    s += mt(104, 28, '+ neutron', 'c1') + mt(212, 28, '− beta') + mt(320, 28, '− beta') + mt(212, 12, '22 minutes', S, 12) + mt(320, 12, '27 days', S, 12);
    return [424, 136, s + mt(50, 114, 'not fissile', 'c1') + mt(50, 130, '14 billion years', S, 12) + mb(374, 114, 'fissile: a fuel', 'c2')];
  };

  F.fuelroad = function () {
    var s = '', L = [['mine', 'ore: under', '1% uranium'], ['mill', 'yellowcake:', '80% oxide'], ['conversion', 'a gas,', 'UF_6'], ['enrichment', '3 to 5%', 'U-235'], ['fuel', 'pellets', 'of UO_2'], ['reactor', 'heat, then', 'electricity']]; L.forEach(function (q, k) { var x = 6 + (k % 3) * 142, y = 8 + Math.floor(k / 3) * 82, hot = k === 1; s += bx(x, y, 122, 62, hot ? 'l5' : 'fill', hot ? 'c5' : S, hot ? 2.8 : 1.6, 7) + mb(x + 61, y + 19, (k + 1) + '  ' + q[0], hot ? 'c5' : null, 14) + mt(x + 61, y + 37, q[1], hot ? 'c5' : null) + mt(x + 61, y + 53, q[2], hot ? 'c5' : null) + (k % 3 < 2 ? ar(x + 124, y + 31, x + 140, y + 31, S, 2.2, { z: 8 }) : ''); });
    return [420, 158, s + pa('M351 72V80H67V86', S, 2) + ar(67, 82, 67, 90, S, 2, { z: 7 })];
  };

  F.ccdred = function () {
    var g = plot({ at: [48, 12, 240, 108], x: [320, 1100], y: [0, 100], xt: [400, 600, 800, 1000], yt: [[0, '0'], [50, '50%'], [100, '100%']], xl: 'wavelength, nm' }), C = ['#5b2a9d', '#3b3fd1', '#2a8fd8', '#27a65a', '#9fc83a', '#f0c030', '#ec832a', '#d9382b', '#a81f1f'], s = '';
    C.forEach(function (c, k) { s += bx(g.X(400 + k * 33.4), g.Y(0) - 7, g.X(434) - g.X(400), 7, c); });
    s += g.s + pa(smooth([[330, 14], [400, 55], [500, 72], [600, 84], [700, 90], [800, 92], [900, 91], [950, 84], [1000, 56], [1050, 18]].map(function (p) { return [g.X(p[0]), g.Y(p[1])]; })), 'c2', 3) + pa(smooth([[330, 30], [400, 66], [500, 82], [600, 86], [700, 78], [800, 55], [900, 28], [1000, 6]].map(function (p) { return [g.X(p[0]), g.Y(p[1])]; })), S, 2, 'none', '6 4');
    return [430, 156, s + tx(296, 34, 'its thick chips', { b: 1, c: 'c2' }) + tx(296, 78, 'dashes: an', { c: S }) + tx(296, 94, 'ordinary thin chip', { c: S }) + tx(296, 122, 'height: share of', {}) + tx(296, 138, 'the light caught', {})];
  };

  F.lens4 = function () {
    var s = pa('M18 78Q110 18 190 28Q246 36 282 78M18 78Q110 138 190 128Q246 120 282 78', 'c5', 2.6) + pa('M18 78Q110 44 178 52Q236 58 282 78M18 78Q110 112 178 104Q236 98 282 78', 'c5', 2) + ov(166, 78, 14, 24, 'l1', 'c1', 2.2) + ci(282, 78, 7, 'c2') + many(8, function (k) { return ln(282 + 9 * Math.cos(k * 45 * D), 78 - 9 * Math.sin(k * 45 * D), 282 + 15 * Math.cos(k * 45 * D), 78 - 15 * Math.sin(k * 45 * D), 'c2', 2); }) + ci(16, 78, 8, 'c3');
    s += tx(4, 136, 'we are here', {}) + ln(18, 90, 26, 122, S, 1.3) + tx(166, 150, 'a galaxy as a lens', { a: 'm', b: 1, c: 'c1' }) + tx(284, 134, 'supernova', { a: 'm', b: 1, c: 'c2' }) + ln(283, 98, 284, 120, 'c2', 1.3) + bx(330, 28, 84, 84, '#15212c', S, 1.4, 6) + ov(372, 70, 10, 14, '#d9b48a') + [[372, 46], [372, 95], [350, 72], [394, 66]].map(function (p) { return ci(p[0], p[1], 4.4, '#ffffff'); }).join('') + mt(372, 130, 'what we see:') + mb(372, 146, 'four images', 'c2');
    return [420, 158, s];
  };

  F.hotside = function () {
    var f = function (t) { return 100 * (1 - 303 / (t + 273.15)); }, g = plot({ at: [48, 12, 230, 114], x: [200, 650], y: [0, 80], xt: [200, 300, 400, 500, 600], yt: [[0, '0'], [40, '40%'], [80, '80%']], xl: 'temperature of the steam, °C' }), s = g.s + g.f(f, 200, 650, S, 2.2, '6 4') + ar(g.X(320), g.Y(33), g.X(494), g.Y(43.6), 'c2', 2.2) + g.dot(320, 33, 'c1', 6) + g.dot(500, 44, 'c2', 7) + tx(g.X(320), g.Y(33) + 19, '33%', { a: 'm', b: 1, c: 'c1', z: 14 }) + tx(g.X(500), g.Y(44) + 20, '44%', { a: 'm', b: 1, c: 'c2', z: 14 });
    return [430, 162, s + tx(288, 36, 'dashes: the limit,', { c: S }) + tx(288, 53, '1 − T_{cold}/T_{hot}', { c: S, z: 13.5 }) + tx(288, 86, 'today’s reactors', { b: 1, c: 'c1' }) + tx(288, 112, 'with supercritical', { b: 1, c: 'c2' }) + tx(288, 128, 'water', { b: 1, c: 'c2' })];
  };

  F.dieselsq = function () {
    var cyl = function (x, top, c, f) { return pa('M' + x + ' 14V140M' + (x + 84) + ' 14V140', 'ink', 4) + ln(x - 2, 14, x + 86, 14, 'ink', 4) + bx(x + 2, 16, 80, top - 16, f) + bx(x + 3, top, 78, 24, 'grid', 'ink', 2, 3) + ln(x + 42, top + 24, x + 42, 152, 'ink', 6); }, s = cyl(30, 110, 'c1', 'l1') + cyl(180, 30, 'c2', 'l2') + many(18, function (k) { return ci(38 + (k % 6) * 13.6, 28 + Math.floor(k / 6) * 28 + (k % 2) * 8, 3, 'c1'); }) + many(18, function (k) { return ci(186 + (k % 9) * 9, 20 + Math.floor(k / 9) * 6, 2.6, 'c2'); });
    s += ar(126, 78, 168, 78, S, 2.6) + pa('M216 6h12v9l-6 5l-6 -5z', 'ink', 1.4, 'c5');
    return [420, 158, s + tx(280, 26, 'fuel sprayed in:', { b: 1, c: 'c5' }) + tx(280, 42, 'it lights by itself', { b: 1, c: 'c5' }) + tx(280, 74, 'one twentieth', {}) + tx(280, 90, 'of the volume') + tx(280, 118, 'over 500 °C', { b: 1, c: 'c2', z: 15 }) + tx(280, 140, 'no spark plug', {})];
  };

  F.co2ladder = function () {
    var Y = function (v) { return 82 - v * 16; }, s = ar(46, 14, 46, 150, 'c2', 3) + mb(24, 20, '+4', null, 13) + mb(24, Y(0) + 5, '0', null, 13) + mb(24, 150, '−4', null, 13); [4, 2, 0, -2, -4].forEach(function (v) { s += ln(40, Y(v), 52, Y(v), 'ink', 1.8); });
    [['CO_2', 4, 74, 'c1'], ['CO', 2, 74], ['HCOOH', 2, 144], ['C_2H_4', -2, 74], ['C_2H_5OH', -2, 144, 'c3'], ['CH_4', -4, 74]].forEach(function (q) { var w = q[0] === 'C_2H_5OH' ? 84 : 58; s += bx(q[2], Y(q[1]) - 13, w, 25, q[3] ? 'l' + q[3][1] : 'fill', q[3] || S, q[3] ? 2.2 : 1.5, 6) + mb(q[2] + w / 2, Y(q[1]) + 5, q[0], q[3], 13.5); });
    return [420, 162, s + tx(262, 28, 'oxidation number', { c: S }) + tx(262, 44, 'of the carbon', { c: S }) + tx(262, 80, 'electrons go in:', {}) + tx(262, 96, 'a reduction', { b: 1, c: 'c2', z: 14 }) + tx(262, 124, 'ethanol, and many', {}) + tx(262, 140, 'side products', { b: 1 })];
  };

  F.hebubble = function () {
    var s = bx(0, 0, 96, 156, 'l5') + bx(96, 0, 210, 156, 'fill'), i, j, B = [[176, 58, 26], [246, 106, 19], [140, 124, 13]]; for (j = 0; j < 11; j++) for (i = 0; i < 14; i++) { var x = 104 + i * 15, y = 8 + j * 14.2; if (!B.some(function (b) { return Math.hypot(x - b[0], y - b[1]) < b[2] + 5; })) s += ci(x, y, 5.6, S); }
    B.forEach(function (b, q) { s += ci(b[0], b[1], b[2], 'l2', 'c2', 2) + many([15, 9, 5][q], function (k) { var a = k * 2.4, r = b[2] * 0.82 * Math.sqrt((k + 0.4) / [15, 9, 5][q]); return ci(b[0] + r * Math.cos(a), b[1] + r * Math.sin(a), 3, 'c2'); }); });
    s += [[18, 40], [30, 84], [14, 126]].map(function (p) { return ci(p[0], p[1], 3.6, 'c2') + ar(p[0] + 8, p[1], p[0] + 60, p[1] + 3, 'c2', 2.2); }).join('') + mb(48, 16, 'plasma', 'c5');
    return [420, 160, s + tx(314, 40, 'tungsten wall', { b: 1 }) + tx(314, 76, 'helium', { b: 1, c: 'c2' }) + tx(314, 92, 'gathers in', { c: 'c2' }) + tx(314, 108, 'bubbles', { c: 'c2' })];
  };

  F.discharge = function () {
    var g = plot({ at: [46, 12, 236, 112], x: [0, 10], y: [0, 1.8], xt: [], yt: [[0, '0'], [0.5, '0.5'], [1, '1.0'], [1.5, '1.5']], xl: 'time in use', yl: 'volts', yw: 30 }), s = g.s + g.f(function (t) { return 1.52 - 0.008 * t - 1.3 * Math.pow(t / 9.7, 40); }, 0, 9.7, S, 2.2, '6 4', 200) + g.p([[0, 1.5], [9.6, 0.75]], 'c2', 3.4);
    return [424, 156, s + tx(292, 44, 'dashes: a battery', { c: S }) + tx(292, 60, 'that stays flat', { c: S }) + tx(292, 92, 'zinc-carbon', { b: 1, c: 'c2', z: 14 }) + tx(292, 110, '(Leclanché): lower', { c: 'c2' }) + tx(292, 126, 'and lower', { c: 'c2' })];
  };

  F.enzhill = function () {
    var s = ar(28, 146, 28, 10, S, 1.6) + ar(28, 146, 290, 146, S, 1.6) + pa('M40 78H78C116 78 112 18 152 18S200 124 236 124H280', S, 2.8, 'none', '7 4') + pa('M40 78H78C108 78 116 56 146 56S196 124 236 124H280', 'c2', 3.6) + ar(152, 22, 152, 52, 'ink', 2.4) + tx(16, 78, 'energy', { a: 'm', r: -90, z: 12 }) + tx(44, 70, 'cellulose', { b: 1 }) + tx(240, 116, 'sugar', { b: 1 });
    return [420, 154, s + tx(300, 36, 'without the enzyme', { c: S }) + tx(300, 72, 'with the enzyme:', { b: 1, c: 'c2' }) + tx(300, 88, 'a lower hill', { b: 1, c: 'c2' }) + tx(300, 122, 'start and finish', {}) + tx(300, 138, 'stay the same', {})];
  };

  F.alpharange = function () {
    var s = '', i, j; for (j = 0; j < 5; j++) for (i = 0; i < 15; i++) { var x = 16 + i * 20 + (j % 2) * 10, y = 24 + j * 22, t = Math.hypot(x - 62, (y - 68) * 1.1) < 54; s += ci(x, y, 9.6, t ? 'l2' : 'fill', t ? 'c2' : S, 1.3) + ci(x, y, 2.6, t ? 'c2' : S); }
    s += ar(58, 40, 100, 34, 'ink', 5, { z: 12 }) + ar(58, 68, 226, 72, 'c1', 3) + ar(58, 100, 330, 104, 'c5', 2.2) + ci(56, 40, 4, 'ink') + ci(56, 68, 4, 'ink') + ci(56, 100, 4, 'ink');
    return [424, 156, s + mb(62, 146, 'tumor', 'c2', 14) + tx(334, 30, 'alpha:', { b: 1 }) + tx(334, 46, 'a few cells') + tx(334, 74, 'beta: farther', { b: 1, c: 'c1', z: 12.5 }) + tx(340, 104, 'gamma:', { b: 1, c: 'c5' }) + tx(340, 120, 'right through', { c: 'c5', z: 12 }) + mt(228, 146, 'healthy cells')];
  };

  F.heatenz = function () {
    var b = function (m, w1, w2) { return function (t) { var d = t - m; return Math.exp(-d * d / (d < 0 ? w1 : w2)); }; }, g = plot({ at: [32, 12, 250, 112], x: [10, 105], y: [0, 1.15], xt: [20, 40, 60, 80, 100], xl: 'temperature, °C', yl: 'speed' }), s = g.s + g.f(b(45, 380, 60), 10, 105, 'c1', 3) + g.f(b(82, 520, 60), 10, 105, 'c2', 3);
    return [424, 158, s + tx(292, 40, 'a common enzyme:', { b: 1, c: 'c1' }) + tx(292, 56, 'fails above 50 °C', { c: 'c1' }) + tx(292, 92, 'from a hot spring:', { b: 1, c: 'c2' }) + tx(292, 108, 'best near 80 °C', { c: 'c2' })];
  };

  F.frack = function () {
    var s = bx(0, 22, 420, 26, '#dfc7a3') + bx(0, 48, 420, 34, '#c9a27a') + bx(0, 82, 420, 66, '#6f6a66') + ln(0, 22, 420, 22, INK, 1.6) + pa('M46 6V98Q46 114 62 114H250', INK, 9) + pa('M46 6V98Q46 114 62 114H250', '#8fc1e6', 5), k;
    [96, 140, 184, 228].forEach(function (x, i) { s += pa('M' + x + ' 109l-5 -9l6 -7l-4 -9M' + x + ' 119l5 8l-6 7l4 9M' + (x + 1) + ' 100l9 -7', '#8fc1e6', 3) + [[-3, 100], [1, 92], [3, 127], [-1, 135]].map(function (p) { return ci(x + p[0], p[1], 2.4, '#f2d27c'); }).join(''); }); s += ar(46, 14, 46, 74, INK, 2.4);
    return [420, 152, s + tx(58, 16, 'water at high pressure', { b: 1, c: 'c1' }) + tx(410, 70, 'rock above', { a: 'e', c: INK }) + tx(410, 104, 'shale with gas', { a: 'e', b: 1, c: '#ffffff' }) + tx(410, 124, 'sand holds', { a: 'e', c: '#f2d27c' }) + tx(410, 140, 'the cracks open', { a: 'e', c: '#f2d27c' })];
  };

  F.pvshare = function () {
    var s = '', i; for (i = 0; i < 100; i++) { var x = 14 + (i % 20) * 19.6, y = 16 + Math.floor(i / 20) * 19.6, o = i > 94; s += bx(x, y, 17, 17, o ? 'c5' : 'c1', null, 0, 2) + ln(x + 8.5, y, x + 8.5, y + 17, 'paper', 1) + ln(x, y + 8.5, x + 17, y + 8.5, 'paper', 1); }
    return [420, 158, s + tx(14, 138, 'silicon: more than nine in ten', { b: 1, c: 'c1', z: 14 }) + tx(406, 138, 'all others', { a: 'e', b: 1, c: 'c5', z: 14 }) + tx(14, 154, 'of 100 solar panels sold', { c: S, z: 12 })];
  };

  F.pionquarks = function () {
    var q = function (x, y, t, anti, c, ch) { return ci(x, y, 17, 'l' + c[1], c, 2.2) + mb(x, y + 6, t, c, 17) + (anti ? ln(x - 5, y - 9, x + 5, y - 9, c, 1.8) : '') + mt(x, y + 34, ch, null, 12.5); }, s = '';
    [['π^+', 70, ['u', 0, 'c1', '+2/3'], ['d', 1, 'c2', '+1/3']], ['π^−', 210, ['d', 0, 'c2', '−1/3'], ['u', 1, 'c1', '−2/3']], ['π^0', 350, ['u', 0, 'c1', '+2/3'], ['u', 1, 'c1', '−2/3']]].forEach(function (p) { s += ov(p[1], 66, 58, 40, 'fill', S, 1.6) + q(p[1] - 23, 62, p[2][0], p[2][1], p[2][2], p[2][3]) + q(p[1] + 23, 62, p[3][0], p[3][1], p[3][2], p[3][3]) + mb(p[1], 18, p[0], null, 18); });
    return [420, 146, s + mt(70, 126, 'charge +1') + mt(210, 126, 'charge −1') + mt(350, 126, 'charge 0') + mt(350, 142, 'mixed with d and anti-d', null, 12) + mt(140, 142, 'a line above: the antiquark', S, 12)];
  };

  F.ablate = function () {
    var s = bx(0, 0, 110, 154, 'l2') + bx(110, 0, 44, 154, '#2a2623') + bx(154, 0, 96, 154, '#a88a63') + bx(250, 0, 24, 154, '#c3ccd5'), k; for (k = 0; k < 16; k++) if (k < 5 || k > 9) s += ln(158 + (k * 29) % 80, 8 + k * 9.2, 168 + (k * 29) % 80, 4 + k * 9.2, '#5d4a33', 1.2);
    [18, 56, 96, 134].forEach(function (y, i) { s += ar(8, y, 92, y, 'c2', 4); }); [[98, 32], [90, 76], [100, 114], [84, 44], [78, 92], [94, 146], [70, 120]].forEach(function (p, i) { s += pa('M' + p[0] + ' ' + p[1] + 'l6 -4l4 5l-5 5z', 'none', 0, '#2a2623'); });
    return [420, 158, s + tx(132, 82, 'char', { a: 'm', b: 1, c: '#ffffff' }) + tx(202, 72, 'carbon fiber', { a: 'm', b: 1, c: INK, z: 12.5 }) + tx(202, 88, 'and resin', { a: 'm', b: 1, c: INK, z: 12.5 }) + tx(284, 32, 'outside: over', { c: 'c2', b: 1 }) + tx(284, 48, '1,500 °C', { c: 'c2', b: 1 }) + tx(284, 78, 'char wears away', {}) + tx(284, 94, 'and takes the heat', {}) + tx(284, 126, 'the wall stays cool', { b: 1, c: 'c1' })];
  };

  F.workfn = function () {
    var s = '', one = function (x, h, t, c, n) { var y0 = 124, q = bx(x, y0 - 24, 92, 48, 'l5', 'c5', 2) + ln(x + 92, y0 - 24, x + 92, y0 - 24 - h, c, 3) + ln(x + 92, y0 - 24 - h, x + 176, y0 - 24 - h, c, 3) + many(7, function (k) { return ci(x + 10 + k * 12, y0 - 12 + (k % 2) * 12, 3.6, 'c1'); }) + ar(x + 74, y0 - 26, x + 74, y0 - 24 - h + 2, 'ink', 2, { both: 1, z: 7 }) + mb(x + 100, 14, t, c, 14); return q + many(n, function (k) { return qa(x + 86 - k * 14, y0 - 27, x + 92 + k * 6, y0 - 44 - h - k * 5, x + 111 + k * 24, y0 - 32 - h, 'c1', 1.8, { z: 7 }) + ci(x + 115 + k * 24, y0 - 29 - h, 3.8, 'c1'); }); };
    s += one(10, 62, 'bare gold', null, 1) + one(226, 34, 'with diamond', 'c2', 3);
    return [420, 170, s + tx(116, 78, 'about 5 eV', {}) + tx(332, 92, 'a lower step', { b: 1, c: 'c2' }) + mt(56, 164, 'electrons in gold') + mt(320, 164, 'many more get out', 'c2')];
  };

  F.spall = function () {
    var s = '', nuc = function (x, y, n, R, a) { return many(n, function (k) { var r = R * Math.sqrt((k + 0.5) / n), t = k * 2.39996; return ci(x + r * Math.cos(t), y + r * Math.sin(t), a, (k * 7) % 5 < 2 ? 'c2' : 'grid', 'paper', 1); }); };
    s += ci(14, 80, 6.5, 'c2') + ar(26, 80, 92, 80, 'c2', 3.4, { z: 11 }) + tx(4, 58, 'fast proton', { b: 1, c: 'c2' }) + nuc(146, 80, 60, 40, 5.6);
    [[56, 24], [30, 36], [10, 26], [-10, 38], [-30, 28], [-56, 24], [84, 22], [-84, 22]].forEach(function (q) { var a = q[0] * D, u = Math.cos(a), v = Math.sin(a), x = 146 + 47 * u, y = 80 - 47 * v, L = q[1] * 0.8; s += ar(x, y, x + L * u, y - L * v, 'c1', 2, { z: 7 }) + ci(x + (L + 7) * u, y - (L + 7) * v, 5.6, 'grid', 'c1', 1.6); });
    return [420, 162, s + tx(262, 54, '20 to 30 neutrons', { b: 1, c: 'c1', z: 14 }) + tx(262, 72, 'from each proton', {}) + tx(262, 106, 'target: liquid mercury', {}) + tx(262, 122, 'no chain reaction', {})];
  };

  F.perov = function () {
    var u = 58, X = 48, Y = 24, s = '', i, j; for (j = 0; j < 2; j++) for (i = 0; i < 3; i++) { var x = X + i * u + u / 2, y = Y + j * u + u / 2; s += pa(poly([[x, y - u / 2], [x + u / 2, y], [x, y + u / 2], [x - u / 2, y]]) + 'Z', 'c1', 2, 'l1'); }
    for (j = 0; j < 3; j++) for (i = 0; i < 4; i++) s += ci(X + i * u, Y + j * u, 12, 'l3', 'c3', 2.2); for (j = 0; j < 2; j++) for (i = 0; i < 3; i++) { x = X + i * u + u / 2; y = Y + j * u + u / 2; s += ci(x, y, 7, 'c1'); }
    for (j = 0; j < 3; j++) for (i = 0; i < 3; i++) s += ci(X + i * u + u / 2, Y + j * u, 5.4, 'c2'); for (j = 0; j < 2; j++) for (i = 0; i < 4; i++) s += ci(X + i * u, Y + j * u + u / 2, 5.4, 'c2');
    return [420, 164, s + ci(262, 34, 11, 'l3', 'c3', 2.2) + tx(282, 39, 'calcium', { b: 1, c: 'c3' }) + ci(262, 62, 7, 'c1') + tx(282, 67, 'titanium', { b: 1, c: 'c1' }) + ci(262, 88, 5.4, 'c2') + tx(282, 93, 'oxygen, at corners', { b: 1, c: 'c2' }) + tx(252, 126, 'in a solar cell: lead and', {}) + tx(252, 142, 'iodine, in the same places', {})];
  };

  F.scco2 = function () {
    var g = plot({ at: [54, 12, 236, 122], x: [-90, 90], y: [1, 1000], logy: 1, xt: [[-57, '−57'], [31, '31'], [80, '80']], yt: [[1, '1'], [10, '10'], [73, '73'], [1000, '1,000']], grid: false, xl: 'temperature, °C', yl: 'atmospheres', yw: 38 }), P = function (p) { return [g.X(p[0]), g.Y(p[1])]; }, s = bx(g.X(31), g.Y(1000), g.X(90) - g.X(31), g.Y(73) - g.Y(1000), 'l2') + g.s;
    s += pa(smooth([[-78.5, 1], [-68, 2.4], [-56.6, 5.1]].map(P)), 'ink', 2.6) + pa(smooth([[-56.6, 5.1], [-30, 14], [0, 34.4], [31, 72.8]].map(P)), 'ink', 2.6) + pa(poly([5.1, 20, 60, 120, 200, 320, 500, 740, 1000].map(function (p) { return P([-56.6 + (p - 5.1) / 48, p]); })), 'ink', 2.6) + pa(poly([[31, 1000], [31, 72.8], [90, 72.8]].map(P)), 'c2', 1.8, 'none', '5 4') + g.dot(31, 72.8, 'c2', 6);
    return [420, 172, s + tx(g.X(-86), g.Y(60), 'solid', { b: 1 }) + tx(g.X(-34), g.Y(150), 'liquid', { b: 1 }) + tx(g.X(24), g.Y(6), 'gas', { b: 1 }) + mb(g.X(61), g.Y(330), 'super-', 'c2') + mb(g.X(61), g.Y(330) + 15, 'critical', 'c2') + tx(302, 58, 'the critical point:', { b: 1, c: 'c2' }) + tx(302, 76, '31 °C and', {}) + tx(302, 92, '73 atmospheres', {})];
  };

  F.lightlight = function () {
    var w = function (x1, y1, x2, y2, c) { var L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) / D; return '<g transform="translate(' + x1 + ' ' + y1 + ') rotate(' + K.r(a) + ')">' + pa(wave(0, L, 0, 5, 13), c, 2.6) + '</g>'; }, s = w(36, 22, 150, 52, 'c5') + w(36, 138, 150, 108, 'c5') + w(222, 52, 336, 22, 'c1') + w(222, 108, 336, 138, 'c1') + bx(150, 52, 72, 56, 'l2', 'c2', 3) + ar(178, 52, 192, 52, 'c2', 3, { z: 11 }) + ar(222, 74, 222, 88, 'c2', 3, { z: 11 }) + ar(194, 108, 180, 108, 'c2', 3, { z: 11 }) + ar(150, 86, 150, 72, 'c2', 3, { z: 11 }) + [[150, 52], [222, 52], [150, 108], [222, 108]].map(function (p) { return ci(p[0], p[1], 4.4, 'ink'); }).join('');
    return [420, 160, s + tx(8, 84, 'two photons', { b: 1, c: 'c5' }) + tx(342, 84, 'two photons', { b: 1, c: 'c1', a: 's' }).replace('x="342"', 'x="320"') + mt(186, 36, 'charged particles', 'c2') + mt(186, 132, 'for a moment', 'c2')];
  };

  F.nervepain = function () {
    var s = '', row = function (y, ok) { var c = ok ? 'c3' : 'c2', q = pa('M30 ' + (y + 20) + 'q-14 -12 -4 -26q2 8 8 8q-4 -14 8 -24q-2 12 8 20q8 10 -4 22z', 'c5', 1.6, 'l5') + pa('M62 ' + (y - 8) + 'h26q8 0 8 8v10q0 8 -8 8h-26M62 ' + (y - 8) + 'q-6 0 -6 4q0 5 6 5M62 ' + (y + 1) + 'q-6 0 -6 4q0 5 6 5M62 ' + (y + 10) + 'q-6 0 -6 4q0 4 6 4', 'ink', 2, 'fill'); q += ok ? pa('M96 ' + y + 'C150 ' + (y - 18) + ' 190 ' + (y + 18) + ' 254 ' + y, c, 4) + [130, 168, 206].map(function (x) { return ar(x, y - 17, x + 24, y - 17, c, 2.2); }).join('') : pa('M96 ' + y + 'C118 ' + (y - 8) + ' 132 ' + (y - 8) + ' 146 ' + (y - 6), c, 4) + pa('M196 ' + (y + 5) + 'C216 ' + (y + 6) + ' 236 ' + (y + 5) + ' 254 ' + y, S, 4, 'none', '5 5') + pa('M158 ' + (y - 10) + 'l22 20M180 ' + (y - 10) + 'l-22 20', c, 3); return q + ov(280, y, 24, 19, 'l1', 'c1', 2) + pa('M268 ' + (y - 8) + 'q8 6 2 14M282 ' + (y - 16) + 'q-4 14 6 18M294 ' + (y - 8) + 'q-8 4 -2 12', 'c1', 1.6); };
    s += row(40, 1) + row(118, 0);
    return [424, 156, s + tx(312, 36, 'pain:', { b: 1, c: 'c3' }) + tx(312, 52, 'pull away', { c: 'c3' }) + tx(312, 114, 'no pain:', { b: 1, c: 'c2' }) + tx(312, 130, 'injured, unnoticed', { c: 'c2', z: 12 }) + mt(170, 152, 'nerve destroyed', 'c2')];
  };

  F.nagraph = function () {
    var s = '', lay = function (x) { return [30, 62, 94, 126].map(function (y) { return ln(x, y, x + 132, y, 'ink', 3) + many(9, function (k) { return ci(x + 6 + k * 15, y, 3, 'ink'); }); }).join(''); }; s += lay(14) + lay(232); [46, 78, 110].forEach(function (y, j) { for (var k = 0; k < 5; k++) s += ci(28 + k * 26 + (j % 2) * 8, y, 7.6, 'l1', 'c1', 2.2); });
    [[384, 40], [396, 66], [382, 92], [398, 118], [216, 78]].forEach(function (p) { s += ci(p[0], p[1], 10.2, 'l2', 'c2', 2.2); }); s += ar(374, 78, 368, 78, 'c2', 0.1).replace(/<(path|line)[^>]*>/g, '');
    return [420, 164, s + mb(80, 16, 'lithium: 76 pm', 'c1') + mb(298, 16, 'sodium: 102 pm', 'c2') + mt(80, 150, 'one for every six carbons') + mt(298, 150, 'hardly any go in')];
  };

  F.npkbag = function () {
    var s = pa('M18 22Q66 12 114 22L118 142Q66 152 14 142Z', 'ink', 2.2, 'l5') + ln(20, 32, 112, 32, 'c5', 2) + tx(66, 62, 'fertilizer', { a: 'm' }) + mb(66, 98, '10-5-5', null, 22) + mt(66, 122, 'N  P  K', 'c5', 15);
    [['N', 'nitrogen', 'proteins, chlorophyll', 'c3'], ['P', 'phosphorus', 'DNA and ATP', 'c2'], ['K', 'potassium', 'the balance of water', 'c1']].forEach(function (q, k) { var y = 34 + k * 48; s += ci(166, y, 19, 'l' + q[3][1], q[3], 2.4) + mb(166, y + 6, q[0], q[3], 18) + tx(196, y - 2, q[1], { b: 1, c: q[3], z: 14 }) + tx(196, y + 15, q[2]); });
    s += pa('M380 146V74', 'c3', 3.4) + pa('M380 110C356 108 346 94 346 82C366 82 378 92 380 110ZM380 96C404 94 414 80 414 68C394 68 382 78 380 96Z', 'c3', 1.8, 'l3') + pa('M380 146l-14 10M380 146l2 12M380 146l16 9', 'c5', 2.2) + ln(344, 146, 416, 146, S, 2);
    return [424, 160, s];
  };

  F.yukawa = function () {
    var s = ci(96, 76, 40, 'l2', 'c2', 2.6) + mb(96, 82, 'proton', 'c2', 15) + ci(304, 76, 40, 'l2', 'c2', 2.6) + mb(304, 82, 'proton', 'c2', 15) + pa('M140 66Q200 44 260 66', 'c1', 2.4, 'none', '6 4') + pa('M140 88Q200 110 260 88', 'c1', 2.4, 'none', '6 4') + ci(200, 77, 16, 'l1', 'c1', 2.4) + mb(200, 83, 'π^0', 'c1', 15) + ar(26, 76, 50, 76, 'c3', 3.4) + ar(374, 76, 350, 76, 'c3', 3.4);
    return [400, 158, s + mt(200, 34, 'a neutral pion goes across') + ln(96, 130, 304, 130, S, 1.6) + ln(96, 124, 96, 136, S, 1.6) + ln(304, 124, 304, 136, S, 1.6) + mt(200, 150, 'about 1.5 femtometers')];
  };

  F.semet = function () {
    var one = function (y, t, c, r) { return tx(10, y + 5, 'protein', { c: S }) + ln(62, y, 84, y, 'ink', 2.2) + tx(88, y + 5, 'CH_2', { z: 15 }) + ln(120, y, 138, y, 'ink', 2.2) + ci(156, y, r, 'l' + c[1], c, 2.6) + mb(156, y + 6, t, c, 16) + ln(156 + r, y, 192, y, 'ink', 2.2) + tx(196, y + 5, 'CH_3', { z: 15 }); }, s = one(40, 'S', 'c5', 16) + one(112, 'Se', 'c2', 19) + ar(156, 60, 156, 88, S, 2.4);
    [['O', 8], ['S', 16], ['Se', 34]].forEach(function (q, k) { var c = k === 1 ? 'c5' : k === 2 ? 'c2' : S; s += bx(272, 14 + k * 40, 44, 38, k ? 'l' + c[1] : 'fill', c, k ? 2.4 : 1.5, 3) + mb(297, 43 + k * 40, q[0], k ? c : null, 16) + tx(276, 26 + k * 40, q[1], { z: 10 }); });
    return [420, 152, s + tx(326, 38, 'one group,', {}) + tx(326, 54, 'the same bonds', { z: 12 }) + tx(328, 104, '34 electrons:', { b: 1, c: 'c2' }) + tx(328, 120, 'stands out', { c: 'c2' }) + tx(328, 136, 'in X-rays', { c: 'c2' })];
  };

  F.iodine2 = function () {
    var X = function (y) { return 104 + 25.5 * (Math.log(y / 0.01) / Math.LN10); }, s = ''; [[0.01, ''], [1, 'a year'], [1e3, 'thousand'], [1e6, 'million'], [1e9, 'billion']].forEach(function (q) { s += ln(X(q[0]), 14, X(q[0]), 104, 'grid', 1.4) + mt(X(q[0]), 120, q[1], null, 12); });
    [['iodine-131', 8.02 / 365.25, 'c5', '8 days'], ['iodine-129', 1.57e7, 'c2', '16 million years']].forEach(function (q, k) { var y = 20 + k * 42; s += tx(96, y + 21, q[0], { a: 'e', b: 1, c: q[2], z: 14 }) + bx(X(0.01), y, X(q[1]) - X(0.01), 30, q[2], null, 0, 2) + (k ? mb((X(0.01) + X(q[1])) / 2, y + 20, q[3], 'paper', 14) : tx(X(q[1]) + 8, y + 20, q[3], { b: 1, c: q[2], z: 14 })); });
    return [424, 156, s + mt(232, 138, 'half-life, years', S, 12) + mt(212, 154, 'the thyroid takes up both')];
  };

  F.corefe = function () {
    var s = ci(96, 84, 76, '#c9a27a', INK, 1.6) + ci(96, 84, 41.5, '#e8743c', INK, 1.4) + ci(96, 84, 14.6, '#fbe7a8', INK, 1.2) + [[60, 34], [140, 40], [42, 104], [146, 122]].map(function (p) { var d = Math.hypot(96 - p[0], 84 - p[1]), u = (96 - p[0]) / d, v = (84 - p[1]) / d; return ar(p[0], p[1], p[0] + 20 * u, p[1] + 20 * v, INK, 2.4); }).join(''), x = 206;
    [['iron', 85, '#e8743c'], ['', 5, '#8d99a5'], ['', 10, '#e9d9a8']].forEach(function (q) { s += bx(x, 58, q[1] * 2, 36, q[2], INK, 1.3) + (q[0] ? tx(x + q[1], 82, 'iron: 85%', { a: 'm', b: 1, c: INK, z: 16 }) : ''); x += q[1] * 2; });
    return [424, 174, s + tx(206, 48, 'the core, by mass', {}) + tx(376, 112, 'nickel: 5%', { a: 'm', z: 12 }) + tx(384, 128, 'lighter: 10%', { a: 'm', z: 12 }) + tx(206, 150, 'arrows: heavy metal sank', {}) + tx(206, 166, 'when Earth was molten', {})];
  };

  F.activ4 = function () {
    var s = '', L = [['sigmoid', function (x) { return 1 / (1 + Math.exp(-5 * x)); }], ['linear', function (x) { return 0.5 + x * 0.4; }], ['step', null], ['exponential', function (x) { return Math.exp((x - 1) * 1.9); }]]; L.forEach(function (q, k) { var x0 = 14 + k * 103, hot = k === 2, X = function (v) { return x0 + 42 + v * 38; }, Y = function (v) { return 102 - v * 66; }, p = [], v; s += bx(x0, 16, 84, 100, hot ? 'l2' : 'fill', hot ? 'c2' : S, hot ? 2.6 : 1.4, 5) + ln(x0 + 4, Y(0), x0 + 80, Y(0), S, 1.3) + ln(X(0), 22, X(0), 110, S, 1.3, '3 3'); if (q[1]) for (v = -1; v <= 1.001; v += 0.05) p.push([X(v), Y(q[1](v))]); else p = [[X(-1), Y(0)], [X(0), Y(0)], [X(0), Y(1)], [X(1), Y(1)]]; s += pa(poly(p), hot ? 'c2' : 'c1', hot ? 3.6 : 2.6) + mb(x0 + 42, 135, q[0], hot ? 'c2' : null, 13.5); });
    return [424, 158, s + mt(262, 153, 'none, then all', 'c2') + mt(118, 153, 'dashes: the threshold', S, 12)];
  };

  F.metadip = function () {
    var s = pa('M14 24C44 30 62 82 96 82S136 40 160 40S214 138 256 138S316 60 330 30', 'ink', 3) + ci(96, 70, 11, 'l2', 'c2', 2.6) + ci(256, 126, 11, 'l3', 'c3', 2.2) + ln(96, 82, 176, 82, 'c2', 1.5, '4 3') + ar(160, 80, 160, 44, 'c2', 2.2, { both: 1, z: 7 }) + mt(170, 26, 'the barrier', 'c2');
    return [430, 160, s + mb(84, 108, 'metastable', 'c2', 14) + mt(84, 124, 'diamond') + tx(344, 100, 'stable:', { b: 1, c: 'c3', z: 14 }) + tx(344, 117, 'the lowest', { c: 'c3' }) + tx(344, 133, 'graphite') + ar(340, 122, 276, 128, S, 1.4)];
  };

  F.cnot = function () {
    var s = ln(76, 46, 190, 46, 'ink', 2.4) + ln(76, 106, 190, 106, 'ink', 2.4) + ln(133, 46, 133, 121, 'ink', 2.4) + ci(133, 46, 6, 'ink') + ci(133, 106, 15, 'none', 'ink', 2.4) + ln(118, 106, 148, 106, 'ink', 2.4) + tx(68, 51, 'control', { a: 'e' }) + tx(68, 111, 'target', { a: 'e' });
    s += mb(256, 22, 'before') + mb(346, 22, 'after') + ln(214, 30, 396, 30, S, 1.5); [['0 0', '0 0'], ['0 1', '0 1'], ['1 0', '1 1'], ['1 1', '1 0']].forEach(function (q, k) { var y = 50 + k * 26, hot = k === 1; s += (hot ? bx(214, y - 18, 182, 25, 'l2', 'c2', 2, 5) : '') + mt(256, y, '|' + q[0].replace(' ', '') + '⟩', hot ? 'c2' : null, 16) + ar(286, y - 5, 314, y - 5, S, 1.8, { z: 7 }) + mt(346, y, '|' + q[1].replace(' ', '') + '⟩', hot ? 'c2' : null, 16); });
    return [420, 154, s + tx(214, 148, 'first the control, then the target', { c: S, z: 12 })];
  };

  F.tof = function () {
    var s = bx(12, 34, 12, 68, 'grid', 'ink', 1.6) + pa('M58 26V110', 'ink', 2, 'none', '5 5') + bx(58, 26, 262, 84, 'fill', S, 1.4) + bx(320, 26, 12, 84, 'c3') + ar(40, 6, 28, 48, 'c2', 2.6) + tx(46, 14, 'laser', { b: 1, c: 'c2' });
    [[270, 46, 6, 'c1'], [196, 68, 10, 'c5'], [128, 92, 14, 'c2']].forEach(function (q) { s += ln(74, q[1], q[0] - q[2] - 4, q[1], q[3], 1.6, '4 4') + ci(q[0], q[1], q[2], 'l' + q[3][1], q[3], 2.4) + tx(q[0], q[1] + 4.5, '+', { a: 'm', b: 1, c: q[3], z: 13 }); });
    return [424, 156, s + tx(284, 50, 'light', { c: 'c1', b: 1 }) + tx(148, 97, 'heavy', { c: 'c2', b: 1 }) + tx(340, 62, 'detector', { b: 1, c: 'c3' }) + tx(340, 78, 'and clock', { c: 'c3' }) + mt(190, 132, 'the same energy: ½mv^2') + mb(190, 151, 'time of flight gives the mass', null)];
  };

  F.pcacloud = function () {
    var a = 28 * D, C = [146, 82], s = ''; s += many(70, function (k) { var g = function (i) { return (rnd(k, i) + rnd(k, i + 1) + rnd(k, i + 2) + rnd(k, i + 3) - 2) * 1.2; }, u = g(1) * 92, v = g(7) * 20; return ci(C[0] + u * Math.cos(a) - v * Math.sin(a), C[1] - u * Math.sin(a) - v * Math.cos(a), 3.4, 'c1'); });
    s += ar(C[0] - 118 * Math.cos(a), C[1] + 118 * Math.sin(a), C[0] + 128 * Math.cos(a), C[1] - 128 * Math.sin(a), 'c2', 3.4) + ar(C[0] + 40 * Math.sin(a), C[1] + 40 * Math.cos(a), C[0] - 52 * Math.sin(a), C[1] - 52 * Math.cos(a), 'c5', 2.6);
    return [424, 164, s + tx(268, 32, 'first axis: along', { b: 1, c: 'c2', z: 14 }) + tx(268, 49, 'the length', { b: 1, c: 'c2', z: 14 }) + tx(268, 82, 'second axis: across,', { c: 'c5', b: 1 }) + tx(268, 98, 'at right angles', { c: 'c5', b: 1 }) + tx(268, 132, 'keep only the first:', {}) + tx(268, 148, 'little is lost', {})];
  };

  F.wavescale = function () {
    var X = function (v) { return 24 + 372 * (Math.log(v / 0.001) / Math.log(1e6)); }, s = ln(24, 84, 396, 84, 'ink', 2.2); [[0.001, '0.001'], [0.01, '0.01'], [0.1, '0.1'], [1, '1'], [10, '10'], [100, '100'], [1000, '1,000']].forEach(function (q) { s += ln(X(q[0]), 78, X(q[0]), 90, 'ink', 1.8) + mt(X(q[0]), 106, q[1], null, 12); });
    [[0.0037, 'electrons', 'c2', 50], [0.154, 'X-rays', 'c1', 50], [500, 'light', 'c5', 50]].forEach(function (q) { s += ar(X(q[0]), 56, X(q[0]), 78, q[2], 3, { z: 9 }) + mb(X(q[0]), q[3], q[1], q[2], 14); });
    return [420, 150, s + ar(X(0.0037), 24, X(0.154), 24, S, 1.8, { both: 1 }) + mt((X(0.0037) + X(0.154)) / 2, 16, 'about 1 to 40') + bx(X(0.15), 112, X(0.4) - X(0.15), 9, 'c3', null, 0, 3) + mt(X(0.25), 138, 'between atoms', 'c3') + tx(396, 138, 'nanometers', { a: 'e', c: S, z: 12 })];
  };

  F.hamsum = function () {
    var A = [70, 84], B = [150, 84], e = [96, 40], f = [128, 124], s = [[A, e], [B, e], [A, f], [B, f]].map(function (q) { return ln(q[0][0], q[0][1], q[1][0], q[1][1], 'c1', 1.8, '4 3'); }).join('') + ln(A[0], A[1], B[0], B[1], S, 1.6, '2 4') + ln(e[0], e[1], f[0], f[1], S, 1.6, '2 4') + ci(A[0], A[1], 13, 'l2', 'c2', 2.2) + mb(A[0], A[1] + 5, '+', 'c2', 15) + ci(B[0], B[1], 13, 'l2', 'c2', 2.2) + mb(B[0], B[1] + 5, '+', 'c2', 15) + ci(e[0], e[1], 7, 'c1') + ci(f[0], f[1], 7, 'c1') + ar(e[0] - 9, e[1] - 4, e[0] - 34, e[1] - 16, 'c5', 2.6) + ar(f[0] + 9, f[1] + 4, f[0] + 36, f[1] + 14, 'c5', 2.6);
    return [424, 160, s + mt(332, 34, 'Ĥ  =  T  +  V', null, 20) + tx(222, 66, 'T: the motion, kinetic energy', { c: 'c5', b: 1 }) + tx(222, 86, 'V: pushes and pulls, potential', { c: 'c1', b: 1 }) + mt(332, 122, 'Ĥψ = Eψ', null, 20) + mt(332, 144, 'E: the total energy')];
  };

  F.termol = function () {
    var b = function (x, y, c, t) { return ci(x, y, 13, 'l' + c[1], c, 2.2) + mb(x, y + 5, t, c); }, s = bx(8, 10, 196, 112, 'none', S, 1.4, 8) + bx(216, 10, 196, 112, 'none', S, 1.4, 8);
    s += b(56, 66, 'c1', 'A') + ar(72, 66, 88, 66, 'c1', 2.6) + b(156, 66, 'c2', 'B') + ar(140, 66, 124, 66, 'c2', 2.6) + pa('M106 48l4 9M98 54l5 5M116 52l-3 7', 'c5', 2.2);
    s += b(256, 86, 'c1', 'A') + ar(271, 81, 292, 75, 'c1', 2.6) + b(372, 86, 'c2', 'B') + ar(357, 81, 336, 75, 'c2', 2.6) + b(314, 32, 'c3', 'C') + ar(314, 48, 314, 62, 'c3', 2.6) + ci(314, 74, 5, 'none', 'c5', 2.2);
    return [420, 164, s + mb(106, 142, 'two at a time: often', null, 14) + mt(106, 159, 'billions of times a second') + mb(314, 142, 'three at once: rare', 'c2', 14) + mt(314, 159, 'all within one tiny moment')];
  };

  F.racegw = function () {
    var s = ci(34, 68, 9, 'l1', 'c1', 2.2) + ci(50, 78, 9, 'l1', 'c1', 2.2) + ci(384, 73, 16, 'l3', 'c3', 2.4) + mt(384, 108, 'Earth') + mt(42, 108, 'merger') + pa(wave(74, 340, 48, 8, 38), 'c1', 2.8) + ar(338, 48, 356, 48, 'c1', 2.8) + pa(wave(74, 334, 98, 6, 11), 'c5', 2.6) + ar(334, 98, 352, 98, 'c5', 2.6);
    return [424, 158, s + mb(210, 28, 'gravitational waves', 'c1') + mb(210, 84, 'light', 'c5').replace(/y="84"/, 'y="80"') + ar(74, 124, 350, 124, S, 1.8, { both: 1 }) + mt(212, 142, '130 million years on the way, 1.7 seconds apart') ];
  };

  F.keplog = function () {
    var g = plot({ at: [54, 12, 236, 118], x: [0.3, 300], y: [0.1, 5000], logx: 1, logy: 1, xt: [1, 10, 100], yt: [[1, '1'], [10, '10'], [100, '100'], [1000, '1,000']], xl: 'average distance, AU', yl: 'years', yw: 38 }), s = g.s + g.f(function (a) { return Math.pow(a, 1.5); }, 0.3, 285, S, 2); [[0.387, 'c1'], [0.723, 'c1'], [1, 'c1', 'Earth'], [1.524, 'c1'], [5.2, 'c1', 'Jupiter'], [9.54, 'c1'], [19.2, 'c1'], [30.07, 'c1', 'Neptune']].forEach(function (p) { s += g.dot(p[0], Math.pow(p[0], 1.5), 'c1', 4.4) + (p[2] ? tx(g.X(p[0]) + 8, g.Y(Math.pow(p[0], 1.5)) + 9, p[2], { z: 12 }) : ''); });
    s += ci(g.X(108), g.Y(1122), 7, 'c2') + tx(g.X(108) - 10, g.Y(1122) - 2, '1,100 years', { a: 'e', b: 1, c: 'c2', z: 14 });
    return [424, 170, s + tx(302, 58, 'T^2 = a^3', { z: 17 }) + tx(302, 90, 'at 92 AU: ' + Math.round(Math.pow(92, 1.5)), {}) + tx(302, 108, 'a little farther out', {}) + tx(302, 124, 'on average: 1,100', { b: 1, c: 'c2' })];
  };

  F.bands4 = function () {
    var s = '', L = [['insulator', 20, 40, 92], ['semiconductor', 20, 54, 78], ['semimetal', 20, 67, 65], ['metal', 20, 78, 56]]; L.forEach(function (q, k) { var x = 14 + k * 103, hot = k === 2; s += (hot ? bx(x - 6, 6, 96, 142, 'l2', 'c2', 2, 7) : '') + bx(x, 14, 84, q[2] - 14, k > 1 ? 'none' : 'fill', 'ink', 1.8) + bx(x, q[3], 84, 122 - q[3], 'c1', 'ink', 1.8) + (k === 3 ? bx(x, 14, 84, 64, 'none', 'ink', 1.8) : '') + (k === 0 ? ar(x + 42, 42, x + 42, 90, 'ink', 1.8, { both: 1, z: 7 }) + tx(x + 50, 70, 'gap') : '') + mb(x + 42, 140, q[0], hot ? 'c2' : null, k === 1 ? 11.5 : 13); });
    return [424, 172, s + tx(14, 166, 'solid colour: full', { c: S, z: 12 }) + mt(262, 166, 'they touch', 'c2') + mt(365, 166, 'they overlap')];
  };

  F.trainbolt = function () {
    var s = bx(92, 44, 236, 46, 'l1', 'c1', 2.4, 6) + [130, 170, 250, 290].map(function (x) { return bx(x - 13, 52, 26, 18, 'paper', 'c1', 1.6, 3); }).join('') + [122, 158, 262, 298].map(function (x) { return ci(x, 96, 7, 'grid', 'ink', 2); }).join('') + ln(10, 104, 410, 104, 'ink', 2.4) + ar(340, 66, 384, 66, 'c1', 3), bolt = function (x) { return pa('M' + (x + 5) + ' 2L' + (x - 5) + ' 22H' + (x + 5) + 'L' + (x - 3) + ' 44', 'c5', 3.4); }, man = function (x, y, c) { return ci(x, y, 5.4, c) + pa('M' + x + ' ' + (y + 6) + 'v14M' + (x - 7) + ' ' + (y + 11) + 'h14M' + x + ' ' + (y + 20) + 'l-5 9M' + x + ' ' + (y + 20) + 'l5 9', c, 2.6); };
    s += bolt(92) + bolt(328) + man(210, 54, 'c2') + man(210, 112, 'c3');
    return [424, 172, s + tx(210, 30, 'on the train: the front bolt first', { a: 'm', b: 1, c: 'c2' }) + tx(228, 132, 'beside the track: both at once', { b: 1, c: 'c3' }) + tx(228, 150, 'and both are right', {})];
  };

  F.linpol = function () {
    var s = ci(96, 74, 62, 'none', 'grid', 2) + ci(306, 74, 62, 'none', 'grid', 2) + [0, 30, 60, 90, 120, 150].map(function (a) { var u = 54 * Math.cos(a * D), v = 54 * Math.sin(a * D); return ar(96 - u, 74 + v, 96 + u, 74 - v, 'c2', 2.2, { both: 1, z: 8 }); }).join('') + ar(306, 128, 306, 20, 'c2', 3.6, { both: 1, z: 11 }) + ar(252, 74, 360, 74, 'c1', 3.6, { both: 1, z: 11 }) + square2(306, 74);
    function square2(x, y) { return pa('M' + (x + 10) + ' ' + y + 'v-10h-10', 'ink', 1.6); }
    return [424, 164, s + tx(314, 32, 'electric', { b: 1, c: 'c2' }) + tx(366, 70, 'magnetic', { b: 1, c: 'c1', z: 11.5 }) + mb(96, 158, 'ordinary light') + mb(306, 158, 'linearly polarized')];
  };

  F.dblbeta = function () {
    var s = '', nu = function (x, y) { return ci(x, y, 11, 'l3', 'c3', 2) + mb(x, y + 5, 'ν', 'c3', 14) + ln(x - 4, y - 6, x + 4, y - 6, 'c3', 1.6); }, e = function (x, y) { return ci(x, y, 11, 'l1', 'c1', 2) + mb(x, y + 5, 'e^−', 'c1', 12); }, row = function (y, n) { var q = ci(46, y, 26, 'l5', 'c5', 2.4) + mb(46, y - 1, 'Xe', 'c5', 14) + mt(46, y + 14, '136', 'c5', 12) + ar(80, y, 118, y, S, 2.4) + ci(150, y, 26, 'l5', 'c5', 2.4) + mb(150, y - 1, 'Ba', 'c5', 14) + mt(150, y + 14, '136', 'c5', 12) + mb(188, y + 5, '+', null, 16) + e(212, y) + e(240, y); return q + (n ? mb(262, y + 5, '+', null, 16) + nu(284, y) + nu(312, y) : ''); };
    s += row(34, 1) + row(112, 0);
    return [430, 146, s + tx(334, 30, 'seen: with two', {}) + tx(334, 46, 'antineutrinos', { b: 1, c: 'c3' }) + tx(268, 108, 'not seen yet:', { b: 1, c: 'c2', z: 14 }) + tx(268, 125, 'without neutrinos')];
  };

  F.magicn = function () {
    var N = [2, 8, 20, 28, 50, 82, 126], s = tx(14, 18, 'magic numbers of protons or of neutrons'); N.forEach(function (n, k) { var hot = n === 20; s += ci(40 + k * 57, 50, 21, hot ? 'l3' : 'l1', hot ? 'c3' : 'c1', 2.4) + mb(40 + k * 57, 56, n, hot ? 'c3' : 'c1', 16); });
    s += bx(14, 88, 180, 56, 'l3', 'c3', 2, 7) + mb(104, 111, 'calcium-52: 20 protons', 'c3') + mt(104, 131, 'magic', 'c3') + bx(212, 88, 196, 56, 'l2', 'c2', 2, 7) + mb(310, 111, '32 neutrons: a full shell', 'c2') + mt(310, 131, 'but larger than expected', 'c2');
    return [424, 152, s];
  };

  F.ascus = function () {
    var s = pa('M44 146V52C44 18 86 18 86 52V146C80 154 50 154 44 146Z', 'c1', 2.8, 'l1') + many(8, function (k) { return ov(65, 40 + k * 13.4, 12, 5.6, 'l5', 'c5', 2, k % 2 ? 14 : -14); }) + tx(100, 58, 'the sac,', { b: 1, c: 'c1' }) + tx(100, 74, 'an ascus', { b: 1, c: 'c1' }) + tx(100, 108, 'eight', { b: 1, c: 'c5' }) + tx(100, 124, 'spores', { b: 1, c: 'c5' });
    s += pa('M206 78C196 44 212 14 232 14S268 44 258 78Z', 'ink', 1.8, 'l5') + pa('M216 44h12M236 34h10M222 62h12M240 56h12M224 26h12', 'c5', 3) + pa('M222 80L220 124H244L242 80', 'ink', 1.8, 'paper') + ci(312, 90, 24, '#3a322c', S, 1.6) + many(12, function (k) { return ci(296 + (k % 4) * 10, 78 + Math.floor(k / 4) * 11, 2.4, '#7d6f62'); }) + ov(382, 92, 19, 14, 'l3', 'c3', 2) + ov(398, 72, 10, 8, 'l3', 'c3', 2) + ci(380, 92, 4, 'c3');
    return [420, 158, s + mt(232, 146, 'morel') + mt(312, 146, 'truffle') + mt(384, 146, 'yeast')];
  };

  F.muonvs = function () {
    var s = ci(180, 36, 8, 'l1', 'c1', 2.4) + ci(300, 36, 27, 'l2', 'c2', 2.8) + mb(180, 76, 'electron', 'c1', 14) + mb(300, 42, 'muon', 'c2', 14); [['charge', '−1', '−1'], ['spin', '½', '½'], ['mass', '1', '207']].forEach(function (q, k) { var y = 98 + k * 22, h = k === 2; s += tx(110, y, q[0], { a: 'e' }) + mb(180, y, q[1], h ? 'c1' : null, 15) + mb(300, y, q[2], h ? 'c2' : null, 15); });
    return [420, 154, s + ln(40, 82, 390, 82, 'grid', 1.8) + tx(336, 120, 'spin ½:', {}) + tx(336, 136, 'a fermion', { b: 1 })];
  };

  F.flavinabs = function () {
    var g = plot({ at: [32, 12, 232, 104], x: [330, 620], y: [0, 1.15], xt: [350, 400, 450, 500, 550, 600], xl: 'wavelength, nm', yl: 'absorbed' }), f = function (l) { var q = function (m, w, h) { return h * Math.exp(-Math.pow((l - m) / w, 2)); }; return q(375, 26, 0.86) + q(450, 26, 0.95) + q(478, 13, 0.3) + q(330, 26, 0.3); }, C = [[400, '#5b2a9d'], [425, '#3b3fd1'], [455, '#2a6fe0'], [485, '#2a9fc0'], [505, '#27a65a'], [540, '#8fc83a'], [565, '#e8d43a'], [590, '#f0a42e']], s = ''; C.forEach(function (q, k) { var x2 = k < 7 ? C[k + 1][0] : 620; s += bx(g.X(q[0]), g.Y(0) - 9, g.X(x2) - g.X(q[0]) + 0.5, 9, q[1]); });
    s += g.s + g.f(f, 332, 600, 'c1', 3);
    return [424, 154, s + tx(276, 38, 'blue light is', { b: 1, c: 'c1' }) + tx(276, 54, 'taken up at 450 nm', { b: 1, c: 'c1' }) + tx(276, 88, 'green, yellow, red', {}) + tx(276, 104, 'pass: it looks yellow', {}) + bx(276, 114, 60, 18, '#f3d53c', S, 1.2, 4)];
  };

  F.srhole = function () {
    var s = '', i, j; for (j = 0; j < 4; j++) for (i = 0; i < 7; i++) { var x = 26 + i * 36, y = 24 + j * 36, sr = (i === 2 && j === 1) || (i === 5 && j === 2) || (i === 1 && j === 3); s += ci(x, y, 14.5, sr ? 'l2' : 'l1', sr ? 'c2' : 'c1', 2.2) + mb(x, y + 5, sr ? '2+' : '3+', sr ? 'c2' : 'c1', 12.5) + (sr ? ci(x + 18, y - 18, 6, 'paper', 'c5', 2.6) : ''); }
    return [420, 156, s + ci(286, 26, 11, 'l1', 'c1', 2.2) + tx(304, 31, 'lanthanum, 3+', { b: 1, c: 'c1' }) + ci(286, 56, 11, 'l2', 'c2', 2.2) + tx(304, 61, 'strontium, 2+', { b: 1, c: 'c2' }) + ci(286, 86, 6, 'paper', 'c5', 2.6) + tx(304, 91, 'hole: one electron', { b: 1, c: 'c5' }) + tx(304, 107, 'is missing', { b: 1, c: 'c5' }) + tx(268, 136, 'three 2+ ions, three holes', { z: 12 })];
  };

  F.poregate = function () {
    var s = bx(0, 0, 420, 78, 'fill') + pa('M0 72H172M0 84H172M248 72H420M248 84H420', 'ink', 3) + bx(166, 62, 16, 34, 'c1', null, 0, 5) + bx(238, 62, 16, 34, 'c1', null, 0, 5) + pa('M174 62L192 30M246 62L228 30', 'c1', 2.4) + ov(210, 30, 18, 5, 'none', 'c1', 2.4);
    s += pa(smooth([[204, 48], [214, 62], [204, 78], [216, 94], [206, 108]]), 'c3', 3.6) + ar(206, 106, 206, 128, 'c3', 3.6, { z: 11 }) + ci(204, 48, 5, 'c3') + pa(smooth([[60, 34], [78, 24], [94, 40], [112, 28], [130, 42]]), 'c2', 3.6) + pa('M88 28l12 12M100 28l-12 12', 'c2', 2.4) + ar(136, 40, 168, 40, 'c2', 2.4) + pa('M176 28V52', 'c2', 4.4);
    return [420, 152, s + tx(10, 18, 'nucleus', { c: S }) + tx(10, 104, 'cytoplasm', { c: S }) + tx(16, 60, 'faulty: held back', { b: 1, c: 'c2' }) + tx(226, 122, 'finished mRNA: out', { b: 1, c: 'c3' }) + tx(262, 38, 'the basket: checks', { b: 1, c: 'c1' }) + tx(262, 54, 'each strand', { c: 'c1' })];
  };

  F.cascade = function () {
    var s = ln(8, 34, 412, 34, 'ink', 2.4), P = ['c2', 'c3', 'c5'], k; for (k = 0; k < 4; k++) { var x = 66 + k * 92; s += pa('M' + (x - 14) + ' 34L' + x + ' 22L' + (x + 14) + ' 34L' + x + ' 46Z', 'c1', 2, 'l1') + (k < 3 ? bx(x + 20, 23, 52, 22, P[k], null, 0, 4) : ''); }
    s += tx(66, 64, 'repeat', { a: 'm', c: 'c1', b: 1 }) + mt(204, 64, 'pieces of old viruses', 'c3') + ar(112, 50, 112, 88, 'c2', 2.4);
    s += pa('M60 104C60 86 170 84 176 104S150 138 116 138S60 124 60 104Z', 'c1', 2.2, 'fill') + pa('M80 108H148', 'c2', 4.4) + tx(116, 128, 'Cascade', { a: 'm', b: 1, c: 'c1' }) + ar(184, 112, 226, 112, S, 2.4) + pa('M236 104H290M342 104H404M236 120H404', 'ink', 3) + bx(290, 98, 52, 12, 'c2', null, 0, 3) + pa('M326 84l-6 44', 'c5', 3, 'none', '4 3');
    return [420, 154, s + mt(320, 146, 'new virus DNA: found and cut', null) + tx(120, 80, 'copied into RNA', { c: 'c2', b: 1 })];
  };
})(Figs.F, Figs.k);
