/* figs-physics.js: the pictures of the physics questions. See figs.js. */
(function (F, K) {
  'use strict';
  var ln = K.ln, pa = K.pa, ci = K.ci, ov = K.ov, bx = K.bx, tx = K.tx, ar = K.ar, qa = K.qa, arc = K.arc, smooth = K.smooth, poly = K.poly, many = K.many, plot = K.plot, bars = K.bars, wave = K.wave;
  var M = { a: 'm' }, S = 'soft', D = Math.PI / 180;

  F.waves = function () {
    var s = '', x;
    s += tx(8, 16, 'Longitudinal', { b: 1, c: 'c1' }) + tx(100, 16, 'sound, and P waves');
    for (var k = 0; k < 58; k++) { x = 10 + k * 7; x += 9 * Math.sin(2 * Math.PI * (x - 10) / 133); s += ln(x, 26, x, 62, 'c1', 2); }
    s += ar(188, 74, 232, 74, 'c2', 2.6, { both: 1 }) + tx(240, 78, 'each particle: back and forth', { c: 'c2' });
    s += ln(4, 92, 416, 92, 'grid', 1.2) + tx(8, 112, 'Transverse', { b: 1, c: 'c3' }) + tx(92, 112, 'light, and S waves');
    s += pa(wave(10, 410, 142, 17, 100), 'c3', 2.6) + many(17, function (j) { var X = 10 + j * 25; return ci(X, 142 - 17 * Math.sin(2 * Math.PI * (X - 10) / 100), 3.4, 'c3'); });
    s += ar(210, 122, 210, 162, 'c2', 2.6, { both: 1 }) + tx(222, 178, 'each particle: up and down', { c: 'c2' });
    s += ar(330, 12, 398, 12, 'ink', 2) + tx(322, 16, 'wave', { a: 'e' });
    return [420, 184, s];
  };

  function resist(x1, y1, x2, y2, c) {
    var L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, a = L / 2 - 17, p = [[x1, y1], [x1 + u * a, y1 + v * a]];
    for (var k = 0; k < 6; k++) { var d = a + 2.8 + k * 5.67, h = k % 2 ? -6 : 6; p.push([x1 + u * d - v * h, y1 + v * d + u * h]); }
    p.push([x2 - u * a, y2 - v * a], [x2, y2]);
    return pa(poly(p), c || 'ink', 2.2);
  }
  F.squarecircuit = function () {
    var s = '', A = [34, 24], B = [150, 24], C = [150, 140], E = [34, 140];
    s += resist(A[0], A[1], B[0], B[1], 'c1') + resist(B[0], B[1], C[0], C[1], 'c1') + resist(A[0], A[1], E[0], E[1], 'c3') + resist(E[0], E[1], C[0], C[1], 'c3') + resist(A[0], A[1], C[0], C[1], 'c2');
    [[A, 'A', -12, 0], [B, 'B', 12, 0], [C, 'C', 12, 12], [E, 'D', -12, 12]].forEach(function (q) { s += ci(q[0][0], q[0][1], q[1] === 'A' || q[1] === 'C' ? 5 : 3, 'ink') + tx(q[0][0] + q[2], q[0][1] + q[3], q[1], { a: 'm', b: 1, z: 15 }); });
    s += tx(92, 166, 'each resistor: 1 Ω', M) + ar(172, 82, 198, 82, S, 2.2);
    s += pa('M222 82V34H240M380 34H398V82', 'c1', 2.2) + resist(240, 34, 310, 34, 'c1') + resist(310, 34, 380, 34, 'c1') + resist(222, 82, 398, 82, 'c2') + pa('M222 82V130H240M380 130H398V82', 'c3', 2.2) + resist(240, 130, 310, 130, 'c3') + resist(310, 130, 380, 130, 'c3');
    s += ci(222, 82, 5, 'ink') + ci(398, 82, 5, 'ink') + tx(209, 87, 'A', { a: 'm', b: 1, z: 15 }) + tx(411, 87, 'C', { a: 'm', b: 1, z: 15 });
    s += tx(310, 20, 'through B: 2 Ω', { a: 'm', c: 'c1' }) + tx(310, 68, 'diagonal: 1 Ω', { a: 'm', c: 'c2' }) + tx(310, 116, 'through D: 2 Ω', { a: 'm', c: 'c3' }) + tx(310, 166, '½ + 1 + ½ = 2, so R = ½ Ω', { a: 'm', b: 1 });
    return [420, 174, s];
  };

  F.engine = function () {
    var s = bx(90, 6, 190, 30, 'l2', 'c2', 1.8, 6) + tx(185, 26, 'hot: 546 °C = 819 K', { a: 'm', b: 1 }) + bx(90, 144, 190, 30, 'l1', 'c1', 1.8, 6) + tx(185, 164, 'cold: 0 °C = 273 K', { a: 'm', b: 1 });
    /* the width of each flow is its share of the heat */
    s += pa('M155 38h60v26h-60z', 'none', 0, 'c2') + pa('M155 100h20v26h7l-17 15l-17 -15h7z', 'none', 0, 'c1') + pa('M210 62h72v-9l26 29l-26 29v-9h-72z', 'none', 0, 'c3');
    s += ci(185, 82, 32, 'paper', 'ink', 2) + tx(185, 86.5, 'engine', { a: 'm', b: 1 });
    s += tx(148, 56, 'heat in: 3 J', { a: 'e', c: 'c2', b: 1 }) + tx(140, 118, 'wasted: 1 J', { a: 'e', c: 'c1', b: 1 }) + tx(316, 80, 'work: 2 J', { c: 'c3', b: 1 }) + tx(316, 96, 'at the very best');
    return [420, 180, s];
  };

  F.heating = function () {
    var g = plot({ at: [54, 10, 350, 126], x: [0, 10], y: [0, 150], yt: [[0, '0 °C'], [100, '100 °C']], yw: 44 }), s = g.s;
    s += bx(g.X(2.4), g.Y(100) - 9, g.X(8) - g.X(2.4), 18, 'l2') + g.p([[0, 30], [2.4, 100]], 'c1', 3) + g.p([[2.4, 100], [8, 100]], 'c2', 4) + g.p([[8, 100], [9.6, 146]], 'c1', 3);
    s += tx(g.X(1.5), g.Y(38), 'only liquid') + tx(g.X(5.2), g.Y(100) - 16, 'liquid and steam: flat', { a: 'm', b: 1, c: 'c2' }) + tx(g.X(9.1), g.Y(74), 'only steam', { a: 'm' });
    s += tx(229, 152, 'heat added', M);
    return [420, 160, s];
  };

  F.kepler = function () {
    /* a real ellipse, e = 0.75; two slices of equal area, each grown to both sides from the end of the orbit */
    var a = 115, e = 0.75, b = a * Math.sqrt(1 - e * e), cx = 208, cy = 86, fx = cx - a * e, s = '', H = 1300;
    var P = function (th) { var r = a * (1 - e * e) / (1 - e * Math.cos(th)); return [fx + r * Math.cos(th), cy - r * Math.sin(th), r]; };
    var half = function (t0) { var t = 0, A = 0; while (A < H) { var q = P(t0 + t); A += q[2] * q[2] * 0.001 / 2; t += 0.001; } return t; };
    s += ov(cx, cy, a, b, 'none', S, 2);
    [Math.PI, 0].forEach(function (t0, k) {
      var w = half(t0), p = [];
      for (var t = -w; t <= w + 1e-6; t += w / 20) { var q = P(t0 + t); p.push(K.r(q[0]) + ' ' + K.r(q[1])); }
      s += pa('M' + K.r(fx) + ' ' + cy + 'L' + p.join('L') + 'Z', k ? 'c3' : 'c1', 1.6, k ? 'l3' : 'l1') + ci(P(t0)[0], cy, 5, 'ink');
    });
    s += ci(fx, cy, 10, 'l5', 'c5', 2) + tx(6, 20, 'near the star: fast', { b: 1, c: 'c1' }) + tx(6, 36, 'short and wide') + tx(414, 20, 'far away: slow', { a: 'e', b: 1, c: 'c3' }) + tx(414, 36, 'long and thin', { a: 'e' });
    s += tx(cx, 182, 'equal times, equal areas', { a: 'm', b: 1 });
    return [420, 188, s];
  };

  F.spectrum = function (arg) {
    var s = '', B = [['radio', 60, 'fill'], ['micro', 52, 'fill'], ['infrared', 74, 'l2'], ['', 22, ''], ['ultraviolet', 78, 'l4'], ['X-ray', 56, 'l1'], ['gamma', 62, 'l3']], x = 8, at = {}, y = 62, h = 34;
    B.forEach(function (q, k) {
      if (k === 3) { ['#d42a2a', '#ee7a1a', '#e0b400', '#2f9e44', '#2f6fe0', '#6a3fd0'].forEach(function (c, j) { s += bx(x + j * q[1] / 6, y, q[1] / 6 + 0.4, h, c); }); at.vis = x; } else s += bx(x, y, q[1], h, q[2], S, 1.2) + tx(x + q[1] / 2, y + 21.5, q[0] === 'micro' ? 'micro' : q[0], { a: 'm', z: 11.5 });
      at[q[0]] = x + q[1] / 2; x += q[1];
    });
    s += tx(at.vis + 11, y + h + 15, 'visible', { a: 'm', b: 1 }) + ar(8, 134, 412, 134, S, 1.8) + tx(8, 152, 'long waves, small photons') + tx(412, 152, 'short waves, large photons', { a: 'e' });
    var mark = { gamma: [at.gamma, 'the Fermi telescope looks here', 'e'], nir: [at.vis - 7, 'near-infrared: about 1 micrometer', 'm'] }[arg] || [at.vis + 5, '2 eV: 620 nm, orange-red', 'm'];
    s += ar(mark[0], 34, mark[0], 59, 'c2', 3) + tx(mark[2] === 'e' ? 412 : mark[0], 24, mark[1], { a: mark[2], b: 1, c: 'c2' });
    return [420, 158, s];
  };

  F.forces = function () {
    var s = '', X = [6, 118, 240];
    s += tx(X[0], 16, 'Force', { b: 1 }) + tx(X[1], 16, 'Carrier', { b: 1 }) + tx(X[2], 16, 'What it does', { b: 1 });
    [['Strong', 'gluon', 'holds nuclei together'], ['Electromagnetic', 'photon', 'holds atoms together'], ['Weak', 'W and Z bosons', 'lets a nucleus beta decay'], ['Gravity', 'graviton (not found)', 'holds planets in orbit']].forEach(function (q, k) {
      var y = 26 + k * 33, hot = !k; s += bx(2, y, 416, 29, hot ? 'l2' : 'fill', hot ? 'c2' : null, 2, 5) + q.map(function (t, j) { return tx(X[j] + (j ? 0 : 2), y + 19.5, t, { b: hot, z: j === 1 && k === 3 ? 11 : 12.5 }); }).join('');
    });
    return [420, 160, s];
  };

  /* squares of light or gravity spreading from a point: nx is the far distance */
  function spread(nx, labels) {
    var s = '', x0 = 30, y0 = 92, d = nx === 3 ? 100 : 62, k = nx === 3 ? 0.21 : 0.17, sq = function (n) {
      var x = x0 + d * n, h = d * n * k, out = '', w = h * 0.55, cells = n, i, j;
      out += pa('M' + (x - w) + ' ' + (y0 - h - w * 0.5) + 'L' + (x + w) + ' ' + (y0 - h + w * 0.5) + 'V' + (y0 + h + w * 0.5) + 'L' + (x - w) + ' ' + (y0 + h - w * 0.5) + 'Z', 'c1', 2, 'l1');
      for (i = 1; i < cells; i++) { var f = i / cells; out += ln(x - w, y0 - h - w * 0.5 + 2 * h * f, x + w, y0 - h + w * 0.5 + 2 * h * f, 'c1', 1.2) + ln(x - w + 2 * w * f, y0 - h - w * 0.5 + w * f, x - w + 2 * w * f, y0 + h - w * 0.5 + w * f, 'c1', 1.2); }
      return out;
    };
    var hN = d * nx * k, wN = hN * 0.55, xN = x0 + d * nx;
    s += [[-wN, -hN - wN * 0.5], [wN, -hN + wN * 0.5], [wN, hN + wN * 0.5], [-wN, hN - wN * 0.5]].map(function (p) { return ln(x0, y0, xN + p[0], y0 + p[1], 'c5', 1.4); }).join('');
    s += sq(1) + sq(nx) + ci(x0, y0, 10, 'l5', 'c5', 2);
    s += tx(x0 + d, y0 + d * k + 30, labels[0], { a: 'm', b: 1 }) + tx(x0 + d, y0 + d * k + 45, labels[1], M);
    return s;
  }
  F.invsq = function () { return [420, 184, spread(3, ['distance 1', '1 square']) + tx(396, 20, 'distance 3', { a: 'e', b: 1 }) + tx(8, 20, 'Spread over 9 squares,') + tx(8, 36, 'each gets one ninth.', { b: 1, c: 'c2' })]; };

  F.lens = function () {
    var k = 5.6, X0 = 168, y0 = 74, s = '', u = 15, f = 9, v = u * f / (u - f), h = 6, hi = h * v / u;
    s += ln(6, y0, 414, y0, S, 1.3) + pa('M' + X0 + ' 8Q' + (X0 + 13) + ' ' + y0 + ' ' + X0 + ' 140Q' + (X0 - 13) + ' ' + y0 + ' ' + X0 + ' 8Z', 'c1', 1.8, 'l1');
    [-f, f].forEach(function (q) { s += ci(X0 + q * k, y0, 3, 'ink'); }); s += tx(X0 - f * k, y0 + 15, 'F', M) + tx(X0 + f * k, y0 - 7, 'F', M);
    var ox = X0 - u * k, oy = y0 - h * k, ix = X0 + v * k, iy = y0 + hi * k;
    s += pa(poly([[ox, oy], [X0, oy], [ix, iy]]), 'c5', 1.8) + ln(ox, oy, ix, iy, 'c5', 1.8) + ar(ox, y0, ox, oy, 'c3', 3.6) + ar(ix, y0, ix, iy, 'c2', 3.6);
    s += tx(ox - 6, oy + 14, 'object', { a: 'e', c: 'c3', b: 1 }) + tx(ox - 6, oy + 29, '6 cm', { a: 'e', c: 'c3' }) + tx(ix + 8, y0 + 26, 'image', { c: 'c2', b: 1 }) + tx(ix + 8, y0 + 41, '9 cm,', { c: 'c2' }) + tx(ix + 8, y0 + 56, 'inverted', { c: 'c2' });
    s += ar(ox, 158, X0, 158, S, 1.6, { both: 1 }) + tx((ox + X0) / 2, 172, '15 cm', M) + ar(X0, 158, ix, 158, S, 1.6, { both: 1 }) + tx((ix + X0) / 2, 172, '22.5 cm', M);
    return [420, 178, s];
  };

  F.lorentz = function () {
    var s = '', X = 128, Y = 100;
    s += many(15, function (k) { var x = 40 + (k % 5) * 44, y = 32 + Math.floor(k / 5) * 52; return ci(x, y, 6.5, 'none', 'c1', 1.4) + ci(x, y, 1.8, 'c1'); });
    s += pa('M' + (X - 100) + ' ' + Y + 'H' + X, S, 1.6, 'none', '4 4') + ar(X, Y, X + 74, Y, 'ink', 3.4) + ar(X, Y, X, Y - 74, 'c2', 4.4) + pa('M' + X + ' ' + Y + 'Q' + (X + 60) + ' ' + Y + ' ' + (X + 92) + ' ' + (Y - 48), 'c2', 1.8, 'none', '5 4') + ci(X, Y, 11, 'l1', 'c1', 2) + tx(X, Y + 5, 'e^−', { a: 'm', b: 1 });
    s += tx(X + 44, Y + 20, 'velocity: +x') + tx(X - 10, Y - 38, 'force: +y', { a: 'e', b: 1, c: 'c2' });
    s += tx(262, 32, 'Field: out of the page, +z', { c: 'c1' }) + tx(262, 62, 'positive charge:') + tx(262, 78, 'force toward −y') + tx(262, 106, 'electron:', { b: 1, c: 'c2' }) + tx(262, 122, 'the other way, +y', { b: 1, c: 'c2' });
    return [420, 160, s];
  };

  F.pipe = function () {
    var s = '', x1 = 40, x2 = 380, y = 70, A = 30;
    s += bx(x1, y - 40, x2 - x1, 80, 'l1') + ln(x1, y - 40, x2, y - 40, S, 4) + ln(x1, y + 40, x2, y + 40, S, 4) + ln(x1, y - 42, x1, y + 42, 'ink', 7) + ln(x2, y - 42, x2, y + 42, 'ink', 7);
    var p = [], q = []; for (var x = x1; x <= x2; x += 5) { var v = A * Math.sin(Math.PI * (x - x1) / (x2 - x1)); p.push([x, y - v]); q.push([x, y + v]); }
    s += pa(poly(p), 'c2', 2.6) + pa(poly(q), 'c2', 1.6, 'none', '5 4') + ci(x1, y, 5, 'c2') + ci(x2, y, 5, 'c2');
    s += tx(x1 + 9, y + 32, 'node', { c: 'c2' }) + tx(x2 - 9, y + 32, 'node', { a: 'e', c: 'c2' }) + tx(210, y + 4, 'the air moves most here', M);
    s += ar(x1, 132, x2, 132, S, 1.8, { both: 1 }) + tx(210, 150, 'length = half a wavelength = 1.7 m', { a: 'm', b: 1 });
    return [420, 158, s];
  };

  F.r1s = function () {
    var f = function (r) { var a = 0.529; return 4 * r * r / (a * a * a) * Math.exp(-2 * r / a); };
    var g = plot({ at: [40, 10, 350, 116], x: [0, 3], y: [0, 1.15], xt: [0, 0.5, 1, 1.5, 2, 2.5, 3], xl: 'distance from the nucleus (angstroms)' }), s = g.s;
    s += g.f(f, 0, 3, 'c1', 3) + ln(g.X(0.529), g.Y(f(0.529)), g.X(0.529), g.Y(0), 'c2', 1.8, '4 3') + g.dot(0.529, f(0.529), 'c2', 5.5) + tx(g.X(0.529) + 12, g.Y(1.05), 'most likely: 0.53 angstrom', { b: 1, c: 'c2' }) + tx(24, 68, 'chance', { a: 'm', r: -90 });
    return [420, 162, s];
  };

  F.battery = function () {
    var s = '';
    s += bx(24, 48, 150, 96, 'fill', S, 1.6, 10, '6 5') + tx(99, 40, 'the battery', { a: 'm', b: 1 });
    s += pa('M60 118V20H330V62M330 122V158H60V128', 'ink', 2.2) + pa('M44 118h32', 'ink', 2.4) + pa('M51 128h18', 'ink', 5) + tx(84, 128, '12 V', { b: 1 });
    s += bx(52, 56, 16, 44, 'fill') + resist(60, 48, 60, 112, 'c2') + tx(78, 74, '1 Ω inside', { c: 'c2', b: 1 }) + tx(78, 90, '4 W: warms it', { c: 'c2' });
    s += resist(330, 58, 330, 126, 'c1') + tx(344, 88, '5 Ω', { c: 'c1', b: 1 }) + tx(344, 104, '20 W', { c: 'c1' });
    s += ar(170, 20, 226, 20, 'c3', 3) + tx(198, 40, '2 A all the way', { a: 'm', c: 'c3', b: 1 }) + tx(232, 100, '12 V ÷ 6 Ω = 2 A', M);
    return [420, 168, s];
  };

  F.ramp = function () {
    var s = '', th = 28 * D, x0 = 40, y0 = 160, L = 310, U = [Math.cos(th), -Math.sin(th)], N = [-Math.sin(th), -Math.cos(th)];
    s += pa('M' + x0 + ' ' + y0 + 'H' + (x0 + L * Math.cos(th)) + 'V' + (y0 - L * Math.sin(th)) + 'Z', S, 2, 'fill');
    var d = 168, bxs = [[d - 26, 0], [d + 26, 0], [d + 26, 34], [d - 26, 34]].map(function (q) { return [x0 + U[0] * q[0] + N[0] * q[1], y0 + U[1] * q[0] + N[1] * q[1]]; }), c = [x0 + U[0] * d + N[0] * 17, y0 + U[1] * d + N[1] * 17];
    s += pa(poly(bxs) + 'Z', 'ink', 1.8, 'l5');
    s += ar(c[0], c[1], c[0], c[1] + 74, 'c1', 3.6) + ar(c[0], c[1], c[0] + N[0] * 66, c[1] + N[1] * 66, 'c3', 3.6) + ar(c[0], c[1], c[0] + U[0] * 66, c[1] + U[1] * 66, 'c2', 3.6) + ci(c[0], c[1], 3.5, 'ink');
    s += tx(c[0] + 8, c[1] + 58, 'gravity:', { c: 'c1', b: 1 }) + tx(c[0] + 8, c[1] + 73, 'straight down') + tx(136, 18, 'normal force:', { a: 'e', c: 'c3', b: 1 }) + tx(136, 33, 'at right angles', { a: 'e' }) + tx(136, 48, 'to the ramp', { a: 'e' }) + tx(188, 18, 'friction:', { c: 'c2', b: 1 }) + tx(188, 33, 'up the ramp');
    s += ar(118, 108, 74, 131, S, 2.4) + tx(66, 112, 'sliding', { a: 'm', c: S });
    return [420, 170, s];
  };

  F.impulse = function () {
    var g = plot({ at: [54, 10, 210, 130], x: [0, 2.4], y: [0, 15], xt: [0, 1, 2], yt: [0, 6, 12], xl: 'time (s)', yl: 'force (N)', yw: 30 }), f = function (t) { return 3 * t * t; }, s = g.s, p = [[g.X(0), g.Y(0)]];
    for (var t = 0; t <= 2.001; t += 0.05) p.push([g.X(t), g.Y(f(t))]); p.push([g.X(2), g.Y(0)]);
    s += pa(poly(p) + 'Z', 'none', 0, 'l2') + g.f(f, 0, 2.2, 'c1', 3) + ln(g.X(2), g.Y(12), g.X(2), g.Y(0), 'c2', 2) + tx(g.X(1.52), g.Y(1.6), 'area = 8', { a: 'm', b: 1, c: 'c2' });
    s += tx(284, 44, 'F = 3t^2', { b: 1, c: 'c1' }) + tx(284, 74, 'area from 0 to 2:') + tx(284, 92, 't^3 = 2^3 = 8', { b: 1, c: 'c2' }) + tx(284, 122, 'force × time') + tx(284, 138, '= momentum gained');
    return [420, 174, s];
  };

  F.rotor = function () {
    var s = '';
    s += bx(150, 14, 12, 158, 'fill', S, 1.8) + ln(150, 172, 60, 172, S, 1.6) + tx(168, 30, 'wall') + ln(20, 14, 20, 172, S, 1.4, '6 5') + pa('M34 162a22 8 0 1 0 0 -14', 'ink', 0.01);
    /* a rider, back to the wall */
    s += ci(132, 56, 10, 'l5', 'c5', 1.8) + bx(124, 67, 22, 40, 'l1', 'c1', 1.8, 5) + bx(126, 107, 8, 32, 'l1', 'c1', 1.6, 3) + bx(137, 107, 8, 32, 'l1', 'c1', 1.6, 3) + pa('M120 146h28', S, 1.4, 'none', '3 3') + tx(146, 165, 'no floor needed', { a: 'e', z: 11 });
    s += ar(135, 84, 135, 24, 'c2', 4.4) + ar(135, 90, 135, 150, 'c1', 4.4) + ar(134, 87, 66, 87, 'c3', 4.4);
    s += tx(180, 52, 'friction: up', { b: 1, c: 'c2' }) + tx(180, 68, 'holds the rider against gravity') + tx(180, 96, 'gravity: down', { b: 1, c: 'c1' }) + tx(180, 124, 'normal force: toward the centre', { b: 1, c: 'c3' }) + tx(180, 140, 'turns the rider in a circle');
    s += pa('M12 32a16 6 0 1 1 6 6', S, 1.8) + K.head(16, 38.4, 3.4, S, 7);
    return [420, 178, s];
  };

  F.mirror = function () {
    var s = '', X = 210, Y = 140, L = 168, t = 25 * D;
    s += bx(20, Y, 380, 10, 'l1', 'c1', 1.6) + tx(394, Y + 26, 'mirror', { a: 'e', c: 'c1' });
    s += ln(X, Y - 68, X, 14, S, 1.4, '5 5') + ln(X, Y, X, Y - 34, S, 1.4, '5 5') + ar(X - L * Math.cos(t), Y - L * Math.sin(t), X, Y, 'c2', 3) + ar(X, Y, X + L * Math.cos(t), Y - L * Math.sin(t), 'c2', 3);
    s += arc(X, Y, 54, 180, 155, 'c1', 2.2) + arc(X, Y, 54, 0, 25, 'c1', 2.2) + arc(X, Y, 36, 25, 155, 'c3', 3) + tx(X - 78, Y - 11, '25°', { a: 'm', b: 1, c: 'c1' }) + tx(X + 78, Y - 11, '25°', { a: 'm', b: 1, c: 'c1' }) + tx(X, Y - 50, '130°', { a: 'm', b: 1, z: 17, c: 'c3', h: 1 });
    s += tx(X, 178, '180 − 25 − 25 = 130', M);
    return [420, 184, s];
  };

  F.flux = function () {
    var s = '', X = 132, Y = 94;
    s += ci(X, Y, 84, 'l1', 'c1', 2) + ci(X, Y, 28, 'l3', 'c3', 2);
    s += many(16, function (k) { var a = (k * 22.5 + 11.25) * D, sx = Math.cos(a) > 0 ? 9 : -9, x1 = X + sx, r2 = 92; return ar(x1 + 7 * Math.cos(a), Y + 7 * Math.sin(a), X + r2 * Math.cos(a), Y + r2 * Math.sin(a), 'c2', 1.5, { z: 7 }); });
    s += ci(X - 9, Y, 7, 'c2') + ci(X + 9, Y, 7, 'c2') + tx(X - 9, Y + 4.5, '+', { a: 'm', b: 1, c: 'paper' }) + tx(X + 9, Y + 4.5, '+', { a: 'm', b: 1, c: 'paper' });
    s += tx(250, 44, '16 lines cross', { b: 1 }) + tx(250, 60, 'the small sphere', { c: 'c3' }) + tx(250, 92, 'the same 16 cross', { b: 1 }) + tx(250, 108, 'the large sphere', { c: 'c1' }) + tx(250, 140, 'same charge inside,') + tx(250, 156, 'same flux');
    return [420, 190, s];
  };

  F.string = function () {
    var s = '', x1 = 30, x2 = 390, y = 62, L = (x2 - x1) / 2.5;
    s += pa(wave(x1, x2, y, 30, L), 'c1', 2.8) + pa(wave(x1, x2, y, -30, L), 'c1', 1.6, 'none', '5 4') + ln(x1, 24, x1, 100, 'ink', 6) + ln(x2, 24, x2, 100, 'ink', 6);
    s += many(6, function (k) { var x = x1 + k * L / 2; return ci(x, y, 10, 'c2', 'paper', 1.5) + tx(x, y + 4.6, String(k + 1), { a: 'm', b: 1, c: 'paper' }) + tx(x, 122, String(k * 20), { a: 'm', z: 12 }); });
    s += tx(210, 140, 'centimeters from one end', M) + ar(x1 + L, 18, x1 + 2 * L, 18, S, 1.6, { both: 1 }) + tx(x1 + 1.5 * L, 12, 'one wavelength, 40 cm', { a: 'm' });
    return [420, 146, s];
  };

  F.pv = function () {
    var g = plot({ at: [36, 8, 196, 138], x: [0, 6.4], y: [0, 5.6], grid: false }), s = g.s, v0 = 2.9, iso = function (v) { return 4 * v0 / v; }, adi = function (v) { return 4 * Math.pow(v0 / v, 1.667); };
    s += g.f(iso, v0, 6, 'c1', 2.6) + g.f(adi, v0, 6, 'c4', 2.6) + g.p([[v0, 4], [6, 4]], 'c3', 2.6) + ar(g.X(v0), g.Y(4), g.X(v0), g.Y(0.5), 'c2', 4.4) + g.dot(v0, 4, 'ink', 5);
    s += tx(134, 164, 'volume', M) + tx(24, 78, 'pressure', { a: 'm', r: -90 });
    s += tx(236, g.Y(4) + 4, 'isobaric: same pressure', { c: 'c3' }) + tx(236, g.Y(iso(6)), 'isothermal: same temperature', { c: 'c1' }) + tx(236, g.Y(adi(6)) + 8, 'adiabatic: no heat in or out', { c: 'c4' });
    s += tx(118, g.Y(1.5), 'isochoric:', { a: 'e', b: 1, c: 'c2' }) + tx(118, g.Y(1.5) + 15, 'same volume', { a: 'e', b: 1, c: 'c2', z: 12 });
    return [420, 170, s];
  };

  F.superpose = function () {
    var s = '', G = function (c, h, w) { return function (x) { return h * Math.exp(-Math.pow((x - c) / w, 2)); }; }, draw = function (f, y, c, w, dash) { var p = []; for (var x = 10; x <= 410; x += 4) p.push([x, y - f(x)]); return pa(poly(p), c, w, 'none', dash); };
    s += draw(G(110, 22, 24), 46, 'c1', 2.6) + draw(G(310, 14, 24), 46, 'c3', 2.6) + ar(140, 30, 176, 30, 'c1', 2) + ar(280, 36, 244, 36, 'c3', 2) + tx(8, 20, 'before', { c: S });
    s += draw(G(210, 22, 24), 112, 'c1', 1.6, '5 4') + draw(G(210, 14, 24), 112, 'c3', 1.6, '5 4') + draw(function (x) { return G(210, 22, 24)(x) + G(210, 14, 24)(x); }, 112, 'c2', 3.4) + tx(8, 90, 'on top of each other', { c: S }) + tx(252, 84, 'the heights add', { b: 1, c: 'c2' });
    s += draw(G(110, 14, 24), 170, 'c3', 2.6) + draw(G(310, 22, 24), 170, 'c1', 2.6) + ar(80, 158, 44, 158, 'c3', 2) + ar(340, 154, 376, 154, 'c1', 2) + tx(210, 156, 'after: each goes on', { a: 'm', c: S });
    return [420, 176, s];
  };

  F.vt = function () {
    var g = plot({ at: [48, 8, 220, 130], x: [0, 6], y: [0, 14], xt: [0, 2, 4, 6], yt: [0, 4, 8, 12], xl: 'time (s)', yl: 'velocity (m/s)', yw: 28 }), s = '';
    s += g.s + g.p([[0, 2], [6, 11]], 'c1', 3) + g.p([[2, 5], [4, 5], [4, 8]], 'c2', 2.4) + tx(g.X(3), g.Y(5) + 15, '2 s', { a: 'm', c: 'c2', b: 1 }) + tx(g.X(4) + 6, g.Y(6.2), '3 m/s', { c: 'c2', b: 1 }) + g.dot(2, 5, 'c1') + g.dot(4, 8, 'c1');
    s += tx(288, 50, 'slope', { b: 1, c: 'c2' }) + tx(288, 68, '= 3 m/s ÷ 2 s') + tx(288, 86, '= 1.5 m/s^2') + tx(288, 112, 'acceleration', { b: 1, c: 'c2' });
    return [420, 172, s];
  };

  F.beats = function () {
    /* 20 and 18 waves across the picture: two beats */
    var s = '', x1 = 74, x2 = 412, W = x2 - x1, w = function (n, y, A, c, k) { return pa(wave(x1, x2, y, A, W / n), c, k); };
    s += w(20, 20, 11, 'c1', 1.5) + w(18, 52, 11, 'c3', 1.5) + tx(64, 24, 'note 1', { a: 'e', c: 'c1' }) + tx(64, 56, 'note 2', { a: 'e', c: 'c3' });
    var p = [], up = [], dn = []; for (var x = x1; x <= x2; x += 0.8) { var t = (x - x1) / W, v = Math.sin(2 * Math.PI * 20 * t) + Math.sin(2 * Math.PI * 18 * t), e = 2 * Math.abs(Math.cos(2 * Math.PI * t)); p.push([x, 112 - 17 * v]); up.push([x, 112 - 17 * e]); dn.push([x, 112 + 17 * e]); }
    s += pa(poly(p), 'ink', 1.4) + pa(poly(up), 'c2', 2) + pa(poly(dn), 'c2', 2) + tx(64, 116, 'both', { a: 'e', b: 1 });
    s += tx(x1 + W * 0.25, 166, 'soft', { a: 'm', c: 'c2' }) + tx(x1 + W * 0.5, 166, 'loud', { a: 'm', b: 1, c: 'c2' }) + tx(x1 + W * 0.75, 166, 'soft', { a: 'm', c: 'c2' }) + tx(x1 + 8, 166, 'loud', { a: 'm', b: 1, c: 'c2' }) + tx(x2 - 12, 166, 'loud', { a: 'm', b: 1, c: 'c2' });
    return [420, 172, s];
  };
  K.spread = spread;
})(Figs.F, Figs.k);
