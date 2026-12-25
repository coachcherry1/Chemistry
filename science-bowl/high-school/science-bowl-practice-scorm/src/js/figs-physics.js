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

  /* ---------------------------------------------------------------- the third 50 questions */

  /* words centred on x: plain, and bold */
  function mt(x, y, s, c, z) { return tx(x, y, s, { a: 'm', c: c, z: z }); }
  function mb(x, y, s, c, z) { return tx(x, y, s, { a: 'm', b: 1, c: c, z: z }); }
  /* a direction out of the page (dot) or into it (cross) */
  function outward(x, y, c, r) { return ci(x, y, r || 9, 'paper', c, 2) + ci(x, y, (r || 9) * 0.32, c); }
  function inward(x, y, c, r) { var d = (r || 9) * 0.6; return ci(x, y, r || 9, 'paper', c, 2) + ln(x - d, y - d, x + d, y + d, c, 1.8) + ln(x - d, y + d, x + d, y - d, c, 1.8); }
  /* two plates of a capacitor in a line from left to right */
  function cap(x, y, c) { return ln(x - 5, y - 15, x - 5, y + 15, c, 3) + ln(x + 5, y - 15, x + 5, y + 15, c, 3); }
  /* a cell in a line from left to right */
  function cells(x, y, n) { var s = '', k; for (k = 0; k < n; k++) s += ln(x + k * 14, y - 14, x + k * 14, y + 14, 'ink', 2) + ln(x + k * 14 + 6, y - 7, x + k * 14 + 6, y + 7, 'ink', 4); return s; }

  F.maxwell = function () {
    /* nitrogen, 28 g/mol, at 300 K and 1200 K */
    var f = function (T) { var a = 0.028 / (2 * 8.314 * T); return function (v) { return 1000 * 4 * Math.PI * Math.pow(a / Math.PI, 1.5) * v * v * Math.exp(-a * v * v); }; };
    var g = plot({ at: [36, 10, 270, 132], x: [0, 2000], y: [0, 2.2], xt: [0, 500, 1000, 1500, 2000], xl: 'speed in m/s', yl: 'how many' }), s = g.s;
    s += g.f(f(300), 0, 2000, 'c1', 2.8) + g.f(f(1200), 0, 2000, 'c2', 2.8);
    s += tx(140, 34, 'cool: 300 K', { b: 1, c: 'c1' }) + tx(212, 86, 'hot: 1200 K', { b: 1, c: 'c2' }) + tx(316, 40, 'Every gas has slow') + tx(316, 56, 'and fast particles.') + tx(316, 88, 'Heat moves the hill') + tx(316, 104, 'to the right and') + tx(316, 120, 'makes it wider.');
    return [436, 178, s];
  };

  F.compton = function () {
    var X = 200, Y = 92, s = pa(wave(20, 178, Y, 9, 18), 'c1', 2.4) + K.head(188, Y, 0, 'c1', 9) + ci(X, Y, 9, 'l2', 'c2', 2) + mt(X - 2, Y + 30, 'electron', 'c2');
    s += '<g transform="rotate(-40 200 92)">' + pa(wave(216, 312, Y, 9, 32), 'c4', 2.4) + K.head(323, Y, 0, 'c4', 9) + '</g>' + ar(211, 98, 312, 146, 'c2', 3);
    s += mb(92, 70, 'photon in', 'c1') + mt(92, 118, 'short wave,') + mt(92, 134, 'more energy') + tx(314, 40, 'photon out', { b: 1, c: 'c4' }) + tx(314, 56, 'longer wave,') + tx(314, 72, 'less energy') + tx(320, 150, 'the electron takes', { c: 'c2' }) + tx(320, 166, 'the difference', { c: 'c2' });
    return [430, 172, s];
  };

  F.farther = function () {
    var s = ci(34, 84, 22, 'l5', 'c5', 2.4) + mt(34, 128, 'star, twice') + mt(34, 143, 'as hot'), sq = function (x, n, u) { var o = '', i, j; for (i = 0; i < n; i++) for (j = 0; j < n; j++) o += bx(x + i * u * 0.45, 84 - n * u / 2 + j * u + i * -3 + (n - 1) * 1.5, u * 0.45, u, 'l5', 'c5', 1.4); return o; };
    s += ln(50, 76, 296, 28, 'c5', 1.4) + ln(50, 92, 296, 140, 'c5', 1.4) + sq(122, 1, 32) + sq(270, 3, 32) + mt(130, 128, 'distance 1') + mt(286, 156, 'distance 3');
    s += tx(328, 44, '2^4 = 16', { b: 1, z: 15, c: 'c5' }) + tx(328, 61, 'times the light') + tx(328, 92, '3^2 = 9', { b: 1, z: 15, c: 'c1' }) + tx(328, 109, 'times the area') + tx(328, 142, '16 ÷ 9', { b: 1, z: 16 });
    return [430, 164, s];
  };

  F.bloops = function () {
    var s = mb(100, 16, 'magnet: closed loops', 'c1') + mb(320, 16, 'charges: a start and an end', 'c2'), k;
    [[26, 16], [44, 34], [60, 56]].forEach(function (q) { [1, -1].forEach(function (d) { s += pa('M100 ' + (91 + d * 4) + 'H136C' + (136 + q[1]) + ' ' + (91 + d * 4) + ' ' + (130 + q[1]) + ' ' + (91 + d * q[0]) + ' 100 ' + (91 + d * q[0]) + 'S' + (64 - q[1] - 0) + ' ' + (91 + d * 4) + ' 64 ' + (91 + d * 4), 'c1', 1.7) + K.head(97, 91 + d * q[0], Math.PI, 'c1', 7); }); });
    s += bx(64, 80, 36, 22, 'l2', 'c2', 1.8) + bx(100, 80, 36, 22, 'l1', 'c1', 1.8) + mb(74, 96, 'S') + mb(126, 96, 'N') + ar(84, 91, 116, 91, 'c1', 2);
    s += ci(262, 90, 14, 'l2', 'c2', 2) + mb(262, 96, '+', 'c2', 17) + ci(378, 90, 14, 'l1', 'c1', 2) + mb(378, 96, '−', 'c1', 17) + ar(277, 90, 363, 90, 'c2', 1.8);
    [[14, 34], [30, 62]].forEach(function (q) { [1, -1].forEach(function (d) { s += pa('M' + (270 - q[0] / 6) + ' ' + (90 + d * 12) + 'Q320 ' + (90 + d * q[1]) + ' ' + (370 + q[0] / 6) + ' ' + (90 + d * 12), 'c2', 1.7) + K.head(324, 90 + d * (12 + q[1]) / 2, 0, 'c2', 7); }); });
    s += mt(100, 168, 'no beginning, so no single pole') + mt(320, 168, 'from + to −');
    return [420, 176, s];
  };

  F.seriescap = function () {
    var s = pa('M42 60V130H96M140 130H258V60H42', 'ink', 2) + pa('M42 60H92M92 60', 'ink', 2), k;
    s = pa('M70 60H42V130H145M155 130H258V60H230', 'ink', 2) + cap(150, 130, 'c1');
    for (k = 0; k < 3; k++) s += (k ? ln(36 + k * 54, 60, 82 + k * 54, 60, 'ink', 2) : ln(70, 60, 82, 60, 'ink', 2)) + ln(82 + k * 54, 46, 82 + k * 54, 74, 'ink', 2.2) + ln(90 + k * 54, 53, 90 + k * 54, 67, 'ink', 4.4) + mb(86 + k * 54, 36, '9 V', 'c2');
    s += ln(198, 60, 232, 60, 'ink', 2) + mb(150, 168, '10 µF', 'c1') + tx(280, 48, '3 × 9 V = ' + 3 * 9 + ' V', { b: 1, c: 'c2' }) + tx(280, 80, 'Q = C × V') + tx(280, 98, '= 10 µF × 27 V') + tx(280, 116, '= ' + 10 * 27 + ' µC') + tx(280, 142, '= ' + (0.27).toFixed(2) + ' mC', { b: 1, z: 15 });
    return [420, 174, s];
  };

  F.adiabatic = function () {
    var s = '', cyl = function (x, top, l, c, t, n) { var o = pa('M' + x + ' 24V150H' + (x + 90) + 'V24', 'c5', 9) + bx(x + 5, top, 80, 145 - top, l) + bx(x + 5, top - 14, 80, 14, 'fill', S, 1.8) + ln(x + 45, top - 14, x + 45, top - 34, S, 5), k; for (k = 0; k < 10; k++) o += ci(x + 14 + (k * 0.618 % 1) * 62, top + 9 + (k + 0.4) / 10 * (127 - top), 4, c); return o; };
    s += cyl(20, 60, 'l1', 'c1') + cyl(190, 104, 'l2', 'c2') + ar(235, 24, 235, 64, 'ink', 3) + ar(124, 100, 174, 100, 'ink', 2.4) + mt(65, 172, 'cool') + mb(235, 172, 'hot', 'c2') + mt(235, 18, 'squeeze');
    s += tx(304, 44, 'thick walls:', { b: 1, c: 'c5' }) + tx(304, 60, 'no heat in or out') + tx(304, 98, 'The work goes into', {}) + tx(304, 114, 'the gas, so its') + tx(304, 130, 'temperature rises.');
    return [420, 180, s];
  };

  F.rcdecay = function () {
    var g = plot({ at: [50, 12, 200, 124], x: [0, 500], y: [0, 4.4], xt: [0, 100, 200, 300, 400, 500], yt: [0, 1, 2, 3, 4], xl: 'time in µs', yl: 'current in A', yw: 30 }), s = g.s + g.f(function (t) { return 4 * Math.exp(-t / 100); }, 0, 500, 'c2', 3) + g.dot(0, 4, 'c2', 5.5);
    s += tx(100, 26, '4 A at the first moment', { b: 1, c: 'c2' }) + tx(268, 62, 'V = 400 µC ÷ 5 µF') + tx(268, 80, '= ' + 400 / 5 + ' V', { b: 1 }) + tx(268, 108, 'I = 80 V ÷ 20 Ω') + tx(268, 126, '= ' + 80 / 20 + ' A', { b: 1, c: 'c2' }) + tx(268, 156, 'then the charge runs out', { c: S });
    return [420, 178, s];
  };

  F.fictitious = function () {
    var s = '', disk = function (x) { return ci(x, 100, 60, 'fill', S, 2) + ci(x, 100, 3, S); };
    s += disk(100) + arc(100, 100, 68, 130, 60, S, 2, { head: 1 }) + ar(100, 100, 100, 42, 'c1', 3) + ci(100, 100, 6, 'c1') + mb(100, 16, 'seen from the road') + mt(100, 178, 'no force: a straight path', 'c1');
    var p = [], k; for (k = 0; k <= 20; k++) { var r = k * 2.8, a = -90 - k * 4.6; p.push([318 + r * Math.cos(a * D), 100 + r * Math.sin(a * D)]); }
    s += disk(318) + pa(smooth(p), 'c2', 3) + K.head(p[20][0] - 4, p[20][1] + 5, 2.3, 'c2', 9) + ci(318, 100, 6, 'c2') + pa('M318 100V42', 'c1', 1.4, 'none', '4 4') + mb(318, 16, 'seen from the turning disk') + mt(318, 178, '“something” bends it: Coriolis', 'c2');
    return [424, 184, s];
  };

  F.uslope = function () {
    var g = plot({ at: [40, 12, 220, 140], x: [0, 4], y: [-4, 4], yt: [-4, 0, 4], xl: 'position', yl: 'potential energy', yw: 26, grid: false }), U = function (x) { return 3.2 * Math.cos(x * 1.35); }, a = Math.PI / 2 / 1.35, m = -3.2 * 1.35, s = g.s;
    s += ln(g.X(0), g.Y(0), g.X(4), g.Y(0), S, 1.4, '5 4') + g.f(U, 0, 4, 'c1', 3) + g.f(function (x) { return m * (x - a); }, a - 0.6, a + 0.6, 'c2', 2.4, '6 4') + g.dot(a, 0, 'c2', 6) + ar(g.X(a) + 12, g.Y(0) - 14, g.X(a) + 58, g.Y(0) - 14, 'c2', 3);
    s += tx(278, 40, 'here the energy', { b: 1 }) + tx(278, 56, 'is zero,', { b: 1 }) + tx(278, 80, 'but the graph is steep:') + tx(278, 96, 'a force pushes it', { c: 'c2', b: 1 }) + tx(278, 112, 'to the right', { c: 'c2', b: 1 }) + tx(278, 142, 'Zero is only where') + tx(278, 158, 'we chose to count from.');
    return [430, 172, s];
  };

  F.twowires = function () {
    var s = mb(90, 16, 'I and I, distance d') + mb(320, 16, '2I and 2I, distance 2d'), w = function (x, n, c) { return bx(x - 4 - n, 30, 8 + 2 * n, 108, 'l5', 'c5', 1.8, 3) + ar(x, 66, x, 40, 'c1', 2 + n) + (n > 1 ? '' : ''); };
    s += w(66, 1) + w(114, 1) + ar(74, 104, 88, 104, 'c2', 2.6) + ar(106, 104, 92, 104, 'c2', 2.6) + ar(66, 152, 114, 152, S, 1.6, { both: 1 }) + mt(90, 168, 'd');
    s += w(272, 3) + w(368, 3) + ar(284, 104, 312, 104, 'c2', 3) + ar(356, 104, 328, 104, 'c2', 3) + ar(272, 152, 368, 152, S, 1.6, { both: 1 }) + mt(320, 168, '2d');
    s += mt(198, 70, '2 × 2 ÷ 2') + mb(198, 92, '= 2', 'c2', 18) + mt(198, 112, 'times the pull');
    return [420, 176, s];
  };

  F.bulk = function () {
    var cube = function (x, y, a, l, c, d) { var q = a * 0.32; return bx(x, y, a, a, l, c, 1.8, 0, d) + pa('M' + x + ' ' + y + 'l' + q + ' ' + -q + 'h' + a + 'l' + -q + ' ' + q + 'M' + (x + a) + ' ' + (y + a) + 'l' + q + ' ' + -q + 'v' + -a, c, 1.8, 'none', d); };
    var s = mb(112, 16, 'bulk modulus', 'c1') + mb(320, 16, 'Young’s modulus'), k;
    s += cube(76, 64, 70, 'none', S, '4 4') + cube(86, 71, 54, 'l1', 'c1');
    [[36, 98, 70, 98], [204, 88, 170, 88], [112, 170, 112, 140], [124, 28, 124, 44], [44, 158, 72, 138], [196, 34, 172, 50]].forEach(function (q) { s += ar(q[0], q[1], q[2], q[3], 'c2', 2.6); });
    s += bx(296, 62, 48, 74, 'none', S, 1.6, 0, '4 4') + bx(290, 76, 60, 60, 'l5', 'c5', 1.8) + ar(320, 34, 320, 72, 'c2', 2.6) + ar(320, 174, 320, 140, 'c2', 2.6) + tx(180, 142, 'from all', { c: 'c1' }) + tx(180, 158, 'sides', { c: 'c1' }) + tx(362, 110, 'from two', {}) + tx(362, 126, 'ends', {});
    return [430, 180, s];
  };

  F.strain = function () {
    var s = '', bar = function (y, w, c, l) { return bx(28, y, w, 22, l, c, 1.8, 2) + ln(28, y - 8, 28, y + 30, 'ink', 4); };
    s += bar(28, 250, 'c1', 'l1') + bar(88, 280, 'c2', 'l2') + ar(310, 99, 350, 99, 'c2', 3) + ln(278, 52, 278, 128, S, 1.4, '4 3') + mt(153, 44, 'length L') + mt(153, 104, 'stretched') + ar(278, 122, 308, 122, 'c2', 1.8, { both: 1 }) + mb(293, 140, 'ΔL', 'c2');
    s += tx(28, 152, 'strain = ΔL ÷ L', { b: 1, z: 15 }) + tx(170, 152, 'meters ÷ meters:', {}) + tx(170, 169, 'no unit is left', { b: 1 }) + tx(330, 44, '30 ÷ 250 = ' + (30 / 250).toFixed(2));
    return [430, 176, s];
  };

  F.loglog = function () {
    var f = function (v) { return 2.5 * v * v; }, a = plot({ at: [48, 26, 140, 112], x: [0, 10], y: [0, 250], xt: [0, 5, 10], yt: [0, 100, 200], xl: 'v in m/s', yl: 'K in J', yw: 34 }), b = plot({ at: [272, 26, 140, 112], x: [1, 100], y: [1, 100000], logx: 1, logy: 1, xt: [1, 10, 100], yt: [[1, '1'], [100, '10^2'], [10000, '10^4']], xl: 'v in m/s', yl: 'K in J', yw: 34 }), s = a.s + b.s;
    s += a.f(f, 0, 10, 'c1', 2.8) + b.f(f, 1, 100, 'c2', 2.8) + mb(118, 16, 'plain axes', 'c1') + mb(342, 16, 'log axes: a line', 'c2');
    [2, 5, 9].forEach(function (v) { s += a.dot(v, f(v), 'c1', 4); }); [2, 5, 9, 40].forEach(function (v) { s += b.dot(v, f(v), 'c2', 4); });
    s += tx(b.X(14), b.Y(8), 'slope 2:', { z: 11.5 }) + tx(b.X(14), b.Y(1.9), 'v^2', { b: 1, z: 13 });
    return [424, 178, s];
  };

  F.wirexy = function () {
    var s = ar(24, 104, 392, 104, S, 1.8) + ar(200, 172, 200, 12, S, 1.8) + tx(398, 108, 'x', { i: 1 }) + tx(208, 18, 'y', { i: 1 });
    s += bx(40, 99, 300, 10, 'l5', 'c5', 1.8, 4) + ar(80, 104, 160, 104, 'c1', 3.4) + mb(118, 126, 'current', 'c1');
    [60, 130, 270, 330].forEach(function (x) { s += outward(x, 56, 'c3') + inward(x, 152, 'c2'); });
    s += outward(200, 56, 'c3', 12) + tx(218, 44, '(0, 1, 0)', { b: 1 }) + tx(352, 52, 'out of the', { c: 'c3', b: 1 }) + tx(352, 68, 'page: + z', { c: 'c3', b: 1 }) + tx(352, 156, 'into it', { c: 'c2', b: 1 });
    return [424, 176, s];
  };

  F.skater = function () {
    var s = '', man = function (x, wide, c) { var o = ci(x, 48, 10, 'l' + c[1], c, 2) + ln(x, 58, x, 104, c, 6) + ln(x, 104, x - 5, 138, c, 5) + ln(x, 104, x + 5, 138, c, 5); return o + (wide ? ln(x - 46, 70, x + 46, 70, c, 5) : pa('M' + x + ' 66l-10 14l12 8M' + x + ' 66l10 14l-12 8', c, 5)); };
    s += man(96, 1, 'c1') + man(300, 0, 'c2') + pa('M66 150A34 9 0 0 0 126 150', 'c1', 2) + K.head(128, 146, -0.9, 'c1', 8);
    [0, 9, 18].forEach(function (d) { s += pa('M272 ' + (150 + d) + 'A30 8 0 0 0 328 ' + (150 + d), 'c2', 2) + K.head(330, 146 + d, -0.9, 'c2', 8); });
    s += mb(96, 22, 'arms out', 'c1') + mb(300, 22, 'arms in', 'c2') + tx(120, 112, 'large I,') + tx(120, 128, 'slow spin') + tx(328, 112, 'small I,') + tx(328, 128, 'fast spin') + mb(200, 60, 'L = I ω', null, 16) + mt(200, 78, 'stays the same');
    return [410, 176, s];
  };

  F.transverse = function () {
    var s = tx(8, 18, 'transverse: across the way', { b: 1, c: 'c1' }) + pa(wave(20, 330, 56, 20, 78), 'c1', 2.6) + ar(346, 56, 400, 56, 'ink', 2.4) + ar(98, 32, 98, 80, 'c2', 2.6, { both: 1 }) + ci(98, 56, 4.4, 'c2') + mt(373, 46, 'travels'), k, x;
    s += tx(8, 104, 'longitudinal: along the way', { b: 1, c: 'c3' });
    for (k = 0; k < 44; k++) { x = 20 + k * 7; x += 9 * Math.sin(2 * Math.PI * (x - 20) / 78); s += ln(x, 118, x, 148, 'c3', 1.8); }
    s += ar(346, 133, 400, 133, 'ink', 2.4) + ar(78, 162, 122, 162, 'c2', 2.6, { both: 1 }) + tx(132, 166, 'the particle’s own movement', { c: 'c2' });
    return [420, 174, s];
  };

  F.mg23 = function () {
    var s = '', nuc = function (x, p, n) { var o = '', k, tot = p + n, g = 2.4; for (k = 0; k < tot; k++) { var r = 7.8 * Math.sqrt(k + 0.4), a = k * g, hot = Math.floor((k + 1) * p / tot) > Math.floor(k * p / tot); o += ci(x + r * Math.cos(a), 84 + r * Math.sin(a), 7.6, hot ? 'l2' : 'l1', hot ? 'c2' : 'c1', 1.6) + (hot ? mb(x + r * Math.cos(a), 88 + r * Math.sin(a), '+', 'c2', 11.5) : ''); } return o; };
    s += nuc(70, 12, 11) + ar(128, 84, 196, 84, 'ink', 2.6) + nuc(256, 11, 12) + mb(70, 26, 'magnesium-23') + mb(256, 26, 'sodium-23') + mt(70, 146, '12 protons', 'c2') + mt(70, 162, '11 neutrons', 'c1') + mt(256, 146, '11 protons', 'c2') + mt(256, 162, '12 neutrons', 'c1') + mt(162, 74, 'weak force', 'c4');
    s += ar(310, 70, 352, 50, 'c2', 2.2) + ci(362, 46, 7, 'l2', 'c2', 1.8) + mb(362, 50, '+', 'c2') + tx(374, 50, 'positron', { c: 'c2' }) + ar(310, 98, 352, 112, S, 2.2) + tx(358, 118, 'neutrino', { c: S });
    return [430, 170, s];
  };

  F.inclinesplit = function () {
    var x0 = 30, y0 = 154, L = 240, a = 30 * D, X = x0 + L * 0.56 * Math.cos(a), Y = y0 - L * 0.56 * Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a), s = pa('M' + x0 + ' ' + y0 + 'H' + (x0 + L * Math.cos(a)) + 'V' + (y0 - L * Math.sin(a)) + 'Z', S, 2, 'fill');
    var cx = X + nx * 17, cy = Y + ny * 17, W = 84;
    s += '<g transform="rotate(-30 ' + K.r(X) + ' ' + K.r(Y) + ')">' + bx(X - 22, Y - 34, 44, 34, 'l5', 'c5', 2) + '</g>';
    s += ar(cx, cy, cx, cy + W, 'ink', 2.6) + ar(cx, cy, cx - W * Math.sin(a) * Math.cos(a), cy + W * Math.sin(a) * Math.sin(a), 'c2', 3) + ar(cx, cy, cx + W * Math.cos(a) * Math.sin(a), cy + W * Math.cos(a) * Math.cos(a), 'c1', 3);
    s += ln(cx - W * Math.sin(a) * Math.cos(a), cy + W * Math.sin(a) * Math.sin(a), cx, cy + W, S, 1.2, '4 3') + ln(cx + W * Math.cos(a) * Math.sin(a), cy + W * Math.cos(a) * Math.cos(a), cx, cy + W, S, 1.2, '4 3') + arc(x0, y0, 34, 0, 30, 'ink', 1.6) + tx(x0 + 40, y0 - 7, '30°');
    s += tx(cx + 4, cy + W + 14, 'weight', { b: 1 }) + tx(262, 30, 'into the plane:', { b: 1, c: 'c1' }) + tx(262, 47, 'cos 30° = ' + Math.cos(a).toFixed(3)) + tx(262, 76, 'down the plane:', { b: 1, c: 'c2' }) + tx(262, 93, 'sin 30° = ' + Math.sin(a).toFixed(3)) + tx(262, 126, 'ratio: ' + (1 / Math.tan(a)).toFixed(2) + ' = √3', { b: 1, z: 15 });
    return [420, 176, s];
  };

  F.bernoulli = function () {
    var s = pa('M10 72H120C150 72 160 96 190 96H250C280 96 290 72 320 72H414V140H320C290 140 280 116 250 116H190C160 116 150 140 120 140H10Z', 'none', 0, 'l1') + pa('M10 72H120C150 72 160 96 190 96H250C280 96 290 72 320 72H414M10 140H120C150 140 160 116 190 116H250C280 116 290 140 320 140H414', S, 2.4);
    s += ar(30, 106, 66, 106, 'c1', 3) + ar(188, 106, 254, 106, 'c2', 3) + ar(336, 106, 372, 106, 'c1', 3);
    [[88, 24], [220, 58], [352, 24]].forEach(function (q, k) { s += bx(q[0] - 6, q[1], 12, (k === 1 ? 97 : 73) - q[1], 'l1') + pa('M' + (q[0] - 6) + ' ' + (k === 1 ? 96 : 72) + 'V12M' + (q[0] + 6) + ' ' + (k === 1 ? 96 : 72) + 'V12', S, 2); });
    s += tx(104, 32, 'high pressure', { c: 'c1' }) + tx(234, 70, 'low pressure', { c: 'c2', b: 1 }) + mt(64, 160, 'slow') + mb(220, 160, 'fast', 'c2') + mt(360, 160, 'slow');
    return [424, 168, s];
  };

  F.icewater = function () {
    var s = pa('M20 24L30 158H130L140 24', S, 2.4) + pa('M23 60L30 157H130L137 60Z', 'none', 0, 'l1'), k;
    [[44, 46], [76, 40], [106, 50], [60, 72], [94, 76]].forEach(function (p, i) { s += '<g transform="rotate(' + (i * 23 - 30) + ' ' + (p[0]) + ' ' + p[1] + ')">' + bx(p[0] - 13, p[1] - 13, 26, 26, '#dfeefa', '#5b8db0', 1.8, 4) + '</g>'; });
    s += pa('M62 176c-8 -10 8 -12 0 -16M82 176c-8 -10 8 -12 0 -16M102 176c-8 -10 8 -12 0 -16', 'c2', 2.2) + mt(82, 190, '2,000 cal in', 'c2');
    s += tx(160, 34, 'the ice: 200 g', { b: 1 }) + bx(160, 42, 240, 24, '#dfeefa', '#5b8db0', 1.8, 2) + bx(160, 42, 240 * 25 / 200, 24, 'c1', null, 0, 2) + tx(160, 84, 'melted: 2,000 ÷ 80 = ' + 2000 / 80 + ' g', { c: 'c1', b: 1 });
    s += tx(160, 118, 'All of the heat goes into melting.') + tx(160, 136, 'While ice is left, the water stays') + tx(160, 154, 'at 0 °C.', { b: 1, z: 15 });
    return [424, 196, s];
  };

  F.entropyflow = function () {
    var Q = 1200, s = bx(12, 34, 110, 84, 'l2', 'c2', 2, 8) + mb(67, 58, 'hot: 400 K', 'c2') + bx(212, 34, 110, 84, 'l1', 'c1', 2, 8) + mb(267, 58, 'cold: 300 K', 'c1') + ar(124, 76, 210, 76, 'c5', 6, { z: 15 }) + mb(166, 62, Q.toLocaleString('en-US') + ' J', 'c5');
    s += mt(67, 84, 'loses') + mb(67, 102, Q + ' ÷ 400 = ' + Q / 400) + mt(267, 84, 'gains') + mb(267, 102, Q + ' ÷ 300 = ' + Q / 300) + mt(67, 134, 'joules per kelvin', S) + mt(267, 134, 'joules per kelvin', S);
    s += tx(338, 58, 'together', { b: 1 }) + tx(338, 80, '4 − 3 = +1', { b: 1, c: 'c3', z: 15 }) + tx(338, 100, 'J per K') + mt(166, 160, 'heat ÷ temperature: joules per kelvin');
    return [424, 168, s];
  };

  F.rcrossp = function () {
    var X = function (x) { return 110 + x * 48; }, Y = function (y) { return 126 - y * 48; }, s = ar(X(-1.9), Y(0), X(2.2), Y(0), S, 1.8) + ar(X(0), Y(-0.8), X(0), Y(2.3), S, 1.8) + tx(X(2.25), Y(0) + 4, 'x', { i: 1 }) + tx(X(0) + 8, Y(2.2), 'y', { i: 1 });
    s += ar(X(0), Y(0), X(1), Y(1), 'c1', 3.2) + ar(X(1), Y(1), X(0), Y(2), 'c2', 3.2) + tx(X(0.85), Y(0.42), 'r = (1, 1)', { b: 1, c: 'c1' }) + tx(X(0.62), Y(1.6), 'p = (−1, 1)', { b: 1, c: 'c2' }) + arc(X(0), Y(0), 30, 0, 78, 'c3', 2.4, { head: 1 });
    s += outward(X(0), Y(0), 'c3', 10) + tx(262, 46, 'It goes around the origin') + tx(262, 62, 'counterclockwise.', { b: 1, c: 'c3' }) + tx(262, 92, 'x p_y − y p_x') + tx(262, 110, '= (1)(1) − (1)(−1) = 2', {}) + tx(262, 140, 'out of the page: + z', { b: 1, c: 'c3', z: 14 });
    return [430, 172, s];
  };

  F.equalareas = function () {
    var a = 128, e = 0.62, b = a * Math.sqrt(1 - e * e), X = 156, Y = 94, f = X + a * e, s = ov(X, Y, a, b * 0.82, 'none', S, 1.8), M0 = function (M) { var E = M, k; for (k = 0; k < 12; k++) E = M + e * Math.sin(E); return [X + a * Math.cos(E), Y - b * 0.82 * Math.sin(E)]; };
    var wedge = function (m1, m2, l, c) { var p = [[f, Y]], k; for (k = 0; k <= 24; k++) p.push(M0(m1 + (m2 - m1) * k / 24)); return pa(poly(p) + 'Z', c, 2, l); };
    s += wedge(-0.32, 0.32, 'l2', 'c2') + wedge(Math.PI - 0.32, Math.PI + 0.32, 'l1', 'c1') + ci(f, Y, 11, 'l5', 'c5', 2) + ci(M0(0.32)[0], M0(0.32)[1], 5, 'c2') + ci(M0(Math.PI + 0.32)[0], M0(Math.PI + 0.32)[1], 5, 'c1');
    s += mt(186, 48, 'near: fast', 'c2') + mt(92, 140, 'far: slow', 'c1') + tx(300, 52, 'the same time,') + tx(300, 68, 'the same area', { b: 1 }) + tx(300, 104, 'r × v stays the same:') + tx(300, 120, 'angular momentum', { b: 1, c: 'c3' });
    return [430, 176, s];
  };

  F.wrench = function () {
    var s = '', one = function (y, L, c, t) { return ln(60, y, 60 + L, y, S, 9) + ci(60, y, 17, 'fill', S, 5) + ci(60, y, 8, 'l5', 'c5', 2) + ar(56 + L, y - 40, 56 + L, y - 5, 'c2', 3) + tx(66 + L, y - 26, 'F', { b: 1, c: 'c2', z: 15 }) + ar(60, y + 22, 56 + L, y + 22, S, 1.6, { both: 1 }) + mt(60 + L / 2, y + 37, t); };
    s += one(48, 90, 'c1', 'r') + one(136, 180, 'c1', '2r') + tx(290, 48, 'torque = r × F', { b: 1, z: 15 }) + tx(290, 72, 'one arm, one torque') + tx(290, 120, 'twice the arm,') + tx(290, 136, 'twice the torque', { b: 1, c: 'c3' });
    return [420, 178, s];
  };

  F.coil = function () {
    var s = '', k, d = 'M20 74H40'; for (k = 0; k < 7; k++) d += 'c0 -34 22 -34 22 0c0 14 -10 14 -10 0'; s += pa(d + 'c0 -34 22 -34 22 0H160V140H98M84 140H20V74', 'c1', 2.6) + ln(84, 126, 84, 154, 'ink', 2.4) + ln(98, 132, 98, 148, 'ink', 5) + mt(91, 172, 'battery') + mb(90, 30, 'coil: L in henries', 'c1');
    var g = plot({ at: [222, 26, 180, 112], x: [0, 5], y: [0, 1.15], xl: 'time', yl: 'current' }); s += g.s + g.f(function () { return 1; }, 0, 5, S, 1.8, '5 4') + g.f(function (t) { return 1 - Math.exp(-t); }, 0, 5, 'c2', 3);
    s += tx(g.X(2.3), g.Y(0.62), 'with the coil', { c: 'c2', b: 1 }) + tx(g.X(2.3), g.Y(1.0) - 6, 'without it', { c: S }) + mt(312, 172, 'the coil holds the change back');
    return [420, 178, s];
  };

  F.wplus = function () {
    var s = mb(38, 18, 'proton', 'c2') + mb(260, 18, 'neutron', 'c1'), row = [['u', 48], ['d', 76], ['u', 104]];
    row.forEach(function (q, k) { var last = k === 2; s += ar(34, q[1], last ? 150 : 254, q[1], last ? 'c2' : S, 2.2) + ci(24, q[1], 11, q[0] === 'u' ? 'l2' : 'l1', q[0] === 'u' ? 'c2' : 'c1', 1.8) + mb(24, q[1] + 5, q[0]) + ci(266, q[1], 11, q[0] === 'u' && !last ? 'l2' : 'l1', q[0] === 'u' && !last ? 'c2' : 'c1', 1.8) + mb(266, q[1] + 5, last ? 'd' : q[0]); });
    s += ar(150, 104, 254, 104, 'c1', 2.2) + '<g transform="rotate(24 150 104)">' + pa(wave(150, 260, 104, 5, 16), 'c4', 2.4) + '</g>' + mb(188, 146, 'W^+', 'c4', 17) + ci(150, 104, 4, 'ink');
    s += ar(251, 149, 318, 132, 'c2', 2.2) + ar(251, 149, 318, 166, S, 2.2) + tx(324, 136, 'positron, +1', { b: 1, c: 'c2' }) + tx(324, 171, 'neutrino, 0', { c: S }) + tx(292, 70, '+2/3 → −1/3', { b: 1 }) + tx(292, 87, 'so +1 is carried off') + ln(276, 104, 288, 84, S, 1.2);
    return [424, 178, s];
  };

  F.bentbeam = function () {
    var s = '', R = 260, X = 150, Y = 300, k, t, P = function (r, a) { return [X + r * Math.sin(a * D), Y - r * Math.cos(a * D)]; }, band = function (r1, r2, l, c) { var p = []; for (k = -28; k <= 28; k += 2) p.push(P(r2, k)); for (k = 28; k >= -28; k -= 2) p.push(P(r1, k)); return pa(poly(p) + 'Z', c, 1.6, l); };
    s += band(R - 22, R, 'l1', 'c1') + band(R, R + 22, 'l2', 'c2'); for (k = -28; k <= 28; k += 7) { var a = P(R - 22, k), b = P(R + 22, k); s += ln(a[0], a[1], b[0], b[1], S, 1.4); }
    var u = [P(R + 34, -9), P(R + 34, -24), P(R + 34, 9), P(R + 34, 24)]; s += ar(u[0][0], u[0][1], u[1][0], u[1][1], 'c2', 2.6) + ar(u[2][0], u[2][1], u[3][0], u[3][1], 'c2', 2.6);
    var v = [P(R - 36, -22), P(R - 36, -6), P(R - 36, 22), P(R - 36, 6)]; s += ar(v[0][0], v[0][1], v[1][0], v[1][1], 'c1', 2.6) + ar(v[2][0], v[2][1], v[3][0], v[3][1], 'c1', 2.6);
    s += tx(294, 34, 'outside: stretched', { b: 1, c: 'c2' }) + tx(294, 50, 'tension') + tx(294, 128, 'inside: squeezed', { b: 1, c: 'c1' }) + tx(294, 144, 'compression') + tx(294, 88, 'the middle: no change', { c: S });
    return [430, 160, s];
  };

  F.eddy = function () {
    var s = bx(70, 10, 80, 26, 'l2', 'c2', 2, 4) + mt(110, 28, 'detector coil', null, 11.5), k;
    for (k = 0; k < 4; k++) { var x = 80 + k * 20; s += pa('M' + x + ' 38V' + 90, 'c4', 1.6, 'none', '5 4') + K.head(x, 96, Math.PI / 2, 'c4', 7); }
    s += ov(110, 120, 74, 24, 'l5', 'c5', 2.4) + pa('M' + (36) + ' 120V130A74 24 0 0 0 184 130V120', 'c5', 2.4, 'l5') + ov(110, 120, 74, 24, 'l5', 'c5', 2.4);
    [[52, 15], [32, 9]].forEach(function (r) { s += ov(110, 120, r[0], r[1], 'none', 'c1', 2.4) + K.head(110 + 4, 120 + r[1], 0, 'c1', 8) + K.head(110 - 4, 120 - r[1], Math.PI, 'c1', 8); });
    s += mt(110, 172, 'coin in the ground') + tx(214, 40, 'a changing magnetic field', { c: 'c4', b: 1 }) + tx(214, 56, 'goes into the metal') + tx(214, 92, 'loops of current start', { c: 'c1', b: 1 }) + tx(214, 108, 'in the coin') + tx(214, 144, 'their own field comes back') + tx(214, 160, 'to the detector: beep');
    return [424, 178, s];
  };

  F.snellout = function () {
    var X = 130, Y = 88, a = 30 * D, b = 45 * D, L = 84, s = bx(10, Y, 240, 84, 'l1') + ln(10, Y, 250, Y, 'c1', 2.4) + ln(X, 8, X, 170, S, 1.5, '5 4');
    s += ar(X - L * Math.sin(a), Y + L * Math.cos(a), X - 2, Y + 3, 'c2', 3) + ar(X, Y, X + L * Math.sin(b), Y - L * Math.cos(b), 'c2', 3) + arc(X, Y, 40, 240, 270, 'ink', 1.8) + arc(X, Y, 36, 90, 45, 'ink', 1.8) + tx(X - 27, Y + 66, '30°', { b: 1 }) + tx(X + 8, Y - 42, '45°', { b: 1 }) + tx(16, 24, 'vacuum') + tx(180, 160, 'material', {});
    s += tx(272, 36, 'n sin 30° = sin 45°', { b: 1 }) + tx(272, 66, 'n = ' + Math.sin(b).toFixed(3) + ' ÷ ' + Math.sin(a).toFixed(3)) + tx(272, 86, '= ' + (Math.sin(b) / Math.sin(a)).toFixed(2) + ' = √2', { b: 1, z: 15 }) + tx(272, 122, 'It bends away from the') + tx(272, 138, 'normal, so n is above 1.');
    return [430, 176, s];
  };

  F.sprinter = function () {
    var s = ln(6, 146, 414, 146, S, 2) + pa('M118 146L150 146L128 112Z', 'c5', 2.4, 'l5');
    s += ci(268, 46, 13, 'l1', 'c1', 2.2) + ln(256, 56, 204, 84, 'c1', 12) + ln(204, 84, 172, 104, 'c1', 8) + ln(172, 104, 134, 120, 'c1', 7) + ln(206, 86, 232, 112, 'c1', 8) + ln(232, 112, 206, 130, 'c1', 7) + ln(250, 60, 262, 96, 'c1', 6) + ln(262, 96, 284, 90, 'c1', 6) + ln(246, 62, 214, 58, 'c1', 6) + ln(214, 58, 200, 72, 'c1', 6);
    s += ar(118, 128, 34, 128, 'c2', 4) + ar(150, 134, 236, 134, 'c3', 4) + mb(74, 116, '1,080 N', 'c2') + mt(74, 166, 'on the block', 'c2') + mb(270, 138, '1,080 N', 'c3') + mt(200, 166, 'on the sprinter', 'c3');
    s += tx(300, 40, 'F = m a', { b: 1, z: 15 }) + tx(300, 60, '= 60 kg × 18 m/s^2') + tx(300, 78, '= ' + (60 * 18).toLocaleString('en-US') + ' N', { b: 1 });
    return [424, 174, s];
  };

  F.elastic = function () {
    var s = '', v1 = (9 - 6) / 15 * 5, v2 = 2 * 9 / 15 * 5, row = function (y, t, a, b, x1, x2) { return tx(4, y - 2, t, { b: 1 }) + ln(60, y + 24, 414, y + 24, S, 1.8) + ci(x1, y, 23, 'l1', 'c1', 2.2) + mb(x1, y + 5, '9 kg', 'c1') + bx(x2 - 20, y - 17, 40, 40, 'l2', 'c2', 2.2) + mb(x2, y + 8, '6 kg', 'c2') + (a ? ar(x1 + 26, y - 10, x1 + 26 + a * 12, y - 10, 'c1', 3) + tx(x1 + 28, y - 20, a + ' m/s', { c: 'c1', b: 1 }) : '') + (b ? ar(x2 + 24, y - 10, x2 + 24 + b * 12, y - 10, 'c2', 3) + tx(x2 + 28, y - 20, b + ' m/s', { c: 'c2', b: 1 }) : ''); };
    s += row(44, 'before', 5, 0, 100, 250) + row(116, 'after', v1, v2, 180, 280);
    s += mt(210, 164, 'momentum: 9 × 5 = 9 × ' + v1 + ' + 6 × ' + v2 + ' = ' + (9 * v1 + 6 * v2)) + mb(210, 181, 'block: ½ × 6 × 6^2 = ' + 0.5 * 6 * v2 * v2 + ' J', 'c2');
    return [420, 188, s];
  };

  F.gapwaves = function () {
    var s = '', k, one = function (x, gap, t) { var o = mb(x + 84, 16, t); for (k = 0; k < 5; k++) o += ln(x + 6 + k * 14, 30, x + 6 + k * 14, 150, 'c1', 2.4); o += bx(x + 74, 28, 8, 62 - gap / 2, 'ink') + bx(x + 74, 90 + gap / 2, 8, 62 - gap / 2, 'ink'); return o; };
    s += one(4, 12, 'narrow gap') + one(228, 74, 'wide gap');
    for (k = 1; k < 6; k++) s += arc(82, 90, k * 14, 82, -82, 'c1', 2.4);
    for (k = 1; k < 6; k++) { var X = 306 + k * 14, q = 37; s += pa('M' + (306 + k * 14 * 0.75) + ' ' + (90 - q - k * 6.5) + 'Q' + X + ' ' + (90 - q - k * 4) + ' ' + X + ' ' + (90 - q + 4) + 'V' + (90 + q - 4) + 'Q' + X + ' ' + (90 + q + k * 4) + ' ' + (306 + k * 14 * 0.75) + ' ' + (90 + q + k * 6.5), 'c1', 2.4); }
    s += mt(88, 172, 'spreads to all sides', 'c1') + mt(312, 172, 'mostly straight on');
    return [420, 178, s];
  };

  F.quarkmass = function () {
    var g = plot({ at: [84, 6, 250, 146], x: [1, 1e6], y: [0, 6], logx: 1, xt: [[1, '1'], [100, '100'], [10000, '10^4'], [1000000, '10^6']], xl: 'mass in MeV (each step is 10 times 10)' }), s = g.s;
    [['up', 2.2, 'c1'], ['down', 4.7, 'c1'], ['strange', 95, 'c3'], ['charm', 1270, 'c3'], ['bottom', 4180, 'c5'], ['top', 173000, 'c2']].forEach(function (q, k) { var y = 14 + k * 23; s += tx(76, y + 9, q[0], { a: 'e', b: q[0] === 'top', c: q[2] }) + bx(84, y - 2, g.X(q[1]) - 84, 15, q[2], null, 0, 2) + tx(g.X(q[1]) + 6, y + 10, q[1].toLocaleString('en-US'), { b: q[0] === 'top' }); });
    s += tx(346, 92, 'like a whole', { c: 'c2' }) + tx(346, 108, 'atom of', { c: 'c2' }) + tx(346, 124, 'tungsten', { c: 'c2' });
    return [430, 184, s];
  };

  F.oersted = function () {
    var s = '', X = 116, Y = 92, k; [34, 64].forEach(function (r) { s += ci(X, Y, r, 'none', 'c1', 1.6, '5 4'); });
    for (k = 0; k < 8; k++) { var a = k * 45 * D, x = X + 64 * Math.cos(a), y = Y - 64 * Math.sin(a), u = -Math.sin(a), v = -Math.cos(a); s += ci(x, y, 14, 'paper', S, 1.6) + pa('M' + (x + u * 11) + ' ' + (y + v * 11) + 'L' + (x + v * 3.4) + ' ' + (y - u * 3.4) + 'L' + (x - v * 3.4) + ' ' + (y + u * 3.4) + 'Z', 'none', 0, 'c2') + pa('M' + (x - u * 11) + ' ' + (y - v * 11) + 'L' + (x + v * 3.4) + ' ' + (y - u * 3.4) + 'L' + (x - v * 3.4) + ' ' + (y + u * 3.4) + 'Z', 'none', 0, S); }
    s += outward(X, Y, 'c5', 13) + arc(X, Y, 34, 20, 70, 'c1', 2.6, { head: 1 }) + tx(218, 40, 'the wire, seen from its end:', { b: 1 }) + tx(218, 57, 'the current comes out', { c: 'c5' }) + tx(218, 92, 'each compass needle turns') + tx(218, 108, 'along the circle') + tx(218, 142, 'switch it off, and they all') + tx(218, 158, 'point north again', {});
    return [420, 184, s];
  };

  F.rollrace = function () {
    var s = pa('M14 62L400 150H14Z', S, 2, 'fill'), m = 88 / 386, L = 318, u = 1 / Math.hypot(1, m), g = [['solid sphere', 2 / 5, 'c3', 'l3'], ['solid cylinder', 1 / 2, 'c1', 'l1'], ['hollow sphere', 2 / 3, 'c5', 'l5'], ['hollow cylinder', 1, 'c2', 'l2']];
    g.forEach(function (q, k) { var d = 60 + (L - 60) * ((1 / (1 + q[1])) / (1 / 1.4) - 0.6) / 0.4 , x = 14 + d * u, y = 62 + d * u * m, r = 14, cx = x + r * m * u, cy = y - r * u; s += ci(cx, cy, r, k < 2 ? q[3] : 'paper', q[2], k < 2 ? 2 : 5); s += mb(cx, cy + 5, k + 1, q[2], 14); });
    g.forEach(function (q, k) { s += tx(222, 14 + k * 16, (k + 1) + '  ' + q[0], { b: 1, c: q[2] }) + tx(342, 14 + k * 16, 'I = ' + ['2/5', '1/2', '2/3', '1'][k] + ' mr^2'); });
    s += tx(24, 140, 'after the same time') + mt(210, 170, 'mass near the axis is easy to turn, so more goes into speed');
    return [424, 176, s];
  };

  F.faradaycage = function () {
    var X = 250, Y = 90, r = 58, s = ci(X, Y, r, 'paper', 'c1', 7), k, e = [96, 90];
    s += ci(e[0], e[1], 11, 'l1', 'c1', 2) + mb(e[0], e[1] + 5, '−', 'c1', 16) + mt(e[0], 122, 'electron', 'c1');
    for (k = -2; k <= 2; k++) { s += mb(X + (r + 14) * Math.cos((180 + k * 17) * D), Y + 5 + (r + 14) * Math.sin((180 + k * 17) * D), '+', 'c2', 15) + mb(X + (r + 14) * Math.cos(k * 17 * D), Y + 5 + (r + 14) * Math.sin(k * 17 * D), '−', 'c1', 15); var y2 = Y + (r + 2) * Math.sin(k * 17 * D), x2 = X - (r + 24) * Math.cos(k * 17 * D); s += ar(x2, y2, e[0] + 16, e[1] + k * 5, S, 1.4); }
    s += mb(X, 86, 'E = 0', 'c3', 17) + mt(X, 104, 'inside') + tx(338, 60, 'charges in the', {}) + tx(338, 76, 'metal move until') + tx(338, 92, 'nothing pushes') + tx(338, 108, 'them any more') + mt(X, 172, 'metal shell');
    return [442, 178, s];
  };

  F.capseries = function () {
    var s = pa('M20 60H77M87 60H157M167 60H237M247 60H300V130H166M154 130H20V60', 'ink', 2) + ln(154, 116, 154, 144, 'ink', 2.4) + ln(166, 122, 166, 138, 'ink', 5);
    [[82, 2], [162, 3], [242, 4]].forEach(function (q) { s += cap(q[0], 60, 'c1') + mb(q[0], 34, q[1] + ' µF', 'c1') + mt(q[0] - 18, 54, '+', 'c2') + mt(q[0] + 18, 54, '−', 'c1') + mt(q[0], 92, 'V = Q/' + q[1], S); });
    s += mt(160, 164, 'the same charge Q on each') + tx(316, 44, 'the voltages add:') + tx(316, 66, '1/2 + 1/3 + 1/4') + tx(316, 84, '= 13/12') + tx(316, 112, 'turned over:') + tx(316, 134, '12/13 µF', { b: 1, z: 16 }) + tx(316, 154, 'less than any one', { c: S });
    return [430, 170, s];
  };

  F.photoelectric = function () {
    var g = plot({ at: [40, 12, 218, 130], x: [0, 12], y: [0, 5], xt: [0, 4, 8, 12], yt: [0, 2, 4], xl: 'frequency, 10^{14} Hz', yl: 'kinetic energy in eV', yw: 26 }), h = 0.41357, W = 2.1, s = g.s;
    s += g.f(function (f) { return Math.max(0, h * f - W); }, W / h, 12, 'c2', 3) + ln(40, g.Y(0), g.X(W / h), g.Y(0), 'c1', 4) + g.dot(W / h, 0, 'ink', 5) + tx(g.X(0.7), g.Y(0.35), 'no electrons', { c: 'c1', b: 1 }) + tx(g.X(5.2), g.Y(3.2), 'a straight line', { c: 'c2', b: 1, a: 'm' });
    s += tx(276, 42, 'Brighter light', { b: 1 }) + tx(276, 58, 'gives more electrons,') + tx(276, 74, 'but not faster ones.') + tx(276, 108, 'Each electron takes', {}) + tx(276, 124, 'one photon: h × f') + tx(276, 140, 'less the way out.');
    return [424, 180, s];
  };

  F.floatthird = function () {
    /* a cap of one third of the ball's volume: height h with h^2 (3r - h) / (4 r^3) = 1/3 */
    var r = 50, h = 0.774 * r, X = 116, Y = 70, w = Y + r - h, s = bx(8, w, 216, 168 - w, 'l1') + ci(X, Y, r, 'l5', 'c5', 2.4) + ln(8, w, 224, w, 'c1', 2);
    s += ar(X - 8, Y, X - 8, Y - 56, 'c1', 4) + ar(X + 8, Y, X + 8, Y + 56, 'c2', 4) + tx(X - 66, 22, 'buoyancy', { b: 1, c: 'c1', a: 'm' }) + tx(X + 20, Y + 72, 'gravity', { b: 1, c: 'c2' });
    s += tx(244, 44, 'It floats at rest, so the') + tx(244, 60, 'two forces are equal.') + tx(244, 88, 'ratio = 1', { b: 1, z: 16 }) + tx(244, 122, 'One third is about its') + tx(244, 138, 'density next to water.');
    return [424, 172, s];
  };
})(Figs.F, Figs.k);
