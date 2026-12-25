/* figs-mathematics.js: the pictures of the mathematics questions. See figs.js. */
(function (F, K) {
  'use strict';
  var ln = K.ln, pa = K.pa, ci = K.ci, ov = K.ov, bx = K.bx, tx = K.tx, ar = K.ar, qa = K.qa, arc = K.arc, smooth = K.smooth, poly = K.poly, many = K.many, plot = K.plot;
  var M = { a: 'm' }, S = 'soft', D = Math.PI / 180;

  F.conics = function () {
    var s = '', X = [56, 160, 262, 366], y = 72, p = [], q = [], x;
    X.slice(1).forEach(function (v) { s += ln(v - 53, 12, v - 53, 140, 'grid', 1.2); });
    s += ov(X[0], y, 40, 25, 'l2', 'c2', 3) + ar(X[1] - 40, y + 26, X[1] + 40, y - 26, 'c1', 2.6, { both: 1 });
    for (x = -34; x <= 34; x += 2) p.push([X[2] + x, y + 34 - x * x / 17]);
    s += pa(poly(p), 'c1', 2.6) + K.head(p[0][0], p[0][1], -1.82, 'c1', 9) + K.head(p[34][0], p[34][1], -1.32, 'c1', 9);
    [-1, 1].forEach(function (m) { q = []; for (x = -1.55; x <= 1.56; x += 0.1) q.push([X[3] + m * 11 * Math.cosh(x), y + 15 * Math.sinh(x)]); s += pa(poly(q), 'c1', 2.6) + K.head(q[0][0], q[0][1], m > 0 ? -0.94 : -2.2, 'c1', 9) + K.head(q[q.length - 1][0], q[q.length - 1][1], m > 0 ? 0.94 : 2.2, 'c1', 9); });
    ['Ellipse', 'Line', 'Parabola', 'Hyperbola'].forEach(function (t, k) { s += tx(X[k], 134, t, { a: 'm', b: 1, c: k ? 'ink' : 'c2' }) + tx(X[k], 150, k ? 'goes on forever' : 'closed', { a: 'm', z: 11.5, c: k ? S : 'c2' }); });
    return [420, 158, s];
  };

  F.cycle7 = function () {
    var s = '', X = 120, Y = 90, R = 58, P = [[-90, '7', '7^1 = 7'], [0, '9', '7^2 = 49'], [90, '3', '7^3 = 343'], [180, '1', '7^4 = 2,401']];
    P.forEach(function (q, k) { var a = q[0] * D, x = X + R * Math.cos(a), y = Y + R * Math.sin(a), hot = k === 2; s += arc(X, Y, R, -q[0] - 24, -q[0] - 64, 'c1', 2.6, { head: 1, z: 9 }) + ci(x, y, 18, hot ? 'l2' : 'l1', hot ? 'c2' : 'c1', hot ? 3 : 1.8) + tx(x, y + 7, q[1], { a: 'm', b: 1, z: 19 }); });
    s += tx(X, Y - 4, 'last', M) + tx(X, Y + 12, 'digit', M);
    s += tx(236, 34, '7^1 = 7') + tx(236, 56, '7^2 = 49') + tx(236, 78, '7^3 = 343', { b: 1, c: 'c2' }) + tx(236, 100, '7^4 = 2,401') + tx(322, 56, 'then 7, 9, 3,') + tx(322, 72, '1 again');
    s += tx(236, 134, '99 = 4 × 24 + 3') + tx(236, 152, 'so take the third: 3', { b: 1, c: 'c2' });
    return [420, 178, s];
  };

  F.rings = function () {
    var s = '', X = 104, Y = 92, k = 12.4;
    s += ci(X, Y, 7 * k, 'l2', 'c2', 2) + ci(X, Y, 5 * k, 'l1', 'c1', 2) + ci(X, Y, 3 * k, 'paper', 'ink', 2) + ci(X, Y, 2.5, 'ink');
    s += ln(X, Y, X + 3 * k, Y, 'ink', 1.8) + tx(X + 1.5 * k, Y - 6, '3', { a: 'm', b: 1 });
    var a = 50 * D, b = 128 * D; s += ln(X, Y, X + 5 * k * Math.cos(a), Y + 5 * k * Math.sin(a), 'ink', 1.8) + tx(X + 4.1 * k * Math.cos(a) + 9, Y + 4.1 * k * Math.sin(a), '5', { a: 'm', b: 1 }) + ln(X, Y, X + 7 * k * Math.cos(b), Y + 7 * k * Math.sin(b), 'ink', 1.8) + tx(X + 6 * k * Math.cos(b) - 10, Y + 6 * k * Math.sin(b), '7', { a: 'm', b: 1 });
    s += tx(218, 44, 'smaller ring', { b: 1, c: 'c1' }) + tx(218, 62, 'π(25 − 9) = 16π') + tx(218, 94, 'larger ring', { b: 1, c: 'c2' }) + tx(218, 112, 'π(49 − 25) = 24π') + tx(218, 146, '16π : 24π is 2 : 3', { b: 1 });
    return [420, 186, s];
  };

  F.venn = function () {
    var s = ci(150, 90, 72, 'l1', 'c1', 2.2) + ci(246, 90, 72, 'none', 'c3', 2.2);
    s = ci(246, 90, 72, 'l3') + ci(150, 90, 72, 'l1') + pa('M198 36.4A72 72 0 0 0 198 143.6A72 72 0 0 0 198 36.4Z', 'none', 0, 'l2') + ci(150, 90, 72, 'none', 'c1', 2.2) + ci(246, 90, 72, 'none', 'c3', 2.2);
    s += tx(124, 98, '32', { a: 'm', b: 1, z: 22 }) + tx(198, 98, '5', { a: 'm', b: 1, z: 22, c: 'c2' }) + tx(272, 98, '23', { a: 'm', b: 1, z: 22 });
    s += tx(6, 24, 'science: 37', { b: 1, c: 'c1' }) + tx(326, 24, 'chess: 28', { b: 1, c: 'c3' }) + tx(330, 88, '37 + 28 = 65') + tx(330, 104, '65 − 60 = 5', { b: 1, c: 'c2' }) + tx(198, 178, '32 + 5 + 23 = 60 students', M);
    return [420, 184, s];
  };

  F.oblique = function () {
    var g = plot({ at: [36, 6, 250, 160], x: [-14, 12], y: [-46, 26], xt: [-10, 0, 10], yt: [-40, -20, 0, 20] }), f = function (x) { return (2 * x * x - 5) / (x + 3); }, s = g.s;
    s += ln(g.X(-14), g.Y(0), g.X(12), g.Y(0), S, 1.3) + ln(g.X(0), 6, g.X(0), 166, S, 1.3);
    s += ln(g.X(-3), 6, g.X(-3), 166, S, 1.6, '5 4') + g.f(function (x) { return 2 * x - 6; }, -14, 12, 'c2', 2.4, '7 5') + g.f(f, -14, -3.4, 'c1', 3, null, 160) + g.f(f, -2.65, 12, 'c1', 3, null, 260);
    s += tx(300, 46, 'the curve', { b: 1, c: 'c1' }) + tx(300, 76, 'the line it hugs:', { c: 'c2' }) + tx(300, 94, 'y = 2x − 6', { b: 1, c: 'c2', z: 14 }) + tx(300, 126, 'x = −3: it never', {}) + tx(300, 142, 'touches this one');
    return [420, 188, s];
  };

  F.beans = function () {
    var s = '', k = 0.62;
    [['start', 175], ['after day 1', 140], ['after day 2', 112]].forEach(function (q, j) { var x = 60 + j * 126, h = q[1] * k; s += bx(x, 134 - h, 52, h, j ? 'l1' : 'l2', j ? 'c1' : 'c2', 2, 3) + tx(x + 26, 134 - h / 2 + 7, String(q[1]), { a: 'm', b: 1, z: 19 }) + tx(x + 26, 150, q[0], M); });
    s += ar(118, 66, 180, 66, 'c1', 2.4) + ar(244, 66, 306, 66, 'c1', 2.4) + tx(149, 58, '× 0.8', { a: 'm', c: 'c1', b: 1 }) + tx(275, 58, '× 0.8', { a: 'm', c: 'c1', b: 1 });
    s += ar(180, 106, 118, 106, 'c2', 2.4) + ar(306, 106, 244, 106, 'c2', 2.4) + tx(149, 98, '÷ 0.8', { a: 'm', c: 'c2', b: 1 }) + tx(275, 98, '÷ 0.8', { a: 'm', c: 'c2', b: 1 });
    s += ln(40, 134, 380, 134, S, 1.8) + tx(210, 20, 'forward in time: multiply', { a: 'm', c: 'c1' }) + tx(210, 172, 'back in time: divide', { a: 'm', c: 'c2' });
    return [420, 178, s];
  };

  F.abs = function () {
    var X = function (v) { return 210 + (v - 3) * 28; }, s = ar(X(3) - 200, 86, X(3) + 200, 86, 'ink', 2, { both: 1 }), v;
    for (v = -3; v <= 9; v++) s += ln(X(v), 80, X(v), 92, S, 1.4) + tx(X(v), 108, String(v).replace('-', '−'), { a: 'm', b: v === -2 || v === 8 || v === 3 });
    s += ci(X(3), 86, 6, 'c1') + ci(X(-2), 86, 7, 'c2') + ci(X(8), 86, 7, 'c2');
    s += pa('M' + X(3) + ' 74Q' + X(5.5) + ' 26 ' + (X(8) - 3) + ' 72', 'c2', 2.4) + K.head(X(8) - 1, 76, 1.1, 'c2', 9) + pa('M' + X(3) + ' 74Q' + X(0.5) + ' 26 ' + (X(-2) + 3) + ' 72', 'c2', 2.4) + K.head(X(-2) + 1, 76, Math.PI - 1.1, 'c2', 9);
    s += tx(X(5.5), 36, '5 more', { a: 'm', b: 1, c: 'c2' }) + tx(X(0.5), 36, '5 less', { a: 'm', b: 1, c: 'c2' }) + tx(X(5.5), 134, 'x − 3 = 5', M) + tx(X(0.5), 134, 'x − 3 = −5', M);
    return [420, 142, s];
  };

  F.cosine = function () {
    var P = Math.PI, g = plot({ at: [30, 26, 370, 100], x: [-P, 3 * P], y: [-1.25, 1.25], grid: false, bare: true }), s = '';
    s += ln(30, g.Y(0), 400, g.Y(0), S, 1.4) + ln(g.X(0), 20, g.X(0), 130, S, 1.4);
    [[-1, '−π'], [1, 'π'], [2, '2π'], [3, '3π']].forEach(function (t) { s += ln(g.X(t[0] * P), g.Y(0) - 4, g.X(t[0] * P), g.Y(0) + 4, S, 1.4) + tx(g.X(t[0] * P) + (t[0] === 3 ? -8 : 0), 142, t[1], M); });
    s += tx(g.X(0), 142, '0', M) + g.f(Math.cos, -P, 3 * P, 'c1', 3, null, 160) + g.f(Math.cos, 0, 2 * P, 'c2', 4, null, 100) + g.dot(0, 1, 'c2', 5) + g.dot(2 * P, 1, 'c2', 5);
    s += ar(g.X(0), 18, g.X(2 * P), 18, 'c2', 2.2, { both: 1 }) + tx(g.X(P), 12, 'one full wave: 2π', { a: 'm', b: 1, c: 'c2' }) + tx(22, g.Y(1) + 4, '1', { a: 'e' }) + tx(22, g.Y(-1) + 4, '−1', { a: 'e' });
    return [420, 150, s];
  };

  F.rotate = function () {
    var k = 26, X = function (x) { return 176 + x * k; }, Y = function (y) { return 160 - y * k; }, s = '', T = [[1, 1], [5, 3], [2.4, 4.6]], R = T.map(function (p) { return [-p[1], p[0]]; });
    for (var i = -5; i <= 6; i++) s += ln(X(i), Y(0), X(i), Y(5.6), 'grid', 1); for (i = 0; i <= 5; i++) s += ln(X(-5), Y(i), X(6), Y(i), 'grid', 1);
    s += ln(X(-5), Y(0), X(6), Y(0), S, 1.6) + ln(X(0), Y(0), X(0), Y(5.7), S, 1.6);
    var tri = function (t, c, l) { return pa(poly(t.map(function (p) { return [X(p[0]), Y(p[1])]; })) + 'Z', c, 2.4, l) + ln(X(t[0][0]), Y(t[0][1]), X(t[1][0]), Y(t[1][1]), c, 5); };
    s += tri(T, 'c1', 'l1') + tri(R, 'c2', 'l2') + arc(X(0), Y(0), 5.2 * k, 52, 128, S, 2, { head: 1, dash: '5 4' }) + ci(X(0), Y(0), 4, 'ink');
    s += tx(X(3.2), Y(1.35), 'slope ½', { b: 1, c: 'c1' }) + tx(X(-1.75), Y(3.7), 'slope', { b: 1, c: 'c2' }) + tx(X(-1.75), Y(3.1), '−2', { b: 1, c: 'c2' });
    s += tx(346, 40, 'Kept:', { b: 1 }) + tx(346, 57, 'lengths') + tx(346, 73, 'angles') + tx(346, 89, 'straight') + tx(346, 105, 'lines') + tx(346, 131, 'Changed:', { b: 1, c: 'c2' }) + tx(346, 148, 'slopes', { c: 'c2' });
    return [420, 168, s];
  };

  F.tangent = function () {
    var k = 11.6, X = function (x) { return 100 + x * k; }, Y = function (y) { return 116 - y * k; }, s = '', T = function (x) { return 25 / 3 - 4 * x / 3; };
    s += ln(X(-6.4), Y(0), X(8.6), Y(0), S, 1.4) + ln(X(0), Y(-5.6), X(0), Y(9.6), S, 1.4) + ci(X(0), Y(0), 5 * k, 'l1', 'c1', 2.2);
    s += ln(X(0), Y(0), X(4), Y(3), 'c1', 2.4) + ln(X(-0.7), Y(T(-0.7)), X(7.6), Y(T(7.6)), 'c2', 2.8) + ci(X(4), Y(3), 4.6, 'ink') + ci(X(0), Y(25 / 3), 5.5, 'c2');
    var u = [0.8, 0.6], v = [-0.6, 0.8], q = 0.95; s += pa(poly([[X(4 - u[0] * q), Y(3 - u[1] * q)], [X(4 - u[0] * q + v[0] * q), Y(3 - u[1] * q + v[1] * q)], [X(4 + v[0] * q), Y(3 + v[1] * q)]]), 'ink', 1.5);
    s += tx(X(4) + 9, Y(3) + 1, '(4, 3)') + tx(X(0) + 13, Y(25 / 3) + 1, '(0, 25/3)', { b: 1, c: 'c2' }) + tx(X(3.2), Y(0.35), 'radius', { a: 'm', c: 'c1', z: 11 });
    s += tx(236, 50, 'radius: slope 3/4', { c: 'c1' }) + tx(236, 70, 'tangent: slope −4/3', { b: 1, c: 'c2' }) + tx(236, 102, 'from (4, 3) back to x = 0:') + tx(236, 120, '4 left, so up 4 × 4/3 = 16/3') + tx(236, 138, '3 + 16/3 = 25/3', { b: 1 });
    return [420, 184, s];
  };

  F.terminal = function () {
    var k = 8, X = function (x) { return 196 + x * k; }, Y = function (y) { return 46 - y * k; }, s = '';
    s += ln(X(-15), Y(0), X(8), Y(0), S, 1.6) + ln(X(0), 14, X(0), 178, S, 1.6);
    s += pa(poly([[X(0), Y(0)], [X(-8), Y(0)], [X(-8), Y(-15)]]) + 'Z', 'none', 0, 'l1') + ln(X(-8), Y(0), X(-8), Y(-15), 'c2', 3) + ln(X(0), Y(0), X(-8), Y(0), 'c3', 3) + ln(X(0), Y(0), X(-8), Y(-15), 'c1', 3) + ci(X(-8), Y(-15), 5, 'ink');
    s += arc(X(0), Y(0), 20, 0, 241.9, 'c4', 2.2, { head: 1 });
    s += tx(X(-4), Y(0) - 26, '−8', { a: 'm', b: 1, c: 'c3', z: 15 }) + tx(X(-8) - 9, Y(-8), '−15', { a: 'e', b: 1, c: 'c2', z: 15 }) + tx(X(-3.4) + 8, Y(-8.4), '17', { b: 1, c: 'c1', z: 15 }) + tx(X(-8) - 10, Y(-15) + 4, '(−8, −15)', { a: 'e' });
    s += tx(262, 82, 'sine = −15 ÷ 17', { b: 1 }) + tx(262, 99, 'negative', { c: S }) + tx(262, 128, 'tangent = −15 ÷ −8 = 15/8', { b: 1, z: 12 }) + tx(262, 145, 'positive: two minus signs', { c: S });
    return [420, 180, s];
  };

  F.cylinder = function () {
    var k = 3.5, s = '', r = 9 * k, w = 18 * Math.PI * k, h = 15 * k, x = 150, y = 66;
    s += pa('M22 58v' + 15 * 4 + 'a36 11 0 0 0 72 0v' + -15 * 4 + 'z', 'c1', 2, 'l1') + ov(58, 58, 36, 11, 'l2', 'c2', 2) + tx(58, 152, 'height 15', M) + tx(58, 168, 'radius 9', M) + ar(104, 90, 134, 90, S, 2.4);
    s += bx(x, y, w, h, 'l1', 'c1', 2) + ci(x + 40, y - r, r, 'l2', 'c2', 2) + ci(x + 40, y + h + r, r, 'l2', 'c2', 2);
    s += tx(x + w / 2 + 8, y + 24, 'the side: 18π × 15', { a: 'm' }) + tx(x + w / 2 + 8, y + 42, '= 270π', { a: 'm', b: 1 }) + tx(x + 40, y - r + 5, '81π', { a: 'm', b: 1 }) + tx(x + 40, y + h + r + 5, '81π', { a: 'm', b: 1 });
    s += tx(x + 84, y - 12, 'around: 2π × 9 = 18π') + tx(x + 84, y + h + 28, '270π + 81π + 81π', {}) + tx(x + 84, y + h + 46, '= 432π', { b: 1, c: 'c2', z: 14 });
    return [420, 186, s];
  };

  F.coins = function () {
    var s = '', coin = function (x, y, t, hot) { return ci(x, y, 16, t === 'H' ? 'l5' : 'fill', hot ? 'c2' : t === 'H' ? 'c5' : S, hot ? 3.4 : 1.6) + tx(x, y + 5.5, t, { a: 'm', b: 1, z: 15, c: t === 'H' ? 'ink' : S }); };
    s += bx(360, 22, 50, 96, 'l2', null, 0, 10);
    for (var k = 0; k < 9; k++) { var x = 28 + k * 41 + (k === 8 ? 29 : 0), sp = k === 8; s += coin(x, 46, 'H', sp) + coin(x, 92, sp ? 'H' : 'T', sp); }
    s += tx(172, 16, '8 fair coins: one head each', M) + tx(385, 16, 'special', { a: 'm', b: 1, c: 'c2' }) + tx(172, 140, 'heads in the jar: 8 + 2 = 10', { a: 'm', b: 1 }) + tx(385, 140, '2 of the 10', { a: 'm', b: 1, c: 'c2' });
    return [420, 148, s];
  };

  F.ivt = function () {
    var g = plot({ at: [48, 8, 240, 140], x: [2, 9], y: [-7.4, -2.6], xt: [3, 8], yt: [-6, -5, -4], yw: 26 }), s = g.s, P = [[3, -6], [3.7, -6.7], [4.7, -4.6], [5.6, -3.4], [6.5, -5.6], [7.3, -4.9], [8, -4]].map(function (p) { return [g.X(p[0]), g.Y(p[1])]; });
    s += ln(g.X(2), g.Y(-5), g.X(9), g.Y(-5), 'c2', 2.4, '7 5') + pa(smooth(P), 'c1', 3) + g.dot(3, -6, 'ink', 5.5) + g.dot(8, -4, 'ink', 5.5);
    s += tx(g.X(3) - 6, g.Y(-6) - 11, '(3, −6)', { a: 'm' }) + tx(g.X(8) + 4, g.Y(-4) - 11, '(8, −4)', { a: 'm' }) + tx(300, g.Y(-5) + 4, 'height −5: crossed', { b: 1, c: 'c2' }) + tx(300, g.Y(-5) + 21, 'at least once') + tx(168, 178, 'any curve without a break', { a: 'm', c: S });
    return [420, 184, s];
  };

  F.archimedes = function () {
    var s = '', X = [76, 210, 344], y = 26, r = 44, h = 88;
    s += pa('M' + X[0] + ' ' + y + 'L' + (X[0] - r) + ' ' + (y + h) + 'A' + r + ' 11 0 0 0 ' + (X[0] + r) + ' ' + (y + h) + 'Z', 'c1', 2.2, 'l1') + pa('M' + (X[0] - r) + ' ' + (y + h) + 'A' + r + ' 11 0 0 1 ' + (X[0] + r) + ' ' + (y + h), 'c1', 1.4, 'none', '4 4');
    s += ci(X[1], y + r, r, 'l2', 'c2', 2.2) + pa('M' + (X[1] - r) + ' ' + (y + r) + 'A' + r + ' 11 0 0 0 ' + (X[1] + r) + ' ' + (y + r), 'c2', 1.4) + pa('M' + (X[1] - r) + ' ' + (y + r) + 'A' + r + ' 11 0 0 1 ' + (X[1] + r) + ' ' + (y + r), 'c2', 1.2, 'none', '4 4');
    s += pa('M' + (X[2] - r) + ' ' + y + 'V' + (y + h) + 'A' + r + ' 11 0 0 0 ' + (X[2] + r) + ' ' + (y + h) + 'V' + y, 'c3', 2.2, 'l3') + ov(X[2], y, r, 11, 'l3', 'c3', 2.2);
    s += ln(8, y, 412, y, S, 1, '4 5') + ln(8, y + h, 412, y + h, S, 1, '4 5');
    [['cone', '1', 'c1'], ['sphere', '2', 'c2'], ['cylinder', '3', 'c3']].forEach(function (q, k) { s += tx(X[k], 148, q[0], M) + tx(X[k], 174, q[1], { a: 'm', b: 1, z: 22, c: q[2] }); });
    return [420, 180, s];
  };

  F.inscribed = function () {
    var s = '', X = 130, Y = 92, R = 74, P = function (a) { return [X + R * Math.cos(a * D), Y - R * Math.sin(a * D)]; }, A = P(35), C = P(-35), B = P(172);
    s += arc(X, Y, R, 35, 325, 'c2', 6) + arc(X, Y, R, -35, 35, 'c1', 4) + pa(poly([A, B, C]), 'ink', 2.4);
    s += arc(B[0], B[1], 30, Math.atan2(B[1] - A[1], A[0] - B[0]) / D, Math.atan2(B[1] - C[1], C[0] - B[0]) / D, 'c4', 2.4) + tx(B[0] + 48, B[1] + 6, '35°', { a: 'm', b: 1, c: 'c4', z: 14 });
    [[A, 'A', 12, -4], [C, 'C', 12, 12], [B, 'B', -14, 5]].forEach(function (q) { s += ci(q[0][0], q[0][1], 4.6, 'ink') + tx(q[0][0] + q[2], q[0][1] + q[3], q[1], { a: 'm', b: 1, z: 15 }); });
    s += tx(X + R + 12, Y + 5, '70°', { b: 1, c: 'c1', z: 15 }) + tx(268, 62, 'arc AC: 2 × 35 = 70°', { c: 'c1' }) + tx(268, 100, 'arc ABC, through B:', { b: 1, c: 'c2' }) + tx(268, 118, '360 − 70 = 290°', { b: 1, c: 'c2' });
    return [420, 184, s];
  };

  /* ---------------------------------------------------------------- the second 50 questions */

  F.truth = function () {
    var s = '', X = [60, 120, 226, 338], T = [[1, 1], [1, 0], [0, 1], [0, 0]], c = function (x, y, v, hot) { return tx(x, y, v ? 'T' : 'F', { a: 'm', b: 1, z: 15, c: v ? 'c3' : 'c2' }); };
    s += bx(34, 32, 366, 26, 'l2', 'c2', 1.4, 4) + ['A', 'B', 'not A or not B', 'A implies not B'].map(function (t, k) { return tx(X[k], 20, t, { a: 'm', b: 1 }); }).join('') + ln(34, 28, 400, 28, 'ink', 1.6);
    T.forEach(function (q, k) { var y = 51 + k * 27, v = !q[0] || !q[1]; s += c(X[0], y, q[0]) + c(X[1], y, q[1]) + c(X[2], y, v) + c(X[3], y, !q[0] || !q[1]); });
    return [420, 156, s + tx(217, 152, 'the two columns are the same in every row', { a: 'm', c: S })];
  };

  F.exterior = function () {
    var s = '', h = 80 * Math.tan(47 * D), A = [80, 130], B = [240, 130], C = [160, 130 - h];
    s += pa(poly([A, B, C]) + 'Z', 'c1', 2.6, 'l1') + ln(240, 130, 370, 130, 'ink', 2.2) + ln(80, 130, 240, 130, 'c1', 2.6);
    s += arc(80, 130, 26, 0, 47, 'c1', 2) + arc(240, 130, 26, 133, 180, 'c1', 2) + arc(240, 130, 34, 0, 133, 'c2', 2.4) + arc(160, 130 - h, 22, -133, -47, 'c3', 2);
    s += tx(112, 122, '47°', { b: 1, c: 'c1' }) + tx(208, 122, '47°', { a: 'e', b: 1, c: 'c1' }) + tx(268, 104, '133°', { b: 1, c: 'c2' }) + tx(160, 130 - h + 38, '?', { a: 'm', b: 1, z: 15, c: 'c3' }) + tx(286, 40, '133° + 47° = 180°', { b: 1 }) + tx(286, 60, '180° − 47° − 47° = 86°', { b: 1, c: 'c3', z: 12.5 });
    return [436, 144, s];
  };

  F.reflect = function () {
    var g = plot({ at: [60, 8, 290, 150], x: [-9, 9], y: [-1, 8], xt: [-7, 0, 7], yt: [0, 2, 4, 6], cross: 1 }), s = g.s + ln(g.X(0), g.Y(-1), g.X(0), g.Y(8), 'c4', 2.6);
    s += ar(g.X(7) - 6, g.Y(6), g.X(-7) + 7, g.Y(6), 'c1', 2, { dash: '6 5' }) + ar(g.X(-7), g.Y(6) + 6, g.X(-7), g.Y(4) - 6, 'c1', 2.4) + g.dot(7, 6, 'c1', 5) + g.dot(-7, 6, 'c1', 5) + g.dot(-7, 4, 'c2', 6);
    s += tx(g.X(7), g.Y(6) - 10, '(7, 6)', { a: 'm', b: 1 }) + tx(g.X(-7), g.Y(6) - 10, '(−7, 6)', { a: 'm', b: 1 }) + tx(g.X(-7) + 12, g.Y(4) + 14, '(−7, 4)', { b: 1, c: 'c2' }) + tx(g.X(0) + 8, 20, 'the mirror', { c: 'c4', b: 1 });
    return [420, 176, s];
  };

  F.holeasym = function () {
    var g = plot({ at: [36, 8, 250, 150], x: [-12, 12], y: [-6, 6], xt: [-10, -5, 0, 5, 10], yt: [-4, 0, 4], cross: 1 }), f = function (x) { return (x - 7) / (2 * x - 5); };
    var s = g.s + ln(g.X(2.5), g.Y(-6), g.X(2.5), g.Y(6), 'c2', 2.2, '6 4') + g.f(f, -12, 2.12, 'c1', 2.8) + g.f(f, 2.91, 12, 'c1', 2.8) + ci(g.X(-7), g.Y(f(-7)), 5.5, 'paper', 'c3', 2.4);
    s += tx(300, 40, 'x = 5/2:', { b: 1, c: 'c2' }) + tx(300, 57, 'the bottom is zero') + tx(300, 73, 'and the top is not') + tx(300, 106, 'x = −7: a hole', { b: 1, c: 'c3' }) + tx(300, 123, 'x + 7 cancels');
    return [420, 176, s];
  };

  F.deviations = function () {
    var x = function (v) { return 30 + (v - 7) * 26; }, s = ln(x(7), 112, x(21), 112, 'ink', 2), k;
    for (k = 7; k <= 21; k += 2) s += ln(x(k), 108, x(k), 116, 'ink', 1.4) + tx(x(k), 130, k, { a: 'm', z: 11.5 });
    s += ln(x(13), 14, x(13), 112, 'c4', 2, '5 4') + tx(x(13) + 6, 24, 'mean 13', { b: 1, c: 'c4' });
    [[9, 90, '4^2 = 16'], [11, 66, '2^2 = 4'], [19, 78, '6^2 = 36']].forEach(function (q) { s += ln(x(q[0]), q[1], x(13), q[1], 'c2', 2.4) + ln(x(q[0]), q[1], x(q[0]), 112, 'grid', 1.4) + tx(q[0] < 13 ? x(q[0]) - 4 : (x(19) + x(13)) / 2, q[1] - 6, q[2], { a: q[0] < 13 ? 's' : 'm', b: 1, c: 'c2', h: 1 }); });
    [9, 11, 13, 19].forEach(function (v) { s += ci(x(v), 112, 6, 'c1'); });
    s += tx(210, 154, '(16 + 4 + 0 + 36) ÷ 4 = 14, and the root of that is the answer', { a: 'm' });
    return [420, 164, s];
  };

  F.dice12 = function () {
    var s = '', k, w = 14.4, x0 = 40, y0 = 128;
    for (k = 2; k <= 24; k++) { var n = 12 - Math.abs(13 - k), x = x0 + (k - 2) * w; s += bx(x, y0 - n * 8.6, w - 2.4, n * 8.6, k === 13 ? 'c2' : 'c1', null, 0, 1.5); if (k % 4 === 1 || k === 2 || k === 24) s += tx(x + w / 2 - 1.2, y0 + 15, k, { a: 'm', b: k === 13, z: 11.5 }); }
    s += ln(x0 - 4, y0, x0 + 23 * w, y0, 'soft', 1.6) + tx(x0 + 11 * w + 6, 18, '13: twelve ways', { a: 'm', b: 1, c: 'c2' }) + tx(x0 + 11.5 * w, y0 + 32, 'sum of two 12-sided dice', { a: 'm', z: 11.5 }) + tx(40, 30, '1 + 12, 2 + 11,', { c: S, z: 11.5 }) + tx(40, 45, '3 + 10, and so on', { c: S, z: 11.5 });
    return [420, 166, s];
  };

  F.concave = function () {
    var g = plot({ at: [40, 8, 230, 140], x: [0, 13], y: [0, 22], xt: [[2, '2'], [5, '5'], [11, '11']], yt: [[4, '4'], [9, '9'], [19, '19']] }), L = function (x) { return 9 + 5 / 3 * (x - 5); }, f = function (x) { return L(x) - 0.105 * (x - 2) * (x - 5); };
    var s = g.s + g.f(L, 0, 12.4, 'c2', 2.2, '6 4') + g.f(f, 0.2, 12.6, 'c1', 3) + g.dot(2, 4, 'ink', 5) + g.dot(5, 9, 'ink', 5) + ci(g.X(11), g.Y(19), 5, 'paper', 'c2', 2.2) + ar(g.X(11), g.Y(19) + 7, g.X(11), g.Y(f(11)) - 2, 'c1', 2);
    s += tx(284, 30, 'the line reaches 19', { b: 1, c: 'c2' }) + tx(284, 62, 'the curve bends down,', { b: 1, c: 'c1' }) + tx(284, 78, 'so it ends below 19') + tx(284, 110, 'largest whole number:') + tx(284, 127, '18', { b: 1, z: 15 });
    return [430, 168, s];
  };

  F.avgvalue = function () {
    var g = plot({ at: [36, 8, 230, 140], x: [2, 9], y: [0, 6], xt: [3, 8], yt: [[3.2, '16/5'], [0, '0']], yw: 34 }), f = function (x) { return 3.2 + 1.7 * Math.sin((x - 3) * 2 * Math.PI / 5); }, p = [[g.X(3), g.Y(0)]], x;
    for (x = 3; x <= 8.001; x += 0.1) p.push([g.X(x), g.Y(f(x))]); p.push([g.X(8), g.Y(0)]);
    var s = pa(poly(p) + 'Z', 'none', 0, 'l1') + bx(g.X(3), g.Y(3.2), g.X(8) - g.X(3), g.Y(0) - g.Y(3.2), 'none', 'c2', 2.6) + g.s + g.f(f, 3, 8, 'c1', 3);
    s += tx(282, 40, 'under the curve: 16', { b: 1, c: 'c1' }) + tx(282, 72, 'the rectangle: 16 too', { b: 1, c: 'c2' }) + tx(282, 89, '5 wide, 16/5 high') + tx(282, 122, 'the hill fills', { c: S }) + tx(282, 138, 'the valley', { c: S });
    return [420, 168, s];
  };

  F.socks = function () {
    var s = '', k, sock = function (x, y, l, c) { return pa('M' + x + ' ' + y + 'h11v18q0 3 3 5l5 4q4 4 0 8q-4 4 -9 1l-9 -7q-2 -2 -2 -5z', c, 1.8, l); };
    for (k = 0; k < 6; k++) s += sock(16 + k * 25, 34, 'c2', 'c2'); for (k = 0; k < 8; k++) s += sock(182 + k * 25, 34, 'paper', 'soft'); s += sock(152, 104, 'c1', 'c1') + sock(180, 104, 'c1', 'c1');
    s += tx(82, 22, '6 red', { a: 'm', b: 1, c: 'c2' }) + tx(282, 22, '8 white', { a: 'm', b: 1 }) + tx(140, 126, 'then 2 blue', { a: 'e', b: 1, c: 'c1' }) + tx(220, 126, '6 + 8 + 2 = 16', { b: 1, z: 16 }) + tx(210, 92, 'the worst luck first', { a: 'm', c: S });
    return [420, 148, s];
  };

  F.collinear = function () {
    var s = '', A = [[24, 122], [94, 92], [164, 62]], B = [[40, 26], [100, 34], [160, 42], [220, 50]], j, k;
    s += ln(4, 130.6, 190, 50.9, 'c1', 2.6) + ln(14, 22.5, 240, 52.7, 'c2', 2.6) + A.map(function (p) { return ci(p[0], p[1], 5.5, 'c1'); }).join('') + B.map(function (p) { return ci(p[0], p[1], 5.5, 'c2'); }).join('');
    [[214, 108], [128, 128], [196, 86], [60, 66], [214, 134], [10, 74], [148, 100]].forEach(function (p) { s += ci(p[0], p[1], 4.5, 'soft'); });
    s += tx(258, 30, '14 points: 91 pairs', { b: 1 }) + tx(258, 58, '3 on a line: 3 pairs', { c: 'c1', b: 1 }) + tx(258, 74, 'but 1 line, so −2') + tx(258, 102, '4 on a line: 6 pairs', { c: 'c2', b: 1 }) + tx(258, 118, 'but 1 line, so −5') + tx(258, 146, '91 − 2 − 5 = 84', { b: 1, z: 15 });
    return [420, 156, s];
  };

  F.pyramid = function () {
    var a = [40, 118], b = [130, 136], c = [186, 104], d = [96, 88], t = [112, 18], s = '';
    s += pa(poly([a, b, c]), 'c1', 2.6) + pa(poly([a, d, c]), 'c1', 1.8, 'none', '5 4') + [a, b, c].map(function (p) { return ln(p[0], p[1], t[0], t[1], 'c2', 2.6); }).join('') + ln(d[0], d[1], t[0], t[1], 'c2', 1.8, '5 4') + [a, b, c, d].map(function (p) { return ci(p[0], p[1], 5, 'c1'); }).join('') + ci(t[0], t[1], 5.5, 'c2');
    s += tx(212, 36, 'n edges up to the top', { b: 1, c: 'c2' }) + tx(212, 58, 'n edges around the base', { b: 1, c: 'c1' }) + tx(212, 80, 'n + 1 vertices', { b: 1 }) + ln(212, 92, 408, 92, S, 1.4) + tx(212, 112, '36 edges: 2n = 36, n = 18') + tx(212, 132, '18 + 1 = 19 vertices', { b: 1, z: 14 });
    return [420, 148, s];
  };

  F.falling = function () {
    var g = plot({ at: [40, 8, 230, 140], x: [0, 8], y: [0, 10], xt: [2, 6], yt: [[4, '4'], [8, '8']] }), f = function (x) { return 4 + 4 * Math.pow((6 - x) / 4, 1.7); };
    var s = g.s + ln(g.X(2), g.Y(8), g.X(2), g.Y(0), S, 1.2, '4 4') + ln(g.X(6), g.Y(4), g.X(6), g.Y(0), S, 1.2, '4 4') + g.f(f, 2, 6, 'c1', 3.4) + g.dot(2, 8, 'c2', 6) + g.dot(6, 4, 'c3', 6);
    s += tx(g.X(2) + 10, g.Y(8) - 6, 'f(2) = 8: the largest', { b: 1, c: 'c2', h: 1 }) + tx(g.X(6) + 10, g.Y(4) + 5, 'f(6) = 4: the smallest', { b: 1, c: 'c3', h: 1 }) + tx(296, 56, 'a slope below zero') + tx(296, 72, 'all the way: it only falls') ;
    return [440, 176, s];
  };

  F.slant = function () {
    var x = 116, y = 136, h = 112, r2 = 56, s = '';
    s += ov(x, y, r2, 13, 'l1', 'c1', 2) + pa('M' + (x - r2) + ' ' + y + 'L' + x + ' ' + (y - h) + 'L' + (x + r2) + ' ' + y, 'c1', 2.4) + ln(x, y - h, x + r2, y, 'c2', 4) + ln(x, y - h, x, y, 'c3', 2.2, '6 4') + ln(x, y, x + r2, y, 'c4', 2.6) + pa('M' + x + ' ' + (y - 10) + 'h10v10', 'ink', 1.4);
    s += tx(x - 8, y - 42, '14', { a: 'e', b: 1, c: 'c3', z: 15 }) + tx(x + 26, y + 28, '7', { a: 'm', b: 1, c: 'c4', z: 15 }) + tx(x + 38, y - 64, 'slant height', { b: 1, c: 'c2' }) + tx(272, 62, '7^2 + 14^2 = 245', { b: 1, z: 15 }) + tx(272, 86, '√245 = 15.65, about 16');
    return [420, 170, s];
  };

  F.platonic = function () {
    var s = '', x = [44, 128, 212, 296, 380], y = 58, P = function (pts) { return poly(pts) + 'Z'; }, reg = function (cx, cy, r2, n, o) { return many2(n, function (k) { var t = (o + k * 360 / n) * D; return [cx + r2 * Math.cos(t), cy + r2 * Math.sin(t)]; }); }, many2 = function (n, f) { var a = [], k; for (k = 0; k < n; k++) a.push(f(k)); return a; }, L = function (a, b) { return ln(a[0], a[1], b[0], b[1], 'c1', 1.8); };
    var a = reg(x[0], y + 6, 38, 3, -90); s += pa(P(a), 'c1', 2, 'l1') + L(a[0], [x[0] + 7, y + 14]) + L(a[1], [x[0] + 7, y + 14]) + L(a[2], [x[0] + 7, y + 14]);
    a = reg(x[1], y, 38, 6, -90); s += pa(P(a), 'c1', 2, 'l1') + [1, 3, 5].map(function (k) { return L(a[k], [x[1], y]); }).join('');
    a = reg(x[2], y, 38, 6, -90); s += pa(P(a), 'c1', 2, 'l1') + L(a[1], a[3]) + L(a[3], a[5]) + L(a[5], a[1]);
    a = reg(x[3], y, 39, 10, -90); var b = reg(x[3], y, 24, 5, -90); s += pa(P(a), 'c1', 2, 'l1') + pa(P(b), 'c1', 1.8) + b.map(function (p, k) { return L(p, a[2 * k]); }).join('');
    a = reg(x[4], y, 39, 6, -90); b = reg(x[4], y, 23, 3, -90); s += pa(P(a), 'c1', 2, 'l1') + pa(P(b), 'c1', 1.8) + L(b[0], a[0]) + L(b[0], a[1]) + L(b[0], a[5]) + L(b[1], a[1]) + L(b[1], a[2]) + L(b[1], a[3]) + L(b[2], a[3]) + L(b[2], a[4]) + L(b[2], a[5]);
    [['tetrahedron', 4], ['cube', 8], ['octahedron', 6], ['dodecahedron', 20], ['icosahedron', 12]].forEach(function (q, k) { s += tx(x[k], 118, q[0], { a: 'm', z: 11.5 }) + tx(x[k], 138, q[1], { a: 'm', b: 1, z: 17, c: 'c2' }); });
    return [424, 164, s + tx(212, 158, 'vertices: 16 is not among them', { a: 'm', c: S })];
  };

  F.lawcos = function () {
    var k = 26, cA = 11 / 14, sA = Math.sqrt(1 - cA * cA), A = [36, 128], B = [36 + 8 * k, 128], C = [36 + 7 * k * cA, 128 - 7 * k * sA], s = '';
    s += pa(poly([A, B, C]) + 'Z', 'c1', 2.6, 'l1') + ln(B[0], B[1], C[0], C[1], 'c2', 3.6) + arc(A[0], A[1], 34, 0, Math.acos(cA) / D, 'c2', 2.4) + tx(A[0] + 40, A[1] - 10, 'A', { b: 1, i: 1, c: 'c2', z: 15 }) + tx(140, 146, '8', { a: 'm', b: 1, z: 15 }) + tx((A[0] + C[0]) / 2 - 10, (A[1] + C[1]) / 2 - 4, '7', { a: 'e', b: 1, z: 15 }) + tx((B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2, '5', { b: 1, z: 15, c: 'c2' });
    s += tx(268, 40, 'the shortest side is across', {}) + tx(268, 56, 'from the smallest angle', { b: 1, c: 'c2' }) + tx(268, 90, 'cos A = (49 + 64 − 25) ÷ 112', { z: 12 }) + tx(268, 108, '= 88 ÷ 112 = 11/14', { b: 1 });
    return [436, 154, s];
  };

  F.vstretch = function () {
    var g = plot({ at: [36, 8, 250, 150], x: [0, 16], y: [-9, 9], xt: [[4, '4'], [12, '12']], yt: [[0, '0']], cross: 0 }), f = function (x) { return (x - 4) * (x - 12) / 4; }, h = function (x) { return 2 * f(x); };
    var s = g.s + ln(g.X(0), g.Y(0), g.X(16), g.Y(0), 'ink', 1.6) + g.f(f, 1, 15, 'c1', 3) + g.f(h, 2.0, 14.0, 'c2', 3) + g.dot(4, 0, 'c3', 6) + g.dot(12, 0, 'c3', 6) + ar(g.X(8), g.Y(-4) + 4, g.X(8), g.Y(-8) - 4, 'c2', 2.2);
    s += tx(300, 40, 'before', { b: 1, c: 'c1' }) + tx(300, 60, 'after: each y doubled', { b: 1, c: 'c2' }) + tx(300, 96, '2 × 0 = 0:', { b: 1, c: 'c3' }) + tx(300, 112, 'the zeroes stay at') + tx(300, 128, '4 and 12');
    return [436, 176, s];
  };

  F.spherebox = function () {
    var a = 104, x = 60, y = 50, d = 34, s = '';
    s += pa('M' + (x + d) + ' ' + (y - d) + 'h' + a + 'v' + a + 'h' + -a + 'zM' + x + ' ' + (y + a) + 'l' + d + ' ' + -d, S, 1.4, 'none', '5 4') + ci(x + a / 2 + d / 2, y + a / 2 - d / 2, 58, 'l2', 'c2', 2.4) + ov(x + a / 2 + d / 2, y + a / 2 - d / 2, 58, 16, 'none', 'c2', 1.4, 0);
    s += pa('M' + x + ' ' + y + 'h' + a + 'v' + a + 'h' + -a + 'zl' + d + ' ' + -d + 'h' + a + 'l' + -d + ' ' + d + 'M' + (x + a + d) + ' ' + (y - d) + 'v' + a + 'l' + -d + ' ' + d, 'c1', 2.2);
    s += tx(236, 50, 'cube: width^3', { b: 1, c: 'c1' }) + tx(236, 72, 'sphere: (π/6) × width^3', { b: 1, c: 'c2' }) + tx(236, 104, 'π/6 is about 0.52, so') + tx(236, 120, 'the sphere fills a bit') + tx(236, 136, 'more than half the box');
    return [420, 166, s];
  };

  F.trapezoid = function () {
    var k = 7.6, x = 26, y = 116, h = 58, s = '';
    s += pa(poly([[x, y], [x + 8 * k, y - h], [x + 32 * k, y - h], [x + 40 * k, y]]) + 'Z', 'c1', 2.6, 'l1') + ln(x + 8 * k, y - h, x + 8 * k, y, S, 1.6, '5 4') + ln(x + 32 * k, y - h, x + 32 * k, y, S, 1.6, '5 4') + ln(x, y, x + 8 * k, y - h, 'c2', 4) + pa('M' + (x + 8 * k - 9) + ' ' + y + 'v-9h9', 'ink', 1.4);
    s += tx(x + 20 * k, y - h - 9, '24', { a: 'm', b: 1, z: 15 }) + tx(x + 20 * k, y - 8, '24', { a: 'm', c: S }) + tx(x + 4 * k, y + 18, '8', { a: 'm', b: 1, z: 15 }) + tx(x + 36 * k, y + 18, '8', { a: 'm', b: 1, z: 15 }) + ar(x, y + 32, x + 40 * k, y + 32, 'ink', 1.6, { both: 1 }) + tx(x + 20 * k, y + 28, '40', { a: 'm', b: 1, z: 15, h: 1 }) + tx(x + 3 * k - 4, y - h / 2 - 8, 'leg', { a: 'e', b: 1, c: 'c2' });
    s += tx(342, 62, 'longer', { b: 1, c: 'c2' }) + tx(342, 78, 'than 8, so') + tx(342, 94, 'at least 9', { b: 1 });
    return [420, 158, s];
  };

  F.ipowers = function () {
    var s = '', cx = 116, cy = 86, u = 17, p = [], k, z = [1, 0], P = [];
    for (k = 0; k <= 4; k++) { P.push(z.slice()); z = [z[0] + z[1], z[1] - z[0]]; }
    s += ln(cx - 96, cy, cx + 60, cy, S, 1.4) + ln(cx, cy - 66, cx, cy + 76, S, 1.4) + tx(cx + 64, cy + 4, 'real', { z: 11.5, c: S }) + tx(cx + 5, cy - 58, 'imaginary', { z: 11.5, c: S });
    P.forEach(function (q, k) { var X = cx + q[0] * u, Y = cy - q[1] * u; s += ln(cx, cy, X, Y, 'c1', 1.6) + ci(X, Y, 4.5, k === 1 ? 'c2' : 'c1'); });
    s += tx(cx + P[1][0] * u + 9, cy - P[1][1] * u + 6, '1 − i', { b: 1, c: 'c2' }) + tx(cx + 8, cy - P[2][1] * u + 15, '−2i', { b: 1 }) + tx(cx + P[3][0] * u - 8, cy - P[3][1] * u + 14, 'cube', { a: 'e' }) + tx(cx + P[4][0] * u, cy - 9, '−4', { a: 'm', b: 1 });
    s += tx(222, 36, 'each time: turn 45° clockwise') + tx(222, 52, 'and grow √2 times') + tx(222, 86, '12 times: 540°, which is') + tx(222, 102, 'one and a half turns', { b: 1 }) + tx(222, 118, 'length (√2)^{12} = 64') + tx(222, 144, 'the answer: −64', { b: 1, z: 15 });
    return [420, 168, s];
  };

  F.mirrorline = function () {
    var g = plot({ at: [40, 8, 230, 150], x: [-6, 6], y: [-10, 4], xt: [-4, 0, 4], yt: [[-7, '−7'], [0, '0']], cross: 0 });
    var s = g.s + ln(g.X(-6), g.Y(0), g.X(6), g.Y(0), 'ink', 1.4) + ln(g.X(0), g.Y(-10), g.X(0), g.Y(4), 'c4', 2.6) + g.f(function (x) { return 2 * x - 7; }, -1.5, 5.5, 'c1', 3) + g.f(function (x) { return -2 * x - 7; }, -5.5, 1.5, 'c2', 3) + g.dot(0, -7, 'c4', 6);
    s += tx(286, 40, 'y = 2x − 7', { b: 1, c: 'c1', z: 14 }) + tx(286, 64, 'y = −2x − 7', { b: 1, c: 'c2', z: 14 }) + tx(286, 98, 'the point on the', { c: 'c4' }) + tx(286, 114, 'mirror does not move', { c: 'c4' });
    return [430, 176, s];
  };

  F.hyperb = function () {
    var g = plot({ at: [36, 8, 230, 150], x: [-5, 13], y: [-12, 6], xt: [[4, '4']], yt: [[-3, '−3']] }), L = [], R = [], t;
    for (t = -1.75; t <= 1.76; t += 0.05) { var X = 2 * Math.cosh(t), Y = 3 * Math.sinh(t); if (Y > -9 && Y < 9) { R.push([4 + X, -3 + Y]); L.push([4 - X, -3 + Y]); } }
    var s = g.s + g.p([[-2, -12], [10, 6]], 'c2', 2.4, '6 4') + g.p([[-2, 6], [10, -12]], S, 1.8, '6 4') + g.p(L, 'c1', 3) + g.p(R, 'c1', 3) + g.dot(4, -3, 'ink', 4);
    s += tx(282, 40, 'rising asymptote:', { b: 1, c: 'c2' }) + tx(282, 58, 'slope b/a = 3/2', { b: 1, c: 'c2', z: 15 }) + tx(282, 94, 'the centre is at (4, −3)') + tx(282, 110, 'moving it does not', { c: S }) + tx(282, 126, 'change the slope', { c: S });
    return [420, 176, s];
  };

  F.taylor = function () {
    var T = [['1 term', 1], ['2 terms', 3], ['3 terms', 5], ['4 terms', 19 / 3], ['all: e^2', Math.exp(2)]], s = '';
    T.forEach(function (q, k) { var y = 8 + k * 29, w = q[1] * 34, x = 74, c = ['c1', 'c2', 'c3', 'c4'], a = [1, 2, 2, 4 / 3], j; s += tx(66, y + 15, q[0], { a: 'e', b: k === 3 }); if (k < 4) for (j = 0; j <= k; j++) { s += bx(x, y, a[j] * 34, 20, c[j], 'paper', 1.2); x += a[j] * 34; } else { s += bx(x, y, w, 20, 'soft', null); x += w; } s += tx(x + 6, y + 15, ['1', '3', '5', '19/3 = 6.33', '7.39'][k], { b: 1 }); });
    s += tx(210, 164, 'the terms: 1, 2, 2, 4/3', { a: 'm', c: S });
    return [420, 172, s];
  };

  F.secondder = function () {
    var g = plot({ at: [36, 8, 200, 140], x: [1, 7], y: [0, 10], xt: [[4, '4']], yt: [] }), f = function (x) { return 8 - 1.1 * (x - 4) * (x - 4) + 0.05 * Math.pow(x - 4, 3); };
    var s = g.s + ln(g.X(4), g.Y(8), g.X(4), g.Y(0), S, 1.2, '4 4') + g.f(f, 1.5, 6.6, 'c1', 3.4) + ln(g.X(2.6), g.Y(8), g.X(5.4), g.Y(8), 'c2', 2.6) + g.dot(4, 8, 'c2', 6);
    s += tx(256, 34, 'first derivative 0:', { b: 1, c: 'c2' }) + tx(256, 50, 'the top is flat') + tx(256, 84, 'second derivative −6:', { b: 1, c: 'c1' }) + tx(256, 100, 'it bends down') + tx(256, 132, 'a local maximum', { b: 1 });
    return [420, 176, s];
  };

  F.twotri = function () {
    var k = 8.6, s = '', t = function (x, y, a, b, la, lb, lc, hc) { var o = pa(poly([[x, y], [x + a * k, y], [x, y - b * k]]) + 'Z', 'c1', 2.4, 'l1') + pa('M' + x + ' ' + (y - 10) + 'h10v10', 'ink', 1.4); return o + tx(x + a * k / 2, y + 18, la, { a: 'm', b: 1, z: 15, c: la.length > 2 ? 'c2' : 'ink' }) + tx(x - 7, y - b * k / 2 + 5, lb, { a: 'e', b: 1, z: 15 }) + tx(x + a * k / 2 + 10, y - b * k / 2 - 8, lc, { b: 1, z: 15, c: lc.length > 2 ? 'c2' : 'ink' }); };
    s += t(40, 112, Math.sqrt(176), 7, '√176', '7', '15') + t(252, 112, 15, 7, '15', '7', '√274') + tx(98, 156, '15 is the hypotenuse:', { a: 'm' }) + tx(98, 172, 'about 13', { a: 'm', b: 1, c: 'c2' }) + tx(316, 156, '15 is a leg:', { a: 'm' }) + tx(316, 172, 'about 17', { a: 'm', b: 1, c: 'c2' });
    return [420, 180, s];
  };
})(Figs.F, Figs.k);
