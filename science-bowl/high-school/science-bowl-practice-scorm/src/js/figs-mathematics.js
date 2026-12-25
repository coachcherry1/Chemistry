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
})(Figs.F, Figs.k);
