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

  F.bowen = function (arg) {
    var both = arg === 'both', s = '', L = [['Olivine', !both], ['Pyroxene'], ['Amphibole'], ['Biotite']];
    s += ar(26, 20, 26, 172, 'c1', 4, { z: 13 }) + tx(38, 18, 'hot magma', { b: 1, c: 'c2' }) + tx(38, 178, 'cooler', { b: 1, c: 'c1' });
    L.forEach(function (q, k) { var y = 26 + k * 27; s += bx(112 + k * 9, y, 96, 22, q[1] ? 'l2' : 'fill', q[1] ? 'c2' : S, q[1] ? 2.6 : 1.3, 5) + tx(160 + k * 9, y + 15.5, q[0], { a: 'm', b: q[1] }); });
    s += pa('M276 26h100l-18 103h-82z', both ? 'c2' : S, both ? 2.6 : 1.3, both ? 'l2' : 'fill') + tx(320, 62, 'plagioclase', { a: 'm', b: both }) + tx(320, 78, 'feldspar', { a: 'm', b: both }) + (both ? tx(326, 16, 'little by little', { a: 'm', c: 'c2', b: 1 }) : '') + tx(320, 100, 'calcium to', { a: 'm', z: 11, c: S }) + tx(320, 113, 'sodium', { a: 'm', z: 11, c: S });
    s += bx(150, 136, 200, 20, 'fill', S, 1.3, 5) + tx(250, 150.5, 'potassium feldspar, muscovite', { a: 'm', z: 11.5 }) + bx(190, 160, 120, 21, 'l1', 'c1', 2, 5) + tx(250, 175, 'Quartz: last', { a: 'm', b: 1 }) + tx(both ? 176 : 160, 16, both ? 'step by step' : 'first', { a: 'm', c: both ? 'ink' : 'c2', b: 1 });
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

  F.moonrise = function (arg) {
    var X = function (h) { return 116 + h * 292 / 30; }, s = '';
    s += bx(X(0), 20, X(6) - X(0), 126, 'fill') + bx(X(6), 20, X(18) - X(6), 126, 'l5') + bx(X(18), 20, X(30) - X(18), 126, 'fill');
    [[0, 'midnight'], [6, 'sunrise'], [12, 'noon'], [18, 'sunset'], [24, 'midnight'], [30, '']].forEach(function (q) { s += ln(X(q[0]), 20, X(q[0]), 146, 'grid', 1.2) + tx(X(q[0]), 14, q[1], { a: q[0] ? 'm' : 'm', z: 11 }); });
    [['new', 6, 'fill'], ['first quarter', 12, 'c2'], ['full', 18, 'c1'], ['third quarter', 0, 'c1']].forEach(function (q, k) {
      var y = 40 + k * 29, hot = k === (arg === 'full' ? 2 : 1); s += tx(108, y + 4.5, q[0], { a: 'e', b: hot, c: hot ? 'c2' : 'ink' }) + bx(X(q[1]), y - 8, X(12) - X(0), 16, hot ? 'l2' : 'l1', hot ? 'c2' : 'c1', hot ? 2.4 : 1.5, 8) + ar(X(q[1]) + 1, y + 7, X(q[1]) + 1, y - 13, hot ? 'c2' : 'c1', 2.4) + tx((X(q[1]) + X(q[1] + 12)) / 2, y + 4, hot ? (arg === 'full' ? 'the whole night' : 'noon to midnight') : 'up', { a: 'm', z: 11 });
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

  F.spectral = function (arg) {
    var s = '', T = [['O', 'over 30,000', '#7aa2ff', 21], ['B', '10,000 to 30,000', '#9dbbff', 18], ['A', '7,500 to 10,000', '#cfdcff', 16], ['F', '6,000 to 7,500', '#f4f2ff', 14.5], ['G', '5,200 to 6,000', '#ffe9a8', 13], ['K', '3,700 to 5,200', '#ffbf73', 11.5], ['M', '2,400 to 3,700', '#ff8a5c', 10]], hot = arg === 'two' ? { B: 1, M: 1 } : { A: 1, F: 1, M: 1 };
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

  F.moraines = function (arg) {
    var mid = arg === 'medial';
    var s = pa('M20 0H120L150 60L180 0H280Q270 70 236 130Q150 178 64 130Q30 70 20 0Z', '#8fb6d6', 1.6, ICE);
    s += pa('M26 0Q36 70 70 128', '#8c6f55', 7) + pa('M274 0Q264 70 230 128', '#8c6f55', 7) + pa('M150 60V148', mid ? 'c2' : '#8c6f55', mid ? 9 : 7) + pa('M56 140Q150 190 244 140', mid ? '#8c6f55' : 'c2', 9);
    s += ar(96, 34, 104, 104, '#1c63a5', 3) + ar(204, 34, 196, 104, '#1c63a5', 3) + tx(110, 84, 'flow', { c: '#1c63a5', b: 1, z: 12 });
    s += tx(296, 38, 'lateral: along the side', { b: 1 }) + ln(292, 34, 270, 44, S, 1.4) + tx(296, 84, 'medial: down the middle', { b: 1, c: mid ? 'c2' : 'ink' }) + ln(292, 80, 156, 116, S, 1.4) + tx(296, 146, 'end: across the front', { b: 1, c: mid ? 'ink' : 'c2' }) + ln(292, 142, 250, 144, S, 1.4) + pa('M150 0L132 0L150 40L168 0Z', INK, 1, ROCK3);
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

  /* ---------------------------------------------------------------- the third 50 questions */

  /* words centred on x: plain, and bold */
  function mt(x, y, s, c, z) { return tx(x, y, s, { a: 'm', c: c, z: z }); }
  function mb(x, y, s, c, z) { return tx(x, y, s, { a: 'm', b: 1, c: c, z: z }); }
  /* scattered but always the same: a number from 0 to 1 for item k */
  function rnd(k, salt) { return Math.abs(Math.sin(k * 12.9898 + salt * 78.233) * 43758.5453) % 1; }

  F.oceanacid = function () {
    var s = bx(4, 66, 412, 112, SEA) + pa('M4 66Q30 60 56 66T108 66T160 66T212 66T264 66T316 66T368 66T416 66', '#2f78a8', 2.2), box = function (x, y, a, b, l, c) { return bx(x - 46, y - 21, 92, 42, '#ffffff', c, 2, 7) + tx(x, y - 2, a, { a: 'm', b: 1, z: 14, c: INK }) + tx(x, y + 14, b, { a: 'm', z: 11, c: INK }); };
    s += box(62, 30, 'CO_2', 'in the air', 0, '#5a6b7a') + ar(62, 54, 62, 94, '#8a3d10', 3) + box(62, 118, 'CO_2', 'in the water', 0, '#5a6b7a') + ar(110, 118, 154, 118, INK, 2.2, { both: 1 }) + box(204, 118, 'H_2CO_3', 'carbonic acid', 0, '#b23a0e') + ar(252, 118, 296, 118, INK, 2.2, { both: 1 }) + box(346, 118, 'H^+ + HCO_3^−', 'ions', 0, '#5a6b7a');
    s += tx(132, 106, '+ H_2O', { a: 'm', z: 11, c: INK }) + mt(204, 164, 'the acid itself', INK) + mt(346, 164, 'more H^+: more acidic', INK) + tx(126, 34, 'More of it in the air means') + tx(126, 50, 'more of it in the sea.');
    return [420, 182, s];
  };

  F.pressurebelts = function () {
    var X = 24, Y = 168, r = 118, s, P = function (a, q) { return [X + q * Math.cos(a * D), Y - q * Math.sin(a * D)]; }, k;
    s = pa('M' + X + ' ' + Y + 'V' + (Y - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (X + r) + ' ' + Y + 'Z', S, 2, 'l1');
    [[0, 1, 'low', '0°'], [30, 0, 'high', '30°'], [60, 1, 'low', '60°'], [90, 0, 'high', 'pole']].forEach(function (q) { var a = P(q[0], r + 4), b = P(q[0], r + 32), c = P(q[0], r - 18), up = q[1], col = up ? 'c1' : 'c5'; s += (up ? ar(a[0], a[1], b[0], b[1], col, 3.4) : ar(b[0], b[1], a[0], a[1], col, 3.4)) + mb(c[0] + (q[0] === 90 ? 22 : 0), c[1] + 5, q[3]); });
    [15, 45, 75].forEach(function (a, i) { var u = P(a - 7, r + 17), v = P(a + 7, r + 17), n = i !== 0; s += n && i === 1 ? ar(u[0], u[1], v[0], v[1], S, 1.8) : ar(v[0], v[1], u[0], u[1], S, 1.8); });
    s += tx(212, 40, 'air rises: low pressure', { b: 1, c: 'c1' }) + tx(212, 56, 'clouds and rain, at 0° and 60°') + tx(212, 92, 'air sinks: high pressure', { b: 1, c: 'c5' }) + tx(212, 108, 'clear and dry, at 30° and the pole') + tx(212, 140, 'The large deserts lie near 30°.');
    return [420, 178, s];
  };

  F.twostars = function () {
    var s = '', one = function (x, t, w, q) { var o = ci(x, 82, 56, NIGHT), k, j; for (k = 0; k < 2; k++) for (j = 4; j > 0; j--) o += ci(x + (k ? q : -q), 82, w * j / 4, '#ffffff').replace('/>', ' opacity="' + (0.16 + (4 - j) * 0.16) + '"/>'); return o + mb(x, 16, t); };
    s += one(80, 'narrow telescope', 34, 11) + one(224, 'wide telescope', 9, 11) + mt(80, 158, 'one blur', 'c2') + mt(224, 158, 'two stars', 'c3') + tx(300, 60, 'The spot of each') + tx(300, 76, 'star is λ ÷ D wide.') + tx(300, 108, 'large D:') + tx(300, 124, 'small spots', { b: 1, c: 'c3' });
    return [424, 166, s];
  };

  F.teleray = function () {
    var Y = 70, s = ln(10, Y, 410, Y, S, 1.4, '5 4') + ov(46, Y, 8, 46, 'l1', 'c1', 2.2) + ov(366, Y, 4, 18, 'l1', 'c1', 2.2);
    [-1, 1].forEach(function (d) { s += ln(10, Y + d * 34, 46, Y + d * 34, 'c5', 2) + ln(46, Y + d * 34, 366, Y - d * 5.5, 'c5', 2) + ln(366, Y - d * 5.5, 410, Y - d * 5.5, 'c5', 2); });
    s += ci(320, Y, 3.4, 'c2') + ar(46, 130, 320, 130, 'c1', 1.8, { both: 1 }) + ar(320, 130, 366, 130, 'c2', 1.8, { both: 1 }) + mb(183, 148, 'objective: 90 cm', 'c1') + mb(343, 148, '1/3 cm', 'c2') + tx(60, 18, 'objective lens') + tx(392, 40, 'eyepiece', { a: 'e' }) + mb(210, 174, '90 ÷ 1/3 = 90 × 3 = ' + 90 * 3 + ' times', null, 15) + tx(424, 174, '(not to scale)', { a: 'e', z: 11, c: S });
    return [430, 182, s];
  };

  F.brinepool = function () {
    var s = '', pool = function (x, h, t, l) { var o = pa('M' + x + ' 48V136H' + (x + 88) + 'V48', S, 2.4) + bx(x + 1.5, 136 - 80 * h - l, 85, 80 * h, SEA); return o + mb(x + 44, 154, t[0], t[2]) + mt(x + 44, 170, t[1], S, 11.5); }, lay = function (x, y, h, c) { return bx(x + 1.5, y - h, 85, h, c); };
    s += pool(8, 1, ['sea water', 'all of it'], 0) + pool(112, 0.5, ['calcite', 'about half left'], 5) + lay(112, 136, 5, '#8f8f86') + pool(216, 0.22, ['gypsum', 'about 1/5 left', 'c2'], 17) + lay(216, 136, 5, '#8f8f86') + lay(216, 131, 12, '#e8a27c') + pool(320, 0.09, ['halite', 'about 1/10 left'], 32) + lay(320, 136, 5, '#8f8f86') + lay(320, 131, 12, '#e8a27c') + lay(320, 119, 15, '#c9d6de');
    [[104, 90]].forEach(function () { s += ar(60, 26, 372, 26, 'c5', 2.6); }); s += mt(210, 17, 'the Sun dries it up', 'c5');
    return [416, 178, s];
  };

  F.denitrif = function () {
    var s = '', L = [['NO_3^−', 'nitrate'], ['NO_2^−', 'nitrite'], ['NO', 'nitric oxide'], ['N_2O', 'nitrous oxide'], ['N_2', 'nitrogen']];
    L.forEach(function (q, k) { var x = 42 + k * 84, h = k === 3; s += bx(x - 33, 96, 66, 40, h ? 'l2' : 'fill', h ? 'c2' : S, h ? 2.6 : 1.6, 7) + mb(x, 121, q[0], h ? 'c2' : null, 15) + mt(x, 152, q[1], null, 11); if (k) s += ar(x - 50, 116, x - 34, 116, 'ink', 2.2); });
    s += pa('M294 92C290 72 304 62 294 40', 'c2', 3) + K.head(294, 34, -Math.PI / 2 - 0.2, 'c2', 10) + tx(306, 40, 'gets out into', { c: 'c2', b: 1 }) + tx(306, 56, 'the air', { c: 'c2', b: 1 }) + tx(10, 40, 'wet soil, no oxygen:') + tx(10, 56, 'bacteria breathe nitrate') + mt(210, 174, 'One oxygen after another is taken away.');
    return [420, 180, s];
  };

  F.diagen = function () {
    var s = '', k, c, r, one = function (x, sq, cem, t) { var o = bx(x, 24, 112, 104, cem ? '#d9a77a' : SEA, S, 1.8), i = 0; for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) { i++; o += ov(x + 15 + c * 27.5 + (r % 2 ? 5 : -2) * (sq ? 0.4 : 1), 24 + 13 + r * 26, sq ? 14.6 : 11 + rnd(i, 1) * 2, sq ? 12.4 : 10.5 + rnd(i, 2) * 2, i % 3 ? '#efe0b4' : '#d8c48c', '#7d6426', 1.5); } return clip(x, 24, 112, 104, o) + bx(x, 24, 112, 104, 'none', S, 1.8) + mb(x + 56, 148, t); };
    s += one(8, 0, 0, 'loose sand') + one(152, 1, 0, 'pressed together') + one(296, 1, 1, 'cemented') + ar(124, 76, 148, 76, 'ink', 2.4) + ar(268, 76, 292, 76, 'ink', 2.4) + mt(64, 165, 'water in the gaps') + mt(208, 165, 'smaller gaps') + mt(352, 165, 'sandstone');
    s += ar(208, 4, 208, 22, 'c2', 3) + ar(178, 4, 178, 22, 'c2', 3) + ar(238, 4, 238, 22, 'c2', 3);
    return [416, 172, s];
  };

  F.shieldvol = function () {
    var s = ln(4, 132, 416, 132, S, 2) + pa('M10 132C80 124 110 94 140 92H152C182 94 212 124 282 132Z', '#8a3d10', 2, '#e3b294') + pa('M146 92C130 98 104 112 70 122M146 92C166 98 192 112 222 122', '#d8480f', 3.4) + pa('M296 132C334 116 346 60 354 34H364C372 60 384 116 414 132Z', '#8a3d10', 2, '#c9b8a6');
    s += pa('M359 34C356 22 344 20 346 8M359 34C362 22 374 20 372 8', S, 2.4) + mb(146, 152, 'shield: runny basalt') + mb(355, 152, 'steep: sticky lava') + mt(146, 170, 'wide and low, slope of a few degrees', 'c2') + mt(355, 170, 'explodes') + mt(146, 80, 'the lava flows far');
    return [420, 178, s];
  };

  F.hiiregion = function () {
    var X = 112, Y = 90, s = bx(4, 4, 216, 172, NIGHT, null, 0, 8), k; s += ci(X, Y, 76, '#7a2230') + ci(X, Y, 60, '#a5303c') + ci(X, Y, 42, '#c5505a');
    for (k = 0; k < 8; k++) { var a = (k * 45 + 14) * D; s += pa(wave(24, 62, 0, 3.4, 13), '#cfe3ff', 1.8).replace('<path', '<path transform="translate(' + X + ' ' + Y + ') rotate(' + K.r(a / D) + ')"'); }
    s += ci(X, Y, 11, '#dcebff', '#ffffff', 1.6) + tx(X, 170, 'hydrogen gas', { a: 'm', c: '#e8eef4' }) + tx(X, 20, 'red glow', { a: 'm', c: '#ffc2c8' });
    s += tx(236, 36, '1. ultraviolet light from', {}) + tx(236, 52, 'a hot star', { b: 1 }) + tx(236, 82, '2. H + light → H^+ + e^−', { b: 1, c: 'c1' }) + tx(236, 112, '3. the electrons come back:') + tx(236, 128, 'red light', { b: 1, c: 'c2' }) + tx(236, 160, 'H II means ionized hydrogen');
    return [424, 180, s];
  };

  F.goe = function () {
    var g = plot({ at: [60, 12, 226, 130], x: [-4, 0], y: [1e-5, 3], logy: 1, xt: [[-4, '4'], [-3, '3'], [-2, '2'], [-1, '1'], [0, '0']], yt: [[1e-4, '0.01%'], [1e-2, '1%'], [1, '100%']], xl: 'billion years ago', yl: 'oxygen, today = 100%', yw: 44 }), s = g.s, P = [[-4, 2e-5], [-2.6, 2e-5], [-2.45, 6e-5], [-2.3, 0.02], [-2.1, 0.06], [-1.8, 0.02], [-0.9, 0.02], [-0.7, 0.1], [-0.54, 0.4], [-0.3, 1.4], [0, 1]].map(function (p) { return [g.X(p[0]), g.Y(p[1])]; });
    s += bx(g.X(-2.45), 12, g.X(-2.1) - g.X(-2.45), 130, 'l2') + pa(smooth(P), 'c1', 3) + tx(302, 40, 'Great Oxidation', { b: 1, c: 'c2' }) + tx(302, 56, '2.4 billion years ago', { c: 'c2' }) + tx(302, 90, 'Cyanobacteria gave off') + tx(302, 106, 'oxygen long before.') + tx(302, 134, 'Iron in the sea used') + tx(302, 150, 'it up at first.');
    return [448, 180, s];
  };

  F.bigfive = function () {
    var s = '', L = [['Ordovician', 445, 86], ['Devonian', 372, 75], ['Permian', 252, 96], ['Triassic', 201, 80], ['Cretaceous', 66, 76]];
    L.forEach(function (q, k) { var y = 8 + k * 30, hot = k === 2; s += tx(94, y + 16, q[0], { a: 'e', b: hot, c: hot ? 'c2' : null }) + bx(102, y, 200, 23, 'fill', null, 0, 3) + bx(102, y, 2 * q[2], 23, hot ? 'c2' : 'c1', null, 0, 3) + tx(312, y + 16, q[2] + '%', { b: 1, c: hot ? 'c2' : null }) + tx(420, y + 16, q[1] + ' million', { a: 'e', c: S, z: 11.5 }); });
    s += tx(102, 172, 'share of species that died out (estimates)') + tx(420, 172, 'years ago', { a: 'e', c: S, z: 11.5 });
    return [426, 178, s];
  };

  F.drainage = function () {
    var s = '', fr = function (x, t, hot) { return bx(x, 22, 124, 118, hot ? 'l2' : 'fill', hot ? 'c2' : S, hot ? 2.6 : 1.5, 6) + mb(x + 62, 158, t, hot ? 'c2' : null); }, R = function (d, w) { return pa(d, 'c1', w || 2.2); };
    s += fr(6, 'dendritic') + fr(148, 'radial') + fr(290, 'rectangular', 1) + R('M68 138V96L44 72L28 40M44 72L60 44M68 96L92 74L88 42M92 74L116 58M68 118L36 104L18 92M68 114L100 104L118 88') + mt(68, 175, 'like a tree') + mt(210, 175, 'from a peak') + mt(352, 175, 'along cracks');
    [0, 45, 90, 135, 180, 225, 270, 315].forEach(function (a) { var x = 210, y = 81, u = Math.cos(a * D), v = Math.sin(a * D); s += R('M' + K.r(x + u * 14) + ' ' + K.r(y + v * 14) + 'Q' + K.r(x + u * 34 - v * 7) + ' ' + K.r(y + v * 34 + u * 7) + ' ' + K.r(x + u * 52) + ' ' + K.r(y + v * 52)); }); s += pa('M200 88L210 72L220 88Z', S, 1.8, 'paper');
    s += R('M300 34V62H330V90H362V114H398V138') + R('M330 62V34M362 90V56H384V32M300 62V110H330V132M362 114H346V136M398 114V84H408');
    return [420, 182, s];
  };

  F.peatbog = function () {
    var s = '', k, W = 250; s += bx(6, 48, W, 26, SEA) + bx(6, 74, W, 62, '#7b5a36') + bx(6, 136, W, 34, '#a9a295');
    s += clip(6, 48, W, 122, many(46, function (k) { var x = 10 + rnd(k, 1) * (W - 24), y = 80 + rnd(k, 2) * 52; return ln(x, y, x + 10 + rnd(k, 3) * 8, y + 4 - rnd(k, 4) * 8, '#4a3318', 2); }));
    for (k = 0; k < 13; k++) { var x = 14 + k * 15.6; s += pa('M' + x + ' 52v-14M' + x + ' 42l-5 -6M' + x + ' 42l5 -6M' + x + ' 38v-6', 'c3', 2.2); }
    s += pa('M226 50V20M226 34l-9 8M226 34l9 8M226 26l-7 7M226 26l7 7', 'c3', 2.4) + tx(131, 66, 'still water, no oxygen', { a: 'm', b: 1, c: INK }) + tx(131, 110, 'peat: histosol', { a: 'm', b: 1, c: '#ffffff', z: 15 }) + tx(131, 158, 'old lake floor', { a: 'm', c: INK }) + tx(272, 46, 'moss grows on top') + tx(272, 78, 'dead moss sinks') + tx(272, 94, 'and does not rot') + tx(272, 126, 'dried, it burns;') + tx(272, 142, 'pressed for ages,') + tx(272, 158, 'it becomes coal');
    return [400, 176, s];
  };

  F.xenolith = function () {
    var s = bx(6, 8, 236, 160, '#e9b9a4', S, 2, 4), k; s += clip(6, 8, 236, 160, many(90, function (k) { var x = 8 + rnd(k, 1) * 230, y = 10 + rnd(k, 2) * 154; return ci(x, y, 1.6 + rnd(k, 3) * 1.6, k % 3 ? '#fbeee6' : '#6b4a40'); }));
    [[62, 52, 34, 22, 14], [168, 74, 40, 28, -18], [92, 126, 30, 20, 40], [204, 138, 20, 15, 0]].forEach(function (q) { var p = [], a; for (a = 0; a < 9; a++) p.push([q[0] + q[2] * (0.78 + 0.3 * rnd(a, q[0])) * Math.cos(a * 40 * D), q[1] + q[3] * (0.8 + 0.3 * rnd(a, q[1])) * Math.sin(a * 40 * D)]); s += pa(poly(p) + 'Z', '#20303a', 1.8, '#4c6472'); });
    s += tx(168, 78, 'xenolith', { a: 'm', b: 1, c: '#ffffff', z: 12 }) + tx(258, 46, '1. dark rock', { b: 1 }) + tx(258, 62, 'solid already') + tx(258, 94, '2. magma', { b: 1, c: 'c2' }) + tx(258, 110, 'breaks off pieces and') + tx(258, 126, 'hardens around them') + tx(258, 158, 'the pieces are older', { b: 1 });
    return [410, 176, s];
  };

  F.yardang = function () {
    var s = pa('M4 150H300', S, 2.4) + pa('M116 150C124 132 130 118 128 104C104 92 96 70 104 48C124 28 196 26 216 46C226 68 214 92 184 104C182 118 190 134 200 150Z', '#8a5a2a', 2.2, '#e3bd8a'), k, x, y;
    s += pa('M108 60C140 54 180 66 214 56M106 78C140 72 180 84 212 74', '#8a5a2a', 1.4);
    for (k = 0; k < 4; k++) { x = 8 + k * 26; s += pa('M' + x + ' 148Q' + (x + 13) + ' ' + (116 - (k % 2) * 6) + ' ' + (x + 26) + ' 148', 'c5', 1.6, 'none', '3 3'); }
    for (k = 0; k < 26; k++) s += ci(8 + rnd(k, 1) * 104, 146 - Math.pow(rnd(k, 2), 1.6) * 44, 2.2, 'c5'); s += ar(10, 40, 80, 40, 'c1', 3) + mt(44, 30, 'wind', 'c1') + ar(10, 92, 80, 92, 'c1', 3);
    s += tx(236, 48, 'high up: wind,') + tx(236, 64, 'but hardly any sand') + tx(236, 112, 'low down: grains hop', { b: 1, c: 'c5' }) + tx(236, 128, 'and grind the rock', { b: 1, c: 'c5' }) + mt(158, 168, 'narrow foot') ;
    return [400, 176, s];
  };

  F.burial = function () {
    var s = '', plant = function (x, y, c) { return pa('M' + x + ' ' + y + 'V' + (y - 34) + 'M' + x + ' ' + (y - 12) + 'l-13 -10M' + x + ' ' + (y - 12) + 'l13 -10M' + x + ' ' + (y - 24) + 'l-10 -9M' + x + ' ' + (y - 24) + 'l10 -9', c, 2.6); };
    s += bx(6, 112, 190, 58, '#c9a877') + bx(220, 112, 196, 58, '#c9a877') + bx(220, 134, 196, 16, '#2e2a26') + plant(60, 112, 'c3') + plant(276, 112, 'c3') + ln(130, 108, 164, 102, '#7b5a36', 5);
    s += mb(101, 16, 'the plant rots') + mb(318, 16, 'the plant is buried', 'c2') + qa(72, 74, 98, 40, 122, 88, 'c1', 2.6) + mb(98, 48, 'O_2', 'c1') + mt(147, 90, 'used up') + mt(101, 146, 'nothing left over', INK) + ar(290, 78, 322, 40, 'c1', 2.8) + mb(336, 38, 'O_2', 'c1') + tx(350, 58, 'stays in', { c: 'c1' }) + tx(350, 74, 'the air', { c: 'c1' }) + tx(318, 147, 'carbon in the ground', { a: 'm', b: 1, c: '#ffffff', z: 12 });
    return [420, 178, s];
  };

  F.valleys = function () {
    var s = pa('M6 30L70 40L100 130L130 40L192 30V160H6Z', S, 2, ROCK) + pa('M94 112H106L100 130Z', 'none', 0, '#5fa8d8') + mb(99, 20, 'river: V') + mt(99, 178, 'narrow at the bottom');
    s += pa('M220 24L244 34C246 90 262 128 306 130C350 128 366 90 368 66L384 62L400 48L414 24V160H220Z', S, 2, ROCK) + pa('M368 66C374 74 382 74 392 56', S, 2, 'none') + mb(306, 20, 'glacier: U') + pa('M368 68C364 84 362 100 356 114', '#5fa8d8', 3.4) + tx(362, 40, 'hanging', { a: 'm', b: 1, c: 'c1', z: 12 }) + tx(350, 54, 'valley', { a: 'm', b: 1, c: 'c1', z: 12 }) + mt(300, 100, 'waterfall', 'c1') + mt(317, 178, 'steep walls, flat bottom');
    return [420, 184, s];
  };

  F.mohs = function () {
    var s = '', L = ['talc', 'gypsum', 'calcite', 'fluorite', 'apatite', 'feldspar', 'quartz', 'topaz', 'corundum', 'diamond'];
    L.forEach(function (t, k) { var x = 10 + k * 40.5, h = 12 + k * 6, hot = k === 7, on = k === 2 || k === 6; s += bx(x, 126 - h, 34, h, hot ? 'c2' : on ? 'c1' : 'grid', null, 0, 3) + mb(x + 17, 142, k + 1) + '<g transform="rotate(-48 ' + K.r(x + 14) + ' ' + (118 - h) + ')">' + tx(x + 14, 118 - h, t, { z: 12, b: hot || on, c: hot ? 'c2' : on ? 'c1' : null }) + '</g>'; });
    s += pa('M87.7 131l-6 10h12z', 'none', 0, 'c1') + tx(87.7, 158, 'halite: 2.5', { a: 'm', b: 1, c: 'c1' }) + tx(150, 158, 'A mineral scratches everything to its left.');
    return [430, 166, s];
  };

  F.kimpipe = function () {
    var s = bx(6, 24, 244, 26, '#d9c9a4') + bx(6, 50, 244, 62, ROCK) + bx(6, 112, 244, 64, '#c98f6b') + pa('M96 24H160L140 60C134 90 131 130 129 176H124C122 130 122 90 116 60Z', '#20303a', 1.8, '#5b7a86'), k;
    for (k = 0; k < 13; k++) { var y = 34 + k * 11, w = y < 60 ? 24 : 6; var x = 126 + (rnd(k, 1) - 0.5) * w; s += pa('M' + K.r(x) + ' ' + (y - 4) + 'l4 4l-4 5l-4 -5z', '#20303a', 0.8, '#dff3ff'); }
    s += pa('M94 24C100 10 116 16 128 6C140 16 156 10 162 24', S, 2.2) + tx(14, 42, 'surface', { c: INK, z: 12 }) + tx(14, 84, 'crust', { c: INK, z: 12 }) + tx(14, 146, 'mantle', { c: INK, z: 12 }) + tx(242, 168, '150 km', { a: 'e', c: INK, z: 12 }) + ar(174, 160, 174, 62, '#8a3d10', 3) + tx(182, 100, 'hours', { c: INK, z: 12 });
    s += tx(266, 44, 'kimberlite', { b: 1, c: 'c1', z: 15 }) + tx(266, 64, 'a carrot of dark rock') + tx(266, 100, 'Diamonds form deep') + tx(266, 116, 'down, and it brings') + tx(266, 132, 'them up fast.');
    return [410, 182, s];
  };

  F.focusepi = function () {
    var s = bx(6, 46, 240, 124, ROCK) + ln(6, 46, 246, 46, '#5b6d44', 5) + ln(96, 46, 196, 170, '#20303a', 3), k, fx = 144.4, fy = 106; for (k = 1; k < 5; k++) s += ci(fx, fy, k * 14, 'none', '#b23a0e', 1.8).replace('/>', ' opacity="' + (1.1 - k * 0.2) + '"/>');
    s = clip(6, 6, 240, 164, s) + ci(fx, fy, 6, '#b23a0e') + ln(fx, fy, fx, 46, INK, 1.8, '4 3') + ci(fx, 46, 5.5, '#0b6aa8') + mb(fx + 2, 32, 'epicenter', 'c1') + tx(fx - 13, fy + 6, 'focus', { a: 'e', b: 1, c: '#6b1f04', z: 15 }) + tx(20, 160, 'fault', { c: INK });
    s += tx(262, 60, 'epicenter:', { b: 1, c: 'c1' }) + tx(262, 76, 'on the ground, above it') + tx(262, 112, 'focus:', { b: 1, c: 'c2' }) + tx(262, 128, 'where the slip begins,') + tx(262, 144, 'also called hypocenter');
    return [410, 178, s];
  };

  F.moho = function () {
    var s = '', g = plot({ at: [70, 18, 170, 132], x: [5, 9], y: [70, 0], yt: [[0, '0'], [35, '35'], [70, '70']], xt: [5, 6, 7, 8, 9], xl: 'P wave speed, km/s', yl: 'depth in km', yw: 32 });
    s += bx(70, 18, 170, g.Y(35) - 18, 'l5') + bx(70, g.Y(35), 170, g.Y(70) - g.Y(35), 'l2') + g.s + pa(poly([[g.X(5.8), g.Y(0)], [g.X(6.2), g.Y(15)], [g.X(6.9), g.Y(35)], [g.X(8.05), g.Y(35)], [g.X(8.15), g.Y(70)]]), 'c1', 3.2) + ln(70, g.Y(35), 262, g.Y(35), 'c2', 2.2, '6 4') + mb(104, g.Y(24), 'crust') + mb(104, g.Y(56), 'mantle');
    s += tx(268, g.Y(35) + 5, 'the Moho', { b: 1, c: 'c2', z: 15 }) + tx(268, 36, 'under a continent') + tx(268, 52, 'about 35 km down') + tx(268, 122, 'under the sea floor') + tx(268, 138, 'about 7 km down');
    return [400, 184, s];
  };

  F.polarstar = function () {
    var s = bx(6, 6, 236, 160, NIGHT, null, 0, 6), X = 124, Y = 56, k, h = ''; [18, 34, 50, 68, 88, 108, 128].forEach(function (r, i) { for (k = 0; k < 3; k++) { var a0 = i * 47 + k * 120, a1 = a0 + 52; h += pa('M' + K.r(X + r * Math.cos(a0 * D)) + ' ' + K.r(Y - r * Math.sin(a0 * D)) + 'A' + r + ' ' + r + ' 0 0 0 ' + K.r(X + r * Math.cos(a1 * D)) + ' ' + K.r(Y - r * Math.sin(a1 * D)), '#c9d8e6', 1.7); } });
    s += clip(6, 6, 236, 144, h) + ci(X + 2, Y - 1, 4.6, '#ffffff') + tx(X + 12, Y + 4, 'Polaris', { b: 1, c: '#ffffff' }) + pa('M6 150C60 142 120 154 242 146V166H6Z', 'none', 0, '#2d3a2c') + ar(26, 148, 26, 60, '#f1c36a', 2, { both: 1 }) + ln(20, 57, X - 8, 57, '#f1c36a', 1.2, '4 4') + bx(30, 100, 88, 34, NIGHT) + tx(34, 112, 'height =', { c: '#f1c36a' }) + tx(34, 127, 'your latitude', { c: '#f1c36a' });
    s += tx(256, 44, 'A long photo of the') + tx(256, 60, 'northern sky: all the') + tx(256, 76, 'stars draw circles.') + tx(256, 108, 'This one is less than') + tx(256, 124, '1° from the centre.');
    return [402, 172, s];
  };

  F.masslum = function () {
    var g = plot({ at: [70, 12, 206, 134], x: [0.3, 30], y: [0.01, 1e5], logx: 1, logy: 1, xt: [[1, '1'], [10, '10']], yt: [[0.01, '0.01'], [1, '1'], [100, '100'], [10000, '10,000']], xl: 'mass, Sun = 1', yl: 'luminosity, Sun = 1', yw: 52 }), f = function (m) { return Math.pow(m, 3.5); }, s = g.s + g.f(f, 0.3, 26.8, 'c1', 3);
    [[0.5, 'c2', 4], [1, 'c5', 6], [2, 'c5', 6], [10, 'c1', 8]].forEach(function (q) { s += g.dot(q[0], f(q[0]), q[1], q[2]); }); s += tx(g.X(1) + 10, g.Y(0.35), 'Sun', { b: 1, c: 'c5' }) + tx(g.X(2) + 10, g.Y(6), '2 Suns: ' + Math.round(f(2)) + ' times', { b: 1 }) + tx(g.X(10) - 13, g.Y(f(10)) + 2, '10 Suns', { a: 'e', b: 1, c: 'c1' });
    s += tx(292, 48, 'slope 3.5', { b: 1, c: 'c1', z: 15 }) + tx(292, 72, 'More fuel, but') + tx(292, 88, 'burned far faster:') + tx(292, 112, 'heavy stars die') + tx(292, 128, 'young.');
    return [410, 184, s];
  };

  F.nutation = function () {
    var X = 126, Y = 44, a = 78, b = 22, p = [], k, s = ''; for (k = 0; k <= 360; k += 2) { var w = 1 + 0.075 * Math.cos(k * 18 * D); p.push([X + a * w * Math.cos(k * D), Y + b * w * Math.sin(k * D) + 2.6 * Math.cos(k * 18 * D)]); }
    s += pa(poly(p), 'c2', 2.2) + ov(X, Y, a, b, 'none', S, 1.2, '4 4') + ln(X, 146, X, Y, S, 1.2, '4 4') + ln(X, 146, p[70][0], p[70][1], 'c1', 3.2) + ln(X, 146, X + (X - p[70][0]) * 0.36, 146 + (146 - p[70][1]) * 0.36, 'c1', 3.2) + ci(X, 146, 30, 'l1', 'c1', 2.2) + mb(X, 151, 'Earth', 'c1') + ci(p[70][0], p[70][1], 4.4, 'c1');
    s += tx(236, 44, 'the large circle:', { b: 1, c: S }) + tx(236, 60, '26,000 years, precession') + tx(236, 94, 'the small nods:', { b: 1, c: 'c2' }) + tx(236, 110, 'one every 18.6 years') + tx(236, 144, '(drawn far too large)', { c: S });
    return [410, 186, s];
  };

  F.milkyway = function () {
    var X = 150, Y = 88, s = bx(4, 4, 292, 170, NIGHT, null, 0, 8), k; s += ci(X, Y, 78, '#1f2f3e');
    s += ov(X, Y, 124, 9, '#5f86c9') + ov(X, Y, 96, 5.4, '#9fc0ee') + ov(X, Y, 28, 19, '#f3d79a') + ov(X, Y, 15, 10, '#fff3cf');
    [[-62, -44], [-32, -50], [36, -50], [70, -28], [-108, 30], [-40, 50], [18, 60], [58, 40], [104, 34], [6, -34], [-14, 32]].forEach(function (q, i) { var x = X + q[0], y = Y + q[1], j; s += ci(x, y, 6, '#f1c36a').replace('/>', ' opacity="0.35"/>'); for (j = 0; j < 9; j++) { var a = j * 2.4, r = 1.8 * Math.sqrt(j); s += ci(x + r * Math.cos(a), y + r * Math.sin(a), 1.1, '#ffe2a6'); } });
    s += ci(X - 78, Y, 4, '#ffffff', '#b23a0e', 2) + tx(X - 84, Y + 26, 'Sun', { a: 'm', c: '#ffffff' }) + tx(X, 20, 'halo: globular clusters', { a: 'm', b: 1, c: '#ffe2a6', z: 12 }) + tx(X + 88, Y + 22, 'disk', { a: 'm', c: '#bcd3f5' });
    s += tx(308, 44, 'old, yellow and', { b: 1, c: 'c5' }) + tx(308, 60, 'red stars', { b: 1, c: 'c5' }) + tx(308, 76, 'in the clusters') + tx(308, 108, 'young, blue stars', { b: 1, c: 'c1' }) + tx(308, 124, 'in the disk, where') + tx(308, 140, 'there is still gas');
    return [430, 178, s];
  };

  F.icegiants = function () {
    var s = '', L = [['Jupiter', -108, 36, '#d9b48a'], ['Saturn', -139, 31, '#e6d3a0'], ['Uranus', -197, 21, '#a9dbe2'], ['Neptune', -201, 20, '#5f8fe0']], Y = function (t) { return 42 + (-90 - t) * 0.98; };
    s += ln(34, 40, 34, 160, S, 1.8); [-100, -150, -200].forEach(function (t) { s += ln(29, Y(t), 416, Y(t), 'grid', 1.2) + tx(40, Y(t) - 4, '−' + -t + ' °C', { c: S, z: 11.5 }); });
    L.forEach(function (q, k) { var x = 132 + k * 78; s += ci(x, Y(q[1]), q[2], q[3], '#4a5a68', 1.4) + mb(x, 184, q[0], null, 13); });
    s += mt(132, Y(-108) + 5, 'NH_3 gas', INK, 11) + mt(210, Y(-139) + 5, 'NH_3', INK, 11) + tx(272, 50, 'here ammonia is ice', { b: 1, c: 'c1' }) + tx(272, 66, 'and has sunk; methane', {}) + tx(272, 82, 'is still a gas', {}) + tx(34, 14, 'temperature high in the clouds', {});
    return [424, 190, s];
  };

  F.meteorcore = function () {
    var s = ci(84, 84, 66, '#a78a6a', '#5b4630', 2) + ci(84, 84, 32, '#b7bec5', '#59636c', 2) + tx(84, 40, 'rock', { a: 'm', b: 1, c: INK }) + tx(84, 89, 'iron', { a: 'm', b: 1, c: INK }), k;
    s += ar(162, 84, 208, 84, 'ink', 3) + mt(185, 72, 'crash') + mt(84, 168, 'a small world');
    [[238, 40, 17, 0], [286, 26, 13, 0], [230, 128, 15, 0], [288, 142, 17, 0], [252, 84, 17, 1], [294, 78, 13, 1]].forEach(function (q, i) { var p = [], a; for (a = 0; a < 7; a++) p.push([q[0] + q[2] * (0.75 + 0.4 * rnd(a, i + 1)) * Math.cos(a * 51.4 * D), q[1] + q[2] * (0.75 + 0.4 * rnd(a, i + 9)) * Math.sin(a * 51.4 * D)]); s += pa(poly(p) + 'Z', q[3] ? '#59636c' : '#5b4630', 1.8, q[3] ? '#b7bec5' : '#a78a6a'); });
    s += tx(320, 34, 'stony ones:') + tx(320, 50, 'mantle and crust') + tx(320, 80, 'iron meteorites:', { b: 1, c: 'c1' }) + tx(320, 96, 'the core,') + tx(320, 112, 'iron and nickel') + tx(320, 142, 'like our own core', { b: 1 });
    return [430, 176, s];
  };

  F.parallax61 = function () {
    var s = ci(70, 90, 13, '#f1c36a', '#a8741a', 2) + ov(70, 90, 26, 58, 'none', S, 1.6, '4 4') + ci(70, 32, 6, 'c1') + ci(70, 148, 6, 'c1') + tx(58, 28, 'January', { a: 'e', z: 12 }) + tx(58, 158, 'July', { a: 'e', z: 12 }), st = [262, 90];
    s += ln(70, 32, st[0], st[1], 'c1', 1.8) + ln(st[0], st[1], 372, 90 + 110 * 58 / 192, 'c1', 1.4, '4 4') + ln(70, 148, st[0], st[1], 'c1', 1.8) + ln(st[0], st[1], 372, 90 - 110 * 58 / 192, 'c1', 1.4, '4 4') + ln(70, 90, st[0], st[1], S, 1.4, '4 4');
    s += ci(st[0], st[1], 7, '#d8480f') + mb(262, 118, '61 Cygni', 'c2') + arc(st[0], st[1], 62, 180, 163, 'c2', 2.2) + tx(193, 85, 'p', { b: 1, i: 1, c: 'c2', z: 15, a: 'e' }) + ci(386, 48, 3, S) + ci(394, 90, 3, S) + ci(384, 132, 3, S) + tx(402, 160, 'far stars', { a: 'e', c: S });
    s += mt(222, 20, 'half a year apart') + mb(220, 178, 'p = 0.333″: 1 ÷ 0.333 = 3 parsecs, about 10 light years');
    return [420, 186, s];
  };

  F.chondrule = function () {
    var p = [], k, s = '', a; for (a = 0; a < 16; a++) p.push([112 + 98 * (0.88 + 0.14 * rnd(a, 3)) * Math.cos(a * 22.5 * D), 90 + 78 * (0.88 + 0.14 * rnd(a, 8)) * Math.sin(a * 22.5 * D)]); s += pa(smooth(p.concat([p[0]])), '#3b332c', 2.4, '#6e6258');
    [[70, 66, 15], [104, 48, 11], [138, 66, 17], [170, 92, 12], [96, 88, 12], [62, 108, 12], [128, 108, 15], [98, 128, 14], [158, 126, 11], [48, 84, 8], [120, 82, 6], [146, 90, 5], [80, 48, 6], [132, 136, 7], [76, 128, 6]].forEach(function (q, i) { var c = ['#d9b98a', '#b9a890', '#c98f6b', '#cfc7b8'][i % 4]; s += ci(q[0], q[1], q[2], c, '#3b332c', 1.6); if (q[2] > 9) s += ln(q[0] - q[2] * 0.5, q[1] - q[2] * 0.2, q[0] + q[2] * 0.5, q[1] - q[2] * 0.3, '#6e5a40', 1.2) + ln(q[0] - q[2] * 0.4, q[1] + q[2] * 0.3, q[0] + q[2] * 0.5, q[1] + q[2] * 0.2, '#6e5a40', 1.2); });
    s += ln(150, 58, 226, 40, 'ink', 1.4) + tx(232, 44, 'chondrules:', { b: 1, c: 'c2' }) + tx(232, 60, 'drops of rock that froze') + tx(232, 76, 'in space, about 1 mm wide') + ln(178, 114, 226, 116, 'ink', 1.4) + tx(232, 116, 'dust between them:', { b: 1 }) + tx(232, 132, 'the mix of the first cloud') + tx(232, 160, 'never melted as a whole', { c: 'c1', b: 1 });
    return [410, 178, s];
  };

  F.mercspin = function () {
    var X = 130, Y = 90, a = 104, b = 72, s = ov(X, Y, a, b, 'none', S, 1.6, '4 4') + ci(X + 20, Y, 15, '#f1c36a', '#a8741a', 2) + tx(X + 20, Y + 32, 'Sun', { a: 'm' }), k; [0, 1, 2, 3, 4, 5].forEach(function (k) { var t = k * 60, x = X + a * Math.cos(t * D), y = Y - b * Math.sin(t * D), q = (180 + t * 1.5) * D; s += ci(x, y, 12, '#b7b2aa', '#4a463f', 1.8) + ar(x, y, x + 21 * Math.cos(q), y - 21 * Math.sin(q), 'c2', 2.6); });
    s += ci(X + a, Y, 0.1, 'ink') + tx(254, 40, 'The arrow is a mark on', {}) + tx(254, 56, 'the ground.') + tx(254, 86, 'One year: one and', { b: 1, c: 'c2' }) + tx(254, 102, 'a half turns.', { b: 1, c: 'c2' }) + tx(254, 132, 'After two years it has') + tx(254, 148, 'turned three times.') ;
    return [414, 180, s];
  };

  F.moonsize = function () {
    var s = '', L = [['Earth', 'Moon', 0.273, 'l1', 'c1'], ['Jupiter', 'Ganymede', 0.0377, 'l5', 'c5'], ['Saturn', 'Titan', 0.0442, 'l5', 'c5'], ['Neptune', 'Triton', 0.055, 'l1', 'c1']];
    L.forEach(function (q, k) { var x = k ? 162 + (k - 1) * 96 : 46, r = 34, hot = !k; s += ci(x, 62, r, q[3], q[4], 2) + mb(x, 67, q[0]) + ci(x + r + 6 + r * q[2], 62, r * q[2], hot ? 'c2' : S) + tx(x + r * 0.5, 124, q[1], { a: 'm', b: hot, c: hot ? 'c2' : null }) + tx(x + r * 0.5, 144, Math.round(q[2] * 100) + '% as wide', { a: 'm', b: hot, c: hot ? 'c2' : S }); });
    s += mt(210, 172, 'For its planet, our Moon is by far the largest.');
    return [424, 178, s];
  };

  F.planetdens = function () {
    var g = plot({ at: [44, 10, 372, 124], x: [0, 8], y: [0, 6], yt: [0, 2, 4, 6], yl: 'g/cm^3', yw: 26 }), s = g.s, L = [['Mercury', 5.43], ['Venus', 5.24], ['Earth', 5.51], ['Mars', 3.93], ['Jupiter', 1.33], ['Saturn', 0.69], ['Uranus', 1.27], ['Neptune', 1.64]];
    L.forEach(function (q, k) { var x = 44 + k * 46.5 + 7, hot = k === 7, big = k > 3; s += bx(x, g.Y(q[1]), 33, g.Y(0) - g.Y(q[1]), hot ? 'c2' : big ? 'c1' : 'grid', null, 0, 2) + mt(x + 16, g.Y(q[1] < 1 ? 1 : q[1]) - 5, q[1].toFixed(q[1] === 0.69 ? 2 : 1), hot ? 'c2' : null, 12) + mb(x + 16, 151, q[0], hot ? 'c2' : null, 10.5); });
    s += ln(44, g.Y(1), 416, g.Y(1), 'ink', 1.8, '6 4') + tx(232, 40, 'dashed line: water') + tx(232, 58, 'Saturn would float.') + mt(306, 172, 'the four giants', 'c1');
    return [424, 178, s];
  };

  F.neaptide = function () {
    var s = ov(104, 98, 62, 40, 'l1', 'c1', 1.8).replace('<ellipse', '<ellipse transform="rotate(90 104 98)"') + ci(104, 98, 34, 'l3', 'c3', 2) + mb(104, 103, 'Earth'), k;
    s += lit(104, 18, 11, 0) + tx(122, 20, 'quarter Moon', { b: 1 }) + ci(268, 98, 22, '#f1c36a', '#a8741a', 2) + mb(268, 103, 'Sun', INK) + ar(104, 50, 104, 34, 'ink', 0) + ar(150, 98, 236, 98, 'c5', 3) + mt(196, 84, 'the Sun pulls', 'c5') + tx(8, 60, 'high', { c: 'c1' }) + ln(34, 56, 84, 44, 'c1', 1.2) + tx(8, 110, 'low', { c: 'c1' }) + ln(30, 106, 60, 100, 'c1', 1.2);
    var g = plot({ at: [312, 24, 104, 110], x: [0, 25], y: [-1.6, 1.6], xl: 'one day' }); s += g.s + g.f(function (t) { return 1.35 * Math.cos(t * 2 * Math.PI / 12.4); }, 0, 25, S, 1.8, '4 3') + g.f(function (t) { return 0.55 * Math.cos(t * 2 * Math.PI / 12.4); }, 0, 25, 'c2', 3) + tx(364, 16, 'sea level', M) + tx(312, 170, 'neap', { b: 1, c: 'c2' }) + tx(352, 170, 'spring', { c: S });
    return [424, 178, s];
  };

  F.windbelts = function () {
    var X = 116, Y = 90, r = 78, s = ci(X, Y, r, 'l1', 'c1', 2), L = function (a, c, d) { var y = Y - r * Math.sin(a * D), w = r * Math.cos(a * D); return ln(X - w, y, X + w, y, c || S, a ? 1.4 : 2.2, a ? '5 4' : null); };
    s += L(0) + L(30) + L(-30) + L(60) + L(-60); var y30 = r * 0.5;
    [-42, -8, 26].forEach(function (x) { s += ar(X + x + 24, Y - y30 + 5, X + x, Y - 5, 'c2', 3) + ar(X + x + 24, Y + y30 - 5, X + x, Y + 5, 'c2', 3); });
    [-34, 0, 30].forEach(function (x) { s += ar(X + x - 14, Y - y30 - 5, X + x + 6, Y - y30 - 22, S, 2) + ar(X + x - 14, Y + y30 + 5, X + x + 6, Y + y30 + 22, S, 2); });
    s += tx(X + r + 6, Y + 5, 'equator') + tx(X + r - 4, Y - y30 - 2, '30° N') + tx(X + r - 4, Y + y30 + 12, '30° S');
    s += tx(258, 40, 'trade winds:', { b: 1, c: 'c2' }) + tx(258, 56, 'from the northeast in') + tx(258, 72, 'the north, the southeast') + tx(258, 88, 'in the south') + tx(258, 122, 'westerlies:', { b: 1, c: S }) + tx(258, 138, 'between 30° and 60°');
    return [414, 178, s];
  };

  F.geodynamo = function () {
    var X = 114, Y = 90, s = ci(X, Y, 80, '#c98f6b', '#6b3a1c', 2) + ci(X, Y, 48, '#f0a24a', '#8a4a12', 2) + ci(X, Y, 17, '#ffe9b0', '#8a4a12', 2), k;
    [35, 145, 215, 325].forEach(function (a) { var x = X + 33 * Math.cos(a * D), y = Y - 33 * Math.sin(a * D); s += arc(x, y, 9, 200, 510, '#8a2a08', 2.2, { head: 1 }); });
    [[66, 1], [66, -1]].forEach(function (q) { s += pa('M' + (X + q[1] * 10) + ' 10C' + (X + q[1] * 74) + ' -16 ' + (X + q[1] * 128) + ' 40 ' + (X + q[1] * 106) + ' 90C' + (X + q[1] * 128) + ' 140 ' + (X + q[1] * 74) + ' 196 ' + (X + q[1] * 10) + ' 170', 'c4', 2, 'none') + K.head(X + q[1] * 107, 86, -Math.PI / 2, 'c4', 9); });
    s += tx(X, 30, 'mantle', { a: 'm', b: 1, c: INK, z: 12 }) + tx(X, 95, 'solid', { a: 'm', c: INK, z: 11 });
    s += tx(244, 40, 'outer core: liquid iron', { b: 1, c: 'c2' }) + tx(244, 56, 'flows in rolls') + tx(244, 88, 'moving metal carries') + tx(244, 104, 'electric currents') + tx(244, 136, 'the currents make', {}) + tx(244, 152, 'the magnetic field', { b: 1, c: 'c4' });
    return [410, 180, s];
  };

  F.masswaste = function () {
    var s = '', k; s += pa('M4 60L128 132V150H4Z', S, 1.8, ROCK) + pa('M20 50C18 60 20 66 26 74M52 68C50 78 53 86 59 93M84 87C82 97 85 104 91 111', 'ink', 3) + ar(40, 52, 76, 72, 'c1', 2.4) + mb(66, 168, 'creep') + mt(66, 184, 'slow, everywhere', 'c1');
    s += pa('M148 44H186C184 86 208 116 262 122L276 128V150H148Z', S, 1.8, ROCK) + pa('M190 62L222 56C232 80 250 96 262 122C214 118 190 96 190 62Z', '#7d6426', 1.8, '#e3bd8a') + arc(232, 48, 40, 200, 250, 'c2', 2.4, { head: 1 }) + mb(212, 168, 'slump') + mt(212, 184, 'turns as it slides', 'c2');
    s += pa('M296 26H336L342 136H414V150H296Z', S, 1.8, ROCK); [[354, 58, 7], [364, 92, 8], [356, 128, 8], [374, 130, 6], [390, 131, 5], [346, 34, 6]].forEach(function (q, i) { s += pa('M' + (q[0] - q[2]) + ' ' + q[1] + 'l' + q[2] + ' ' + -q[2] + 'l' + q[2] + ' ' + (q[2] - 2) + 'l-3 ' + (q[2]) + 'l' + (-q[2] - 2) + ' 1Z', '#5b4630', 1.6, '#a78a6a'); }); s += ar(384, 48, 384, 108, 'c5', 2.6) + mb(354, 168, 'rock fall') + mt(354, 184, 'fast, off a cliff', 'c5');
    return [418, 190, s];
  };

  F.lightdepth = function () {
    var s = bx(48, 22, 236, 146, '#8fc0e4') + bx(48, 60, 236, 60, '#3f7db0') + bx(48, 100, 236, 68, '#123a5c'), Y = function (d) { return 22 + d * 146 / 250; }, L = [['red', 10, '#d62f2f'], ['orange', 30, '#f08a24'], ['yellow', 60, '#f2d13a'], ['violet', 80, '#a77be0'], ['green', 120, '#3fc06a'], ['blue', 230, '#7fb4ff']];
    s = bx(48, 22, 236, 40, '#8fc0e4') + bx(48, 62, 236, 50, '#3f7db0') + bx(48, 112, 236, 56, '#123a5c');
    L.forEach(function (q, k) { var x = 62 + k * 37; s += bx(x, 22, 22, Math.max(6, Y(q[1]) - 22), q[2], '#ffffff', 1) + mt(x + 11, 15, q[0], null, 11); });
    [0, 100, 200].forEach(function (d) { s += tx(42, Y(d) + 5, d + ' m', { a: 'e', z: 12 }); });
    s += tx(298, 44, 'red is gone after', { b: 1, c: 'c2' }) + tx(298, 60, 'some 10 m', { b: 1, c: 'c2' }) + tx(298, 92, 'blue goes deepest', { b: 1, c: 'c1' }) + tx(298, 124, 'so a red fish looks') + tx(298, 140, 'black down there');
    return [416, 174, s];
  };

  F.passive = function () {
    var s = bx(4, 40, 412, 34, SEA) + pa('M4 30L70 30L96 46C120 50 134 60 160 72L384 72L398 52L416 60V120H4Z', S, 1.8, ROCK2) + pa('M4 30L70 30L96 46C116 50 130 58 150 70L150 104H4Z', S, 1.8, ROCK) + pa('M76 34L96 46C120 50 134 60 176 72H120C100 66 86 52 76 34Z', '#7d6426', 1.6, '#e8d49a') + bx(4, 120, 412, 28, ROCK3);
    s += tx(16, 74, 'continent', { b: 1, c: INK }) + tx(250, 98, 'sea floor', { a: 'm', b: 1, c: '#ffffff' }) + tx(112, 24, 'passive margin: no plate edge', { b: 1, c: 'c1' }) + ln(108, 28, 104, 44, 'c1', 1.6) + tx(416, 24, 'ridge: plate edge', { a: 'e', b: 1, c: 'c2' }) + ln(398, 28, 398, 50, 'c2', 1.8);
    s += ar(210, 135, 130, 135, INK, 3) + tx(222, 139, 'one plate, and it moves together', { c: INK });
    s += mt(210, 168, 'thick sediment, few earthquakes, no volcanoes');
    return [420, 176, s];
  };

  F.sungrazer = function () {
    var a = 150, e = 0.965, b = a * Math.sqrt(1 - e * e) * 1.3, X = 190, Y = 92, f = X - a * e, s = bx(4, 8, 380, 164, NIGHT, null, 0, 8), p, k;
    s += ov(X, Y, a, b, 'none', '#8fa6ba', 1.6, '5 4') + ci(f, Y, 9, '#ffd76a', '#ffefc0', 2) + tx(f, Y + 30, 'Sun', { a: 'm', c: '#ffffff' });
    [[330, 0.55], [250, 0.8], [150, 1.1], [80, 1.6]].forEach(function (q) { var E = Math.acos((q[0] - X) / a), x = q[0], y = Y - b * Math.sin(E), d = Math.atan2(y - Y, x - f), L = 26 * q[1]; s += pa('M' + K.r(x) + ' ' + K.r(y) + 'l' + K.r(L * Math.cos(d - 0.12)) + ' ' + K.r(L * Math.sin(d - 0.12)) + 'l' + K.r(-L * Math.cos(d - 0.12) + L * Math.cos(d + 0.12)) + ' ' + K.r(-L * Math.sin(d - 0.12) + L * Math.sin(d + 0.12)) + 'Z', 'none', 0, '#9fd0f0') + ci(x, y, 3.2, '#ffffff'); });
    s += K.head(200, Y + b, 0, '#8fa6ba', 9) + tx(200, 163, 'far from the Sun: slow and frozen', { a: 'm', c: '#d5e2ee', z: 12 }) + tx(205, 88, 'near the Sun the ice boils away', { a: 'm', c: '#d5e2ee', z: 12 }) + tx(205, 104, 'and the tail grows', { a: 'm', c: '#d5e2ee', z: 12 });
    return [388, 178, s];
  };

  F.ecliptic13 = function () {
    var s = '', L = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpius', 'Ophiuchus', 'Sagittarius', 'Capricornus', 'Aquarius', 'Pisces'], d = [25, 37, 31, 20, 37, 45, 23, 7, 18, 34, 28, 24, 38], X = 118, Y = 92, r = 74, t = 0, all = 367;
    L.forEach(function (n, k) { var a0 = t / all * 2 * Math.PI, a1 = (t + d[k]) / all * 2 * Math.PI, hot = k === 8, q = function (R, a) { return K.r(X + R * Math.sin(a)) + ' ' + K.r(Y - R * Math.cos(a)); }; t += d[k]; s += pa('M' + q(r, a0) + 'A' + r + ' ' + r + ' 0 0 1 ' + q(r, a1) + 'L' + q(48, a1) + 'A48 48 0 0 0 ' + q(48, a0) + 'Z', 'paper', 2, hot ? 'c2' : k % 2 ? 'c1' : 'grid'); var am = (a0 + a1) / 2; s += mb(X + 83 * Math.sin(am), Y - 83 * Math.cos(am) + 4, k + 1, hot ? 'c2' : null, 11); });
    s += ci(X, Y, 11, '#f1c36a', '#a8741a', 2) + mt(X, Y + 30, 'Sun');
    L.forEach(function (n, k) { var hot = k === 8; s += tx(k < 7 ? 226 : 322, 24 + (k % 7) * 21, (k + 1) + ' ' + n, { b: hot, c: hot ? 'c2' : null, z: 12.5 }); }); s += tx(322, 24 + 6 * 21 + 0, 'size: its days', { z: 10.5, c: S });
    return [424, 178, s];
  };

  F.westcurrent = function () {
    var s = bx(4, 10, 300, 158, SEA, null, 0, 6) + pa('M4 10H40C52 40 34 70 46 96C36 120 48 146 42 168H4Z', S, 1.6, '#d9c9a4') + pa('M304 10H262C254 40 274 70 262 100C272 126 258 148 266 168H304Z', S, 1.6, '#d9c9a4'), k;
    s += ar(66, 146, 66, 34, '#b23a0e', 11, { z: 26 }) + pa('M90 24H226', INK, 2) + K.head(230, 24, 0, INK, 9); for (k = 0; k < 6; k++) s += ar(136 + k * 22, 44, 136 + k * 22, 132, '#0b4f80', 2); s += pa('M226 154H92', INK, 2) + K.head(88, 154, Math.PI, INK, 9);
    s += tx(82, 94, 'fast', { b: 1, c: '#7c2606' }) + tx(191, 92, 'slow and wide', { a: 'm', b: 1, c: INK }).replace('<text', '<text style="paint-order:stroke" stroke="#8fc0e4" stroke-width="5"') ;
    s += tx(318, 44, 'western side:', { b: 1, c: 'c2' }) + tx(318, 60, 'narrow, deep,') + tx(318, 76, 'warm, fast') + tx(318, 108, 'Gulf Stream:') + tx(318, 124, 'up to 2 m/s') ;
    return [414, 176, s];
  };

  F.foolsgold = function () {
    var s = pa('M40 60L84 44L124 58L124 104L82 122L40 106Z', '#6b5310', 2, '#d9b84a') + pa('M40 60L82 76L124 58M82 76V122', '#6b5310', 1.8) + pa('M96 88l22 -10v18l-22 10z', '#6b5310', 1.4, '#e8cd73') + pa('M282 92C278 66 296 50 318 54C336 44 366 58 364 80C378 98 356 118 334 112C312 124 286 114 282 92Z', '#8a6508', 2, '#f3c42e') + pa('M300 76C312 66 326 72 334 66M308 98C322 90 336 100 348 90', '#b98a10', 2);
    s += mb(82, 28, 'pyrite, FeS_2', 'c5') + mb(324, 28, 'gold, Au', 'c5') + mt(203, 60, 'density'); [['5.0', '19.3', 80], ['streak', '', 0]].slice(0, 1).forEach(function () { s += mt(168, 60, '5', 'c2', 15).replace('y="60"', 'y="62"') + mt(244, 62, '19', 'c2', 15); });
    s += mt(203, 86, 'streak') + mt(156, 86, 'black', 'c2') + mt(252, 86, 'gold', 'c2') + mt(203, 112, 'hammer') + mt(154, 112, 'breaks', 'c2') + mt(256, 112, 'flat', 'c2');
    return [404, 134, s];
  };

  F.erasperiods = function () {
    var s = tx(6, 32, 'eras', { b: 1 }) + tx(6, 88, 'periods', { b: 1 }), X = 66, E = [['Paleozoic', 118], ['Mesozoic', 96], ['Cenozoic', 136]], P = [['', 118], ['', 96]], x = X;
    E.forEach(function (q, k) { var hot = k === 2; s += bx(x, 12, q[1] - 4, 34, hot ? 'l2' : 'fill', hot ? 'c2' : S, hot ? 2.6 : 1.5, 4) + mb(x + q[1] / 2 - 2, 34, q[0], hot ? 'c2' : null); x += q[1]; });
    x = X; [6, 3].forEach(function (n, k) { var w = E[k][1] / n, i; for (i = 0; i < n; i++) s += bx(x + i * w, 66, w - 4, 34, 'fill', S, 1.3, 3); s += mt(x + E[k][1] / 2 - 2, 118, n + ' periods', S); x += E[k][1]; });
    [['Paleo-', 'gene'], ['Neo-', 'gene'], ['Quater-', 'nary']].forEach(function (t, i) { s += bx(x + i * 45.3, 66, 41.5, 34, 'l1', 'c1', 1.8, 3) + mb(x + 20.6 + i * 45.3, 81, t[0], 'c1', 10.5) + mb(x + 20.6 + i * 45.3, 94, t[1], 'c1', 10.5); });
    s += tx(x - 2, 118, '3 periods, the last 66', { c: 'c1' }) + tx(x - 2, 134, 'million years', { c: 'c1' }) + tx(66, 148, 'The three eras end in -zoic.', { b: 1 });
    return [424, 156, s];
  };

  F.soilprofile = function (arg) {
    var pale = arg === 'E', s = '', k, L = [['O', 'leaves', 16, '#3a2c1c', '#ffffff'], ['A', 'topsoil, dark', 30, '#6b4a2c', '#ffffff'], ['E', 'washed out, pale', 26, '#d8c6a4', INK], ['B', 'subsoil: clay and iron', 46, '#b8562e', '#ffffff'], ['C', 'broken rock', 32, '#a9a295', INK]], y = 12;
    L.forEach(function (q) { s += bx(30, y, 210, q[2], q[3]) + tx(42, y + q[2] / 2 + 5, q[0], { b: 1, z: 15, c: q[4] }) + tx(70, y + q[2] / 2 + 4.5, q[1], { c: q[4], b: q[0] === (pale ? 'E' : 'B') }); if (pale && q[0] === 'E') s += bx(27, y - 1, 216, q[2] + 2, 'none', 'c2', 3); y += q[2]; });
    for (k = 0; k < 14; k++) s += ov(210 + rnd(k, 1) * 24, 90 + rnd(k, 2) * 34, 3.4, 1.6, '#ffd9b8'); s += bx(30, 12, 210, y - 12, 'none', S, 1.8) + pa('M262 26V92', 'c1', 3) + K.head(262, 98, Math.PI / 2, 'c1', 11) + tx(276, 40, 'rain carries clay') + tx(276, 56, 'and iron down') + (pale ? tx(276, 82, 'E is left pale: sand', { b: 1, c: 'c2' }) + tx(276, 98, 'and silt, few minerals') : tx(276, 96, 'they collect in B:', { b: 1, c: 'c2' }) + tx(276, 112, 'red and sticky'));
    return [404, 170, s];
  };

  F.flux4 = function () {
    var f = function (x) { return Math.pow(x, 4); }, g = plot({ at: [54, 12, 214, 132], x: [0.8, 2.05], y: [0, 17], xt: [1, 1.41, 2], yt: [1, 4, 16], xl: 'temperature', yl: 'flux', yw: 24 }), q = Math.SQRT2, s = g.s + g.f(f, 0.8, 2.03, 'c1', 3);
    s += pa('M' + K.r(g.X(q)) + ' ' + K.r(g.Y(0)) + 'V' + K.r(g.Y(4)) + 'H54', 'c2', 2, 'none', '5 4') + g.dot(1, 1, 'c1', 5) + g.dot(q, 4, 'c2', 6) + g.dot(2, 16, 'c1', 5);
    s += tx(286, 40, '1.41 × 1.41 = 2') + tx(286, 58, '2 × 2 = 4', { b: 1, c: 'c2' }) + tx(286, 92, 'A star only 41% hotter') + tx(286, 108, 'gives 4 times the light') + tx(286, 124, 'from each square meter.');
    return [446, 178, s];
  };

  F.exophase = function () {
    var s = bx(4, 4, 250, 172, NIGHT, null, 0, 8), X = 128, Y = 66, a = 92, b = 38, L = [[90, 1], [35, 0], [145, 0], [0, 0], [180, 0], [270, 2], [225, 0], [315, 0]];
    s += ov(X, Y, a, b, 'none', '#5a6b7a', 1.4, '4 4');
    L.forEach(function (q) { if (q[0] === 90) return; var x = X + a * Math.cos(q[0] * D), y = Y - b * Math.sin(q[0] * D), up = Math.sin(q[0] * D), f = (1 + up) / 2; s += ci(x, y, 9, '#2f4050', '#8fa6ba', 1); if (f > 0.02) { var side = Math.cos(q[0] * D) > 0 ? -1 : 1, rx = Math.abs(2 * f - 1) * 9; s += pa('M' + K.r(x) + ' ' + K.r(y - 9) + 'A9 9 0 0 ' + (side > 0 ? 1 : 0) + ' ' + K.r(x) + ' ' + K.r(y + 9) + 'A' + K.r(rx) + ' 9 0 0 ' + (f > 0.5 ? (side > 0 ? 1 : 0) : (side > 0 ? 0 : 1)) + ' ' + K.r(x) + ' ' + K.r(y - 9) + 'Z', 'none', 0, '#ffe9b0'); } });
    s += ci(X, Y, 22, '#ffd76a', '#ffefc0', 2) + tx(X, 20, 'behind the star', { a: 'm', c: '#d5e2ee', z: 12 }) + tx(X, 134, 'in front: night side', { a: 'm', c: '#d5e2ee', z: 12 }) + tx(X, 162, 'seen from here', { a: 'm', c: '#ffffff', b: 1, z: 12 }) + tx(212, 34, 'almost full', { a: 'm', c: '#ffe9b0', b: 1, z: 12 });
    s += tx(268, 44, 'Just before it goes', {}) + tx(268, 60, 'behind, we see nearly') + tx(268, 76, 'all of its day side.', { b: 1, c: 'c2' }) + tx(268, 108, 'Star and planet') + tx(268, 124, 'together are brightest', { b: 1 }) + tx(268, 140, 'then.');
    return [410, 180, s];
  };

  /* ---------------------------------------------------------------- the fourth 50 questions */

  F.ekmancoast = function () {
    var s = bx(0, 0, 170, 172, SEA) + pa('M130 0C122 30 142 56 132 88S146 140 138 172H170V0Z', INK, 1.4, ROCK2) + tx(6, 18, 'from above', { c: INK, b: 1 }) + ar(108, 34, 108, 92, INK, 4) + tx(56, 48, 'wind', { c: INK, b: 1 }) + ar(100, 116, 34, 116, '#0b4f8a', 5) + tx(22, 138, 'the water: west', { c: '#0b4f8a', b: 1 }) + tx(142, 160, 'land', { c: INK, z: 11 });
    s += clip(196, 0, 224, 172, bx(196, 44, 224, 128, SEA) + pa('M420 172V30H372L330 60C318 110 262 150 196 158V172Z', INK, 1.4, ROCK2)) + tx(200, 18, 'from the south', { b: 1 }) + ar(330, 56, 236, 56, '#0b4f8a', 5) + tx(204, 78, 'warm water out', { c: INK }) + pa('M276 130C298 116 312 98 321 76', '#1c63a5', 5) + K.head(324, 68, -1.1, '#1c63a5', 12) + tx(204, 110, 'cold water', { c: INK, b: 1 }) + tx(204, 125, 'comes up', { c: INK, b: 1 });
    return [420, 172, s];
  };

  F.mafelsic = function () {
    var s = '', R = [['silica', 'about 50%', 'about 72%', 1], ['iron and magnesium', 'much', 'little', 0], ['potassium', 'little', 'much', 1], ['density, g/cm^3', '3.0', '2.7', 0], ['melts at', 'about 1,200 °C', 'about 700 °C', 0]];
    s += bx(150, 4, 128, 30, '#3b3f45', null, 0, 4) + mb(214, 24, 'basalt: mafic', '#ffffff') + bx(288, 4, 128, 30, '#e6c9bd', null, 0, 4) + mb(352, 24, 'granite: felsic', INK);
    R.forEach(function (q, k) { var y = 58 + k * 25; if (k % 2 === 0) s += bx(4, y - 17, 412, 25, 'fill'); s += tx(10, y, q[0]) + mt(214, y, q[1], q[3] ? null : 'c2').replace('<text', q[3] ? '<text' : '<text font-weight="700"') + mt(352, y, q[2], q[3] ? 'c2' : null).replace('<text', q[3] ? '<text font-weight="700"' : '<text'); });
    return [420, 168, s];
  };

  F.atoll = function () {
    /* the reef stands on the slope, between d1 and d2 from the middle, and always reaches the surface */
    var one = function (x, top, w, d1, d2, t) { var sl = function (d) { return top + (d - 16) * (140 - top) / (w - 16); }; return pa('M' + (x - w) + ' 140L' + (x - 16) + ' ' + top + 'H' + (x + 16) + 'L' + (x + w) + ' 140Z', INK, 1.2, ROCK3) + [-1, 1].map(function (m) { return pa('M' + (x + m * d1) + ' 67H' + (x + m * d2) + 'L' + (x + m * (d2 + 3)) + ' ' + K.r(sl(d2 + 3)) + 'L' + (x + m * d1) + ' ' + K.r(sl(d1)) + 'Z', INK, 1, '#f3b8a4'); }).join('') + mt(x, 158, t); };
    var s = bx(0, 66, 420, 74, SEA) + one(70, 24, 62, 32.3, 41, 'volcano and reef') + one(212, 54, 64, 32, 46, 'it sinks') + one(352, 98, 64, 32, 50, 'only the ring is left') + ln(0, 66, 420, 66, '#1c63a5', 2) + ln(0, 140, 420, 140, INK, 2) + ar(116, 22, 160, 22, S, 2) + ar(266, 22, 310, 22, S, 2) + mt(212, 27, 'millions of years', S) + mt(352, 58, 'lagoon') + tx(4, 180, 'the pink reef keeps growing up to the light', { c: 'c2', b: 1 });
    return [420, 188, s];
  };

  F.microburst = function () {
    var s = pa('M96 62C70 62 70 34 98 34C100 10 140 4 158 20C176 2 226 6 230 28C262 24 270 58 240 62Z', S, 2, 'fill'), k; [120, 146, 172, 198, 222].forEach(function (x) { s += ar(x, 68, x, 134, 'c1', 3.4); }); for (k = 0; k < 14; k++) s += ln(114 + k * 8.6, 74 + (k % 4) * 14, 112 + k * 8.6, 84 + (k % 4) * 14, S, 1.4);
    s += ln(6, 156, 414, 156, S, 2.4) + ar(150, 146, 52, 146, 'c2', 4) + ar(192, 146, 292, 146, 'c2', 4) + tx(278, 50, 'cold, heavy air falls', { b: 1, c: 'c1' }) + tx(278, 66, 'up to 4 km wide') + tx(300, 140, 'rushes out', { b: 1, c: 'c2' }) + pa('M14 116l34 6l10 -6l-4 9l-40 -4z', 'ink', 1.4, 'ink') + pa('M28 118l-8 -12h6l12 13z', 'ink', 1, 'ink') + tx(4, 98, 'a plane', {}) + mt(110, 172, 'headwind', 'c2') + mt(250, 172, 'tailwind', 'c2');
    return [420, 178, s];
  };

  F.hadley = function () {
    var s = '', X = [40, 210, 380], c = function (m) { var a = 210 + m * 10, b = 210 + m * 162; return ar(a, 116, a, 48, 'c2', 3.4) + ar(a + m * 8, 40, b - m * 8, 40, 'c2', 3) + ar(b, 48, b, 116, 'c1', 3.4) + ar(b - m * 8, 124, a + m * 12, 124, 'c1', 3); };
    s += c(-1) + c(1) + pa('M170 26C154 26 154 8 172 10C176 -4 200 -4 206 6C222 -4 244 2 244 12C262 10 264 26 248 26Z', S, 1.6, 'fill') + ln(6, 136, 414, 136, 'c5', 4) + mb(210, 154, 'the equator', 'c2') + mb(48, 154, '30° S') + mb(372, 154, '30° N') + mb(210, 82, 'rises: clouds, rain', 'c2') .replace('<text', '<text') + tx(56, 82, 'sinks: clear', { b: 1, c: 'c1' }) + tx(364, 82, 'sinks: clear', { b: 1, c: 'c1', a: 'e' }) + mt(210, 174, 'on the way back, the spin of the Earth turns the wind to the west', null, 12.5);
    s = s.replace(mb(210, 82, 'rises: clouds, rain', 'c2'), mb(210, 82, 'rises', 'c2')).replace(ar(200, 116, 200, 48, 'c2', 3.4), ar(182, 116, 182, 48, 'c2', 3.4)).replace(ar(220, 116, 220, 48, 'c2', 3.4), ar(238, 116, 238, 48, 'c2', 3.4));
    return [420, 180, s];
  };

  F.aerosizes = function () {
    var X = function (v) { return 40 + (Math.log(v) / Math.LN10 + 2) * 74; }, s = '', L = [['soot', 0.02, 0.8, 'c2'], ['sea salt', 0.2, 12, 'c1'], ['pollen', 10, 100, 'c3'], ['volcanic ash', 0.8, 900, 'c5']];
    [[0.01, '0.01'], [0.1, '0.1'], [1, '1'], [10, '10'], [100, '100'], [1000, '1,000']].forEach(function (t) { s += ln(X(t[0]), 20, X(t[0]), 142, 'grid', 1.2) + mt(X(t[0]), 158, t[1], null, 11.5); }); L.forEach(function (q, k) { var y = 26 + k * 30, w = X(q[2]) - X(q[1]); s += bx(X(q[1]), y, w, 20, q[3], null, 0, 10) + (w > 90 ? mb(X(q[1]) + (k === 3 ? 72 : w / 2), y + 15, q[0], 'paper') : tx(X(q[2]) + 8, y + 15, q[0], { b: 1, c: q[3] })); });
    s += ln(X(70), 12, X(70), 142, 'ink', 2.2, '5 4') + mt(X(70), 10, 'a hair', 'ink') + mt(220, 174, 'width, in thousandths of a millimeter');
    return [430, 180, s];
  };

  F.contours = function () {
    var s = '', k, sh = function (x, y, a, b, w, c, o) { return ov(x, y, a, b, 'none', c || 'c5', w, o || 0); }; [[52, 40], [38, 29], [24, 18], [11, 8]].forEach(function (q) { s += sh(66, 64, q[0], q[1], 2); });
    for (k = 0; k < 7; k++) s += pa('M' + (164 + k * 4.4) + ' 14C' + (184 + k * 4.4) + ' 44 ' + (156 + k * 4.4) + ' 84 ' + (180 + k * 4.4) + ' 116', 'c5', 2); s += pa('M150 14C158 50 138 84 152 116', 'c5', 2) + pa('M232 14C246 50 226 84 250 116', 'c5', 2);
    [[54, 40], [38, 27], [22, 14]].forEach(function (q, i) { s += sh(350, 64, q[0], q[1], 2); if (i) for (k = 0; k < 14; k++) { var a = k / 14 * 2 * Math.PI, u = [350 + q[0] * Math.cos(a), 64 + q[1] * Math.sin(a)]; s += ln(u[0], u[1], u[0] - 6 * Math.cos(a), u[1] - 6 * Math.sin(a), 'c5', 1.6); } }); s += ov(350, 64, 10, 5, 'c1');
    s += mb(66, 134, 'a hill', 'c2') + mt(66, 150, 'closed lines') + mb(200, 134, 'a cliff') + mt(200, 150, 'lines pressed together') + mb(350, 134, 'a pond', 'c2') + mt(350, 150, 'closed, marks point in');
    return [420, 158, s];
  };

  F.eventhorizon = function () {
    var x = 130, y = 90, s = bx(0, 0, 262, 180, NIGHT) + ci(x, y, 48, '#000000', '#f2a35c', 2.6), far = [[x + 92, y - 50], [x - 90, y + 48], [x + 18, y - 72]];
    s += pa('M' + (x + 62) + ' ' + (y + 12) + 'q30 14 62 10', '#ffe08a', 2.6) + K.head(x + 130, y + 21, -0.1, '#ffe08a', 10) + pa('M' + (x - 60) + ' ' + (y - 22) + 'q-26 -20 -58 -26', '#ffe08a', 2.6) + K.head(x - 124, y - 50, 3.4, '#ffe08a', 10) + pa('M' + (x + 28) + ' ' + (y - 20) + 'q14 26 -16 24', '#8fb6d6', 2.6) + K.head(x + 6, y + 4, 3.3, '#8fb6d6', 10) + pa('M' + (x - 26) + ' ' + (y + 24) + 'q-14 -22 14 -24', '#8fb6d6', 2.6) + K.head(x - 7, y - 1, -0.1, '#8fb6d6', 10) + ci(x, y, 3, '#ffffff') + tx(x - 44, y + 68, 'event horizon', { c: '#f2a35c', b: 1 });
    s += tx(276, 40, 'outside: some light', {}) + tx(276, 56, 'still gets away', { b: 1 }) + tx(276, 92, 'inside: every path', {}) + tx(276, 108, 'leads to the middle', { b: 1 }) + tx(276, 144, 'mass of the Sun:') + tx(276, 160, '3 km from the centre');
    return [420, 180, s];
  };

  F.kirkgaps = function () {
    var X = function (a) { return 20 + (a - 2) * 262; }, s = '', G = [[2.5, '3:1'], [2.82, '5:2'], [2.95, '7:3'], [3.27, '2:1']], k, a, d; for (k = 0; k < 74; k++) { a = 2.1 + k * 0.0167; d = 42 + 46 * Math.exp(-Math.pow((a - 2.38) / 0.17, 2)) + 38 * Math.exp(-Math.pow((a - 2.62) / 0.1, 2)) + 42 * Math.exp(-Math.pow((a - 3.12) / 0.1, 2)); if (a < 2.18) d *= 0.35; G.forEach(function (g) { d *= 1 - 0.96 * Math.exp(-Math.pow((a - g[0]) / 0.021, 2)); }); if (a > 3.29) d *= 0.12; s += bx(X(a), 132 - d, 3.6, d, 'c1'); }
    G.forEach(function (g, i) { s += mb(X(g[0]) + 2, 12, g[1], 'c2') + ar(X(g[0]) + 2, 18, X(g[0]) + 2, i === 3 ? 84 : 34, 'c2', 2); }); s += ln(20, 132, 400, 132, S, 1.6); [2, 2.5, 3, 3.5].forEach(function (t) { s += mt(X(t), 148, t.toFixed(1), null, 11.5); }); s += mt(210, 164, 'distance from the Sun, in astronomical units');
    return [424, 170, s];
  };

  F.ppstep = function () {
    var P = function (x, y, n) { return ci(x, y, 17, n ? 'l1' : 'l2', n ? 'c1' : 'c2', 2.2) + mb(x, y + 6, n ? 'n' : 'p', n ? 'c1' : 'c2', 16); }, s = P(30, 66) + P(110, 66) + ar(49, 66, 66, 66, S, 2.4) + ar(91, 66, 74, 66, S, 2.4) + ar(140, 66, 196, 66, S, 2.6) + mt(168, 54, 'weak force', 'c4') + P(232, 66) + P(264, 66, 1) + mt(248, 106, 'deuterium') + mt(70, 106, 'two protons');
    s += ar(290, 52, 332, 26, 'c2', 2.4) + tx(338, 28, 'e^+', { b: 1, c: 'c2', z: 15 }) + tx(364, 28, 'positron', {}) + ar(292, 76, 332, 92, S, 2.4, { dash: '5 4' }) + tx(338, 98, 'ν', { b: 1, z: 15 }) + tx(364, 98, 'neutrino', {});
    s += bx(44, 122, 332, 30, 'fill', null, 0, 6) + mt(210, 142, 'inside the proton: an up quark becomes a down quark', null, 12);
    return [424, 158, s];
  };

  F.rrlight = function () {
    var g = plot({ at: [48, 10, 240, 128], x: [0, 1.65], y: [13.4, 11.9], xt: [0, 0.5, 1, 1.5], yt: [12, 12.5, 13], xl: 'time, days', yl: 'magnitude', yw: 36 }), s = g.s, P = [], k, T = 0.55; for (k = 0; k <= 330; k++) { var t = k / 200, u = ((t / T) % 1); P.push([t, u < 0.13 ? 13.1 - 1 * (0.5 - 0.5 * Math.cos(Math.PI * u / 0.13)) : 13.1 - Math.exp(-(u - 0.13) / 0.24) * 0.98 - 0.02 * (1 - u)]); }
    s += g.p(P, 'c1', 3) + ar(g.X(0.63), g.Y(11.97), g.X(0.63 + T), g.Y(11.97), 'c2', 1.8, { both: 1 }) + mb(g.X(0.63 + T / 2), g.Y(11.97) + 16, 'half a day', 'c2') + tx(302, 44, 'up: fast', { b: 1 }) + tx(302, 62, 'down: slow', { b: 1 }) + tx(302, 98, 'every one about as') + tx(302, 113, 'bright as 50 Suns');
    return [420, 174, s];
  };

  F.orbitenergy = function () {
    var s = ln(30, 62, 300, 62, S, 1.8), B = [[50, 1, 'kinetic', '+K', 'c3'], [140, -2, 'potential', '−2K', 'c1'], [230, -1, 'total', '−K', 'c2']]; B.forEach(function (q) { var h = q[1] * 40; s += bx(q[0], h > 0 ? 62 - h : 62, 50, Math.abs(h), q[4], null, 0, 2) + mb(q[0] + 25, h > 0 ? 82 : 52, q[2], q[4]) + mb(q[0] + 25, h > 0 ? 46 : 62 - h - 14, q[3], 'paper', 16); });
    s += tx(312, 66, 'zero: just free', { c: S }) + tx(312, 92, 'below zero:', { b: 1 }) + tx(312, 108, 'bound to the Earth') + tx(312, 136, '+K more: gone');
    return [430, 150, s];
  };

  F.typeia = function () {
    var s = bx(0, 0, 420, 150, NIGHT) + ci(84, 74, 52, '#e8643c') + pa('M130 52C170 60 214 66 238 84C258 98 276 86 272 74', '#f2a35c', 5) + ov(268, 76, 34, 10, 'none', '#f2a35c', 3) + ci(268, 76, 9, '#e8f1ff', '#ffffff', 1.4), k, a; for (k = 0; k < 14; k++) { a = k / 14 * 2 * Math.PI; s += ln(372 + 12 * Math.cos(a), 76 + 12 * Math.sin(a), 372 + (k % 2 ? 26 : 36) * Math.cos(a), 76 + (k % 2 ? 26 : 36) * Math.sin(a), '#ffe08a', 3); }
    s += ci(372, 76, 14, '#fff6d8') + ar(308, 76, 330, 76, '#ffffff', 2.4) + tx(84, 142, 'a large neighbour', { a: 'm', c: '#ffffff' }) + tx(262, 116, 'white dwarf', { a: 'm', c: '#ffffff', b: 1 }) + tx(262, 131, 'near 1.4 Suns', { a: 'm', c: '#ffffff' }) + tx(372, 131, 'type Ia', { a: 'm', c: '#ffe08a', b: 1 });
    return [420, 150, s];
  };

  F.eccbars = function () {
    return [420, 196, bars([['Mercury', 0.206, '0.21', 'c2', 1], ['Mars', 0.093, '0.09', 'c2', 1], ['Saturn', 0.054, '0.05'], ['Jupiter', 0.049, '0.05'], ['Uranus', 0.047, '0.05'], ['Earth', 0.017, '0.02'], ['Neptune', 0.009, '0.01'], ['Venus', 0.007, '0.01']], { left: 80, top: 4, gap: 24, h: 17, right: 60 })];
  };

  F.contraction = function () {
    var k = 78, s = tx(4, 16, 'from the Earth', { b: 1, c: 'c1' }) + ci(24, 48, 9, 'l1', 'c1', 2) + ci(24 + 4 * k, 48, 9, 'c5') + ar(38, 48, 10 + 4 * k, 48, 'c1', 2, { both: 1 }) + mb(24 + 2 * k, 40, '4 light-years', 'c1') + tx(352, 40, '6.7 years', {}) + tx(4, 98, 'from the ship: everything moves past, and is shorter', { b: 1, c: 'c2' });
    s += ov(24, 130, 7.2, 9, 'l1', 'c1', 2) + ov(24 + 3.2 * k, 130, 7.2, 9, 'c5') + ar(38, 130, 10 + 3.2 * k, 130, 'c2', 2, { both: 1 }) + mb(24 + 1.6 * k, 122, '3.2 light-years', 'c2') + tx(300, 122, '5.3 years') + tx(300, 140, '4 × 0.8 = 3.2', { b: 1, c: 'c2' });
    return [420, 152, s];
  };

  F.caloris = function () {
    var x = 116, y = 88, R = 74, s = ci(x, y, R, '#b7b1a8', '#6d675e', 2) + ci(x, y, 58, '#d9a05b', '#6d675e', 1.4), k; [22, 44, 66].forEach(function (a) { [1, -1].forEach(function (m) { s += pa('M' + (x - R + 4) + ' ' + (y + m * a * 0.14) + 'C' + (x - 26) + ' ' + (y + m * a) + ' ' + (x + 26) + ' ' + (y + m * a) + ' ' + (x + R - 5) + ' ' + (y + m * a * 0.14), '#1c63a5', 2.2, 'none', '6 4'); }); });
    s += pa('M' + (x - R + 3) + ' ' + (y - 24) + 'Q' + (x - R + 14) + ' ' + y + ' ' + (x - R + 3) + ' ' + (y + 24), 'c2', 7) + ar(8, y, 38, y, 'c2', 4); for (k = -2; k <= 2; k++) s += pa('M' + (x + R - 6 - Math.abs(k)) + ' ' + (y + k * 9 - 4) + 'l9 4l-9 4z', 'ink', 1, 'ink');
    s += tx(2, 14, 'Caloris basin', { b: 1, c: 'c2' }) + ln(34, 20, 43, 62, 'c2', 1.2) + tx(210, 72, 'broken ground,', { b: 1 }) + tx(210, 88, 'hills and cracks,') + tx(210, 104, 'exactly opposite') + ln(206, 84, 194, 86, S, 1.2) + tx(210, 142, 'the shock went through', { c: 'c1' }) + tx(210, 157, 'the core and around it', { c: 'c1' });
    return [420, 172, s];
  };

  F.twovolc = function () {
    var s = pa('M8 118L78 34Q86 30 94 34L164 118Z', INK, 1.4, ROCK3) + pa('M30 118L82 52M142 118L90 52M52 118L84 66M120 118L88 66', '#7a5a36', 1.4) + ln(86, 34, 86, 118, 'c2', 4) + bx(4, 118, 166, 14, ROCK2, INK, 1) + pa('M4 132L170 160V172L4 144Z', INK, 1.2, '#6d7f8f') + ar(30, 146, 70, 153, '#ffffff', 2);
    s += pa('M210 118Q320 66 416 118Z', INK, 1.4, '#5a4a44') + ln(314, 92, 314, 118, 'c2', 4) + bx(206, 118, 212, 14, '#6d7f8f', INK, 1) + pa('M296 172C296 152 306 146 312 134H318C324 146 334 152 334 172Z', 'none', 0, 'c2');
    s += mb(86, 14, 'composite, steep') + mb(314, 14, 'shield, flat', 'c2') + tx(128, 46, 'sticky magma') + tx(128, 62, 'with water') + mt(314, 60, 'runny magma') + tx(2, 188, 'plate goes down: not on Venus') + mt(318, 188, 'hot spot: Venus has these', 'c2');
    return [420, 194, s];
  };

  F.tephra = function () {
    var s = '', cols = [['lake', 62, ['#8fa9a0', '#a9bdb4', '#8fa9a0']], ['bog', 96, ['#6b5236', '#7d6243', '#5a452e']], ['ice core', 44, [ICE, '#cfe3f2', ICE]]], x, k; cols.forEach(function (q, i) { x = 24 + i * 100; [0, 1, 2].forEach(function (j) { s += bx(x, 26 + j * 42, 54, 42, q[2][j]); }); s += bx(x, q[1], 54, 9, INK) + bx(x, 26, 54, 126, 'none', S, 1.8) + mt(x + 27, 18, q[0]); }); s += ln(78, 66.5, 124, 100.5, 'c2', 2, '5 4') + ln(178, 100.5, 224, 48.5, 'c2', 2, '5 4');
    s += tx(296, 48, 'the same ash', { b: 1, c: 'c2' }) + tx(296, 64, 'in all three:', { c: 'c2' }) + tx(296, 80, 'one eruption,') + tx(296, 95, 'one date') + tx(296, 130, 'above it: younger') + tx(296, 146, 'below it: older');
    return [420, 160, s];
  };

  F.oiltrap = function () {
    var arch = function (y, h) { return 'M0 ' + (y + 46) + 'Q70 ' + (y + 40) + ' 140 ' + y + 'T280 ' + (y + 46) + 'V' + (y + 46 + h) + 'Q210 ' + (y + 40 + h) + ' 140 ' + (y + h) + 'T0 ' + (y + 46 + h) + 'Z'; }, A = function (y, h, c) { return pa('M0 ' + (y + 44) + 'C70 ' + (y + 44) + ' 80 ' + y + ' 140 ' + y + 'S210 ' + (y + 44) + ' 280 ' + (y + 44) + 'V' + (y + 44 + h) + 'C210 ' + (y + 44 + h) + ' 200 ' + (y + h) + ' 140 ' + (y + h) + 'S70 ' + (y + 44 + h) + ' 0 ' + (y + 44 + h) + 'Z', INK, 1.2, c); };
    var s = clip(0, 0, 280, 176, bx(0, 0, 280, 176, ROCK2) + A(20, 26, '#7b848c') + A(46, 46, '#efe0b0') + A(92, 90, ROCK3) + clip(0, 0, 280, 72, pa('M0 90C70 90 80 47 140 47S210 90 280 90V72H0Z', 'none', 0, '#f6c9c0')) + clip(0, 0, 280, 86, '')), k;
    s = clip(0, 0, 280, 176, bx(0, 0, 280, 176, ROCK2) + A(20, 26, '#7b848c') + A(46, 46, '#efe0b0') + clip(0, 0, 280, 61, A(46, 46, '#f3b8a4')) + clip(0, 61, 280, 15, A(46, 46, '#3a2c1c')) + clip(0, 76, 280, 100, A(46, 46, '#9cc7e6')) + A(92, 90, ROCK3)) + bx(0, 0, 280, 176, 'none', S, 1.6);
    s += mt(140, 38, 'tight cap rock', '#ffffff') + mt(140, 58, 'gas', INK, 12) + mt(140, 73, 'oil', '#ffffff', 12) + mt(140, 88, 'water', INK, 12) + mt(140, 140, 'source rock, 60 to 120 °C', '#ffffff', 12) + ar(40, 120, 70, 92, INK, 2.2) + tx(292, 40, 'low permeability:', { b: 1 }) + tx(292, 56, 'nothing gets out') + tx(292, 88, 'high permeability:', { b: 1, c: 'c2' }) + tx(292, 104, 'open sandstone,', { c: 'c2' }) + tx(292, 119, 'it can flow', { c: 'c2' });
    return [420, 176, s];
  };

  F.corecut = function () {
    var x = 106, y = 92, k = 84 / 6371, s = ci(x, y, 84, '#c9a27a', '#6d5238', 1.6) + ci(x, y, 3480 * k, '#f2a35c', '#8a4b1c', 1.6) + ci(x, y, 1220 * k, '#fff0c0', '#8a4b1c', 1.8);
    s += tx(206, 40, 'mantle and crust', {}) + ln(202, 36, 168, 48, S, 1.2) + tx(206, 80, 'outer core: liquid', { b: 1, c: 'c2' }) + ln(202, 78, 138, 84, S, 1.2) + tx(206, 97, '95% of the core’s mass', { c: 'c2' }) + tx(206, 132, 'inner core: solid', { b: 1 }) + ln(202, 128, 114, 98, S, 1.2) + tx(206, 149, '4% of the volume, a little') + tx(206, 164, 'denser: 5% of the mass');
    return [420, 184, s];
  };

  F.parallax25 = function () {
    var s = '', y = 92, k; s += ov(50, y, 18, 62, 'none', S, 1.6) + ci(50, y, 11, '#f2b632', '#a86b00', 1.6) + ci(50, y - 62, 7, 'c1') + ci(50, y + 62, 7, 'c1') + ci(236, y, 7, 'c2') + ln(50, y - 62, 390, y + 51.3, 'c1', 1.8) + ln(50, y + 62, 390, y - 51.3, 'c1', 1.8) + ln(50, y, 236, y, S, 1.4, '4 3') + arc(236, y, 60, 161.6, 180, 'c2', 2.2); for (k = 0; k < 9; k++) s += ci(396 + (k % 2) * 10, 18 + k * 18, 2.2, S);
    s += tx(140, y - 6, '0.4″', { b: 1, c: 'c2' }) + tx(64, 24, 'January') + tx(64, 172, 'July') + mt(262, y + 26, 'the star', 'c2') + tx(256, 20, 'far stars stand still', {}) + tx(210, 164, '1 ÷ 0.4 = 2.5 parsecs', { b: 1, z: 15 });
    return [420, 184, s];
  };

  F.ecapture = function () {
    var P = function (x, y, n, r) { r = r || 20; return ci(x, y, r, n ? 'l1' : 'l2', n ? 'c1' : 'c2', 2.4) + mb(x, y + r * 0.34, n ? 'n' : 'p', n ? 'c1' : 'c2', r * 0.95); }, s = ci(26, 60, 11, 'l5', 'c5', 2.2) + mb(26, 65, 'e^−', 'c5') + mb(62, 66, '+', S, 18) + P(104, 60) + ar(138, 60, 196, 60, S, 2.8) + mt(167, 48, 'weak force', 'c4', 12) + P(234, 60, 1) + mb(276, 66, '+', S, 18) + ar(296, 60, 342, 60, S, 2.4, { dash: '5 4' }) + mb(354, 66, 'ν', 'ink', 17) + mt(104, 100, 'proton') + mt(26, 90, 'electron') + mt(234, 100, 'neutron') + mt(354, 90, 'neutrino');
    s += mt(210, 134, 'charge: −1 + 1 = 0, so the neutron and the neutrino have none');
    return [420, 142, s];
  };

  F.altimetry = function () {
    var s = clip(0, 0, 420, 178, pa('M0 84C80 84 120 84 160 78C190 72 210 58 226 58S262 72 292 78C332 84 372 84 420 84V178H0Z', '#1c63a5', 1.8, SEA) + pa('M0 178V158H150C186 156 204 112 226 108C248 112 266 156 302 158H420V178Z', INK, 1.4, ROCK3)); [[120, 150], [170, 134], [332, 150], [282, 134]].forEach(function (p) { s += ar(p[0], p[1] - 34, p[0] + (226 - p[0]) * 0.36, p[1] - 28, '#0b4f8a', 2.6); });
    s += bx(214, 6, 24, 14, 'fill', 'ink', 1.8, 2) + bx(188, 8, 22, 9, 'l1', 'c1', 1.6) + bx(242, 8, 22, 9, 'l1', 'c1', 1.6) + ar(222, 22, 222, 54, 'c2', 2.2) + ar(230, 54, 230, 22, 'c2', 2.2) + tx(270, 18, 'satellite with radar') + tx(270, 44, 'a bump of a few meters', { c: 'c2', b: 1 }) + ln(266, 42, 244, 56, 'c2', 1.2) + tx(8, 126, 'pulled toward', { c: INK }) + tx(8, 141, 'the mountain', { c: INK }) + tx(4, 60, 'sea level', {}) + ln(0, 84, 420, 84, INK, 1.1, '3 4');
    return [420, 178, s];
  };

  F.anvil = function () {
    var s = bx(0, 0, 268, 176, '#cfe3f2') + bx(0, 0, 268, 34, '#b9cfe6') + ln(0, 34, 268, 34, 'c2', 2.2, '6 4') + pa('M92 146C70 146 72 124 86 120C70 108 84 92 96 92C86 76 98 64 108 66C102 56 104 50 84 46C52 44 40 40 30 34H262C240 44 214 44 184 50C176 56 180 66 178 74C194 80 190 98 180 100C196 108 194 124 182 126C194 134 186 146 172 146Z', '#8fa4b5', 1.8, '#ffffff') + ln(0, 162, 268, 162, INK, 2) + ar(120, 136, 120, 74, 'c2', 3) + ar(152, 136, 152, 74, 'c2', 3); [100, 120, 140, 160].forEach(function (x) { s += ln(x, 148, x - 5, 158, '#1c63a5', 1.8); });
    s += tx(280, 28, 'tropopause', { b: 1, c: 'c2' }) + tx(280, 44, 'about 12 km up') + tx(280, 76, 'warm air rises until') + tx(280, 91, 'it meets air that is') + tx(280, 106, 'no longer colder') + tx(280, 138, 'then it spreads out:') + tx(280, 154, 'the anvil', { b: 1 });
    return [420, 176, s];
  };

  F.hurricanepath = function () {
    var X = function (lon) { return 8 + (100 - lon) * 3.1; }, Y = function (lat) { return 172 - (lat - 5) * 3.6; }, m = function (L) { return L.map(function (q) { return [X(q[0]), Y(q[1])]; }); }, s = clip(0, 0, 270, 178, bx(0, 0, 270, 178, SEA) + pa(poly(m([[100, 52], [100, 26], [97.4, 26], [97, 28], [94, 29.6], [90, 29.3], [85, 29.8], [83, 29], [82.6, 27], [81, 25.2], [80.2, 26.8], [81.4, 30.7], [79, 33.2], [75.6, 35.3], [76, 37.5], [74, 40.4], [70, 41.7], [70.6, 43.2], [67, 44.8], [61, 45.4], [64, 47.5], [56, 51.6], [56, 53]])) + 'Z', INK, 1.4, ROCK2) + pa(poly(m([[84.8, 21.9], [80, 23], [74.3, 20.3], [77.5, 19.9], [82, 22.2]])) + 'Z', INK, 1.2, ROCK2) + pa(poly(m([[74.4, 18.4], [73, 19.9], [68.5, 18.6], [71, 17.8]])) + 'Z', INK, 1.2, ROCK2) + pa(poly(m([[78, 5], [77, 8.6], [72, 11.8], [62, 10.6], [54, 5]])) + 'Z', INK, 1.4, ROCK2) + pa(poly(m([[17.5, 14], [16.6, 21], [13, 27], [10, 30], [10, 5], [13, 9]])) + 'Z', INK, 1.4, ROCK2));
    s += pa(smooth(m([[27, 12], [42, 14], [55, 17], [66, 22], [72.6, 28], [73, 33], [68, 38.6], [56, 43.4], [44, 47]])), 'c2', 4.4) + K.head(X(41), Y(48.4), -0.42, 'c2', 14); [[30, 18], [46, 21]].forEach(function (q) { s += ar(X(q[0]), Y(q[1] + 1), X(q[0]) - 26, Y(q[1]) , INK, 2); }); [[56, 36], [40, 39]].forEach(function (q) { s += ar(X(q[0]), Y(q[1]), X(q[0]) + 26, Y(q[1] + 1), INK, 2); }); s += bx(0, 0, 270, 178, 'none', S, 1.4) + ln(0, Y(30), 270, Y(30), INK, 1.1, '4 4');
    s += tx(282, 48, 'westerlies:', { b: 1 }) + tx(282, 64, 'back to the northeast') + tx(282, 90, '30° N', { c: S }) + tx(282, 130, 'trade winds:', { b: 1 }) + tx(282, 146, 'to the west');
    return [420, 178, s];
  };

  F.marsfrost = function () {
    var s = clip(0, 0, 262, 172, bx(0, 0, 262, 70, '#f0d2b0') + pa('M0 70Q60 60 130 68T262 64V172H0Z', 'none', 0, '#b8562e') + pa('M0 92Q60 84 130 90T262 88V172H0Z', 'none', 0, '#d7e6f2') + pa('M112 60V110H172V60Z', 'none', 0, '#f0d2b0') + pa('M112 68V108H172V67', INK, 1.4)), k; for (k = 0; k < 34; k++) s += pa('M' + (8 + rnd(k, 1) * 246) + ' ' + (118 + rnd(k, 2) * 48) + 'l5 -4l5 3l-3 5z', 'none', 0, '#b98a70'); for (k = 0; k < 5; k++) s += bx(118 + k * 11, 104, 8, 5, '#ffffff', '#8fb6d6', 1);
    s += pa('M18 66L40 42H88L110 66M34 42V34H94V42', INK, 3) + bx(38, 26, 52, 18, '#8c98a4', INK, 1.6, 2) + pa('M90 34L128 22L146 56', INK, 3) + pa('M138 54h16l-3 12h-10z', INK, 1.4, '#8c98a4') + ar(142, 98, 142, 78, '#1c63a5', 2.2) + bx(0, 0, 262, 172, 'none', S, 1.4);
    s += tx(274, 40, 'a few centimeters', {}) + tx(274, 55, 'of dust', { b: 1 }) + ln(270, 48, 236, 78, S, 1.2) + tx(274, 96, 'ice and rock,', { b: 1, c: 'c1' }) + tx(274, 112, 'frozen for years', { c: 'c1' }) + tx(274, 144, 'in the open, the ice') + tx(274, 159, 'turned into vapor');
    return [420, 172, s];
  };

  F.pegasus = function () {
    /* right ascension in hours, declination in degrees, north up and east to the left */
    var X = function (r) { return 206 - (r > 12 ? r - 24 : r) * 15 * 5.0 * 0.86; }, Y = function (d) { return 178 - (d - 10) * 5.0; }, st = { a: [0.14, 29.1], b: [23.063, 28.1], c: [23.08, 15.2], d: [0.22, 15.2], e: [0.655, 30.9], f: [1.162, 35.6], g: [0.946, 38.5], h: [0.83, 41.1], i: [2.065, 42.3] }, P = function (k) { return [X(st[k][0]), Y(st[k][1])]; }, m = [X(0.712), Y(41.27)], s = bx(0, 0, 300, 184, NIGHT), k;
    [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'a']].forEach(function (e) { s += ln(P(e[0])[0], P(e[0])[1], P(e[1])[0], P(e[1])[1], '#8fb6d6', 1.6); }); [['a', 'e'], ['e', 'f'], ['f', 'i']].forEach(function (e) { s += ln(P(e[0])[0], P(e[0])[1], P(e[1])[0], P(e[1])[1], '#5d7488', 1.4); }); s += ln(P('f')[0], P('f')[1], P('g')[0], P('g')[1], '#f2a35c', 2) + ln(P('g')[0], P('g')[1], P('h')[0], P('h')[1], '#f2a35c', 2); Object.keys(st).forEach(function (k) { s += ci(P(k)[0], P(k)[1], 'abcdfi'.indexOf(k) >= 0 ? 4.4 : 3, '#ffffff'); });
    s += ov(m[0], m[1], 13, 5, '#f2d9a0', '#ffe08a', 1.4, 35) + tx(P('e')[0] + 4, P('e')[1] + 18, '1', { c: '#ffe08a', b: 1 }) + tx(P('f')[0] - 14, P('f')[1] + 14, '2', { c: '#ffe08a', b: 1 }) + mt((P('a')[0] + P('c')[0]) / 2, P('c')[1] + 20, 'the Great Square', '#ffffff') + tx(m[0] + 20, m[1] + 2, 'the galaxy', { c: '#ffe08a', b: 1 });
    s += tx(312, 40, '1, 2: two stars', {}) + tx(312, 56, 'out from the') + tx(312, 71, 'corner') + tx(312, 102, 'then turn right,') + tx(312, 117, 'past two faint stars');
    return [430, 184, s];
  };

  F.decomp = function () {
    var g = plot({ at: [48, 22, 230, 140], x: [0, 1700], y: [130, 0], xt: [0, 500, 1000, 1500], yt: [0, 40, 80, 120], grid: false, yl: 'depth, km', yw: 30, bare: true }), sol = function (d) { return 1090 + 4.4 * d; }, geo = function (d) { return 1420 * (1 - Math.exp(-d / 42)); }, up = function (d) { return 1390 + 0.5 * d; }, L = function (f, a, b) { var p = [], d; for (d = a; d <= b + 0.01; d += 2) p.push([f(d), d]); return p; }, melt = L(sol, 0, 78).concat(L(up, 0, 78).reverse()), s = pa(poly(melt.map(function (q) { return [g.X(q[0]), g.Y(q[1])]; })) + 'Z', 'none', 0, 'l5') + g.s + ln(48, 22, 278, 22, S, 1.6) + ln(48, 22, 48, 162, S, 1.6);
    s += g.p(L(sol, 0, 130), 'c5', 2.8) + g.p(L(geo, 0, 130), S, 2.2, '6 4') + g.p(L(up, 6, 128), 'c2', 3.4) + K.head(g.X(1390), g.Y(2), -Math.PI / 2, 'c2', 13) + g.dot(up(76), 76, 'c2', 6) + mt(163, 14, 'temperature, °C') .replace(/$/, '');
    s = s.replace(/<text[^>]*>(0|500|1000|1500)<\/text>/g, function (t) { return t; }) + tx(290, 44, 'melt', { b: 1, c: 'c5' }) + ln(286, 42, g.X(1330), g.Y(22), S, 1.2) + tx(290, 96, 'melting starts', { b: 1, c: 'c2' }) + tx(290, 112, 'here', { b: 1, c: 'c2' }) + ln(286, 100, g.X(1445), g.Y(76), 'c2', 1.2) + tx(290, 144, 'red: rising rock', { c: 'c2' }) + tx(60, 150, 'dashed: normal rock', { c: S }) + tx(290, 160, 'gold: melting line', { c: 'c5' });
    return [420, 184, s];
  };

  F.ozoneyear = function () {
    var V = [270, 262, 255, 250, 245, 238, 228, 205, 150, 118, 175, 255, 272], N = 'J F M A M J J A S O N D'.split(' '), g = plot({ at: [44, 10, 256, 130], x: [0, 12], y: [0, 320], xt: N.map(function (n, i) { return [i + 0.5, n]; }), yt: [0, 100, 200, 300], grid: false, yl: 'ozone, Dobson units', yw: 30 }), s = bx(g.X(8.7), 10, g.X(11.7) - g.X(8.7), 130, 'l3') + g.s;
    s += pa(smooth(V.map(function (v, i) { return [g.X(i === 12 ? 12 : i + 0.5), g.Y(v)]; })), 'c1', 3) + g.dot(9.5, 118, 'c2', 6) + mb(g.X(10.2), 24, 'spring', 'c3') + tx(312, 56, 'October:', { b: 1, c: 'c2' }) + tx(312, 72, 'less than half', { c: 'c2' }) + tx(312, 104, 'June to August:', {}) + tx(312, 119, 'polar night');
    return [420, 164, s];
  };

  F.psychro = function () {
    var s = '', T = function (x, t, wet, dry) { var y = 128 - t * 3.1; return bx(x - 6, 14, 12, 116, 'paper', S, 1.6, 6) + ln(x, 130, x, y, 'c2', 5) + ci(x, 136, 9, 'c2') + (wet ? bx(x - 11, 126, 22, 24, 'l1', 'c1', 1.8, 6) : '') + tx(x + 10, y + 4, t + ' °C', { b: 1 }) + mt(x, 166, wet ? 'wet' : 'dry', wet ? 'c1' : null); };
    s += T(44, 30) + T(116, 18, 1) + T(258, 30) + T(330, 29, 1) + mb(84, 186, 'dry air: 12 degrees apart', 'c2') + mb(298, 186, 'humid air: nearly the same', 'c1') + ln(200, 10, 200, 190, 'grid', 1.6) + tx(131, 112, 'water', { c: 'c1' }) + tx(131, 126, 'evaporates', { c: 'c1' }) + tx(131, 140, 'and cools', { c: 'c1' });
    return [420, 192, s];
  };

  F.seafloorage = function () {
    var g = plot({ at: [46, 26, 244, 126], x: [0, 125], y: [7, 0], xt: [0, 25, 50, 75, 100, 125], yt: [0, 2, 4, 6], xl: 'age of the floor, million years', yl: 'depth, km', yw: 26, grid: false, bare: true }), f = function (t) { return 2.5 + 0.35 * Math.sqrt(t); }, p = [], t; for (t = 0; t <= 125; t += 2.5) p.push([g.X(t), g.Y(f(t))]);
    var s = bx(g.X(0), g.Y(0), g.X(125) - g.X(0), g.Y(7) - g.Y(0), SEA) + pa(poly(p) + 'V' + g.Y(7) + 'H' + g.X(0) + 'Z', INK, 1.4, ROCK3) + g.s + g.dot(0, 2.5, 'c2', 5) + g.dot(100, 6, 'c2', 5) + tx(g.X(0) + 9, g.Y(2.1), 'ridge, 2.5 km', { c: INK, b: 1 }) + tx(g.X(100), g.Y(5), '6 km', { a: 'm', c: INK, b: 1 }) + tx(46, 14, 'the sea surface') + tx(304, 60, 'young: hot,') + tx(304, 75, 'light, high') + tx(304, 112, 'old: cold,', { b: 1, c: 'c1' }) + tx(304, 127, 'dense, low', { b: 1, c: 'c1' });
    return [420, 186, s];
  };

  F.circumpolar = function () {
    var x = 138, y = 82, s = bx(0, 0, 276, 164, NIGHT), k, W = [[-14, -8], [-6, 5], [1, -3], [9, 6], [15, -6]], cas = function (a, d, c) { var X = x + d * Math.cos(a), Y = y - d * Math.sin(a), q = W.map(function (w) { var t = -a + Math.PI / 2; return [X + w[0] * Math.cos(t) - w[1] * Math.sin(t), Y + w[0] * Math.sin(t) + w[1] * Math.cos(t)]; }); return pa(poly(q), c, 1.6) + q.map(function (p) { return ci(p[0], p[1], 2.4, '#ffffff'); }).join(''); };
    s += pa('M0 148H276V164H0Z', 'none', 0, '#2c3b30') + ln(0, 148, 276, 148, '#8fb6d6', 2) + ci(x, y, 46, 'none', '#ffe08a', 1.6, '5 4') + ci(x, y, 3.6, '#ffffff') + tx(x + 7, y + 4, 'pole', { c: '#ffffff' }) + cas(1.6, 46, '#ffe08a') + cas(3.6, 46, '#8fb6d6') + cas(-0.7, 46, '#8fb6d6'); s += arc(x, y, 104, 20, -20, '#f2a35c', 1.8, { head: 1 }).slice(0, 0);
    s += pa(K.arcd(x, y, 106, 0, 180) + 'M' + (x - 106) + ' ' + y + 'A106 106 0 0 0 ' + (x - 82) + ' 148M' + (x + 106) + ' ' + y + 'A106 106 0 0 1 ' + (x + 82) + ' 148', '#f2a35c', 1.6, 'none', '5 4'); s = clip(0, 0, 276, 164, s) + tx(288, 48, 'near the pole:', { b: 1 }) + tx(288, 64, 'never sets') + tx(288, 100, 'farther out:', { b: 1, c: 'c5' }) + tx(288, 116, 'dips below the', { c: 'c5' }) + tx(288, 131, 'horizon each day', { c: 'c5' });
    return [420, 164, s];
  };

  F.marefill = function () {
    var s = '', one = function (x, fill, t, b) { var r = pa('M' + x + ' 60H' + (x + 22) + 'L' + (x + 34) + ' 46L' + (x + 52) + ' 82Q' + (x + 100) + ' 98 ' + (x + 148) + ' 82L' + (x + 166) + ' 46L' + (x + 178) + ' 60H' + (x + 200) + 'V140H' + x + 'Z', INK, 1.4, '#cfcac0'); if (fill) r += pa('M' + (x + 42.5) + ' 64H' + (x + 157.5) + 'L' + (x + 148) + ' 82Q' + (x + 100) + ' 98 ' + (x + 52) + ' 82Z', INK, 1.4, '#4a4d54') + [70, 100, 130].map(function (d) { return ln(x + d, 140, x + d, 86, '#4a4d54', 5) + ar(x + d, 134, x + d, 104, '#e8643c', 2); }).join(''); return r + mb(x + 100, 160, t, b ? 'c2' : null); };
    s += one(4, false, 'first: a huge impact') + one(216, true, 'later: lava from below', 1) + mb(316, 81, 'basalt', '#ffffff') + tx(8, 32, 'bright highland') + ln(40, 36, 24, 56, S, 1.2);
    return [420, 168, s];
  };

  F.mercallimap = function () {
    var x = 130, y = 88, s = bx(0, 0, 262, 176, '#dfe8d4') , L = [[82, 62, '#f8e3a0', 'IV'], [60, 45, '#f2b35c', 'VI'], [36, 28, '#e8743c', 'VIII'], [15, 12, '#b8262e', 'X']]; s += ov(x, y, 112, 80, '#eef0d0', '#a9a295', 1.2) + tx(x - 98, y + 5, 'II', { a: 'm', c: INK, b: 1 }); L.forEach(function (q, i) { s += ov(x, y, q[0], q[1], q[2], '#a9a295', 1.2); s += i < 3 ? tx(x - (q[0] + L[i + 1][0]) / 2, y + 5, q[3], { a: 'm', c: INK, b: 1 }) : tx(x, y + 5, q[3], { a: 'm', c: '#ffffff', b: 1 }); }); s = clip(0, 0, 262, 176, s) + bx(0, 0, 262, 176, 'none', S, 1.4);
    s += tx(274, 30, 'magnitude: 7.0', { b: 1 }) + tx(274, 46, 'one for the whole map') + tx(274, 80, 'X: buildings fall', { b: 1, c: 'c2' }) + tx(274, 98, 'VIII: walls crack') + tx(274, 116, 'VI: dishes break') + tx(274, 134, 'IV: windows rattle') + tx(274, 152, 'II: hardly felt');
    return [420, 176, s];
  };

  F.zeeman = function () {
    var s = '', strip = function (y, xs, t) { var r = '', k; for (k = 0; k < 40; k++) r += bx(120 + k * 7, y, 7.3, 30, 'hsl(' + (52 - k * 0.8) + ',85%,' + (62 - k * 0.12) + '%)'); xs.forEach(function (x) { r += bx(x - 2, y, 4, 30, INK); }); return r + tx(4, y + 20, t, { b: 1 }); };
    s += strip(6, [260], 'no field') + strip(56, [236, 260, 284], 'strong field') + strip(106, [], 'weak field') + pa('M250 106H270V136H250Z', 'none', 0, INK).replace('<path', '<path opacity="0.55"') + bx(256, 106, 8, 30, INK) + mt(260, 154, 'too close to see apart: one wider line') + tx(408, 26, '1', { b: 1 }) + tx(408, 76, '3', { b: 1 });
    return [424, 162, s];
  };

  F.amphidrome = function () {
    var x = 116, y = 88, s = bx(4, 4, 224, 168, SEA, INK, 1.4, 26), k, a; for (k = 0; k < 12; k++) { a = k * 30 * D; s += ln(x + 7 * Math.cos(a), y - 5 * Math.sin(a), x + 84 * Math.cos(a), y - 60 * Math.sin(a), '#ffffff', 1.6); if (k % 3 === 0) s += tx(x + 98 * Math.cos(a), y - 72 * Math.sin(a) + 4, k + ' h', { a: 'm', c: INK, b: 1, z: 12 }); }
    s += ov(x, y, 34, 25, 'none', INK, 1.2, 0, '4 3') + ov(x, y, 70, 51, 'none', INK, 1.2, 0, '4 3') + ci(x, y, 6, 'c2') + pa('M' + (x + 46) + ' ' + (y - 14) + 'A54 40 0 0 0 ' + (x + 8) + ' ' + (y - 38), INK, 2.6) + K.head(x, y - 38.6, 3.1, INK, 10);
    s += tx(240, 40, 'white lines: where it', {}) + tx(240, 55, 'is high tide, by the hour') + tx(240, 90, 'the middle: no tide', { b: 1, c: 'c2' }) + tx(240, 124, 'dashed: 1 m, then 2 m') + tx(240, 139, 'of tide farther out');
    return [420, 176, s];
  };

  F.teapot = function () {
    /* Sagittarius: right ascension in hours, declination in degrees, east to the left */
    var X = function (r) { return 34 + (19.25 - r) * 15 * 0.876 * 9.2; }, Y = function (d) { return 26 + (-20.5 - d) * 9.2; }, st = { e: [18.403, -34.4], d: [18.35, -29.8], l: [18.466, -25.4], p: [18.761, -27.0], s: [18.921, -26.3], t: [19.116, -27.7], z: [19.044, -29.9], g: [18.097, -30.4] }, P = function (k) { return [X(st[k][0]), Y(st[k][1])]; }, c = [X(17.761), Y(-29.0)], s = bx(0, 0, 290, 176, NIGHT), k;
    for (k = 0; k < 9; k++) s += ov(196 + k * 13, 128 - k * 15, 30, 13, '#6f7f94', null, 0, -48).replace('<ellipse', '<ellipse opacity="0.32"'); 'g-d g-e e-d d-l l-p p-d p-s s-t t-z z-p z-e'.split(' ').forEach(function (b) { var u = P(b[0]), v = P(b[2]); s += ln(u[0], u[1], v[0], v[1], '#8fb6d6', 1.6); }); Object.keys(st).forEach(function (k) { s += ci(P(k)[0], P(k)[1], 3.6, '#ffffff'); }); s = clip(0, 0, 290, 176, s);
    s += ci(c[0], c[1], 7, 'none', '#f2a35c', 2.4) + ln(c[0] - 12, c[1], c[0] + 12, c[1], '#f2a35c', 1.6) + ln(c[0], c[1] - 12, c[0], c[1] + 12, '#f2a35c', 1.6) + tx(P('z')[0] - 6, P('z')[1] + 34, 'handle', { a: 'm', c: '#ffffff' }).slice(0, 0) + tx(302, 62, 'the centre of', { b: 1, c: 'c2' }) + tx(302, 78, 'the Milky Way', { b: 1, c: 'c2' }) + tx(302, 112, 'just past the') + tx(302, 127, 'spout of the teapot');
    return [430, 176, s];
  };

  F.pulsarbeam = function () {
    var s = bx(0, 0, 196, 170, NIGHT), x = 84, y = 86, b = function (a) { var u = [Math.cos(a), -Math.sin(a)], v = [-u[1], u[0]]; return pa('M' + x + ' ' + y + 'L' + (x + u[0] * 100 + v[0] * 15) + ' ' + (y + u[1] * 100 + v[1] * 15) + 'L' + (x + u[0] * 100 - v[0] * 15) + ' ' + (y + u[1] * 100 - v[1] * 15) + 'Z', 'none', 0, '#ffe08a').replace('<path', '<path opacity="0.85"'); }; s = clip(0, 0, 196, 170, s + b(0.35) + b(0.35 + Math.PI)) + ln(x, 16, x, 154, '#ffffff', 1.6, '5 4') + ci(x, y, 15, '#9cc7e6', '#ffffff', 1.6) + pa('M' + (x - 26) + ' 28A26 8 0 0 0 ' + (x + 24) + ' 31', '#ffffff', 2) + K.head(x + 27, 28, -0.8, '#ffffff', 9) + ci(178, 52, 9, '#3f8fd0', '#ffffff', 1.4) + tx(150, 34, 'Earth', { c: '#ffffff', b: 1 });
    var g = plot({ at: [226, 40, 188, 76], x: [0, 6], y: [0, 1.1], xt: [0, 1.337, [2.674, '2.674'], [4.011, '4.011']], xl: 'time, seconds', yl: 'signal', grid: false }), p = [[0, 0.04]], k; for (k = 0; k < 5; k++) { var t = k * 1.337 + 0.02; p.push([t, 0.04], [t + 0.05, [0.9, 0.7, 1, 0.8, 0.95][k]], [t + 0.12, 0.04]); } p.push([6, 0.04]); s += g.s + g.p(p, 'c2', 2.2) + tx(226, 24, 'one pulse for each turn', { b: 1, c: 'c2' });
    return [424, 170, s];
  };

  F.foliation = function () {
    var s = '', k, x, y, a; [[8, 0], [230, 1]].forEach(function (q) { s += bx(q[0] + 24, 30, 120, 96, '#e3dccd', INK, 1.4, q[1] ? 2 : 4); for (k = 0; k < 24; k++) { x = q[0] + 24 + 16 + (k % 6) * 18 + rnd(k, 1) * 6 - 3; y = 44 + Math.floor(k / 6) * 23 + rnd(k, 2) * 6 - 3; a = q[1] ? rnd(k, 3) * 10 - 5 : rnd(k, 4) * 180; s += '<g transform="rotate(' + a.toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')">' + bx(x - 9, y - 2.6, 18, 5.2, '#4a5a68', null, 0, 2) + '</g>'; } });
    s += ar(92, 4, 92, 26, S, 2.4) + ar(92, 152, 92, 130, S, 2.4) + ar(8, 78, 28, 78, S, 2.4) + ar(176, 78, 156, 78, S, 2.4) + ar(290, 0, 290, 27, 'c2', 5) + ar(338, 0, 338, 27, 'c2', 5) + ar(290, 156, 290, 129, 'c2', 5) + ar(338, 156, 338, 129, 'c2', 5) + mt(92, 172, 'the same from all sides') + mb(314, 172, 'harder from above: layers', 'c2');
    return [420, 178, s];
  };

  F.icelevel = function () {
    var s = '', one = function (x, ice, sea, t) { var g = clip(x, 20, 196, 124, bx(x, sea, 196, 144 - sea, SEA) + pa('M' + x + ' 144V74H' + (x + 88) + 'L' + (x + 118) + ' 96L' + (x + 142) + ' 124L' + (x + 196) + ' 132V144Z', INK, 1.4, ROCK2) + (ice ? pa('M' + x + ' 74V34Q' + (x + 50) + ' 34 ' + (x + 72) + ' 74Z', '#8fb6d6', 1.6, ICE) : '')); return g + bx(x, 20, 196, 124, 'none', S, 1.4) + mb(x + 98, 14, t); };
    s += one(4, false, 88, 'warm time') + one(220, true, 108, 'ice age') + ln(338, 88, 414, 88, '#1c63a5', 1.6, '4 3') + ar(392, 89, 392, 107, 'c2', 2.4) + mt(374, 78, '120 m', 'c2') + tx(230, 58, 'ice', { c: INK, b: 1 }) + mb(50, 112, 'land', INK) + mb(266, 112, 'land', INK) + tx(146, 116, 'sea', { c: INK, b: 1 }).slice(0, 0) + tx(302, 162, 'old sea floor, now dry', { a: 'm', c: 'c2', b: 1 }) + ln(320, 151, 337, 100, 'c2', 1.4) + tx(4, 162, 'water in the sea');
    return [420, 170, s];
  };

  F.rockgrid = function () {
    var s = '', C = [['felsic', '#ecd3c8'], ['intermediate', '#b9b9b4'], ['mafic', '#5b5f66']], R = [['slowly, deep: large crystals', ['granite', 'diorite', 'gabbro']], ['fast, on top: tiny crystals', ['rhyolite', 'andesite', 'basalt']]], i, j, k; C.forEach(function (c, i) { s += mt(158 + i * 100, 14, c[0]); });
    R.forEach(function (r, j) { var y = 22 + j * 62, w = r[0].split(': '); s += tx(4, y + 24, w[0] + ':', { z: 12 }) + tx(4, y + 40, w[1], { z: 12, b: 1 }); C.forEach(function (c, i) { var x = 110 + i * 100, on = i === 2 && !j, dark = i === 2; s += bx(x, y, 96, 54, c[1], on ? 'c2' : INK, on ? 4 : 1.2, 3); for (k = 0; k < (j ? 34 : 9); k++) { var z = j ? 1.6 : 5.6; s += pa('M' + (x + 8 + rnd(k, i + 1) * 78) + ' ' + (y + 6 + rnd(k, i + 5) * 40) + 'l' + z + ' ' + -z * 0.7 + 'l' + z + ' ' + z * 0.8 + 'l' + -z + ' ' + z + 'z', 'none', 0, dark ? '#8c929a' : '#7d7a74'); } s += bx(x + 14, y + 18, 68, 19, c[1], null, 0, 3) + mb(x + 48, y + 32, r[1][i], dark ? '#ffffff' : INK); }); });
    s += tx(110, 162, 'olivine, augite and calcium-rich plagioclase: mafic', { c: 'c2', b: 1, z: 12.5 });
    return [430, 170, s];
  };

  F.anticut = function () {
    var L = [['#8a5a34', 28], ['#c98a54', 54], ['#e3c08a', 80], ['#a9b28c', 106], ['#7f9aa8', 132]], x = 150, y = 150, s = '', k, r; for (k = L.length - 1; k >= 0; k--) s += pa(K.arcd(x, y, L[k][1], 0, 180) + 'Z', INK, 1.2, L[k][0]); s = clip(0, 88, 300, 62, s) + pa(K.arcd(x, y, 132, 28, 152), S, 1.6, 'none', '5 4') + pa(K.arcd(x, y, 106, 36, 144), S, 1.6, 'none', '5 4') + ln(6, 88, 296, 88, '#3f7a3f', 3) + ln(18, 150, 282, 150, INK, 1.2) + ln(x, 72, x, 88, 'c2', 2.4) + mb(x, 66, 'hinge: oldest', 'c2') + ar(x + 24, 78, x + 112, 78, 'c1', 3) + ar(x - 24, 78, x - 112, 78, 'c1', 3) + mt(x, 12, 'worn away', S) + mb(x, 124, '1', '#ffffff', 14).slice(0, 0);
    s += tx(306, 74, 'younger and', { b: 1, c: 'c1' }) + tx(306, 90, 'younger rock', { b: 1, c: 'c1' }) + tx(306, 106, 'on both sides', { c: 'c1' }) + tx(20, 168, 'the arch, cut flat by erosion');
    return [420, 174, s];
  };

  F.teleangles = function () {
    var y = 72, a = 60, f = 250, g = 50, F0 = a + f, E = F0 + g, h = 14, t = h / f, s = ln(8, y, 416, y, S, 1.2, '5 4') + ov(a, y, 7, 50, 'l1', 'c1', 2) + ov(E, y, 5, 26, 'l1', 'c1', 2); [-34, 0, 34].forEach(function (d) { var hE = d + (h - d) * (f + g) / f, m = -h / g; s += ln(12, y + d - t * 48, a, y + d, 'c5', 1.8) + ln(a, y + d, E, y + hE, 'c5', 1.8) + ar(E, y + hE, E + 50, y + hE + 50 * m, 'c5', 1.8); });
    s += ci(F0, y + h, 3.6, 'c2') + ar(a, 136, F0, 136, 'c1', 2, { both: 1 }) + ar(F0, 136, E, 136, 'c2', 2, { both: 1 }) + mb((a + F0) / 2, 152, 'objective: 1,000 mm', 'c1') + mb(E, 152, 'eyepiece: 20 mm', 'c2').replace('<text', '<text') + tx(4, 14, 'small angle in') + tx(416, 14, '50 times as wide', { a: 'e', b: 1 }) + mt(210, 172, 'not to scale: 1,000 ÷ 20 = 50', S);
    return [424, 178, s];
  };

  F.cooltime = function () {
    var s = '', ball = function (x, r, n) { var k, a, q = ci(x, 78, r, '#f2a35c', '#8a4b1c', 2) + ci(x, 78, r * 0.55, '#ffe08a'); for (k = 0; k < n; k++) { a = k / n * 2 * Math.PI; q += ar(x + (r + 4) * Math.cos(a), 78 + (r + 4) * Math.sin(a), x + (r + 17) * Math.cos(a), 78 + (r + 17) * Math.sin(a), 'c2', 1.8, { z: 6 }); } return q; }; s += ball(56, 24, 6) + ball(190, 48, 12) + mb(56, 162, 'radius 1') + mb(190, 162, 'radius 2');
    s += tx(278, 44, 'heat inside: × 8', { b: 1 }) + tx(278, 66, 'surface: × 4', { b: 1, c: 'c2' }) + tx(278, 98, 'time to cool:') + tx(278, 118, '8 ÷ 4 = × 2', { b: 1, c: 'c1', z: 15 });
    return [420, 168, s];
  };

  /* ------------------------------------------------------------------------------------------- the fifth set */
  /* the colour of light of a wavelength (nm), a band of the spectrum, a mesh of grains, and a galaxy's arms */
  function hue(nm) {
    var L = [[400, 0x5b2a9d], [440, 0x3b3fd1], [480, 0x2a8fd8], [510, 0x27a65a], [545, 0x6fc23a], [575, 0xe3d23a], [592, 0xf3b52e], [615, 0xec832a], [645, 0xd9382b], [700, 0x941d1d]], i = 1, f, c = '#', k;
    nm = Math.max(400, Math.min(700, nm)); while (L[i][0] < nm) i++; f = (nm - L[i - 1][0]) / (L[i][0] - L[i - 1][0]);
    for (k = 16; k >= 0; k -= 8) { var a = L[i - 1][1] >> k & 255, b = L[i][1] >> k & 255; c += ('0' + Math.round(a + (b - a) * f).toString(16)).slice(-2); } return c;
  }
  function band(x, y, w, h, a, b, n) { n = n || 60; return many(n, function (k) { return bx(x + w * k / n, y, w / n + 0.6, h, hue(a + (b - a) * (k + 0.5) / n)); }); }
  function cells(x, y, w, h, nx, ny, C, salt, edge) {
    var P = function (i, j) { var o = i > 0 && i < nx && j > 0 && j < ny ? 0.62 : 0; return [x + w * (i + o * (rnd(i * 7 + j * 31 + 1, salt) - 0.5)) / nx, y + h * (j + o * (rnd(i * 11 + j * 17 + 5, salt) - 0.5)) / ny]; }, s = '', i, j;
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) s += pa(poly([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]) + 'Z', edge || INK, 1, C[Math.floor(rnd(i * 5 + j * 13 + 2, salt) * C.length)]); return s;
  }
  function arms(x, y, R, k, ph, c, w, n) { return many(n || 2, function (q) { var p = [], t, a, r; for (t = 0.12; t <= 1.001; t += 0.08) { r = R * t; a = ph + q * 2 * Math.PI / (n || 2) + t * 4.6; p.push([x + r * Math.cos(a), y - k * r * Math.sin(a)]); } return pa(smooth(p), c, w); }); }
  function cloud(x, y, k, c) { return pa('M' + (x - 26 * k) + ' ' + y + 'C' + (x - 38 * k) + ' ' + y + ' ' + (x - 36 * k) + ' ' + (y - 16 * k) + ' ' + (x - 23 * k) + ' ' + (y - 14 * k) + 'C' + (x - 20 * k) + ' ' + (y - 29 * k) + ' ' + (x + 1 * k) + ' ' + (y - 30 * k) + ' ' + (x + 6 * k) + ' ' + (y - 19 * k) + 'C' + (x + 20 * k) + ' ' + (y - 27 * k) + ' ' + (x + 30 * k) + ' ' + (y - 15 * k) + ' ' + (x + 25 * k) + ' ' + (y - 11 * k) + 'C' + (x + 37 * k) + ' ' + (y - 11 * k) + ' ' + (x + 36 * k) + ' ' + y + ' ' + (x + 26 * k) + ' ' + y + 'Z', S, 1.6, c || 'fill'); }

  F.starfates = function () {
    var s = bx(0, 0, 420, 174, NIGHT, null, 0, 6), w = '#e8eef4', t = function (x, y, a, b) { return tx(x, y, a, { a: 'm', c: w, z: 12, b: b }); };
    s += ci(40, 40, 8, '#f8e08a') + ar(60, 40, 90, 40, w, 1.8) + ci(130, 40, 24, '#ee8a4a') + ar(166, 40, 196, 40, w, 1.8) + ci(238, 40, 25, 'none', '#6fd0c0', 7) + ci(238, 40, 15, 'none', '#d98ad0', 3) + ci(238, 40, 2.4, w) + ar(280, 40, 312, 40, w, 1.8) + ci(336, 40, 3, w) + t(40, 78, 'Sun') + t(130, 78, 'red giant') + t(238, 78, 'planetary nebula') + t(346, 78, 'white dwarf');
    s += ci(40, 120, 13, '#8fb4ff') + ar(60, 120, 84, 120, w, 1.8) + ci(130, 120, 34, '#d9482b') + ar(172, 120, 200, 120, w, 1.8) + many(16, function (k) { var a = k * 22.5 * D, r = k % 2 ? 19 : 33; return ln(238 + 7 * Math.cos(a), 118 - 7 * Math.sin(a), 238 + r * Math.cos(a), 118 - r * Math.sin(a), k % 2 ? '#ffb347' : '#fff1b8', 2.6); }) + ci(238, 118, 9, '#ffffff') + ar(280, 120, 312, 120, w, 1.8) + ci(336, 120, 2.2, w);
    return [420, 174, s + t(130, 124, 'Betelgeuse', 1) + t(238, 166, 'type II supernova', 1) + t(356, 142, 'neutron star') + t(40, 152, 'heavy star')];
  };

  F.tailsout = function () {
    var X = 200, Y = 84, a = 170, b = 50, c = Math.sqrt(a * a - b * b), Fx = X - c, s = ov(X, Y, a, b, 'none', S, 1.6, '5 4') + ci(Fx, Y, 9, '#f8d568', '#a8741a', 1.6) + tx(Fx + 14, Y + 5, 'Sun', { z: 13 }), one = function (E) { var x = X + a * Math.cos(E * D), y = Y - b * Math.sin(E * D), d = Math.atan2(y - Y, x - Fx), L = 60, u = Math.cos(d), v = Math.sin(d), n = E > 0 ? 1 : -1; return pa('M' + K.r(x) + ' ' + K.r(y) + 'L' + K.r(x + u * L - n * v * -16) + ' ' + K.r(y + v * L + n * u * -16) + 'L' + K.r(x + u * L) + ' ' + K.r(y + v * L) + 'Z', 'c5', 1, 'l5') + ln(x, y, x + u * (L + 14), y + v * (L + 14), 'c1', 3) + ci(x, y, 5.4, 'ink'); };
    s += one(104) + one(-104);
    s += ar(268, 48, 226, 44, S, 2.4) + tx(318, 38, 'on the way in', { z: 13 }) + ar(226, 124, 268, 120, 'c2', 2.8) + tx(312, 146, 'on the way out', { b: 1, c: 'c2' });
    return [420, 172, s + tx(238, 14, 'gas tail', { c: 'c1', b: 1 }) + tx(292, 14, 'and') + tx(320, 14, 'dust tail', { c: 'c5', b: 1 }) + tx(150, 80, 'the tails always point') + tx(150, 96, 'away from the Sun', { b: 1 })];
  };

  F.absorblines = function () {
    var X = function (n) { return 24 + (n - 400) / 300 * 376; }, s = band(24, 40, 376, 56, 400, 700, 80); [[434, 'H'], [486, 'H'], [517, 'Mg'], [589, 'Na'], [656, 'H']].forEach(function (q) { s += ln(X(q[0]), 40, X(q[0]), 96, '#0c1218', 2.6) + mb(X(q[0]), 32, q[1], null, 14) + mt(X(q[0]), 112, q[0], null, 12); });
    return [424, 146, s + mt(212, 14, 'the light of a star, spread out', S) + mt(212, 136, 'hydrogen, magnesium and sodium took these wavelengths (nm)', null, 12.5)];
  };

  F.showers = function () {
    var g = plot({ at: [36, 24, 372, 100], x: [0, 12], y: [0, 160], xt: 'J F M A M J J A S O N D'.split(' ').map(function (m, i) { return [i + 0.5, m]; }), yt: [0, 50, 100, 150], grid: false }), s = g.s;
    [['Quadrantids', 0.1, 110, 's', 4], ['Lyrids', 3.72, 18, 'm'], ['Perseids', 7.38, 100, 'm'], ['Orionids', 9.68, 20, 'm'], ['Leonids', 10.56, 15, 'm'], ['Geminids', 11.45, 150, 'e', -9]].forEach(function (q) { var hot = q[0] === 'Perseids', x = g.X(q[1]); s += ln(x, g.Y(0), x, g.Y(q[2]), hot ? 'c2' : 'c1', hot ? 9 : 6) + tx(x + (q[4] || 0) + (q[0] === 'Orionids' ? -12 : q[0] === 'Leonids' ? -7 : 0), g.Y(q[2]) + (q[3] === 'e' ? 12 : q[0] === 'Leonids' ? -20 : -6), q[0], { a: q[3], b: hot, c: hot ? 'c2' : 'ink', z: hot ? 14 : 12 }); });
    return [420, 162, s + tx(36, 14, 'meteors an hour under a dark sky', { c: S, z: 12 }) + mt(222, 156, 'Perseids: 12 August, dust of Comet Swift-Tuttle', null, 12.5)];
  };

  F.galena = function () {
    var q = function (x, y, a, c) { var h = a * 0.42; return pa(poly([[x, y], [x + a, y], [x + a, y + a], [x, y + a]]) + 'Z', INK, 1.4, c[0]) + pa(poly([[x, y], [x + h, y - h], [x + a + h, y - h], [x + a, y]]) + 'Z', INK, 1.4, c[1]) + pa(poly([[x + a, y], [x + a + h, y - h], [x + a + h, y - h + a], [x + a, y + a]]) + 'Z', INK, 1.4, c[2]); }, C = ['#8e99a5', '#c3ccd5', '#6c7783'];
    var s = q(24, 52, 84, C) + many(3, function (k) { return ln(24, 73 + k * 21, 108, 73 + k * 21, INK, 0.8) + ln(45 + k * 21, 52, 45 + k * 21, 136, INK, 0.8) + ln(45 + k * 21, 52, 80 + k * 21, 17, INK, 0.8); }) + ar(174, 78, 206, 78, S, 2.4) + q(218, 34, 30, C) + q(270, 54, 24, C) + q(226, 96, 26, C) + q(276, 106, 20, C);
    return [424, 150, s + tx(318, 48, 'galena, PbS', { b: 1, z: 14 }) + tx(318, 72, 'three directions,') + tx(318, 88, 'at right angles') + tx(318, 114, 'density 7.6 g/cm^3', { z: 12 })];
  };

  F.wavecyc = function () {
    var s = '', T = function (x, y, a, c) { var u = Math.cos(a * D), v = -Math.sin(a * D); return pa(poly([[x - v * 5, y + u * 5], [x + v * 5, y - u * 5], [x + u * 9, y + v * 9]]) + 'Z', c, 1, c); }, H = function (x, y, a) { return pa(K.arcd(x, y, 5, a - 90, a + 90) + 'Z', 'c2', 1, 'c2'); };
    [6, 146, 286].forEach(function (x, k) { s += bx(x, 24, 128, 104, 'l1', S, 1.2, 4) + (k === 0 ? bx(x, 76, 128, 52, 'l2') : k === 1 ? pa(poly([[x, 100], [x + 34, 92], [x + 62, 56], [x + 96, 84], [x + 128, 86], [x + 128, 128], [x, 128]]) + 'Z', 'none', 0, 'l2') : pa(poly([[x + 28, 128], [x + 56, 92], [x + 66, 60], [x + 92, 84], [x + 128, 100], [x + 128, 128]]) + 'Z', 'none', 0, 'l2')) + bx(x, 24, 128, 104, 'none', S, 1.2, 4); });
    s += ln(6, 76, 134, 76, 'ink', 2.6) + pa(poly([[146, 100], [180, 92], [208, 56]]), 'c1', 3) + pa(poly([[208, 56], [242, 84], [274, 86]]), 'c2', 3) + pa(poly([[314, 128], [342, 92], [352, 60]]), 'c1', 3) + pa(poly([[352, 60], [378, 84], [414, 100]]), 'c2', 3) + T(190, 79, -38, 'c1') + T(165, 96, -80, 'c1') + H(224, 69, 50) + H(256, 85, 88) + T(330, 108, -38, 'c1') + T(347, 77, -14, 'c1') + H(366, 72, 44) + H(396, 92, 66);
    s += arc(352, 58, 25, 20, 285, 'ink', 2.2, { head: 1 }) + mb(352, 54, 'L', null, 17) + mt(70, 54, 'cold') + mt(70, 106, 'warm') + mt(172, 48, 'cold') + mt(212, 112, 'warm') + mt(70, 146, 'a straight front') + mt(210, 146, 'a wave grows') + mt(350, 146, 'a cyclone, low inside') + mt(70, 16, '1', S) + mt(210, 16, '2', S) + mt(350, 16, '3', S);
    return [420, 154, s];
  };

  F.sparkle = function () {
    var R = function (n) { return Math.pow((n - 1) / (n + 1), 2) * 100; }, s = '', one = function (x, n, t, c, f) { var w = R(n); return bx(x, 92, 150, 46, f, INK, 1.4, 3) + ar(x + 14, 28, x + 70, 90, 'c5', 9, { z: 17 }) + ar(x + 80, 90, x + 80 + 56, 28, c, Math.max(1.6, w / 2), { z: Math.max(9, w * 0.95) }) + tx(x + 75, 120, t + ', n = ' + n.toFixed(2), { a: 'm', b: 1, c: INK, z: 13.5 }) + tx(x + 140, 24, Math.round(w) + '%', { a: 'm', b: 1, c: c, z: 16 }) + tx(x + 4, 20, 'light', { c: 'c5' }); };
    return [420, 146, one(28, 2.42, 'diamond', 'c2', '#cfe6f2') + one(232, 1.5, 'glass', 'c1', '#dbe9df')];
  };

  F.oxytime = function () {
    var X = function (t) { return 404 - t * 84; }, s = ln(X(4.6), 88, X(0), 88, 'ink', 2.4); [4, 3, 2, 1, 0].forEach(function (t) { s += ln(X(t), 83, X(t), 93, 'ink', 1.8) + mt(X(t), 108, t === 0 ? 'now' : t, null, 12); });
    s += bx(X(3), 74, X(2.5) - X(3), 14, 'c3') + tx(X(2.5), 64, 'photosynthesis', { a: 'e', b: 1, c: 'c3' }) + tx(X(2.5), 48, 'water split, O_2 made', { a: 'e', c: 'c3' }) + ln(X(2.4), 88, X(2.4), 20, 'c1', 2) + tx(X(2.4) + 6, 28, 'oxygen stays in the air: 2.4', { c: 'c1' }) + ln(X(0.54), 88, X(0.54), 66, 'c2', 2.4) + tx(424, 60, 'Cambrian Explosion: 0.54', { a: 'e', b: 1, c: 'c2' });
    return [430, 160, s + ar(X(2.6), 126, X(0.54), 126, 'ink', 2.2, { both: 1 }) + mb((X(2.6) + X(0.54)) / 2, 146, 'about two billion years', null, 14) + tx(X(4.6), 146, 'billion years ago', { c: S, z: 12 })];
  };

  F.saturnrings = function () {
    var X = 210, Y = 78, k = 1.42, q = 0.34, el = function (r) { return 'M' + (X - r * k) + ' ' + Y + 'a' + r * k + ' ' + r * k * q + ' 0 1 0 ' + 2 * r * k + ' 0a' + r * k + ' ' + r * k * q + ' 0 1 0 ' + -2 * r * k + ' 0Z'; }, rg = function (a, b, c) { return '<path fill-rule="evenodd" fill="' + c + '" d="' + el(a) + el(b) + '"/>'; }, R = rg(74.5, 92, '#8d8371') + rg(92, 117.6, '#e2cfa3') + rg(122.2, 136.8, '#c2ae86');
    var s = bx(0, 0, 420, 170, NIGHT, null, 0, 6) + clip(0, 0, 420, Y, R) + ci(X, Y, 60.3 * k * 0.76, '#e8c98c') + clip(0, Y, 420, 80, R), w = '#e8eef4', x = function (r) { return X + r * k; };
    s += ln(x(119.9), Y, 380, 22, '#ffb090', 1.6) + tx(416, 16, 'Cassini Division', { a: 'e', b: 1, c: '#ffb090', z: 14 }) + ln(x(131), Y + 4, 392, 148, w, 1.2) + tx(388, 162, 'A ring', { a: 'm', c: w, b: 1 }) + ln(x(100), Y + 26, 318, 150, INK, 1.4) + tx(318, 163, 'B ring', { a: 'm', c: w, b: 1 });
    return [420, 170, s];
  };

  F.radequil = function () {
    var T = Math.pow(240 / 5.67e-8, 0.25), s = '', one = function (x, t, a, b, c, f) { return ci(x, 80, 42, f, '#33506a', 2) + mb(x, 78, Math.round(t) + ' K', INK, 17) + mt(x, 96, Math.round(t - 273.15) + ' °C'.replace('-', '−'), INK, 13) + mb(x, 146, a, c) + mt(x, 162, b, null); };
    s += one(100, T, 'balance only', '240 W/m^2 in, 240 out', 'c1', ICE).replace('-18 °C', '−18 °C') + ci(320, 80, 54, 'none', '#d98a3a', 6) + one(320, 288.2, 'with greenhouse gases', '33 degrees warmer', 'c2', '#bfe0b4') + ar(168, 80, 246, 80, S, 2.4) + ar(20, 36, 62, 58, 'c5', 2.6) + ar(138, 58, 172, 30, 'c2', 2.6) + tx(8, 26, 'sunlight', { c: 'c5' }) + tx(178, 28, 'heat out', { c: 'c2' });
    return [424, 170, s];
  };

  F.timeunits = function () {
    var L = [['eon', 'Phanerozoic', 0], ['era', 'Cenozoic', 0], ['period', 'Quaternary', 0], ['epoch', 'Holocene', 1], ['age', 'Meghalayan', 0]], s = '';
    L.forEach(function (q, k) { var w = 300 - k * 40, y = 6 + k * 31, hot = q[2]; s += tx(72, y + 18, q[0], { a: 'e', b: hot, c: hot ? 'c2' : null, z: 14 }) + bx(84 + k * 40, y, w, 26, hot ? 'l2' : 'fill', hot ? 'c2' : S, hot ? 2.6 : 1.5, 4) + tx(94 + k * 40, y + 18, q[1], { b: hot, c: hot ? 'c2' : null, z: 13.5 }); });
    return [420, 164, s];
  };

  F.porphyro = function () {
    var W = 270, s = '', k; for (k = 0; k < 15; k++) { var y0 = 10 + k * 10, d = y0 - 80, p = [], x; for (x = 8; x <= 8 + W; x += 9) { var u = (x - 143) / 52, b = Math.exp(-u * u * 1.6) * (d >= 0 ? 1 : -1) * Math.max(0, 46 - Math.abs(d) * 0.55); p.push([x, y0 + b * (Math.abs(d) < 60 ? 1 : 0.6) + 1.4 * Math.sin(x / 11 + k)]); } s += pa(smooth(p), k % 3 ? '#6f7f73' : '#4a564d', k % 3 ? 3 : 2); }
    var g = [0, 1, 2, 3, 4, 5].map(function (i) { return [143 + 37 * Math.cos((i * 60 + 12) * D), 80 - 36 * Math.sin((i * 60 + 12) * D)]; });
    s = clip(8, 6, W, 148, bx(8, 6, W, 148, '#c8d2c6') + s) + pa(poly(g) + 'Z', INK, 1.6, '#a3283a') + [0, 2, 4].map(function (i) { return ln(143, 80, g[i][0], g[i][1], INK, 1); }).join('') + bx(8, 6, W, 148, 'none', INK, 1.4);
    return [424, 160, s + ln(180, 70, 290, 46, 'c2', 1.6) + tx(294, 46, 'garnet:', { b: 1, c: 'c2' }) + tx(294, 62, 'a porphyroblast', { b: 1, c: 'c2' }) + tx(294, 104, 'fine mica layers', {}) + tx(294, 120, 'bend around it', {})];
  };

  F.obafgkm = function () {
    var s = bx(0, 0, 420, 138, NIGHT, null, 0, 6), w = '#e8eef4', L = [['O', '40,000', '#8fb0ff', 24], ['B', '20,000', '#a9c4ff', 22], ['A', '8,500', '#d5e2ff', 19], ['F', '6,500', '#f8f7ff', 17], ['G', '5,800', '#fff2c2', 16], ['K', '4,500', '#ffcf8a', 15], ['M', '3,000', '#ff9a63', 13]];
    L.forEach(function (q, k) { var x = 34 + k * 58.6, hot = k === 4; s += ci(x, 44, q[3], q[2]) + (hot ? ci(x, 44, 23, 'none', '#ffb090', 2.6) : '') + tx(x, 92, q[0], { a: 'm', b: 1, c: hot ? '#ffb090' : w, z: 18 }) + tx(x, 110, q[1], { a: 'm', c: w, z: 12 }); });
    return [420, 138, s + tx(268, 130, 'the Sun', { a: 'm', b: 1, c: '#ffb090' }) + tx(12, 130, 'kelvins at the surface', { c: w, z: 12 })];
  };

  F.bodysurf = function () {
    var X = 132, Y = 176, R = 158, P = function (a, r) { return [X + r * Math.cos(a * D), Y - r * Math.sin(a * D)]; }, s = clip(0, 0, 300, 172, ci(X, Y, R, ROCK2, INK, 1.6) + ci(X, Y, 84, '#e9ab5e', INK, 1.2)), q = P(90, R - 6);
    s += pa('M' + q.join(' ') + 'Q' + P(68, 86).join(' ') + ' ' + P(44, R - 1).join(' '), 'c1', 3) + pa('M' + q.join(' ') + 'Q' + P(52, 90).join(' ') + ' ' + P(18, R - 1).join(' '), 'c1', 3) + pa(smooth(many(27, function (k) { return (90 - k * 2.6) + ','; }).split(',').filter(Boolean).map(function (a, i) { return P(+a, R + 5 + 4 * Math.sin(i * 1.7)); })), 'c2', 3) + ci(q[0], q[1], 6, 'ink');
    return [424, 176, s + tx(250, 46, 'Rayleigh waves', { b: 1, c: 'c2', z: 14 }) + tx(250, 64, 'stay at the surface') + tx(300, 118, 'P and S waves', { b: 1, c: 'c1', z: 14 }) + tx(300, 136, 'go through Earth') + tx(X - 10, 14, 'earthquake', { a: 'e' })];
  };

  F.kepler3 = function () {
    var s = '', X = [70, 210, 350], a = 52, b = 38, c = Math.sqrt(a * a - b * b); X.forEach(function (x, k) { s += ov(x, 66, a, b, 'none', k ? S : 'c2', k ? 1.8 : 3.2) + ci(x - c, 66, 6, '#f1c36a', '#a8741a', 1.6); });
    var pt = function (x, E) { return [x + a * Math.cos(E), 66 - b * Math.sin(E)]; }, sec = function (x, m1, m2, col) { var e = c / a, p = [[x - c, 66]], k, m, E, j; for (k = 0; k <= 12; k++) { m = m1 + (m2 - m1) * k / 12; E = m; for (j = 0; j < 30; j++) E = m + e * Math.sin(E); p.push([x - a * Math.cos(E), 66 - b * Math.sin(E)]); } return pa(poly(p) + 'Z', col, 1.4, 'l' + col[1]); };
    s += ci(X[0] + c, 66, 3, 'none', S, 1.4) + sec(X[1], -0.42, 0.42, 'c1') + sec(X[1], Math.PI - 0.42, Math.PI + 0.42, 'c1') + ci(X[1] - c, 66, 6, '#f1c36a', '#a8741a', 1.6) + ov(X[2] - c + 9, 66, 21, 19, 'none', 'c1', 2) + ci(X[2] - c + 30, 66, 4, 'c1') + ci(X[2] + a, 66, 4, 'ink') + mt(X[2] + 14, 52, 'fast', 'c1', 12) + mt(X[2] + 30, 84, 'slow', null, 12);
    [['1  the shape', 'an ellipse', 'c2'], ['2  equal areas', 'in equal times'], ['3  the period', 'T^2 grows as a^3']].forEach(function (q, k) { s += mb(X[k], 130, q[0], q[2], 14) + mt(X[k], 148, q[1]); });
    return [420, 156, s];
  };

  F.newtontel = function () {
    var s = pa('M30 40H138M168 40H350M30 124H350', 'ink', 3) + pa('M352 40Q338 82 352 124L360 124V40Z', S, 1.5, '#b9cfe0') + ln(134, 102, 172, 64, 'c2', 5) + pa('M142 40V18M164 40V18', 'ink', 2.4) + ov(153, 16, 11, 4, 'l1', 'c1', 2);
    [54, 110].forEach(function (y, k) { var hx = k ? 160 : 146, hy = 0; s += ar(8, y, 344, y, 'c5', 2, { z: 8 }) + ln(343, y, k ? 146 : 162, k ? 92 : 76, 'c5', 2) + ar(k ? 146 : 162, k ? 92 : 76, 153, 24, 'c5', 2, { z: 8 }); });
    return [424, 152, s + tx(178, 24, 'eyepiece', { b: 1 }) + tx(184, 90, 'flat mirror, 45°', { b: 1, c: 'c2' }) + tx(366, 78, 'curved', {}) + tx(366, 94, 'mirror', {}) + tx(6, 144, 'light from the star', { c: 'c5' })];
  };

  F.lateral = function () {
    var L = [['#dfc7a3', 0], ['#b98d63', 26], ['#e8d9b8', 52], ['#a9825c', 78]], s = '', l = function (y) { return 118 + (y - 30) * 0.5; }, r = function (y) { return 292 - (y - 30) * 0.5; };
    L.forEach(function (q) { var y = 30 + q[1]; s += pa(poly([[6, y], [l(y), y], [l(y + 26), y + 26], [6, y + 26]]) + 'Z', INK, 1.2, q[0]) + pa(poly([[414, y], [r(y), y], [r(y + 26), y + 26], [414, y + 26]]) + 'Z', INK, 1.2, q[0]) + pa('M' + (l(y + 13) + 6) + ' ' + (y + 13) + 'H' + (r(y + 13) - 6), q[0], 3, 'none', '9 7'); });
    s += pa(poly([[6, 134], [414, 134], [414, 156], [6, 156]]) + 'Z', INK, 1.2, '#8f7a62') + pa('M' + l(134) + ' 134H' + r(134) + 'L' + (r(134) - 8) + ' 146H' + (l(134) + 8) + 'Z', '#1c63a5', 1.2, SEA);
    return [420, 162, s + mt(205, 20, 'once one layer from side to side') + tx(14, 48, 'the same', { b: 1, c: INK }) + tx(406, 48, 'the same', { a: 'e', b: 1, c: INK }) + mb(205, 61, 'cut away by the river', 'c1', 12.5)];
  };

  F.namesmap = function () {
    var s = ''; [['hurricane', 'Atlantic and', 'eastern Pacific', 'c1'], ['typhoon', 'western Pacific:', 'Japan, Philippines', 'c2'], ['cyclone', 'Indian Ocean and', 'south Pacific', 'c1']].forEach(function (q, k) { var x = 72 + k * 138, y = 56, d = k === 2 ? 1 : 1; s += bx(x - 62, 6, 124, 100, SEA, S, 1.2, 8) + [0, 1, 2, 3, 4].map(function (a) { return pa(smooth([0, 1, 2, 3, 4].map(function (t) { var r = 9 + t * 8, g = a * 72 * D - t * 0.42; return [x + r * Math.cos(g), y - r * Math.sin(g)]; })), '#ffffff', 6); }).join('') + ci(x, y, 7, '#1c63a5') + mb(x, 126, q[0], q[3], 15) + mt(x, 143, q[1], null, 12.5) + mt(x, 158, q[2], null, 12.5); });
    return [420, 164, s];
  };

  F.tektite = function () {
    var s = pa('M0 122H78Q96 122 102 134Q130 160 170 134Q176 122 194 122H290V160H0Z', INK, 1.4, ROCK) + pa('M102 134Q130 160 170 134Q160 142 136 142T102 134Z', 'none', 0, '#e8743c') + ln(60, 6, 118, 104, '#d9793a', 5) + ci(122, 110, 10, '#5b5149', INK, 1.4), d = [[176, 104, 246, 16, 262, 60], [168, 100, 214, 26, 232, 44], [96, 108, 40, 40, 26, 74]];
    d.forEach(function (q) { s += pa('M' + q[0] + ' ' + q[1] + 'Q' + q[2] + ' ' + q[3] + ' ' + q[4] + ' ' + q[5], S, 1.6, 'none', '4 4'); }); s += ov(262, 62, 5, 7, '#26322a') + ov(233, 46, 7, 4, '#26322a', null, 0, 30) + ov(25, 76, 4, 6, '#26322a') + ov(208, 58, 4, 3.4, '#e8743c') + ov(186, 82, 4, 3.4, '#e8743c') + ov(66, 78, 4, 3.4, '#e8743c');
    s += ci(326, 44, 11, '#26322a', S, 1) + pa('M352 32C366 32 372 46 392 56C370 58 352 58 350 46C349 40 349 34 352 32Z', S, 1, '#26322a') + pa('M318 88C330 78 336 90 344 90S360 78 370 88S360 106 344 98S328 106 318 88Z', S, 1, '#26322a');
    return [420, 166, s + mt(350, 130, 'glass drops,', null) + mb(350, 146, 'shaped in flight', null) + tx(74, 24, 'shock: under a second', { c: 'c2', b: 1 })];
  };

  F.deadrocks = function () {
    var s = '', Rw = [['shells of calcite', 'limestone', '#e8dfca'], ['shells of silica', 'chert', '#a8644c'], ['bones, organic matter', 'phosphorite', '#7a6a55']]; Rw.forEach(function (q, k) { var y = 28 + k * 50; s += tx(76, y + 5, q[0], { z: 13.5 }) + ar(222, y, 262, y, S, 2.4) + bx(274, y - 17, 48, 34, q[2], INK, 1.4, 7) + tx(334, y + 5, q[1], { b: 1, z: 14 }); });
    s += pa('M18 34C14 14 40 8 52 22C58 30 52 42 40 42C30 42 28 30 38 30', 'c1', 2.6, 'l1') + ln(26, 18, 32, 28, 'c1', 1.6) + ln(38, 14, 39, 26, 'c1', 1.6) + ln(50, 20, 44, 30, 'c1', 1.6);
    s += ci(36, 78, 17, 'l3', 'c3', 2.4) + many(8, function (a) { return ln(36 + 5 * Math.cos(a * 45 * D), 78 - 5 * Math.sin(a * 45 * D), 36 + 23 * Math.cos(a * 45 * D), 78 - 23 * Math.sin(a * 45 * D), 'c3', 1.6); }) + ci(36, 78, 5, 'c3');
    s += ln(22, 134, 52, 122, S, 8) + [[19, 130], [22, 138], [51, 117], [55, 125]].map(function (p) { return ci(p[0], p[1], 5.6, S); }).join('');
    return [424, 154, s];
  };

  F.europa = function () {
    var x = 86, y = 82, R = 70, s = ci(x, y, R, '#e9e0cf', '#8a7b62', 1.6), C = '#96583c', c = [[-66, -8, -10, -30, 58, -34], [-52, 40, 0, 6, 64, 18], [-20, -64, 10, 0, -8, 66], [-60, -30, 0, 30, 46, 50], [20, -64, 34, -10, 60, 30]];
    s += clip(x - R, y - R, 2 * R, 2 * R, c.map(function (q, i) { return [-3, 0, 3].slice(i % 2 ? 1 : 0).map(function (d) { return pa('M' + (x + q[0]) + ' ' + (y + q[1] + d) + 'Q' + (x + q[2] + d) + ' ' + (y + q[3] + d) + ' ' + (x + q[4]) + ' ' + (y + q[5] + d), C, 1.5); }).join(''); }).join('')) + ci(x, y, R, 'none', '#8a7b62', 2);
    s += bx(196, 14, 130, 26, ICE, INK, 1.2) + bx(196, 40, 130, 72, '#3f86c4', INK, 1.2) + bx(196, 112, 130, 36, ROCK3, INK, 1.2) + pa('M254 14L258 24L255 40M262 14L266 26L262 40', C, 2) + ar(259, 74, 259, 44, C, 2.4) + tx(334, 32, 'ice shell', { b: 1 }) + tx(334, 80, 'salty ocean', { b: 1, c: 'c1' }) + tx(334, 134, 'rock', {});
    return [424, 160, s + ln(126, 40, 196, 14, S, 1.3, '4 3') + ln(152, 92, 196, 148, S, 1.3, '4 3')];
  };

  F.hubbleunit = function () {
    var H = 70e3 / 3.0857e22, s = mt(94, 44, '70 km/s', 'c1', 20) + ln(40, 54, 148, 54, 'ink', 2) + mt(94, 80, '1 Mpc', 'c1', 20) + mb(170, 60, '=', null, 20) + mt(268, 44, '70,000 m/s', 'c1', 18) + ln(190, 54, 346, 54, 'ink', 2) + mt(268, 80, '3.09 × 10^{22} m', 'c1', 18) + ln(279, 47, 299, 30, 'c2', 2.6) + ln(309, 85, 330, 67, 'c2', 2.6);
    return [420, 144, s + mt(210, 112, 'the meters cancel: ' + (H * 1e18).toFixed(1) + ' × 10^{−18} 1/s', null, 15) + mt(210, 136, 'turned over: ' + (1 / H / 3.156e7 / 1e9).toFixed(0) + ' billion years', S, 13.5)];
  };

  F.vvalley = function () {
    var s = pa('M0 20H50L196 136H224L370 20H420V164H0Z', INK, 1.6, ROCK2) + pa('M196 136H224L220 146H200Z', '#1c63a5', 1.4, '#5aa6dd') + ar(210, 92, 210, 130, 'c1', 4, { z: 12 }) + tx(196, 36, 'the river', { a: 'e', b: 1, c: 'c1' }) + tx(196, 52, 'cuts down', { a: 'e', b: 1, c: 'c1' });
    [[84, 34, 122, 64], [130, 70, 168, 100]].forEach(function (q) { s += ar(q[0], q[1], q[2], q[3], 'c2', 3) + ar(420 - q[0], q[1], 420 - q[2], q[3], 'c2', 3); }); s += [[128, 74], [100, 50], [160, 100], [300, 66], [262, 100], [326, 46]].map(function (q, i) { return ci(q[0] + (i < 3 ? -2 : 2), q[1] - 1, 4.4 - (i % 3), '#6d5a45'); }).join('');
    return [420, 168, s + pa('M203 20V136M217 20V136', S, 1.4, 'none', '4 4') + tx(12, 118, 'rock and soil', { c: INK }) + tx(12, 134, 'fall and creep', { b: 1, c: INK }) + tx(408, 118, 'small streams', { a: 'e', c: INK }) + tx(408, 134, 'wash the sides', { a: 'e', b: 1, c: INK })];
  };

  F.freshlog = function () {
    var X = function (p) { return 116 + 62 * (Math.log(p / 0.01) / Math.LN10); }, s = ''; [[0.01, '0.01%'], [0.1, '0.1%'], [1, '1%'], [10, '10%'], [100, '100%']].forEach(function (q) { s += ln(X(q[0]), 8, X(q[0]), 124, 'grid', 1.4) + mt(X(q[0]), 140, q[1], null, 12); });
    [['water vapor', 0.04, 'c2'], ['lakes', 0.26, 'c5'], ['groundwater', 30.1, 'c1']].forEach(function (q, k) { var y = 14 + k * 38; s += tx(108, y + 20, q[0], { a: 'e', b: 1, z: 13 }) + bx(X(0.01), y, X(q[1]) - X(0.01), 28, q[2], null, 0, 2) + tx(X(q[1]) + 7, y + 20, q[1] < 1 ? q[1] + '%' : '30%', { b: 1, c: q[2], z: 14 }); });
    return [420, 164, s + mt(240, 160, 'share of all fresh water', S, 12)];
  };

  F.indexmin = function () {
    var L = [['chlorite', '#8fae7c'], ['biotite', '#7b5a45'], ['garnet', '#a3283a'], ['kyanite', '#5b86c4'], ['sillimanite', '#d8d2c4']], s = '', C = ['#d7dfcf', '#d9cfb4', '#e3bf92', '#e8a06a', '#e2744a']; L.forEach(function (q, k) { var x = 10 + k * 80, d = k === 1 ? '#ffffff' : INK; s += bx(x, 40, 80, 66, C[k], INK, 1) + many(9, function (i) { var a = x + 12 + (i % 3) * 26 + rnd(i, k) * 8, b = 52 + Math.floor(i / 3) * 20 + rnd(i, k + 3) * 6; return k === 2 ? ci(a, b, 6, q[1], INK, 0.8) : k > 2 ? pa('M' + a + ' ' + b + 'l9 -5l3 4l-9 5z', INK, 0.8, q[1]) : pa('M' + (a - 6) + ' ' + b + 'h13l-3 4h-12z', INK, 0.8, q[1]); }) + mb(x + 40, 30, q[0], null, 13); });
    return [420, 146, s + ar(12, 122, 408, 122, 'c2', 4, { z: 12 }) + tx(12, 142, 'about 300 °C, shallow', {}) + tx(408, 142, 'about 700 °C, deep', { a: 'e' })];
  };

  F.coolfast = function () {
    var s = '', b = function (x, t, u, c) { return bx(x, 26, 120, 88, 'none', INK, 1.6, 3) + mb(x + 60, 132, t, c, 14) + mt(x + 60, 149, u); };
    s += cells(10, 26, 120, 88, 5, 4, ['#ecd3c8', '#d9d9d6', '#c9a08c', '#5b5f66'], 4) + b(10, 'granite', 'slow: crystals') + bx(150, 26, 120, 88, '#1d2329', null, 0, 3) + pa('M158 96Q196 62 262 58M160 74Q190 48 240 34M186 110Q220 86 266 82', '#7f8d9a', 1.8) + b(150, 'obsidian', 'fast: glass', 'c2') + bx(290, 26, 120, 88, '#d8d3c8', null, 0, 3) + clip(290, 26, 120, 88, many(34, function (k) { return ov(296 + (k % 7) * 18 + rnd(k, 1) * 8, 34 + Math.floor(k / 7) * 18 + rnd(k, 2) * 6, 4 + rnd(k, 3) * 5, 3 + rnd(k, 4) * 3, '#8d8677', INK, 0.6); })) + b(290, 'pumice', 'fast: glass, with gas', 'c2');
    return [420, 156, s];
  };

  F.mesoeras = function () {
    var s = '', row = function (y, t, a, L) { s += tx(12, y - 7, t, { b: 1 }) + tx(408, y - 7, 'million years ago', { a: 'e', c: S, z: 11.5 }); var X = function (v) { return 12 + (a[0] - v) / (a[0] - a[1]) * 396; }; L.forEach(function (q, k) { var hot = k === 1; s += bx(X(q[1]), y, X(q[2]) - X(q[1]), 32, hot ? 'l2' : 'fill', hot ? 'c2' : S, hot ? 2.6 : 1.5, 3) + mt((X(q[1]) + X(q[2])) / 2, y + 21, q[0], hot ? 'c2' : null, k === 2 ? a[0] < 600 ? 10.5 : 11.5 : 13); }); L.concat([['', a[1]]]).forEach(function (q, k) { s += tx(X(q[1]), y + 46, q[1] || 'now', { a: k === 0 ? 's' : k === 3 ? 'e' : 'm', z: 11.5 }); }); };
    row(24, 'Proterozoic eon', [2500, 539], [['Paleoproterozoic', 2500, 1600], ['Mesoproterozoic', 1600, 1000], ['Neoproterozoic', 1000, 539]]); row(108, 'Phanerozoic eon', [539, 0], [['Paleozoic', 539, 252], ['Mesozoic', 252, 66], ['Cenozoic', 66, 0]]);
    return [420, 160, s];
  };

  F.plutonpairs = function () {
    var s = '', C = [['granite', 'rhyolite', ['#ecd3c8', '#d9d9d6', '#c9a08c'], '#e4c8ba'], ['diorite', 'andesite', ['#d9d9d6', '#8d8f8c', '#b9b9b4'], '#b1b1ac'], ['gabbro', 'basalt', ['#5b5f66', '#74787e', '#454950'], '#5f636a']];
    C.forEach(function (q, k) { var x = 118 + k * 104; s += bx(x, 12, 92, 42, q[3], INK, 1.4) + many(20, function (i) { return ci(x + 6 + rnd(i, k) * 80, 17 + rnd(i, k + 5) * 32, 1, INK); }) + cells(x, 92, 92, 42, 4, 2, q[2], k + 2) + bx(x, 92, 92, 42, 'none', INK, 1.4) + mt(x + 46, 70, q[1], null, 14) + mb(x + 46, 151, q[0], 'c2', 14); });
    return [430, 158, s + tx(8, 30, 'at the surface:', {}) + tx(8, 46, 'fast, fine', { b: 1 }) + tx(8, 110, 'deep, a pluton:', {}) + tx(8, 126, 'slow, coarse', { b: 1, c: 'c2' }) + ln(8, 80, 422, 80, S, 1.4, '5 4')];
  };

  F.airthrough = function () {
    var g = plot({ at: [44, 12, 250, 118], x: [4, 0], y: [0, 100], xt: [4, 3, 2, 1, [0, 'now']], yt: [[0, '0%'], [50, '50%'], [100, '100%']], xl: 'billion years ago', grid: false }), O = [[4, 0], [2.45, 0], [2.35, 1.5], [2, 2], [1, 1.6], [0.8, 3], [0.55, 9], [0.4, 18], [0.3, 28], [0.2, 20], [0, 21]];
    var s = bx(g.X(4), g.Y(100), g.X(0) - g.X(4), 118, 'l1') + bx(g.X(2.5), g.Y(100), g.X(0.54) - g.X(2.5), 118, 'none', 'c1', 2, 0, '5 4') + pa(poly(O.map(function (p) { return [g.X(p[0]), g.Y(p[1])]; }).concat([[g.X(0), g.Y(0)], [g.X(4), g.Y(0)]])) + 'Z', 'c2', 1.4, 'c2') + g.s;
    return [424, 168, s + mb(g.X(1.52), g.Y(56), 'mostly', 'c1', 16) + mb(g.X(1.52), g.Y(41), 'nitrogen', 'c1', 16) + mt(g.X(1.5), g.Y(86), 'Proterozoic', 'c1') + tx(302, 98, 'oxygen: 21%', { b: 1, c: 'c2' }) + tx(302, 114, 'today', { c: 'c2' }) + tx(302, 50, 'nitrogen: 78%', { b: 1, c: 'c1' }) + tx(302, 66, 'today', { c: 'c1' })];
  };

  F.transgress = function () {
    var s = pa('M0 150L0 128L262 34V150Z', INK, 1.4, ROCK) + pa('M0 58H196L0 128Z', 'none', 0, SEA) + ln(0, 58, 196, 58, '#1c63a5', 2.4) + ln(0, 92, 100, 92, '#1c63a5', 2, '5 4') + ar(70, 88, 70, 62, 'c2', 3.4) + tx(80, 80, 'the sea rises', { b: 1, c: INK }) + tx(222, 76, 'land', { b: 1, c: INK }) + tx(10, 144, 'old shore', { c: INK }).replace(/x="[-\d.]+"/, 'x="92"').replace(/y="[-\d.]+"/, 'y="118"') + ci(100, 92, 4, INK) + ci(196, 58, 4, INK);
    [['limestone', 'deep, clear water', '#d7dde2'], ['mud, shale', 'deeper water', '#8f9693'], ['sandstone', 'the beach', '#e8cf95']].forEach(function (q, k) { var y = 24 + k * 38; s += bx(280, y, 44, 38, q[2], INK, 1.3) + tx(332, y + 17, q[0], { b: 1 }) + tx(332, y + 32, q[1], { z: 11.5 }); });
    return [430, 154, s + tx(280, 16, 'later', { c: S }) + tx(280, 152, 'earlier', { c: S })];
  };

  F.lifemass = function () {
    var X = function (y) { return 120 + 42 * (Math.log(y / 1e7) / Math.LN10); }, s = ''; [[1e7, '10 million'], [1e9, 'billion'], [1e11, '100 billion'], [1e13, '10 trillion']].forEach(function (q) { s += ln(X(q[0]), 6, X(q[0]), 128, 'grid', 1.4) + mt(X(q[0]), 144, q[1], null, 11.5); });
    [['10 Suns', 3.2e7, '#8fb0ff', 15, '30 million years', 'c1'], ['the Sun', 1e10, '#f8e08a', 9, '10 billion', 'c5'], ['0.1 Sun', 1e13, '#ff9a63', 5, '', 'c2']].forEach(function (q, k) { var y = 12 + k * 40; s += ci(18, y + 14, q[3], q[2], INK, 1) + tx(110, y + 19, q[0], { a: 'e', b: 1 }) + bx(X(1e7), y, X(q[1]) - X(1e7), 28, q[5], null, 0, 2) + tx(X(q[1]) + 7, y + 19, q[4], { b: 1, c: q[5] }); });
    return [430, 166, s + mb(X(3e10), 111, 'trillions of years', 'paper', 14) + mt(246, 162, 'life on the main sequence, years', S, 12)];
  };

  F.dlines = function () {
    var X = function (n) { return 30 + (n - 586) / 7 * 360; }, s = band(30, 44, 360, 60, 583, 597, 40) + ln(X(588.995), 44, X(588.995), 104, '#0c1218', 4.6) + ln(X(589.592), 44, X(589.592), 104, '#0c1218', 3.6) + tx(X(588.995) - 4, 36, '589.0', { a: 'e', b: 1, z: 15 }) + tx(X(589.592) + 4, 36, '589.6 nm', { b: 1, z: 15 });
    return [420, 146, s + mt(210, 16, 'the yellow of sunlight, spread wide', S) + mt(210, 126, 'sodium atoms above the Sun’s surface took this light', null, 13)];
  };

  F.orographic = function () {
    var s = pa('M0 146H60L206 40L340 146H420V166H0Z', INK, 1.6, '#a7a08f') + pa('M60 146L150 80L166 104L128 146Z', 'none', 0, '#7fa870') + pa('M206 40L184 56L200 60L212 52L226 58Z', INK, 0.8, '#ffffff') + cloud(136, 48, 1.1, 'grid') + [100, 116, 132, 148].map(function (x, i) { return ln(x, 54, x - 5, 70 + (i < 2 ? 20 : 6), 'c1', 2.2); }).join('') + ar(6, 128, 52, 124, 'c1', 4) + ar(62, 112, 96, 84, 'c1', 4) + pa('M176 30Q206 14 236 38', 'c1', 3) + ar(236, 44, 296, 92, 'c2', 4) + ar(318, 112, 378, 128, 'c2', 4);
    return [420, 170, s + tx(6, 92, 'moist wind', { b: 1, c: 'c1' }) + tx(60, 16, 'rises, cools, rains', { b: 1, c: 'c1' }) + tx(282, 74, 'sinks and warms', { b: 1, c: 'c2' }) + tx(414, 108, 'rain shadow', { a: 'e', b: 1, c: 'c2' }).replace(/y="[-\d.]+"/, 'y="100"')];
  };

  F.hotspot = function () {
    var s = pa('M182 176C196 130 196 106 150 84H286C240 106 236 130 250 176Z', '#b04a1c', 1.4, '#e8743c') + pa('M0 62H140C170 62 190 50 218 50S262 62 296 62H420V84H0Z', INK, 1.4, ROCK3), v = function (x, y, k, c) { return pa('M' + (x - 24 * k) + ' ' + y + 'L' + (x - 5 * k) + ' ' + (y - 24 * k) + 'H' + (x + 5 * k) + 'L' + (x + 24 * k) + ' ' + y + 'Z', INK, 1.3, c); };
    s += v(218, 51, 1, '#7a4a32') + v(140, 63, 0.8, '#9a8a78') + v(74, 63, 0.6, '#9a8a78') + v(24, 63, 0.42, '#9a8a78') + pa('M214 27q-6 -10 2 -16t2 -10', '#e8743c', 3) + ar(116, 100, 40, 100, 'ink', 3) + mt(78, 120, 'the plate moves');
    s += ar(154, 94, 282, 94, INK, 1.8, { both: 1, z: 7 }) + tx(296, 104, 'over 100 km across', { b: 1 }) + tx(262, 150, 'hot rock from', { b: 1, c: 'c2' }) + tx(262, 166, 'the mantle', { b: 1, c: 'c2' }) + tx(262, 38, 'the crust is lifted', { b: 1 }) + tx(24, 34, 'older', { a: 'm', c: S });
    return [424, 178, s];
  };

  F.ptcontact = function () {
    var g = plot({ at: [48, 28, 230, 124], x: [0, 1000], y: [14, 0], xt: [], yt: [0, 4, 8, 12], grid: false, yl: 'pressure, kilobars', yw: 32 }), s = bx(g.X(400), g.Y(0), g.X(1000) - g.X(400), g.Y(2) - g.Y(0), 'l2') + g.s; [0, 200, 400, 600, 800, 1000].forEach(function (t) { s += mt(g.X(t), 22, t, null, 11.5); });
    s += tx(296, 22, '°C', { z: 12 }) + ln(g.X(0), 28, g.X(1000), 28, S, 1.4) + g.f(function (t) { return t / 25 / 3.5; }, 0, 1000, S, 1.6, '5 4') + g.dot(800, 0.5, 'c2', 7) + g.dot(500, 6, 'c1', 5.4) + g.dot(400, 10, 'c1', 5.4) + g.dot(100, 12, 'c1', 5.4);
    return [424, 164, s + tx(292, 40, '800 °C, 0.5 kilobars:', { b: 1, c: 'c2' }) + tx(292, 56, 'baked beside magma', { c: 'c2' }) + tx(g.X(500) + 9, g.Y(6) - 4, 'regional') + tx(g.X(400) + 9, g.Y(10) + 5, 'deeper still') + tx(g.X(100) + 9, g.Y(12) + 5, 'no such place on Earth') + tx(292, 112, 'dashes: the usual', { c: S }) + tx(292, 128, 'rise with depth', { c: S })];
  };

  F.lava3 = function () {
    var s = ''; [['basalt', '50% silica', 'about 1,150 °C', 'runny: flows', '#5b5f66'], ['andesite', '60% silica', 'about 1,000 °C', 'stickier: bursts', '#a7a7a2'], ['rhyolite', '72% silica', 'about 800 °C', 'stickiest: bursts', '#e4c8ba']].forEach(function (q, k) { var x = 72 + k * 138, c = k ? 'c2' : 'c1'; s += (k ? pa('M' + (x - 50) + ' 86L' + (x - 9) + ' 46H' + (x + 9) + 'L' + (x + 50) + ' 86Z', INK, 1.4, q[4]) + cloud(x, 30, 0.72 + k * 0.1, 'grid') + ln(x, 46, x, 32, '#e8743c', 5) : pa('M' + (x - 62) + ' 86Q' + x + ' 46 ' + (x + 62) + ' 86Z', INK, 1.4, q[4]) + pa('M' + x + ' 66Q' + (x + 26) + ' 66 ' + (x + 50) + ' 82', '#e8743c', 5) + pa('M' + x + ' 66Q' + (x - 24) + ' 66 ' + (x - 48) + ' 81', '#e8743c', 4)) + mb(x, 106, q[0], null, 15) + mt(x, 124, q[1]) + mt(x, 140, q[2]) + mb(x, 158, q[3], c); });
    return [420, 164, s];
  };

  F.marblegrow = function () {
    var A = ['#e8dfca', '#dcd2ba', '#efe8d8', '#d2c7ac'], B = ['#f4f1ea', '#e6e6e6', '#fbf9f4', '#dcdcdc'], s = cells(14, 22, 136, 92, 13, 9, A, 2, '#8d8268') + bx(14, 22, 136, 92, 'none', INK, 1.6) + ar(166, 68, 250, 68, 'c2', 4, { z: 12 }) + mb(208, 52, 'heat and', 'c2') + mb(208, 92, 'pressure', 'c2') + cells(268, 22, 136, 92, 4, 3, B, 6) + bx(268, 22, 136, 92, 'none', INK, 1.6);
    return [420, 156, s + mb(82, 134, 'limestone', null, 14) + mt(82, 151, 'small grains of calcite') + mb(336, 134, 'marble', 'c2', 14) + mt(336, 151, 'large, locked grains')];
  };

  F.deepwater = function () {
    var s = bx(0, 40, 420, 112, SEA) + bx(0, 96, 420, 56, '#4f8fc4') + pa('M0 152V140C60 132 120 150 190 142S320 150 352 128L376 70L388 40H420V152Z', INK, 1.4, ROCK3) + ln(0, 40, 388, 40, '#1c63a5', 2.4) + pa('M392 40Q400 22 420 20V40Z', INK, 1, '#ffffff') + ar(20, 58, 250, 58, 'c2', 5, { z: 14 }) + qa(272, 60, 330, 60, 332, 112, '#ffffff', 5, { z: 14 }) + ar(316, 124, 40, 122, '#ffffff', 5, { z: 14 });
    s += tx(30, 80, 'salty water from the south', { b: 1, c: INK }) + tx(60, 110, 'cold, dense water flows south', { b: 1, c: '#ffffff' }) + [282, 304, 326].map(function (x) { return ar(x + 10, 14, x, 34, 'c1', 2.6); }).join('') + tx(270, 16, 'cold wind', { a: 'e', b: 1, c: 'c1' }) + tx(398, 15, 'Greenland', { a: 'e', b: 1 }).replace(/x="[-\d.]+"/, 'x="418"') + tx(8, 30, 'south', { c: S });
    return [420, 156, s];
  };

  F.canary = function () {
    var land = F.gyre()[2].match(/<path[^>]*>/g).slice(0, 2).join(''), s = bx(2, 2, 416, 182, 'l1', null, 0, 8) + land;
    s += tx(16, 34, 'North America', { c: S, z: 12 }) + tx(410, 40, 'Europe', { a: 'e', c: S, z: 12 }) + tx(396, 134, 'Africa', { a: 'e', c: S, z: 12 }) + qa(108, 108, 122, 62, 178, 50, 'c1', 4) + qa(186, 48, 240, 30, 284, 52, 'c1', 4) + qa(294, 60, 274, 98, 286, 138, 'c2', 7, { z: 17 }) + qa(276, 150, 200, 170, 116, 138, 'c1', 4) + tx(268, 92, 'Canary Current', { a: 'e', b: 1, c: 'c2', z: 14 }) + tx(268, 109, 'cool, to the south', { a: 'e', c: 'c2' }) + tx(150, 68, 'Gulf Stream', { c: 'c1' }) + arc(196, 132, 14, 130, -130, S, 2, { head: 1 });
    return [420, 186, s];
  };

  F.acidrain = function () {
    var s = pa('M0 150H420V164H0Z', INK, 1, '#a7b88f') + bx(24, 112, 58, 38, '#9aa3ab', INK, 1.4) + bx(34, 78, 11, 34, '#9aa3ab', INK, 1.4) + bx(56, 84, 11, 28, '#9aa3ab', INK, 1.4) + pa('M106 138h10l7 -12h22l8 12h9v10h-56z', INK, 1.4, '#c3ccd5') + ci(118, 149, 5, INK) + ci(150, 149, 5, INK), k;
    s += ar(48, 74, 104, 44, 'c5', 3) + ar(136, 120, 146, 58, 'c2', 3) + tx(8, 54, 'SO_2', { b: 1, c: 'c5', z: 15 }) + tx(152, 96, 'NO_x', { b: 1, c: 'c2', z: 15 }) + cloud(232, 52, 1.7, 'grid') + mt(230, 40, '+ O_2, H_2O', null, 13) + many(12, function (i) { return ln(196 + (i % 6) * 15, 62 + (i > 5 ? 36 : 0) + (i % 2) * 8, 191 + (i % 6) * 15, 82 + (i > 5 ? 36 : 0) + (i % 2) * 8, 'c1', 2.2); });
    return [420, 168, s + tx(302, 74, 'sulfuric acid', { b: 1, c: 'c5', z: 14 }) + tx(302, 91, 'H_2SO_4', { c: 'c5' }) + tx(302, 116, 'nitric acid', { b: 1, c: 'c2', z: 14 }) + tx(302, 133, 'HNO_3', { c: 'c2' })];
  };

  F.distladder = function () {
    var X = function (l) { return 24 + (l + 4) * 26.6; }, s = ''; [[-4, ''], [0, '1'], [3, 'thousand'], [6, 'million'], [9, 'billion']].forEach(function (q) { s += ln(X(q[0]), 10, X(q[0]), 134, 'grid', 1.4) + mt(X(q[0]), 150, q[1], null, 12); });
    [['radar ranging', -4, -3, S], ['stellar parallax', 0.6, 4.3, 'c1'], ['variable stars', 2.5, 8, 'c5'], ['Hubble’s law', 7.8, 10.1, 'c2']].forEach(function (q, k) { var y = 108 - k * 30, right = k < 2; s += bx(X(q[1]), y, X(q[2]) - X(q[1]), 20, q[3], null, 0, 4) + (right ? tx(X(q[2]) + 8, y + 15, q[0], { b: 1, c: k ? q[3] : null }) : tx(X(q[1]) - 8, y + 15, q[0], { a: 'e', b: 1, c: q[3], z: k === 3 ? 15 : 13 })); });
    return [424, 172, s + mt(212, 168, 'distance, light-years', S, 12)];
  };

  F.lagrange5 = function () {
    var s = '', one = function (X, Y, t) { var R = 52, P = function (r, a) { return [X + r * Math.cos((a + t) * D), Y - r * Math.sin((a + t) * D)]; }, q = ci(X, Y, R, 'none', S, 1.5, '4 4') + ci(X, Y, 11, '#f8d568', '#a8741a', 1.6), e = P(R, 0); q += ln(P(-R, 0)[0], P(-R, 0)[1], P(R + 20, 0)[0], P(R + 20, 0)[1], 'grid', 1.6) + ci(X, Y, 11, '#f8d568', '#a8741a', 1.6) + ci(e[0], e[1], 7, 'c1'); [[R - 15, 0, 'L1'], [R + 16, 0, 'L2'], [R, 180, 'L3'], [R, 60, 'L4'], [R, -60, 'L5']].forEach(function (p, i) { var a = P(p[0], p[1]), b = P(p[0] + (i > 1 ? 15 : 0), p[1]); q += ci(a[0], a[1], 4.4, 'c2') + (i > 1 ? mt(b[0], b[1] + 4, p[2], 'c2', 12) : mt(a[0] + (t ? 13 : 0), a[1] + (t ? 11 : 17), p[2], 'c2', 12)); }); return q; };
    s += one(86, 84, 0) + one(326, 90, 62) + ar(180, 84, 236, 84, S, 2.6) + mt(208, 74, 'two months') + mt(208, 104, 'later');
    return [424, 172, s];
  };

  F.turbidity = function () {
    var s = pa('M0 26H420V166H0Z', 'none', 0, SEA) + pa('M0 60H110L150 78L262 134L420 146V170H0Z', INK, 1.6, ROCK) + pa('M118 64L152 82L262 138L300 142L262 124L240 108L200 88L156 66Z', 'none', 0, '#7a5a3c') + many(16, function (k) { return ci(170 + k * 7 + rnd(k, 1) * 6, 78 + k * 3.4 + rnd(k, 2) * 14, 1.8 + rnd(k, 3) * 1.6, '#7a5a3c'); }) + pa('M262 142Q300 128 348 144Z', 'none', 0, '#7a5a3c') + ln(0, 26, 420, 26, '#1c63a5', 2.4) + ar(190, 68, 256, 102, INK, 3.4, { z: 11 });
    return [420, 172, s + tx(10, 50, 'shelf', { b: 1, c: INK }) + tx(232, 72, 'heavy, muddy water', { b: 1, c: INK, z: 14 }) + tx(56, 112, 'the canyon', { b: 1, c: INK }) + tx(56, 128, 'is cut here', { c: INK }) + ln(130, 106, 166, 92, INK, 1.4) + tx(352, 134, 'mud fan', { c: INK, a: 's' })];
  };

  F.milank3 = function () {
    var s = '', x = 70; s += ov(x, 58, 54, 40, 'none', 'c2', 2.8) + ci(x, 58, 46, 'none', S, 1.6, '4 4') + ci(x - 14, 58, 7, '#f1c36a', '#a8741a', 1.4) + ci(x + 54, 58, 5, 'c1');
    x = 210; s += ci(x, 58, 28, 'l1', 'c1', 2) + [22, 24.5].map(function (a, k) { return ln(x - 46 * Math.sin(a * D), 58 + 46 * Math.cos(a * D), x + 46 * Math.sin(a * D), 58 - 46 * Math.cos(a * D), k ? 'ink' : S, k ? 2.6 : 2); }).join('') + arc(x, 58, 50, 58, 74, 'ink', 1.8, { head: 1 }) + ln(x, 8, x, 108, 'grid', 1.6, '4 4');
    x = 350; s += ci(x, 62, 24, 'l1', 'c1', 2) + ln(x - 18, 62 + 40, x + 18, 62 - 40, 'ink', 2.6) + ov(x, 22, 19, 6, 'none', 'ink', 1.8) + ar(x + 6, 27.6, x - 4, 28, 'ink', 1.8);
    [['eccentricity', '100,000 years', 'c2'], ['tilt', '41,000 years'], ['precession', '26,000 years']].forEach(function (q, k) { s += mb(70 + k * 140, 128, q[0], q[2], 14) + mt(70 + k * 140, 146, q[1], q[2], 13.5); });
    return [420, 154, s];
  };

  F.localgroup = function () {
    var s = bx(0, 0, 420, 166, NIGHT, null, 0, 6), w = '#e8eef4', g = function (x, y, R, k, r, c) { return '<g transform="rotate(' + r + ' ' + x + ' ' + y + ')">' + ov(x, y, R, R * k, '#2a3c55') + arms(x, y, R, k, 0.5, c, 3) + ov(x, y, R * 0.2, R * 0.2 * Math.max(k, 0.6), '#fff1c8') + '</g>'; };
    s += g(108, 92, 38, 0.7, -14, '#a9c4ff') + g(312, 62, 50, 0.36, 24, '#a9c4ff') + g(352, 130, 14, 0.7, 10, '#8fb0d8') + [[84, 140], [140, 132], [62, 66], [150, 60], [170, 104], [268, 34], [350, 34], [276, 92], [210, 140], [222, 32], [40, 118], [392, 90], [196, 78], [300, 146]].map(function (p, i) { return ci(p[0], p[1], 1.6 + i % 3 * 0.8, '#c9d6e6'); }).join('') + ar(150, 86, 250, 72, '#ffb090', 1.8, { both: 1 });
    return [420, 166, s + tx(108, 158, 'Milky Way', { a: 'm', b: 1, c: w, z: 14 }) + tx(312, 18, 'Andromeda', { a: 'm', b: 1, c: w, z: 14 }) + tx(200, 100, '2.5 million', { a: 'm', c: '#ffb090', z: 12.5 }) + tx(200, 115, 'light-years', { a: 'm', c: '#ffb090', z: 12.5 }) + tx(372, 150, 'Triangulum', { a: 'm', c: w, z: 12 })];
  };

  F.suncurve = function () {
    var B = function (l) { var u = 14387.8 / (l / 1000 * 5772); return Math.pow(l / 1000, -5) / (Math.exp(u) - 1); }, m = B(502), g = plot({ at: [30, 12, 268, 118], x: [-700, 2600], y: [0, 1.1], xt: [0, 500, 1000, 1500, 2000, 2500], xl: 'wavelength, nm', yl: 'intensity' }), p = [], k, s; for (k = 380; k <= 750; k += 10) s = (s || '') + bx(g.X(k), g.Y(B(k + 5) / m), g.X(10) - g.X(0) + 0.5, g.Y(0) - g.Y(B(k + 5) / m), hue(k)); s += g.s + g.f(function (l) { return l < 90 ? 0 : B(l) / m; }, 1, 2600, 'ink', 3, null, 200) + ln(g.X(502), g.Y(1), g.X(502), g.Y(1.09), 'ink', 1.6);
    return [424, 164, s + tx(g.X(502) + 8, g.Y(1.02), 'peak, 502 nm', { b: 1 }) + tx(g.X(1080), g.Y(0.46), 'gentle', { b: 1, c: 'c2', z: 15 }) + tx(g.X(330), g.Y(0.86), 'steep', { a: 'e', b: 1, c: 'c1', z: 15 }) + tx(312, 60, 'half of the light', {}) + tx(312, 76, 'is infrared', {})];
  };

  F.merger = function () {
    var s = bx(0, 0, 420, 156, NIGHT, null, 0, 6), w = '#e8eef4', g = function (x, y, R, k, r, c) { return '<g transform="rotate(' + r + ' ' + x + ' ' + y + ')">' + ov(x, y, R, R * k, '#2a3c55') + arms(x, y, R, k, 0.4, c, 2.6) + ov(x, y, R * 0.2, R * 0.16, '#fff1c8') + '</g>'; };
    s += g(46, 50, 30, 0.7, 20, '#a9c4ff') + g(92, 92, 28, 0.6, -40, '#c9b0f0') + ar(136, 70, 162, 70, w, 2) + g(206, 60, 32, 0.62, 30, '#a9c4ff') + g(228, 82, 30, 0.6, -30, '#c9b0f0') + pa('M190 40Q170 20 182 8M244 100Q268 118 260 130', '#8fa9d8', 3) + ar(276, 70, 302, 70, w, 2) + ov(360, 72, 44, 34, '#33486a') + ov(360, 72, 25, 19, '#5a78b0') + many(26, function (k) { var a = k * 2.4, r = 3 + k * 0.75; return ci(360 + r * Math.cos(a), 72 - r * 0.8 * Math.sin(a), 2.2, k % 3 ? '#bfe0ff' : '#ff9ac0'); }) + ci(360, 72, 5, '#ffffff');
    return [420, 156, s + tx(70, 144, 'two galaxies', { a: 'm', c: w }) + tx(216, 146, 'the gas collides', { a: 'm', c: w }) + tx(352, 144, 'a burst of new stars', { a: 'm', b: 1, c: '#ffb090' })];
  };

  F.infall = function () {
    var s = bx(0, 0, 420, 150, NIGHT, null, 0, 6), w = '#e8eef4', C = ['#fff3b0', '#ffd76a', '#ffb347', '#f58a34', '#d95a28', '#a8351f', '#70221a'], X = [34, 112, 172, 218, 250, 271, 284]; s += ci(352, 74, 58, '#05080b') + ci(352, 74, 58, 'none', '#8fa3b5', 2);
    X.forEach(function (v, k) { s += ci(v, 74, 7 - k * 0.5, C[k]); }); X.slice(0, 4).forEach(function (v, k) { s += pa(wave(v - 19, v + 19, 100, 5, [5.4, 8, 12, 18][k]), C[k], 2.2); });
    return [420, 150, s + tx(352, 79, 'black hole', { a: 'm', c: w, b: 1 }) + tx(16, 34, 'one dot each second, as we see it', { c: w, z: 13 }) + tx(16, 134, 'longer waves: redder and dimmer', { c: '#ffb090', b: 1, z: 13 })];
  };

  F.conchoid = function () {
    var s = pa('M20 104L36 34L92 14L168 30L186 88L140 124L60 126Z', INK, 1.6, '#b9c6cf'), o = [150, 36]; s += clip(20, 14, 166, 112, [20, 34, 48, 63, 79].map(function (r, k) { return pa(K.arcd(o[0], o[1], r, 172, 286), INK, 1.5 - k * 0.12); }).join('')) + ci(o[0], o[1], 3.4, INK);
    var q = function (x, y, a, b, h) { return pa(poly([[x, y], [x + a, y], [x + a, y + b], [x, y + b]]) + 'Z', INK, 1.4, '#d9c9a8') + pa(poly([[x, y], [x + h, y - h], [x + a + h, y - h], [x + a, y]]) + 'Z', INK, 1.4, '#efe4cb') + pa(poly([[x + a, y], [x + a + h, y - h], [x + a + h, y - h + b], [x + a, y + b]]) + 'Z', INK, 1.4, '#b9a680'); };
    s += q(262, 74, 96, 52, 22) + q(262, 44, 50, 30, 22) + pa('M262 100H358M262 87H358', INK, 0.8);
    return [420, 164, s + mb(102, 146, 'fracture: conchoidal', 'c2', 14) + mt(102, 162, 'quartz, obsidian') + mb(322, 146, 'cleavage: flat planes', null, 14) + mt(322, 162, 'halite, feldspar')];
  };

  F.pkp = function () {
    var X = 110, Y = 92, R = 84, k = R / 6371, P = function (a, r) { return [X + r * Math.cos(a * D), Y - r * Math.sin(a * D)]; }, s = ci(X, Y, R, ROCK2, INK, 1.6) + ci(X, Y, 3480 * k, '#e9ab5e', INK, 1.3) + ci(X, Y, 1221 * k, '#fbe7a8', INK, 1.2), a = P(96, R), b = P(74, 3480 * k), c = P(-46, 3480 * k), d = P(-62, R);
    s += pa(poly([a, b]), 'c1', 3.4) + pa(poly([b, c]), 'c2', 3.8) + ar(c[0], c[1], d[0], d[1], 'c1', 3.4) + ci(a[0], a[1], 5.4, 'ink') + mb(a[0] + 2, a[1] + 26, 'P', INK, 14) + tx((b[0] + c[0]) / 2 + 7, (b[1] + c[1]) / 2 + 3, 'K', { b: 1, c: INK, z: 14 }) + tx(d[0] - 18, d[1] - 16, 'P', { b: 1, c: INK, z: 14 });
    return [420, 182, s + tx(224, 42, 'P: down through the mantle', { c: 'c1', b: 1 }) + tx(224, 78, 'K: the liquid outer core', { c: 'c2', b: 1, z: 14 }) + tx(224, 114, 'P: up through the mantle', { c: 'c1', b: 1 }) + tx(224, 150, 'the K is from Kern,', {}) + tx(224, 166, 'German for core', {})];
  };
})(Figs.F, Figs.k);
