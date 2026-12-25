/* figs-earth-and-space.js: the pictures of the earth and space science questions. See figs.js. */
(function (F, K) {
  'use strict';
  var ln = K.ln, pa = K.pa, ci = K.ci, ov = K.ov, bx = K.bx, tx = K.tx, ar = K.ar, qa = K.qa, arc = K.arc, smooth = K.smooth, poly = K.poly, many = K.many, plot = K.plot, bars = K.bars, wave = K.wave;
  var M = { a: 'm' }, S = 'soft', D = Math.PI / 180, NIGHT = '#15212c', DAY = '#f7e6b4';

  F.eras = function () {
    var X = function (t) { return 12 + (540 - t) * 396 / 540; }, s = '';
    [['Paleozoic', 539, 252, 'fill', S], ['Mesozoic', 252, 66, 'l2', 'c2'], ['Cenozoic', 66, 0, 'fill', S]].forEach(function (q, k) { s += bx(X(q[1]), 36, X(q[2]) - X(q[1]), 38, q[3], q[4], k === 1 ? 2.6 : 1.4, 3) + tx((X(q[1]) + X(q[2])) / 2, 60, q[0], { a: 'm', b: k === 1, z: k === 2 ? 9.5 : 13.5 }); });
    [['Triassic', 252, 201], ['Jurassic', 201, 145], ['Cretaceous', 145, 66]].forEach(function (q) { s += bx(X(q[1]), 78, X(q[2]) - X(q[1]), 24, 'l2', 'paper', 1.5) + tx((X(q[1]) + X(q[2])) / 2, 94, q[0], { a: 'm', z: q[0] === 'Triassic' ? 9.5 : 10.5 }); });
    s += bx(X(230), 108, X(66) - X(230), 12, 'c3', null, 0, 6) + tx(X(230) - 8, 118, 'dinosaurs', { a: 'e', b: 1, c: 'c3' });
    [539, 252, 66].forEach(function (t) { s += ln(X(t), 28, X(t), 34, S, 1.4) + tx(X(t), 22, String(t), { a: t === 539 ? '' : 'm' }); }); s += tx(X(0), 22, 'today', { a: 'e' }) + tx(12, 142, 'million years ago', { c: S });
    return [420, 148, s];
  };

  F.bowen = function () {
    var s = '', L = [['Olivine', 1], ['Pyroxene'], ['Amphibole'], ['Biotite']];
    s += ar(26, 20, 26, 172, 'c1', 4, { z: 13 }) + tx(38, 18, 'hot magma', { b: 1, c: 'c2' }) + tx(38, 178, 'cooler', { b: 1, c: 'c1' });
    L.forEach(function (q, k) { var y = 26 + k * 27; s += bx(112 + k * 9, y, 96, 22, q[1] ? 'l2' : 'fill', q[1] ? 'c2' : S, q[1] ? 2.6 : 1.3, 5) + tx(160 + k * 9, y + 15.5, q[0], { a: 'm', b: q[1] }); });
    s += pa('M276 26h100l-18 103h-82z', S, 1.3, 'fill') + tx(320, 62, 'plagioclase', M) + tx(320, 78, 'feldspar', M) + tx(320, 100, 'calcium to', { a: 'm', z: 11, c: S }) + tx(320, 113, 'sodium', { a: 'm', z: 11, c: S });
    s += bx(150, 136, 200, 20, 'fill', S, 1.3, 5) + tx(250, 150.5, 'potassium feldspar, muscovite', { a: 'm', z: 11.5 }) + bx(190, 160, 120, 21, 'l1', 'c1', 2, 5) + tx(250, 175, 'Quartz: last', { a: 'm', b: 1 }) + tx(160, 16, 'first', { a: 'm', c: 'c2', b: 1 });
    return [420, 186, s];
  };

  F.gyre = function () {
    var s = bx(2, 2, 416, 182, 'l1', null, 0, 8);
    s += pa('M2 2H176C160 20 150 28 132 36C122 52 104 62 96 78C84 88 76 98 78 118C70 124 66 108 48 106C30 108 34 130 48 140C60 142 66 134 72 138C70 150 84 156 92 170L96 184H2z', S, 1.5, 'fill') + pa('M418 2H330C334 18 320 24 322 40C336 46 326 62 312 60C304 70 306 82 318 82C330 84 336 78 344 84C326 98 306 118 304 138C308 158 324 164 344 166C362 168 372 176 376 184H418z', S, 1.5, 'fill');
    s += tx(16, 34, 'North America', { c: S, z: 11.5 }) + tx(412, 40, 'Europe', { a: 'e', c: S, z: 11.5 }) + tx(412, 134, 'Africa', { a: 'e', c: S, z: 11.5 });
    s += qa(108, 108, 122, 62, 178, 50, 'c2', 5) + qa(186, 48, 240, 28, 286, 52, 'c2', 4) + qa(294, 66, 278, 96, 284, 126, 'c1', 4) + qa(280, 146, 200, 166, 116, 136, 'c2', 4);
    s += tx(148, 82, 'Gulf Stream', { b: 1, c: 'c2' }) + tx(232, 28, 'North Atlantic Current', { a: 'm', b: 1, c: 'c2', z: 11.5 }) + tx(272, 90, 'Canary', { a: 'e', b: 1, c: 'c1', z: 11.5 }) + tx(272, 103, 'Current', { a: 'e', b: 1, c: 'c1', z: 11.5 }) + tx(200, 176, 'North Equatorial Current', { a: 'm', b: 1, c: 'c2', z: 11.5 });
    s += ov(178, 118, 52, 20, 'l5', 'c5', 2.4) + tx(178, 115, 'Sargasso', { a: 'm', b: 1 }) + tx(178, 129, 'Sea', { a: 'm', b: 1 });
    return [420, 186, s];
  };

  F.water = function () {
    /* every square has an area in proportion to the share of the water */
    var k = 150 / Math.sqrt(96.5), sq = function (x, y, p, c) { var a = k * Math.sqrt(p); return bx(x, y - a, a, a, c); }, y = 164, s = '';
    s += sq(14, y, 96.5, 'c1') + tx(89, 84, 'oceans', { a: 'm', b: 1, c: 'paper', z: 15 }) + tx(89, 104, '96.5%', { a: 'm', b: 1, c: 'paper', z: 15 });
    s += sq(190, 58, 1.74, 'c4') + tx(222, 53, 'ice: 1.74%') + sq(190, 92, 1.69, 'c5') + tx(222, 87, 'groundwater: 1.69%') + sq(199, 118, 0.014, 'c3') + tx(222, 121, 'lakes and rivers: 0.014%') + sq(200, 146, 0.001, 'c2') + ci(200, 146, 9, 'none', 'c2', 1.6) + tx(222, 150, 'air: 0.001%', { b: 1, c: 'c2' });
    return [420, 172, s];
  };

  F.epicycle = function () {
    var X = 130, Y = 94, R = 58, r = 21, s = '', p = [], a = -28 * D, t;
    for (t = 0; t <= 360; t += 2) { var A = t * D; p.push([X + R * Math.cos(A) + r * Math.cos(A * 7 + 0.6), Y - R * Math.sin(A) - r * Math.sin(A * 7 + 0.6)]); }
    s += pa(poly(p), 'c2', 1.8) + ci(X, Y, R, 'none', S, 1.6, '6 5');
    s += ci(X - 7, Y + 2, 7, 'l1', 'c1', 2) + tx(X - 7, Y + 24, 'Earth', { a: 'm', b: 1, c: 'c1' });
    var cx = 326, cy = 92; s += arc(cx - 84, cy, 84, -48, 48, S, 1.8, { dash: '6 5', head: 1 }) + ci(cx, cy, 34, 'none', 'c2', 2) + ci(cx, cy, 2.5, S) + ci(cx + 34 * Math.cos(0.6), cy - 34 * Math.sin(0.6), 8, 'l2', 'c2', 2) + arc(cx, cy, 34, 100, 150, 'c2', 2, { head: 1 });
    s += tx(cx + 8, 26, 'small circle: the epicycle', { a: 'm', c: 'c2', b: 1 }) + tx(cx + 40, 74, 'planet') + tx(cx + 2, 160, 'large circle', { c: S }) + ln(cx - 1, 156, cx - 22, 150, S, 1.2) + tx(X, 184, 'the loops look like backward motion', { a: 'm', c: 'c2' });
    return [420, 190, s];
  };

  F.comet = function () {
    var s = '', X = 116, Y = 92, a = 170, e = 0.66, th;
    /* the orbit, with the Sun at a focus and the near point on the right */
    var P = function (t) { var r = a * (1 - e * e) / (1 + e * Math.cos(t * D)); return [X + r * Math.cos(t * D), Y - r * Math.sin(t * D)]; }, o = [];
    for (th = -118; th <= 118; th += 2) o.push(P(th));
    s += pa(poly(o), S, 1.5, 'none', '5 4') + ci(X, Y, 17, 'l5', 'c5', 2.4) + tx(X, Y + 4.5, 'Sun', { a: 'm', b: 1, z: 11 });
    var comet = function (t, L, w) { var p = P(t), u = [Math.cos(t * D), -Math.sin(t * D)], n = [-u[1], u[0]]; return pa('M' + K.r(p[0] + n[0] * 4) + ' ' + K.r(p[1] + n[1] * 4) + 'L' + K.r(p[0] + u[0] * L + n[0] * w) + ' ' + K.r(p[1] + u[1] * L + n[1] * w) + 'L' + K.r(p[0] + u[0] * L - n[0] * w) + ' ' + K.r(p[1] + u[1] * L - n[1] * w) + 'L' + K.r(p[0] - n[0] * 4) + ' ' + K.r(p[1] - n[1] * 4) + 'Z', 'none', 0, 'c1') + ci(p[0], p[1], 6, 'ink'); };
    s += comet(0, 78, 6) + comet(56, 34, 4) + comet(-56, 34, 4) + ci(342, Y, 13, 'l1', 'c1', 2.4) + tx(342, Y + 30, 'Earth', { a: 'm', b: 1, c: 'c1' });
    s += tx(214, 78, 'ion tail', { b: 1, c: 'c1' }) + tx(238, 30, 'the solar wind pushes it') + tx(238, 46, 'straight away from the Sun') + ar(X + 24, Y, X + 48, Y, 'c5', 2.4) + tx(238, 166, 'the comet’s path', { c: S }) + ln(234, 162, P(-74)[0] + 5, P(-74)[1] + 1, S, 1.2);
    return [420, 184, s];
  };

  F.geostrophic = function () {
    var s = '';
    [[24, '996'], [64, '1000'], [104, '1004'], [144, '1008']].forEach(function (q) { s += ln(56, q[0], 412, q[0], S, 1.4) + tx(50, q[0] + 4, q[1], { a: 'e', z: 11, c: S }); });
    s += tx(64, 16, 'low pressure', { b: 1, c: 'c1' }) + tx(64, 160, 'high pressure', { b: 1, c: 'c2' });
    s += ar(186, 84, 186, 30, 'c2', 4.4) + ar(186, 84, 186, 138, 'c4', 4.4) + ar(186, 84, 304, 84, 'c3', 5.4, { z: 14 }) + ci(186, 84, 8, 'paper', 'ink', 2);
    s += tx(176, 48, 'pressure gradient', { a: 'e', c: 'c2', b: 1, z: 11.5 }) + tx(196, 126, 'Coriolis effect', { c: 'c4', b: 1 }) + tx(314, 82, 'wind', { c: 'c3', b: 1, z: 14 }) + tx(314, 97, 'along the isobars', { z: 11 }) + tx(412, 178, 'isobars (millibars), Northern Hemisphere', { a: 'e', c: S, z: 11.5 });
    return [420, 184, s];
  };

  F.terminator = function () {
    var s = '', X = 170, Y = 88, R = 76;
    s += ci(X, Y, R, NIGHT) + pa('M' + X + ' ' + (Y - R) + 'A' + R + ' ' + R + ' 0 0 1 ' + X + ' ' + (Y + R) + 'A18 ' + R + ' 0 0 1 ' + X + ' ' + (Y - R) + 'Z', 'none', 0, DAY) + ci(X, Y, R, 'none', S, 2);
    s += pa('M' + X + ' ' + (Y - R) + 'A18 ' + R + ' 0 0 0 ' + X + ' ' + (Y + R), 'c2', 3.4);
    [[166, 44, 7], [168, 78, 9], [170, 116, 7], [204, 62, 9], [214, 106, 8], [188, 136, 6], [226, 84, 4]].forEach(function (c) { s += ci(c[0], c[1], c[2], 'none', '#6b7a88', 1.6) + pa('M' + (c[0] + c[2] * 0.6) + ' ' + (c[1] - c[2] * 0.8) + 'a' + c[2] + ' ' + c[2] + ' 0 0 1 0 ' + c[2] * 1.6 + (c[0] < 172 ? 'q' + -c[2] * 1.1 + ' ' + -c[2] * 0.8 + ' 0 ' + -c[2] * 1.6 : 'q' + -c[2] * 0.3 + ' ' + -c[2] * 0.8 + ' 0 ' + -c[2] * 1.6) + 'z', 'none', 0, '#6b7a88'); });
    s += [40, 88, 136].map(function (y) { return ar(404, y, 262, y, 'c5', 2.6); }).join('') + tx(334, 80, 'sunlight', { a: 'm', b: 1, c: 'c5' });
    s += tx(6, 22, 'terminator', { b: 1, c: 'c2' }) + ln(74, 20, 156, 40, 'c2', 1.5) + tx(6, 38, 'long shadows', { z: 11.5 }) + tx(120, 92, 'night', { a: 'm', c: '#ffffff', b: 1 });
    return [420, 172, s];
  };

  F.layers = function () {
    var s = '', c = [['l3', 'c3'], ['l5', 'c5'], ['fill', S], ['l2', 'c2'], ['l1', 'c1']], X = 24, W = 206;
    c.forEach(function (q, k) { var y = 20 + k * 30, low = k === 4 ? 'L' + (X + W) + ' 170H' + X + 'Z' : 'L' + (X + W) + ' ' + (y + 32) + 'H' + X + 'Z'; s += pa(wave(X, X + W, y, 2, 66, k) + low, q[1], 1.6, q[0]); });
    c.forEach(function (q, k) { s += tx(X + W / 2, 40 + k * 30, String(5 - k), { a: 'm', b: 1, z: 15 }); });
    s += tx(246, 40, 'youngest: laid down last', { b: 1, c: 'c3' }) + tx(246, 160, 'oldest: laid down first', { b: 1, c: 'c1' }) + ar(272, 144, 272, 54, S, 2.6) + tx(282, 103, 'time') + many(7, function (k) { return ci(X + 14 + k * 30, 5 + (k % 3) * 3, 2, 'c3'); });
    return [420, 174, s];
  };

  F.ekman = function () {
    /* a block of sea seen from above and in front: a turn to the right, seen from above, comes toward us */
    var s = '', X = 176, y0 = 30, k, a, L, tips = [], P = function (deg, len, y) { return [X + len * Math.cos(deg * D), y - len * 0.42 * Math.sin(deg * D)]; };
    s += pa('M26 44L70 14H330L286 44Z', 'c1', 1.6, 'l1') + pa('M26 44H286V184H26zM286 44L330 14V154L286 184z', 'c1', 1.2, 'l1') + ln(X, y0, X, 182, S, 1.6, '4 4');
    for (k = 8; k >= 0; k--) { a = -15 - k * 24; L = 104 * Math.exp(-0.2 * k); var y = y0 + k * 17, q = P(a, L, y); tips.push(q); s += ar(X, y, q[0], q[1], k ? 'c1' : 'c2', 4.6 - k * 0.3, { z: 10 - k * 0.5 }); }
    s += pa(smooth(tips), S, 1.4, 'none', '3 3');
    var w = P(30, 118, 38); s += ar(2 * X - w[0] - 12, 2 * 38 - w[1] - 12, X - 14, 24, 'c3', 4.4) + tx(92, 60, 'wind', { b: 1, c: 'c3' });
    s += tx(340, 28, 'top layer:', { b: 1, c: 'c2' }) + tx(340, 43, '45° right') + tx(340, 58, 'of the wind') + tx(340, 96, 'each layer', { b: 1, c: 'c1' }) + tx(340, 111, 'turns more') + tx(340, 126, 'and slows') + tx(350, 170, 'deeper', { c: S }) + ar(342, 138, 342, 178, S, 1.8);
    return [420, 188, s];
  };

  F.triplealpha = function () {
    var s = '', y = 72, r = 9;
    s += K.nucleus(34, y, 2, 2, r) + tx(66, y + 6, '+', { a: 'm', z: 18 }) + K.nucleus(98, y, 2, 2, r) + ar(126, y, 154, y, S, 2.4) + K.nucleus(182, y, 4, 4, r) + tx(222, y + 6, '+', { a: 'm', z: 18 }) + K.nucleus(254, y, 2, 2, r) + ar(282, y, 312, y, S, 2.4) + K.nucleus(362, y, 6, 6, r);
    s += tx(34, 122, 'He-4', M) + tx(98, 122, 'He-4', M) + tx(184, 122, 'Be-8', { a: 'm', b: 1 }) + tx(184, 138, 'falls apart fast', { a: 'm', z: 11, c: S }) + tx(254, 122, 'He-4', M) + tx(362, 122, 'carbon-12', { a: 'm', b: 1, c: 'c2' }) + tx(362, 138, '6 protons, 6 neutrons', { a: 'm', z: 11 });
    s += ci(120, 158, 6, 'l2', 'c2', 1.4) + tx(130, 162, 'proton') + ci(190, 158, 6, 'l1', 'c1', 1.4) + tx(200, 162, 'neutron');
    return [420, 170, s];
  };

  /* a ball lit from one side: a = direction of the light in degrees */
  function lit(x, y, r, a) { return ci(x, y, r, NIGHT) + pa(K.arcd(x, y, r, a - 90, a + 90) + 'Z', 'none', 0, DAY) + ci(x, y, r, 'none', S, 1.2); }
  F.phases = function () {
    var s = '', X = 122, Y = 94, R = 64;
    s += [30, 94, 158].map(function (y) { return ar(410, y, 348, y, 'c5', 2.4); }).join('') + tx(380, 62, 'sunlight', { a: 'm', b: 1, c: 'c5' });
    s += ci(X, Y, R, 'none', S, 1.4, '5 4') + lit(X, Y, 17, 0) + tx(X, Y + 32, 'Earth', { a: 'm', b: 1 });
    [[0, 'new', 16, 4, ''], [90, 'first quarter', 0, -16, 'm'], [180, 'full', -16, 4, 'e'], [270, 'third quarter', 0, 25, 'm']].forEach(function (q) { var x = X + R * Math.cos(q[0] * D), y = Y - R * Math.sin(q[0] * D), hot = q[0] === 90; if (q[0] === 270) { s += lit(x, y, 9, 0) + tx(x + 16, y + 14, q[1], { c: S, z: 11.5 }); return; } s += lit(x, y, hot ? 11 : 9, 0) + tx(x + q[2], y + q[3], q[1], { a: q[4], b: hot, c: hot ? 'c2' : S, z: hot ? 13 : 11.5 }); });
    s += ln(X, Y - 20, X, Y - R + 13, 'c2', 1.8, '4 3') + arc(X, Y, R + 14, 14, 62, 'c1', 1.8, { head: 1 });
    s += lit(282, 62, 26, 0) + tx(282, 112, 'what we see:', { a: 'm' }) + tx(282, 128, 'half lit', { a: 'm', b: 1, c: 'c2' });
    return [420, 184, s];
  };

  F.clathrate = function () {
    /* a regular dodecahedron, seen a little from the side */
    var g = (1 + Math.sqrt(5)) / 2, V = [], s = '', i, j, X = 124, Y = 90, R = 45;
    [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { [-1, 1].forEach(function (c) { V.push([a, b, c]); }); V.push([0, a / g, b * g], [a / g, b * g, 0], [a * g, 0, b / g]); }); });
    var ry = 0.5, rx = 0.34, P = V.map(function (v) { var x = v[0] * Math.cos(ry) + v[2] * Math.sin(ry), z = -v[0] * Math.sin(ry) + v[2] * Math.cos(ry), y = v[1] * Math.cos(rx) - z * Math.sin(rx); z = v[1] * Math.sin(rx) + z * Math.cos(rx); return [X + x * R, Y - y * R, z]; });
    var E = [];
    for (i = 0; i < 20; i++) for (j = i + 1; j < 20; j++) if (Math.abs(Math.hypot(V[i][0] - V[j][0], V[i][1] - V[j][1], V[i][2] - V[j][2]) - 2 / g) < 0.01) E.push([i, j, P[i][2] + P[j][2]]);
    E.sort(function (a, b) { return a[2] - b[2]; });
    E.filter(function (e) { return e[2] < 0; }).forEach(function (e) { s += ln(P[e[0]][0], P[e[0]][1], P[e[1]][0], P[e[1]][1], 'grid', 2); });
    P.forEach(function (p) { if (p[2] < 0) s += ci(p[0], p[1], 4.5, 'l1', 'c1', 1.2); });
    s += [[-17, -15], [17, -15], [-15, 17], [17, 14]].map(function (q) { return ln(X, Y, X + q[0], Y + q[1], 'ink', 3) + ci(X + q[0], Y + q[1], 7, 'paper', 'ink', 1.6); }).join('') + ci(X, Y, 13, 'c5') + tx(X, Y + 5, 'C', { a: 'm', b: 1, c: 'paper', z: 14 });
    E.filter(function (e) { return e[2] >= 0; }).forEach(function (e) { s += ln(P[e[0]][0], P[e[0]][1], P[e[1]][0], P[e[1]][1], 'c1', 2.2); });
    P.forEach(function (p) { if (p[2] >= 0) s += ci(p[0], p[1], 6, 'c1', 'paper', 1.2); });
    var near = P.filter(function (p) { return p[2] >= 0 && p[1] < 70; }).sort(function (a, b) { return b[0] - a[0]; })[0];
    s += tx(252, 50, 'the cage: 20 water', { b: 1, c: 'c1' }) + tx(252, 66, 'molecules, joined by') + tx(252, 81, 'hydrogen bonds') + ln(248, 46, near[0] + 7, near[1] - 1, 'c1', 1.3) + tx(252, 118, 'inside: methane, CH_4', { b: 1, c: 'c5' }) + ln(248, 114, 142, 96, 'c5', 1.3) + tx(252, 146, 'warm water melts the') + tx(252, 161, 'cage and frees the gas');
    return [420, 180, s];
  };

  F.subduct = function () {
    var s = bx(4, 34, 412, 26, 'l1') + bx(4, 60, 412, 122, 'l5');
    s += pa('M4 60H196C226 62 252 92 286 160L262 176C232 124 210 98 184 96H4z', 'c1', 2, 'fill') + pa('M414 60H228C212 60 208 60 204 62C222 70 230 78 238 84H414z', 'c2', 2, 'l2');
    s += pa('M306 60l16 -26l16 26z', 'c2', 2, 'l2') + ln(322, 34, 322, 22, 'c2', 3) + pa('M300 130c-6 -12 12 -20 6 -34c4 -8 14 -8 16 -14', 'c2', 3, 'none', '3 4');
    s += tx(12, 82, 'older plate:', { b: 1, c: 'c1' }) + tx(94, 82, 'cold, thick, dense', { z: 11.5 }) + tx(264, 77, 'younger plate: warm, thin', { b: 1, c: 'c2', z: 11.5 }) + ar(60, 108, 118, 108, 'c1', 3) + ar(238, 122, 258, 158, 'c1', 3.4) + ar(388, 100, 344, 100, 'c2', 3) + tx(12, 51, 'ocean', { c: 'c1' }) + tx(20, 160, 'mantle', { c: S }) + tx(228, 170, 'sinks', { a: 'e', b: 1, c: 'c1' });
    return [420, 184, s];
  };

  F.sun = function () {
    var s = '', X = 24, Y = 180, w = function (r, l, c) { return pa('M' + X + ' ' + Y + 'V' + (Y - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (X + r) + ' ' + Y + 'Z', c || S, 1.2, l); };
    s += w(172, 'l5', 'c5') + w(122, 'l6', 'c6') + w(114, 'l2', 'c2') + w(106, 'l5', 'c5') + w(76, 'l2', 'c5') + w(30, 'c5');
    [45, 68].forEach(function (q) { var a = q * D, r1 = 161, r2 = q === 68 ? 188 : 194; s += ar(X + r1 * Math.cos(a), Y - r1 * Math.sin(a), X + r2 * Math.cos(a), Y - r2 * Math.sin(a), 'c2', 2.8); });
    s += tx(X + 101, Y - 101, 'corona', { a: 'm', b: 1, r: 45 });
    s += tx(X + 14, Y - 9, 'core', { a: 'm', z: 10, b: 1, c: 'paper' });
    s += tx(236, 24, 'solar wind: leaves the corona', { b: 1, c: 'c2' }) + tx(236, 40, 'at over a million kelvins') + ln(232, 24, X + 199 * Math.cos(46 * D), Y - 199 * Math.sin(46 * D), 'c2', 1.3);
    [[86, 'corona: outermost', 146, 24], [108, 'chromosphere', 118, 20], [130, 'photosphere: what we see', 110, 14], [152, 'convective zone', 92, 9], [174, 'radiative zone', 52, 5]].forEach(function (q, k) { var a = q[3] * D; s += tx(236, q[0], q[1], { b: !k }) + ln(232, q[0] - 4, X + q[2] * Math.cos(a), Y - q[2] * Math.sin(a), S, 1.1) + ci(X + q[2] * Math.cos(a), Y - q[2] * Math.sin(a), 2, 'ink'); });
    return [420, 184, s];
  };

  F.moonrise = function () {
    var X = function (h) { return 116 + h * 292 / 30; }, s = '';
    s += bx(X(0), 20, X(6) - X(0), 126, 'fill') + bx(X(6), 20, X(18) - X(6), 126, 'l5') + bx(X(18), 20, X(30) - X(18), 126, 'fill');
    [[0, 'midnight'], [6, 'sunrise'], [12, 'noon'], [18, 'sunset'], [24, 'midnight'], [30, '']].forEach(function (q) { s += ln(X(q[0]), 20, X(q[0]), 146, 'grid', 1.2) + tx(X(q[0]), 14, q[1], { a: q[0] ? 'm' : 'm', z: 11 }); });
    [['new', 6, 'fill'], ['first quarter', 12, 'c2'], ['full', 18, 'c1'], ['third quarter', 0, 'c1']].forEach(function (q, k) {
      var y = 40 + k * 29, hot = k === 1; s += tx(108, y + 4.5, q[0], { a: 'e', b: hot, c: hot ? 'c2' : 'ink' }) + bx(X(q[1]), y - 8, X(12) - X(0), 16, hot ? 'l2' : 'l1', hot ? 'c2' : 'c1', hot ? 2.4 : 1.5, 8) + ar(X(q[1]) + 1, y + 7, X(q[1]) + 1, y - 13, hot ? 'c2' : 'c1', 2.4) + tx((X(q[1]) + X(q[1] + 12)) / 2, y + 4, hot ? 'noon to midnight' : 'up', { a: 'm', z: 11 });
    });
    s += tx(X(0), 164, 'each arrow: the Moon rises', { c: S }) ;
    return [420, 170, s];
  };

  F.density = function () { return [420, 176, bars([['Mercury', 5.43, '5.43', 'c1'], ['Venus', 5.24, '5.24', 'c1'], ['Earth', 5.51, '5.51', 'c2', 1], ['Mars', 3.93, '3.93', 'c1'], ['Jupiter', 1.33, '1.33', 'c5'], ['Saturn', 0.69, '0.69: would float', 'c5'], ['Uranus', 1.27, '1.27', 'c5'], ['Neptune', 1.64, '1.64', 'c5']], { left: 72, top: 3, gap: 21.5, h: 15, right: 50 })]; };

  F.lakeeffect = function () {
    var s = '', y = 146;
    s += pa('M4 ' + y + 'H120C126 ' + (y + 8) + ' 128 ' + (y + 26) + ' 136 ' + (y + 34) + 'H262C270 ' + (y + 26) + ' 272 ' + (y + 8) + ' 280 ' + y + 'L330 ' + (y - 14) + 'L416 ' + (y - 22) + 'V184H4z', S, 1.6, 'fill') + pa('M121 ' + (y + 1) + 'H279C272 ' + (y + 8) + ' 270 ' + (y + 26) + ' 262 ' + (y + 33) + 'H136C128 ' + (y + 26) + ' 126 ' + (y + 8) + ' 121 ' + (y + 1) + 'z', 'none', 0, 'l1');
    s += tx(200, y + 22, 'warm lake', { a: 'm', b: 1, c: 'c1' }) + ar(12, 112, 112, 112, 'c1', 4.4) + tx(8, 84, 'cold, dry air', { b: 1, c: 'c1' }) + tx(8, 100, 'from Canada') + [150, 178, 206, 234].map(function (x, k) { return ar(x, 140, x + 14, 104 - k * 9, 'c2', 2.6); }).join('') + tx(140, 58, 'picks up heat', { c: 'c2', b: 1 }) + tx(140, 73, 'and moisture', { c: 'c2', b: 1 });
    s += pa('M256 74c-16 0 -18 -24 0 -24c2 -20 32 -24 40 -8c12 -14 40 -10 42 8c22 -6 34 22 12 26z', S, 1.8, 'fill') + many(21, function (k) { return ci(270 + (k % 7) * 14 + (Math.floor(k / 7) % 2) * 6, 88 + Math.floor(k / 7) * 13, 2.4, 'c1'); }) + tx(302, 26, 'rises, cools, snows', { a: 'm', b: 1 }) + tx(12, 170, 'northwest', { c: S }) + tx(408, 170, 'southeast', { a: 'e', c: S });
    return [420, 186, s];
  };

  F.strike = function () {
    /* a bed that dips 30 degrees to the right, and still water lying against it */
    var t = Math.tan(30 * D), P = function (x, y, z) { return [114 + 44 * x + 22 * y, 96 - 44 * z - 15.4 * y]; }, W = 2.4, s = '', Q = function (a) { return poly(a.map(function (p) { return P(p[0], p[1], p[2]); })); };
    s += pa(Q([[-1.6, 0, 1.6 * t], [-1.6, W, 1.6 * t], [2.4, W, -2.4 * t], [2.4, 0, -2.4 * t]]) + 'Z', 'c5', 1.8, 'l5') + pa(Q([[-1.6, 0, 1.6 * t], [2.4, 0, -2.4 * t], [2.4, 0, -2.4 * t - 0.42], [-1.6, 0, 1.6 * t - 0.42]]) + 'Z', 'c5', 1.8, 'fill');
    s += pa(Q([[0, 0, 0], [0, W, 0], [2.4, W, 0], [2.4, W, -2.4 * t], [2.4, 0, -2.4 * t]]) + 'Z', 'none', 0, 'l1').replace('<path', '<path opacity="0.62"') + pa(Q([[0, W, 0], [2.4, W, 0], [2.4, 0, 0], [0, 0, 0]]), 'c1', 1.3) + pa(Q([[2.4, 0, 0], [2.4, 0, -2.4 * t], [2.4, W, -2.4 * t], [2.4, W, 0]]), 'c1', 1.3);
    var a = P(0, 0, 0), b = P(0, W, 0), m = P(0, 1.2, 0), e = P(1.95, 1.2, -1.95 * t);
    s += pa(Q([[0, 1.54, 0], [0.32, 1.54, -0.32 * t], [0.32, 1.2, -0.32 * t]]), 'ink', 1.8) + ln(a[0], a[1], b[0], b[1], 'c1', 5) + ar(m[0], m[1], e[0], e[1], 'c2', 5, { z: 13 });
    s += tx(b[0] + 4, 26, 'strike: a level line, like', { b: 1, c: 'c1' }) + tx(b[0] + 4, 42, 'the edge of still water', { b: 1, c: 'c1' }) + tx(296, 116, 'dip: straight', { b: 1, c: 'c2' }) + tx(296, 132, 'down the slope', { b: 1, c: 'c2' }) + tx(296, 160, 'always 90° apart', { b: 1 }) + tx(20, 126, 'a tilted bed', { c: S }) + tx(270, 84, 'water', { a: 'm', c: 'c1' }).replace('x="270"', 'x="' + K.r(P(2.4, W / 2, 0)[0] - 34) + '"').replace('y="84"', 'y="' + K.r(P(2.4, W / 2, 0)[1] + 4) + '"');
    return [420, 186, s];
  };

  F.barycenter = function () {
    var k = 112, x1 = 40, xc = x1 + 2 * k, x2 = xc + 2 / 3 * k, y = 72, s = '';
    s += ln(x1, y, x2, y, 'ink', 3) + pa('M' + xc + ' ' + (y + 3) + 'l-14 26h28z', S, 1.8, 'fill') + ci(x1, y, 14, 'l5', 'c5', 2.2) + ci(x2, y, 14 * Math.pow(3, 1 / 3) * 1.12, 'l2', 'c2', 2.2) + tx(x1, y + 5, '1', { a: 'm', b: 1, z: 15 }) + tx(x2, y + 5, '3', { a: 'm', b: 1, z: 15 });
    s += ar(x1, 34, xc, 34, 'c5', 2.2, { both: 1 }) + tx((x1 + xc) / 2, 26, '2 AU', { a: 'm', b: 1, c: 'c5' }) + ar(xc, 34, x2, 34, 'c2', 2.2, { both: 1 }) + tx((xc + x2) / 2, 26, '2/3 AU', { a: 'm', b: 1, c: 'c2' }) + tx(xc, 118, 'centre of mass', M) + tx(360, 76, '', M);
    s += ar(x1, 136, x2, 136, 'ink', 2.2, { both: 1 }) + tx((x1 + x2) / 2, 154, '2 + 2/3 = 8/3 AU', { a: 'm', b: 1 }) + tx(x1 - 14, 100, 'mass 1', {}) + tx(x2 + 24, 77, 'mass 3');
    return [420, 162, s];
  };

  F.cepheid = function () {
    var s = '', g = plot({ at: [262, 10, 146, 122], x: [2, 50], y: [500, 20000], logx: true, logy: true, xt: [3, 10, 30], yt: [[1000, '1,000'], [10000, '10,000']], xl: 'period (days)', yl: 'brightness (Suns)', yw: 44 }), p = [], x;
    for (x = 0; x <= 2.5; x += 0.01) { var f = x % 1, v = f < 0.28 ? f / 0.28 : 1 - (f - 0.28) / 0.72; p.push([14 + x * 72, 92 - 46 * v]); }
    s += pa(poly(p), 'c1', 2.8) + ar(14 + 0.28 * 72, 30, 14 + 1.28 * 72, 30, 'c2', 2.2, { both: 1 }) + tx(14 + 0.78 * 72, 22, 'one pulse', { a: 'm', b: 1, c: 'c2' }) + tx(104, 116, '1. Time the pulse', { a: 'm', b: 1 }) + tx(104, 132, 'as seen from Earth', { a: 'm', c: S, z: 11.5 });
    s += g.s + g.p([[2.2, 820], [45, 14600]], 'c1', 2.8) + g.dot(3, 1100, 'c1') + g.dot(10, 3500, 'c1') + g.dot(30, 10000, 'c1') + tx(14, 160, '2. Read off the true brightness', { b: 1 });
    s += tx(14, 177, '3. Compare with how bright it looks', { b: 1 });
    return [420, 184, s];
  };

  F.invsq5 = function () { return [420, 190, K.spread(5, ['Earth', '1 square']) + tx(8, 20, 'Spread over 25 squares:') + tx(8, 36, '1,000 ÷ 25 = 40', { b: 1, c: 'c2' }) + tx(412, 14, 'Jupiter: 5 times as far', { a: 'e', b: 1 })]; };

  F.solarscale = function () {
    var X = function (d) { return 22 + Math.log(d / 0.5) / Math.LN10 * 71; }, s = '', y = 74;
    s += bx(X(30), y - 16, X(50) - X(30), 32, 'c2') + bx(X(2000), y - 26, X(100000) - X(2000), 52, 'l1', 'c1', 1.8, 8) + ln(8, y, 412, y, S, 2) + ci(12, y, 9, 'l5', 'c5', 2);
    [[1, '1'], [10, '10'], [100, '100'], [1000, '1,000'], [10000, '10,000'], [100000, '100,000']].forEach(function (q) { s += ln(X(q[0]), y - 5, X(q[0]), y + 5, S, 1.6) + tx(X(q[0]), 122, q[1], { a: 'm', z: 11 }); });
    s += [[1, 'Earth'], [5.2, 'Jupiter'], [30, 'Neptune']].map(function (q, k) { return ci(X(q[0]), y, 5, 'c1', 'paper', 1.2) + tx(X(q[0]) + (k === 2 ? 4 : 0), y + 27, q[1], { a: 'm', z: 11.5 }); }).join('');
    s += tx(X(39), 34, 'Kuiper belt', { a: 'm', b: 1, c: 'c2' }) + tx(X(39), 49, 'short-period comets', { a: 'm', z: 11 }) + tx(X(14142), 22, 'Oort cloud', { a: 'm', b: 1, c: 'c1' }) + tx(X(14142), 37, 'long-period comets', { a: 'm', z: 11 }) + tx(12, 58, 'Sun', { a: 'm', z: 11 }) + tx(210, 141, 'distance from the Sun (AU)', { a: 'm' });
    return [420, 148, s];
  };

  F.wien = function () {
    var B = function (T) { return function (nm) { var x = 14387769 / (nm * T); return Math.pow(nm, -5) / (Math.exp(x) - 1); }; }, norm = function (T) { var f = B(T), m = f(2897772 / T); return function (nm) { return f(nm) / m; }; };
    var g = plot({ at: [16, 26, 390, 104], x: [200, 3000], y: [0, 1.06], xt: [[500, '500'], [1000, '1,000'], [1500, '1,500'], [2000, '2,000'], [2500, '2,500']], xl: 'wavelength (nm)', grid: false }), s = '';
    ['#6a3fd0', '#2f6fe0', '#2f9e44', '#e0b400', '#ee7a1a', '#d42a2a'].forEach(function (c, k) { s += bx(g.X(400 + k * 50), 26, g.X(450 + k * 50) - g.X(400 + k * 50) + 0.4, 104, c).replace('<rect', '<rect opacity="0.42"'); });
    s += g.s + g.f(norm(5800), 200, 3000, S, 1.8, '5 4', 160) + g.f(norm(2500), 300, 3000, 'c2', 3.2, null, 160) + g.dot(1159, 1, 'c2', 5.5) + tx(g.X(1159) + 10, 21, '2,500 K star: peak at 1,160 nm, infrared', { b: 1, c: 'c2', z: 11.5 }) + tx(g.X(560), 18, 'visible', { a: 'm' }) + tx(g.X(1420), g.Y(0.24), 'the Sun, 5,800 K', { c: S, z: 11.5 });
    return [420, 166, s];
  };

  F.annular = function () {
    var s = '', y = 72, R = 46;
    s += ci(104, y, R + 20, '#cfe1f1') + ci(104, y, R + 9, '#eaf2f9') + ci(104, y, R * 1.05, NIGHT) + ci(314, y, R, '#e2a72e') + ci(314, y, R * 0.92, NIGHT);
    s += tx(104, y + 5, 'Moon', { a: 'm', c: '#ffffff', b: 1 }) + tx(314, y + 5, 'Moon', { a: 'm', c: '#ffffff', b: 1 }) + ln(210, 12, 210, 176, 'grid', 1.2);
    s += tx(104, 156, 'Moon near: covers it all', M) + tx(104, 172, 'total eclipse', { a: 'm', b: 1 }) + tx(314, 156, 'Moon far: looks smaller', M) + tx(314, 172, 'annular eclipse', { a: 'm', b: 1, c: 'c2' }) + tx(368, 30, 'a ring of', { c: 'c5', z: 11 }) + tx(368, 43, 'Sun left', { c: 'c5', z: 11 });
    return [420, 178, s];
  };

  F.milank = function () {
    var s = ln(140, 10, 140, 168, 'grid', 1.2) + ln(280, 10, 280, 168, 'grid', 1.2), earth = function (x, y, r, a, c) { var u = [Math.sin(a * D), -Math.cos(a * D)]; return ln(x - u[0] * (r + 13), y - u[1] * (r + 13), x + u[0] * (r + 13), y + u[1] * (r + 13), c || 'ink', 2.6) + ci(x, y, r, 'l1', 'c1', 2) + ov(x, y, r, r * 0.3, 'none', 'c1', 1.3, a); };
    s += ov(70, 78, 44, 44, 'none', S, 1.6, 0, '5 4') + ov(70, 78, 54, 36, 'none', 'c1', 2.4) + ci(60, 78, 7, 'l5', 'c5', 2);
    s += earth(210, 78, 25, 23.4, 'c2') + ln(210, 28, 210, 128, S, 1.4, '4 4') + arc(210, 78, 50, 65.5, 90, 'c2', 2) + tx(212, 22, '22 to 24.5°', { b: 1, c: 'c2', z: 11.5 });
    s += earth(350, 84, 23, 23.4) + ov(350 + 36 * Math.sin(23.4 * D) - 14, 84 - 36 * Math.cos(23.4 * D) - 3, 15, 5, 'none', 'c4', 2) + K.head(350, 53, 0.3, 'c4', 7);
    [['Eccentricity', 'stretch', '100,000 years', 70], ['Obliquity', 'tilt', '41,000 years', 210], ['Precession', 'wobble', '26,000 years', 350]].forEach(function (q, k) { var hot = k === 1; s += tx(q[3], 146, q[0] + ': ' + q[1], { a: 'm', b: 1, c: hot ? 'c2' : 'ink', z: 11.5 }) + tx(q[3], 162, q[2], { a: 'm', b: hot, c: hot ? 'c2' : 'ink' }); });
    return [420, 170, s];
  };

  F.galaxies = function () {
    var s = '', k, a, r, arm = function (X, Y, off, c, w, a0, a1) { var p = []; for (a = a0; a <= a1; a += 0.1) { r = 9 * Math.exp(0.31 * a); p.push([X + r * Math.cos(a + off), Y + r * 0.86 * Math.sin(a + off)]); } return pa(poly(p), c, w); };
    s += arm(104, 78, 0, 'l1', 16, 0, 6.5) + arm(104, 78, Math.PI, 'l1', 16, 0, 6.5) + arm(104, 78, 0, 'c1', 6, 0, 6.5) + arm(104, 78, Math.PI, 'c1', 6, 0, 6.5) + ov(104, 78, 15, 13, 'l5', 'c5', 2);
    s += ov(314, 78, 64, 55, 'l1');
    for (k = 0; k < 34; k++) { var A = 1.6 + Math.sqrt(k * 0.7549 % 1) * 4.2, o = k * 1.31; s += arm(314, 78, o, 'c1', 4, A, A + 0.36); }
    s += ov(314, 78, 12, 10, 'l5', 'c5', 2) + ln(210, 10, 210, 170, 'grid', 1.2);
    s += tx(104, 164, 'grand design: two clear arms', { a: 'm', b: 1, z: 12 }) + tx(314, 164, 'flocculent: many patches', { a: 'm', b: 1, z: 12 });
    return [420, 172, s];
  };

  F.galilean = function () {
    var k = 0.186, X = 34, y = 66, s = '', Rj = 71.5 * k;
    s += ln(X, y, 412, y, 'grid', 1.4) + ci(X, y, Rj, 'l5', 'c5', 2) + pa('M' + (X - 12) + ' ' + (y - 4) + 'h24M' + (X - 12) + ' ' + (y + 4) + 'h24', 'c5', 1.6) + tx(X, y + 34, 'Jupiter', { a: 'm', b: 1 });
    [['Io', 422, 5, 'c2'], ['Europa', 671, 4.4, 'c1'], ['Ganymede', 1070, 7, 'c1'], ['Callisto', 1883, 6.6, 'c1']].forEach(function (q, j) { var x = X + q[1] * k; s += ci(x, y, q[2], q[3]) + tx(Math.min(x, 390), y - 20, q[0], { a: 'm', b: 1, c: j ? 'ink' : 'c2' }) + tx(Math.min(x, 384), y + 34, q[1].toLocaleString('en-US'), { a: 'm', z: 11.5 }); });
    s += tx(250, 122, 'distance from Jupiter (thousands of kilometers)', { a: 'm', c: S, z: 11.5 }) + tx(8, 20, 'Io: squeezed the most', { c: 'c2', b: 1 });
    return [420, 130, s];
  };

  F.streamload = function () {
    var s = pa(wave(4, 416, 22, 2.6, 80) + 'V136H4z', 'none', 0, 'l1') + pa(wave(4, 416, 22, 2.6, 80), 'c1', 2) + bx(4, 136, 412, 34, 'l5');
    s += ar(300, 40, 398, 40, 'c1', 3) + tx(292, 44, 'flow', { a: 'e', c: 'c1' });
    s += many(26, function (k) { var x = 14 + (k * 37) % 270, y = 34 + (k * 23) % 92; return (x < 124 && y > 44 && y < 64) || (x > 118 && x < 294 && y > 82 && y < 102) ? '' : ci(x, y, 1.5, 'c4'); }) + tx(24, 58, 'dissolved: ions', { b: 1, c: 'c4', h: 'l1' });
    s += many(46, function (k) { var x = 12 + (k * 53) % 396, y = 70 + (k * 13) % 42; return x > 116 && x < 296 && y > 80 && y < 104 ? '' : ci(x, y, 2.6, 'c3'); }) + tx(206, 96, 'suspended: silt and clay', { a: 'm', b: 1, c: 'c3', h: 'l1' });
    s += [[30, 9], [54, 6], [96, 8], [128, 11], [170, 7], [214, 9], [262, 6], [296, 10], [340, 7], [384, 9]].map(function (q) { return ov(q[0], 136 - q[1] + 1, q[1] * 1.25, q[1], 'fill', 'ink', 1.6); }).join('') + qa(214, 118, 236, 98, 258, 122, 'c2', 2.4) + qa(128, 112, 150, 98, 168, 120, 'c2', 2.4);
    s += tx(210, 158, 'bed load: sand and pebbles slide, roll and hop', { a: 'm', b: 1, c: 'c2' });
    return [420, 174, s];
  };

  F.gwp = function () { return [420, 138, bars([['Carbon dioxide', 1, '1', 'c1'], ['Methane', 28, '28', 'c1'], ['Nitrous oxide', 273, '273', 'c1'], ['HFC-134a', 1530, '1,530', 'c2', 1]], { left: 112, top: 4, gap: 33, h: 22, right: 56 })]; };

  F.suntemp = function () {
    var g = plot({ at: [70, 8, 336, 128], x: [0, 6], y: [1.6e3, 4e7], logy: true, yt: [[1e4, '10,000 K'], [1e5, '100,000'], [1e6, '1 million'], [1e7, '10 million']], grid: false }), s = '';
    ['core', 'radiative', 'convective', 'photo-', 'chromo-', 'corona'].forEach(function (t, k) { s += bx(g.X(k), 8, g.X(k + 1) - g.X(k), 128, k === 4 ? 'l2' : k % 2 ? 'fill' : 'paper') + tx((g.X(k) + g.X(k + 1)) / 2, 151, t, { a: 'm', z: 11, b: k === 4 }); });
    s += tx((g.X(1) + g.X(2)) / 2, 164, 'zone', { a: 'm', z: 11 }) + tx((g.X(2) + g.X(3)) / 2, 164, 'zone', { a: 'm', z: 11 }) + tx((g.X(3) + g.X(4)) / 2, 164, 'sphere', { a: 'm', z: 11 }) + tx((g.X(4) + g.X(5)) / 2, 164, 'sphere', { a: 'm', z: 11, b: 1 });
    s += g.s + pa(smooth([[0, 1.5e7], [1, 7e6], [2, 2e6], [2.75, 9e4], [3, 6.6e3], [3.5, 5.6e3], [4, 4.4e3], [4.5, 7e3], [4.85, 1.6e4], [5.05, 2.5e5], [5.3, 1.1e6], [6, 1.6e6]].map(function (q) { return [g.X(q[0]), g.Y(q[1])]; })), 'c1', 3);
    s += g.dot(4, 4400, 'c2', 6) + tx(g.X(4) - 8, g.Y(4400) - 14, 'lowest: 4,400 K', { a: 'e', b: 1, c: 'c2' }).replace(/x="[\d.]+"/, 'x="' + K.r(g.X(2.62)) + '"') + tx(g.X(0.12), g.Y(1.5e7) + 26, '15 million K') + tx(g.X(5.9), g.Y(1.6e6) - 9, '1 million +', { a: 'e', z: 11.5 });
    return [420, 170, s];
  };

  F.solidus = function () {
    var sol = function (d) { var P = 0.0323 * d; return 1120.7 + 132.9 * P - 5.1 * P * P; }, ad = function (d) { return 1350 + 0.5 * d; };
    var g = plot({ at: [60, 22, 214, 142], x: [1000, 1600], y: [140, 0], xt: [], yt: [[0, '0 km'], [50, '50'], [100, '100']], grid: false }), s = '', p = [], d;
    for (d = 0; d <= 140; d += 5) p.push([g.X(sol(d)), g.Y(d)]);
    s += pa(poly(p) + 'L' + g.X(1600) + ' ' + g.Y(140) + 'V' + g.Y(0) + 'Z', 'none', 0, 'l2') + pa(poly(p) + 'L' + g.X(1000) + ' ' + g.Y(140) + 'V' + g.Y(0) + 'Z', 'none', 0, 'fill') + g.s + pa(poly(p), 'ink', 2.6);
    s += ar(g.X(ad(132)), g.Y(132), g.X(ad(6)), g.Y(6), 'c2', 4.4) + ci(g.X(ad(67)), g.Y(67), 6, 'c5', 'paper', 1.5);
    s += tx(g.X(1100), g.Y(96), 'solid', { a: 'm', b: 1 }) + tx(g.X(1490), g.Y(30), 'melting', { a: 'm', b: 1, c: 'c2' }) + tx(167, 14, 'hotter', { a: 'm', c: S }) + ar(192, 10, 222, 10, S, 1.8) + tx(16, 98, 'depth', { a: 'm', r: -90 });
    s += tx(286, 56, 'the mantle rises,', { b: 1, c: 'c2' }) + tx(286, 72, 'hardly cooling') + tx(286, 104, 'it crosses the line', { b: 1 }) + tx(286, 120, 'and starts to melt') + tx(286, 152, 'less pressure,') + tx(286, 168, 'lower melting point');
    return [420, 176, s];
  };

  F.caldera = function () {
    var s = '', one = function (x, n, t, u) { return ci(x + 12, 14, 10, 'c1') + tx(x + 12, 18.5, n, { a: 'm', b: 1, c: 'paper' }) + tx(x + 28, 18, t, { b: 1 }) + tx(x + 64, 178, u, { a: 'm', z: 11.5 }); };
    var land = function (x) { return 'M' + x + ' 100L' + (x + 46) + ' 72h34L' + (x + 128) + ' 100V162h-128z'; };
    s += pa(land(6), S, 1.8, 'fill') + ov(70, 128, 44, 22, 'l2', 'c2', 2.2) + ar(70, 164, 70, 142, 'c2', 3) + ln(70, 106, 70, 74, 'c2', 2.4) + one(6, '1', 'Fill', 'magma moves in');
    s += pa(land(146), S, 1.8, 'fill') + ov(210, 128, 44, 22, 'paper', 'c2', 2, 0, '5 4') + pa('M168 140a44 22 0 0 0 84 0z', 'none', 0, 'l2') + ln(210, 106, 210, 70, 'c2', 6) + pa('M204 70C196 54 180 58 176 44C190 38 200 30 210 30S232 38 244 44C240 58 224 54 216 70z', 'c2', 1.8, 'l2') + one(146, '2', 'Empty', 'a huge eruption');
    s += pa('M286 100L318 80V112H380V80L414 100V162H286z', S, 1.8, 'fill') + ar(349, 78, 349, 108, 'c1', 3.6) + ln(318, 80, 318, 146, S, 1.6, '4 3') + ln(380, 80, 380, 146, S, 1.6, '4 3') + pa('M320 146h58l-6 8h-46z', 'c2', 1.4, 'l2') + ar(320, 66, 378, 66, S, 1.6, { both: 1 }) + tx(349, 58, 'wide basin', { a: 'm', z: 11.5 }) + one(286, '3', 'Fall in', 'the roof collapses');
    return [420, 184, s];
  };

  F.spectral = function () {
    var s = '', T = [['O', 'over 30,000', '#7aa2ff', 21], ['B', '10,000 to 30,000', '#9dbbff', 18], ['A', '7,500 to 10,000', '#cfdcff', 16], ['F', '6,000 to 7,500', '#f4f2ff', 14.5], ['G', '5,200 to 6,000', '#ffe9a8', 13], ['K', '3,700 to 5,200', '#ffbf73', 11.5], ['M', '2,400 to 3,700', '#ff8a5c', 10]], hot = { A: '3', F: '2', M: '1' };
    T.forEach(function (q, k) {
      var x = 32 + k * 59, h = hot[q[0]]; if (h) s += bx(x - 28, 6, 56, 122, 'l2', 'c2', 2, 8);
      s += ci(x, 38, q[3], q[2], S, 1.4) + tx(x, 82, q[0], { a: 'm', b: 1, z: 18, c: h ? 'c2' : 'ink' });
      var t = q[1].split(' to '); s += t.length > 1 ? tx(x, 100, t[0] + ' to', { a: 'm', z: 10.5 }) + tx(x, 113, t[1], { a: 'm', z: 10.5 }) : tx(x, 100, 'over', { a: 'm', z: 10.5 }) + tx(x, 113, '30,000', { a: 'm', z: 10.5 });
    });
    s += ar(380, 146, 40, 146, 'c1', 3) + tx(210, 164, 'hotter (kelvins)', { a: 'm', c: 'c1', b: 1 });
    return [420, 170, s];
  };

  F.ncycle = function () {
    var s = '', box = function (x, y, w, t, l, c, b) { return bx(x - w / 2, y - 14, w, 28, l, c, 1.8, 8) + tx(x, y + 4.5, t, { a: 'm', b: b !== 0 }); };
    s += bx(2, 104, 416, 80, 'l5', null, 0, 8);
    s += box(208, 20, 244, 'nitrogen in the air, N_2: 78%', 'l1', 'c1') + ar(100, 36, 100, 122, 'c2', 3) + pa('M104 48l-15 26h12l-12 28l30 -36h-13l14 -18z', 'c5', 1.8, 'l5');
    s += tx(126, 74, 'lightning', { b: 1, c: 'c2' }) + tx(126, 89, 'fixes nitrogen', { c: 'c2' });
    s += box(92, 138, 108, 'nitrate, NO_3^−', 'paper', 'ink') + ar(240, 36, 240, 122, 'c2', 3) + tx(248, 74, 'bacteria on roots', { b: 1, c: 'c2' }) + tx(248, 89, 'fix far more', { c: 'c2' }) + box(242, 138, 128, 'ammonium, NH_4^+', 'paper', 'ink') + ar(177, 138, 148, 138, S, 2.2) + pa('M352 150c-10 -22 -2 -40 6 -58c10 16 16 36 4 58z', 'c3', 2, 'l3') + tx(357, 168, 'plants', { a: 'm', c: 'c3', b: 1 }) + ar(308, 142, 342, 142, S, 2.2);
    s += pa('M56 122V34Q56 20 70 20H76', S, 2, 'none', '5 4') + K.head(86, 20, 0, S, 9) + tx(12, 176, 'dashed: other bacteria send it back to the air', { c: S, z: 11.5 });
    return [420, 188, s];
  };

  F.elnino = function () {
    var s = '', one = function (y, nino) {
      var o = '', yb = y + 62;
      o += bx(46, y + 20, 308, 42, 'l1') + pa('M46 ' + (y + 20) + 'H' + (nino ? 354 : 292) + (nino ? 'V' + (y + 40) + 'Q200 ' + (y + 38) + ' 46 ' + (y + 38) : 'Q180 ' + (y + 28) + ' 46 ' + (y + 52)) + 'Z', 'none', 0, 'l2') + pa('M4 ' + (y + 14) + 'H36L46 ' + (y + 20) + 'V' + yb + 'H4zM416 ' + (y + 8) + 'H372L354 ' + (y + 20) + 'V' + yb + 'H416z', S, 1.4, 'fill');
      o += tx(8, y + 42, 'Asia', { z: 11 }) + tx(412, y + 42, 'Peru', { a: 'e', z: 11 }) + tx(nino ? 200 : 104, y + 33, 'warm water', { a: 'm', b: 1, c: 'c2', z: 11.5 });
      o += nino ? ar(70, y + 10, 190, y + 10, 'c2', 3) + tx(200, y + 14, 'the warm water moves east', { z: 11.5 }) + tx(300, y + 56, 'no cold water rises', { a: 'm', z: 11 }) : ar(262, y + 9, 70, y + 9, S, 4) + tx(272, y + 13, 'trade winds', { z: 11.5 }) + ar(338, y + 58, 338, y + 24, 'c1', 3.4) + tx(328, y + 54, 'cold water, nutrients', { a: 'e', c: 'c1', z: 11 });
      return o;
    };
    s += tx(4, 12, 'Most years', { b: 1 }) + one(14, false) + ln(4, 86, 416, 86, 'grid', 1.2) + tx(4, 102, 'El Niño: the trade winds weaken', { b: 1, c: 'c2' }) + one(108, true);
    return [420, 174, s];
  };
})(Figs.F, Figs.k);
