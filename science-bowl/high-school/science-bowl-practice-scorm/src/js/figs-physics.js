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

  /* ---------------------------------------------------------------- the second 50 questions */

  F.diode = function () {
    var s = '', one = function (y, on) {
      var x = 100, o = bx(x, y, 100, 46, 'l2', 'c2', 1.8) + bx(x + 100, y, 100, 46, 'l1', 'c1', 1.8) + (on ? '' : bx(x + 62, y + 1, 76, 44, 'paper', null)), k;
      for (k = 0; k < 6; k++) { var a = on ? 22 + (k % 3) * 32 : 14 + (k % 3) * 20, b = y + 14 + (k > 2) * 19; o += ci(x + a, b, 5.5, 'paper', 'c2', 1.8) + tx(x + a, b + 3.8, '+', { a: 'm', b: 1, z: 11, c: 'c2' }) + ci(x + 200 - a, b, 5.5, 'c1') + tx(x + 200 - a, b + 3.4, '−', { a: 'm', b: 1, z: 11, c: 'paper' }); }
      return o + ln(66, y + 23, x, y + 23, 'ink', 2) + ln(x + 200, y + 23, 334, y + 23, 'ink', 2) + tx(56, y + 28, on ? '+' : '−', { a: 'm', b: 1, z: 18, c: on ? 'c2' : 'c1' }) + tx(344, y + 28, on ? '−' : '+', { a: 'm', b: 1, z: 18, c: on ? 'c1' : 'c2' });
    };
    s += tx(150, 14, 'p side: holes', { a: 'm', b: 1, c: 'c2' }) + tx(250, 14, 'n side: electrons', { a: 'm', b: 1, c: 'c1' });
    s += one(22, 1) + ar(178, 78, 196, 78, 'c2', 2) + ar(222, 78, 204, 78, 'c1', 2) + tx(364, 40, 'current', { b: 1 }) + tx(364, 55, 'flows', { b: 1 });
    s += one(104, 0) + ar(180, 160, 150, 160, 'c2', 2) + ar(220, 160, 250, 160, 'c1', 2) + tx(200, 131, 'empty', { a: 'm', c: S }) + tx(364, 122, 'no', { b: 1 }) + tx(364, 137, 'current', { b: 1 });
    return [420, 170, s];
  };

  F.birefringence = function () {
    var s = pa('M130 24H290L310 150H150Z', 'c1', 2, 'l1') + tx(276, 142, 'calcite', { a: 'e', c: 'c1', b: 1 });
    s += ar(16, 86, 100, 86, 'ink', 2.4) + ln(100, 86, 140, 86, 'ink', 2.4) + tx(58, 72, 'one ray in', { a: 'm', b: 1 });
    s += ln(140, 86, 300, 86, 'c2', 2.4) + ar(300, 86, 350, 86, 'c2', 2.4) + ln(140, 86, 294.6, 53, 'c3', 2.4) + ar(294.6, 53, 350, 53, 'c3', 2.4);
    [176, 208, 240, 272].forEach(function (x) { s += ci(x, 86, 3, 'c2'); var y = 86 - (x - 140) * 33 / 154.6; s += ln(x - 1.6, y - 8, x + 1.6, y + 8, 'c3', 2); });
    s += tx(356, 57, 'two out', { b: 1 }) + tx(356, 90, 'of it', { b: 1 }) + ci(24, 118, 3, 'c2') + tx(34, 122, 'field in and out') + tx(34, 137, 'of the page') + ln(22, 154, 26, 168, 'c3', 2) + tx(34, 166, 'field up and down');
    return [420, 174, s];
  };

  F.modes2 = function () {
    var s = '', w = function (y, n) { var p = [], q = [], x; for (x = 0; x <= 260; x += 4) { var h = 24 * Math.sin(n * Math.PI * x / 260); p.push([30 + x, y - h]); q.push([30 + x, y + h]); } return pa(poly(p), 'c1', 2.6) + pa(poly(q), 'c1', 1.4, 'none', '4 4') + ln(30, y - 26, 30, y + 26, 'ink', 3) + ln(290, y - 26, 290, y + 26, 'ink', 3); };
    s += w(40, 1) + w(112, 2) + ci(160, 112, 4, 'c2') + tx(306, 38, 'first mode', {}) + tx(306, 54, 'half a wave', { c: S }) + tx(306, 108, 'second mode', { b: 1 }) + tx(306, 124, 'one whole wave', { c: S });
    s += ar(30, 154, 290, 154, 'ink', 1.6, { both: 1 }) + tx(160, 170, 'L = λ, so f = v ÷ L = 11.3 ÷ 0.08 = 141 Hz', { a: 'm', b: 1 });
    return [420, 178, s];
  };

  F.faraday = function () {
    var s = '', k, lp = function (x, n, on) { var o = ov(x, 84, 58, 42, 'none', 'c1', 4), p = [[0, 0], [-28, -14], [28, -14], [-28, 16], [28, 16], [0, -28], [0, 28]]; for (k = 0; k < n; k++) o += ci(x + p[k][0], 84 + p[k][1], 6, 'paper', 'c4', 1.6) + ci(x + p[k][0], 84 + p[k][1], 1.8, 'c4'); return o; };
    s += lp(86, 2) + lp(286, 7) + ar(156, 84, 214, 84, 'ink', 2.4) + tx(185, 72, 'more field', { a: 'm', b: 1, c: 'c4' });
    s += K.arc(286, 84, 72, 60, 8, 'c2', 3, { head: 1 }) + K.arc(286, 84, 72, 240, 188, 'c2', 3, { head: 1 }) + tx(366, 74, 'voltage', { b: 1, c: 'c2' }) + tx(366, 90, 'and', { c: 'c2' }) + tx(366, 106, 'current', { b: 1, c: 'c2' });
    s += tx(86, 148, 'little field through it', M) + tx(286, 166, 'field coming out of the page', { a: 'm', c: 'c4' });
    return [420, 174, s];
  };

  F.rayleigh = function () {
    var g = plot({ at: [52, 12, 236, 122], x: [380, 720], y: [0, 9.5], xt: [400, 500, 600, 700], yt: [0, 2, 4, 6, 8], xl: 'wavelength (nm)', yl: 'light scattered', yw: 26 }), s = '', C = [[380, 430, '#6a3fd0'], [430, 490, '#2f6fe0'], [490, 565, '#2f9e44'], [565, 590, '#e0b400'], [590, 625, '#ee7a1a'], [625, 720, '#d42a2a']];
    var f = function (x) { return Math.pow(650 / x, 4); };
    C.forEach(function (q) { var p = [[g.X(q[0]), g.Y(0)]], x; for (x = q[0]; x <= q[1]; x += 5) p.push([g.X(x), g.Y(f(x))]); p.push([g.X(q[1]), g.Y(0)]); s += pa(poly(p) + 'Z', 'none', 0, q[2]); });
    s = g.s + '<g opacity="0.75">' + s + '</g>' + g.f(f, 380, 720, 'ink', 2.4) + g.dot(450, f(450), 'ink', 4.5) + g.dot(650, 1, 'ink', 4.5);
    s += tx(304, 40, 'blue, 450 nm: ' + f(450).toFixed(1), { b: 1, c: 'c1' }) + tx(304, 60, 'red, 650 nm: 1', { b: 1, c: 'c2' }) + tx(304, 96, 'half as long:') + tx(304, 112, 'scattered 16') + tx(304, 128, 'times as much');
    return [420, 170, s];
  };

  F.bindcurve = function () {
    var P = [[1, 0], [2, 1.11], [3, 2.83], [4, 7.07], [6, 5.33], [7, 5.61], [9, 6.46], [12, 7.68], [16, 7.98], [20, 8.03], [28, 8.45], [40, 8.55], [56, 8.79], [62, 8.79], [84, 8.72], [107, 8.55], [138, 8.39], [165, 8.15], [197, 7.92], [208, 7.87], [235, 7.59], [238, 7.57]];
    var g = plot({ at: [46, 10, 350, 128], x: [0, 240], y: [0, 10], xt: [0, 50, 100, 150, 200], yt: [0, 2, 4, 6, 8], xl: 'mass number', yl: 'MeV per nucleon', yw: 26 });
    var s = g.s + g.p(P, 'c1', 2.6) + g.dot(1, 0, 'c2', 6) + g.dot(4, 7.07, 'c1', 4) + g.dot(56, 8.79, 'c3', 5) + g.dot(235, 7.59, 'c1', 4);
    s += tx(g.X(1) + 12, g.Y(0) - 8, 'hydrogen-1: zero, one proton alone', { b: 1, c: 'c2', h: 1 }) + tx(g.X(4) + 12, g.Y(5.4), 'helium-4', { h: 1 }) + tx(g.X(56), g.Y(8.79) + 20, 'iron: the most', { a: 'm', b: 1, c: 'c3', h: 1 }) + tx(g.X(236), g.Y(7.59) + 20, 'uranium-235', { a: 'e', h: 1 });
    return [420, 170, s];
  };

  F.workangle = function () {
    var s = ln(10, 140, 410, 140, 'ink', 2) + bx(70, 84, 90, 56, 'l1', 'c1', 2, 4), x = 160, y = 104, F0 = 116, a = 60 * D;
    s += ar(x, y, x + F0 * Math.cos(a), y - F0 * Math.sin(a) + 8, 'c2', 3) + ar(x, y, x + F0 * Math.cos(a), y, 'c3', 3) + ln(x + F0 * Math.cos(a), y - 4, x + F0 * Math.cos(a), y - F0 * Math.sin(a) + 14, S, 1.4, '4 4') + K.arc(x, y, 26, 0, 60, 'ink', 1.6);
    s += tx(x + 30, y - 14, '60°', { b: 1 }) + tx(x + 40, 26, '200 N', { b: 1, c: 'c2', a: 'e' }) + tx(x + 66, y - 3, 'along the floor:', { b: 1, c: 'c3' }) + tx(x + 66, y + 13, '200 × cos 60° = 100 N', { b: 1, c: 'c3' });
    s += ar(70, 160, 230, 160, 'ink', 1.6, { both: 1 }) + tx(150, 176, '3 m', { a: 'm', b: 1 }) + tx(250, 165, 'work = 100 N × 3 m = 300 J', { b: 1 });
    return [430, 182, s];
  };

  F.hsteps = function () {
    var s = ar(20, 164, 20, 8, S, 1.8) + tx(28, 16, 'energy', { c: S }), y = function (n) { return 26 + 128 / (n * n); };
    s += ln(70, 26, 230, 26, S, 1.6, '5 4') + tx(238, 30, 'free: energy 0', { c: S });
    [1, 2, 3, 4].forEach(function (n) { s += K.level(70, 230, y(n), n === 3 ? 'c2' : 'ink', 2.6) + (n < 4 ? tx(62, y(n) + (n === 3 ? 7 : 4), 'n = ' + n, { a: 'e', z: 12 }) : ''); });
    s += ar(120, y(1), 120, y(3) + 2, 'c1', 2.8) + tx(128, 104, 'first step: 8/9', { b: 1, c: 'c1' }) + ar(196, y(3), 196, 27, 'c2', 2);
    s += tx(238, 48, 'last step: 1/9', { b: 1, c: 'c2' }) + tx(238, 100, '(1/9) ÷ (8/9) = 1/8', { b: 1, z: 14 }) + tx(238, 158, '13.6 eV below free', { c: S });
    return [420, 172, s];
  };

  F.pipes2 = function () {
    var s = '', x = function (f) { return 96 + f * 0.72; };
    s += tx(210 + 40, 14, 'the notes of one pipe (hertz)', { a: 'm', c: S });
    [['closed', 'c2', [50, 150, 250, 350], 'one end'], ['open', 'c1', [100, 200, 300, 400], 'both ends']].forEach(function (q, k) { var y = 58 + k * 66; s += tx(84, y - 2, q[0], { a: 'e', b: 1, c: q[1] }) + tx(84, y + 13, q[3], { a: 'e', z: 11.5, c: S }) + ln(96, y, 400, y, 'soft', 1.6); q[2].forEach(function (f) { s += ln(x(f), y - 16, x(f), y + 16, q[1], 4) + tx(x(f), y + 31, f, { a: 'm', b: 1 }) + ln(x(f), 26, x(f), 128, 'grid', 1); }); });
    s += tx(210, 172, 'odd multiples of 50 against all multiples of 100: none is the same', { a: 'm', z: 12 });
    return [420, 180, s];
  };

  F.suction = function () {
    var s = bx(20, 130, 150, 40, 'l1', 'c1', 1.6) + pa('M88 20V160M108 20V160', S, 2.2) + bx(89, 60, 18, 100, 'l1') + ln(89, 60, 107, 60, 'c1', 2) + bx(80, 6, 36, 16, 'fill', S, 1.8, 3) + tx(124, 18, 'pump', { b: 1 }) + tx(116, 46, 'nothing left: vacuum', { c: S });
    s += [40, 62, 130, 152].map(function (x) { return ar(x, 96, x, 126, 'c2', 2.4); }).join('') + tx(30, 86, 'air', { b: 1, c: 'c2' }) + tx(146, 86, 'air', { b: 1, c: 'c2' });
    s += ar(192, 60, 192, 130, 'ink', 1.6, { both: 1 }) + tx(200, 100, 'about 10 m', { b: 1 });
    s += tx(290, 66, '1 atmosphere of air') + tx(290, 82, 'pushes as hard as') + tx(290, 98, '10 m of water weigh', { b: 1 }) + tx(290, 136, 'A pump at the bottom', { c: S }) + tx(290, 152, 'can push higher.', { c: S });
    return [430, 176, s];
  };

  F.parallel2 = function () {
    var s = '', bulb = function (x, y, on) { return (on ? many(8, function (k) { var a = k * Math.PI / 4; return ln(x + 19 * Math.cos(a), y + 19 * Math.sin(a), x + 25 * Math.cos(a), y + 25 * Math.sin(a), '#e0a800', 2.4); }) : '') + ci(x, y, 14, on ? '#ffe27a' : 'fill', on ? 'c5' : 'soft', 2) + pa('M' + (x - 9) + ' ' + (y - 9) + 'l18 18m0 -18l-18 18', on ? 'c5' : 'soft', 1.6); };
    var cir = function (x, on) { return pa('M' + x + ' 82V28H' + (x + 150) + 'V68M' + (x + 150) + ' 96V140H' + x + 'V94M' + (x + 76) + ' 28V' + (on ? 68 : 50) + 'M' + (x + 76) + ' ' + (on ? 96 : 114) + 'V140', 'ink', 2) + ln(x - 14, 82, x + 14, 82, 'ink', 3) + ln(x - 7, 93, x + 7, 93, 'ink', 3) + (on ? bulb(x + 76, 82, 1) : tx(x + 76, 86, 'out', { a: 'm', c: S })) + bulb(x + 150, 82, 1); };
    s += cir(28, 1) + cir(238, 0) + tx(102, 164, 'both the same', M) + tx(312, 164, 'the other is just as bright', { a: 'm', b: 1 }) + tx(312, 16, 'one bulb taken out', { a: 'm', c: S }) + tx(102, 16, 'before', { a: 'm', c: S });
    return [420, 172, s];
  };

  F.gravpot = function () {
    var g = plot({ at: [44, 14, 240, 128], x: [0, 4], y: [-1.6, 0.1], xt: [[1, 'R'], [2, '2R'], [3, '3R']], xl: 'distance from the centre', yl: 'potential' });
    var s = bx(g.X(0), 14, g.X(1) - g.X(0), 128, 'l5') + g.s + ln(g.X(0), g.Y(0), g.X(4), g.Y(0), S, 1, '4 4') + tx(g.X(4) + 5, g.Y(0) + 4, '0', { c: S });
    s += g.f(function (x) { return -(3 - x * x) / 2; }, 0, 1, 'c2', 3.4) + g.f(function (x) { return -1 / x; }, 1, 4, 'c1', 3.4);
    s += tx(g.X(0.5), 32, 'inside', { a: 'm', b: 1, c: 'c2' }) + tx(300, 50, 'outside: −1/r', { b: 1, c: 'c1' }) + tx(300, 66, 'flattens out slowly', { c: S }) + tx(300, 104, 'inside: grows with r^2', { b: 1, c: 'c2' }) + tx(300, 120, 'the shape of a bowl', { c: S });
    return [430, 176, s];
  };

  F.hadrons = function () {
    var q = function (x, y, t, l, c, bar) { return ci(x, y, 17, l, c, 2) + tx(x, y + 5, t, { a: 'm', b: 1, z: 15 }) + (bar ? ln(x - 4.5, y - 9, x + 4.5, y - 9, 'ink', 1.8) : ''); };
    var s = ci(96, 80, 50, 'fill', S, 1.6) + q(76, 66, 'u', 'l2', 'c2') + q(116, 66, 'u', 'l3', 'c3') + q(96, 102, 'd', 'l1', 'c1') + tx(96, 20, 'baryon: 3 quarks', { a: 'm', b: 1 }) + tx(96, 152, 'the proton', { a: 'm', c: S });
    s += ov(304, 80, 58, 34, 'fill', S, 1.6) + q(278, 80, 'u', 'l2', 'c2') + q(330, 80, 'd', 'paper', 'c2', 1) + tx(304, 20, 'meson: quark and antiquark', { a: 'm', b: 1, c: 'c2' }) + tx(304, 136, 'the pion, π^+', { a: 'm', c: S }) + tx(304, 152, 'the bar marks the antiquark', { a: 'm', c: S, z: 11.5 });
    return [420, 160, s];
  };

  F.tangentaxis = function () {
    var s = '', b = function (x, ax) { return ci(x, 92, 46, 'l1', 'c1', 2) + ci(x, 92, 2.6, 'ink') + ln(ax, 24, ax, 160, 'c2', 2.4, '7 4'); };
    s += b(84, 84) + tx(84, 14, 'through the centre', M) + tx(84, 178, '(2/5)mr^2 = 18', { a: 'm', b: 1 });
    s += b(286, 240) + ln(240, 92, 286, 92, 'ink', 1.8) + tx(263, 86, 'r = 3 m', { a: 'm', z: 12, b: 1 }) + tx(262, 14, 'along the surface', M) + tx(286, 178, '18 + mr^2 = 18 + 45 = 63 kg m^2', { a: 'm', b: 1, c: 'c2' });
    s += pa('M226 34a14 5 0 1 0 28 0', 'c2', 2) + K.head(254, 32, -Math.PI / 2, 'c2', 7) + pa('M70 34a14 5 0 1 0 28 0', 'c2', 2) + K.head(98, 32, -Math.PI / 2, 'c2', 7) + tx(344, 70, 'farther from') + tx(344, 86, 'the mass:') + tx(344, 102, 'harder to turn');
    return [430, 186, s];
  };

  F.sixquarks = function () {
    var s = '', d = [['up', 'charm', 'top'], ['down', 'strange', 'bottom']], m = [['2.2 MeV', '1,270 MeV', '173,000 MeV'], ['4.7 MeV', '95 MeV', '4,200 MeV']];
    ['first', 'second', 'third'].forEach(function (t, k) { s += tx(130 + k * 112, 14, t + ' generation', { a: 'm', c: S, z: 11.5 }); });
    d.forEach(function (r2, i) { s += tx(4, 46 + i * 62, i ? 'charge −1/3' : 'charge +2/3', { z: 11.5, c: S }); r2.forEach(function (t, k) { var x = 80 + k * 112, y = 22 + i * 62; s += bx(x, y, 102, 50, i ? 'l1' : 'l2', i ? 'c1' : 'c2', 1.8, 8) + tx(x + 51, y + 22, t, { a: 'm', b: 1, z: 14 }) + tx(x + 51, y + 39, m[i][k], { a: 'm', z: 11.5 }); }); });
    s += tx(246, 152, 'top was also called truth, and bottom beauty', { a: 'm', c: S });
    return [420, 160, s];
  };

  F.internal = function () {
    var res = function (x, y, t, c, v) { return bx(x - 26, y - 10, 52, 20, 'paper', c, 2, 3) + tx(x, y + 4.5, t, { a: 'm', b: 1, c: c, z: 12 }); };
    var s = pa('M60 74V30H340V140H60V84M210 30V140', 'ink', 2) + ln(44, 74, 76, 74, 'ink', 3) + ln(52, 84, 68, 84, 'ink', 3) + tx(36, 84, '8 V', { a: 'e', b: 1 }) + res(130, 30, '2 Ω', 'c5') + tx(130, 58, 'inside the battery', { a: 'm', z: 11.5, c: S });
    s += '<g>' + bx(184, 76, 52, 20, 'paper', 'c2', 2, 3) + tx(210, 90.5, '1 Ω', { a: 'm', b: 1, c: 'c2', z: 12 }) + bx(314, 76, 52, 20, 'paper', 'c1', 2, 3) + tx(340, 90.5, '2 Ω', { a: 'm', b: 1, c: 'c1', z: 12 }) + '</g>';
    s += ar(172, 20, 200, 20, 'ink', 2.4) + tx(186, 12, '3 A', { a: 'm', b: 1 }) + ar(222, 104, 222, 130, 'c2', 2.4) + tx(230, 122, '2 A', { b: 1, c: 'c2' }) + ar(352, 104, 352, 130, 'c1', 2.4) + tx(360, 122, '1 A', { b: 1, c: 'c1' });
    s += tx(210, 166, '8 V ÷ (2 + 2/3) Ω = 3 A, and it splits 2 to 1', M);
    return [420, 174, s];
  };

  F.pairprod = function () {
    var s = pa(wave(16, 176, 84, 9, 20), 'c5', 2.4) + tx(94, 62, 'photon', { a: 'm', b: 1, c: 'c5' }) + tx(94, 112, 'more than 1.022 MeV', { a: 'm', z: 11.5, c: S }) + ci(206, 116, 17, 'l2', 'c2', 2) + tx(206, 121, '+', { a: 'm', b: 1, z: 17, c: 'c2' }) + tx(206, 150, 'nucleus', { a: 'm', c: S });
    s += pa('M180 84Q250 78 300 34', 'c1', 2.6) + pa('M180 84Q250 90 300 134', 'c2', 2.6) + ci(306, 29, 11, 'l1', 'c1', 2) + tx(306, 33.5, '−', { a: 'm', b: 1, z: 15, c: 'c1' }) + ci(306, 139, 11, 'l2', 'c2', 2) + tx(306, 144, '+', { a: 'm', b: 1, z: 15, c: 'c2' }) + ci(180, 84, 4, 'ink');
    s += tx(324, 33, 'electron', { b: 1, c: 'c1' }) + tx(324, 143, 'positron', { b: 1, c: 'c2' }) + tx(300, 82, 'light has become') + tx(300, 98, 'matter and antimatter');
    return [430, 160, s];
  };

  F.overtone = function () {
    var s = '', t = function (y, n) { var p = [], q = [], x, W = 230; for (x = 0; x <= W; x += 3) { var h = 17 * Math.sin(n * Math.PI / 2 * x / W); p.push([40 + x, y - h]); q.push([40 + x, y + h]); } return pa('M' + 270 + ' ' + (y - 22) + 'H40V' + (y + 22) + 'H270', 'ink', 2.6) + pa(poly(p), 'c1', 2.4) + pa(poly(q), 'c1', 1.3, 'none', '4 4'); };
    s += t(38, 1) + t(108, 3) + tx(286, 34, 'fundamental') + tx(286, 50, '1 quarter wave', { c: S }) + tx(286, 104, 'first overtone', { b: 1 }) + tx(286, 120, '3 quarter waves', { c: S });
    s += tx(30, 112, 'closed', { a: 'm', r: -90, z: 11.5, c: S }) + ar(40, 146, 270, 146, 'ink', 1.6, { both: 1 }) + tx(155, 163, '2 m = (3/4)λ, so λ = 8/3 m', { a: 'm', b: 1 });
    return [420, 172, s];
  };

  F.alphagamma = function () {
    var s = K.level(20, 130, 24, 'c1', 3.4) + tx(75, 16, 'radium-226', { a: 'm', b: 1, c: 'c1' }) + K.level(210, 330, 104, 'c2', 3.4) + tx(336, 108, 'radon-222, excited', { z: 11.5, b: 1, c: 'c2' }) + K.level(210, 330, 144, 'c3', 3.4) + tx(336, 148, 'radon-222', { b: 1, c: 'c3', z: 11.5 });
    s += ar(110, 26, 226, 100, 'ink', 2.4) + ar(60, 26, 208, 142, S, 1.6, { dash: '5 4' }) + tx(186, 58, 'alpha, 4.6 MeV', { b: 1 }) + tx(56, 118, 'alpha, 4.8 MeV:', { c: S }) + tx(56, 134, 'most of the time', { c: S });
    s += pa('M270 106q8 5 0 9t0 9t0 9', 'c5', 2.6) + K.head(270, 142, Math.PI / 2, 'c5', 9) + tx(284, 129, 'gamma', { b: 1, c: 'c5' });
    return [450, 160, s];
  };

  F.charles0 = function () {
    var g = plot({ at: [58, 12, 220, 122], x: [0, 400], y: [0, 34], xt: [0, 100, 200, 273], yt: [[0, '0'], [22.4, '22.4']], xl: 'temperature (K)', yl: 'volume (L)', yw: 40 }), f = function (t) { return 22.4 * t / 273; };
    var s = g.s + g.f(f, 90, 400, 'c1', 3) + g.f(f, 0, 90, 'c1', 3, '6 5') + g.dot(273, 22.4, 'c1', 5) + g.dot(0, 0, 'c2', 6) + tx(g.X(88), g.Y(0) - 6, '0 K: 0 L', { b: 1, c: 'c2', h: 1 });
    s += tx(302, 48, 'model particles') + tx(302, 64, 'have no size,') + tx(302, 80, 'so nothing is left', { b: 1 }) + tx(302, 112, 'a real gas turns', { c: S }) + tx(302, 128, 'liquid first', { c: S });
    return [430, 170, s];
  };

  F.positron = function () {
    var s = '', k;
    for (k = 0; k < 6; k++) s += ln(60 + k * 60, 30, 60 + k * 60, 126, 'grid', 1.4) + K.head(60 + k * 60, 84, Math.PI / 2, 'soft', 7);
    s += bx(30, 16, 360, 13, 'l2', 'c2', 1.6, 2) + bx(30, 127, 360, 13, 'l1', 'c1', 1.6, 2) + tx(46, 26.5, '+  +  +  +  +', { b: 1, c: 'c2' }) + tx(46, 137.5, '−  −  −  −  −', { b: 1, c: 'c1' });
    s += pa('M36 78H130Q240 78 372 42', 'c1', 3) + K.head(376, 41, -15 * D, 'c1', 10) + pa('M130 78Q240 78 372 114', 'c4', 3) + K.head(376, 115, 15 * D, 'c4', 10);
    s += tx(276, 46, 'electron, −1', { a: 'e', b: 1, c: 'c1', h: 1 }) + tx(276, 118, 'positron, +1', { a: 'e', b: 1, c: 'c4', h: 1 }) + tx(210, 160, 'same mass, so both bend by the same amount', M);
    return [420, 168, s];
  };

  F.refract = function () {
    var s = bx(0, 84, 450, 92, 'l1') + ln(0, 84, 450, 84, 'c1', 2), k, th1 = 45 * D, th2 = 28 * D, x0 = 210;
    s += tx(10, 20, 'air: fast', { b: 1 }) + tx(10, 104, 'water: slow', { b: 1, c: 'c1' }) + ln(x0, 10, x0, 170, S, 1.2, '4 4');
    for (k = -2; k <= 4; k++) { var c = x0 + k * 26, L1 = 70; var ux = Math.cos(th1), uy = -Math.sin(th1); s += ln(c, 84, c + L1 * ux * (k > 1 ? 0.6 : 1), 84 + L1 * uy * (k > 1 ? 0.6 : 1), 'c2', 1.8); }
    for (k = -2; k <= 4; k++) { var c2 = x0 + k * 26; s += ln(c2, 84, c2 - 70 * Math.cos(th2) * 0.9, 84 + 70 * Math.sin(th2) * 0.9, 'c2', 1.8); }
    s += ar(x0 - 74, 10, x0, 84, 'ink', 3) + ar(x0, 84, x0 + 88 * Math.sin(th2), 84 + 88 * Math.cos(th2), 'ink', 3);
    s += tx(12, 140, 'this end slows down', { b: 1 }) + tx(12, 156, 'first: the wave turns', { b: 1 }) + ln(84, 128, 98, 118, 'ink', 1.4) + tx(290, 130, 'the crests are closer') + tx(290, 146, 'together here') + tx(316, 30, 'crests far apart');
    return [450, 176, s];
  };

  F.halfsun = function () {
    var s = '', row = function (y, r, t) { return ci(52, y, r, '#f2b632', 'c5', 2) + ci(310, y, 8, 'c1') + ln(52, y, 300, y, S, 1.2, '4 4') + ar(300, y - 14, 246, y - 14, 'c2', 3) + tx(326, y + 5, t); };
    s += row(50, 32, 'the Sun today') + row(134, 16, 'half the radius') + tx(274, 28, 'pull', { a: 'm', b: 1, c: 'c2' }) + tx(274, 112, 'the same pull', { a: 'm', b: 1, c: 'c2' }) + tx(176, 68, '1 AU', { a: 'm' }) + tx(176, 152, '1 AU, from the centre', { a: 'm' }) + ci(52, 50, 2.6, 'ink') + ci(52, 134, 2.6, 'ink');
    return [430, 168, s];
  };

  F.artery = function () {
    var s = '', t = function (y, r, p, c, l) { var o = bx(60, y - r, 180, 2 * r, l, null) + ln(60, y - r, 240, y - r, c, 3) + ln(60, y + r, 240, y + r, c, 3), v = [-0.66, -0.33, 0, 0.33, 0.66]; v.forEach(function (q) { o += ar(84, y + q * r, 84 + 110 * (1 - q * q), y + q * r, c, 1.8, { z: 6 }); }); return o; };
    s += t(48, 32, 1, 'c1', 'l1') + t(128, 16, 1, 'c2', 'l2') + ar(44, 48, 44, 16, 'ink', 1.4) + tx(38, 38, 'r', { a: 'e', i: 1 }) + ar(44, 128, 44, 112, 'ink', 1.4) + tx(38, 126, 'r/2', { a: 'e', i: 1 });
    s += tx(256, 44, 'pressure P', { b: 1, c: 'c1' }) + bx(256, 52, 8, 10, 'c1') + tx(256, 122, 'pressure 16P', { b: 1, c: 'c2' }) + bx(256, 130, 128, 10, 'c2') + tx(256, 160, '2^4 = 16', { b: 1 }) + tx(312, 160, 'for the same flow', { c: S });
    return [420, 168, s];
  };

  F.slit = function () {
    var s = '', one = function (x, a, t) { var o = bx(x, 14, 6, 62 - a / 2, 'ink') + bx(x, 76 + a / 2, 6, 62 - a / 2, 'ink'), k, w = 300 / a, p = [], y; for (k = 0; k < 4; k++) o += ln(x - 34 + k * 9, 22, x - 34 + k * 9, 130, 'c1', 1.6); for (y = -62; y <= 62; y += 1) { var u = Math.PI * y / w, I = u === 0 ? 1 : Math.pow(Math.sin(u) / u, 2); p.push([x + 92 + 44 * Math.sqrt(I) * 0.9, 76 + y]); }
      o += ln(x + 92, 14, x + 92, 138, S, 1.6) + pa(poly(p), 'c2', 2.4) + pa('M' + (x + 8) + ' 76L' + (x + 90) + ' ' + (76 - w) + 'M' + (x + 8) + ' 76L' + (x + 90) + ' ' + (76 + w), S, 1.2, 'none', '4 4') + tx(x + 50, 158, t, { a: 'm', b: 1 }); return o; };
    s += one(48, 22, 'wide slit: narrow band') + one(258, 7, 'narrow slit: wide band');
    return [420, 166, s];
  };

  F.mercury = function () {
    var s = pa('M20 24v116q0 14 14 14h182q14 0 14 -14v-116', 'soft', 2.4) + bx(22, 74, 206, 79, '#aab4bd', null, 0, 12) + ln(22, 74, 228, 74, '#6b7780', 1.6), X = 14;
    s += bx(40, 74 - 34 * 0.93, 44, 34, 'l1', 'c1', 2, 3) + tx(62, 63, 'water', { a: 'm', z: 11.5, b: 1 }) + bx(103, 74 - 34 * (1 - 7.9 / 13.6), 44, 34, 'l5', 'c5', 2, 3) + tx(125, 82, 'iron', { a: 'm', z: 11.5, b: 1 }) + bx(166, 118, 44, 34, '#f2c94c', 'c5', 2, 3) + tx(188, 140, 'gold', { a: 'm', z: 11.5, b: 1, c: '#13202b' }) + tx(62, 128, 'mercury', { a: 'm', b: 1, c: '#13202b' });
    [['water', 1, 'c1'], ['iron', 7.9, 'c1'], ['mercury', 13.6, 'soft'], ['gold', 19.3, 'c2']].forEach(function (q, k) { var y = 30 + k * 28; s += tx(302, y + 12, q[0], { a: 'e', b: k === 2 }) + bx(308, y, q[1] * 4.2, 15, q[2], null, 0, 2) + tx(312 + q[1] * 4.2, y + 12, q[1], { b: 1, z: 12 }); });
    s += tx(338, 156, 'density (g/cm^3)', { a: 'm', z: 11.5, c: S });
    return [420, 164, s];
  };

  F.catenary = function () {
    var a = 34, f = function (x) { return a * (Math.cosh(x / a) - 1); }, p = [], q = [], x, s = '';
    for (x = -60; x <= 60; x += 3) { p.push([90 + x, 124 - 100 + 96 - 0 - (f(60) - f(x)) + 0]); q.push([310 + x, 26 + f(x)]); }
    p = p.map(function (t) { return [t[0], 26 + (f(60) - (f(t[0] - 90) > f(60) ? f(60) : f(t[0] - 90)))]; });
    s += pa(poly(p), 'c1', 3) + many(p.length, function (k) { return k % 2 ? '' : ov(p[k][0], p[k][1], 4, 3, 'paper', 'c1', 1.6); });
    s += pa(poly(q), 'c2', 9) + ln(230, 26 + f(60) + 2, 390, 26 + f(60) + 2, 'ink', 2) + ci(30, 26, 4, 'ink') + ci(150, 26, 4, 'ink');
    s += qa(172, 78, 200, 40, 226, 74, 'ink', 2) + tx(190, 104, 'turned over', { a: 'm', c: S }) + tx(90, 152, 'a hanging chain: only pull', { a: 'm' }) + tx(310, 152, 'an arch: only push', { a: 'm', b: 1 });
    return [420, 162, s];
  };

  F.halves = function () {
    var s = '', x = 20, w = 190, k, cs = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'], L = ['1', '1/2', '1/4', '1/8', '', ''];
    for (k = 0; k < 7; k++) { s += bx(x, 44, w, 44, ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l1'][k], cs[k % 6], 1.6) + (L[k] ? tx(x + w / 2, 71, L[k], { a: 'm', b: 1, z: k < 3 ? 16 : 11 }) : ''); x += w; w /= 2; }
    s += pa('M400 36V96', 'ink', 2.4, 'none', '5 4') + ar(20, 104, 400, 104, 'ink', 1.6, { both: 1 }) + tx(210, 122, 'never past 2', { a: 'm', b: 1 }) + tx(210, 28, '1/R = 1 + 1/2 + 1/4 + 1/8 + ... = 2', { a: 'm', b: 1, z: 14 }) + tx(210, 148, 'so R = 1/2 ohm, less than the smallest resistor', M);
    return [420, 158, s];
  };

  F.lever = function () {
    var x = function (m) { return 40 + m * 48; }, s = ln(x(0), 90, x(7), 90, 'ink', 5) + pa('M' + x(5) + ' 93l-15 28h30z', 'c5', 2, 'l5');
    s += bx(x(0) - 15, 57, 30, 30, 'l1', 'c1', 2, 3) + tx(x(0), 77, '8', { a: 'm', b: 1, z: 15 }) + bx(x(7) - 23, 41, 46, 46, 'l2', 'c2', 2, 3) + tx(x(7), 70, '20', { a: 'm', b: 1, z: 17 }) + tx(x(0), 48, 'kg', { a: 'm', c: S }) + tx(x(7), 33, 'kg', { a: 'm', c: S });
    s += ar(x(0), 136, x(5), 136, 'c1', 1.8, { both: 1 }) + ar(x(5), 136, x(7), 136, 'c2', 1.8, { both: 1 }) + tx(x(2.5), 154, '5 m: 8 × 5 = 40', { a: 'm', b: 1, c: 'c1' }) + tx(x(6), 154, '2 m: 20 × 2 = 40', { a: 'm', b: 1, c: 'c2' });
    return [430, 164, s];
  };

  F.wirefield = function () {
    var s = '', k, x = 118, y = 88;
    [26, 48, 72].forEach(function (r2, i) { s += ci(x, y, r2, 'none', 'c1', 2.6 - i * 0.6); [40, 160, 280].forEach(function (a) { var t = a * D; s += K.head(x + r2 * Math.cos(t) - 3 * Math.sin(t), y - r2 * Math.sin(t) - 3 * Math.cos(t), -t - Math.PI / 2, 'c1', 10); }); });
    s += ci(x, y, 11, 'paper', 'c2', 2.6) + ci(x, y, 4, 'c2') + tx(222, 40, 'the dot is the tip of an arrow:', {}) + tx(222, 56, 'current toward you', { b: 1, c: 'c2' }) + tx(222, 92, 'the field circles the wire,', {}) + tx(222, 108, 'counter-clockwise', { b: 1, c: 'c1' }) + tx(222, 140, 'right thumb toward you:', { c: S }) + tx(222, 156, 'watch the fingers', { c: S });
    return [420, 176, s];
  };

  F.viscosity = function () {
    var s = bx(40, 24, 220, 12, 'c2', null, 0, 2) + bx(40, 132, 220, 12, 'soft', null, 0, 2) + bx(40, 36, 220, 96, 'l1'), k;
    for (k = 0; k < 6; k++) { var y = 44 + k * 16, L = 104 * (1 - k / 5.6); s += ln(40, y + 8, 260, y + 8, 'grid', 1) + ar(80, y, 80 + L, y, 'c1', 2.2); }
    s += ar(264, 30, 304, 30, 'c2', 3) + tx(280, 18, 'pull the top plate', { b: 1, c: 'c2' }) + tx(280, 70, 'each layer drags on') + tx(280, 86, 'the one below it') + tx(280, 122, 'motion turns into', { c: S }) + tx(280, 138, 'heat', { c: S }) + tx(150, 162, 'the bottom layer stands still', { a: 'm', c: S });
    return [420, 170, s];
  };
})(Figs.F, Figs.k);
