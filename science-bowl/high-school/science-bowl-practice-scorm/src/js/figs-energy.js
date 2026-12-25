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

  F.fuelcell2 = function () {
    var s = bx(130, 52, 34, 92, 'l1', 'c1', 1.8) + bx(164, 52, 60, 92, 'fill', S, 1.4) + bx(224, 52, 34, 92, 'l2', 'c2', 1.8);
    s += pa('M147 52V22H180M208 22H241V52', 'ink', 2) + lamp(194, 22) + ar(156, 22, 176, 22, 'c1', 2) + tx(140, 16, 'electrons', { a: 'e', c: 'c1', b: 1 });
    s += ar(66, 74, 126, 74, 'c1', 2.6) + tx(60, 79, 'H_2 in', { a: 'e', b: 1, c: 'c1' }) + ar(322, 74, 262, 74, 'c2', 2.6) + tx(328, 79, 'O_2 in', { b: 1, c: 'c2' }) + ar(262, 126, 322, 126, 'c3', 2.6) + tx(328, 131, 'H_2O out', { b: 1, c: 'c3' });
    s += [72, 98, 124].map(function (y) { return ar(172, y, 216, y, 'c5', 2) ; }).join('') + tx(194, 92, 'H^+', { a: 'm', b: 1, c: 'c5', h: 'fill' }) + tx(194, 162, 'only H^+ can cross', { a: 'm', c: S });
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
})(Figs.F, Figs.k);
