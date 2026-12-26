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

  /* ---------------------------------------------------------------- the third 50 questions */

  /* words centred on x: plain, and bold */
  function mt(x, y, s, c, z) { return tx(x, y, s, { a: 'm', c: c, z: z }); }
  function mb(x, y, s, c, z) { return tx(x, y, s, { a: 'm', b: 1, c: c, z: z }); }
  /* x and y axes that cross at (0, 0): the window in units, the scale in px */
  function axes(ox, oy, u, a, b, c, d, xn, yn) {
    var X = function (x) { return ox + x * u; }, Y = function (y) { return oy - y * u; };
    return { X: X, Y: Y, s: ar(X(a), oy, X(b), oy, S, 1.6) + ar(ox, Y(c), ox, Y(d), S, 1.6) + tx(X(b) + 5, oy + 4, xn || 'x', { i: 1 }) + tx(ox + 7, Y(d) + 8, yn || 'y', { i: 1 }) };
  }
  /* a square mark for a right angle: at p, along the two directions u and v */
  function square(p, u, v, z) { return pa('M' + K.r(p[0] + u[0] * z) + ' ' + K.r(p[1] + u[1] * z) + 'L' + K.r(p[0] + (u[0] + v[0]) * z) + ' ' + K.r(p[1] + (u[1] + v[1]) * z) + 'L' + K.r(p[0] + v[0] * z) + ' ' + K.r(p[1] + v[1] * z), 'ink', 1.6); }

  F.cxabs = function () {
    var g = axes(40, 116, 18, -1.4, 8, -2.6, 6.2, 'real', 'i'), X = g.X, Y = g.Y, s = g.s, one = function (a, b, c, t, dx, dy) { return ln(X(0), Y(0), X(a), Y(b), c, 2.6) + ci(X(a), Y(b), 4.6, c) + tx(X(a) + dx, Y(b) + dy, t, { b: 1, c: c }); };
    s += one(1, 3, 'c1', '1 + 3i', -4, -9) + one(2, -1, 'c2', '2 − i', 8, 8) + one(5, 5, 'c3', '5 + 5i', 8, -2);
    s += tx(214, 38, '1 + 3i:  √(1 + 9) = √10', { c: 'c1' }) + tx(214, 60, '2 − i:  √(4 + 1) = √5', { c: 'c2' }) + tx(214, 90, 'the product: √10 × √5') + tx(214, 108, '= √50 = 5√2', { b: 1, c: 'c3', z: 15 }) + tx(214, 142, 'The lengths multiply.');
    return [410, 172, s];
  };

  F.rotpoint = function () {
    var g = axes(118, 86, 10.5, -10, 14, -7, 7.4), X = g.X, Y = g.Y, s = g.s, c = [1, -4], p = [-7, 6], q = [11, 4], r = Math.hypot(8, 10);
    s += ln(X(1), Y(-4), X(-7), Y(6), 'c1', 2.4) + ln(X(1), Y(-4), X(11), Y(4), 'c2', 2.4) + arc(X(1), Y(-4), r * 10.5 * 0.72, 126, 42, 'c3', 2.2, { head: 1 });
    s += ci(X(1), Y(-4), 4.6, 'ink') + ci(X(-7), Y(6), 5, 'c1') + ci(X(11), Y(4), 5, 'c2') + tx(X(1) + 8, Y(-4) + 14, '(1, −4)') + tx(X(-7) - 4, Y(6) - 9, '(−7, 6)', { a: 'm', b: 1, c: 'c1' }) + tx(X(11) + 2, Y(4) - 10, '(11, 4)', { a: 'm', b: 1, c: 'c2' }) + square([X(1), Y(-4)], [-8 / r, -10 / r], [10 / r, -8 / r], 11);
    s += tx(292, 44, 'from the centre:') + tx(292, 64, '8 left and 10 up', { c: 'c1', b: 1 }) + tx(292, 92, 'after the turn:') + tx(292, 112, '10 right and 8 up', { c: 'c2', b: 1 }) + tx(292, 142, '1 + 10 = 11, −4 + 8 = 4');
    return [434, 164, s];
  };

  F.implies = function () {
    var s = '', X = [60, 130, 240], rows = [['T', 'T', 'true'], ['F', 'T', 'true'], ['T', 'F', 'false'], ['F', 'F', 'true']];
    s += bx(14, 34, 286, 56, 'l3') + bx(14, 10, 286, 24, 'fill') + mb(60, 27, 'A') + mb(130, 27, 'B') + mb(240, 27, 'A implies B');
    rows.forEach(function (r, k) { var y = 53 + k * 28; r.forEach(function (v, j) { s += mb(X[j], y, v, j === 2 ? (v === 'true' ? 'c3' : 'c2') : null, 14); }); s += ln(14, 34 + k * 28, 300, 34 + k * 28, 'grid', 1.4); });
    s += bx(14, 10, 286, 136, 'none', S, 1.8) + ln(95, 10, 95, 146, 'grid', 1.4) + ln(166, 10, 166, 146, 'grid', 1.4) + tx(312, 56, 'B is true:', { b: 1, c: 'c3' }) + tx(312, 74, 'true both times') + tx(312, 116, 'broken promise', { c: 'c2' });
    return [420, 154, s];
  };

  F.bothheads = function () {
    var s = mb(104, 18, 'the first flip') + mt(36, 80, 'Alice') + mt(118, 40, 'Bob'), n = ['H', 'T'], i, j, c = [['l3', 'c3', 'tie'], ['l5', 'c5', 'no tie'], ['l5', 'c5', 'no tie'], ['fill', S, 'again']];
    s = mt(150, 16, 'Bob’s first flip') + '<g transform="rotate(-90 20 98)">' + mt(20, 102, 'Alice’s first flip') + '</g>';
    for (i = 0; i < 2; i++) { s += mb(110 + i * 84, 34, n[i]) + mb(50, 76 + i * 58, n[i]); for (j = 0; j < 2; j++) { var q = c[i * 2 + j]; s += bx(68 + j * 84, 42 + i * 58, 84, 58, q[0], q[1], 2) + mb(110 + j * 84, 76 + i * 58, q[2], q[1], 15); } }
    s += tx(256, 60, 'both tails: start over,') + tx(256, 76, 'nothing is decided') + tx(256, 106, 'three cases decide,') + tx(256, 122, 'one is a tie:') + tx(256, 146, '1/3', { b: 1, z: 18, c: 'c3' });
    return [410, 166, s];
  };

  F.yintercept = function () {
    var u = 10, X = function (x) { return 60 + x * 26; }, Y = function (y) { return 14 + (1 - y) * u; }, s = ar(X(-1), Y(0), X(5), Y(0), S, 1.6) + ar(X(0), Y(-15), X(0), Y(2), S, 1.6), k;
    s += ln(X(-0.4), Y(-14.6), X(3.7), Y(1.8), 'c1', 2.8);
    for (k = 3; k > 0; k--) s += pa('M' + X(k) + ' ' + Y(4 * k - 13) + 'H' + X(k - 1) + 'V' + Y(4 * k - 17), 'c5', 2, 'none', '4 3') + tx(X(k - 1) - 6, Y(4 * k - 15) + 5, '4', { a: 'e', c: 'c5', b: 1 });
    s += ci(X(3), Y(-1), 5, 'c2') + ci(X(0), Y(-13), 5, 'c2') + tx(X(3) + 10, Y(-1) + 14, '(3, −1)', { b: 1, c: 'c2' }) + tx(X(0) + 12, Y(-13) + 7, '(0, −13)', { b: 1, c: 'c2' });
    s += tx(238, 46, 'slope 4: one step left') + tx(238, 62, 'takes the line 4 down') + tx(238, 96, '−1 − 3 × 4 = ' + '−13', { b: 1, z: 15 });
    return [400, 176, s];
  };

  F.arcCD = function () {
    var X = 104, Y = 90, r = 72, P = function (a) { return [X + r * Math.cos(a * D), Y - r * Math.sin(a * D)]; }, A = P(200), B = P(110), C = P(110 - 72), E = P(110 - 174), s;
    s = ci(X, Y, r, 'fill', S, 2) + arc(X, Y, r, 38, -64, 'c2', 5) + ln(A[0], A[1], B[0], B[1], 'ink', 2) + ln(A[0], A[1], C[0], C[1], 'ink', 2) + ln(A[0], A[1], E[0], E[1], 'ink', 2);
    var an = function (p) { return Math.atan2(A[1] - p[1], p[0] - A[0]) / D; };
    s += arc(A[0], A[1], 34, an(B), an(C), 'c1', 2.2) + arc(A[0], A[1], 42, an(C), an(E), 'c2', 2.6);
    [[A, 'A', -11, 5], [B, 'B', -4, -8], [C, 'C', 11, 0], [E, 'D', 8, 14]].forEach(function (q) { s += ci(q[0][0], q[0][1], 4, 'ink') + mb(q[0][0] + q[2], q[0][1] + q[3], q[1], null, 15); });
    s += tx(A[0] + 30, A[1] - 38, '36°', { c: 'c1', b: 1, z: 12 }) + tx(A[0] + 48, A[1] + 6, '51°', { c: 'c2', b: 1 }) + tx(212, 46, 'angle CAD = 87° − 36° = ' + (87 - 36) + '°', { c: 'c2', b: 1 }) + tx(212, 78, 'A lies on the circle, so') + tx(212, 94, 'the arc is twice the angle:') + tx(212, 122, '2 × 51° = ' + 2 * (87 - 36) + '°', { b: 1, z: 16, c: 'c2' });
    return [420, 178, s];
  };

  F.givenB = function () {
    var s = bx(12, 12, 230, 148, 'fill', S, 1.8, 4), x1 = 92, x2 = 150, y = 88, r1 = 46, r2 = 60, d = x2 - x1;
    var a = (d * d + r1 * r1 - r2 * r2) / (2 * d), h = Math.sqrt(r1 * r1 - a * a), px = x1 + a, sh = 'M' + K.r(px) + ' ' + K.r(y - h) + 'A' + r1 + ' ' + r1 + ' 0 0 1 ' + K.r(px) + ' ' + K.r(y + h) + 'A' + r2 + ' ' + r2 + ' 0 0 1 ' + K.r(px) + ' ' + K.r(y - h) + 'Z';
    s += ci(x2, y, r2, 'l1', 'c1', 2.4) + pa(sh, 'none', 0, 'l2') + ci(x1, y, r1, 'none', 'c2', 2.4) + ci(x2, y, r2, 'none', 'c1', 2.4) + mb(62, 40, 'A', 'c2', 16) + mb(214, 46, 'B', 'c1', 16) + mb(113, 94, '0.3', null, 15) + mb(172, 94, '0.4', null, 15) + mb(68, 94, '0.1', null, 15) + mt(32, 152, '0.2');
    s += tx(262, 48, 'B has happened:') + tx(262, 64, 'only the blue circle counts', { c: 'c1', z: 12 }) + tx(262, 98, '0.3 ÷ (0.3 + 0.4)') + tx(262, 122, '= 3/7', { b: 1, z: 17 });
    return [430, 168, s];
  };

  F.octprism = function () {
    var X = 110, r = 72, q = 0.34, h = 78, T = 40, P = function (k, y) { var a = (k * 45 + 22.5) * D; return [X + r * Math.cos(a), y + r * q * Math.sin(a)]; }, s = '', k, top = [], bot = [];
    for (k = 0; k < 8; k++) { top.push(P(k, T)); bot.push(P(k, T + h)); }
    for (k = 0; k < 8; k++) { var n = (k + 1) % 8, back = k >= 4 && k <= 6; if (back) s += pa(poly([bot[k], bot[n]]), S, 1.6, 'none', '4 4'); if (k >= 5 && k <= 6) s += pa(poly([top[k], bot[k]]), S, 1.6, 'none', '4 4'); }
    [7, 0, 1, 2, 3].forEach(function (i) { var n = (i + 1) % 8; s += pa(poly([top[i], top[n], bot[n], bot[i]]) + 'Z', 'c1', 2.2, i % 2 ? 'l1' : 'paper'); });
    s += pa(poly(top) + 'Z', 'c2', 2.4, 'l2');
    s += tx(214, 40, 'top 8 + bottom 8 + upright 8') + tx(214, 60, '= ' + 3 * 8 + ' edges', { b: 1 }) + tx(214, 94, '8 sides', { c: 'c1', b: 1 }) + tx(214, 112, 'and a top and a bottom', { c: 'c2', b: 1 }) + tx(214, 138, '8 + 2 = ' + (8 + 2) + ' faces', { b: 1, z: 15 });
    return [410, 160, s];
  };

  F.boxdiag = function () {
    var u = 20, P = function (x, y, z) { return [38 + y * 38 + x * 26 * 0.9, 142 - z * u + 0 - x * 17]; }, L = function (a, b, c, w, d) { return ln(a[0], a[1], b[0], b[1], c, w, d); }, O = P(0, 0, 0), E = P(1, 3, 6), s = '', e = S;
    /* x goes back, y to the right, z up */
    s += L(P(1, 0, 0), O, e, 1.6, '4 4') + L(P(1, 0, 0), P(1, 3, 0), e, 1.6, '4 4') + L(P(1, 0, 0), P(1, 0, 6), e, 1.6, '4 4');
    s += L(O, P(0, 3, 0), 'c1', 2.4) + L(P(0, 3, 0), P(1, 3, 0), 'c1', 2.4) + L(P(1, 3, 0), E, 'c1', 2.4) + L(O, P(0, 0, 6), e, 1.8) + L(P(0, 0, 6), P(0, 3, 6), e, 1.8) + L(P(0, 3, 0), P(0, 3, 6), e, 1.8) + L(P(0, 3, 6), E, e, 1.8) + L(P(1, 0, 6), E, e, 1.8) + L(P(0, 0, 6), P(1, 0, 6), e, 1.8);
    s += L(O, E, 'c2', 3.2) + ci(O[0], O[1], 4.4, 'c2') + ci(E[0], E[1], 4.4, 'c2') + mb(94, 158, '3', 'c1') + tx(168, 144, '1', { b: 1, c: 'c1' }) + tx(184, 72, '6', { b: 1, c: 'c1' }) + tx(4, 158, '(0, 0, 0)') + tx(182, 14, '(1, 3, 6)', { b: 1, c: 'c2' });
    s += tx(246, 60, '1^2 + 3^2 + 6^2') + tx(246, 82, '= 1 + 9 + 36 = ' + (1 + 9 + 36)) + tx(246, 114, 'distance = √46', { b: 1, z: 15, c: 'c2' });
    return [400, 166, s];
  };

  F.cubicroots = function () {
    var f = function (x) { return x * x * x + 2 * x * x - 25 * x - 50; }, g = plot({ at: [44, 10, 250, 136], x: [-7, 7], y: [-140, 60], xt: [-6, -4, -2, 0, 2, 4, 6], yt: [-100, -50, 0, 50], yw: 34 }), s = g.s;
    s += bx(g.X(-7), 10, g.X(0) - g.X(-7), 136, 'l3', null, 0, 0).replace('/>', ' opacity="0.5"/>') + ln(44, g.Y(0), 294, g.Y(0), 'ink', 1.8) + ln(g.X(0), 10, g.X(0), 146, 'ink', 1.8) + g.f(f, -6.6, 5.68, 'c1', 2.8) + g.dot(-5, 0, 'c3', 6) + g.dot(-2, 0, 'c3', 6) + g.dot(5, 0, S, 5);
    s += mb(g.X(-5) - 13, g.Y(0) - 9, '−5', 'c3') + mb(g.X(-2) + 14, g.Y(0) - 9, '−2', 'c3') + mb(g.X(5) - 9, g.Y(0) - 9, '5', S) + tx(306, 36, 'x + 2 = 0', { b: 1, c: 'c3' }) + tx(306, 54, 'x + 5 = 0', { b: 1, c: 'c3' }) + tx(306, 72, 'x − 5 = 0', { c: S }) + tx(306, 106, 'Only the two') + tx(306, 122, 'negative ones') + tx(306, 138, 'are asked for.');
    return [410, 170, s];
  };

  F.base7 = function () {
    var s = '', k, r, c; for (k = 0; k < 24; k++) { r = Math.floor(k / 7); c = k % 7; s += ci(34 + c * 26, 34 + r * 30, 8, r < 3 ? 'c1' : 'c2'); }
    for (r = 0; r < 3; r++) s += bx(18, 20 + r * 30, 188, 28, 'none', 'c1', 1.8, 14);
    s += tx(222, 70, '3 sevens', { b: 1, c: 'c1', z: 15 }) + tx(222, 129, '3 ones', { b: 1, c: 'c2', z: 15 }) + tx(312, 50, '4 × 6 = ' + 4 * 6) + tx(312, 74, '= 3 × 7 + 3') + tx(312, 108, 'base 7: 33', { b: 1, z: 16 });
    return [420, 150, s];
  };

  F.ijkring = function () {
    var X = 90, Y = 92, r = 56, s = '', P = [[90, 'i', 'c1'], [-30, 'j', 'c2'], [210, 'k', 'c3']]; [[68, -8], [-52, -128], [188, 112]].forEach(function (a) { s += arc(X, Y, r, a[0], a[1], S, 2.6, { head: 1 }); });
    P.forEach(function (q) { var x = X + r * Math.cos(q[0] * D), y = Y - r * Math.sin(q[0] * D); s += ci(x, y, 17, 'l' + q[2][1], q[2], 2.2) + tx(x, y + 6, q[1], { a: 'm', b: 1, i: 1, z: 18, c: q[2] }); });
    s += tx(184, 36, 'with the arrow: plus', { b: 1 }) + tx(184, 55, 'i × j = k', { i: 1 }) + tx(184, 82, 'against it: minus', { b: 1 }) + tx(184, 101, 'k × j = −i', { i: 1 }) + tx(184, 128, 'itself: j × j = 0');
    s += tx(300, 55, '3i × j = 3k', { c: 'c3', b: 1 }) + tx(300, 101, 'k × j = −i', { c: 'c1', b: 1 }) + tx(300, 128, '2j × j = 0', { c: S }) + tx(184, 160, 'together: −i + 3k', { b: 1, z: 15 });
    return [410, 174, s];
  };

  F.asymptotes = function () {
    var f = function (x) { return (12 * x * x - 5 * x + 4) / (9 * x * x - 16); }, g = plot({ at: [38, 10, 240, 146], x: [-6, 6], y: [-6, 8], xt: [-4, -2, 0, 2, 4], yt: [-4, 0, 4, 8], yw: 26 }), a = 4 / 3, s = g.s + ln(38, g.Y(0), 278, g.Y(0), S, 1.4) + ln(g.X(0), 10, g.X(0), 156, S, 1.4), cut = function (x1, x2) { var p = [], x; for (x = x1; x <= x2; x += 0.02) { var y = f(x); if (y <= 8 && y >= -6) p.push([g.X(x), g.Y(y)]); } return pa(poly(p), 'c1', 2.8); };
    s += cut(-6, -a - 0.01) + cut(-a + 0.01, a - 0.01) + cut(a + 0.01, 6) + ln(g.X(a), 10, g.X(a), 156, 'c2', 2, '6 4') + ln(g.X(-a), 10, g.X(-a), 156, 'c2', 2, '6 4') + ln(38, g.Y(a), 278, g.Y(a), 'c3', 2, '6 4');
    s += tx(292, 34, 'the bottom is zero:', { c: 'c2', b: 1 }) + tx(292, 52, '9x^2 = 16') + tx(292, 70, 'x = 4/3 and x = −4/3') + tx(292, 104, 'far away:', { c: 'c3', b: 1 }) + tx(292, 122, 'y → 12/9 = 4/3');
    return [430, 180, s];
  };

  F.lastdigits = function () {
    var s = '', k, end = [], hit; for (k = 0; k < 10; k++) { end.push(k * k % 10); s += bx(14 + k * 38, 18, 34, 26, 'fill', S, 1.4, 4) + mt(31 + k * 38, 36, k, null, 15) + pa('M' + (31 + k * 38) + ' 46L' + (31 + (k * k % 10) * 38) + ' 88', 'c1', 1.8) + K.head(31 + (k * k % 10) * 38, 92, Math.atan2(44, ((k * k % 10) - k) * 38), 'c1', 7); }
    for (k = 0; k < 10; k++) { hit = end.indexOf(k) >= 0; s += bx(14 + k * 38, 96, 34, 28, hit ? 'l3' : 'l2', hit ? 'c3' : 'c2', 1.8, 4) + mb(31 + k * 38, 115, k, hit ? 'c3' : 'c2', 15); }
    s += tx(14, 12, 'last digit of the number', { z: 12 }) + tx(14, 142, 'last digit of its square: never', {}) + tx(204, 142, end.sort(function (a, b) { return a - b; }) && [2, 3, 7, 8].join(', '), { b: 1, c: 'c2' });
    return [404, 150, s];
  };

  F.trineq = function () {
    var s = '', tri = function (x, y, x1, c, l, t) { /* sides x1, 30, 4 x1 */ var u = 4.6, a = x1 * u, b = 30 * u, d = 4 * x1 * u, p = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - p * p)); return pa('M' + x + ' ' + y + 'L' + K.r(x + p) + ' ' + K.r(y - h) + 'L' + K.r(x + d) + ' ' + y + 'Z', c, 2.4, l) + mt(x + d / 2, y + 17, 4 * x1, c) + tx(x + p / 2 - 6, y - h / 2 - 6, x1, { a: 'e', c: c }) + mt(x + (p + d) / 2 + 8, y - h / 2 - 8, 30, c) + tx(220, y - 14, t, {}); };
    s += tri(20, 62, 9, 'c3', 'l3', '9 + 30 = 39, more than 36') + tx(220, 66, 'perimeter 9 + 36 + 30 = ' + (9 + 36 + 30), { b: 1, c: 'c3' });
    s += ln(20, 130, 20 + 40 * 4.6, 130, 'c2', 3) + ci(20, 130, 4, 'c2') + ci(66, 130, 4, 'c2') + ci(204, 130, 4, 'c2') + mt(43, 122, 10, 'c2') + mt(136, 122, 30, 'c2') + mt(112, 148, 40, 'c2') + tx(220, 126, '10 + 30 = 40:') + tx(220, 142, 'flat, not a triangle', { b: 1, c: 'c2' });
    return [410, 156, s];
  };

  F.discrim = function () {
    var g = plot({ at: [36, 10, 200, 136], x: [-1, 6], y: [-2, 14], xt: [0, 1, 2, 3, 4, 5, 6], yt: [0, 5, 10], yw: 24 }), f = function (x) { return x * x - 5 * x + 9; }, s = g.s + ln(36, g.Y(0), 236, g.Y(0), 'ink', 2) + ln(g.X(0), 10, g.X(0), 146, S, 1.4) + g.f(f, -0.85, 5.85, 'c1', 3) + g.dot(2.5, 2.75, 'c2', 5) + ar(g.X(2.5), g.Y(2.4), g.X(2.5), g.Y(0.15), 'c2', 2, { both: 1 }) + tx(g.X(2.5) + 8, g.Y(1), 'a gap', { c: 'c2', b: 1 });
    s += tx(252, 40, 'b^2 − 4ac') + tx(252, 60, '= 25 − 36 = −11', { b: 1, z: 15 }) + tx(252, 94, 'below zero: no real root,') + tx(252, 110, 'so it never meets') + tx(252, 126, 'the x-axis');
    return [410, 170, s];
  };

  F.segment60 = function () {
    var X = 30, Y = 150, r = 134, P = function (a) { return [X + r * Math.cos(a * D), Y - r * Math.sin(a * D)]; }, A = P(0), B = P(60), s;
    s = pa('M' + X + ' ' + Y + 'L' + poly([A]).slice(1) + 'A' + r + ' ' + r + ' 0 0 0 ' + K.r(B[0]) + ' ' + K.r(B[1]) + 'Z', 'c2', 2.4, 'l2') + pa(poly([[X, Y], A, B]) + 'Z', 'c1', 2.2, 'l1') + arc(X, Y, 26, 0, 60, 'ink', 1.8) + tx(X + 30, Y - 14, '60°', { b: 1 }) + mt(X + r / 2, Y + 17, '6') + tx(X + 24, 86, '6', { a: 'e' }) + ar(212, 60, 152, 82, 'c2', 1.8);
    s += tx(218, 62, 'the segment', { b: 1, c: 'c2' }) + tx(218, 92, 'slice: 1/6 × 36π = 6π') + tx(218, 112, 'triangle: 9√3', { c: 'c1' }) + tx(218, 138, '6π − 9√3, about ' + (6 * Math.PI - 9 * Math.sqrt(3)).toFixed(2), { b: 1 });
    return [410, 174, s];
  };

  F.diag15 = function () {
    var X = 88, Y = 88, r = 74, s = '', k, P = function (k) { var a = (90 + k * 24) * D; return [X + r * Math.cos(a), Y - r * Math.sin(a)]; }, all = [];
    for (k = 0; k < 15; k++) all.push(P(k)); s += pa(poly(all) + 'Z', 'ink', 2.2, 'fill');
    for (k = 2; k < 14; k++) s += ln(all[0][0], all[0][1], all[k][0], all[k][1], 'c1', 1.8); all.forEach(function (p, i) { s += ci(p[0], p[1], i ? 3.2 : 5.5, i ? (i === 1 || i === 14 ? 'c2' : 'ink') : 'c1'); });
    s += tx(192, 40, 'from one corner: 15 − 3 = 12', { c: 'c1', b: 1 }) + tx(192, 58, 'not to itself or its two neighbours') + tx(192, 92, 'Each diagonal has two ends:') + tx(192, 116, '15 × 12 ÷ 2 = ' + 15 * 12 / 2, { b: 1, z: 16 });
    return [410, 172, s];
  };

  F.incircle = function () {
    var u = 6.6, X = 28, Y = 122, P = function (x, y) { return [X + x * u, Y - y * u]; }, A = P(0, 0), B = P(35, 0), C = P(0, 12), I = P(5, 5), h = [35 * 12 / 37 / 37, 0], n = [12 / 37, 35 / 37], T = P(5 + 5 * n[0], 5 + 5 * n[1]), s;
    s = pa(poly([A, B, C]) + 'Z', 'ink', 2.4, 'fill') + ci(I[0], I[1], 5 * u, 'l1', 'c1', 2.4) + ln(I[0], I[1], P(5, 0)[0], Y, 'c2', 2.2) + ln(I[0], I[1], X, I[1], 'c2', 2.2) + ln(I[0], I[1], T[0], T[1], 'c2', 2.2) + ci(I[0], I[1], 3.6, 'c2') + tx(I[0] + 4, I[1] + 20, 'r', { b: 1, i: 1, c: 'c2', z: 15 });
    s += mt(X + 118, Y + 18, 35) + tx(X - 5, Y - 45, 12, { a: 'e' }) + tx(P(18, 6)[0] + 8, P(18, 6)[1] - 10, 37) + tx(246, 20, 'area = ½ × 12 × 35 = ' + 0.5 * 12 * 35) + tx(246, 40, 'half the way around:') + tx(246, 56, '(12 + 35 + 37) ÷ 2 = ' + (12 + 35 + 37) / 2) + tx(266, 84, 'r = ' + 210 + ' ÷ ' + 42 + ' = ' + 210 / 42, { b: 1, z: 15, c: 'c2' });
    return [420, 148, s];
  };

  F.stretchzero = function () {
    var f = function (x) { return 0.09 * (x - 6) * (x + 3); }, g = plot({ at: [36, 24, 300, 116], x: [0, 14], y: [-3.1, 3], xt: [0, 2, 4, 6, 8, 10, 12, 14], grid: false }), s = g.s + ln(36, g.Y(0), 336, g.Y(0), 'ink', 1.8) + g.f(f, 0, 9.0, 'c1', 2.8) + g.f(function (x) { return f(x / 2); }, 0, 14, 'c2', 2.8) + g.dot(6, 0, 'c1', 5.5) + g.dot(12, 0, 'c2', 5.5);
    s += mb(g.X(6), g.Y(0) - 11, '6', 'c1', 15) + mb(g.X(12), g.Y(0) - 11, '12', 'c2', 15) + ar(g.X(0), g.Y(-2.3), g.X(6), g.Y(-2.3), 'c1', 1.8) + ar(g.X(0), g.Y(-2.75), g.X(12), g.Y(-2.75), 'c2', 1.8) + tx(g.X(8.4), g.Y(2.6), 'f(x)', { b: 1, c: 'c1', a: 'e' }) + tx(346, 128, 'f(x/2)', { b: 1, c: 'c2' }).replace('y="128"', 'y="' + K.r(g.Y(0.9)) + '"') + tx(346, 112, 'x/2 = 6') + tx(346, 130, 'x = 12', { b: 1, c: 'c2' });
    return [410, 166, s];
  };

  F.sin3x = function () {
    var g = plot({ at: [40, 12, 230, 128], x: [0, 1.75], y: [-1.15, 1.15], xt: [[0, '0'], [Math.PI / 3, 'π/3'], [Math.PI / 2, 'π/2']], yt: [-1, 0, 1], yw: 24 }), f = function (x) { return Math.sin(3 * x); }, area = function (a, b, l) { var p = [[g.X(a), g.Y(0)]], x; for (x = a; x <= b + 0.001; x += (b - a) / 40) p.push([g.X(x), g.Y(f(x))]); p.push([g.X(b), g.Y(0)]); return pa(poly(p) + 'Z', 'none', 0, l); }, s = g.s;
    s += area(0, Math.PI / 3, 'l3') + area(Math.PI / 3, Math.PI / 2, 'l2') + ln(40, g.Y(0), 270, g.Y(0), 'ink', 1.6) + g.f(f, 0, 1.75, 'c1', 2.8) + mb(g.X(Math.PI / 6), g.Y(0.4), '+2/3', 'c3', 15) + mb(g.X(1.38), g.Y(-0.42), '−1/3', 'c2', 14);
    s += tx(286, 48, 'one hump up: 2/3', { c: 'c3' }) + tx(286, 68, 'half a hump down: 1/3', { c: 'c2' }) + tx(286, 98, '2/3 − 1/3 = 1/3', { b: 1, z: 15 });
    return [424, 164, s];
  };

  F.taylorsin = function () {
    var g = plot({ at: [38, 10, 236, 134], x: [0, 4], y: [-1.2, 2.2], xt: [0, 1, 2, 3, 4], yt: [-1, 0, 1, 2], yw: 24 }), P = [function (x) { return x; }, function (x) { return x - x * x * x / 6; }, function (x) { return x - x * x * x / 6 + Math.pow(x, 5) / 120; }], s = g.s + ln(38, g.Y(0), 274, g.Y(0), S, 1.4);
    s += g.f(P[0], 0, 2.15, 'c5', 2, '5 4') + g.f(P[1], 0, 2.86, 'c4', 2, '5 4') + g.f(Math.sin, 0, 4, 'c1', 3.4) + g.f(P[2], 0, 3.98, 'c2', 2.4) + g.dot(2, 14 / 15, 'c2', 5);
    s += tx(g.X(2.2), g.Y(2.0), '1 term', { c: 'c5', b: 1 }) + tx(g.X(2.55), g.Y(-0.75), '2 terms', { c: 'c4', b: 1, a: 'e' }) + tx(g.X(3.62), g.Y(1.3), '3 terms', { c: 'c2', b: 1, a: 'e' }) + tx(g.X(3.2), g.Y(-0.95), 'sin x', { c: 'c1', b: 1 });
    s += tx(290, 40, 'at x = 2:') + tx(290, 62, '2 − 8/6 + 32/120') + tx(290, 84, '= 14/15 = ' + (14 / 15).toFixed(4), { b: 1, c: 'c2' }) + tx(290, 112, 'sin 2 = ' + Math.sin(2).toFixed(4), { c: 'c1' });
    return [424, 170, s];
  };

  F.compassrose = function () {
    var X = 110, Y = 96, r = 62, s = ci(X, Y, r, 'fill', S, 2), n = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'], P = function (k, q) { var a = (90 - k * 22.5) * D; return [X + q * Math.cos(a), Y - q * Math.sin(a)]; };
    n.forEach(function (t, k) { var a = P(k, r), b = P(k, r - (k % 4 ? 6 : 12)), c = P(k, r + (k % 4 ? 17 : 12)), hot = t === 'NNW' ? 'c1' : t === 'ENE' ? 'c2' : null; s += ln(a[0], a[1], b[0], b[1], S, 1.6); if (hot || k % 4 === 0) s += mb(c[0] + (t === 'NNW' ? -4 : t === 'ENE' ? 3 : 0), c[1] + 5, t, hot, hot ? 14 : 13); });
    var u = P(15, 50), v = P(3, 50); s += ar(X, Y, u[0], u[1], 'c1', 3.4) + ar(X, Y, v[0], v[1], 'c2', 3.4) + arc(X, Y, 30, 107, 28, 'c3', 2.2, { head: 1 });
    s += tx(222, 48, 'A quarter turn is 4 of') + tx(222, 64, 'the 16 directions:') + tx(222, 92, 'NNW, N, NNE, NE, ENE', { b: 1 }) + tx(222, 120, 'clockwise: north goes', {}) + tx(222, 136, 'to the east side');
    return [410, 182, s];
  };

  F.sinconcave = function () {
    var g = plot({ at: [36, 14, 260, 120], x: [0, 2 * Math.PI], y: [-1.25, 1.25], xt: [[0, '0'], [Math.PI, 'π'], [2 * Math.PI, '2π']], yt: [-1, 0, 1], yw: 24 }), s = g.s + ln(36, g.Y(0), 296, g.Y(0), S, 1.6) + g.f(Math.sin, 0, Math.PI, 'c1', 3.4) + g.f(Math.sin, Math.PI, 2 * Math.PI, 'c2', 3.4);
    s += mb(g.X(Math.PI / 2), g.Y(0.42), 'bends down', 'c1') + mb(g.X(1.5 * Math.PI), g.Y(-0.32), 'bends up', 'c2') + g.dot(Math.PI, 0, 'ink', 5) + tx(312, 44, 'below the axis the') + tx(312, 60, 'curve bends up') + tx(312, 92, 'π to 2π', { b: 1, c: 'c2', z: 15 });
    return [430, 158, s];
  };

  F.conjugate = function () {
    var X = 130, Y = 88, s = ar(20, Y, 246, Y, 'ink', 2) + ar(X, 172, X, 6, S, 1.6) + tx(236, Y - 9, 'real', { a: 'e' }) + tx(X + 8, 14, 'i', { i: 1 }), dot = function (a, b, c, t) { return ci(X + a * 9.4, Y - b * 9.4, 5.5, c) + tx(X + a * 9.4 + (a < 0 ? -9 : 10), Y - b * 9.4 + 5, t, { b: 1, c: c, a: a < 0 ? 'e' : null }); };
    s += pa('M' + X + ' ' + (Y - 66) + 'V' + (Y + 66), 'c2', 1.6, 'none', '4 4') + dot(0, -7, 'c1', '−7i') + dot(0, 7, 'c2', '7i') + dot(-6, 3, S, '−6 + 3i') + dot(-6, -3, S, '−6 − 3i') + ln(X - 56.4, Y - 28, X - 56.4, Y + 28, S, 1.4, '4 4');
    s += tx(262, 52, 'The real part stays.') + tx(262, 76, 'The sign of the i part') + tx(262, 92, 'turns around.') + tx(262, 124, '0 − 7i → 0 + 7i', { b: 1, z: 15 });
    return [410, 178, s];
  };

  F.meanvalue = function () {
    var f = function (x) { return 1 + 0.42 * (x - 3.2) * (x - 3.2); }, m = (f(7) - f(4)) / 3, c = 5.5, g = plot({ at: [36, 10, 226, 134], x: [3, 8], y: [0, 9], xt: [3, 4, 5, 6, 7, 8], xl: 'x', grid: false }), s = g.s;
    s += bx(g.X(4), 10, g.X(7) - g.X(4), 134, 'l3').replace('/>', ' opacity="0.6"/>') + g.f(f, 3, 7.55, 'c1', 3) + ln(g.X(4), g.Y(f(4)), g.X(7), g.Y(f(7)), 'c5', 2.4) + g.f(function (x) { return f(c) + m * (x - c); }, 4.4, 6.9, 'c2', 2.4, '6 4') + g.dot(4, f(4), 'c5', 5) + g.dot(7, f(7), 'c5', 5) + g.dot(c, f(c), 'c2', 5.5);
    s += tx(276, 44, 'from end to end', { b: 1, c: 'c5' }) + tx(276, 74, 'the same slope,', { b: 1, c: 'c2' }) + tx(276, 90, 'at a point between') + tx(276, 106, '4 and 7') + tx(276, 138, '3 and 9 are outside,') + tx(276, 154, '7 is an end');
    return [414, 178, s];
  };

  F.zscore = function () {
    var g = plot({ at: [16, 14, 280, 118], x: [35, 89], y: [0, 1.08], xt: [38, 46, 54, 62, 70, 78, 86], xl: 'score', grid: false }), f = function (x) { var z = (x - 62) / 8; return Math.exp(-z * z / 2); }, s = g.s;
    s += g.f(f, 35, 89, 'c1', 3) + ln(g.X(62), g.Y(0), g.X(62), g.Y(1), S, 1.6, '5 4') + ln(g.X(52), g.Y(0), g.X(52), g.Y(f(52)), 'c2', 2.6) + ci(g.X(52), g.Y(f(52)), 4.6, 'c2') + ar(g.X(62) - 2, g.Y(0.24), g.X(52) + 3, g.Y(0.24), 'c2', 2.4) + mb(g.X(57.2), g.Y(0.3), '1.25', 'c2') + mt(g.X(62), 11, 'mean 62') + mb(g.X(49.8) - 4, g.Y(f(52)) - 6, '52', 'c2', 16);
    s += tx(306, 44, '1.25 × 8 = ' + 1.25 * 8) + tx(306, 66, '62 − 10 = ' + (62 - 10), { b: 1, z: 15, c: 'c2' }) + tx(306, 98, 'minus: below') + tx(306, 114, 'the mean');
    return [400, 172, s];
  };

  F.clock12 = function () {
    var X = 96, Y = 90, r = 70, s = ci(X, Y, r, 'fill', S, 2.4), k, P = function (h, q) { var a = (90 - h * 30) * D; return [X + q * Math.cos(a), Y - q * Math.sin(a)]; }, p = [];
    for (k = 0; k < 12; k++) { var a = P(k, r - 14); s += (k === 5 ? ci(a[0], a[1], 12, 'l2', 'c2', 2) : '') + mb(a[0], a[1] + 5, k, k === 5 ? 'c2' : null, 14); }
    for (k = 0; k <= 77; k += 0.5) { var q = 12 + k * 0.36, z = P(k, q); p.push(z); } s += pa(smooth(p), 'c1', 1.8) + ci(p[0][0], p[0][1], 3.4, 'c1') + K.head(p[154][0], p[154][1], Math.PI * 5 / 6 + 0.1, 'c1', 9);
    s += tx(196, 48, '7 × 11 = 77 steps') + tx(196, 72, '6 times around = 72') + tx(196, 96, '5 steps are left', { b: 1, c: 'c2', z: 15 }) + tx(196, 130, 'or: 11 is one step back,') + tx(196, 146, 'so 7 steps back from 12: 5');
    return [400, 172, s];
  };

  /* ---------------------------------------------------------------- the fourth 50 questions */

  F.negfifth = function () {
    var g = plot({ at: [40, 8, 230, 150], x: [-5, 5], y: [-1900, 1900], xt: [-4, -2, 0, 2, 4], yt: [], xl: 'x' }), s = bx(g.X(-5), 8, g.X(0) - g.X(-5), 150, 'l1') + bx(g.X(0), 8, g.X(5) - g.X(0), 150, 'l5') + g.s + ln(g.X(-5), g.Y(0), g.X(5), g.Y(0), S, 1.5) + ln(g.X(0), 8, g.X(0), 158, S, 1.5), f = function (x) { return -Math.pow(x, 5); };
    s += g.f(f, -4.52, 4.52, 'c1', 3) + g.f(function (x) { return 1024 - 1280 * (x + 4); }, -4.6, -3.05, 'c2', 2.2) + g.dot(-4, 1024, 'c2', 5.5) + tx(g.X(-3.7), g.Y(1024), 'x = −4', { b: 1, c: 'c2' });
    s += tx(286, 50, 'left: bends upward', { b: 1, c: 'c1' }) + tx(286, 76, 'right: bends downward', { b: 1, c: 'c5' }) + tx(286, 104, 'it falls on both sides');
    return [434, 192, s];
  };

  F.venn3042 = function () {
    var s = ci(110, 84, 68, 'l1', 'c1', 2.4) + ci(190, 84, 68, 'none', 'c5', 2.4) + ci(190, 84, 68, 'none', 'c5', 2.4);
    s = '<g opacity="0.75">' + ci(110, 84, 68, 'l1') + '</g><g opacity="0.6">' + ci(190, 84, 68, 'l5') + '</g>' + ci(110, 84, 68, 'none', 'c1', 2.4) + ci(190, 84, 68, 'none', 'c5', 2.4);
    s += mb(74, 92, '5', 'c2', 24) + mb(150, 74, '2', 'c2', 24) + mb(150, 112, '3', 'ink', 24) + mb(226, 92, '7', 'c2', 24) + mb(60, 14, '30', 'c1', 15) + mb(240, 14, '42', 'c5', 15);
    s += tx(284, 56, '70 = 2 × 5 × 7', { b: 1, c: 'c2', z: 15 }) + tx(284, 76, 'all three are here') + tx(284, 108, 'the smallest x:') + tx(284, 124, '2 × 3 × 5 × 7 = 210');
    return [424, 158, s];
  };

  F.slantline = function () {
    var g = plot({ at: [40, 8, 240, 156], x: [-14, 18], y: [-45, 75], xt: [-10, 0, 10], yt: [-30, 0, 30, 60], xl: 'x' }), s = g.s + ln(g.X(-14), g.Y(0), g.X(18), g.Y(0), S, 1.4) + ln(g.X(0), 8, g.X(0), 164, S, 1.4), f = function (x) { return (6 * x * x + 3 * x - 7) / (2 * x - 5); };
    s += ln(g.X(2.5), 8, g.X(2.5), 164, S, 1.4, '3 4') + g.f(function (x) { return 3 * x + 9; }, -14, 18, 'c2', 2.2, '6 4') + g.f(f, -14, 2.1, 'c1', 3) + g.f(f, 2.95, 18, 'c1', 3);
    s += tx(294, 40, 'y = 3x + 9', { b: 1, c: 'c2', z: 15 }) + tx(294, 58, 'the slant asymptote', { c: 'c2' }) + tx(294, 100, 'the gap is', { c: 'c1' }) + tx(294, 118, '38/(2x − 5)', { b: 1, c: 'c1', z: 14 }) + tx(294, 136, 'small when x is large', { c: 'c1' });
    return [424, 198, s];
  };

  F.quadthree = function () {
    var u = 9, ox = 130, oy = 40, s = ln(30, oy, 230, oy, S, 1.6) + ln(ox, 6, ox, 164, S, 1.6), x = ox - 5 * u, y = oy + 12 * u - 0;
    s += ln(ox, oy, x, y, 'c1', 3) + ln(x, y, x, oy, 'c2', 2.6) + ln(ox, oy, x, oy, 'c3', 2.6) + ci(x, y, 5, 'c1') + pa('M' + x + ' ' + (oy + 9) + 'h9v-9', 'ink', 1.4) + arc(ox, oy, 22, 0, 247.4, 'ink', 1.6, { head: 1 });
    s += tx(x - 6, oy + 62, '−12', { a: 'e', b: 1, c: 'c2', z: 14 }) + mt(ox - 42, oy - 8, '−5', 'c3', 14) + tx(ox - 38, oy + 40, '13', { b: 1, c: 'c1', z: 14 }) + tx(x - 8, y + 5, '(−5, −12)', { a: 'e' });
    s += tx(256, 56, 'sine = −12/13', { b: 1, c: 'c2', z: 15 }) + tx(256, 74, 'negative: the point is low') + tx(256, 108, 'tangent = −12/−5 = 12/5', { b: 1, z: 14 }) + tx(256, 126, 'two minus signs cancel');
    return [430, 168, s];
  };

  F.paraabove = function () {
    var g = plot({ at: [36, 8, 230, 138], x: [-1, 7], y: [-2, 18], xt: [0, 1, 2, 3, 4, 5, 6], yt: [0, 6, 15], xl: 'x' }), s = g.s + ln(g.X(-1), g.Y(0), g.X(7), g.Y(0), 'c2', 2.6), f = function (x) { return x * x - 6 * x + 15; };
    s += g.f(f, -0.45, 6.45, 'c1', 3) + g.dot(3, 6, 'c1', 5) + ar(g.X(3), g.Y(0) - 2, g.X(3), g.Y(6) + 7, S, 1.8, { both: 1 }) + tx(g.X(3) + 9, g.Y(3) + 4, 'never touches', { c: 'c2' });
    s += tx(284, 50, 'b^2 − 4ac', { b: 1, z: 15 }) + tx(284, 70, '= 36 − 60', { z: 14 }) + tx(284, 92, '= −24', { b: 1, c: 'c2', z: 15 }) + tx(284, 118, 'negative: no real zeroes');
    return [434, 182, s];
  };

  F.twocircles = function () {
    var x = 100, y = 96, a = 62, s = ci(x, y, a * Math.SQRT2, 'l2', 'c2', 2.4) + ci(x, y, a, 'paper', 'c1', 2.4) + bx(x - a, y - a, 2 * a, 2 * a, 'none', 'ink', 2.2) + ln(x, y, x + a, y, 'c1', 2.2) + ln(x, y, x - a, y + a, 'c2', 2.2) + ci(x, y, 3.4, 'ink') + mt(x + 30, y - 6, '5', 'c1', 14) + mt(x - 22, y + 46, '5√2', 'c2', 14);
    s += tx(216, 44, 'outer circle: 50π', { b: 1, c: 'c2', z: 15 }) + tx(216, 72, 'inner circle: 25π', { b: 1, c: 'c1', z: 15 }) + tx(216, 104, 'the ring between them:') + tx(216, 124, '50π − 25π = 25π', { b: 1, z: 15 });
    return [420, 192, s];
  };

  F.squarestrip = function () {
    var u = 15, b = 8.5 * u, a = 5.5 * u, x = 10, y = 14, s = bx(x, y, b, b, 'l2', 'c2', 2) + bx(x, y + b - a, a, a, 'paper', 'ink', 2) + ln(x + a, y, x + a, y + b - a, 'c2', 1.4, '4 3') + mt(x + a / 2, y + b - a / 2 + 5, 'smaller', null, 12) + tx(x + b + 6, y + b / 2 + 4, 'L', { b: 1, z: 14 }) + mt(x + a + 22, y + 58, '3', 'c2', 14) + mt(x + 34, y + 26, '3', 'c2', 14);
    s += ar(170, 78, 196, 78, S, 2.2); var X = 204, w = 14 * u; s += bx(X, 56, w, 3 * u, 'l2', 'c2', 2) + ln(X + 5.5 * u, 56, X + 5.5 * u, 56 + 3 * u, 'c2', 1.4, '4 3') + mb(X + w / 2, 122, 'both sides together: 14', 'ink') + mt(X + w / 2, 46, 'area 42, width 3', 'c2') + tx(X, 148, '42 ÷ 3 = 14, and the sides differ by 3');
    return [424, 156, s];
  };

  F.bestofthree = function () {
    var s = '', N = function (x, y, t, on) { return bx(x - 15, y - 13, 30, 26, on ? 'l2' : 'fill', on ? 'c2' : S, 1.8, 5) + mb(x, y + 5, t, on ? 'c2' : S, 14); }, P = [[30, 84], [100, 48, 'A', 1], [100, 124, 'B'], [190, 26, 'A', 1], [190, 70, 'B'], [190, 112, 'A', 1], [190, 150, 'B'], [270, 70, 'A', 1], [270, 112, 'A', 1]];
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 7], [5, 8]].forEach(function (e) { var a = P[e[0]], b = P[e[1]]; s += ln(a[0] + (e[0] ? 16 : 0), a[1], b[0] - 16, b[1], b[3] ? 'c2' : S, b[3] ? 2.4 : 1.6); }); P.slice(1).forEach(function (p) { s += N(p[0], p[1], p[2], p[3]); }); s += ci(30, 84, 5, 'ink');
    s += tx(214, 31, '9/25 = 45/125', { b: 1, c: 'c2' }) + tx(294, 75, '18/125', { b: 1, c: 'c2' }) + tx(294, 117, '18/125', { b: 1, c: 'c2' }) + tx(214, 155, 'B wins the series', { c: S }) + tx(330, 155, 'A: 81/125', { b: 1, z: 16 });
    s += mt(56, 52, '3/5', 'c2', 12) + mt(56, 122, '2/5', S, 12);
    return [424, 170, s];
  };

  F.chord10 = function () {
    /* the angle is drawn four times as wide as the real 10 degrees */
    var x = 24, y = 92, R = 190, t = 20 * D, A = [x + R * Math.cos(t), y - R * Math.sin(t)], B = [A[0], 2 * y - A[1]], s = pa('M' + x + ' ' + y + 'L' + A[0] + ' ' + A[1] + 'L' + B[0] + ' ' + B[1] + 'Z', 'ink', 2, 'l1') + arc(x, y, R, -28, 28, S, 1.6, { dash: '5 4' }) + ln(A[0], A[1], B[0], B[1], 'c2', 4) + ln(x, y, A[0], y, 'c1', 1.8, '5 4') + pa('M' + (A[0] - 10) + ' ' + y + 'v-10h10', 'ink', 1.3) + arc(x, y, 70, 0, 20, 'c1', 1.8);
    s += tx(x + 76, y - 8, '5°', { b: 1, c: 'c1' }) + mt(x + 92, y - 52, '8', 'ink', 14) + mt(x + 92, y + 60, '8', 'ink', 14) + tx(B[0] + 16, y + 26, 'one side', { b: 1, c: 'c2' }) + tx(250, 38, 'half of the side:') + tx(250, 56, '8 sin 5°', { b: 1, z: 15, c: 'c1' }) + tx(280, 118, 'the side:', {}) + tx(280, 137, '2 × 8 sin 5° = 16 sin 5°', { b: 1, c: 'c2', z: 13 }) + tx(4, 178, 'angle drawn wider than it is', { c: S, z: 11.5 });
    return [440, 184, s];
  };

  F.injmap = function () {
    var s = '', E = function (x, t, n, c) { var r = ov(x, 84, 36, 68, 'fill', S, 2) + mb(x, 14, t), k; for (k = 0; k < n; k++) r += ci(x, 84 + (k - (n - 1) / 2) * 30, 6, c); return r; }, Y3 = [54, 84, 114], Y4 = [39, 69, 99, 129];
    s += E(50, 'A', 3, 'c1') + E(180, 'B', 4, 'c1') + E(310, 'C', 4, 'c1'); [[0, 1], [1, 0], [2, 3]].forEach(function (e) { s += ar(58, Y3[e[0]], 171, Y4[e[1]], 'c2', 2.2); }); [[0, 1], [1, 0], [2, 2], [3, 3]].forEach(function (e) { s += ar(188, Y4[e[0]], 301, Y4[e[1]], e[0] === 2 ? S : 'c2', 2.2); });
    s += ci(180, 99, 10, 'none', 'c5', 2) + ci(310, 99, 10, 'none', 'c5', 2) + mb(115, 170, 'f: injective') + mb(245, 170, 'g: bijective') + tx(354, 88, 'nothing', { c: 'c5', b: 1 }) + tx(354, 103, 'from A', { c: 'c5', b: 1 }) + tx(354, 118, 'lands here', { c: 'c5', b: 1 });
    return [430, 178, s];
  };

  F.bell84 = function () {
    var g = plot({ at: [14, 12, 290, 120], x: [-3.3, 3.3], y: [0, 1.05], xt: [-3, -2, -1, 0, 1, 2, 3], grid: false, xl: 'standard deviations from the mean', bare: true }), f = function (x) { return Math.exp(-x * x / 2); }, area = function (a, b, c) { var p = [[g.X(a), g.Y(0)]], x; for (x = a; x <= b + 0.001; x += 0.05) p.push([g.X(x), g.Y(f(x))]); p.push([g.X(b), g.Y(0)]); return pa(poly(p) + 'Z', 'none', 0, c); };
    var s = area(-3.3, 0, 'l1') + area(0, 1, 'l2') + g.s + g.f(f, -3.3, 3.3, 'ink', 2.6) + ln(g.X(0), g.Y(0), g.X(0), g.Y(1), S, 1.4, '4 3') + ln(g.X(1), g.Y(0), g.X(1), g.Y(f(1)), 'c2', 2.4) + ln(g.X(-3.3), g.Y(0), g.X(3.3), g.Y(0), S, 1.6) + mb(g.X(-0.72), g.Y(0.25), '50%', 'c1', 15) + mb(g.X(0.5), g.Y(0.25), '34%', 'c2', 14);
    s += tx(294, 50, '50% + 34% = 84%', { b: 1, z: 15 }) + tx(294, 70, 'lie to the left');
    return [436, 168, s];
  };

  F.socks20 = function () {
    var s = '', k, x, y, sock = function (x, y, c, l, on) { return pa('M' + x + ' ' + y + 'h13v17l12 9q4 5 -2 9q-6 2 -11 -2l-12 -12z', on ? 'ink' : c, on ? 2.6 : 1.6, l); };
    for (k = 0; k < 20; k++) { x = 12 + (k % 10) * 38; y = 26 + Math.floor(k / 10) * 60; s += k < 10 ? sock(x, y, 'c1', 'l1') : k < 18 ? sock(x, y, S, 'paper') : sock(x, y, 'c2', 'c2', true); s += mt(x + 10, y - 5, k + 1, k > 17 ? 'c2' : S, 10.5); }
    s += tx(4, 146, '10 blue and 8 white first, then 2 red: 20', { b: 1, z: 14 });
    return [420, 154, s];
  };

  F.mvt = function () {
    /* a curve through (4, 1) and (8, 4) whose slope at 7 is that of the straight line, 3/4 */
    var g = plot({ at: [30, 10, 250, 136], x: [3.2, 8.8], y: [0, 5.6], xt: [4, 5, 6, 7, 8], xl: 'x', grid: false }), m = 0.75, f = function (x) { var u = x - 4; return 1 + m * u + 0.062 * u * (4 - u) * Math.exp(2 * u / 3); }, c = 7;
    var s = g.s + ln(g.X(4), g.Y(f(4)), g.X(8), g.Y(f(8)), S, 2.2, '6 4') + g.f(f, 3.6, 8.15, 'c1', 3) + ln(g.X(c), g.Y(0), g.X(c), g.Y(f(c)), 'c2', 1.4, '3 3') + ln(g.X(c - 1.2), g.Y(f(c) - 1.2 * m), g.X(c + 1.2), g.Y(f(c) + 1.2 * m), 'c2', 2.8) + g.dot(4, f(4), 'ink', 5) + g.dot(8, f(8), 'ink', 5) + g.dot(c, f(c), 'c2', 5.5);
    s += tx(294, 40, 'tangent', { b: 1, c: 'c2' }) + tx(294, 56, 'at a point between', { c: 'c2' }) + tx(294, 90, 'dashed: from', {}) + tx(294, 105, 'end to end') + tx(294, 132, 'same slope', { b: 1 });
    return [420, 184, s];
  };

  F.starsbars = function () {
    var s = '', row = '1 1 | | 1 1 1 1 | 1'.split(' '), k, n = 0; row.forEach(function (t, k) { var x = 26 + k * 40; s += t === '1' ? ci(x, 40, 12, 'c1') : bx(x - 4, 18, 8, 44, 'c2') ; s += mt(x, 82, k + 1, S, 11.5); });
    [2, 0, 4, 1].forEach(function (m, i) { var x = 14 + i * 74, j; s += pa('M' + x + ' 104l7 44h46l7 -44', S, 2, 'fill'); for (j = 0; j < m; j++) s += ci(x + 20 + (j % 2) * 20, 138 - Math.floor(j / 2) * 18, 8, 'c1'); s += mb(x + 30, 166, m, 'ink', 14); });
    s += tx(312, 116, '10 places,') + tx(312, 132, '3 of them dividers:') + tx(312, 152, '10 choose 3 = 120', { b: 1, c: 'c2' });
    return [430, 174, s];
  };

  F.absflip = function () {
    var k = 0.055, f = function (x) { return k * (x + 3) * (x - 4) * (x - 5); }, g = plot({ at: [16, 10, 400, 136], x: [-6.6, 6.6], y: [-3.2, 4.4], xt: [-5, -4, -3, 0, 4, 5], bare: true, grid: false }), s = g.s + ln(g.X(-6.6), g.Y(0), g.X(6.6), g.Y(0), S, 1.6) + ln(g.X(0), 10, g.X(0), 146, S, 1.4);
    s += g.f(f, -3.72, 0, S, 2, '5 4') + g.f(f, 0, 6.5, 'c1', 3) + g.f(function (x) { return f(-x); }, -6.5, 0, 'c2', 3); [4, 5].forEach(function (x) { s += g.dot(x, 0, 'c1', 5) + g.dot(-x, 0, 'c2', 5); }); s += ci(g.X(-3), g.Y(0), 5, 'paper', S, 2) + tx(g.X(1.4), 30, 'f, right half', { b: 1, c: 'c1' }) + tx(g.X(-1.4), 30, 'mirror image', { a: 'e', b: 1, c: 'c2' }) + tx(g.X(0.25), g.Y(-1.7), 'dashed: the old left half, gone', { c: S });
    return [430, 168, s];
  };

  F.shells = function () {
    var g = plot({ at: [30, 18, 180, 118], x: [0, 1.15], y: [0, 0.62], xt: [[0.55, 'x'], [1, '1']], grid: false }), f = function (x) { return x - Math.pow(x, 5); }, p = [], x; for (x = 0; x <= 1.0001; x += 0.02) p.push([g.X(x), g.Y(Math.max(0, f(x)))]); var s = pa(poly(p) + 'Z', 'none', 0, 'l1') + g.s + pa(poly(p), 'c1', 3) + bx(g.X(0.55) - 5, g.Y(f(0.55)), 10, g.Y(0) - g.Y(f(0.55)), 'c2') + tx(g.X(0.7), 26, 'y = x − x^5', { b: 1, c: 'c1' }) + arc(30, 14, 12, 200, 340, 'c2', 2, { head: 1 });
    var X = 318, Y = 46, w = 74, h = 76; s += ar(222, 84, 242, 84, S, 2.2).slice(0, 0) + pa('M' + (X - w) + ' ' + Y + 'v' + h + 'A' + w + ' 18 0 0 0 ' + (X + w) + ' ' + (Y + h) + 'v' + -h, 'c2', 2.2, 'l2') + ov(X, Y, w, 18, 'paper', 'c2', 2.2) + ln(X, Y, X + w, Y, 'ink', 1.6) + mt(X + 36, Y - 4, 'x', 'ink', 14) + ln(X, 10, X, Y, S, 1.4, '4 3') + mb(X, Y + 58, 'x − x^5', 'c2', 14) + mt(X, 164, 'around 2πx, high x − x^5');
    return [420, 172, s];
  };

  F.threefriends = function () {
    /* the first friend's sandwich is number 1: the rows are the second friend's, the columns the third's */
    var s = '', u = 12.4, x = 58, y = 18, i, j; for (i = 0; i < 12; i++) for (j = 0; j < 12; j++) { var all = !i && !j, two = !all && (!i || !j || i === j); s += bx(x + j * u, y + i * u, u - 1.4, u - 1.4, all ? 'ink' : two ? 'c2' : 'l1'); }
    s += mt(x + 6 * u, 12, "third friend's choice", null, 11.5) + tx(48, y + 6 * u, "second friend's choice", { a: 'm', r: -90, z: 11.5 });
    s += bx(238, 44, 13, 13, 'c2') + tx(260, 55, 'exactly two alike: 33', { b: 1, c: 'c2' }) + bx(238, 70, 13, 13, 'ink') + tx(260, 81, 'all three alike: 1') + bx(238, 96, 13, 13, 'l1') + tx(260, 107, 'all different: 110') + tx(238, 142, '33/144 = 11/48', { b: 1, z: 16 });
    return [420, 172, s];
  };

  F.twocones = function () {
    var cone = function (x, r, c, l) { return pa('M' + (x - r) + ' 120L' + x + ' 24L' + (x + r) + ' 120', c, 2.2, l) + pa('M' + (x - r) + ' 120A' + r + ' ' + r * 0.26 + ' 0 0 0 ' + (x + r) + ' 120', c, 2.2, l) + pa('M' + (x - r) + ' 120A' + r + ' ' + r * 0.26 + ' 0 0 1 ' + (x + r) + ' 120', c, 1.4, 'none', '4 3') + ln(x, 24, x, 120, S, 1.4, '4 3') + ln(x, 120, x + r, 120, 'ink', 2); };
    var s = cone(66, 36, 'c1', 'l1') + cone(216, 72, 'c2', 'l2') + mt(86, 114, 'r', 'ink', 14) + mt(254, 114, '2r', 'ink', 14) + tx(70, 78, 'h', { z: 14 }) + tx(222, 78, 'h', { z: 14 }) + mb(66, 158, '12', 'c1', 17) + mb(216, 158, '48', 'c2', 17) + tx(306, 60, 'V = πr^2h/3', { b: 1, z: 15 }) + tx(306, 86, 'r is squared:') + tx(306, 104, '12 × 2^2 = 48', { b: 1, c: 'c2', z: 14 });
    return [420, 166, s];
  };

  F.rectcircle = function () {
    var k = 5.6, x = 100, y = 92, a = 11 * k, b = 8 * k, s = ci(x, y, Math.hypot(a, b), 'l1', 'c1', 2.4) + bx(x - a, y - b, 2 * a, 2 * b, 'paper', 'ink', 2.2) + ln(x - a, y + b, x + a, y - b, 'c2', 3) + ci(x, y, 3.6, 'ink') + mt(x, y + b - 7, '22', 'ink', 14) + tx(x + a - 6, y + 14, '16', { a: 'e', z: 14 });
    s += tx(206, 46, 'the diagonal is the diameter', { b: 1, c: 'c2' }) + tx(206, 74, 'd^2 = 16^2 + 22^2 = 740', { z: 14 }) + tx(206, 98, 'r^2 = 740 ÷ 4 = 185', { z: 14 }) + tx(206, 126, 'area = πr^2 = 185π', { b: 1, c: 'c1', z: 15 });
    return [424, 182, s];
  };

  F.almostflat = function () {
    var k = 3.7, x0 = 12, y0 = 78, c = 95, u = (57 * 57 - 39 * 39 + c * c) / (2 * c), h = Math.sqrt(57 * 57 - u * u), s = pa(poly([[x0, y0], [x0 + c * k, y0], [x0 + u * k, y0 - h * k]]) + 'Z', 'none', 0, 'l1') + ln(x0, y0, x0 + u * k, y0 - h * k, 'c1', 3) + ln(x0 + u * k, y0 - h * k, x0 + c * k, y0, 'c3', 3) + ln(x0, y0, x0 + c * k, y0, 'c2', 3);
    s += mb(x0 + u * k / 2 - 6, y0 - h * k / 2 - 8, '57', 'c1', 14) + mb(x0 + (u + c) / 2 * k + 8, y0 - h * k / 2 - 8, '39', 'c3', 14) + mb(x0 + c * k / 2, y0 + 18, '95: just possible', 'c2', 14);
    s += ln(x0, 126, x0 + 57 * k, 126, 'c1', 3) + ln(x0 + 57 * k, 126, x0 + 96 * k, 126, 'c3', 3) + ci(x0 + 57 * k, 126, 4, 'ink') + mt(x0 + 48 * k, 146, '57 + 39 = 96: flat, no triangle');
    return [420, 154, s];
  };

  F.reflectline = function () {
    var g = plot({ at: [20, 8, 190, 170], x: [-4.2, 5.2], y: [-4.2, 4.2], xt: [-2, 2], yt: [], bare: true }), s = g.s + ln(g.X(-4.2), g.Y(0), g.X(5.2), g.Y(0), S, 1.5) + ln(g.X(0), 8, g.X(0), 178, S, 1.5) + g.f(function (x) { return x; }, -4.2, 4.2, S, 1.8, '6 4') + g.f(function (x) { return 3 * x + 2; }, -2.05, 0.73, 'c1', 3) + g.f(function (x) { return (x - 2) / 3; }, -4.2, 5.2, 'c2', 3);
    s += g.dot(0, 2, 'c1', 5) + g.dot(2, 0, 'c2', 5) + ln(g.X(0), g.Y(2), g.X(2), g.Y(0), 'ink', 1.4, '3 3') + g.dot(-1, -1, 'ink', 3.6) + tx(g.X(0.9), g.Y(3.7), 'y = x', { c: S }).replace(/$/, '');
    s += tx(226, 40, 'y = 3x + 2', { b: 1, c: 'c1', z: 15 }) + tx(226, 66, 'trade x and y:') + tx(226, 84, 'x = 3y + 2', { z: 14 }) + tx(226, 110, 'y = (1/3)x − 2/3', { b: 1, c: 'c2', z: 15 }) + tx(226, 142, '(0, 2) goes to (2, 0)', {});
    return [420, 198, s];
  };

  F.circle16 = function () {
    var x = 100, y = 90, R = 72, t = 40 * D, P = [x + R * Math.cos(t), y - R * Math.sin(t)], s = ln(10, y, 192, y, S, 1.5) + ln(x, 6, x, 176, S, 1.5) + ci(x, y, R, 'none', 'c1', 3) + ln(x, y, P[0], P[1], 'c2', 2.8) + ln(P[0], P[1], P[0], y, 'ink', 1.8, '4 3') + ci(P[0], P[1], 5, 'c2') + tx(P[0] + 8, P[1] - 4, '(x, y)', { b: 1 }) + mb(x + 24, y - 32, '16', 'c2', 14) + mt(x + 28, y + 15, 'x') + tx(P[0] + 5, y - 18, 'y');
    s += tx(222, 62, 'the diameter is 32,') + tx(222, 78, 'so the radius is 16') + tx(222, 110, 'x^2 + y^2 = 16^2 = 256', { b: 1, c: 'c2', z: 16 });
    return [420, 180, s];
  };

  F.spiral45 = function () {
    var L = ['1', '1 + i', '2i', '−2 + 2i', '−4', '−4 − 4i', '−8i', '8 − 8i', '16'], x = 126, y = 92, s = ln(16, y, 240, y, 'grid', 1.4) + ln(x, 6, x, 180, 'grid', 1.4), P = [], k, t; for (t = 0; t <= 8.001; t += 0.1) { var r = 16 + t * 9; P.push([x + r * Math.cos(t * 45 * D), y - r * Math.sin(t * 45 * D)]); }
    s += pa(smooth(P), S, 1.8); L.forEach(function (n, k) { var r = 16 + k * 9, a = k * 45 * D, X = x + r * Math.cos(a), Y = y - r * Math.sin(a), on = k === 8; s += ci(X, Y, on ? 6 : 4, on ? 'c2' : 'c1'); var q = [[7, 13, ''], [7, -4, ''], [8, -4, ''], [-7, -4, 'e'], [-7, -6, 'e'], [-6, 14, 'e'], [8, 14, ''], [8, 12, ''], [10, 5, '']][k]; s += tx(X + q[0], Y + q[1], n, { a: q[2], c: on ? 'c2' : 'ink', b: on, z: on ? 15 : 12 }); });
    s += tx(276, 46, 'after 8 powers:') + tx(276, 64, 'one turn, 16', { b: 1, c: 'c2', z: 14 }) + tx(276, 94, 'after 16 powers:') + tx(276, 112, 'two turns, 16 × 16 = 256', { b: 1, c: 'c2', z: 13 }) + tx(276, 160, 'distances not to scale', { c: S, z: 11.5 });
    return [440, 184, s];
  };

  /* ------------------------------------------------------------------------------------------- the fifth set */
  /* axes that cross at (0, 0), with their own scale each way, and curves that stop at the edge of the window */
  function gr(ox, oy, ux, uy, a, b, c, d, xn, yn) {
    var X = function (x) { return ox + x * ux; }, Y = function (y) { return oy - y * uy; };
    return { X: X, Y: Y, s: ar(X(a), oy, X(b), oy, S, 1.6) + ar(ox, Y(c), ox, Y(d), S, 1.6) + (xn === '' ? '' : tx(X(b) + 5, oy + 4, xn || 'x', { i: 1 })) + (yn === '' ? '' : tx(ox + 7, Y(d) + 8, yn || 'y', { i: 1 })),
      f: function (fn, p, q, co, w, dash) { var s = '', run = [], k, n = 160, x, y; for (k = 0; k <= n; k++) { x = p + (q - p) * k / n; y = fn(x); if (isFinite(y) && y <= d && y >= c) run.push([X(x), Y(y)]); else { if (run.length > 1) s += pa(poly(run), co, w || 2.6, 'none', dash); run = []; } } return s + (run.length > 1 ? pa(poly(run), co, w || 2.6, 'none', dash) : ''); },
      dot: function (x, y, co, r) { return ci(X(x), Y(y), r || 4.6, co); }, hole: function (x, y, co, r) { return ci(X(x), Y(y), r || 5, 'paper', co, 2.2); },
      tick: function (v, t, up) { return ln(X(v), oy - 3, X(v), oy + 3, S, 1.4) + mt(X(v), oy + (up ? -8 : 15), t || String(v).replace('-', '−'), null, 11.5); } };
  }

  F.lineorigin = function () {
    var g = gr(120, 106, 17, 13, -5.5, 4.5, -4, 7.4), s = g.s + g.f(function (x) { return -2 * x; }, -3.7, 2, 'c1', 3) + ln(g.X(-3), g.Y(0), g.X(-3), g.Y(6), 'c2', 2, '4 3') + ar(g.X(0), g.Y(0) + 12, g.X(-3), g.Y(0) + 12, 'c2', 2) + g.dot(-3, 6, 'c2', 5.4) + g.dot(0, 0, 'ink', 5) + mt(g.X(-1.5), g.Y(0) + 27, '3 left', 'c2') + tx(g.X(-3) - 6, g.Y(3) + 4, '6 up', { a: 'e', c: 'c2' }) + tx(g.X(-3) - 9, g.Y(6) + 4, '(−3, 6)', { c: 'c2', b: 1, a: 'e' });
    return [420, 166, s + tx(250, 56, 'slope = 6/(−3) = −2', { z: 14 }) + tx(250, 82, 'at x = 0, y = 0', { z: 14 }) + tx(250, 112, 'y = −2x', { b: 1, c: 'c1', z: 16 })];
  };

  F.holeline = function () {
    var g = gr(90, 84, 21, 14, -2, 7.4, -5, 4.6), s = g.s + g.f(function (x) { return x - 4; }, -0.9, 7.4, 'c1', 3) + ln(g.X(0), g.Y(-1), g.X(3), g.Y(-1), 'c2', 1.6, '4 3') + ln(g.X(3), g.Y(0), g.X(3), g.Y(-1), 'c2', 1.6, '4 3') + g.hole(3, -1, 'c2', 5.4) + g.tick(3, '3', 1) + tx(g.X(0) - 6, g.Y(-1) + 5, '−1', { a: 'e', c: 'c2', b: 1 });
    return [430, 164, s + tx(276, 42, '(x − 3)(x − 4)', { z: 14 }) + ln(274, 50, 368, 50, 'ink', 1.5) + tx(300, 66, 'x − 3', { z: 14 }) + tx(378, 55, '= x − 4', { z: 14 }) + tx(276, 98, 'but not at x = 3', { b: 1 }) + tx(276, 122, 'so the height −1', {}) + tx(276, 138, 'is never reached', { b: 1, c: 'c2' })];
  };

  F.hinge59 = function () {
    var s = '', u = 10.4, one = function (x, th, c, t, v) { var B = [x + 9 * u, 108], C = [x + 5 * u * Math.cos(th * D), 108 - 5 * u * Math.sin(th * D)], n = th > 120 ? -1 : 1; return ln(x, 108, B[0], B[1], 'c1', 3.4) + ln(x, 108, C[0], C[1], 'c5', 3.4) + ln(C[0], C[1], B[0], B[1], c, 2.4, '6 4') + ci(x, 108, 4, 'ink') + mt((x + B[0]) / 2, 126, '9', 'c1', 14) + mt((x + C[0]) / 2 - 8, (108 + C[1]) / 2 + (n > 0 ? -5 : 15), '5', 'c5', 14) + mb(x + (th > 120 ? 28 : 47), 148, t, c) + mb(x + (th > 120 ? 28 : 47), 164, v, c); };
    s += one(14, 20, 'c2', 'nearly closed:', 'just over 4') + one(156, 80, 'c3', 'any length between:', '5, 6, 7 ... 13') + one(320, 157, 'c2', 'nearly open:', 'just under 14');
    return [424, 172, s + mt(210, 22, 'nine whole numbers', S)];
  };

  F.nutmix = function () {
    var u = 26, s = bx(30, 40, 11 * u, 6 * 11, 'l5', 'c5', 2) + bx(30, 18, 4.5 * u, 22, 'l2', 'c2', 2.2) + mb(30 + 5.5 * u, 78, '11 pounds at $6 = $66', 'c5', 14) + mb(30 + 2.25 * u, 34, '$2 × 4.5 = $9', 'c2') + tx(24, 78, '$6', { a: 'e', c: 'c5' }) + tx(24, 34, '$2', { a: 'e', c: 'c2' }) + ar(30, 122, 30 + 4.5 * u, 122, 'c2', 2, { both: 1 }) + mt(30 + 2.25 * u, 140, 'cashews: 4.5', 'c2') + ar(30 + 4.5 * u, 122, 30 + 11 * u, 122, 'c5', 2, { both: 1 }) + mt(30 + 7.75 * u, 140, 'almonds: 6.5', 'c5');
    return [420, 150, s + tx(330, 40, '$75 − $66', {}) + tx(330, 58, '= $9 extra', { b: 1, c: 'c2' }) + tx(330, 88, '9/2 = 4.5', { b: 1 })];
  };

  F.foilbox = function () {
    var s = '', c = [['6x^2', 'c1'], ['−4x', 'c2'], ['9x', 'c2'], ['−6', 'c5']]; c.forEach(function (q, k) { var x = 70 + (k % 2) * 90, y = 36 + Math.floor(k / 2) * 50; s += bx(x, y, 90, 50, 'l' + q[1][1], q[1], 1.8) + mb(x + 45, y + 31, q[0], q[1], 17); });
    s += mt(115, 26, '3x', null, 16) + mt(205, 26, '−2', null, 16) + mt(48, 66, '2x', null, 16) + mt(48, 116, '3', null, 16);
    return [420, 146, s + tx(286, 60, '−4x + 9x = 5x', { c: 'c2', z: 15 }) + tx(286, 98, '6x^2 + 5x − 6', { b: 1, z: 17 })];
  };

  F.inscribe4 = function () {
    var s = '', d = [['rectangle', 'c3', [[-36, 24], [36, 24], [36, -24], [-36, -24]], 'always'], ['parallelogram', 'c2', [[-40, 22], [20, 22], [40, -22], [-20, -22]], ''], ['rhombus', 'c2', [[0, 42], [25, 0], [0, -42], [-25, 0]], ''], ['kite', 'c2', [[0, 42], [30, 14], [0, -44], [-30, 14]], '']];
    d.forEach(function (q, k) { var x = 56 + k * 103, r = [Math.hypot(36, 24), 45.6, 42, 42][k], cy = 66; if (k === 3) { cy = 66; } s += ci(x, cy, r, 'none', S, 1.6, '4 4') + pa(poly(q[2].map(function (p) { return [x + p[0], cy - p[1]]; })) + 'Z', q[1], 2.6, 'l' + q[1][1]) + mb(x, 132, q[0], q[1]) + mt(x, 148, k ? 'only some' : 'always'); if (k === 0) s += q[2].map(function (p) { return ci(x + p[0], cy - p[1], 4, 'c3'); }).join(''); });
    return [424, 154, s];
  };

  F.stripoff = function () {
    var a = plot({ at: [34, 12, 220, 124], x: [1.2, 6.8], y: [0, 10], xt: [2, 6], yt: [0, 4], grid: false }), f = function (x) { return 6.5 + 1.8 * Math.sin((x - 2) * Math.PI / 2 ) ; }, p = [[a.X(2), a.Y(4)]], k; for (k = 0; k <= 40; k++) p.push([a.X(2 + k / 10), a.Y(f(2 + k / 10))]); p.push([a.X(6), a.Y(4)]);
    var s = pa(poly(p) + 'Z', 'none', 0, 'l1') + bx(a.X(2), a.Y(4), a.X(6) - a.X(2), a.Y(0) - a.Y(4), 'l2', 'c2', 2) + a.s + a.f(f, 1.4, 6.6, 'c1', 3) + mb(a.X(4), a.Y(1.7), '4 × 4 = 16', 'c2', 15) + mb(a.X(4), a.Y(4.9), '10', 'c1', 16);
    return [420, 160, s + tx(276, 44, 'the whole area: 26', {}) + tx(276, 68, 'take off the square: 16', { c: 'c2' }) + tx(276, 96, '26 − 16 = 10', { b: 1, c: 'c1', z: 15 })];
  };

  F.geomsq = function () {
    var u = 2.7, s = bx(20, 28, 85 * u, 6 * u, 'l1', 'c1', 2) + mt(20 + 42.5 * u, 22, '85', 'c1', 14) + tx(20 + 85 * u + 6, 41, '6', { c: 'c1', z: 14 }) + mb(20 + 42.5 * u, 41, 'area 510', 'c1') + bx(20, 72, 22.58 * u, 22.58 * u, 'l2', 'c2', 2) + mb(20 + 11.3 * u, 106, '510', 'c2', 14) + tx(20 + 22.58 * u + 7, 106, '√510 = 22.6', { c: 'c2', b: 1, z: 14 });
    return [420, 146, s + tx(280, 84, '22.5^2 = 506.25', {}) + tx(280, 104, 'a little less than 510,', {}) + tx(280, 120, 'so round up to 23', { b: 1 })];
  };

  F.nozero = function () {
    var g = gr(60, 80, 27, 9.6, -1.6, 7.6, -7.4, 7.4), f = function (x) { return 6 / (x * x - 6 * x + 5); }, s = g.s + ln(g.X(1), g.Y(7.4), g.X(1), g.Y(-7.4), 'c2', 1.6, '5 4') + ln(g.X(5), g.Y(7.4), g.X(5), g.Y(-7.4), 'c2', 1.6, '5 4') + g.f(f, -1.6, 0.999, 'c1', 3) + g.f(f, 1.001, 4.999, 'c1', 3) + g.f(f, 5.001, 7.6, 'c1', 3) + tx(g.X(1) + 5, 92, '1', { c: 'c2', b: 1 }) + tx(g.X(5) - 5, 92, '5', { c: 'c2', b: 1, a: 'e' });
    return [424, 160, s + tx(296, 46, 'the top is 6:', {}) + tx(296, 62, 'it is never zero', { b: 1 }) + tx(296, 96, 'the bottom is zero', {}) + tx(296, 112, 'at x = 1 and x = 5', { b: 1, c: 'c2' })];
  };

  F.tangent3e = function () {
    var e = Math.E, g = gr(110, 140, 78, 11, -1.2, 1.9, -0.6, 11), f = function (x) { return x * x * Math.exp(x); }, s = g.s + g.f(f, -1.2, 1.7, 'c1', 3) + g.f(function (x) { return e + 3 * e * (x - 1); }, 0.7, 1.9, 'c2', 2.4) + g.dot(1, e, 'c2', 5.4) + g.tick(1) + ln(g.X(1), g.Y(e), g.X(1.6), g.Y(e), 'c2', 1.5, '4 3') + ln(g.X(1.6), g.Y(e), g.X(1.6), g.Y(e + 1.8 * e), 'c2', 1.5, '4 3');
    return [430, 164, s + tx(286, 48, '2x e^x + x^2 e^x', { z: 15 }) + tx(286, 76, 'at x = 1:', {}) + tx(286, 98, '2e + e = 3e', { b: 1, c: 'c2', z: 16 }) + tx(286, 120, 'about ' + (3 * e).toFixed(1), {})];
  };

  F.threelims = function () {
    var a = plot({ at: [38, 12, 190, 126], x: [0.5, 3.5], y: [0, 10], xt: [2], yt: [0, 4, 5, 8] }), s = a.s;
    [[8, function (x) { return 8 + 0.5 * (x - 2) * (x - 1.2); }, 'c1', 'f'], [5, function (x) { return 5 - 1.1 * (x - 2); }, 'c5', 'h'], [4, function (x) { return 4 + 1.3 * (x - 2); }, 'c2', 'g']].forEach(function (q) { s += a.f(q[1], 0.6, 3.4, q[2], 2.8) + ci(a.X(2), a.Y(q[0]), 5, 'paper', q[2], 2.2); });
    s += tx(236, a.Y(10) + 6, 'f: 8', { c: 'c1', b: 1, z: 14 }) + tx(236, a.Y(5.9) + 6, 'g: 4', { c: 'c2', b: 1, z: 14 }) + tx(236, a.Y(3.4) + 6, 'h: 5', { c: 'c5', b: 1, z: 14 });
    return [420, 162, s + tx(300, 62, '8 − 4 × 5', { z: 15 }) + tx(300, 88, '= 8 − 20', { z: 15 }) + tx(300, 114, '= −12', { b: 1, z: 16 })];
  };

  F.ipowsum = function () {
    var s = ar(20, 82, 176, 82, S, 1.4) + ar(98, 156, 98, 8, S, 1.4) + ci(98, 82, 48, 'none', 'grid', 2), p = [['i', 98, 34, 10, -6], ['−1', 50, 82, -12, -8], ['−i', 98, 130, 12, 14], ['1', 146, 82, 12, -8]];
    p.forEach(function (q, k) { s += ci(q[1], q[2], 5, 'c1') + mb(q[1] + q[3], q[2] + q[4], q[0], 'c1', 14); }); s += arc(98, 82, 34, 100, 170, 'c2', 2.2, { head: 1 }) + mt(50, 40, '× i', 'c2', 13);
    s += tx(214, 32, '3i', { z: 15 }) + tx(214, 56, '5i^2 = −5', { z: 15 }) + tx(214, 80, '7i^3 = −7i', { z: 15 }) + tx(214, 104, '9i^4 = 9', { z: 15 }) + tx(312, 56, '−5 + 9 = 4', { c: 'c1', b: 1 }) + tx(312, 80, '3i − 7i = −4i', { c: 'c2', b: 1 }) + tx(214, 142, 'together: 4 − 4i', { b: 1, z: 16 });
    return [420, 162, s];
  };

  F.fan17 = function () {
    var n = 17, P = [], k, s = ''; for (k = 0; k < n; k++) P.push([110 + 78 * Math.cos((90 + k * 360 / n) * D), 88 - 78 * Math.sin((90 + k * 360 / n) * D)]);
    s += pa(poly(P) + 'Z', 'ink', 2.4, 'fill'); for (k = 2; k < n - 1; k++) s += ln(P[0][0], P[0][1], P[k][0], P[k][1], 'c1', 1.6); s += ci(P[0][0], P[0][1], 5.4, 'c2') + ci(P[1][0], P[1][1], 5.4, 'c2') + ci(P[16][0], P[16][1], 5.4, 'c2');
    return [420, 174, s + tx(226, 56, '14 diagonals', { c: 'c1', b: 1, z: 14 }) + tx(226, 82, '+ the corner itself', { c: 'c2', z: 14 }) + tx(226, 104, '+ its 2 neighbours', { c: 'c2', z: 14 }) + tx(226, 134, '= 17 corners, 17 sides', { b: 1, z: 14 })];
  };

  F.geo40 = function () {
    var a = plot({ at: [40, 14, 220, 118], x: [0.5, 5.5], y: [0, 11], xt: [1, 2, 3, 4, 5], yt: [0, 5, 10], xl: 'terms added', yl: 'sum', yw: 26 }), s = a.s, t = 0, k; for (k = 1; k <= 5; k++) { var u = 40 / Math.pow(5, k); s += (t ? bx(a.X(k) - 14, a.Y(t), 28, a.Y(0) - a.Y(t), 'l1', 'c1', 1.4) : '') + bx(a.X(k) - 14, a.Y(t + u), 28, Math.max(1.6, a.Y(t) - a.Y(t + u)), 'c2'); t += u; }
    s += ln(a.X(0.5), a.Y(10), a.X(5.5), a.Y(10), 'c3', 2, '6 4');
    return [420, 166, s + tx(280, 40, '8 + 1.6 + 0.32 + ...', {}) + tx(280, 70, 'first / (1 − ratio)', {}) + tx(280, 94, '= 8 / (4/5)', {}) + tx(280, 120, '= 10', { b: 1, c: 'c3', z: 16 })];
  };

  F.flipup = function () {
    var g = gr(130, 86, 16, 13, -6.4, 5.4, -5.4, 5.8), f = function (x) { return -1.6 - 1.1 * Math.sin((x + 5.6) * 0.9) - 0.25 * (x + 5.6) * 0.5; }, s = bx(g.X(-6.3), g.Y(5.6), 16 * 6.2, 13 * 5.5, 'l2') + bx(g.X(-6.3), g.Y(-0.1), 16 * 6.2, 13 * 5.2, 'l1') + g.s + g.f(f, -5.8, -0.6, 'c1', 3) + g.f(function (x) { return -f(x); }, -5.8, -0.6, 'c2', 3) + tx(g.X(-6), g.Y(4.6), 'II', { b: 1, c: 'c2', z: 15 }) + tx(g.X(-6), g.Y(-4.8), 'III', { b: 1, c: 'c1', z: 15 }) + mt(g.X(3), g.Y(3), 'I', S, 15) + mt(g.X(3), g.Y(-3.6), 'IV', S, 15);
    return [420, 164, s + tx(250, 50, 'g = −2f', { z: 15 }) + tx(250, 78, 'f + g = f − 2f = −f', { b: 1, c: 'c2', z: 15 }) + tx(250, 108, 'every height changes', {}) + tx(250, 124, 'its sign, and x does not', {})];
  };

  F.zproduct = function () {
    var g = axes(90, 142, 17, -1.6, 6.4, -0.6, 7, 'real', 'i'), v = function (r, a, c, t, dx, dy) { var x = g.X(r * Math.cos(a * D)), y = g.Y(r * Math.sin(a * D)); return ar(g.X(0), g.Y(0), x, y, c, 3) + tx(x + dx, y + dy, t, { b: 1, c: c, a: dx < 0 ? 'e' : 's' }); };
    var s = g.s + v(Math.SQRT2, 57, 'c5', '', 8, 2) + tx(g.X(2.5), g.Y(0.7), '√2 at 57°', { b: 1, c: 'c5' }) + ln(g.X(2.4), g.Y(0.9), g.X(0.75), g.Y(0.9), 'c5', 1.2) + v(3 * Math.SQRT2, 35, 'c1', '3√2 at 35°', 8, 0) + v(6, 92, 'c2', '6 at 92°', 12, 4);
    return [424, 160, s + tx(270, 50, 'lengths multiply:', {}) + tx(270, 70, '√2 × 3√2 = 6', { b: 1, z: 14 }) + tx(270, 102, 'angles add:', {}) + tx(270, 122, '57° + 35° = 92°', { b: 1, z: 14 })];
  };

  F.primepts = function () {
    var u = 17, X = function (x) { return 30 + x * u; }, Y = function (y) { return 146 - y * u; }, s = '', k; for (k = 0; k <= 8; k++) s += (k <= 7 ? ln(X(k), Y(0), X(k), Y(8), 'grid', 1.2) : '') + ln(X(0), Y(k), X(7), Y(k), 'grid', 1.2);
    s += ln(X(2), Y(5), X(3), Y(7), 'c2', 3) + ln(X(2), Y(5), X(3), Y(5), 'c1', 2.2) + ln(X(3), Y(5), X(3), Y(7), 'c1', 2.2) + ci(X(2), Y(5), 5, 'c2') + ci(X(3), Y(7), 5, 'c2') + mt(X(2.5), Y(5) + 15, '1', 'c1') + tx(X(3) + 6, Y(6) + 4, '2', { c: 'c1' }) + tx(X(2) - 8, Y(5) + 5, '(2, 5)', { a: 'e', b: 1, c: 'c2' }).replace(/x="[-\d.]+"/, 'x="' + (X(2) - 6) + '"') + tx(X(3) + 9, Y(7) + 4, '(3, 7)', { b: 1, c: 'c2' });
    return [420, 156, s + tx(200, 38, 'primes: 2, 3, 5, 7, 11, 13 ...', {}) + tx(200, 66, 'only 2 and 3 are 1 apart', {}) + tx(200, 86, 'the next best: 2 apart', {}) + tx(200, 118, '√(1^2 + 2^2) = √5', { b: 1, c: 'c2', z: 16 })];
  };

  F.pair60 = function () {
    var t = ['10', '13', '16', '...', '181', '184', '187'], s = '', k; t.forEach(function (v, i) { s += (v === '...' ? '' : bx(24 + i * 54, 62, 46, 30, 'l1', 'c1', 1.8, 4)) + mb(47 + i * 54, 82, v, v === '...' ? null : 'c1', 14); });
    s += pa('M47 58Q209 -34 371 58', 'c2', 2.2) + pa('M101 58Q209 -8 317 58', 'c5', 2.2) + pa('M155 58Q209 20 263 58', 'c3', 2.2) + tx(376, 40, '197', { b: 1, c: 'c2' });
    return [420, 142, s + mt(209, 116, 'each pair: 10 + 187 = 13 + 184 = 197', null, 14) + mb(209, 138, '30 pairs × 197 = 5,910', 'c2', 15)];
  };

  F.altsim = function () {
    var u = 21, h = Math.sqrt(20), A = [26, 122], B = [26 + 9 * u, 122], H = [26 + 5 * u, 122], C = [26 + 5 * u, 122 - h * u], s = pa(poly([A, H, C]) + 'Z', 'c1', 2.4, 'l1') + pa(poly([H, B, C]) + 'Z', 'c5', 2.4, 'l5') + ln(H[0], H[1], C[0], C[1], 'c2', 3) + square(H, [-1, 0], [0, -1], 10) + mb((A[0] + H[0]) / 2, 140, '5', 'c1', 15) + mb((B[0] + H[0]) / 2, 140, '4', 'c5', 15) + mb(H[0] + 11, 90, 'h', 'c2', 15), L = Math.hypot(5, h), M = Math.hypot(4, h);
    s += square(C, [-5 / L, h / L], [4 / M, h / M], 10);
    return [420, 152, s + tx(264, 46, '5/h = h/4', { z: 16 }) + tx(264, 76, 'h^2 = 5 × 4 = 20', { z: 15 }) + tx(264, 106, 'h = √20 = 2√5', { b: 1, c: 'c2', z: 16 })];
  };

  F.devsq = function () {
    var u = 4.4, X = [60, 110, 176, 250], v = [5, 5, 9, 17], s = ln(20, 126, 300, 126, S, 1.6), y0 = 126, Y = function (q) { return y0 - q * 5.6; }; s += ln(20, Y(9), 300, Y(9), 'c3', 2, '6 4') + tx(304, Y(9) + 5, 'mean 9', { c: 'c3', b: 1 });
    v.forEach(function (q, k) { var d = Math.abs(q - 9) * 5.6; if (d) s += bx(X[k], q > 9 ? Y(q) : Y(9), d, d, 'l2', 'c2', 1.6) + mt(X[k] + d / 2, (q > 9 ? Y(q) : Y(9)) + d / 2 + 4.5, (q - 9) * (q - 9), 'c2', 12); s += ci(X[k], Y(q), 5, 'c1') + mt(X[k], 142, q, 'c1', 14); });
    return [424, 166, s + tx(310, 36, '(16 + 16 + 0 + 64)/4', { z: 12 }) + tx(310, 54, '= 24', { b: 1 }) + tx(310, 108, '√24 = 2√6', { b: 1, c: 'c2', z: 15 })];
  };

  F.discrim113 = function () {
    var g = gr(120, 88, 62, 9.5, -1.7, 1.4, -5.4, 7.4), f = function (x) { return 8 * x * x + 7 * x - 2; }, r = [(-7 - Math.sqrt(113)) / 16, (-7 + Math.sqrt(113)) / 16], s = g.s + g.f(f, -1.7, 1.2, 'c1', 3) + g.dot(r[0], 0, 'c2', 5) + g.dot(r[1], 0, 'c2', 5);
    return [430, 154, s + tx(256, 38, 'b^2 − 4ac', { z: 15 }) + tx(256, 62, '= 49 − 4 × 8 × (−2)', {}) + tx(256, 84, '= 49 + 64', {}) + tx(256, 108, '= 113, positive:', { b: 1, c: 'c2', z: 14 }) + tx(256, 126, 'two crossings', { c: 'c2' })];
  };

  F.undo = function () {
    var q = function (x, y, t, c) { return ci(x, y, 24, 'l' + c[1], c, 2.2) + mb(x, y + 5.5, t, c, 16); }, s = q(66, 46, '33', 'c3') + ar(96, 46, 168, 46, S, 2.2) + mt(132, 38, '− 2') + q(198, 46, '31', 'c1') + ar(228, 46, 300, 46, S, 2.2) + mt(264, 38, '× 4') + q(332, 46, '124', 'c1') + qa(316, 72, 264, 92, 214, 72, 'c2', 2.2) + mt(265, 98, '÷ 4', 'c2') + qa(182, 72, 132, 92, 82, 72, 'c2', 2.2) + mt(132, 98, '+ 2', 'c2') + tx(4, 18, 'Lloyd', { c: S });
    s += tx(4, 146, 'the teacher', { c: S }) + mb(116, 146, '33', 'c3', 16) + ar(136, 140, 190, 140, S, 2.2) + mt(163, 132, '− 4') + mb(212, 146, '29', null, 16) + ar(232, 140, 286, 140, S, 2.2) + mt(259, 132, '× 2') + mb(312, 146, '58', 'c2', 18);
    return [420, 158, s];
  };

  F.perp12 = function () {
    var O = [60, 134], v = [9, -3], w = [12, 36], L = Math.hypot(9, 3), M = Math.hypot(12, 36), s = ar(O[0], O[1], O[0] + 12 * 3.1, O[1] - 36 * 3.1, 'c2', 3) + ar(O[0], O[1], O[0] + 9 * 8, O[1] + 3 * 8, 'c1', 3) + square(O, [v[0] / L, -v[1] / L], [w[0] / M, -w[1] / M], 14) + tx(106, 34, '12i + 36j', { b: 1, c: 'c2', z: 14 }) + tx(142, 164, '9i − 3j', { b: 1, c: 'c1', z: 14 });
    return [420, 174, s + tx(230, 60, '9a + (−3)(36) = 0', { z: 15 }) + tx(230, 88, '9a = 108', { z: 15 }) + tx(230, 116, 'a = 12', { b: 1, c: 'c2', z: 16 })];
  };

  F.holeat4 = function () {
    var g = gr(120, 84, 11, 10, -10, 12, -6, 7.4), f = function (x) { return (x - 6) / (x - 4); }, s = g.s + ln(g.X(4), g.Y(7.4), g.X(4), g.Y(-6), S, 1.4, '5 4') + g.f(f, -10, 3.999, 'c1', 3) + g.f(f, 4.001, 12, 'c1', 3) + ln(g.X(-4), g.Y(0), g.X(-4), g.Y(1.25), 'c2', 1.5, '3 3') + g.hole(-4, 1.25, 'c2', 5.4) + g.tick(-4) + tx(g.X(-4) - 4, g.Y(2.4), '5/4', { b: 1, c: 'c2', z: 14, a: 'm' });
    return [430, 154, s + mt(334, 34, '(x − 6)(x + 4)', null, 14) + ln(284, 42, 384, 42, 'ink', 1.5) + mt(334, 58, '(x − 4)(x + 4)', null, 14) + mt(334, 88, 'x + 4 cancels', S) + mb(334, 114, '(−4 − 6)/(−4 − 4) = 5/4', 'c2', 14)];
  };

  F.rot60 = function () {
    var g = axes(120, 140, 25, -4, 4, -0.5, 4.8), h = 2 * Math.sqrt(3), s = g.s + arc(g.X(0), g.Y(0), 100, 172, 8, 'grid', 1.6) + ln(g.X(0), g.Y(0), g.X(2), g.Y(h), 'c1', 2.6) + ln(g.X(0), g.Y(0), g.X(-2), g.Y(h), 'c2', 2.6) + arc(g.X(0), g.Y(0), 62, 64, 114, 'ink', 2, { head: 1 }) + ci(g.X(2), g.Y(h), 5, 'c1') + ci(g.X(-2), g.Y(h), 5, 'c2') + tx(g.X(2) + 8, g.Y(h) - 2, '(2, 2√3)', { b: 1, c: 'c1' }) + tx(g.X(-2) - 8, g.Y(h) - 2, '(−2, 2√3)', { b: 1, c: 'c2', a: 'e' }) + mt(g.X(0.62), g.Y(2.75), '60°', null, 12);
    return [438, 160, s + tx(270, 62, 'distance: √(4 + 12) = 4', {}) + tx(270, 88, 'angle: 60° + 60° = 120°', {}) + tx(270, 118, 'only the sign of x changes', { b: 1 })];
  };

  F.restat38 = function () {
    var f = function (t) { return 2 * t * t * t - 33 * t * t + 144 * t - 48; }, a = plot({ at: [44, 12, 220, 120], x: [0, 11], y: [-60, 220], xt: [0, 3, 8], yt: [0, 100, 200], xl: 'time t', yl: 'position x' }), s = a.s + a.f(f, 0, 10.4, 'c1', 3); [3, 8].forEach(function (t) { s += ln(a.X(t) - 24, a.Y(f(t)), a.X(t) + 24, a.Y(f(t)), 'c2', 2.6) + a.dot(t, f(t), 'c2', 5); });
    return [424, 166, s + tx(280, 44, 'v = 6t^2 − 66t + 144', { z: 14 }) + tx(280, 70, '= 6(t − 3)(t − 8)', { z: 14 }) + tx(280, 100, 'v = 0 at 3 and at 8', { b: 1, c: 'c2' })];
  };

  F.cutsquare = function () {
    var s = '', d = [90, 45, 20, -62]; d.forEach(function (a, k) { var x = 60 + k * 100, y = 66, h = 38, t = a * D, m = Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t))), X = h * Math.cos(t) / m, Y = h * Math.sin(t) / m, C = [[h, h], [-h, h], [-h, -h], [h, -h]], side = function (p) { return X * p[1] - Y * p[0] > 1e-6; }, P = C.filter(side).sort(function (p, q) { return 0; }); var pts = [[X, Y]].concat(C.map(function (p) { return p; }).filter(side)).concat([[-X, -Y]]); pts.sort(function (p, q) { var u = function (v) { var b = Math.atan2(v[1], v[0]) - Math.atan2(Y, X); while (b < -1e-6) b += 2 * Math.PI; return b; }; return u(p) - u(q); });
      s += bx(x - h, y - h, 2 * h, 2 * h, 'l1', 'none') + pa(poly(pts.map(function (p) { return [x + p[0], y - p[1]]; })) + 'Z', 'none', 0, 'l5') + bx(x - h, y - h, 2 * h, 2 * h, 'none', 'ink', 2.4) + ln(x - X * 1.25, y + Y * 1.25, x + X * 1.25, y - Y * 1.25, 'c2', 2.6) + ci(x, y, 3.6, 'ink'); });
    return [420, 152, s + mt(210, 136, 'turn half way around the centre: one part lands on the other', null, 13)];
  };

  F.poly17 = function () {
    var n = 17, P = [], k, s = ''; for (k = 0; k < n; k++) P.push([100 + 72 * Math.cos((-90 + 180 / n + k * 360 / n) * D), 84 - 72 * Math.sin((-90 + 180 / n + k * 360 / n) * D)]); s += pa(poly(P) + 'Z', 'c1', 2.6, 'l1') + mb(100, 88, '17 sides', 'c1', 14);
    var A = [262, 134], e = 360 / n, L = 84; s += ln(A[0] - 60, A[1], A[0], A[1], 'c1', 3.4) + ln(A[0], A[1], A[0] + L * Math.cos(e * D), A[1] - L * Math.sin(e * D), 'c1', 3.4) + ln(A[0], A[1], A[0] + L, A[1], S, 1.8, '5 4') + arc(A[0], A[1], 48, 0, e, 'c2', 2.4) + arc(A[0], A[1], 24, e, 180, 'c3', 2.4) + tx(A[0] + L + 6, A[1] - 8, (360 / n).toFixed(1) + '°', { b: 1, c: 'c2', z: 14 }) + mb(A[0] - 6, A[1] - 34, (180 - 360 / n).toFixed(1) + '°', 'c3', 15);
    return [424, 164, s + tx(214, 34, '360/17 = 21.2° at each corner', { c: 'c2' }) + tx(214, 54, '180 − 21.2 = 158.8, about 159°', { b: 1, c: 'c3' })];
  };

  F.ampl11 = function () {
    var a = plot({ at: [40, 14, 240, 128], x: [0, 4 * Math.PI], y: [-10, 18], xt: [], yt: [-7, 4, 15] }), s = a.s + a.f(function (x) { return 4 + 11 * Math.sin(x); }, 0, 4 * Math.PI, 'c1', 3) + ln(a.X(0), a.Y(4), a.X(4 * Math.PI), a.Y(4), 'c3', 2, '6 4') + ar(a.X(Math.PI / 2), a.Y(4), a.X(Math.PI / 2), a.Y(15), 'c2', 2.4) + ar(a.X(1.5 * Math.PI), a.Y(4), a.X(1.5 * Math.PI), a.Y(-7), 'c2', 2.4) + tx(a.X(Math.PI / 2) + 6, a.Y(8), '11', { b: 1, c: 'c2', z: 14 }) + tx(a.X(1.5 * Math.PI) + 6, a.Y(-3), '11', { b: 1, c: 'c2', z: 14 });
    return [420, 156, s + tx(296, 48, '15 − (−7) = 22', { z: 14 }) + tx(296, 74, '22/2 = 11', { b: 1, c: 'c2', z: 15 }) + tx(296, 102, 'middle: 15 − 11 = 4', { c: 'c3' })];
  };

  F.oneone = function () {
    var g = gr(140, 82, 11.5, 10, -10, 11, -7, 7.2), f = function (x) { return 2 / (x - 3); }, s = g.s + ln(g.X(3), g.Y(7.2), g.X(3), g.Y(-7), 'c2', 1.8, '6 4') + ln(g.X(-10), g.Y(0), g.X(10), g.Y(0), 'c3', 2.2, '6 4') + g.f(f, -10, 2.999, 'c1', 3) + g.f(f, 3.001, 11, 'c1', 3) + g.hole(-4, f(-4), 'c1', 5) + tx(g.X(3) + 6, g.Y(-6), 'x = 3', { b: 1, c: 'c2' }) + tx(g.X(-10), g.Y(1), 'y = 0', { b: 1, c: 'c3' }) + mt(g.X(-4), g.Y(-2.2), 'hole');
    return [430, 160, s + mt(352, 40, '2(x + 4)', null, 14) + ln(300, 48, 404, 48, 'ink', 1.5) + mt(352, 64, '(x + 4)(x − 3)', null, 14) + mt(352, 92, '= 2/(x − 3)', null, 14) + mt(352, 116, 'with a hole at −4', S)];
  };

  F.arc08 = function () {
    var O = [150, 14], R = 128, t = 0.8 / 2 / D, s = pa('M' + O.join(' ') + 'L' + (O[0] - R * Math.sin(0.4)) + ' ' + (O[1] + R * Math.cos(0.4)) + 'A' + R + ' ' + R + ' 0 0 0 ' + (O[0] + R * Math.sin(0.4)) + ' ' + (O[1] + R * Math.cos(0.4)) + 'Z', 'none', 0, 'l1') + ln(O[0], O[1], O[0] - R * Math.sin(0.4), O[1] + R * Math.cos(0.4), 'c1', 2.6) + ln(O[0], O[1], O[0] + R * Math.sin(0.4), O[1] + R * Math.cos(0.4), 'c1', 2.6) + arc(O[0], O[1], R, 270 - t, 270 + t, 'c2', 3.4) + ci(O[0] + R * Math.sin(0.4), O[1] + R * Math.cos(0.4), 8, 'c2') + arc(O[0], O[1], 36, 270 - t, 270 + t, S, 1.8) + mt(O[0], 66, '0.8', null, 13) + mb(O[0], 162, '4 feet', 'c2', 14) + tx(196, 70, '5 feet', { b: 1, c: 'c1', z: 14 });
    return [420, 170, s + tx(276, 60, 'arc = length × angle', {}) + tx(276, 86, '4 = L × 0.8', { z: 14 }) + tx(276, 112, 'L = 4/0.8 = 5', { b: 1, c: 'c1', z: 15 })];
  };

  F.polar2 = function () {
    var u = 21, O = [92, 122], A = [O[0] + 6 * u, O[1]], B = [O[0] + 4 * u * Math.cos(120 * D), O[1] - 4 * u * Math.sin(120 * D)], s = pa(poly([O, A, B]) + 'Z', 'none', 0, 'l1') + ln(O[0], O[1], A[0], A[1], 'c1', 3) + ln(O[0], O[1], B[0], B[1], 'c5', 3) + ln(A[0], A[1], B[0], B[1], 'c2', 3) + arc(O[0], O[1], 22, 0, 120, S, 2) + mb(O[0] + 3 * u, O[1] + 18, '6', 'c1', 15) + mb(B[0] + 6, 96, '4', 'c5', 15) + tx(O[0] + 20, 104, '120°', {}) + mb(156, 66, 'd', 'c2', 16) + ci(O[0], O[1], 4, 'ink') + ci(A[0], A[1], 5, 'c1') + ci(B[0], B[1], 5, 'c5');
    return [430, 150, s + tx(246, 48, 'd^2 = 16 + 36 − 48 cos 120°', {}) + tx(246, 72, '= 52 + 24 = 76', { z: 14 }) + tx(246, 100, 'd = √76 = 2√19', { b: 1, c: 'c2', z: 15 })];
  };

  F.slope2x4 = function () {
    var g = gr(90, 52, 16, 3.7, -5, 9.4, -27, 12), f = function (x) { return (x + 3) * (x - 7); }, s = g.s + g.f(f, -4.5, 9, 'c1', 3) + ln(g.X(0), g.Y(-25), g.X(4), g.Y(-25), 'c2', 2.8) + g.dot(2, -25, 'c2', 5) + g.dot(-3, 0, 'ink') + g.dot(7, 0, 'ink') + mt(g.X(-3) - 9, 68, '−3') + mt(g.X(7) + 9, 68, '7') + g.tick(2, '2', 1);
    return [424, 160, s + tx(270, 46, 'x^2 − 4x − 21', { z: 15 }) + tx(270, 74, 'slope: 2x − 4', { b: 1, c: 'c2', z: 15 }) + tx(270, 104, 'zero at x = 2,', {}) + tx(270, 120, 'halfway from −3 to 7', {})];
  };

  F.circumright = function () {
    var u = 27, O = [104, 82], R = Math.sqrt(26) / 2 * u, a = Math.atan2(1, 5), A = [O[0] - R, O[1]], B = [O[0] + R, O[1]], C, t = 180 - 2 * (90 - Math.atan2(5, 1) / D) , s; t = 2 * Math.atan2(1, 5); C = [O[0] + R * Math.cos(t), O[1] - R * Math.sin(t)];
    s = ci(O[0], O[1], R, 'l1', 'c1', 2.6) + pa(poly([A, B, C]) + 'Z', 'ink', 2.4, 'l5') + ln(A[0], A[1], B[0], B[1], 'c2', 3) + ci(O[0], O[1], 4, 'c2') + mt(O[0], O[1] + 18, '√26', 'c2', 14) + mt(O[0] - 6, O[1] - 20, '5', null, 14) + tx(C[0] + 8, (C[1] + B[1]) / 2 - 2, '1', { z: 14 }) + square(C, [(A[0] - C[0]) / Math.hypot(A[0] - C[0], A[1] - C[1]), (A[1] - C[1]) / Math.hypot(A[0] - C[0], A[1] - C[1])], [(B[0] - C[0]) / Math.hypot(B[0] - C[0], B[1] - C[1]), (B[1] - C[1]) / Math.hypot(B[0] - C[0], B[1] - C[1])], 8);
    return [420, 164, s + tx(216, 50, 'diameter^2 = 1 + 25 = 26', { c: 'c2' }) + tx(216, 76, 'radius^2 = 26/4 = 6.5', {}) + tx(216, 106, 'area = 6.5π = ' + (6.5 * Math.PI).toFixed(1), { b: 1, z: 15 })];
  };

  F.eccs = function () {
    var s = '', F0 = [96, 84], one = function (e, c, w) { var p = 34, P = [], a, r, runs = [], k; for (k = -180; k <= 180; k += 2) { a = k * D; r = p / (1 + e * Math.cos(a)); var x = F0[0] - 0 - r * Math.cos(a) * -1, y = F0[1] - r * Math.sin(a); if (1 + e * Math.cos(a) > 0.06 && x < 238 && x > 14 && y > 8 && y < 160 && r > 0) P.push([x, y]); else { if (P.length > 1) runs.push(P); P = []; } } if (P.length > 1) runs.push(P); return runs.map(function (q) { return pa(poly(q), c, w); }).join(''); };
    s += one(0, 'c3', 2.6) + one(0.5, 'c2', 3.4) + one(1, 'c1', 2.6) + one(1.5, 'c5', 2.6) + ci(F0[0], F0[1], 4, 'ink');
    [['0: circle', 'c3', 0], ['0.5: ellipse', 'c2', 1], ['1: parabola', 'c1', 0], ['1.5: hyperbola', 'c5', 0]].forEach(function (q, k) { s += ln(262, 34 + k * 28, 288, 34 + k * 28, q[1], 3.4) + tx(298, 39 + k * 28, q[0], { b: 1, c: q[1], z: 14 }); });
    return [420, 168, s + tx(262, 150, 'one focus for all four', { c: S, z: 12 })];
  };

  F.mirrorsub4 = function () {
    var g = axes(70, 86, 12.4, -3.4, 11, -6.4, 6.4), s = g.s + ln(g.X(-2), g.Y(-6), g.X(10), g.Y(6), 'c3', 2.6) + ln(g.X(-1), g.Y(5), g.X(9), g.Y(-5), S, 1.8, '5 4') + square([g.X(4), g.Y(0)], [0.707, -0.707], [0.707, 0.707], 10) + ci(g.X(-1), g.Y(5), 5.4, 'c1') + ci(g.X(9), g.Y(-5), 5.4, 'c2') + ci(g.X(4), g.Y(0), 4, 'ink') + tx(g.X(-1) - 8, g.Y(5) + 4, '(−1, 5)', { b: 1, c: 'c1', a: 'e' }) + tx(g.X(9) - 10, g.Y(-5) + 10, '(9, −5)', { b: 1, c: 'c2', a: 'e' }) + tx(g.X(10) + 4, g.Y(6) + 4, 'y = x − 4', { c: 'c3', b: 1 });
    return [430, 172, s + tx(282, 60, 'new x = old y + 4 = 9', {}) + tx(282, 82, 'new y = old x − 4 = −5', {}) + tx(282, 114, 'the middle, (4, 0),', {}) + tx(282, 130, 'is on the line', { b: 1 })];
  };

  F.conj5i = function () {
    var g = axes(110, 82, 13, -4, 5, -5.8, 5.8, 'real', 'i'), s = g.s + ln(g.X(0), g.Y(0), g.X(0), g.Y(-5), 'c1', 3.4) + ln(g.X(0), g.Y(0), g.X(0), g.Y(5), 'c2', 3.4) + ci(g.X(0), g.Y(-5), 5.4, 'c1') + ci(g.X(0), g.Y(5), 5.4, 'c2') + tx(g.X(0) + 14, g.Y(-5) + 4, '−5i', { b: 1, c: 'c1', z: 15 }) + tx(g.X(0) - 14, g.Y(5) + 6, '5i', { b: 1, c: 'c2', z: 15, a: 'e' }) + tx(g.X(0) + 10, g.Y(2) + 2, '5', { c: 'c2', z: 14 }) + tx(g.X(0) + 10, g.Y(-2.6) + 2, '5', { c: 'c1', z: 14 });
    return [420, 166, s + tx(234, 58, 'conjugate: −5i becomes 5i', {}) + tx(234, 84, 'absolute value:', {}) + tx(234, 104, 'the distance from zero, 5', { b: 1, c: 'c2' })];
  };

  F.sq7 = function () {
    var u = 20, s = '', k; for (k = 0; k <= 7; k++) s += ln(16 + k * u, 14, 16 + k * u, 154, S, 1.2) + ln(16, 14 + k * u, 156, 14 + k * u, S, 1.2); s += bx(16, 14, 3 * u, 3 * u, 'none', 'c2', 3.4) + bx(16 + 3 * u, 14 + 4 * u, 3 * u, 3 * u, 'none', 'c2', 3.4, 0, '6 4');
    var t = 0; for (k = 1; k <= 7; k++) { var n = (8 - k) * (8 - k); t += n; s += tx(186, 14 + k * 17, k + ' by ' + k, { c: k === 3 ? 'c2' : 'ink', b: k === 3 }) + tx(244, 14 + k * 17, (8 - k) + ' × ' + (8 - k) + ' = ' + n, { c: k === 3 ? 'c2' : 'ink', b: k === 3 }); }
    return [420, 162, s + tx(334, 66, 'altogether', {}) + tx(334, 90, t, { b: 1, z: 20 })];
  };

  F.antilog4 = function () {
    var s = bx(30, 50, 100, 56, 'l1', 'c1', 2.2, 9) + mb(80, 86, '64', 'c1', 22) + bx(290, 50, 100, 56, 'l2', 'c2', 2.2, 9) + mb(340, 86, '3', 'c2', 22) + qa(134, 60, 210, 18, 284, 60, S, 2.4) + mt(210, 30, 'log base 4', null, 14) + qa(284, 98, 210, 140, 134, 98, 'c3', 3) + mb(210, 142, 'antilog: 4^3 = 4 × 4 × 4', 'c3', 14) + mt(80, 126, 'the number') + mt(340, 126, 'the exponent');
    return [420, 152, s];
  };

  F.crossgrid = function () {
    var s = '', T = [['i', 'j', 'k'], ['0', '1', '2'], ['2', '−1', '4']], c = ['c1', 'c5', 'c2'], r, k; s += bx(80, 40, 88, 56, 'l1', null, 0, 6); for (r = 0; r < 3; r++) for (k = 0; k < 3; k++) s += mb(50 + k * 50, 30 + r * 30, T[r][k], r ? null : c[k], r ? 17 : 16); s += ln(28, 14, 28, 104, S, 2) + ln(172, 14, 172, 104, S, 2) + ln(110, 60, 140, 80, 'c1', 1.6) + ln(140, 60, 110, 80, 'c2', 1.6, '3 3');
    s += tx(200, 34, 'i:  1 × 4 − 2 × (−1) = 6', { c: 'c1', b: 1, z: 14 }) + tx(200, 62, 'j:  2 × 2 − 0 × 4 = 4', { c: 'c5', b: 1, z: 14 }) + tx(200, 90, 'k:  0 × (−1) − 1 × 2 = −2', { c: 'c2', b: 1, z: 14 });
    return [420, 138, s + mt(100, 128, 'for i, cover the i column', S) + tx(200, 128, '6i + 4j − 2k', { b: 1, z: 17 })];
  };

  F.polar113 = function () {
    var g = axes(110, 146, 9.6, -8, 9, -0.8, 13.6), s = g.s + ln(g.X(0), g.Y(0), g.X(-5), g.Y(12), 'c1', 3) + ln(g.X(-5), g.Y(12), g.X(-5), g.Y(0), S, 1.6, '4 3') + ci(g.X(-5), g.Y(12), 5, 'c1') + arc(g.X(0), g.Y(0), 40, 0, 110, 'c2', 2.8, { head: 1 }) + mb(g.X(4.4), g.Y(4), '113°', 'c2', 15) + tx(g.X(-5) - 8, g.Y(12) + 4, '(−5, 12)', { a: 'e', b: 1, c: 'c1' }) + tx(g.X(-5) - 5, g.Y(5), '12', { a: 'e' }) + mt(g.X(-2.5), g.Y(0) + 14, '5') + mt(g.X(-1.7), g.Y(7.6), '13', 'c1');
    return [420, 166, s + tx(238, 56, 'tan = 12/5, so 67°', {}) + tx(238, 74, 'above the left side', {}) + tx(238, 104, '180° − 67° = 113°', { b: 1, c: 'c2', z: 15 })];
  };

  F.conjdiv = function () {
    var fr = function (x, y, a, b, c, w) { return mt(x, y - 8, a, c, 16) + ln(x - w / 2, y, x + w / 2, y, c || 'ink', 1.6) + mt(x, y + 19, b, c, 16); }, s = fr(56, 46, '1 − 4i', '3 + i', null, 60) + mb(102, 52, '×', null, 16) + fr(146, 46, '3 − i', '3 − i', 'c2', 52) + mb(192, 52, '=', null, 16) + fr(292, 46, '3 − i − 12i + 4i^2', '9 + 1', null, 160);
    return [420, 144, s + fr(110, 112, '−1 − 13i', '10', null, 76) + mb(170, 118, '=', null, 16) + tx(188, 118, '−1/10 − (13/10)i', { b: 1, c: 'c1', z: 17 }) + tx(340, 118, '4i^2 = −4', { c: S })];
  };

  F.perpslope = function () {
    var O = [116, 86], u = 9.6, s = ln(O[0] - 6 * u, O[1] + 7 * u, O[0] + 6 * u, O[1] - 7 * u, 'c1', 3) + ln(O[0] - 7 * u, O[1] - 6 * u, O[0] + 7 * u, O[1] + 6 * u, 'c2', 3), L = Math.hypot(6, 7); s += pa('M' + O.join(' ') + 'h' + 6 * u + 'v' + -7 * u, 'c1', 1.6, 'none', '4 3') + pa('M' + O.join(' ') + 'v' + 6 * u + 'h' + 7 * u, 'c2', 1.6, 'none', '4 3') + square(O, [-6 / L, 7 / L], [-7 / L, -6 / L], 12) + tx(O[0] + 6 * u + 6, O[1] - 3.5 * u + 5, '7', { b: 1, c: 'c1', z: 14 }) + mb(O[0] + 4.2 * u, O[1] + 14, '6', 'c1', 14) + mb(O[0] - 9, O[1] + 3 * u + 5, '6', 'c2', 14) + mb(O[0] + 3.5 * u, O[1] + 6 * u + 16, '7', 'c2', 14);
    return [420, 170, s + tx(236, 44, 'y = (7/6)x − 7/2', { z: 14 }) + tx(236, 70, 'slope 7/6', { b: 1, c: 'c1', z: 15 }) + tx(236, 100, 'turned: slope −6/7', { b: 1, c: 'c2', z: 15 }) + tx(236, 128, '(7/6) × (−6/7) = −1', {})];
  };

  F.factgrid = function () {
    var s = '', a, b, c; for (c = 0; c < 2; c++) { for (b = 0; b < 3; b++) for (a = 0; a < 5; a++) s += bx(14 + c * 200 + a * 36, 36 + b * 26, 34, 24, 'l' + (c ? 2 : 1), c ? 'c2' : 'c1', 1.4, 3) + mt(31 + c * 200 + a * 36, 52.5 + b * 26, Math.pow(2, a) * Math.pow(3, b) * (c ? 11 : 1), c ? 'c2' : 'c1', 12); s += mb(104 + c * 200, 24, c ? 'with 11' : 'without 11', c ? 'c2' : 'c1'); }
    return [420, 164, s + mt(210, 134, '1584 = 2^4 × 3^2 × 11', null, 15) + mb(210, 158, '5 × 3 × 2 = 30 factors', null, 15)];
  };

  F.flipmult = function () {
    var fr = function (x, y, a, b, c, d) { return mb(x, y - 8, a, c, 18) + ln(x - 17, y, x + 17, y, 'ink', 1.8) + mb(x, y + 21, b, d, 18); }, x = function (X, Y) { return ln(X - 12, Y + 3, X + 12, Y - 13, 'c2', 2); };
    var s = fr(40, 56, '4', '15') + mb(74, 62, '÷', null, 18) + fr(108, 56, '6', '25', 'c1', 'c1') + ar(136, 56, 172, 56, S, 2.2) + mt(154, 44, 'flip', S, 12) + fr(204, 56, '4', '15') + mb(238, 62, '×', null, 18) + fr(272, 56, '25', '6', 'c1', 'c1') + x(204, 48) + x(204, 77) + x(272, 48) + x(272, 77) + tx(218, 34, '2', { c: 'c2', b: 1 }) + tx(222, 96, '3', { c: 'c2', b: 1 }) + tx(288, 34, '5', { c: 'c2', b: 1 }) + tx(286, 96, '3', { c: 'c2', b: 1 }) + mb(312, 62, '=', null, 18) + fr(350, 56, '10', '9', 'c3', 'c3');
    return [420, 134, s + mt(238, 122, '4 and 6 share a 2, 25 and 15 share a 5', S)];
  };

  F.invcube = function () {
    var a = plot({ at: [40, 12, 210, 118], x: [2.6, 5.2], y: [0, 11], xt: [3, 4, 5], yt: [0, 3, 5, 10], xl: 'y', yl: 'x', yw: 26 }), f = function (y) { return 192 / y / y / y; }, s = a.s + a.f(f, 2.62, 5.2, 'c1', 3) + a.dot(4, 3, 'ink', 5) + a.dot(3, f(3), 'c2', 5.6) + tx(a.X(4) + 8, a.Y(3) - 6, '(4, 3)', {}) + tx(a.X(3) + 9, a.Y(f(3)) - 4, '7.1', { b: 1, c: 'c2', z: 14 });
    return [420, 164, s + tx(272, 44, 'x y^3 = 3 × 64 = 192', { z: 14 }) + tx(272, 72, 'x = 192/27', { z: 14 }) + tx(272, 100, '= 64/9', { b: 1, c: 'c2', z: 16 })];
  };

  F.fibadd = function () {
    var s = '', d = [['9th', '11', 'c1'], ['10th', '18', 'c1'], ['11th', '29', 'c5'], ['12th', '47', 'c2']]; d.forEach(function (q, k) { var x = 58 + k * 101; s += ci(x, 62, 27, 'l' + q[2][1], q[2], 2.4) + mb(x, 69, q[1], q[2], 19) + mt(x, 24, q[0]); }); [0, 1].forEach(function (k) { var x = 58 + k * 101; s += qa(x, 92, x + 90, 142, x + 196, 94, S, 1.8) + qa(x + 101, 92, x + 130, 112, x + 184, 92, S, 1.8); });
    return [420, 150, s + mt(158, 144, '11 + 18 = 29', null, 14) + mt(300, 144, '18 + 29 = 47', null, 14)];
  };

  F.fthenG = function () {
    var b = function (x, t, u, c) { return bx(x, 34, 92, 50, 'l' + c[1], c, 2.2, 8) + mb(x + 46, 54, t, c, 15) + mt(x + 46, 74, u, null, 12.5); }, s = mb(20, 64, 'x', null, 17) + ar(34, 59, 62, 59, S, 2.4) + b(66, 'f', 'subtract 2', 'c1') + ar(162, 59, 244, 59, S, 2.4) + mb(203, 50, 'x − 2', 'c1', 15) + b(248, 'g', '( )^2 − 2( ) − 4', 'c2') + ar(344, 59, 380, 59, S, 2.4);
    return [420, 152, s + mt(210, 116, '(x − 2)^2 − 2(x − 2) − 4 = x^2 − 4x + 4 − 2x + 4 − 4', null, 14) + mb(210, 144, '= x^2 − 6x + 4', 'c2', 16)];
  };

  F.limhole7 = function () {
    var a = plot({ at: [56, 14, 200, 118], x: [2, 12], y: [-0.13, 0], xt: [2, 7, 12], yt: [[0, '0'], [-1 / 14, '−1/14'], [-0.1, '−0.1']], xl: 'x' }), f = function (x) { return -1 / (x + 7); }, s = a.s + a.f(f, 2, 12, 'c1', 3) + ci(a.X(7), a.Y(f(7)), 5.6, 'paper', 'c2', 2.4);
    return [424, 166, s + mt(340, 38, '−(x − 7)', null, 14) + ln(288, 46, 392, 46, 'ink', 1.5) + mt(340, 62, '(x − 7)(x + 7)', null, 14) + mt(340, 90, '= −1/(x + 7)', null, 14) + mb(340, 118, 'at 7: −1/14', 'c2', 15)];
  };

  F.vieta = function () {
    var s = mt(210, 26, '3x^3 + 8x^2 − 5x − 2', null, 18) + ln(158, 34, 124, 58, 'c1', 1.8) + ln(282, 34, 306, 58, 'c2', 1.8) + bx(16, 60, 180, 40, 'l1', 'c1', 2, 7) + mb(106, 85, 'sum = −8/3', 'c1', 15) + bx(224, 60, 180, 40, 'l2', 'c2', 2, 7) + mb(314, 85, 'product = −(−2)/3 = 2/3', 'c2') + ar(106, 104, 160, 126, S, 1.8) + ar(314, 104, 260, 126, S, 1.8);
    return [420, 170, s + mt(210, 146, 'x^2 + (8/3)x + 2/3,  times 3:', null, 14) + mb(210, 167, '3x^2 + 8x + 2', null, 16)];
  };
})(Figs.F, Figs.k);
