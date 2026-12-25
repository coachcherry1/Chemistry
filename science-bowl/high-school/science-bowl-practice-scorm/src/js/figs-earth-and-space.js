/* figs-earth-and-space.js: the pictures of the earth and space science questions. See figs.js. */
(function (F, K) {
  'use strict';
  var ln = K.ln, pa = K.pa, ci = K.ci, ov = K.ov, bx = K.bx, tx = K.tx, ar = K.ar, qa = K.qa, arc = K.arc, smooth = K.smooth, poly = K.poly, many = K.many, plot = K.plot, bars = K.bars, wave = K.wave;
  var M = { a: 'm' }, S = 'soft', D = Math.PI / 180, NIGHT = '#15212c', DAY = '#f7e6b4';

  F.eras = function (arg) {
    var X = function (t) { return 12 + (540 - t) * 396 / 540; }, s = '', old = arg === 'trilobites', hot = old ? 0 : 1;
    [['Paleozoic', 539, 252], ['Mesozoic', 252, 66], ['Cenozoic', 66, 0]].forEach(function (q, k) { s += bx(X(q[1]), 36, X(q[2]) - X(q[1]), 38, k === hot ? 'l2' : 'fill', k === hot ? 'c2' : S, k === hot ? 2.6 : 1.4, 3) + tx((X(q[1]) + X(q[2])) / 2, 60, q[0], { a: 'm', b: k === hot, z: k === 2 ? 9.5 : 13.5 }); });
    if (old) s += bx(X(521), 88, X(252) - X(521), 14, 'c3', null, 0, 7) + tx(X(386), 119, 'trilobites, 521 to 252', { a: 'm', b: 1, c: 'c3' }) + tx(X(180), 100, 'none after this', { a: 'm', c: S });
    else [['Triassic', 252, 201], ['Jurassic', 201, 145], ['Cretaceous', 145, 66]].forEach(function (q) { s += bx(X(q[1]), 78, X(q[2]) - X(q[1]), 24, 'l2', 'paper', 1.5) + tx((X(q[1]) + X(q[2])) / 2, 94, q[0], { a: 'm', z: q[0] === 'Triassic' ? 9.5 : 10.5 }); });
    if (!old) s += bx(X(230), 108, X(66) - X(230), 12, 'c3', null, 0, 6) + tx(X(230) - 8, 118, 'dinosaurs', { a: 'e', b: 1, c: 'c3' });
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

  F.galilean = function (arg) {
    var k = 0.186, X = 34, y = 66, s = '', Rj = 71.5 * k;
    s += ln(X, y, 412, y, 'grid', 1.4) + ci(X, y, Rj, 'l5', 'c5', 2) + pa('M' + (X - 12) + ' ' + (y - 4) + 'h24M' + (X - 12) + ' ' + (y + 4) + 'h24', 'c5', 1.6) + tx(X, y + 34, 'Jupiter', { a: 'm', b: 1 });
    [['Io', 422, 5, 'c2', '1.8'], ['Europa', 671, 4.4, 'c1', '3.6'], ['Ganymede', 1070, 7, 'c1', '7.2'], ['Callisto', 1883, 6.6, 'c1', '16.7']].forEach(function (q, j) { var x = X + q[1] * k; s += ci(x, y, q[2], q[3]) + tx(Math.min(x, 390), y - 20, q[0], { a: 'm', b: 1, c: j ? 'ink' : 'c2' }) + tx(Math.min(x, 384), y + 34, arg ? q[4] : q[1].toLocaleString('en-US'), { a: 'm', z: 11.5 }); });
    s += tx(250, 122, arg ? 'days for one orbit: 1.8, 3.6 and 7.2 are 1 : 2 : 4' : 'distance from Jupiter (thousands of kilometers)', { a: 'm', c: S, z: 11.5 }) + tx(8, 20, arg ? 'nearer means faster around' : 'Io: squeezed the most', { c: 'c2', b: 1 });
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

  /* ---------------------------------------------------------------- the second 50 questions */

  var ROCK = '#c9a27a', ROCK2 = '#dfc7a3', ROCK3 = '#a9825c', SEA = '#8fc1e6', ICE = '#dfeefa', INK = '#13202b';
  function clip(x, y, w, h, s) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + x + ' ' + y + ' ' + w + ' ' + h + '" style="overflow:hidden">' + s + '</svg>'; }

  F.earthlayers = function () {
    var s = '', cx = 40, cy = 470, sec = function (r1, r2, c) { var a = 58 * D, b = 90 * D, p = [], t; for (t = a; t <= b + 0.001; t += 0.02) p.push([cx + r2 * Math.cos(t), cy - r2 * Math.sin(t)]); for (t = b; t >= a - 0.001; t -= 0.02) p.push([cx + r1 * Math.cos(t), cy - r1 * Math.sin(t)]); return pa(poly(p) + 'Z', 'paper', 1.6, c); };
    s += clip(0, 0, 420, 160, sec(436, 452, ROCK3) + sec(380, 436, '#e08a4c') + sec(300, 380, '#e9ab5e'));
    var L = function (y, x, t, b, c) { return tx(x, y, t, { b: b, c: c || 'ink' }); };
    s += pa(smooth([58, 66, 74, 82, 90].map(function (d) { return [cx + 436 * Math.cos(d * D), cy - 436 * Math.sin(d * D)]; })), 'c2', 3.4);
    s += ln(250, 86, 288, 56, 'c2', 1.6) + L(34, 292, 'crust, 5 to 70 km', 1) + L(56, 292, 'the Moho', 1, 'c2') + L(82, 292, 'mantle', 1) + L(98, 292, 'peridotite, denser', 0, S) + L(130, 292, 'the core lies far', 0, S) + L(146, 292, 'below, at 2,900 km', 0, S);
    s += tx(118, 60, 'mantle', { a: 'm', b: 1, c: INK });
    return [420, 160, s];
  };

  F.ridge = function () {
    var s = bx(10, 22, 400, 40, SEA) + pa('M10 62H150L190 40L206 26H214L230 40L270 62H410V90H270Q230 90 214 72H206Q190 90 150 90H10Z', INK, 1.2, ROCK3) + pa('M10 90H150Q190 90 206 72H214Q230 90 270 90H410V150H10Z', 'none', 0, '#e9ab5e'), k;
    s += pa('M196 150Q206 110 207 30H213Q214 110 224 150Z', 'none', 0, '#d8431f');
    [60, 110, 160].forEach(function (x) { s += ln(x, 65, x, 88, 'paper', 1, '3 3') + ln(420 - x, 65, 420 - x, 88, 'paper', 1, '3 3'); });
    s += ar(120, 112, 60, 112, 'c1', 3) + ar(300, 112, 360, 112, 'c1', 3) + tx(210, 16, 'Iceland: new rock here', { a: 'm', b: 1, c: 'c2' }) + tx(24, 80, 'oldest', { b: 1, c: 'paper', z: 12 }) + tx(396, 80, 'oldest', { a: 'e', b: 1, c: 'paper', z: 12 }) + tx(90, 134, 'North American plate', { a: 'm', c: INK, z: 12 }) + tx(330, 134, 'Eurasian plate', { a: 'm', c: INK, z: 12 }) + tx(210, 168, 'the plates move apart about 2 cm a year', { a: 'm', c: S });
    return [420, 176, s];
  };

  F.datinghalf = function () {
    var x = function (y) { return 30 + (Math.log10(y) - 3) * 54; }, s = ln(30, 104, 408, 104, 'ink', 1.8);
    [[1e3, 'thousand'], [1e6, 'million'], [1e9, 'billion']].forEach(function (q) { s += ln(x(q[0]), 98, x(q[0]), 110, 'ink', 1.6) + tx(q[0] === 1e3 ? 22 : x(q[0]), 124, '1 ' + q[1], { a: q[0] === 1e3 ? 's' : 'm', z: 11.5 }); });
    [4, 5, 7, 8, 10].forEach(function (k) { s += ln(x(Math.pow(10, k)), 101, x(Math.pow(10, k)), 107, S, 1.2); });
    s += bx(x(1e3), 78, x(5e4) - x(1e3), 14, 'l2', 'c2', 1.4, 3) + ln(x(5730), 40, x(5730), 104, 'c2', 2.6) + tx(24, 34, 'carbon-14: 5,730 years', { b: 1, c: 'c2' }) + tx(x(5e4) + 6, 90, 'too little left after 50,000 years', { z: 11.5, c: 'c2' });
    s += ln(x(1.25e9), 56, x(1.25e9), 104, 'c1', 2.6) + tx(x(1.25e9) + 4, 50, 'potassium-40', { a: 'e', b: 1, c: 'c1' }) + ln(x(4.5e9), 32, x(4.5e9), 104, 'c3', 2.6) + tx(406, 26, 'uranium-238', { a: 'e', b: 1, c: 'c3' });
    s += tx(210, 148, 'half-life in years, each long mark a thousand times the last', { a: 'm', c: S, z: 12 });
    return [420, 156, s];
  };

  F.hurricane = function () {
    var s = '', d = [['tropical depression', 'under 62 km/h', 62, 'c1', 20], ['tropical storm', '62 to 118 km/h', 118, 'c5', 27], ['hurricane', '119 km/h and more', 250, 'c2', 36]];
    d.forEach(function (q, k) { var x = 72 + k * 138, y = 58, a, r2 = q[4]; for (a = 0; a < 3; a++) { var p = [], t; for (t = 0; t <= 1.001; t += 0.1) { var rr = r2 * (0.25 + 0.95 * t), th = a * 120 * D - t * 2.4; p.push([x + rr * Math.cos(th), y - rr * Math.sin(th)]); } s += pa(smooth(p), q[3], 5, 'none'); } s += ci(x, y, k === 2 ? 7 : 4, k === 2 ? 'paper' : q[3], q[3], 2.4) + tx(x, 122, q[0], { a: 'm', b: 1, c: q[3] }) + tx(x, 139, q[1], { a: 'm', z: 11.5 }); if (k) s += ar(x - 82, y, x - 58, y, 'ink', 2.2); });
    return [420, 150, s];
  };

  F.laminar = function () {
    var s = '', k;
    s += bx(10, 26, 186, 84, 'l1') + ln(10, 110, 196, 110, 'ink', 3) + bx(224, 26, 186, 84, 'l2') + ln(224, 110, 410, 110, 'ink', 3);
    for (k = 0; k < 5; k++) s += ar(20, 38 + k * 15, 150 - k * k * 5 + 28, 38 + k * 15, 'c1', 2.2);
    [[250, 50], [300, 86], [346, 52], [384, 88], [262, 92], [322, 46]].forEach(function (q, i) { var p = [], t; for (t = 0; t < 5.4; t += 0.3) p.push([q[0] + (2 + t * 2.6) * Math.cos(t + i), q[1] + (2 + t * 2.4) * Math.sin(t + i)]); s += pa(smooth(p), 'c2', 2); });
    s += tx(103, 16, 'laminar', { a: 'm', b: 1, c: 'c1' }) + tx(317, 16, 'turbulent', { a: 'm', b: 1, c: 'c2' }) + tx(103, 130, 'slow, shallow or thick', { a: 'm' }) + tx(317, 130, 'fast or deep: most rivers', { a: 'm' });
    return [420, 140, s];
  };

  F.karst = function () {
    var s = pa('M0 40H70L84 52L98 40H214L226 70H262L274 40H420V160H0Z', INK, 1.4, ROCK2);
    s += pa('M84 52Q88 92 120 104Q150 88 200 90Q232 84 252 92Q300 82 340 96Q372 104 366 128Q330 144 260 140Q160 146 110 132Q72 116 76 60Z', INK, 1.4, '#6d5a48');
    s += pa('M110 131Q160 145 260 139Q330 143 366 127L362 122Q300 132 200 130Q140 130 104 126Z', 'none', 0, SEA) + pa('M0 38Q40 34 72 39L84 50L80 60Q74 48 66 44Q30 40 0 44Z', 'none', 0, '#3f8fd0') + pa('M80 54Q84 100 116 124', '#3f8fd0', 4);
    [296, 316, 336].forEach(function (x, k) { s += pa('M' + (x - 5) + ' ' + (87 + k * 3) + 'h10l-5 ' + (14 + k * 2) + 'z', 'none', 0, ROCK2) + pa('M' + (x - 6) + ' ' + 128 + 'h12l-6 -' + (13 + k) + 'z', 'none', 0, ROCK2); });
    s += pa('M222 92l10 -6h22l10 8l-8 8h-28z', INK, 1, ROCK3) + pa('M226 70Q234 78 236 88M262 70Q256 78 252 90', INK, 1.2, 'none', '3 3');
    s += tx(44, 28, 'a stream sinks', { a: 'm', b: 1 }) + tx(244, 28, 'a sinkhole', { a: 'm', b: 1 }) + ar(244, 34, 244, 62, 'ink', 1.8) + tx(388, 78, 'dripstone', { a: 'm', b: 1, c: INK }) + ln(362, 80, 338, 100, INK, 1.4) + tx(170, 74, 'limestone', { a: 'm', c: INK });
    return [420, 164, s];
  };

  F.magnitudes = function () {
    var s = '', x = function (m) { return 60 + (m - 6) * 21; }, k;
    s += ln(x(6), 62, x(21), 62, 'ink', 2);
    [[6, 'the eye', 8], [11, '100', 5.5], [16, '10,000', 3.6], [21, 'a million', 2]].forEach(function (q, k) { s += ln(x(q[0]), 56, x(q[0]), 68, 'ink', 1.8) + bx(x(q[0]) - 14, 14, 28, 28, NIGHT, null, 0, 4) + ci(x(q[0]), 28, q[2], '#fff3c0') + tx(x(q[0]), 86, q[0], { a: 'm', b: 1, z: 15, c: k === 3 ? 'c2' : 'ink' }) + tx(x(q[0]), 103, q[1], { a: 'm', c: S }) + (k ? tx(x(q[0]), 118, 'times fainter', { a: 'm', z: 11.5, c: S }) : ''); if (k) s += tx(x(q[0] - 2.5), 54, '+5', { a: 'm', b: 1, c: 'c1' }); });
    s += tx(210, 146, '1000 times as wide catches 1000 × 1000 = a million times the light', { a: 'm', z: 12 });
    return [420, 156, s];
  };

  F.trojans = function () {
    var s = bx(0, 0, 250, 176, NIGHT, null, 0, 6), X = 125, Y = 88, R = 68, j = 0, k, q = function (a, r2) { return [X + (r2 || R) * Math.cos(a * D), Y - (r2 || R) * Math.sin(a * D)]; }, sw = function (a) { var o = '', k; for (k = 0; k < 26; k++) { var p = q(a + ((k * 37) % 26 - 13) * 1.5, R + ((k * 17) % 9 - 4) * 1.5); o += ci(p[0], p[1], 1.8, '#e6d3a5'); } return o; };
    s += ci(X, Y, R, 'none', '#7f93a5', 1.4, '4 4') + ci(X, Y, 13, '#f6c945') + ln(X, Y, q(0)[0], q(0)[1], '#7f93a5', 1.2) + ln(X, Y, q(60)[0], q(60)[1], '#7f93a5', 1.2) + ln(X, Y, q(-60)[0], q(-60)[1], '#7f93a5', 1.2) + sw(60) + sw(-60) + ci(X + R, Y, 9, '#e0a878') + arc(X, Y, 30, 2, 58, '#ffffff', 1.6) + arc(X, Y, 30, -58, -2, '#ffffff', 1.6);
    s += tx(X + 36, Y - 16, '60°', { c: '#ffffff', b: 1, z: 12 }) + tx(X + 36, Y + 25, '60°', { c: '#ffffff', b: 1, z: 12 }) + tx(X + R + 14, Y + 5, 'Jupiter', { c: '#ffffff', z: 11.5 }) + arc(X, Y, 80, 100, 128, '#ffffff', 1.8, { head: 1 });
    s += tx(268, 40, 'L4, ahead', { b: 1 }) + tx(268, 144, 'L5, behind', { b: 1 }) + tx(268, 80, 'Rocks near these places') + tx(268, 96, 'stay there, going around') + tx(268, 112, 'with the planet.');
    return [420, 176, s];
  };

  F.sunspots = function () {
    var s = '';
    [['day 1', -40], ['day 5', -2], ['day 9', 38]].forEach(function (q, k) { var x = 70 + k * 122, y = 70, f = Math.cos(Math.asin(q[1] / 50)); s += ci(x, y, 50, '#f6c945', '#d99a14', 2) + ln(x, y - 58, x, y - 50, S, 1.6) + ln(x, y + 50, x, y + 58, S, 1.6); [[0, -16, 6], [9, -10, 3.4], [-5, 18, 4.4]].forEach(function (p) { var X = x + q[1] + p[0] * f; if (Math.hypot(X - x, p[1]) < 47) s += ov(X, y + p[1], Math.max(1.6, p[2] * f), p[2], '#5b3a10', null); }); s += tx(x, 146, q[0], { a: 'm', b: 1 }); });
    s += ar(120, 24, 142, 24, 'c2', 2.2) + ar(242, 24, 264, 24, 'c2', 2.2) + tx(376, 60, 'once', { c: 'c2', b: 1 }) + tx(376, 76, 'around in', { c: 'c2', b: 1 }) + tx(376, 92, '4 weeks', { c: 'c2', b: 1 });
    return [436, 154, s];
  };

  F.artesian = function () {
    var s = '', L = [[-10, 40], [60, 46], [130, 92], [250, 104], [430, 100]], sh = function (d) { return smooth(L.map(function (p) { return [p[0], p[1] + d]; })); };
    s += clip(0, 0, 420, 180, pa(sh(-14) + 'V178H-10Z', INK, 1.2, ROCK2) + pa(sh(10), ROCK3, 13) + pa(sh(28), '#5aa6dd', 22) + pa(sh(46), ROCK3, 13) + pa('M0 26L18 28L44 34L58 62L36 78L0 72Z', 'none', 0, '#5aa6dd'));
    s += [10, 24, 38].map(function (x) { return ln(x, 2, x - 5, 20, 'c1', 2); }).join('') + tx(52, 14, 'rain in the hills', { b: 1, c: 'c1' });
    s += ln(20, 34, 312, 34, 'c1', 1.6, '6 5') + tx(318, 30, 'the water could', { c: 'c1', z: 12 }) + tx(318, 45, 'rise to here', { c: 'c1', z: 12 });
    s += bx(262, 60, 9, 74, 'paper', INK, 1.4) + bx(264, 60, 5, 74, '#5aa6dd') + pa('M266 60Q258 44 246 66M267 60Q276 44 288 66M266 60V46', '#3f8fd0', 3) + tx(240, 74, 'it flows by itself', { a: 'e', b: 1, h: 1 });
    s += tx(336, 133, 'aquifer', { a: 'm', b: 1, c: INK }) + tx(280, 172, 'above and below it: rock that water cannot cross', { a: 'm', z: 11.5, c: INK });
    return [420, 180, s];
  };

  F.unconform = function () {
    var s = '', w = 116, C = [ROCK2, ROCK, '#e6d9b8', ROCK3], top = function (x) { return bx(x, 26, w, 18, C[2], INK, 1) + bx(x, 44, w, 18, C[1], INK, 1); }, cut = function (x) { return pa('M' + x + ' 62q12 -5 24 0t24 0t24 0t24 0t20 0', 'c2', 3.4); };
    s += top(10) + [0, 1, 2].map(function (k) { return bx(10, 62 + k * 20, w, 20, C[(k + 3) % 4], INK, 1); }).join('') + cut(10);
    s += top(152) + bx(152, 62, w, 60, C[0], INK, 1) + clip(152, 62, w, 60, [0, 1, 2, 3, 4, 5].map(function (k) { return pa('M' + (92 + k * 34) + ' 62l60 60h17l-60 -60z', INK, 0.8, k % 2 ? C[3] : C[1]); }).join('')) + cut(152);
    s += top(294) + bx(294, 62, w, 60, '#cfc3c9', INK, 1) + many(14, function (k) { return tx(302 + (k % 7) * 16, 82 + Math.floor(k / 7) * 24, '+', { c: INK, z: 13 }); }) + cut(294);
    [['disconformity', 'all layers flat', 1], ['angular unconformity', 'tilted below'], ['nonconformity', 'granite below']].forEach(function (q, k) { s += tx(68 + k * 142, 142, q[0], { a: 'm', b: 1, z: 12, c: q[2] ? 'c2' : 'ink' }) + tx(68 + k * 142, 158, q[1], { a: 'm', z: 11.5, c: S }); });
    return [420, 166, s + tx(68, 16, 'the gap', { a: 'm', b: 1, c: 'c2' }) + ar(18, 12, 18, 56, 'c2', 1.8)];
  };

  F.erratic = function () {
    var s = '', b = function (x, y, r2) { return pa('M' + (x - r2) + ' ' + y + 'l' + r2 * 0.3 + ' ' + -r2 * 0.9 + 'l' + r2 * 0.8 + ' ' + -r2 * 0.4 + 'l' + r2 * 0.7 + ' ' + r2 * 0.6 + 'l' + r2 * 0.2 + ' ' + r2 * 0.7 + 'z', INK, 1.6, '#b57b62'); };
    s += pa('M4 126V30L40 14L60 60Q130 66 184 112L196 126Z', '#8fb6d6', 1.6, ICE) + pa('M4 126V44L30 22L52 66V126Z', INK, 1.2, '#8c8078') + b(116, 76, 17) + ar(136, 92, 176, 112, 'c1', 2.4) + ln(4, 126, 200, 126, INK, 2) + tx(100, 144, 'riding on the ice', { a: 'm' }) + tx(96, 114, 'glacier', { a: 'm', c: INK });
    s += ar(206, 84, 236, 84, 'ink', 2.2) + tx(221, 72, 'it melts', { a: 'm', z: 11.5 }) + ln(244, 126, 420, 126, '#5d8a3a', 5) + b(338, 124, 30) + pa('M284 123v-13m0 0a3 3 0 1 0 0.1 0', 'ink', 2) + tx(338, 144, 'left on the prairie', { a: 'm' }) + tx(338, 66, '400 km from home', { a: 'm', b: 1, c: 'c2' });
    return [424, 152, s];
  };

  F.columns = function () {
    var s = '', a = 25, k, i, w = a * Math.sqrt(3), C = [ROCK, ROCK2, ROCK3];
    for (k = 0; k < 4; k++) for (i = 0; i < 4; i++) { var cx = 34 + i * w + (k % 2) * w / 2, cy = 32 + k * a * 1.5, d = [], j; for (j = 0; j < 6; j++) d.push([cx + a * Math.cos((60 * j + 30) * D), cy + a * Math.sin((60 * j + 30) * D)]); s += pa(poly(d) + 'Z', INK, 2, C[(i + 2 * k) % 3]); }
    s += ci(34 + w * 1.5, 32 + a * 0.5, 15, 'none', 'c2', 3) + ln(34 + w * 1.5 + 15, 32 + a * 0.5, 262, 48, 'c2', 1.6);
    s += ln(314, 52, 314, 16, 'c2', 4) + ln(314, 52, 283, 70, 'c2', 4) + ln(314, 52, 345, 70, 'c2', 4) + arc(314, 52, 20, -28, 88, 'ink', 1.8) + tx(336, 38, '120°', { b: 1 }) + tx(314, 98, 'three cracks share 360°', { a: 'm' }) + tx(314, 114, '360 ÷ 3 = 120', { a: 'm' }) + tx(314, 142, 'a corner of 120°', { a: 'm', b: 1 }) + tx(314, 158, 'means 6 sides', { a: 'm', b: 1 });
    return [420, 172, s];
  };

  F.moraines = function () {
    var s = pa('M20 0H120L150 60L180 0H280Q270 70 236 130Q150 178 64 130Q30 70 20 0Z', '#8fb6d6', 1.6, ICE);
    s += pa('M26 0Q36 70 70 128', '#8c6f55', 7) + pa('M274 0Q264 70 230 128', '#8c6f55', 7) + pa('M150 60V148', '#8c6f55', 7) + pa('M56 140Q150 190 244 140', 'c2', 9);
    s += ar(96, 34, 104, 104, '#1c63a5', 3) + ar(204, 34, 196, 104, '#1c63a5', 3) + tx(110, 84, 'flow', { c: '#1c63a5', b: 1, z: 12 });
    s += tx(296, 38, 'lateral: along the side', { b: 1 }) + ln(292, 34, 270, 44, S, 1.4) + tx(296, 84, 'medial: down the middle', { b: 1 }) + ln(292, 80, 156, 116, S, 1.4) + tx(296, 146, 'end: across the front', { b: 1, c: 'c2' }) + ln(292, 142, 250, 144, S, 1.4) + pa('M150 0L132 0L150 40L168 0Z', INK, 1, ROCK3);
    return [450, 176, s];
  };

  F.spinflip = function () {
    var s = '', at = function (x, up) { return ci(x, 74, 44, 'none', S, 1.4, '4 4') + ci(x, 74, 15, 'l2', 'c2', 2) + tx(x, 79, '+', { a: 'm', b: 1, z: 15, c: 'c2' }) + ar(x + 22, 92, x + 22, 56, 'c2', 2.6) + ci(x - 44, 74, 9, 'l1', 'c1', 2) + tx(x - 44, 78, '−', { a: 'm', b: 1, c: 'c1' }) + (up ? ar(x - 62, 92, x - 62, 56, 'c1', 2.6) : ar(x - 62, 56, x - 62, 92, 'c1', 2.6)); };
    s += at(90, 1) + at(260, 0) + ar(146, 74, 184, 74, 'ink', 2.2) + tx(90, 16, 'spins alike', { a: 'm', b: 1 }) + tx(252, 16, 'spins opposite', { a: 'm', b: 1 });
    s += pa(wave(316, 414, 74, 13, 49), 'c5', 2.8) + ar(316, 106, 365, 106, 'ink', 1.6, { both: 1 }) + tx(340, 122, '21 cm', { a: 'm', b: 1 }) + tx(365, 48, 'a radio wave', { a: 'm', b: 1, c: 'c5' }) + tx(180, 146, 'a tiny drop in energy, so the wave is very long', { a: 'm', c: S });
    return [420, 156, s];
  };

  F.saltlat = function () {
    var g = plot({ at: [52, 12, 330, 116], x: [-60, 60], y: [32, 37], xt: [[-60, '60° S'], [-30, '30° S'], [0, 'equator'], [30, '30° N'], [60, '60° N']], yt: [33, 34, 35, 36], yl: 'salt (g/kg)', yw: 26 });
    var P = [[-60, 33.9], [-50, 34.0], [-40, 34.7], [-30, 35.5], [-24, 35.7], [-15, 35.4], [-6, 35.0], [2, 34.6], [6, 34.4], [12, 34.9], [20, 35.6], [26, 35.8], [33, 35.5], [42, 34.4], [50, 33.6], [60, 32.9]];
    var s = bx(g.X(-35), 12, g.X(-18) - g.X(-35), 116, 'l5') + bx(g.X(18), 12, g.X(35) - g.X(18), 116, 'l5') + bx(g.X(-6), 12, g.X(12) - g.X(-6), 116, 'l1') + g.s + pa(smooth(P.map(function (p) { return [g.X(p[0]), g.Y(p[1])]; })), 'c2', 3.4);
    s += tx(g.X(-26.5), 28, 'dry', { a: 'm', b: 1, c: 'c5' }) + tx(g.X(26.5), 28, 'dry', { a: 'm', b: 1, c: 'c5' }) + tx(g.X(3), 28, 'rain', { a: 'm', b: 1, c: 'c1' });
    return [420, 164, s + tx(217, 162, 'typical surface values', { a: 'm', c: S, z: 11 })];
  };

  F.neritic = function () {
    var s = bx(0, 24, 420, 136, '#2b5f93') + pa('M0 24H420V60H0Z', 'none', 0, SEA) + pa('M0 18L46 24L196 58Q216 66 236 118L262 152L420 156V170H0Z', INK, 1.4, ROCK);
    s += pa('M46 24L196 58V24Z', 'none', 0, '#bfe3f7');
    [80, 108, 136, 164].forEach(function (x) { s += pa('M' + x + ' ' + (24 + (x - 46) * 0.226) + 'q-4 -4 0 -7t0 -7', '#3b8f4a', 2); });
    s += ln(196, 12, 196, 58, 'c2', 2.4, '5 4') + tx(116, 14, 'neritic zone', { a: 'm', b: 1, c: 'c2' }) + tx(300, 14, 'the open ocean', { a: 'm' }) + tx(210, 48, '200 m', { b: 1, c: INK }) + tx(110, 76, 'continental shelf', { a: 'm', c: INK, b: 1 }) + tx(332, 100, 'dark and cold', { a: 'm', c: '#ffffff' });
    return [420, 172, s];
  };

  F.radiation = function () {
    var s = bx(10, 90, 190, 60, ROCK2, INK, 1.2) + bx(10, 26, 190, 64, ROCK, INK, 1.2), sh = function (x, y, k, tree) { var I = tree ? 'ink' : INK; return k === 0 ? pa('M' + (x - 8) + ' ' + y + 'a8 7 0 0 1 16 0z', I, 1.4, 'paper') : k === 1 ? ci(x, y - 4, 5.5, 'paper', I, 1.4) + ci(x, y - 4, 2, 'none', I, 1.2) : k === 2 ? ov(x, y - 4, 9, 5, 'paper', I, 1.4) + ln(x - 6, y - 4, x + 6, y - 4, I, 1.2) : k === 3 ? pa('M' + x + ' ' + (y - 11) + 'l3 6l6 0l-5 4l2 6l-6 -4l-6 4l2 -6l-5 -4l6 0z', I, 1.3, 'paper') : k === 4 ? pa('M' + (x - 9) + ' ' + (y - 4) + 'q9 -8 15 0q-6 8 -15 0m15 0l5 -5v10z', I, 1.3, 'paper') : pa('M' + x + ' ' + (y - 12) + 'l7 12h-14z', I, 1.4, 'paper'); };
    s += sh(50, 126, 0) + sh(150, 134, 0) + [0, 1, 2, 3, 4, 5].map(function (k) { return sh(28 + k * 29, 50 + (k % 2) * 8, k) + sh(40 + k * 28, 80 - (k % 2) * 6, (k + 2) % 6); }).join('');
    s += tx(105, 18, 'younger: many kinds', { a: 'm', b: 1 }) + tx(105, 166, 'older: few kinds', { a: 'm', b: 1 });
    s += ln(300, 160, 300, 100, 'c2', 4) + [[-70, 0], [-42, 1], [-14, 2], [14, 3], [42, 4], [70, 5]].map(function (q) { return pa('M300 100Q' + (300 + q[0] * 0.3) + ' 66 ' + (300 + q[0]) + ' 50', 'c2', 2.6) + sh(300 + q[0], 44, q[1], 1); }).join('') + tx(316, 124, 'one kind') + tx(316, 140, 'becomes many');
    return [430, 172, s];
  };

  F.exfoliate = function () {
    var s = bx(8, 20, 180, 62, ROCK2, INK, 1.2) + bx(8, 82, 180, 66, '#d9c3c6', INK, 1.2) + ln(8, 41, 188, 41, INK, 1) + ln(8, 62, 188, 62, INK, 1) + [48, 98, 148].map(function (x) { return ar(x, 86, x, 104, '#1c63a5', 2.4); }).join('') + tx(98, 128, 'granite, under pressure', { a: 'm', c: INK, b: 1, z: 12 }) + tx(98, 14, 'kilometers of rock', { a: 'm' });
    s += ar(198, 90, 224, 90, 'ink', 2.2) + pa('M236 148Q240 62 326 56Q412 62 416 148Z', INK, 1.4, '#d9c3c6') + [12, 24, 37].map(function (d) { return pa('M' + (236 + d) + ' 148Q' + (240 + d) + ' ' + (62 + d) + ' 326 ' + (56 + d) + 'Q' + (412 - d) + ' ' + (62 + d) + ' ' + (416 - d) + ' 148', INK, 1.6); }).join('') + pa('M392 74q16 14 22 34l12 -4q-8 -26 -24 -38z', INK, 1.4, '#d9c3c6') + [290, 326, 362].map(function (x) { return ar(x, 50 + Math.abs(x - 326) * 0.12, x, 32 + Math.abs(x - 326) * 0.12, 'c2', 2.4); }).join('') + tx(326, 16, 'the load is gone: it swells', { a: 'm', b: 1, c: 'c2' }) + tx(326, 132, 'curved sheets', { a: 'm', c: INK });
    return [430, 156, s];
  };

  F.folds = function () {
    var s = '', f = [['anticline', 'bends up', function (t) { return -26 * Math.exp(-Math.pow((t - 0.5) * 4.2, 2)); }], ['syncline', 'bends down', function (t) { return 26 * Math.exp(-Math.pow((t - 0.5) * 4.2, 2)) - 26; }], ['monocline', 'one step', function (t) { return 28 / (1 + Math.exp(-(t - 0.5) * 14)) - 28; }]];
    f.forEach(function (q, k) { var x = 10 + k * 140, w = 120, j, y0 = 62, hot = k === 2, pt = function (d) { var p = [], t; for (t = 0; t <= 1.001; t += 0.05) p.push([x + t * w, y0 + d + q[2](t)]); return p; }; for (j = 0; j < 4; j++) s += pa(poly(pt(j * 14)) + 'L' + poly(pt(j * 14 + 14).reverse()).slice(1) + 'Z', INK, 1.2, [ROCK2, ROCK3, '#e6d9b8', ROCK][j]); s += tx(x + w / 2, 142, q[0], { a: 'm', b: 1, c: hot ? 'c2' : 'ink' }) + tx(x + w / 2, 158, q[1], { a: 'm', c: S }); });
    return [420, 166, s];
  };

  F.tsunami = function () {
    var s = '', W = 'M0 58Q40 48 80 58T160 58Q190 46 220 58T272 58Q292 36 312 58Q322 62 330 58Q344 16 362 30Q352 34 360 58L420 62';
    s += pa(W + 'V160H0Z', 'none', 0, SEA) + pa(W, '#2f78b7', 2.6) + pa('M0 150H150Q230 146 290 96Q340 66 420 50V166H0Z', INK, 1.4, ROCK2);
    s += ar(20, 90, 130, 90, '#1c63a5', 3.4) + tx(76, 110, '5 km deep:', { a: 'm', c: INK }) + tx(76, 126, '800 km/h', { a: 'm', b: 1, c: INK }) + ar(238, 82, 268, 82, '#1c63a5', 3) + tx(330, 118, '10 m deep:', { a: 'm', c: INK }) + tx(330, 134, '36 km/h', { a: 'm', b: 1, c: INK }) + tx(66, 40, 'under a meter high', { a: 'm' }) + tx(330, 14, 'many meters high', { a: 'm' });
    return [420, 170, s];
  };

  F.chromatic = function () {
    var s = ov(110, 84, 14, 62, 'l1', 'c1', 2) + ln(20, 84, 410, 84, S, 1.2, '4 4');
    [34, 134].forEach(function (y) { var g = y < 84 ? 1 : -1; s += ln(20, y, 110, y, 'ink', 2.4) + ln(110, y, 110 + 150 * 1.35, y + g * 50 * 1.35, '#2f5fd0', 2.4) + ln(110, y, 110 + 210 * 1.2, y + g * 50 * 1.2, '#d42a2a', 2.4); });
    s += ci(260, 84, 5, '#2f5fd0') + ci(320, 84, 5, '#d42a2a') + tx(260, 40, 'blue', { a: 'm', b: 1, c: '#2f5fd0' }) + ar(260, 46, 260, 76, S, 1.6) + tx(326, 40, 'red', { a: 'm', b: 1, c: '#d42a2a' }) + ar(322, 46, 320, 76, S, 1.6) + tx(56, 26, 'white light', { a: 'm' }) + tx(372, 140, 'coloured edges', { a: 'm', c: S }) + tx(214, 158, 'one lens cannot focus both on the same place', { a: 'm', c: S });
    return [420, 166, s];
  };

  F.wobble = function () {
    var s = '', row = function (y, d, c, t, u) { var X = 236, o = bx(6, y - 28, 300, 56, NIGHT, null, 0, 6); o += ov(X, y, 40, 16, 'none', '#7f93a5', 1.3) + ci(X, y, 2, '#ffffff') + ci(X, y - d * 11, 11, '#f6c945') + ci(X, y + d * 16, 4, '#9fc4e6') + pa(wave(40, 200, y, 9, d > 0 ? 12.3 : 26.7), c, 2.4); return o + tx(318, y - 6, t, { b: 1, c: c }) + tx(318, y + 11, u, { z: 11.5 }); };
    s += row(34, 1, '#4f8ff0', 'toward us', 'squeezed: bluer') + row(110, -1, '#f0573f', 'away from us', 'stretched: redder') ;
    s += ar(212, 23, 190, 23, '#ffffff', 2) + ar(258, 121, 280, 121, '#ffffff', 2) + tx(204, 158, 'star (large) and planet (small) around their centre of mass', { a: 'm', c: S, z: 11.5 });
    return [430, 166, s];
  };

  F.orbitshapes = function () {
    var s = '', X = 92, Y = 88, q = 26, c = function (e, col, w, lim) { var p = [], t; for (t = -lim; t <= lim; t += 2) { var r2 = q * (1 + e) / (1 + e * Math.cos(t * D)); p.push([X - r2 * Math.cos(t * D), Y - r2 * Math.sin(t * D)]); } return pa(poly(p) + (lim === 180 ? 'Z' : ''), col, w); };
    s += c(0, 'soft', 2, 180) + c(0.72, 'c1', 2.6, 180) + clip(0, 0, 290, 176, c(1, 'c2', 3.4, 128) + c(1.7, 'c4', 2.4, 116)) + ci(X, Y, 11, '#f6c945', '#d99a14', 1.6);
    s += tx(300, 30, 'hyperbola: it never returns', { c: 'c4', z: 12 }) + tx(300, 62, 'parabola: energy zero,', { b: 1, c: 'c2', z: 12 }) + tx(300, 77, 'it only just escapes', { b: 1, c: 'c2', z: 12 }) + tx(300, 110, 'ellipse: it comes back', { c: 'c1', z: 12 }) + tx(300, 142, 'circle: it stays close', { c: S, z: 12 });
    return [450, 176, s];
  };

  F.airlayers = function () {
    var s = '', y = function (h) { return 174 - h * 0.4; }, B = [[0, 12, '#bfe0f5', 'troposphere: weather'], [12, 50, '#8fc1e6', 'stratosphere: ozone'], [50, 85, '#5a93c8', 'mesosphere: meteors burn'], [85, 430, '#22466e', 'thermosphere']];
    B.forEach(function (q) { s += bx(60, y(q[1]), 180, y(q[0]) - y(q[1]), q[2]); });
    s += many(9, function (k) { var x = 70 + k * 19; return pa('M' + x + ' ' + y(110) + 'q5 -14 1 -28t3 -' + (18 + (k * 7) % 14), '#5fe08a', 4); }) + bx(136, y(400) - 3, 28, 6, '#ffffff') + bx(126, y(400) - 7, 7, 14, '#9fc4e6') + bx(167, y(400) - 7, 7, 14, '#9fc4e6');
    [0, 100, 200, 300, 400].forEach(function (h) { s += tx(54, y(h) + 4, h, { a: 'e', z: 11.5 }); });
    s += tx(20, 88, 'height (km)', { a: 'm', r: -90, z: 11.5 }) + tx(250, 18, 'the space station, 400 km', { z: 12 }) + tx(250, 92, 'auroras, 100 to 300 km', { b: 1, c: 'c3', z: 12.5 }) + tx(250, 60, 'thermosphere', { b: 1 });
    s += tx(250, y(67) + 2, 'mesosphere: meteors', { z: 11.5, c: S }) + tx(250, y(30) + 5, 'stratosphere: ozone', { z: 11.5, c: S }) + tx(250, y(0) + 5, 'troposphere: weather', { z: 11.5, c: S });
    return [420, 184, s];
  };

  F.springtide = function () {
    var s = '', E = function (x, y, a, b) { return ov(x, y, a, b, SEA, '#2f78b7', 1.6) + ci(x, y, 15, '#4c9a5a', INK, 1.2); };
    s += ci(-6, 46, 42, '#f6c945') + E(218, 46, 33, 17) + ci(150, 46, 7, 'fill', 'ink', 1.6) + ci(286, 46, 7, 'paper', 'ink', 1.6) + tx(150, 72, 'new', { a: 'm', b: 1 }) + tx(286, 72, 'full', { a: 'm', b: 1 }) + ln(40, 46, 138, 46, S, 1.2, '4 4') + ln(296, 46, 310, 46, S, 1.2, '4 4') + tx(318, 42, 'spring tide:', { b: 1, c: 'c2' }) + tx(318, 58, 'the highest', { c: 'c2' });
    s += ci(-6, 132, 42, '#f6c945') + E(218, 132, 21, 25) + ci(218, 88, 7, 'l5', 'ink', 1.6) + ln(40, 132, 190, 132, S, 1.2, '4 4') + tx(232, 94, 'quarter', { b: 1 }) + tx(318, 128, 'neap tide:', { b: 1, c: 'c1' }) + tx(318, 144, 'the smallest range', { c: 'c1', z: 12 }) + tx(50, 90, 'Sun', { b: 1 });
    return [430, 176, clip(0, 0, 430, 176, s)];
  };

  F.oceancrust = function () {
    var s = bx(10, 8, 230, 16, SEA), k;
    s += bx(10, 24, 230, 34, '#6f7f73') + clip(10, 24, 230, 34, many(24, function (k) { return ov(16 + (k % 12) * 21 - (k > 11) * 10, 32 + Math.floor(k / 12) * 17, 11, 8.5, '#8fa294', INK, 1.2); })) + bx(10, 58, 230, 44, '#7d6f66') + many(23, function (k) { return bx(10 + k * 10, 58, 10, 44, k % 2 ? '#94857a' : '#6d6058', INK, 0.8); }) + bx(10, 102, 230, 44, '#4f5b66', INK, 1) + [112, 122, 132].map(function (y) { return ln(16, y, 234, y, '#7f8d99', 1.4); }).join('') + bx(10, 146, 230, 22, '#8aa35a', INK, 1);
    s += bx(10, 24, 230, 144, 'none', INK, 1.4);
    s += tx(250, 20, 'sea water', { c: S, z: 12 }) + tx(250, 46, 'pillow lava', { b: 1 }) + tx(250, 62, 'cooled in the water', { z: 11.5, c: S }) + tx(250, 84, 'sheeted dikes', { b: 1 }) + tx(250, 100, 'filled cracks', { z: 11.5, c: S }) + tx(250, 122, 'layered gabbro', { b: 1, c: 'c2' }) + tx(250, 138, 'from the magma chamber', { z: 11.5, c: S }) + tx(250, 162, 'mantle', { z: 12 });
    return [420, 174, s];
  };

  F.horst = function () {
    var s = '', C = [ROCK2, ROCK3, '#e6d9b8', ROCK], blk = function (a, b, c, d, dy) { var o = '', j, n = 4, h = 22, xl = function (y) { return a + (c - a) * y / 88; }, xr = function (y) { return b + (d - b) * y / 88; }; for (j = 0; j < n; j++) o += pa(poly([[xl(j * h), 34 + dy + j * h], [xr(j * h), 34 + dy + j * h], [xr(j * h + h), 34 + dy + j * h + h], [xl(j * h + h), 34 + dy + j * h + h]]) + 'Z', INK, 1.1, C[j]); return o; };
    s += blk(10, 126, 10, 156, 0) + blk(136, 286, 166, 256, 26) + blk(296, 412, 266, 412, 0);
    s += ln(129, 30, 168, 146, 'c2', 3) + ln(293, 30, 254, 146, 'c2', 3) + ar(211, 30, 211, 56, 'c2', 3) + tx(211, 22, 'graben', { a: 'm', b: 1, c: 'c2' }) + tx(66, 22, 'horst', { a: 'm', b: 1 }) + tx(356, 22, 'horst', { a: 'm', b: 1 }) + ar(66, 164, 14, 164, 'c1', 3.4) + ar(356, 164, 408, 164, 'c1', 3.4) + tx(211, 169, 'the crust is pulled apart', { a: 'm', b: 1, c: 'c1' });
    return [424, 176, s];
  };

  F.margins = function () {
    var s = bx(8, 44, 404, 26, SEA) + bx(8, 70, 404, 72, '#e9ab5e');
    s += pa('M8 72Q50 70 74 74L128 118L112 124L64 92H8Z', INK, 1.2, '#7d6f66') + pa('M70 72L84 46L94 28L106 46H196L216 60L236 72L240 98H120Q96 90 70 74Z', INK, 1.2, ROCK2) + pa('M236 72H296L306 62H312V94H238Z', INK, 1.2, '#7d6f66') + pa('M312 62L322 72H382L396 58H412V96H312Z', INK, 1.2, '#7d6f66') + pa('M380 74L396 50H412V100H384Z', INK, 1.2, ROCK2) + pa('M304 142Q309 110 309 64L311 64Q313 110 318 142Z', 'none', 0, '#d8431f') + pa('M92 30l-3 -8l5 5l1 -7l2 7l5 -4l-3 7z', 'none', 0, '#d8431f');
    s += tx(66, 14, 'active coast', { a: 'm', b: 1, c: 'c2' }) + ar(66, 20, 80, 42, 'c2', 1.8) + tx(208, 14, 'passive coast', { a: 'm', b: 1, c: 'c1' }) + ar(212, 20, 214, 50, 'c1', 1.8) + tx(332, 14, 'plate boundary', { a: 'm', b: 1 }) + ar(318, 20, 311, 56, 'ink', 1.8) + tx(156, 82, 'North America', { a: 'm', b: 1, c: INK }) + tx(272, 86, 'one plate', { a: 'm', z: 11.5, c: '#ffffff' }) + tx(398, 84, 'Africa', { a: 'm', z: 10.5, b: 1, c: INK }) + tx(40, 58, 'Pacific', { a: 'm', z: 11.5, c: INK }) + tx(262, 60, 'Atlantic', { a: 'm', z: 11.5, c: INK });
    return [420, 148, s];
  };

  F.scarps = function () {
    var s = '', P = function (x, r2, c, n) { return ci(x, 80, r2, '#b8aca0', INK, 1.6) + ci(x, 80, c, '#7a6a5e', INK, 1.4) + tx(x, 85, 'iron', { a: 'm', b: 1, c: '#ffffff' }); };
    s += P(66, 56, 44) + tx(66, 154, 'hot and large', { a: 'm' }) + ar(128, 80, 152, 80, 'ink', 2.2) + P(210, 48, 36) + tx(210, 154, 'cooled and smaller', { a: 'm' }) + ar(210, 14, 210, 28, 'c1', 2.2) + ar(210, 142, 210, 131, 'c1', 2.2);
    s += pa('M286 84H336L366 62H420V130H286Z', 'none', 0, '#b8aca0') + pa('M286 84H342L304 130H286Z', INK, 1.4, '#a2968a') + pa('M342 84L330 70Q346 56 366 58H424V130H304Z', INK, 1.4, '#c9beb2') + ar(394, 100, 352, 100, 'c2', 3) + ar(292, 112, 304, 112, 'c1', 2.4) + tx(356, 38, 'a cliff', { a: 'm', b: 1, c: 'c2' }) + ar(350, 43, 340, 56, 'c2', 1.8) + tx(356, 148, 'one block is pushed', { a: 'm' }) + tx(356, 163, 'over the next', { a: 'm' });
    return [430, 170, s];
  };

  F.venusphases = function () {
    var s = bx(0, 0, 300, 176, NIGHT, null, 0, 6), X = 170, Y = 88, R = 62, ph = function (x, y, r2, f) { var a = Math.atan2(Y - y, X - x); return ci(x, y, r2, '#41505e') + pa('M' + (x + r2 * Math.cos(a + Math.PI / 2)) + ' ' + (y + r2 * Math.sin(a + Math.PI / 2)) + 'A' + r2 + ' ' + r2 + ' 0 0 0 ' + (x + r2 * Math.cos(a - Math.PI / 2)) + ' ' + (y + r2 * Math.sin(a - Math.PI / 2)) + 'Z', 'none', 0, '#fff0c2'); };
    s += ci(X, Y, R, 'none', '#7f93a5', 1.4, '4 4') + ci(X, Y, 13, '#f6c945') + ph(X - R, Y, 9) + ph(X + R, Y, 9) + ph(X, Y - R, 9) + ph(X, Y + R, 9) + ci(26, Y, 10, '#3f8fd0') + tx(26, Y + 28, 'Earth', { a: 'm', c: '#ffffff', z: 12 });
    s += tx(X - R, Y - 18, 'new', { a: 'm', b: 1, c: '#ffffff' }) + tx(X + R + 14, Y - 14, 'full', { b: 1, c: '#ffffff' }) + ar(40, Y, 90, Y, '#ffffff', 1.4, { dash: '4 4' });
    s += tx(312, 34, 'what we see', { b: 1 }) + ci(328, 62, 15, '#41505e', S, 1.4) + tx(350, 66, 'new') + ci(328, 100, 11, '#41505e', S, 1.4) + pa('M328 89A11 11 0 0 1 328 111Z', 'none', 0, '#fff0c2') + tx(350, 104, 'half') + ci(328, 134, 7, '#fff0c2', S, 1.4) + tx(350, 138, 'full, and small');
    return [440, 176, s];
  };

  F.cno = function () {
    var s = '', X = 146, Y = 90, R = 64, N = [['^{12}C', 90, 'c2'], ['^{13}N', 30], ['^{13}C', -30], ['^{14}N', -90], ['^{15}O', -150], ['^{15}N', 150]], P = { 0: 'in', 2: 'in', 3: 'in', 5: 'out' };
    N.forEach(function (q, k) { var a = q[1] * D, x = X + R * Math.cos(a), y = Y - R * Math.sin(a); s += arc(X, Y, R, q[1] - 19, q[1] - 41, 'ink', 2.2, { head: 1, z: 8 }) + ci(x, y, 17, k ? 'l1' : 'l2', k ? 'c1' : 'c2', 2) + tx(x, y + 5, q[0], { a: 'm', b: 1 }); });
    [[62, 0], [-62, 0], [-118, 0], [122, 0]].forEach(function (q) { var a = q[0] * D, x1 = X + (R + 34) * Math.cos(a), y1 = Y - (R + 26) * Math.sin(a), x2 = X + (R + 8) * Math.cos(a), y2 = Y - (R + 8) * Math.sin(a); s += ci(x1, y1, 8, 'c5') + tx(x1, y1 + 4.5, 'p', { a: 'm', b: 1, c: 'paper', z: 12 }) + ar(x1 + (x2 - x1) * 0.35, y1 + (y2 - y1) * 0.35, x2, y2, 'c5', 1.8); });
    s += tx(X, Y - 2, 'carbon', { a: 'm', c: S }) + tx(X, Y + 14, 'comes back', { a: 'm', c: S }) + ar(106, 28, 60, 14, 'c3', 2) + tx(54, 16, 'helium', { a: 'e', b: 1, c: 'c3' });
    s += tx(272, 60, '4 protons in', { b: 1, c: 'c5' }) + tx(272, 82, '1 helium nucleus out', { b: 1, c: 'c3' }) + tx(272, 112, 'carbon is a catalyst') + tx(272, 134, 'the main source in stars', { c: S, z: 12 }) + tx(272, 149, 'heavier than the Sun', { c: S, z: 12 });
    return [424, 180, s];
  };

  F.losing = function () {
    var s = '', one = function (x, up, t, u, hot) { var W = 194, c = x + W / 2, wt = up ? 'M' + x + ' 66Q' + (c - 40) + ' 72 ' + (c - 22) + ' 80H' + (c + 22) + 'Q' + (c + 40) + ' 72 ' + (x + W) + ' 66V150H' + x + 'Z' : 'M' + x + ' 124Q' + c + ' 106 ' + (x + W) + ' 124V150H' + x + 'Z';
      var o = pa('M' + x + ' 46H' + (c - 34) + 'L' + (c - 14) + ' 88H' + (c + 14) + 'L' + (c + 34) + ' 46H' + (x + W) + 'V150H' + x + 'Z', INK, 1.2, ROCK2) + pa(wt, 'none', 0, SEA) + pa('M' + (c - 27) + ' 60L' + (c - 14) + ' 88H' + (c + 14) + 'L' + (c + 27) + ' 60Z', INK, 1.2, '#3f8fd0');
      if (up) o = pa('M' + x + ' 46H' + (c - 34) + 'L' + (c - 14) + ' 88H' + (c + 14) + 'L' + (c + 34) + ' 46H' + (x + W) + 'V150H' + x + 'Z', INK, 1.2, ROCK2) + pa('M' + x + ' 56Q' + (c - 50) + ' 62 ' + (c - 26) + ' 63L' + (c - 14) + ' 88H' + (c + 14) + 'L' + (c + 26) + ' 63Q' + (c + 50) + ' 62 ' + (x + W) + ' 56V150H' + x + 'Z', 'none', 0, SEA) + pa('M' + (c - 26) + ' 63L' + (c - 14) + ' 88H' + (c + 14) + 'L' + (c + 26) + ' 63Z', INK, 1.2, '#3f8fd0') + ar(c - 62, 100, c - 28, 82, INK, 2.4) + ar(c + 62, 100, c + 28, 82, INK, 2.4) + ar(c, 122, c, 96, INK, 2.4);
      else o += ar(c - 16, 92, c - 26, 108, INK, 2.4) + ar(c, 92, c, 110, INK, 2.4) + ar(c + 16, 92, c + 26, 108, INK, 2.4);
      return o + tx(c, 16, t, { a: 'm', b: 1, c: hot ? 'c2' : 'ink' }) + tx(c, 33, u, { a: 'm', z: 11.5, c: S }); };
    s += one(8, 0, 'losing stream', 'above the water table', 1) + one(218, 1, 'gaining stream', 'below the water table') + tx(105, 142, 'groundwater', { a: 'm', c: INK, z: 12 }) + tx(315, 142, 'groundwater', { a: 'm', c: INK, z: 12 });
    return [420, 158, s];
  };

  F.quakedepth = function () {
    var s = '', X = [10, 150, 290], w = 120, star = function (x, y, c) { return pa('M' + x + ' ' + (y - 6) + 'l2 4l4 0l-3 3l1 5l-4 -3l-4 3l1 -5l-3 -3l4 0z', 'none', 0, c); };
    X.forEach(function (x) { s += bx(x, 34, w, 110, '#e9ab5e'); });
    s += bx(10, 34, 62, 12, '#7d6f66') + bx(72, 28, 58, 20, ROCK2) + pa('M60 34H74L122 134L110 140Z', INK, 1, '#7d6f66') + [[72, 42], [80, 58], [88, 74], [96, 92], [104, 108], [112, 126]].map(function (q) { return star(q[0], q[1], '#d42a2a'); }).join('');
    s += bx(150, 34, 56, 9, '#7d6f66') + bx(214, 34, 56, 9, '#7d6f66') + pa('M202 144Q208 90 207 34H213Q212 90 218 144Z', 'none', 0, '#d8431f') + star(200, 40, '#d42a2a') + star(220, 40, '#d42a2a') + star(188, 39, '#d42a2a') + bx(290, 30, w, 20, ROCK2) + star(330, 40, '#d42a2a') + star(362, 42, '#d42a2a');
    s += tx(70, 16, 'plates meet', { a: 'm', b: 1 }) + tx(210, 16, 'plates part', { a: 'm', b: 1 }) + tx(350, 16, 'inside a plate', { a: 'm', b: 1 }) + tx(70, 162, 'down to 700 km', { a: 'm', c: 'c2', b: 1 }) + tx(210, 162, 'shallow', { a: 'm' }) + tx(350, 162, 'shallow', { a: 'm' });
    return [420, 170, s];
  };

  F.balmer = function () {
    var s = '', f = 1.001, x = function (n) { return 40 + (n - 420) * 1.35; }, L = [['gamma', 434, '#6a3fd0'], ['beta', 486.1, '#2f8fd0'], ['alpha', 656.3, '#d42a2a']];
    s += bx(30, 18, 360, 34, NIGHT) + tx(34, 12, 'hydrogen lines (nm)', { c: S, z: 11.5 }) + L.map(function (q) { return ln(x(q[1]), 18, x(q[1]), 52, q[2], 4) + tx(x(q[1]), 68, q[1] === 434 ? '434' : q[1], { a: 'm', z: 11.5 }) + tx(x(q[1]), 84, q[0], { a: 'm', b: 1 }); }).join('');
    s += tx(30, 112, 'shift at 0.1%:', { b: 1 }) + [['gamma', 0.434], ['beta', 0.486], ['alpha', 0.656]].map(function (q, k) { var y = 102 + k * 22; return tx(190, y + 11, q[0], { a: 'e' }) + bx(198, y, q[1] * 220, 14, ['c4', 'c1', 'c2'][k], null, 0, 2) + tx(204 + q[1] * 220, y + 11, q[1].toFixed(2) + ' nm', { b: 1 }); }).join('');
    return [420, 170, s];
  };

  F.massshare = function () {
    return [420, 118, tx(76, 14, 'share of the mass (dark) and of the volume (light)', { c: S, z: 11.5 }) + [['mantle', 67.3, 84], ['core', 32.3, 15.5], ['crust', 0.4, 0.9]].map(function (q, k) { var y = 22 + k * 32; return tx(68, y + 17, q[0], { a: 'e', b: !k }) + bx(76, y, Math.max(1.5, q[1] * 3), 13, k ? 'c1' : 'c2') + bx(76, y + 13, Math.max(1.5, q[2] * 3), 11, k ? 'l1' : 'l2', k ? 'c1' : 'c2', 1) + tx(82 + q[1] * 3, y + 11, k === 2 ? 'less than 1%' : Math.round(q[1]) + '%', { b: 1, z: 12 }); }).join('')];
  };

  F.pangaea = function () {
    var s = '', x = function (m) { return 20 + (700 - m) * 0.55; }, b = function (a, z, c, t, y, k) { return bx(x(a), y, x(z) - x(a), 26, c, k, 1.6, 4) + tx((x(a) + x(z)) / 2, y + 18, t, { a: 'm', b: 1, z: 12 }); };
    s += b(539, 252, 'l1', 'Paleozoic', 30, 'c1') + b(252, 66, 'l3', 'Mesozoic', 30, 'c3') + bx(x(66), 30, x(0) - x(66), 26, 'l5', 'c5', 1.6, 4) + tx(x(33), 22, 'Cenozoic', { a: 'm', z: 11.5 });
    s += b(335, 200, 'l2', 'Pangaea', 70, 'c2') + ln(x(200), 96, x(0), 96, 'c2', 2, '5 4') + tx(x(100), 88, 'breaking up', { a: 'm', c: 'c2' }) + tx(x(650), 84, 'Rodinia', { a: 'm', c: S }) + tx(x(650), 99, 'breaking up', { a: 'm', c: S }) + ln(x(700), 116, x(0), 116, 'ink', 1.8);
    [700, 600, 500, 400, 300, 200, 100, 0].forEach(function (m) { s += ln(x(m), 112, x(m), 120, 'ink', 1.4) + tx(x(m), 134, m, { a: 'm', z: 11.5 }); });
    return [420, 160, s + tx(212, 153, 'million years ago', { a: 'm', c: S })];
  };
})(Figs.F, Figs.k);
