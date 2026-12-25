/* figs-biology.js: the pictures of the biology questions, and of the guided first question. See figs.js. */
(function (F, K) {
  'use strict';
  var ln = K.ln, pa = K.pa, ci = K.ci, ov = K.ov, bx = K.bx, tx = K.tx, tl = K.tl, ar = K.ar, qa = K.qa, arc = K.arc, smooth = K.smooth, poly = K.poly, many = K.many, plot = K.plot, bars = K.bars, wave = K.wave, el = K.el;
  var M = { a: 'm' }, S = 'soft';

  F.spin = function () {
    return [420, 184, bars([['Jupiter', 9.9, '9.9 h', 'c2', 1], ['Saturn', 10.7, '10.7 h', 'c1'], ['Neptune', 16.1, '16.1 h', 'c1'], ['Uranus', 17.2, '17.2 h', 'c1'], ['Earth', 23.9, '23.9 h', 'c1'], ['Mars', 24.6, '24.6 h', 'c1']], { left: 78, top: 4, gap: 30, right: 60 })];
  };

  F.canals = function () {
    var tube = function (x, y, rx, ry, t, c, l) { return ov(x, y, rx, ry, 'none', c, 13, t) + ov(x, y, rx, ry, 'none', l, 8.5, t); };
    var spiral = [], k;
    for (k = 0; k <= 60; k++) { var a = k / 60 * 5 * Math.PI, d = 30 * (1 - k / 72); spiral.push([262 + d * Math.cos(a), 142 + d * 0.8 * Math.sin(a)]); }
    return [420, 190,
      pa(smooth(spiral), S, 9) + pa(smooth(spiral), 'fill', 6) +
      tube(190, 104, 52, 15, 4, 'c3', 'l3') +
      tube(160, 62, 22, 48, -28, 'c1', 'l1') + tube(222, 60, 20, 48, 30, 'c2', 'l2') +
      ov(194, 122, 30, 20, 'l5', 'c5', 2) +
      tx(4, 30, 'two upright loops:') + tx(4, 46, 'nodding, tilting') + ln(112, 36, 134, 42, S, 1.2) +
      tx(4, 122, 'flat loop:') + tx(4, 138, 'shaking your head') + ln(64, 116, 138, 106, S, 1.2) +
      tx(304, 138, 'cochlea: hearing', { c: S }) + tx(304, 154, '(not balance)', { c: S })];
  };

  F.codon = function () {
    var m = ['A', 'U', 'G', 'G', 'C', 'U', 'A', 'A', 'G'], x0 = 100, w = 24, s = '';
    s += ov(208, 128, 150, 54, 'fill') + tx(318, 180, 'ribosome', { c: S });
    s += bx(x0 - 6, 128, 9 * w + 12, 22, 'l1', 'c1', 1.5, 5);
    m.forEach(function (b, k) { s += tx(x0 + w * k + w / 2, 144, b, { a: 'm', b: k > 2 && k < 6 }); });
    s += tx(86, 144, '5′', { a: 'e' }) + tx(328, 144, '3′') + tx(28, 144, 'mRNA', { b: 1, c: 'c1' });
    var tx0 = x0 + 3 * w;
    s += pa('M' + (tx0 - 2) + ' 98h' + (3 * w + 4) + 'v22h' + (-3 * w - 4) + 'z', 'c2', 1.5, 'l2');
    ['C', 'G', 'A'].forEach(function (b, k) { s += tx(tx0 + w * k + w / 2, 114, b, { a: 'm', b: 1 }) + ln(tx0 + w * k + w / 2, 120, tx0 + w * k + w / 2, 128, S, 2); });
    s += pa('M' + (tx0 + 26) + ' 98V72H' + (tx0 + 2) + 'a11 11 0 0 1 0 -22H' + (tx0 + 30) + 'V38M' + (tx0 + 46) + ' 98V72H' + (tx0 + 70) + 'a11 11 0 0 0 0 -22H' + (tx0 + 42) + 'V38', 'c2', 4);
    s += ln(tx0 + 36, 38, tx0 + 36, 30, 'c2', 4) + ci(tx0 + 36, 18, 14, 'l5', 'c5', 2) + tx(tx0 + 36, 22, 'Ala', { a: 'm', z: 11.5, b: 1 });
    s += tx(tx0 + 56, 22, 'amino acid') + tx(tx0 + 90, 65, 'tRNA', { b: 1, c: 'c2' }) + tx(tx0 + 82, 113, 'anticodon') + tx(208, 171, 'codon', M) + pa('M' + tx0 + ' 154v4h' + 3 * w + 'v-4', S, 1.2);
    return [420, 186, s];
  };

  F.body = function () {
    var p = [['O', 65, 'l1', 'c1', 'oxygen 65%'], ['C', 18.5, 'l2', 'c2', 'carbon 18.5%'], ['H', 9.5, 'l3', 'c3', 'hydrogen 9.5%'], ['N', 3.2, 'l4', 'c4', 'nitrogen 3.2%'], ['', 3.8, 'fill', S, 'all the rest 3.8%']], x = 15, s = '', W = 390;
    p.forEach(function (q, k) { var w = W * q[1] / 100; s += bx(x, 44, w, 46, q[2], q[3], 1.5) + (q[0] ? tx(x + w / 2, 73, q[0], { a: 'm', z: q[1] > 5 ? 19 : 10.5, b: 1 }) : ''); q[5] = x + w / 2; x += w; });
    s += pa('M15 34v-6h' + W * 0.93 + 'v6', 'ink', 1.5) + tx(15 + W * 0.465, 21, 'about 93% of the body’s mass', { a: 'm', b: 1 });
    s += tx(p[0][5], 110, p[0][4], M) + tx(p[1][5] - 6, 110, p[1][4], M);
    s += ln(p[2][5], 92, p[2][5], 118, S, 1.2) + tx(p[2][5] + 4, 131, p[2][4], { a: 'e' }) + ln(p[3][5], 92, p[3][5], 137, S, 1.2) + tx(p[3][5] + 4, 150, p[3][4], { a: 'e' }) + ln(p[4][5], 92, p[4][5], 156, S, 1.2) + tx(p[4][5] + 7, 169, p[4][4] + ' (calcium, phosphorus ...)', { a: 'e' });
    return [420, 176, s];
  };

  F.monocot = function () {
    var s = '', X = [142, 246, 352];
    ['Roots', 'Leaf veins', 'Petals'].forEach(function (t, k) { s += tx(X[k], 13, t, { a: 'm', b: 1 }); });
    s += tx(6, 58, 'Eudicots', { b: 1, c: 'c1' }) + tx(6, 148, 'Monocots', { b: 1, c: 'c3' }) + ln(4, 102, 416, 102, 'grid', 1.2);
    /* roots */
    s += ln(X[0], 24, X[0], 36, 'c3', 4) + pa('M' + X[0] + ' 36c-6 0 -5 14 0 46c5 -32 6 -46 0 -46z', 'c5', 1.5, 'l5') + [[42, -20, 52], [42, 20, 52], [52, -16, 62], [52, 16, 62], [62, -10, 70], [62, 10, 70]].map(function (q) { return ln(X[0], q[0], X[0] + q[1], q[2], 'c5', 1.3); }).join('');
    s += ln(X[0], 112, X[0], 124, 'c3', 4) + [-24, -15, -6, 4, 14, 23].map(function (d, k) { return pa('M' + X[0] + ' 124c' + d * 0.3 + ' 14 ' + d + ' 18 ' + d + ' ' + (38 + (k % 2) * 7), 'c5', 1.6); }).join('');
    /* leaves */
    var leaf = function (y, body) { return pa('M' + (X[1] - 38) + ' ' + y + 'q38 -34 76 0q-38 34 -76 0z', 'c3', 1.6, 'l3') + body; };
    s += leaf(56, ln(X[1] - 38, 56, X[1] + 38, 56, 'c3', 1.8) + [-22, -8, 6, 18].map(function (d) { return pa('M' + (X[1] + d) + ' 56l10 -' + (13 - Math.abs(d) * 0.18) + 'M' + (X[1] + d) + ' 56l10 ' + (13 - Math.abs(d) * 0.18), 'c3', 1.3); }).join('') + [-9, 5, 18].map(function (d) { return pa('M' + (X[1] + d) + ' 48l8 5M' + (X[1] + d) + ' 64l8 -5', 'c3', 0.9); }).join(''));
    s += leaf(146, [-0.75, -0.4, 0, 0.4, 0.75].map(function (q) { return pa('M' + (X[1] - 36) + ' 146q36 ' + 30 * q + ' 72 0', 'c3', 1.3); }).join(''));
    /* petals */
    var flower = function (y, n, c, l) { return many(n, function (k) { var a = 2 * Math.PI * k / n - Math.PI / 2; return ov(X[2] + 17 * Math.cos(a), y + 17 * Math.sin(a), 12.5, n > 5 ? 7.5 : 9, l, c, 1.5, a * 180 / Math.PI); }) + ci(X[2], y, 6.5, 'l5', 'c5', 1.5); };
    s += flower(54, 5, 'c6', 'l6') + flower(144, 6, 'c4', 'l4');
    s += tx(X[0], 96, 'taproot', M) + tx(X[1], 92, 'like a net', M) + tx(X[2], 97, 'in 4s or 5s', M) + tx(X[0], 186, 'fibrous', M) + tx(X[1], 184, 'parallel', M) + tx(X[2], 188, 'in 3s (or 6)', M);
    return [420, 192, s];
  };

  /* a chromosome of two rods; each rod is a list of [length, colour] from the top */
  function chrom(x, y, rods, gap) {
    var s = '';
    rods.forEach(function (rod, k) {
      var X = x + (k ? 1 : -1) * (gap || 7), Y = y;
      rod.forEach(function (p) { s += bx(X - 5, Y, 10, p[0], p[1], null, 0, 0); Y += p[0]; });
      s += bx(X - 5, y, 10, Y - y, 'none', 'ink', 1.2, 5);
    });
    return s + ov(x, y + 34, 9, 4.5, 'ink');
  }
  F.crossing = function () {
    var A = 'c1', B = 'c2', s = '';
    s += chrom(62, 34, [[[96, A]], [[96, A]]]) + chrom(112, 34, [[[96, B]], [[96, B]]]) + tx(87, 18, 'Before', { a: 'm', b: 1 });
    s += ar(156, 82, 206, 82, 'soft', 2) + tx(181, 72, 'swap', M);
    s += chrom(262, 34, [[[96, A]], [[62, A], [34, B]]]) + chrom(312, 34, [[[62, B], [34, A]], [[96, B]]]) + tx(287, 18, 'After', { a: 'm', b: 1 });
    s += tx(62, 150, 'sisters', M) + tx(62, 165, 'the same', { a: 'm', b: 1 }) + tx(250, 150, 'sisters', M) + tx(250, 165, 'not the same', { a: 'm', b: 1 });
    s += tx(348, 76, 'one colour', { z: 11.5 }) + tx(348, 90, 'from each', { z: 11.5 }) + tx(348, 104, 'parent', { z: 11.5 });
    return [420, 174, s];
  };

  function phage(x, y, coat, dna, full) {
    var s = pa('M' + x + ' ' + (y - 22) + 'l15 9v18l-15 9l-15 -9v-18z', coat, 2.5, 'paper');
    if (full) s += pa('M' + (x - 8) + ' ' + (y - 6) + 'c4 -7 7 7 11 0s4 6 6 2M' + (x - 8) + ' ' + (y + 5) + 'c4 -7 7 7 11 0s4 6 6 2', dna, 2.4);
    s += ln(x, y + 14, x, y + 34, coat, 5) + pa('M' + (x - 16) + ' ' + (y + 42) + 'l10 -10M' + (x + 16) + ' ' + (y + 42) + 'l-10 -10', coat, 2);
    return s;
  }
  F.phage = function () {
    var one = function (x, coat, dna, head, c, res) {
      var s = tx(x, 14, head, { a: 'm', b: 1, c: c });
      s += pa('M' + (x - 84) + ' 88q0 -14 14 -14h140q14 0 14 14v56q0 14 -14 14h-140q-14 0 -14 -14z', S, 2, 'fill');
      s += phage(x - 34, 40, coat, dna, false) + phage(x + 40, 40, coat, dna, false);
      [-34, 40].forEach(function (d) { s += pa('M' + (x + d) + ' 76v14c0 10 14 4 14 14s-24 4 -20 14s22 0 20 10', dna, 2.6); });
      return s + tx(x, 176, res, M);
    };
    return [420, 184, one(104, 'c5', 'grid', 'Sulfur-35: in the protein', 'c5', 'the label stays outside') + one(316, 'grid', 'c1', 'Phosphorus-32: in the DNA', 'c1', 'the label goes inside') + ln(210, 6, 210, 178, 'grid', 1.2)];
  };

  F.flower = function () {
    var s = '', x = 200;
    s += ln(x, 150, x, 186, 'c3', 6);
    s += pa('M' + x + ' 150c-50 0 -96 -40 -92 -96c30 4 80 34 92 96z', 'c6', 1.8, 'l6') + pa('M' + x + ' 150c50 0 96 -40 92 -96c-30 4 -80 34 -92 96z', 'c6', 1.8, 'l6');
    s += pa('M' + x + ' 150c-34 -10 -58 -70 -36 -122c22 18 36 70 36 122z', 'c6', 1.8, 'l6') + pa('M' + x + ' 150c34 -10 58 -70 36 -122c-22 18 -36 70 -36 122z', 'c6', 1.8, 'l6');
    [[-40, 66], [-20, 48], [20, 48], [40, 66]].forEach(function (q) { s += pa('M' + x + ' 146Q' + (x + q[0] * 0.7) + ' ' + (q[1] + 40) + ' ' + (x + q[0]) + ' ' + q[1], 'c5', 2.2) + ov(x + q[0], q[1] - 4, 7, 4.5, 'c5', null, 0, q[0]); });
    s += pa('M' + x + ' 150c-16 -2 -16 -34 -5 -40V52h10v58c11 6 11 38 -5 40z', 'c3', 2, 'l3') + ov(x, 50, 10, 5, 'c3');
    s += pa('M' + (x - 4) + ' 152c-34 8 -66 -2 -80 -22c30 -8 62 0 80 22zM' + (x + 4) + ' 152c34 8 66 -2 80 -22c-30 -8 -62 0 -80 22z', S, 1.6, 'none', '4 4');
    s += tx(96, 34, '4 stamens ✓', { a: 'e' }) + ln(100, 32, 158, 58, S, 1.2) + tx(300, 26, '1 pistil ✓') + ln(296, 24, 210, 46, S, 1.2) + tx(306, 72, '4 petals ✓') + ln(302, 70, 284, 74, S, 1.2);
    s += tx(302, 142, 'sepals: none', { b: 1, c: 'c2' }) + ln(298, 139, 282, 136, 'c2', 1.4);
    return [420, 190, s];
  };

  function cell(x, y, rad, l, c) { return ci(x, y, rad, l || 'l1', c || 'c1', 1.8) + ci(x, y, rad * 0.36, c || 'c1'); }
  F.signal = function () {
    var s = ln(140, 8, 140, 176, 'grid', 1.2) + ln(280, 8, 280, 176, 'grid', 1.2);
    ['Autocrine', 'Paracrine', 'Endocrine'].forEach(function (t, k) { s += tx(70 + 140 * k, 16, t, { a: 'm', b: 1, c: k === 1 ? 'c2' : 'ink' }); });
    s += cell(66, 92, 27) + pa('M92 82c26 -22 26 40 2 26', 'c2', 2) + K.head(93, 108, Math.PI + 0.5, 'c2', 8) + tx(70, 163, 'to itself', M);
    s += cell(210, 88, 20, 'l2', 'c2') + [[0, -48], [44, -20], [40, 36], [-40, 36], [-44, -20]].map(function (q) { var L = Math.hypot(q[0], q[1]); return cell(210 + q[0], 88 + q[1] + 6, 13) + ar(210 + q[0] / L * 23, 88 + q[1] / L * 23, 210 + q[0] / L * (L - 16), 88 + (q[1] + 6) / L * (L - 16), 'c2', 1.8); }).join('') + tx(210, 163, 'to the neighbours', M);
    s += cell(302, 48, 13) + cell(396, 122, 13, 'l3', 'c3') + pa('M292 84c30 -14 60 20 122 0', 'c6', 13) + pa('M292 84c30 -14 60 20 122 0', 'l6', 9) + ar(304, 63, 312, 80, 'c2', 1.8) + ar(388, 92, 394, 107, 'c2', 1.8) + ar(330, 85, 366, 88, 'c2', 1.8) + tx(332, 72, 'blood', { z: 11.5 }) + tx(350, 163, 'to far organs, by blood', { a: 'm', z: 11.5 });
    return [420, 168, s];
  };

  F.nucleosome = function () {
    var s = '', bead = function (x, y, R) { return ov(x, y, R, R * 0.86, 'l5', 'c5', 1.8) + pa('M' + (x - R - 3) + ' ' + (y + 6) + 'Q' + x + ' ' + (y + R * 0.9) + ' ' + (x + R + 3) + ' ' + (y - 2) + 'M' + (x - R - 3) + ' ' + (y - 8) + 'Q' + x + ' ' + (y + R * 0.35) + ' ' + (x + R + 3) + ' ' + (y - 14), 'c1', 3.4); };
    s += pa('M6 60C24 40 30 72 40 66M70 58C84 40 92 84 104 66M134 58C150 40 158 78 172 62', 'c1', 3.4) + bead(55, 62, 14) + bead(119, 62, 14) + bead(187, 58, 14) + pa('M202 50c10 -10 16 4 24 -2', 'c1', 3.4);
    s += tx(88, 108, 'string: linker DNA', M) + ln(88, 96, 88, 72, S, 1.2) + tx(110, 22, 'beads on a string', { a: 'm', b: 1 });
    s += pa('M200 66L266 34M200 72L262 140', 'grid', 1.4);
    /* one bead, close up: two of the four layers of histones are seen from the side */
    var X = 318, Y = 88;
    [[-22, -20, 'l5'], [22, -20, 'l3'], [-22, 20, 'l3'], [22, 20, 'l5'], [-30, 0, 'l6'], [30, 0, 'l4'], [-6, -2, 'l4'], [10, 4, 'l6']].forEach(function (q) { s += ci(X + q[0], Y + q[1], 18, q[2], 'c5', 1.5); });
    s += pa('M' + (X - 62) + ' ' + (Y - 40) + 'C' + (X - 40) + ' ' + (Y - 6) + ' ' + (X + 40) + ' ' + (Y + 2) + ' ' + (X + 52) + ' ' + (Y - 14) + 'M' + (X - 52) + ' ' + (Y + 12) + 'C' + (X - 36) + ' ' + (Y + 36) + ' ' + (X + 38) + ' ' + (Y + 40) + ' ' + (X + 64) + ' ' + (Y + 8), 'c1', 7) + pa('M' + (X + 52) + ' ' + (Y - 14) + 'c10 -14 -96 -34 -104 26', 'c1', 3, 'none', '5 5');
    s += tx(X, 20, 'one bead: a nucleosome', { a: 'm', b: 1 }) + tx(X, 158, '147 base pairs of DNA', { a: 'm', c: 'c1' }) + tx(X, 174, 'around 8 histones', { a: 'm', c: 'c5' });
    return [420, 182, s];
  };

  F.peptide = function () {
    var aa = function (x, first) {
      var s = '';
      s += tx(x, 66, first ? 'H_2N' : 'N', { a: 'm', b: 1 }) + ln(x + (first ? 17 : 9), 62, x + 32, 62) + tx(x + 42, 66, 'CH', { a: 'm', b: 1 }) + ln(x + 40, 52, x + 40, 40) + tx(x + 40, 35, first ? 'R_1' : 'R_2', { a: 'm', b: 1, c: 'c4' }) + ln(x + 53, 62, x + 70, 62) + tx(x + 78, 66, 'C', { a: 'm', b: 1 }) + ln(x + 76, 52, x + 76, 40) + ln(x + 80, 52, x + 80, 40) + tx(x + 78, 35, 'O', { a: 'm', b: 1 });
      return s;
    };
    var s = aa(26, true) + ln(112, 62, 124, 62) + tx(136, 66, 'OH', { a: 'm', b: 1, c: 'c1' }) + tx(176, 67, '+', { a: 'm', z: 16 });
    s += tx(204, 66, 'H', { a: 'm', b: 1, c: 'c1' }) + ln(210, 62, 219, 62) + aa(228, false) + ln(228, 70, 228, 79) + tx(228, 92, 'H', { a: 'm', b: 1 }) + ln(314, 62, 326, 62) + tx(338, 66, 'OH', { a: 'm', b: 1 });
    s += ov(170, 61, 56, 20, 'none', 'c1', 1.8, 0, '5 4') + tx(170, 32, 'leave as water', { a: 'm', c: 'c1' });
    s += ar(170, 88, 170, 112, 'soft', 2);
    s += (function () { var y = 80, sh = function (b) { return '<g transform="translate(-10 ' + y + ')">' + b + '</g>'; };
      return sh(aa(40, true) + ln(126, 62, 144, 62, 'c2', 3.4) + aa(154, false) + ln(154, 70, 154, 79) + tx(154, 92, 'H', { a: 'm', b: 1 }) + ln(240, 62, 252, 62) + tx(264, 66, 'OH', { a: 'm', b: 1 })) + tx(98, 171, 'peptide bond', { a: 'm', c: 'c2', b: 1 }) + ln(112, 159, 122, 147, 'c2', 1.4); })();
    s += tx(300, 147, '+', { a: 'm', z: 16 }) + tx(342, 147, 'H_2O', { a: 'm', b: 1, z: 16, c: 'c1' });
    return [420, 178, s];
  };

  F.brain = function () {
    var s = '';
    s += pa(smooth([[72, 96], [64, 66], [88, 36], [128, 18], [178, 12], [226, 24], [262, 50], [276, 86], [262, 112], [226, 118], [188, 118], [150, 128], [112, 126], [96, 110]], true), S, 2, 'fill');
    s += pa('M262 50C250 64 246 92 226 118C252 118 262 116 268 104C278 88 274 66 262 50z', 'c1', 1.5, 'l1');
    s += pa('M118 38c14 8 10 20 24 22s18 -10 30 -4M92 70c18 -6 28 6 44 2s20 -14 40 -8s28 -8 44 -2M120 98c18 -10 40 -8 62 -14M172 30c-6 10 8 16 4 26M212 38c-10 8 -2 18 -14 26', S, 1.3);
    s += pa('M150 92c14 -12 36 -8 42 2c-4 10 -30 14 -42 -2z', 'c4', 1.5, 'l4');
    s += pa('M180 118c-6 18 -10 30 -14 56h22c4 -20 8 -36 16 -50z', 'c3', 1.8, 'l3');
    s += pa(smooth([[206, 128], [222, 118], [250, 120], [264, 134], [252, 154], [226, 160], [208, 148]], true), 'c2', 2.4, 'l2') + pa('M212 136c16 -6 34 -8 48 -4M210 144c18 -6 34 -6 48 -2M218 153c12 -4 24 -4 34 -2', 'c2', 1.4);
    s += tx(284, 156, 'cerebellum: balance', { b: 1, c: 'c2' }) + ln(280, 152, 262, 144, 'c2', 1.4);
    s += tx(290, 62, 'vision (at the back)') + ln(286, 60, 268, 74, S, 1.2);
    s += tx(8, 170, 'brainstem: breathing') + ln(132, 166, 168, 160, S, 1.2);
    s += tx(2, 16, 'memory (inside)') + ln(66, 22, 156, 88, S, 1.2);
    s += tx(16, 96, 'front', { c: S, i: 1 });
    return [420, 184, s];
  };

  F.velocity = function () {
    var s = '', L = 96, R = 410;
    /* the total cross section of each kind of vessel, as the width of one channel */
    s += pa('M' + L + ' 40H178C200 40 206 6 226 6H278C298 6 304 32 326 32H' + R + 'V68H326C304 68 298 94 278 94H226C206 94 200 60 178 60H' + L + 'z', 'c6', 1.6, 'l6');
    s += tx(137, 54.5, 'arteries', M) + tx(252, 54.5, 'capillaries', M) + tx(368, 54.5, 'veins', M) + tx(6, 46, 'total area', { b: 1, c: 'c6' }) + tx(6, 60, 'side by side', { z: 11.5 });
    s += ar(L + 2, 81, 172, 81, 'c1', 2.6) + ar(244, 108, 256, 108, 'c1', 2.6, { z: 7 }) + ar(340, 81, 376, 81, 'c1', 2.6);
    s += pa('M' + L + ' 124C160 124 180 126 204 160C214 172 290 172 300 162C318 146 350 146 ' + R + ' 146', 'c1', 2.8) + ln(L, 172, R, 172, S, 1.4);
    s += tx(6, 142, 'speed of', { b: 1, c: 'c1' }) + tx(6, 156, 'the blood', { b: 1, c: 'c1' }) + tx(132, 118, '40 cm/s', M) + tx(252, 154, '0.05 cm/s', M) + tx(368, 140, '15 cm/s', M);
    return [420, 178, s];
  };

  F.muscle = function () {
    var s = '', no = function (x, y, n) { return ci(x, y, 9.5, 'c1') + tx(x, y + 4.4, n, { a: 'm', b: 1, c: 'paper' }); };
    s += pa('M6 6C50 6 66 10 78 26C90 42 78 56 58 56C40 56 30 44 26 30C22 18 14 16 6 16z', 'c5', 1.8, 'l5');
    s += many(6, function (k) { return ci(52 + (k % 3) * 11, 64 + Math.floor(k / 3) * 6, 2.4, 'c2'); });
    s += pa('M4 78H152V148M176 148V78H416', 'c1', 3) + pa('M152 148q12 10 24 0', 'c1', 3);
    s += tx(96, 30, 'nerve releases') + tx(96, 45, 'acetylcholine', { b: 1, c: 'c2' }) + no(244, 26, '1');
    s += ar(164, 88, 164, 138, 'c2', 2) + tx(140, 102, 'membrane and', { a: 'e' }) + tx(140, 117, 'T-tubule depolarize', { a: 'e' }) + no(20, 140, '2') + tx(36, 144, 'the signal goes in');
    s += bx(196, 94, 92, 34, 'l3', 'c3', 1.8, 12) + tx(242, 108, 'sarcoplasmic', { a: 'm', z: 11 }) + tx(242, 121, 'reticulum', { a: 'm', z: 11 }) + many(5, function (k) { return ci(300 + k * 9, 116 + (k % 2) * 9 + k * 5, 3, 'c3'); }) + tx(304, 106, 'calcium out', { b: 1, c: 'c3' }) + no(390, 102, '3');
    s += bx(196, 160, 214, 9, 'l6', 'c6', 1.5, 4) + many(4, function (k) { return bx(214 + k * 52, 152, 16, 10, 'l4', 'c4', 1.6, 4); }) + tx(186, 168, 'actin', { a: 'e' }) + tx(296, 185, 'calcium binds troponin', { a: 'm', b: 1, c: 'c4' }) + no(390, 182, '4');
    return [420, 194, s];
  };

  F.biceps = function () {
    var s = '';
    s += pa('M70 30l34 -18l12 26l-16 14z', S, 1.8, 'fill') + bx(104, 32, 17, 104, 'paper', S, 1.8, 8) + el('g', { transform: 'rotate(-18 114 140)' }, bx(108, 132, 162, 13, 'paper', S, 1.8, 6) + pa('M270 138c18 -8 30 -6 40 0c-10 8 -24 10 -40 0z', S, 1.8, 'fill'));
    s += pa('M112 26C130 30 152 56 150 84C150 104 152 112 158 121', 'c2', 5) + pa('M124 40C152 44 166 80 152 112C134 98 126 66 124 40z', 'c2', 1.6, 'l2');
    s += tx(146, 74, 'biceps', { a: 'm', z: 11, r: 74 });
    s += ci(112, 26, 6, 'c1') + tx(128, 20, 'origin: stays still', { b: 1, c: 'c1' }) + ci(159, 122, 6, 'c3') + tx(182, 144, 'insertion: moves', { b: 1, c: 'c3' }) + ln(166, 126, 179, 138, S, 1.2);
    s += arc(114, 140, 190, 22, 44, 'c3', 2.4, { head: 1, z: 9 }) + tx(312, 40, 'the forearm rises') + tx(50, 90, 'upper arm', { a: 'm', c: S }) + tx(262, 74, 'forearm', { a: 'm', c: S });
    return [420, 172, s];
  };

  F.npp = function () {
    return [420, 104, bars([['Tropical rain forest', 2200, '2,200', 'c3'], ['Savanna', 900, '900', 'c5'], ['Open ocean', 125, '125', 'c1']], { left: 134, top: 4, gap: 28, right: 52 }) + tx(134, 98, 'grams of plant matter per square meter per year', { z: 11.5, c: S })];
  };

  F.glucose = function () {
    var s = '', y0 = 92, f = function (x) { return y0 - 46 * Math.sin((x - 20) / 380 * 2 * Math.PI) * Math.exp(-(x - 20) / 900); }, p = [];
    for (var x = 20; x <= 400; x += 5) p.push([x, f(x)]);
    s += ln(14, y0, 406, y0, 'c3', 1.8, '6 5') + tx(238, y0 - 6, 'normal', { c: 'c3' }) + pa(poly(p), 'ink', 2.6);
    s += ar(115, 54, 115, 84, 'c1', 3) + ar(305, 122, 305, 100, 'c2', 3);
    s += tx(115, 16, 'too high: beta cells release insulin', M) + tx(115, 31, 'cells take glucose up', { a: 'm', c: 'c1', b: 1 });
    s += tx(300, 152, 'too low: alpha cells release glucagon', M) + tx(300, 167, 'the liver lets glucose out', { a: 'm', c: 'c2', b: 1 });
    s += tx(14, 176, 'blood glucose, through the day', { c: S, z: 11.5 });
    return [420, 182, s];
  };

  function fish(x, y, c, k) { k = k || 1; return pa('M' + (x - 9 * k) + ' ' + y + 'q9 ' + (-8 * k) + ' 18 0l7 ' + (-5 * k) + 'v' + 10 * k + 'l-7 ' + (-5 * k) + 'q-9 ' + 8 * k + ' -18 0z', c, 1.4, c); }
  F.levels = function () {
    var s = bx(4, 4, 412, 172, 'l1', 'c1', 1.6, 14) + bx(4, 26, 296, 150, 'l3', 'c3', 1.6, 14) + bx(4, 50, 176, 126, 'l5', 'c5', 2.4, 14) + bx(4, 76, 72, 100, 'paper', S, 1.6, 14);
    s += tx(408, 20, 'ecosystem: with the water, rock and light', { a: 'e' }) + tx(290, 42, 'community: all the species', { a: 'e' }) + tx(172, 67, 'population', { a: 'e', b: 1 }) + tx(40, 92, 'organism', M);
    s += fish(36, 132, 'c2', 1.4);
    [[104, 96], [146, 104], [112, 128], [152, 138], [110, 160], [150, 166]].forEach(function (q) { s += fish(q[0], q[1], 'c2'); });
    s += pa('M206 172c-8 -20 8 -30 0 -52M220 172c8 -22 -6 -34 4 -58M234 172c-6 -16 6 -24 0 -40', 'c3', 3) + ov(268, 82, 15, 9, 'c4') + pa('M258 88l-6 10M264 90l-3 11M271 90l3 11M278 88l6 10', 'c4', 1.8) + ci(262, 160, 9, 'c6') + ci(280, 164, 6, 'c6') + ci(248, 118, 4, 'c5') + ci(262, 126, 4, 'c5');
    s += pa('M306 176c8 -26 36 -34 52 -16c14 -12 40 -8 52 16z', S, 1.5, 'fill') + ci(382, 52, 13, 'c5') + many(8, function (k) { var a = k * Math.PI / 4; return ln(382 + 17 * Math.cos(a), 52 + 17 * Math.sin(a), 382 + 23 * Math.cos(a), 52 + 23 * Math.sin(a), 'c5', 2); }) + pa(wave(312, 408, 92, 3, 24), 'c1', 1.8) + pa(wave(312, 408, 106, 3, 24, 2), 'c1', 1.8);
    return [420, 180, s];
  };

  F.anticodon = function () {
    var s = '', x = 140, w = 46;
    s += bx(x - 8, 24, 3 * w + 16, 32, 'l1', 'c1', 1.8, 6) + bx(x - 8, 84, 3 * w + 16, 32, 'l2', 'c2', 1.8, 6);
    [['A', 'U', 2], ['U', 'A', 2], ['G', 'C', 3]].forEach(function (q, k) {
      var X = x + w * k + w / 2;
      s += tx(X, 47, q[0], { a: 'm', b: 1, z: 19 }) + tx(X, 107, q[1], { a: 'm', b: 1, z: 19 });
      for (var j = 0; j < q[2]; j++) s += ln(X + (j - (q[2] - 1) / 2) * 7, 58, X + (j - (q[2] - 1) / 2) * 7, 82, S, 2);
    });
    s += tx(x - 14, 46, '5′', { a: 'e', b: 1 }) + tx(x + 3 * w + 14, 46, '3′', { b: 1 }) + tx(x - 14, 106, '3′', { a: 'e', b: 1 }) + tx(x + 3 * w + 14, 106, '5′', { b: 1 });
    s += tx(106, 46, 'start codon', { a: 'e', c: 'c1' }) + tx(106, 106, 'anticodon', { a: 'e', c: 'c2' });
    s += ar(x + 3 * w + 6, 132, x - 6, 132, 'c2', 2.6) + tx(x + 1.5 * w, 152, 'read from 5′ to 3′: C A U', { a: 'm', b: 1 });
    return [420, 162, s];
  };

  F.inhibitor = function () {
    var g = plot({ at: [70, 12, 290, 130], x: [0, 20], y: [0, 1.12], xl: '' }), v = function (km) { return function (x) { return x / (km + x); }; }, s = g.s;
    s += ln(70, g.Y(1), 360, g.Y(1), S, 1.3, '5 4') + tx(66, g.Y(1) + 4, 'V-max', { a: 'e' }) + ln(70, g.Y(0.5), g.X(5), g.Y(0.5), S, 1.3, '5 4') + tx(66, g.Y(0.5) + 4, 'half', { a: 'e' });
    s += g.f(v(1.6), 0, 20, 'c1') + g.f(v(5), 0, 20, 'c2') + ln(g.X(1.6), g.Y(0.5), g.X(1.6), g.Y(0), 'c1', 1.5, '3 3') + ln(g.X(5), g.Y(0.5), g.X(5), g.Y(0), 'c2', 1.5, '3 3') + g.dot(1.6, 0.5, 'c1') + g.dot(5, 0.5, 'c2');
    s += tx(g.X(8), g.Y(0.93) + 22, 'no inhibitor', { c: 'c1', b: 1 }) + tx(g.X(10.6), g.Y(0.5), 'with a competitive', { c: 'c2', b: 1 }) + tx(g.X(10.6), g.Y(0.5) + 15, 'inhibitor', { c: 'c2', b: 1 });
    s += tx(g.X(1.6), 157, 'K_m', { a: 'm', c: 'c1' }) + tx(g.X(5) + 4, 157, 'larger K_m', { a: 'm', c: 'c2' }) + tx(286, 157, 'substrate concentration', M) + tx(18, 78, 'rate', { a: 'm', r: -90 });
    return [420, 164, s];
  };

  F.operon = function () {
    var s = '', b = [['promoter', 72, 'l2', 'c2'], ['operator', 58, 'l5', 'c5'], ['gene 1', 66, 'l1', 'c1'], ['gene 2', 66, 'l1', 'c1'], ['gene 3', 66, 'l1', 'c1']], x = 48;
    s += ln(8, 104, 412, 104, 'ink', 4);
    b.forEach(function (q) { s += bx(x, 90, q[1], 28, q[2], q[3], 1.8, 3) + tx(x + q[1] / 2, 108.5, q[0], { a: 'm', b: q[0] === 'promoter' }); x += q[1] + 4; });
    s += pa('M46 88c-10 -26 2 -50 38 -50s50 24 38 50z', 'c3', 2, 'l3') + tx(84, 60, 'RNA', { a: 'm', b: 1 }) + tx(84, 76, 'polymerase', { a: 'm', b: 1 });
    s += ar(130, 62, 208, 62, 'c3', 3) + tx(214, 66, 'reads the genes in one go');
    s += tx(153, 138, 'the switch: a repressor', M) + tx(153, 153, 'here blocks the way', M) + ln(153, 120, 153, 127, S, 1.2) + tx(8, 88, 'DNA', { c: S });
    return [420, 160, s];
  };

  F.conduction = function () {
    var s = '';
    s += pa('M150 34C120 16 82 36 84 78C86 122 130 156 176 184C214 150 240 122 236 76C234 36 190 18 170 42C164 40 156 38 150 34z', 'c6', 2, 'l6') + ln(162, 44, 162, 90, 'c6', 2) + pa('M88 88C120 84 200 84 236 84', 'c6', 2) + pa('M162 90C160 124 168 150 174 172', 'c6', 5);
    s += pa('M108 46C124 60 144 70 158 84', 'c5', 2.4, 'none', '5 4') + pa('M160 90C162 120 164 140 172 162M172 162C150 150 116 128 104 104M172 162C196 146 220 122 224 100', 'c5', 2.4);
    s += ci(106, 44, 8, 'c2', 'paper', 1.5) + ci(160, 86, 8, 'c1', 'paper', 1.5);
    s += tx(4, 16, 'SA node', { b: 1, c: 'c2' }) + tx(4, 31, '60 to 100', { z: 11.5 }) + tx(4, 45, 'a minute', { z: 11.5 }) + ln(62, 22, 98, 40, S, 1.2);
    s += tx(258, 60, 'AV node: next in line', { b: 1, c: 'c1' }) + tx(258, 75, '40 to 60 a minute', { z: 11.5 }) + ln(254, 60, 169, 84, S, 1.2);
    s += tx(258, 132, 'fibers in the ventricles') + tx(258, 147, '20 to 40 a minute', { z: 11.5 }) + ln(254, 130, 222, 116, S, 1.2);
    return [420, 188, s];
  };

  F.mrna = function () {
    var s = '', ex = [[70, 38], [150, 44], [236, 40]];
    s += pa('M300 4C326 40 326 140 300 180H4V4z', 'c4', 2, 'fill') + tx(12, 18, 'nucleus', { b: 1, c: 'c4' }) + tx(410, 18, 'cytosol', { a: 'e', b: 1, c: S });
    s += ln(44, 56, 290, 56, S, 2.4) + ex.map(function (q, k) { return bx(q[0], 46, q[1], 20, 'l1', 'c1', 1.6, 3) + tx(q[0] + q[1] / 2, 60, 'exon', { a: 'm', z: 11 }); }).join('') + tx(129, 78, 'intron', { a: 'm', z: 11, c: S }) + tx(215, 78, 'intron', { a: 'm', z: 11, c: S });
    s += tx(180, 34, 'the first copy', M) + ar(160, 86, 160, 106, 'soft', 2);
    s += ci(56, 128, 10, 'c2') + tx(56, 132, 'G', { a: 'm', b: 1, c: 'paper' }) + bx(68, 118, 38, 20, 'l1', 'c1', 1.6, 3) + bx(106, 118, 44, 20, 'l1', 'c1', 1.6, 3) + bx(150, 118, 40, 20, 'l1', 'c1', 1.6, 3) + tx(194, 133, 'AAAAAA', { b: 1, c: 'c3' });
    s += tx(56, 158, '5′ cap:', { a: 'm', c: 'c2', b: 1 }) + tx(56, 172, 'guanine', { a: 'm', c: 'c2' }) + tx(130, 158, 'introns cut out', M) + tx(222, 158, '3′ tail:', { a: 'm', c: 'c3', b: 1 }) + tx(222, 172, 'adenines', { a: 'm', c: 'c3' });
    s += ar(262, 128, 352, 128, 'c4', 3) + tx(364, 124, 'only the') + tx(364, 138, 'finished') + tx(364, 152, 'mRNA');
    return [420, 184, s];
  };

  F.respiration = function () {
    var s = bx(3, 3, 414, 166, 'fill', S, 1.6, 22) + tx(16, 22, 'cytosol', { b: 1, c: S });
    s += pa('M170 88C170 30 230 18 294 18S412 34 412 88S356 158 294 158S170 146 170 88z', 'c2', 2.4, 'l2') + pa('M182 88C182 40 232 28 294 28S400 44 400 88S352 148 294 148S182 136 182 88z', 'c2', 1.6, 'paper') + tx(292, 44, 'mitochondrion', { a: 'm', b: 1, c: 'c2' });
    s += bx(14, 54, 124, 60, 'l5', 'c5', 2.4, 8) + tx(76, 77, 'glycolysis', { a: 'm', b: 1 }) + tx(76, 97, 'glucose → 2 pyruvate', { a: 'm', z: 11 });
    s += ar(141, 84, 193, 84, 'ink', 2.2);
    [['pyruvate', 'decarboxylation', 196, 88], ['citric acid', 'cycle', 294, 66]].forEach(function (q) { s += bx(q[2], 62, q[3] + 0, 44, 'l1', 'c1', 1.5, 7) + tx(q[2] + q[3] / 2, 81, q[0], { a: 'm', z: 11 }) + tx(q[2] + q[3] / 2, 95, q[1], { a: 'm', z: 11 }); });
    s += ar(284, 84, 293, 84, 'ink', 1.6, { z: 6 }) + bx(222, 114, 142, 24, 'l1', 'c1', 1.5, 7) + tx(293, 130, 'oxidative phosphorylation', { a: 'm', z: 11 }) + qa(362, 86, 384, 104, 366, 122, 'ink', 1.6);
    return [420, 172, s];
  };

  F.nephron = function () {
    var s = '', T = function (d) { return pa(d, 'c5', 10) + pa(d, 'l5', 7); };
    s += T('M96 52C120 52 116 26 134 28S140 66 154 64S160 28 176 30S178 64 190 70V152C190 176 214 176 214 152V72C214 52 226 58 232 40S252 26 258 44S274 62 284 52H304');
    s += pa('M304 24V180', 'c3', 15) + pa('M304 24V180', 'l3', 11);
    s += pa('M98 40C82 18 46 24 46 52S82 86 98 64', 'c5', 3) + pa(smooth([[60, 50], [72, 38], [84, 46], [74, 54], [64, 62], [78, 66], [86, 56]]), 'c2', 5) + ar(16, 42, 50, 48, 'c2', 3.4) + ar(50, 58, 16, 66, 'c2', 3.4);
    s += tx(68, 98, 'glomerulus', { a: 'm', c: 'c2', b: 1 }) + tx(6, 14, 'Bowman’s capsule', { b: 1 }) + tx(150, 14, 'proximal tubule', { b: 1 }) + ln(60, 18, 64, 28, S, 1.2) + tx(178, 118, 'loop of', { a: 'e', b: 1 }) + tx(178, 133, 'Henle', { a: 'e', b: 1 }) + tx(256, 82, 'distal', { a: 'm', b: 1 }) + tx(256, 96, 'tubule', { a: 'm', b: 1 }) + tx(318, 110, 'collecting', { b: 1 }) + tx(318, 125, 'duct', { b: 1 });
    s += tx(318, 176, 'to the bladder', { c: S }) + ar(304, 150, 304, 176, 'c3', 2) + tx(18, 128, 'blood in and out', { z: 11, c: S });
    return [420, 186, s];
  };

  F.gastrula = function () {
    var s = '', dots = function (x, y, R, n, l, c, a0, a1) { return many(n, function (k) { var a = (a0 + (a1 - a0) * k / (a1 - a0 >= 360 ? n : n - 1)) * Math.PI / 180; return ci(x + R * Math.cos(a), y + R * Math.sin(a), 6.2, l, c, 1.3); }); };
    s += dots(76, 92, 50, 26, 'l1', 'c1', 0, 360) + tx(76, 96, 'hollow', M) + tx(76, 20, 'Blastula: one layer', { a: 'm', b: 1 });
    s += ar(144, 92, 184, 92, 'soft', 2.4) + tx(164, 82, 'folds in', { a: 'm', z: 11.5 });
    var X = 246;
    s += dots(X, 92, 54, 25, 'l1', 'c1', 104, 436) + dots(X, 92, 39, 15, 'l2', 'c2', 118, 422) + dots(X, 90, 23, 9, 'l5', 'c5', 112, 428) + tx(X, 20, 'Gastrula: three layers', { a: 'm', b: 1 });
    s += tx(314, 52, 'ectoderm', { b: 1, c: 'c1' }) + tx(314, 66, 'skin, nerves', { z: 11.5 }) + ln(311, 50, 297, 66, S, 1.2);
    s += tx(314, 92, 'mesoderm', { b: 1, c: 'c2' }) + tx(314, 106, 'muscle, bone', { z: 11.5 }) + ln(311, 90, 286, 90, S, 1.2);
    s += tx(314, 132, 'endoderm', { b: 1, c: 'c5' }) + tx(314, 146, 'lining of gut, lungs', { z: 11.5 }) + ln(311, 128, 266, 102, S, 1.2);
    s += tx(X, 172, 'the new gut opens here', { a: 'm', z: 11.5, c: S });
    return [420, 178, s];
  };

  F.valves = function () {
    var s = '';
    s += bx(110, 40, 92, 44, 'l1', 'c1', 1.8, 10) + bx(218, 40, 92, 44, 'l6', 'c6', 1.8, 10) + bx(110, 96, 92, 72, 'l1', 'c1', 3.6, 14) + bx(218, 96, 92, 72, 'l6', 'c6', 3.6, 14);
    s += tx(104, 58, 'right atrium', { a: 'e' }) + tx(316, 58, 'left atrium') + tx(156, 134, 'right', M) + tx(156, 149, 'ventricle', M) + tx(264, 134, 'left', M) + tx(264, 149, 'ventricle', M);
    /* shut: two flaps that meet */
    [134, 288].forEach(function (x) { s += bx(x - 15, 80, 30, 20, 'paper') + pa('M' + (x - 14) + ' 84l14 9l14 -9', 'c2', 3.6); });
    s += tx(100, 94, 'shut', { a: 'e', b: 1, c: 'c2' }) + tx(320, 94, 'shut', { b: 1, c: 'c2' });
    /* open: arrows out */
    s += ar(178, 112, 178, 12, 'c1', 7, { z: 14 }) + ar(244, 112, 244, 12, 'c6', 7, { z: 14 });
    s += tx(164, 16, 'pulmonary valve open', { a: 'e', b: 1, c: 'c3' }) + tx(164, 31, 'to the lungs', { a: 'e' }) + tx(258, 16, 'aortic valve open', { b: 1, c: 'c3' }) + tx(258, 31, 'to the body');
    s += ar(88, 150, 106, 150, S, 2.4) + ar(332, 150, 314, 150, S, 2.4) + tx(84, 154, 'squeeze', { a: 'e', c: S }) + tx(336, 154, 'squeeze', { c: S });
    return [420, 174, s];
  };

  F.chlorophyll = function () {
    var g = plot({ at: [44, 8, 340, 118], x: [400, 700], y: [0, 1.15], xt: [400, 500, 600, 700], xl: 'wavelength (nm)', yl: 'absorption' }), G = function (c, w, h) { return function (x) { return h * Math.exp(-Math.pow((x - c) / w, 2)); }; };
    var a = function (x) { return G(430, 16, 1)(x) + G(410, 14, 0.45)(x) + G(662, 13, 0.78)(x) + G(618, 16, 0.14)(x) + 0.02; }, b = function (x) { return G(453, 17, 1.05)(x) + G(430, 14, 0.25)(x) + G(642, 14, 0.42)(x) + G(596, 18, 0.09)(x) + 0.02; };
    var band = [[400, 440, '#6a3fd0'], [440, 490, '#2f6fe0'], [490, 565, '#2f9e44'], [565, 590, '#e0b400'], [590, 625, '#ee7a1a'], [625, 700, '#d42a2a']], s = g.s;
    band.forEach(function (q) { s += bx(g.X(q[0]), 127, g.X(q[1]) - g.X(q[0]), 8, q[2]); });
    s = s.replace(/y="140"/g, 'y="149"');
    s += g.f(a, 400, 700, 'c1', 2.6, null, 200) + g.f(b, 400, 700, 'c2', 2.6, null, 200);
    s += tx(g.X(472), 26, 'chlorophyll b', { c: 'c2', b: 1 }) + tx(g.X(636), 34, 'chlorophyll a', { a: 'e', c: 'c1', b: 1 }) + tx(g.X(548), 104, 'green: hardly absorbed', { a: 'm' });
    return [420, 170, s.replace('y="155" fill', 'y="164" fill')];
  };

  F.okazaki = function (arg) {
    var hel = arg === 'helicase', s = '';
    s += pa('M414 86H262C232 86 220 44 190 34H20', 'ink', 4) + pa('M414 96H262C232 96 220 138 190 148H20', 'ink', 4) + many(9, function (k) { return ln(284 + k * 15, 88, 284 + k * 15, 94, S, 2); });
    s += pa('M20 48H186C200 50 208 56 216 64', 'c3', 4) + K.head(221, 69, 0.75, 'c3', 10) + tx(24, 66, 'leading strand: one piece', { c: 'c3' });
    /* the pieces, each made away from the fork */
    [[190, 144], [134, 88], [78, 32]].forEach(function (q) { s += ln(q[0], 134, q[1] + 8, 134, 'c1', 4) + K.head(q[1], 134, Math.PI, 'c1', 10); });
    s += tx(24, 118, 'Okazaki fragments', { c: 'c1', b: 1 });
    [139, 83].forEach(function (x) { s += ci(x, 134, 8, hel ? 'fill' : 'l2', hel ? S : 'c2', 2); });
    s += tx(112, 172, 'DNA ligase joins the pieces', { a: 'm', b: !hel, c: hel ? S : 'c2' }) + pa('M112 160L86 144M116 160L137 144', S, 1.2);
    s += pa('M240 91l22 -20v40z', hel ? 'c2' : S, 2, hel ? 'l2' : 'fill') + tx(268, 130, 'helicase opens', { b: hel, c: hel ? 'c2' : S }) + tx(268, 145, 'the double helix', { b: hel, c: hel ? 'c2' : S }) + ln(266, 122, 256, 108, S, 1.2) + tx(330, 58, 'the fork moves', { a: 'm', z: 11.5 }) + ar(296, 68, 364, 68, S, 1.8);
    return [420, 180, s];
  };

  F.nondisjunction = function () {
    var s = '', ch = function (x, y, c) { return pa('M' + (x - 4) + ' ' + (y - 9) + 'l8 18M' + (x + 4) + ' ' + (y - 9) + 'l-8 18', c, 3.4); }, one = function (x, y, c) { return ln(x, y - 8, x, y + 8, c, 3.4); };
    s += ci(52, 90, 24, 'paper', 'ink', 1.8) + ch(43, 90, 'c1') + ch(61, 90, 'c2');
    s += ar(80, 80, 142, 56, S, 1.8) + ar(80, 100, 142, 134, S, 1.8) + tx(4, 18, 'meiosis I:', { b: 1, c: 'c2' }) + tx(4, 33, 'the pair stays together', { c: 'c2', z: 11.5 });
    s += ci(168, 48, 22, 'paper', 'ink', 1.8) + ch(159, 48, 'c1') + ch(177, 48, 'c2') + ci(168, 134, 22, 'paper', 'ink', 1.8) + tx(168, 138, 'none', { a: 'm', z: 11, c: S });
    [[24, 48, 2], [68, 48, 2], [112, 134, 0], [156, 134, 0]].forEach(function (q) { s += ar(192, q[1], 250, q[0], S, 1.8) + ci(270, q[0], 17, 'paper', 'ink', 1.8) + (q[2] ? one(264, q[0], 'c1') + one(276, q[0], 'c2') : ''); });
    s += tx(222, 95, 'meiosis II', { a: 'm', b: 1 });
    s += pa('M298 10h7v72h-7M298 98h7v72h-7', S, 1.4) + tx(312, 42, 'one too many', { b: 1 }) + tx(312, 57, 'in two cells') + tx(312, 130, 'one missing', { b: 1 }) + tx(312, 145, 'in two cells');
    return [420, 178, s];
  };

  F.sidechains = function () {
    var s = '', X = [54, 158, 262, 366], y = 40;
    X.forEach(function (x, k) { if (k) s += ln(x - 52, 8, x - 52, 160, 'grid', 1.2); });
    ['cysteine', 'glutamic acid', 'lysine', 'phenylalanine'].forEach(function (t, k) { s += tx(X[k], 16, t, { a: 'm', b: 1, c: k === 3 ? 'c3' : 'ink' }) + tx(X[k], y - 4, '|', { a: 'm', c: S }); });
    var z = function (x, pts, c) { return pa(poly(pts.map(function (p) { return [x + p[0], y + p[1]]; })), c || 'ink', 2); };
    s += z(X[0], [[0, 0], [14, 22]]) + ln(X[0] + 14, y + 22, X[0] + 14, y + 38) + tx(X[0] + 14, y + 52, 'SH', { a: 'm', b: 1, c: 'c5' });
    s += z(X[1], [[0, 0], [14, 22], [0, 44], [14, 66]]) + pa('M' + (X[1] + 13) + ' ' + (y + 69) + 'l-13 9M' + (X[1] + 11) + ' ' + (y + 65) + 'l-13 9', 'ink', 2) + tx(X[1] - 8, y + 88, 'O', { a: 'm', b: 1, c: 'c2' }) + ln(X[1] + 14, y + 66, X[1] + 26, y + 76) + tx(X[1] + 34, y + 88, 'O^−', { a: 'm', b: 1, c: 'c2' });
    s += z(X[2], [[0, 0], [14, 18], [0, 36], [14, 54], [0, 72]]) + tx(X[2] + 2, y + 88, 'NH_3^+', { a: 'm', b: 1, c: 'c1' });
    s += z(X[3], [[0, 0], [0, 22]], 'c3') + K.ring(X[3], y + 47, 25, 'c3');
    s += tx(X[0], 154, 'polar S–H', M) + tx(X[1], 154, 'negative charge', M) + tx(X[2], 154, 'positive charge', M) + tx(X[3], 146, 'only C and H:', { a: 'm', b: 1, c: 'c3' }) + tx(X[3], 160, 'fits the membrane', { a: 'm', z: 11.5, c: 'c3' });
    return [420, 166, s];
  };

  F.pleiotropy = function () {
    var s = ln(214, 6, 214, 158, 'grid', 1.2), n = function (x, y, w, t, l, c) { return bx(x - w / 2, y - 14, w, 28, l, c, 1.6, 8) + tx(x, y + 4.5, t, { a: 'm', z: 11.5 }); };
    s += tx(104, 16, 'Pleiotropic: one gene, many traits', { a: 'm', b: 1, z: 11.5 }) + [44, 82, 120, 150].slice(0, 3).map(function (y) { return ar(84, 82, 116, y, S, 1.8); }).join('') + n(48, 82, 72, 'sickle cell', 'l2', 'c2') + n(162, 44, 88, 'bent red cells', 'l1', 'c1') + n(162, 82, 88, 'anemia', 'l1', 'c1') + n(162, 120, 88, 'malaria: safer', 'l1', 'c1');
    s += tx(318, 16, 'Polygenic: many genes, one trait', { a: 'm', b: 1, z: 11.5 }) + [44, 82, 120].map(function (y) { return ar(292, y, 334, 82, S, 1.8); }).join('') + n(262, 44, 60, 'gene A', 'l2', 'c2') + n(262, 82, 60, 'gene B', 'l2', 'c2') + n(262, 120, 60, 'gene C', 'l2', 'c2') + n(372, 82, 74, 'height', 'l1', 'c1');
    return [420, 150, s];
  };

  F.cycle = function () {
    var g = plot({ at: [16, 6, 392, 116], x: [0, 28], y: [0, 1.1], grid: false }), G = function (c, w, h) { return function (x) { return h * Math.exp(-Math.pow((x - c) / w, 2)); }; }, s = '';
    s += bx(g.X(14), 6, g.X(28) - g.X(14), 116, 'l4') + g.s;
    s += g.f(function (x) { return 0.06 + G(12.6, 2.2, 0.62)(x) + G(21, 4, 0.36)(x); }, 0, 28, 'c5', 2, '5 4') + g.f(function (x) { return 0.05 + G(13.6, 0.9, 0.85)(x); }, 0, 28, 'c1', 2, '2 4', 200) + g.f(function (x) { return 0.04 + G(21.3, 3.3, 0.94)(x); }, 0, 28, 'c2', 3.2);
    s += tx(g.X(14.5), 20, 'progesterone', { b: 1, c: 'c2' }) + tx(g.X(10.6), 66, 'estrogen', { a: 'e', c: 'c5' }) + tx(g.X(12.6), 26, 'LH', { a: 'e', c: 'c1' });
    [[0, 5, 'menstruation', 'l6'], [5, 14, 'proliferative phase', 'l3'], [14, 28, 'secretory phase', 'l4']].forEach(function (q) { s += bx(g.X(q[0]), 124, g.X(q[1]) - g.X(q[0]), 20, q[3], 'paper', 1.5) + tx((g.X(q[0]) + g.X(q[1])) / 2, 138, q[2], { a: 'm', z: q[1] < 6 ? 10.5 : 12, b: q[0] === 14 }); });
    s += ln(g.X(14), 6, g.X(14), 150, 'ink', 1.6, '4 3') + tx(g.X(14), 162, 'ovulation, day 14', { a: 'm', z: 11.5 }) + tx(16, 162, 'day 0', { z: 11.5 }) + tx(408, 162, 'day 28', { a: 'e', z: 11.5 });
    return [420, 168, s];
  };

  /* ---------------------------------------------------------------- the second 50 questions */

  F.thermostat = function () {
    var s = bx(140, 72, 140, 40, 'l1', 'c1', 1.8, 8) + tx(210, 90, 'hypothalamus', { a: 'm', b: 1 }) + tx(210, 105, 'set point 37 °C', { a: 'm', z: 11.5 });
    s += bx(8, 8, 116, 40, 'l2', 'c2', 1.5, 6) + tx(66, 25, 'too warm', { a: 'm', b: 1 }) + tx(66, 40, 'above 37 °C', { a: 'm', z: 11.5 });
    s += bx(296, 8, 116, 40, 'l2', 'c2', 1.5, 6) + tx(354, 25, 'sweat, wide', M) + tx(354, 40, 'skin vessels', M);
    s += bx(8, 136, 116, 40, 'l4', 'c4', 1.5, 6) + tx(66, 153, 'too cold', { a: 'm', b: 1 }) + tx(66, 168, 'below 37 °C', { a: 'm', z: 11.5 });
    s += bx(296, 136, 116, 40, 'l4', 'c4', 1.5, 6) + tx(354, 153, 'shiver, narrow', M) + tx(354, 168, 'skin vessels', M);
    s += ar(104, 50, 150, 71, 'c2', 2) + ar(270, 71, 314, 50, 'c2', 2) + ar(104, 134, 150, 113, 'c4', 2) + ar(270, 113, 314, 134, 'c4', 2);
    s += qa(354, 50, 372, 72, 284, 86, 'c2', 1.6, { dash: '4 3' }) + qa(354, 134, 372, 112, 284, 98, 'c4', 1.6, { dash: '4 3' }) + tx(376, 82, 'cooler', { c: 'c2', z: 11.5 }) + tx(376, 110, 'warmer', { c: 'c4', z: 11.5 });
    return [420, 184, s];
  };

  F.fishheart = function () {
    var ch = function (x, y, w, h, l, c, t) { return bx(x, y, w, h, l, c, 2, 9) + tx(x + w / 2, y + h / 2 + 4, t, { a: 'm', z: 11 }); };
    var s = tx(95, 16, 'fish: 2 chambers', { a: 'm', b: 1 }) + tx(315, 16, 'mammal: 4 chambers', { a: 'm', b: 1 });
    s += ch(62, 78, 66, 26, 'l4', 'c4', 'atrium') + ch(62, 106, 66, 32, 'l4', 'c4', 'ventricle');
    s += bx(62, 28, 66, 20, 'fill', S, 1.5, 6) + tx(95, 42, 'gills', { a: 'm', z: 11.5 }) + bx(62, 164, 66, 20, 'fill', S, 1.5, 6) + tx(95, 178, 'body', { a: 'm', z: 11.5 });
    s += pa('M62 122H36V38H56', 'c4', 2.4) + K.head(62, 38, 0, 'c4', 8) + pa('M128 38H154V174H134', 'c2', 2.4) + K.head(128, 174, Math.PI, 'c2', 8) + ar(95, 163, 95, 140, 'c4', 2.4);
    s += ch(258, 74, 54, 26, 'l4', 'c4', 'atrium') + ch(258, 102, 54, 34, 'l4', 'c4', 'ventricle') + ch(316, 74, 54, 26, 'l2', 'c2', 'atrium') + ch(316, 102, 54, 34, 'l2', 'c2', 'ventricle');
    s += bx(281, 28, 66, 20, 'fill', S, 1.5, 6) + tx(314, 42, 'lungs', { a: 'm', z: 11.5 }) + bx(281, 164, 66, 20, 'fill', S, 1.5, 6) + tx(314, 178, 'body', { a: 'm', z: 11.5 });
    s += pa('M258 119H240V38H275', 'c4', 2.4) + K.head(281, 38, 0, 'c4', 8) + pa('M347 38H362V68', 'c2', 2.4) + K.head(362, 74, Math.PI / 2, 'c2', 8) + pa('M370 119H390V174H353', 'c2', 2.4) + K.head(347, 174, Math.PI, 'c2', 8) + pa('M281 174H226V87H252', 'c4', 2.4) + K.head(258, 87, 0, 'c4', 8);
    s += tx(160, 108, 'one loop', { c: S }) + tx(396, 60, 'two', { c: S, z: 11.5 }) + tx(396, 73, 'loops', { c: S, z: 11.5 });
    return [430, 190, s];
  };

  F.plasmid = function () {
    var s = '', loop = function (x, y, a0, a1) { return arc(x, y, 30, a0, a1, 'c1', 5); };
    s += loop(52, 70, 0, 359.9) + tx(52, 74, 'plasmid', { a: 'm', z: 11.5 });
    s += ar(94, 70, 128, 70, 'ink', 2) + tx(111, 60, 'cut', { a: 'm', z: 11.5 });
    s += loop(170, 70, 60, 330) + pa(K.arcd(170, 58, 48, 50, 5), 'c2', 5) + tx(170, 74, 'open', { a: 'm', z: 11.5 }) + tx(206, 14, 'gene', { b: 1, c: 'c2', a: 'm' });
    s += ar(232, 70, 262, 70, 'ink', 2) + tx(247, 60, 'join', { a: 'm', z: 11.5 });
    s += bx(276, 22, 138, 96, 'fill', S, 2, 44) + pa('M292 92c14 -14 26 8 40 -6s-2 -24 14 -28', 'c3', 3) + arc(376, 72, 17, 60, 360, 'c1', 4) + arc(376, 72, 17, 0, 60, 'c2', 4) + arc(312, 50, 13, 60, 360, 'c1', 4) + arc(312, 50, 13, 0, 60, 'c2', 4);
    s += tx(345, 138, 'E. coli', { a: 'm', i: 1 }) + tx(345, 154, 'its own DNA stays apart', { a: 'm', z: 11.5, c: 'c3' });
    s += tx(118, 138, 'the same enzyme cuts', M) + tx(118, 154, 'the loop and the gene', M);
    return [420, 162, s];
  };

  F.spindle = function () {
    var s = ov(210, 90, 196, 82, 'fill', S, 2), k, chr = function (x, y) { return pa('M' + (x - 5) + ' ' + (y - 9) + 'Q' + x + ' ' + y + ' ' + (x - 5) + ' ' + (y + 9), 'c2', 5) + pa('M' + (x + 5) + ' ' + (y - 9) + 'Q' + x + ' ' + y + ' ' + (x + 5) + ' ' + (y + 9), 'c4', 5); };
    [34, 62, 90, 118, 146].forEach(function (y, i) {
      if (i % 2) { s += pa('M56 90Q130 ' + (y - 2) + ' 204 ' + y, 'c1', 2) + pa('M364 90Q290 ' + (y - 2) + ' 216 ' + y, 'c1', 2) + chr(210, y); }
    });
    s += pa('M56 90Q210 0 364 90', 'c1', 2) + pa('M56 90Q210 180 364 90', 'c1', 2) + pa('M56 90H200M220 90H364', 'c1', 2) + chr(210, 90);
    [56, 364].forEach(function (x, i) { var d = i ? 1 : -1; s += bx(x - 6, 84, 12, 12, 'c3', null, 0, 2); for (k = -2; k <= 2; k++) s += ln(x + d * 8, 90 + k * 3, x + d * 24, 90 + k * 9, 'c1', 1.3); });
    s += tx(34, 122, 'centrosome', { c: 'c3', z: 12, b: 1 }) + tx(210, 26, 'microtubules', { a: 'm', b: 1, c: 'c1' }) + tx(238, 108, 'chromosomes', { c: 'c2', z: 12, b: 1, h: 'fill' });
    return [420, 178, s];
  };

  F.carbons = function () {
    var c = function (x, y, n, l, k) { return many(n, function (i) { return ci(x + i * 17, y, 8, l, k, 1.8) + tx(x + i * 17, y + 4, 'C', { a: 'm', z: 10.5, b: 1, c: k }); }); };
    var s = tx(66, 22, 'glucose', { a: 'm', b: 1 }) + c(24, 40, 6, 'l1', 'c1') + tx(66, 66, '6 carbons', M);
    s += ar(126, 40, 156, 40, 'ink', 2) + tx(212, 22, 'split in half', { a: 'm', b: 1 }) + c(178, 40, 3, 'l1', 'c1') + c(238, 40, 3, 'l1', 'c1');
    s += ar(292, 40, 320, 40, 'ink', 2) + tx(369, 12, '2 pyruvate', { a: 'm', b: 1 }) + c(352, 30, 3, 'l3', 'c3') + c(352, 52, 3, 'l3', 'c3') + tx(369, 78, '3 carbons each', M);
    s += tx(66, 108, 'costs', { a: 'm', c: S }) + tx(66, 126, '2 ATP', { a: 'm', b: 1, c: 'c2' }) + tx(300, 108, 'gives', { a: 'm', c: S }) + tx(300, 126, '4 ATP and 2 NADH', { a: 'm', b: 1, c: 'c3' });
    s += tx(210, 152, 'No carbon is lost: 6 = 3 + 3', M);
    return [420, 160, s];
  };

  F.tropism = function () {
    var s = bx(0, 118, 420, 62, 'l5'), k;
    s += pa('M150 104H290', 'c3', 22) + pa('M150 104H86Q44 104 42 40', 'c3', 14) + ov(28, 32, 20, 8, 'l3', 'c3', 2, -24) + ov(56, 30, 20, 8, 'l3', 'c3', 2, 24);
    s += pa('M290 104H330Q366 104 368 158', 'c6', 10);
    s += many(9, function (i) { return ci(98 + i * 9, 109.5, 2.6, 'c2'); }) + many(5, function (i) { return ci(296 + i * 8, 108, 2.4, 'c2'); });
    s += tx(362, 74, 'gravity', { a: 'm', c: S }) + ar(362, 79, 362, 97, S, 2);
    s += tx(82, 18, 'stem: the lower side grows faster,') + tx(82, 34, 'so it bends up');
    s += tx(352, 134, 'root: the lower side grows', { a: 'e' }) + tx(352, 150, 'more slowly, so it bends down', { a: 'e' });
    s += ci(116, 74, 3, 'c2') + tx(124, 78, 'auxin sinks to the lower side', { c: 'c2', z: 11.5 });
    return [420, 180, s];
  };

  F.zymogens = function () {
    var pill = function (x, y, w, t, l, c, on) { return bx(x, y, w, 26, l, c, on ? 2.2 : 1.4, 13, on ? null : '4 3') + tx(x + w / 2, y + 17.5, t, { a: 'm', b: on, z: 12 }); };
    var s = tx(52, 14, 'in the wall of', { a: 'm', c: S, z: 11.5 }) + tx(52, 28, 'the intestine', { a: 'm', c: S, z: 11.5 });
    s += pill(4, 36, 100, 'enterokinase', 'l2', 'c2', 1) + pill(140, 80, 104, 'trypsinogen', 'fill', S) + pill(304, 80, 104, 'trypsin', 'l1', 'c1', 1);
    s += ar(248, 93, 300, 93, 'c2', 2.4) + qa(104, 50, 270, 40, 274, 84, 'c2', 1.8, { dash: '4 3' }) + tx(236, 44, 'cuts', { c: 'c2', z: 11.5 });
    s += pill(140, 134, 128, 'other proenzymes', 'fill', S) + pill(328, 134, 80, 'active', 'l1', 'c1', 1) + ar(272, 147, 324, 147, 'c1', 2.4) + ar(350, 108, 300, 140, 'c1', 1.8, { dash: '4 3' }) + tx(338, 126, 'cuts', { c: 'c1', z: 11.5 });
    s += tx(4, 96, 'from the pancreas,', { z: 11.5, c: S }) + tx(4, 110, 'not active yet:', { z: 11.5, c: S });
    return [420, 168, s];
  };

  F.dihybrid = function () {
    var g = ['YR', 'Yr', 'yR', 'yr'], x0 = 40, y0 = 28, w = 48, h = 34, s = '', n = 0;
    g.forEach(function (a, i) { s += tx(x0 + w * i + w / 2, 20, a, { a: 'm', b: 1 }) + tx(x0 - 8, y0 + h * i + h / 2 + 4, a, { a: 'e', b: 1 }); });
    g.forEach(function (a, i) { g.forEach(function (b, j) {
      var yel = a[0] === 'Y' || b[0] === 'Y', rnd = a[1] === 'R' || b[1] === 'R', hit = yel && !rnd, X = x0 + w * j, Y = y0 + h * i, cx = X + w / 2, cy = Y + h / 2; n += hit;
      s += bx(X, Y, w, h, hit ? 'l2' : 'none', 'soft', 1);
      s += rnd ? ci(cx, cy, 9, yel ? 'c5' : 'c3') : pa(smooth(many(12, function (k) { var t = k * Math.PI / 6, d = k % 2 ? 6.5 : 10; return (cx + d * Math.cos(t)) + ',' + (cy + d * Math.sin(t)) + ';'; }).split(';').filter(Boolean).map(function (q) { return q.split(',').map(Number); }), 1), 'none', 0, yel ? 'c5' : 'c3');
    }); });
    s += bx(x0, y0, 4 * w, 4 * h, 'none', 'ink', 1.5);
    s += tx(252, 40, 'YyRr × YyRr', { b: 1 }) + ci(262, 62, 8, 'c5') + tx(278, 66, 'yellow, round: 9');
    var bump = function (x, y, c) { return pa(smooth(many(12, function (k) { var t = k * Math.PI / 6, d = k % 2 ? 5.5 : 9; return (x + d * Math.cos(t)) + ',' + (y + d * Math.sin(t)) + ';'; }).split(';').filter(Boolean).map(function (q) { return q.split(',').map(Number); }), 1), 'none', 0, c); };
    s += ci(262, 88, 8, 'c3') + tx(278, 92, 'green, round: 3') + bump(262, 114, 'c5') + tx(278, 118, 'yellow, wrinkled: ' + n, { b: 1, c: 'c2' }) + bump(262, 140, 'c3') + tx(278, 144, 'green, wrinkled: 1');
    return [420, 170, s];
  };

  F.transfer = function () {
    var cell = function (x, y, l, c, w) { return bx(x, y, w || 88, 40, l, c, 2, 20); }, s = '';
    [['transformation', 'loose DNA', 70], ['conjugation', 'contact needed', 210], ['transduction', 'a phage carries it', 350]].forEach(function (q, k) { s += tx(q[2], 16, q[0], { a: 'm', b: 1 }) + tx(q[2], 160, q[1], { a: 'm', c: k === 1 ? 'c2' : S, b: k === 1 }); });
    s += cell(26, 100, 'l1', 'c1') + pa('M34 40c10 -8 14 8 24 0s14 8 24 0', 'c2', 3.5) + ar(62, 52, 66, 98, 'c2', 2) + tx(92, 46, 'DNA', { c: 'c2', z: 11.5, b: 1 });
    s += cell(166, 34, 'l3', 'c3') + cell(166, 100, 'l1', 'c1') + pa('M210 74V100', 'c3', 9) + pa('M210 74V100', 'l3', 4) + arc(192, 54, 8, 0, 359.9, 'c2', 3.5) + arc(192, 120, 8, 0, 270, 'c2', 3.5) + ar(224, 76, 224, 99, 'c2', 2) + tx(232, 91, 'plasmid', { c: 'c2', z: 11.5, b: 1 });
    s += cell(306, 100, 'l1', 'c1') + pa('M350 32l11 7v13l-11 7l-11 -7v-13z', 'c4', 2, 'l4') + pa('M345 46h10', 'c2', 3) + ln(350, 60, 350, 82, 'c4', 3) + pa('M350 82l-12 -8l-6 24M350 82l12 -8l6 24', 'c4', 1.8) + ar(350, 88, 350, 114, 'c2', 2);
    s += ln(140, 26, 140, 148, 'grid', 1.5) + ln(280, 26, 280, 148, 'grid', 1.5);
    return [420, 168, s];
  };

  F.griffith = function () {
    var mouse = function (x, y, dead) { return ov(x, y, 21, 12, dead ? 'fill' : 'l3', dead ? S : 'c3', 1.8) + ci(x - 19, y - 4, 7.5, dead ? 'fill' : 'l3', dead ? S : 'c3', 1.8) + ci(x - 16, y - 12, 3.6, dead ? 'fill' : 'l3', dead ? S : 'c3', 1.5) + pa('M' + (x + 20) + ' ' + y + 'q12 -10 18 2', dead ? S : 'c3', 1.8) + (dead ? pa('M' + (x - 24) + ' ' + (y - 6) + 'l4 4m0 -4l-4 4', 'ink', 1.4) : ci(x - 21, y - 5, 1.5, 'ink')); };
    var bug = function (x, y, coat, cross) { return (coat ? ov(x, y, 14, 9, 'l2', 'c2', 1.4) : '') + ov(x, y, 8.5, 5, cross ? 'fill' : 'c1', cross ? S : null, 1.2) + (cross ? pa('M' + (x - 4) + ' ' + (y - 4) + 'l8 8m0 -8l-8 8', 'ink', 1.6) : ''); };
    var s = '';
    [['harmless, alive', 58], ['killer, killed by heat', 196], ['both together', 346]].forEach(function (q) { s += tx(q[1], 15, q[0], { a: 'm', b: 1, z: 12 }); });
    s += bug(40, 42) + bug(66, 38) + bug(56, 56) + bug(178, 42, 1, 1) + bug(212, 50, 1, 1);
    s += bug(316, 42) + bug(376, 46, 1, 1) + qa(358, 36, 344, 26, 328, 38, 'c2', 2) + tx(346, 58, 'DNA', { a: 'm', z: 11, b: 1, c: 'c2' });
    [58, 196, 346].forEach(function (x, k) { s += ar(x, 68, x, 88, 'ink', 1.8) + mouse(x, 108, k === 2) + tx(x, 142, k === 2 ? 'dies' : 'lives', { a: 'm', b: 1, c: k === 2 ? 'c2' : 'c3' }); });
    s += tx(210, 164, 'and living killers are found in it', { a: 'm', c: S });
    return [420, 172, s];
  };

  F.retina = function () {
    var g = plot({ at: [46, 14, 354, 118], x: [-60, 60], y: [0, 185], xt: [-60, -40, -20, 0, 20, 40, 60], yt: [0, 50, 100, 150], xl: 'degrees from the centre of the view', yl: 'thousand per mm^2', yw: 32 });
    var cone = function (x) { return 4 + 146 * Math.exp(-Math.abs(x) / 1.7); }, rod = function (x) { var a = Math.abs(x); return a < 0.6 ? 0 : 155 * (1 - Math.exp(-a / 7)) * Math.exp(-Math.pow(Math.max(0, a - 18) / 48, 2)); };
    var s = g.s + bx(g.X(12), 14, g.X(18) - g.X(12), 118, 'paper') + g.f(rod, -60, 12, 'c4', 2.2) + g.f(rod, 18, 60, 'c4', 2.2) + g.f(cone, -60, 12, 'c2', 2.6, null, 220) + g.f(cone, 18, 60, 'c2', 2.6);
    s += pa('M' + g.X(12) + ' 14V132M' + g.X(18) + ' 14V132', S, 1, 'none', '3 3') + tx(g.X(20), 26, 'blind spot: none', { h: 1 }) + tx(g.X(0), 26, 'fovea: cones', { a: 'm', b: 1, c: 'c2', h: 1 }) + tx(g.X(-52), 48, 'rods', { b: 1, c: 'c4', h: 1 });
    return [420, 166, s];
  };

  F.xylem = function () {
    var s = bx(0, 142, 420, 40, 'l5'), k;
    s += bx(150, 26, 44, 128, 'l3', 'c3', 2) + bx(162, 26, 20, 128, 'l1', 'c1', 1.5);
    for (k = 0; k < 9; k++) { s += ci(172, 36 + k * 13.5, 4.6, 'c1') + (k < 8 ? ln(172, 41 + k * 13.5, 172, 45 + k * 13.5, 'paper', 1.6) : ''); }
    s += pa('M182 34C216 2 268 6 292 30C260 52 214 50 182 34Z', 'c3', 2, 'l3') + pa('M182 34Q240 26 286 30', 'c1', 2) + ar(256, 14, 268, 2, 'c1', 1.8) + ar(276, 20, 292, 6, 'c1', 1.8);
    s += pa('M172 154q-10 14 -30 16M172 154q8 14 28 18', 'c1', 3);
    s += tx(302, 18, 'water evaporates', { b: 1 }) + tx(302, 34, 'from the leaf: a pull');
    s += tx(206, 86, 'the molecules hold on to each') + tx(206, 102, 'other: hydrogen bonds (cohesion)');
    s += tx(140, 86, 'xylem', { a: 'e', b: 1, c: 'c1' }) + ln(143, 82, 160, 82, S, 1.2) + ar(120, 130, 120, 100, 'c1', 2.6) + tx(226, 166, 'water comes in at the root');
    return [420, 182, s];
  };

  F.krebs = function () {
    var node = function (x, y, n, t, c, l) { return ci(x, y, 17, l, c, 2) + tx(x, y + 5, n + 'C', { a: 'm', b: 1 }) + (t ? tx(t[0], t[1], t[2], { a: t[3], z: 12 }) : ''); };
    var cx = 210, cy = 108, R = 58, at = function (d) { d = d * Math.PI / 180; return [cx + R * Math.cos(d), cy - R * Math.sin(d)]; };
    var s = arc(cx, cy, R, 70, 48, 'ink', 2, { head: 1 }) + arc(cx, cy, R, 12, -20, 'ink', 2, { head: 1 }) + arc(cx, cy, R, -52, -110, 'ink', 2, { head: 1 }) + arc(cx, cy, R, 220, 112, 'ink', 2, { head: 1 });
    var A = at(92), B = at(30), C = at(-36), D = at(-128);
    s += node(A[0], A[1], 4, [A[0] - 26, 50, 'oxaloacetate', 'e'], 'c1', 'l1') + node(B[0], B[1], 6, [B[0] + 24, B[1] + 4, 'citrate'], 'c2', 'l2') + node(C[0], C[1], 5, null, 'c3', 'l3') + node(D[0], D[1], 4, null, 'c1', 'l1');
    s += tx(A[0] + 58, 16, 'acetyl-CoA', { z: 12, b: 1 }) + tx(A[0] + 134, 16, '2C', { b: 1, c: 'c4' }) + qa(A[0] + 54, 14, A[0] + 32, 20, A[0] + 32, 52, 'c4', 2);
    var P = at(-4), Q = at(-80); s += qa(P[0], P[1], P[0] + 24, P[1] + 2, P[0] + 44, P[1] + 14, 'c2', 2) + tx(P[0] + 48, P[1] + 20, 'CO_2', { b: 1, c: 'c2' }) + qa(Q[0], Q[1], Q[0] + 12, Q[1] + 16, Q[0] + 52, Q[1] + 14, 'c2', 2) + tx(Q[0] + 57, Q[1] + 18, 'CO_2', { b: 1, c: 'c2' });
    s += tx(70, 126, 'the rest of the turn', { a: 'm', c: S, z: 11.5 }) + tx(70, 140, 'keeps its 4 carbons', { a: 'm', c: S, z: 11.5 });
    return [420, 192, s];
  };

  F.denature = function () {
    var a = [[34, 62], [60, 36], [88, 52], [78, 82], [50, 96], [64, 122], [98, 112], [116, 84], [106, 52], [128, 34], [146, 62], [138, 98], [122, 128]], b = [[262, 60], [284, 44], [306, 62], [326, 84], [348, 70], [366, 48], [390, 60], [402, 88], [386, 112], [358, 116], [332, 126], [304, 114], [276, 122]];
    var s = pa(smooth(a), 'c1', 7) + pa(smooth(b), 'c1', 7), d = [[78, 82, 106, 52], [64, 122, 50, 96], [98, 112, 138, 98], [60, 36, 88, 52], [128, 34, 146, 62]];
    d.forEach(function (q) { s += ln(q[0], q[1], q[2], q[3], 'c2', 2, '3 3'); });
    [a, b].forEach(function (p) { p.forEach(function (q) { s += ci(q[0], q[1], 6.5, 'l1', 'c1', 1.6); }); });
    s += ar(172, 84, 236, 84, 'ink', 2.4) + tx(204, 60, 'heat, acid', M) + tx(204, 75, 'or salt', M);
    s += tx(90, 16, 'folded: it works', { a: 'm', b: 1 }) + tx(332, 16, 'unfolded: it does not', { a: 'm', b: 1 }) + ln(20, 156, 44, 156, 'c2', 2, '3 3') + tx(50, 160, 'weak bonds between parts') + ln(232, 156, 256, 156, 'c1', 7) + tx(264, 160, 'peptide bonds stay');
    return [420, 168, s];
  };

  F.lytic = function () {
    var cell = function (x, y, w) { return bx(x, y, w || 84, 44, 'l1', 'c1', 2, 22); }, ph = function (x, y, k) { k = k || 1; return pa('M' + x + ' ' + (y - 7 * k) + 'l' + 6 * k + ' ' + 3.5 * k + 'v' + 7 * k + 'l' + -6 * k + ' ' + 3.5 * k + 'l' + -6 * k + ' ' + -3.5 * k + 'v' + -7 * k + 'z', 'c2', 1.5, 'l2') + ln(x, y + 7 * k, x, y + 14 * k, 'c2', 1.8); };
    var s = cell(8, 68) + ph(50, 48, 1.1) + pa('M24 92q8 -10 16 0t16 0t16 0', 'c3', 3.4) + tx(50, 130, 'the phage puts in', { a: 'm', z: 11.5 }) + tx(50, 144, 'its DNA', { a: 'm', z: 11.5 });
    s += ar(98, 82, 130, 48, 'c2', 2.2) + ar(98, 98, 130, 130, 'c4', 2.2);
    s += cell(140, 22) + ph(160, 42, 0.9) + ph(181, 38, 0.9) + ph(203, 42, 0.9) + ar(230, 44, 262, 44, 'c2', 2.2) + pa('M274 22q10 8 4 16t8 16M346 24q-12 10 -4 20t-8 18', 'c1', 2) + ph(296, 34) + ph(318, 46) + ph(362, 36) + ph(270, 54) + tx(382, 38, 'lytic:', { b: 1, c: 'c2' }) + tx(382, 53, 'it bursts', { z: 11.5 });
    s += cell(140, 108) + pa('M156 130q8 -10 16 0', 'c3', 3.4) + pa('M172 130q8 10 16 0', 'c2', 3.4) + pa('M188 130q8 -10 16 0', 'c3', 3.4) + ar(230, 130, 262, 130, 'c4', 2.2) + cell(272, 88, 74) + cell(272, 136, 74);
    [110, 158].forEach(function (y) { s += pa('M286 ' + y + 'q8 -9 15 0', 'c3', 3.4) + pa('M301 ' + y + 'q8 9 15 0', 'c2', 3.4) + pa('M316 ' + y + 'q8 -9 15 0', 'c3', 3.4); });
    s += tx(356, 128, 'lysogenic:', { b: 1, c: 'c4' }) + tx(356, 143, 'it hides and', { z: 11.5 }) + tx(356, 157, 'is copied', { z: 11.5 });
    return [436, 184, s];
  };

  F.logistic = function () {
    var g = plot({ at: [40, 10, 340, 136], x: [0, 10], y: [0, 160], xl: 'time', yl: 'population' }), K0 = 100, N0 = 4, q = 0.95;
    var s = g.s + ln(40, g.Y(K0), 380, g.Y(K0), 'c2', 1.8, '6 4') + tx(384, g.Y(K0) + 5, 'K', { b: 1, c: 'c2' });
    s += g.f(function (t) { return N0 * Math.exp(q * t); }, 0, Math.log(158 / N0) / q, 'c4', 2.4, '5 4') + g.f(function (t) { return K0 / (1 + (K0 / N0 - 1) * Math.exp(-q * t)); }, 0, 10, 'c1', 3);
    s += tx(g.X(4) + 6, 22, 'exponential: nothing runs out', { c: 'c4' }) + tx(g.X(5.4), g.Y(K0) - 8, 'carrying capacity', { b: 1, c: 'c2', h: 1 }) + tx(g.X(4.6), g.Y(48), 'logistic: food and space run short', { c: 'c1', z: 12, h: 1 });
    return [420, 168, s];
  };

  F.chordate = function () {
    var s = pa('M20 92C60 56 130 50 210 58C300 66 350 80 408 66C360 100 300 122 210 128C130 132 60 124 20 92Z', 'soft', 2, 'fill');
    s += pa('M58 78C120 64 200 68 330 82', 'c4', 6) + pa('M64 90C130 78 210 82 344 88', 'c2', 7) + pa('M36 98C90 108 190 118 296 104', 'c5', 6);
    s += many(4, function (k) { return ln(66 + k * 13, 98, 62 + k * 13, 116, 'c1', 3.4); });
    s += tx(150, 24, 'nerve cord, on the back', { b: 1, c: 'c4', a: 'm' }) + ln(150, 29, 160, 66, S, 1.2);
    s += tx(300, 40, 'notochord', { b: 1, c: 'c2', a: 'm' }) + ln(296, 45, 270, 82, S, 1.2);
    s += tx(76, 154, 'slits in the throat', { b: 1, c: 'c1', a: 'm' }) + ln(80, 142, 82, 118, S, 1.2);
    s += tx(416, 128, 'a tail behind the anus', { b: 1, c: 'c3', a: 'e' }) + ln(366, 116, 368, 90, S, 1.2) + ci(296, 104, 3.5, 'ink') + tx(222, 154, 'gut', { c: S, a: 'm' }) + ln(222, 142, 220, 114, S, 1.2) + tx(274, 146, 'anus', { c: S, a: 'm' }) + ln(278, 134, 294, 108, S, 1.2);
    return [420, 164, s];
  };

  F.restpump = function () {
    var s = tx(6, 16, 'outside', { c: S }) + tx(6, 170, 'inside: −70 mV', { c: S }) + bx(0, 74, 420, 34, 'l5'), k, na = function (x, y) { return ci(x, y, 8, 'l2', 'c2', 1.6) + tx(x, y + 3.8, 'Na', { a: 'm', z: 9.5, b: 1, c: 'c2' }); }, ka = function (x, y) { return ci(x, y, 8, 'l4', 'c4', 1.6) + tx(x, y + 4, 'K', { a: 'm', z: 10.5, b: 1, c: 'c4' }); };
    [[70, 'c2', 'l2', 'Na^+ gate'], [180, 'c4', 'l4', 'K^+ gate']].forEach(function (q) { s += bx(q[0] - 21, 66, 18, 50, q[2], q[1], 2, 7) + bx(q[0] + 3, 66, 18, 50, q[2], q[1], 2, 7) + bx(q[0] - 8, 104, 16, 9, q[1], null, 0, 3) + tx(q[0], 133, q[3], { a: 'm' }) + tx(q[0], 148, 'shut', { a: 'm', b: 1 }); });
    s += pa('M296 70q26 -12 52 0v44q-26 12 -52 0z', 'c3', 2.2, 'l3') + tx(322, 96, 'pump', { a: 'm', b: 1 });
    s += ar(308, 66, 308, 34, 'c2', 2.4) + ar(336, 34, 336, 64, 'c4', 2.4) + na(290, 26) + na(308, 20) + na(290, 46) + ka(354, 30) + ka(354, 50) + ar(336, 118, 336, 138, 'c4', 2.4) + ar(308, 140, 308, 120, 'c2', 2.4);
    s += tx(364, 90, 'always', { b: 1, c: 'c3' }) + tx(364, 105, 'working', { b: 1, c: 'c3' }) + tx(322, 158, '3 Na^+ out, 2 K^+ in, for 1 ATP', { a: 'm', z: 12 });
    s += na(40, 36) + na(98, 44) + na(150, 32) + na(212, 42) + ka(120, 164) + ka(158, 170) + ka(212, 164);
    return [420, 180, s];
  };

  F.gzero = function () {
    var cx = 150, cy = 92, R = 58, s = '', P = [['G_1', 90, -60, 'c1', 'grows'], ['S', -60, -170, 'c3', 'copies DNA'], ['G_2', 190, 125, 'c4', 'checks'], ['M', 125, 90, 'c2', 'divides']];
    P.forEach(function (q) { s += arc(cx, cy, R, q[1], q[2], q[3], 17).replace(/stroke-linecap="round"/g, 'stroke-linecap="butt"'); });
    var at = function (d, r2) { d = d * Math.PI / 180; return [cx + r2 * Math.cos(d), cy - r2 * Math.sin(d)]; }, a;
    a = at(15, 0.0001 + R - 30); s += tx(a[0] + 2, a[1] + 4, 'G_1', { a: 'm', b: 1, c: 'c1' }); a = at(-115, 32); s += tx(a[0], a[1] + 4, 'S', { a: 'm', b: 1, c: 'c3' }); a = at(158, 30); s += tx(a[0], a[1] + 4, 'G_2', { a: 'm', b: 1, c: 'c4' }); a = at(107, 34); s += tx(a[0], a[1] + 4, 'M', { a: 'm', b: 1, c: 'c2' });
    s += arc(cx, cy, 84, 65, 25, S, 1.6, { head: 1 });
    a = at(-50, 48); var b = at(-50, 72); s += ln(a[0], a[1], b[0], b[1], 'ink', 4) + tx(b[0] + 6, b[1] + 16, 'G_1 checkpoint', { b: 1 });
    s += qa(212, 84, 246, 76, 280, 78, 'c5', 2.6) + bx(284, 56, 124, 44, 'l5', 'c5', 2, 20) + tx(346, 75, 'G_0', { a: 'm', b: 1, z: 15 }) + tx(346, 92, 'at rest', M) + tx(350, 118, 'most nerve and', { a: 'm', c: S, z: 11.5 }) + tx(350, 132, 'muscle cells, for life', { a: 'm', c: S, z: 11.5 });
    return [420, 180, s];
  };

  F.monohybrid = function () {
    var s = '', g = ['A', 'a'], x0 = 60, y0 = 34, w = 62;
    g.forEach(function (a, i) { s += tx(x0 + w * i + w / 2, 26, a, { a: 'm', b: 1, z: 15 }) + tx(x0 - 14, y0 + w * i + w / 2 + 5, a, { a: 'm', b: 1, z: 15 }); g.forEach(function (b, j) { var t = [a, b].sort().join(''), pure = a === b; s += bx(x0 + w * j, y0 + w * i, w, w, pure ? 'l3' : 'none', 'ink', 1.5) + tx(x0 + w * j + w / 2, y0 + w * i + w / 2 + 6, t, { a: 'm', b: pure, z: 18, c: pure ? 'c3' : 'ink' }); }); });
    s += tx(212, 60, 'AA and aa: two alleles alike,', { c: 'c3', b: 1 }) + tx(212, 77, 'so they breed true') + tx(212, 112, 'Aa: two different alleles,') + tx(212, 129, 'so it does not') + tx(212, 154, '2 of 4 boxes = 50%', { b: 1 });
    return [420, 166, s];
  };

  F.chemiosmosis = function () {
    var s = bx(0, 78, 420, 30, 'l5') + tx(6, 16, 'between the two membranes', { c: S, z: 11.5 }) + tx(6, 170, 'inside: the matrix', { c: S, z: 11.5 }), h = function (x, y) { return ci(x, y, 8.5, 'l2', 'c2', 1.6) + tx(x, y + 4, 'H^+', { a: 'm', z: 10, b: 1, c: 'c2' }); };
    [40, 100, 160].forEach(function (x) { s += bx(x, 70, 36, 46, 'l1', 'c1', 2, 9) + ar(x + 18, 134, x + 18, 52, 'c2', 2.2); });
    s += pa('M24 128Q110 146 186 126', 'c4', 2, 'none', '5 4') + tx(188, 128, 'electrons go', { z: 11.5, c: 'c4' }) + tx(188, 141, 'down the chain', { z: 11.5, c: 'c4' });
    s += bx(284, 70, 38, 46, 'l3', 'c3', 2, 6) + ov(303, 134, 27, 18, 'l3', 'c3', 2) + ar(303, 40, 303, 112, 'c2', 2.6) + tx(334, 92, 'ATP synthase', { b: 1, c: 'c3' });
    [[36, 38], [84, 34], [126, 42], [146, 26], [196, 36], [226, 50], [240, 26], [272, 40], [330, 34], [352, 52], [216, 24]].forEach(function (q) { s += h(q[0], q[1]); });
    s += h(66, 152) + h(250, 164) + tx(338, 140, 'ADP → ATP', { b: 1 });
    return [420, 178, s];
  };

  F.rumen = function () {
    var s = '', n = [['rumen', 150, 'l3', 'c3', 'microbes digest cellulose'], ['reticulum', 12, 'l5', 'c5', 'sends the cud back up'], ['omasum', 15, 'l4', 'c4', 'takes out water'], ['abomasum', 14, 'l2', 'c2', 'the true stomach: acid and enzymes']], y = 34;
    s += tx(100, 18, 'litres in a grown cow', { c: S, z: 11.5 });
    n.forEach(function (q, k) { var w = 0.8 * q[1]; s += tx(90, y + 16, (k + 1) + '. ' + q[0], { a: 'e', b: k === 0 }) + bx(100, y, w, 24, q[2], q[3], 1.8, 4) + tx(100 + w + 6, y + 16, String(q[1]), { b: 1 }) + tx(100 + w + (k ? 30 : 34), y + 16, q[4].split(': ')[0], { z: 12 }) ; if (q[4].indexOf(': ') > 0) s += tx(100 + w + 30, y + 31, q[4].split(': ')[1], { z: 11.5, c: S }); y += 34; });
    return [436, 178, s];
  };

  F.gelfilt = function () {
    var s = bx(120, 14, 96, 150, 'none', 'soft', 2, 6), beads = [[142, 44], [180, 38], [160, 72], [196, 76], [140, 104], [176, 108], [198, 136], [150, 140]];
    beads.forEach(function (q) { s += ci(q[0], q[1], 14, 'l5', 'c5', 1.6) + pa('M' + (q[0] - 14) + ' ' + q[1] + 'h9M' + (q[0] + 14) + ' ' + q[1] + 'h-9M' + q[0] + ' ' + (q[1] - 14) + 'v9M' + q[0] + ' ' + (q[1] + 14) + 'v-9', 'paper', 4); });
    [[142, 44], [160, 72], [176, 108]].forEach(function (q) { s += ci(q[0] + 9, q[1], 3.2, 'c1') + ci(q[0], q[1] - 9, 3.2, 'c1'); });
    s += pa('M128 24L126 60L124 84L158 90L160 122L172 128L172 160', 'c2', 2, 'none', '5 4') + ci(172, 152, 9, 'l2', 'c2', 2) ;
    s += tx(108, 60, 'small proteins:', { a: 'e', b: 1, c: 'c1' }) + tx(108, 76, 'into the pores,', { a: 'e' }) + tx(108, 91, 'so they come', { a: 'e' }) + tx(108, 106, 'out late', { a: 'e' });
    var g = plot({ at: [262, 34, 150, 96], x: [0, 10], y: [0, 1.1], xl: 'time', yl: '' }), pk = function (m) { return function (t) { return Math.exp(-Math.pow((t - m) / 0.75, 2)); }; };
    s += g.s + g.f(pk(3), 0.6, 5.4, 'c2', 2.6) + g.f(pk(7), 4.6, 9.4, 'c1', 2.6) + tx(g.X(3), 28, 'large', { a: 'm', b: 1, c: 'c2' }) + tx(g.X(7), 28, 'small', { a: 'm', b: 1, c: 'c1' }) + tx(337, 162, 'what comes out, and when', { a: 'm', c: S, z: 11.5 });
    return [420, 172, s];
  };

  F.crispr = function () {
    var s = pa('M96 26C150 -2 268 -2 320 30C352 56 344 124 300 142C240 164 160 162 112 136C70 112 62 50 96 26Z', 'c1', 2, 'l1'), k, x;
    s += tx(210, 26, 'Cas9', { a: 'm', b: 1, c: 'c1', z: 14 });
    s += pa('M4 96H130C150 96 150 116 168 116H262C280 116 280 96 298 96H416', 'c3', 4) + pa('M4 84H130C150 84 150 54 168 54H262C280 54 280 84 298 84H416', 'c3', 4);
    for (x = 12; x < 130; x += 12) s += ln(x, 86, x, 94, 'c3', 1.6); for (x = 304; x < 416; x += 12) s += ln(x, 86, x, 94, 'c3', 1.6);
    s += pa('M172 98H262C284 100 272 134 252 134H214', 'c2', 4); for (x = 176; x < 262; x += 12) s += ln(x, 101, x, 113, 'c2', 1.8);
    s += tx(210, 90, 'guide RNA', { a: 'm', b: 1, c: 'c2' });
    s += pa('M238 38l-6 14h9l-6 14', 'ink', 2.6) + pa('M238 108l-6 9h9l-6 14', 'ink', 2.6) + tx(252, 44, 'cut', { b: 1 }) + tx(196, 133, 'cut', { b: 1 });
    s += tx(4, 74, 'the cell’s DNA', { c: 'c3', b: 1, z: 12 }) + tx(210, 178, 'the guide pairs with one strand only where the letters match', { a: 'm', z: 11.5, c: S });
    return [420, 184, s];
  };

  F.epithelia = function () {
    var s = '', k;
    s += tx(70, 16, 'squamous', { a: 'm', b: 1 }) + tx(210, 16, 'cuboidal', { a: 'm', b: 1 }) + tx(350, 16, 'columnar', { a: 'm', b: 1 });
    for (k = 0; k < 3; k++) s += pa('M' + (13 + k * 38) + ' 110q0 -10 19 -10t19 10z', 'c1', 1.8, 'l1') + ov(32 + k * 38, 105, 6, 2.8, 'c1');
    for (k = 0; k < 4; k++) s += bx(154 + k * 28, 82, 28, 28, 'l3', 'c3', 1.8, 2) + ci(168 + k * 28, 97, 6, 'c3');
    for (k = 0; k < 6; k++) s += bx(296 + k * 18, 44, 18, 66, 'l2', 'c2', 1.8, 2) + ov(305 + k * 18, 94, 4.2, 7, 'c2');
    [[13, 114], [154, 112], [296, 108]].forEach(function (q) { s += ln(q[0], 113, q[0] + q[1], 113, 'soft', 3.4); });
    s += tx(70, 134, 'flat: things pass', M) + tx(70, 149, 'through easily', M) + tx(70, 166, 'air sacs of the lung', { a: 'm', c: S, z: 11.5 }) + tx(210, 134, 'cubes: they', M) + tx(210, 149, 'release and take up', M) + tx(210, 166, 'kidney tubes', { a: 'm', c: S, z: 11.5 }) + tx(350, 134, 'columns: they take', M) + tx(350, 149, 'up and protect', M) + tx(350, 166, 'intestine', { a: 'm', c: S, z: 11.5 });
    return [420, 172, s];
  };

  F.opsonin = function () {
    var s = pa('M20 20C110 -8 196 24 206 62C176 64 160 78 162 98C166 118 186 128 210 126C196 168 100 186 20 158Z', 'c4', 2.4, 'l4') + ci(76, 92, 24, 'c4') + tx(76, 146, 'phagocyte', { a: 'm', b: 1 });
    s += bx(222, 72, 92, 44, 'l2', 'c2', 2, 22) + tx(268, 98, 'bacterium', { a: 'm', b: 1 });
    var ab = function (x, y, g) { return el('g', { transform: 'translate(' + x + ' ' + y + ') rotate(' + g + ')' }, ln(0, 0, 0, -15, 'c1', 4) + ln(0, 0, -8, 11, 'c1', 4) + ln(0, 0, 8, 11, 'c1', 4)); };
    s += ab(205, 84, -82) + ab(205, 106, -98) + ab(240, 57, -8) + ab(282, 56, 4) + ab(330, 94, 90) + ab(262, 131, 180) + ab(300, 130, 172);
    s += pa('M168 76q12 2 14 8t-14 6M168 98q12 2 14 8t-14 6', 'c4', 3);
    s += tx(346, 60, 'antibodies', { b: 1, c: 'c1', a: 'm' }) + tx(362, 128, 'the tips hold', { a: 'm', z: 11.5 }) + tx(362, 142, 'the bacterium', { a: 'm', z: 11.5 }) + tx(214, 26, 'a receptor holds the stem', { z: 11.5 }) + ln(222, 30, 182, 78, S, 1.2);
    return [420, 176, s];
  };

  F.allosteric = function () {
    /* the active site is the notch on top, the second site the notch below */
    var e = function (x, top) { return pa('M' + (x + 12) + ' 56H' + (x + 38) + top + 'H' + (x + 118) + 'q12 0 12 12v52q0 12 -12 12H' + (x + 108) + 'v-20h-22v20H' + (x + 12) + 'q-12 0 -12 -12v-52q0 -12 12 -12z', 'c1', 2.2, 'l1'); };
    var s = e(16, 'v24h28v-24') + bx(56, 34, 24, 44, 'c3', null, 0, 1) + tx(68, 26, 'the substrate fits', { a: 'm', c: 'c3', b: 1 }) + tx(74, 100, 'active', { a: 'm', b: 1 }) + tx(113, 152, 'a second site, empty', { a: 'm', c: S }) ;
    s += ar(166, 94, 236, 94, 'ink', 2.4) + tx(201, 70, 'a regulator', M) + tx(201, 85, 'binds', M);
    s += e(256, 'l14 24l14 -24') + bx(296, 8, 24, 44, 'c3', null, 0, 1) + pa('M328 24l12 12m0 -12l-12 12', 'c2', 3) + tx(348, 35, 'no longer fits', { c: 'c3', b: 1 }) + tx(314, 104, 'changed', { a: 'm', b: 1 });
    s += bx(344, 113, 18, 34, 'c2', null, 0, 2) + tx(353, 162, 'the regulator, at its own site', { a: 'm', c: 'c2', b: 1, z: 12 });
    return [440, 170, s];
  };
})(Figs.F, Figs.k);
