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
    if (arg === 'primer') s += [[190, 176], [134, 120], [78, 64]].map(function (q) { return ln(q[0], 134, q[1], 134, 'c6', 7); }).join('') + ln(22, 48, 36, 48, 'c6', 7) + tx(148, 118, 'primer', { b: 1, c: 'c6' }) + ln(172, 122, 182, 130, 'c6', 1.4);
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

  /* tall T over short t, green G over yellow g: a pea plant in every box of TtGg x TtGg */
  function tallyellow() {
    var g = ['TG', 'Tg', 'tG', 'tg'], x0 = 40, y0 = 28, w = 48, h = 34, s = '';
    var plant = function (x, y, tall, c) { var H = tall ? 25 : 12; return ln(x, y, x, y - H, 'ink', 2) + ov(x - 5, y - H * 0.5, 5, 2.6, 'ink') + ov(x + 5, y - H * 0.75, 5, 2.6, 'ink') + ci(x, y - H, 5, c, 'ink', 1); };
    g.forEach(function (a, i) { s += tx(x0 + w * i + w / 2, 20, a, { a: 'm', b: 1 }) + tx(x0 - 8, y0 + h * i + h / 2 + 4, a, { a: 'e', b: 1 }); });
    g.forEach(function (a, i) { g.forEach(function (b, j) { var tall = a[0] === 'T' || b[0] === 'T', green = a[1] === 'G' || b[1] === 'G', hit = tall && !green; s += bx(x0 + w * j, y0 + h * i, w, h, hit ? 'l2' : 'none', 'soft', 1) + plant(x0 + w * j + w / 2, y0 + h * i + h - 2, tall, green ? 'c3' : 'c5'); }); });
    s += bx(x0, y0, 4 * w, 4 * h, 'none', 'ink', 1.5) + tx(252, 34, 'TtGg × TtGg', { b: 1 });
    [['tall, green: 9', 1, 'c3'], ['short, green: 3', 0, 'c3'], ['tall, yellow: 3', 1, 'c5'], ['short, yellow: 1', 0, 'c5']].forEach(function (q, k) { s += plant(264, 68 + k * 33, q[1], q[2]) + tx(282, 62 + k * 33, q[0], k === 2 ? { b: 1, c: 'c2' } : {}); });
    return [420, 170, s];
  }

  F.dihybrid = function (arg) {
    if (arg === 'tall') return tallyellow();
    var g = ['YR', 'Yr', 'yR', 'yr'], x0 = 40, y0 = 28, w = 48, h = 34, s = '', n = 0;
    g.forEach(function (a, i) { s += tx(x0 + w * i + w / 2, 20, a, { a: 'm', b: 1 }) + tx(x0 - 8, y0 + h * i + h / 2 + 4, a, { a: 'e', b: 1 }); });
    g.forEach(function (a, i) { g.forEach(function (b, j) {
      var yel = a[0] === 'Y' || b[0] === 'Y', rnd = a[1] === 'R' || b[1] === 'R', nine = arg === 'nine', hit = yel && (nine ? rnd : !rnd), X = x0 + w * j, Y = y0 + h * i, cx = X + w / 2, cy = Y + h / 2; n += hit;
      s += bx(X, Y, w, h, hit ? 'l2' : 'none', 'soft', 1);
      s += rnd ? ci(cx, cy, 9, yel ? 'c5' : 'c3') : pa(smooth(many(12, function (k) { var t = k * Math.PI / 6, d = k % 2 ? 6.5 : 10; return (cx + d * Math.cos(t)) + ',' + (cy + d * Math.sin(t)) + ';'; }).split(';').filter(Boolean).map(function (q) { return q.split(',').map(Number); }), 1), 'none', 0, yel ? 'c5' : 'c3');
    }); });
    s += bx(x0, y0, 4 * w, 4 * h, 'none', 'ink', 1.5);
    s += tx(252, 40, 'YyRr × YyRr', { b: 1 }) + ci(262, 62, 8, 'c5') + tx(278, 66, 'yellow, round: 9', arg === 'nine' ? { b: 1, c: 'c2' } : {});
    var bump = function (x, y, c) { return pa(smooth(many(12, function (k) { var t = k * Math.PI / 6, d = k % 2 ? 5.5 : 9; return (x + d * Math.cos(t)) + ',' + (y + d * Math.sin(t)) + ';'; }).split(';').filter(Boolean).map(function (q) { return q.split(',').map(Number); }), 1), 'none', 0, c); };
    s += ci(262, 88, 8, 'c3') + tx(278, 92, 'green, round: 3') + bump(262, 114, 'c5') + tx(278, 118, 'yellow, wrinkled: 3', arg === 'nine' ? {} : { b: 1, c: 'c2' }) + bump(262, 140, 'c3') + tx(278, 144, 'green, wrinkled: 1');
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
    var s = e(16, 'v24h28v-24') + bx(56, 34, 24, 44, 'c3', null, 0, 1) + tx(68, 26, 'the substrate fits', { a: 'm', c: 'c3', b: 1 }) + tx(68, 98, 'the catalytic site', { a: 'm', z: 12 }) + tx(113, 152, 'a second site, empty', { a: 'm', c: S }) ;
    s += ar(166, 94, 236, 94, 'ink', 2.4) + tx(201, 70, 'a regulator', M) + tx(201, 85, 'binds', M);
    s += e(256, 'l14 24l14 -24') + bx(296, 8, 24, 44, 'c3', null, 0, 1) + pa('M328 24l12 12m0 -12l-12 12', 'c2', 3) + tx(348, 35, 'no longer fits', { c: 'c3', b: 1 }) + tx(300, 98, 'a new shape', { a: 'm', z: 12 });
    s += bx(344, 113, 18, 34, 'c2', null, 0, 2) + tx(353, 162, 'the regulator, at its own site', { a: 'm', c: 'c2', b: 1, z: 12 });
    return [440, 170, s];
  };

  /* ---------------------------------------------------------------- the third 50 questions */

  /* words centred on x: plain, and bold */
  function mt(x, y, s, c, z) { return tx(x, y, s, { a: 'm', c: c, z: z }); }
  function mb(x, y, s, c, z) { return tx(x, y, s, { a: 'm', b: 1, c: c, z: z }); }
  function dots(list, rad, c, l) { return list.map(function (p) { return ci(p[0], p[1], rad, c, l, 1.2); }).join(''); }

  F.divereflex = function () {
    var beat = function (x0, x1, gap, y, c) { var d = 'M' + x0 + ' ' + y, x; for (x = x0 + 8; x + 14 < x1; x += gap) d += 'H' + x + 'l3 -4l3 4h2l3 6l4 -28l4 26l2 -4'; return pa(d + 'H' + x1, c, 2); };
    var s = mb(80, 16, 'in air') + mb(80, 104, 'face in cold water', 'c1') + beat(160, 410, 36, 44, 'c2') + beat(160, 410, 82, 132, 'c1');
    s += pa('M36 60c0 -22 14 -34 34 -34c22 0 40 12 48 20c4 5 2 11 -4 12c-14 3 -20 8 -28 16', S, 2, 'fill') + ci(98, 40, 2.6, 'ink');
    s += bx(8, 128, 136, 40, 'l1') + pa('M36 160c0 -22 14 -34 34 -34c22 0 40 12 48 20c4 5 2 11 -4 12c-14 3 -20 8 -28 10', S, 2, 'fill') + ci(98, 140, 2.6, 'ink') + pa('M8 128q8 -4 17 0t17 0t17 0t17 0t17 0t17 0t17 0t17 0', 'c1', 2);
    s += mt(285, 74, 'many beats') + mt(285, 164, 'few beats: the oxygen lasts longer');
    return [420, 176, s];
  };

  F.amides = function () {
    var s = mb(62, 16, 'asparagine', 'c1') + mb(190, 16, 'glutamine', 'c1') + mb(340, 16, 'tryptophan', 'c2');
    s += K.mol({ a: [30, 116], b: [56, 101], c: [56, 71], o: [32, 55, 'O', 'c1'], n: [88, 55, 'NH_2', 'c1'], r: [18, 122, ''] }, 'a-b b-c c=o c-n', {});
    s += K.mol({ a: [140, 131], b: [166, 116], c: [166, 86], d: [192, 71], o: [192, 43, 'O', 'c1'], n: [226, 86, 'NH_2', 'c1'] }, 'a-b b-c c-d d=o d-n', {});
    s += K.ring(368, 78, 24) + K.mol({ a: [347.2, 66], b: [347.2, 90], c: [324, 98], d: [310, 78], n: [324, 56, 'NH', 'c4'], e: [314, 124], f: [288, 134] }, 'a-n n-d d=c c-b c-e e-f', {});
    s += mt(110, 160, 'O and NH_2 make hydrogen bonds:') + mt(110, 176, 'they mix with water', 'c1') + mt(340, 160, 'large rings:') + mt(340, 176, 'they avoid water', 'c2');
    return [420, 184, s];
  };

  F.symmetry = function () {
    var s = mb(100, 16, 'radial') + mb(310, 16, 'bilateral'), k, p = [];
    for (k = 0; k < 10; k++) { var a = (k * 36 - 90) * Math.PI / 180, d = k % 2 ? 22 : 56; p.push([100 + d * Math.cos(a), 90 + d * Math.sin(a)]); }
    s += pa(poly(p) + 'Z', 'c2', 2, 'l2');
    for (k = 0; k < 5; k++) { var t = (k * 36 - 90) * Math.PI / 180; s += ln(100 - 66 * Math.cos(t), 90 - 66 * Math.sin(t), 100 + 66 * Math.cos(t), 90 + 66 * Math.sin(t), 'c1', 1.6, '6 4'); }
    s += pa('M306 64C280 26 244 38 254 70C258 86 284 88 306 82', 'c4', 2, 'l4') + pa('M314 64C340 26 376 38 366 70C362 86 336 88 314 82', 'c4', 2, 'l4') + pa('M306 84C284 90 266 112 280 124C292 130 304 108 307 96', 'c4', 2, 'l4') + pa('M314 84C336 90 354 112 340 124C328 130 316 108 313 96', 'c4', 2, 'l4');
    s += ov(310, 84, 5, 30, 'ink') + pa('M307 56q-4 -14 -12 -18M313 56q4 -14 12 -18', 'ink', 1.6) + ln(310, 26, 310, 150, 'c1', 1.6, '6 4');
    s += mt(100, 172, 'sea star: five cuts', 'c1') + mt(310, 172, 'butterfly: one cut', 'c1');
    return [420, 180, s];
  };

  F.scn = function () {
    var s = pa('M96 40C130 6 260 0 320 34C362 58 356 108 318 118C300 138 268 134 256 122C236 120 226 134 222 160H196C200 128 186 112 160 112C110 116 72 74 96 40Z', S, 2, 'fill');
    s += ci(70, 98, 21, 'paper', 'ink', 2) + ci(54, 98, 7, 'c1') + ar(4, 98, 44, 98, 'c5', 3) + tx(4, 84, 'light', { c: 'c5', b: 1 });
    s += qa(92, 98, 130, 104, 166, 94, 'c5', 2.4) + ci(176, 90, 9, 'l2', 'c2', 2.2) + tx(168, 70, 'SCN', { b: 1, c: 'c2', a: 'm' }) + ar(188, 87, 240, 82, 'c4', 2.4) + ov(252, 80, 10, 7, 'l4', 'c4', 2.2) + tx(262, 66, 'pineal gland', { c: 'c4', b: 1 });
    s += tx(4, 146, 'the clock sits just above', { z: 12 }) + tx(4, 161, 'the crossing of the optic nerves', { z: 12 }) + tx(262, 152, 'melatonin at night', { c: 'c4', z: 12 }) + ln(254, 90, 280, 140, 'c4', 1.2, '3 3');
    return [420, 170, s];
  };

  F.photo51 = function () {
    var s = bx(4, 78, 56, 26, 'l1', 'c1', 1.8, 4) + mt(32, 95, 'X-rays', 'c1', 11.5) + ar(62, 91, 128, 91, 'c1', 2.4), k;
    s += pa(K.wave(0, 60, 0, 6, 20), 'c2', 2.4).replace('<path', '<path transform="translate(140 60) rotate(90)"') + pa(K.wave(0, 60, 0, 6, 20, Math.PI), 'c3', 2.4).replace('<path', '<path transform="translate(140 60) rotate(90)"') + mt(140, 140, 'DNA fiber');
    [-34, -17, 0, 17, 34].forEach(function (d) { s += ln(150, 91, 232, 91 + d, 'c1', 1.3, '4 3'); });
    s += ci(318, 92, 80, 'fill', S, 2);
    for (k = 1; k <= 3; k++) [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) { s += ov(318 + q[0] * k * 13, 92 + q[1] * k * 15, 8, 4, 'ink', null, 0); });
    s += arc(318, 92, 68, 68, 112, 'ink', 6) + arc(318, 92, 68, 248, 292, 'ink', 6) + ci(318, 92, 5, 'ink') + tx(410, 20, 'film', { a: 'e', b: 1 });
    return [420, 178, s];
  };

  F.symbiosis = function () {
    var rows = [['mutualism', '+', '+', 'bee and flower'], ['commensalism', '+', '0', 'barnacle and whale'], ['parasitism', '+', '−', 'tick and dog']];
    var s = mt(176, 18, 'one', S) + mt(226, 18, 'other', S);
    rows.forEach(function (q, k) { var y = 30 + k * 44, on = k === 1; s += bx(4, y, 412, 36, on ? 'l1' : 'fill', on ? 'c1' : null, 2, 6) + tx(16, y + 23, q[0], { b: on, z: 14 }) + mb(176, y + 25, q[1], 'c3', 20) + mb(226, y + 25, q[2], q[2] === '+' ? 'c3' : q[2] === '0' ? 'soft' : 'c2', 20) + tx(264, y + 23, q[3]); });
    return [420, 166, s];
  };

  F.glia = function () {
    var star = function (x, y, n, r1, r2, l, c) { var p = [], k; for (k = 0; k < n * 2; k++) { var a = k * Math.PI / n, d = k % 2 ? r1 : r2; p.push([x + d * Math.cos(a), y + d * Math.sin(a)]); } return pa(poly(p) + 'Z', c, 1.6, l); };
    var s = pa('M40 96H336', 'c1', 5) + star(44, 96, 6, 15, 32, 'l1', 'c1') + ci(44, 96, 6, 'c1') + mb(44, 146, 'neuron', 'c1');
    [112, 186, 260].forEach(function (x) { s += bx(x, 84, 58, 24, 'l5', 'c5', 1.8, 11); });
    s += ci(214, 34, 13, 'l5', 'c5', 1.8) + ln(206, 45, 146, 83, 'c5', 2) + ln(214, 47, 214, 83, 'c5', 2) + ln(222, 45, 286, 83, 'c5', 2) + tx(234, 24, 'oligodendrocyte:', { b: 1, c: 'c5' }) + tx(234, 40, 'insulates', {});
    s += star(178, 152, 7, 9, 26, 'l3', 'c3') + tx(212, 148, 'astrocyte:', { b: 1, c: 'c3' }) + tx(212, 164, 'feeds, from the blood', {});
    s += star(382, 84, 5, 7, 20, 'l4', 'c4') + mb(382, 122, 'microglia:', 'c4') + mt(382, 138, 'clean up');
    return [430, 180, s];
  };

  F.gametangia = function () {
    var s = pa('M44 150C30 120 34 60 64 34C94 60 98 120 84 150Z', 'c1', 2, 'l1') + ln(64, 150, 64, 168, 'c1', 6) + mb(64, 18, 'antheridium: male', 'c1');
    for (var k = 0; k < 14; k++) { var x = 48 + (k % 3) * 15 + (k % 2) * 3, y = 66 + Math.floor(k / 3) * 17; s += ov(x, y, 4.5, 3, 'c1') + pa('M' + (x + 4) + ' ' + y + 'q4 -4 7 0', 'c1', 1.2); }
    s += pa('M310 162C284 156 282 112 302 100V34H318V100C338 112 336 156 310 162Z', 'c2', 2, 'l2') + ci(310, 130, 14, 'c2') + mt(352, 134, 'egg', 'c2') + mb(310, 18, 'archegonium: female', 'c2');
    [[138, 60, -10], [178, 48, -14], [224, 40, -6], [268, 34, 0]].forEach(function (p) { s += ov(p[0], p[1], 7, 4, 'c1', null, 0, p[2]) + pa('M' + (p[0] - 7) + ' ' + (p[1] + 1) + 'q-6 -6 -11 0t-11 2', 'c1', 1.6); });
    s += qa(112, 88, 200, 72, 286, 46, S, 1.4, { dash: '4 4' }) + mt(196, 100, 'sperm swim through water') + mt(196, 116, '(moss, fern)', S);
    return [420, 172, s];
  };

  F.eusocial = function () {
    var rat = function (x, y, k, l, c) { return ov(x, y, 24 * k, 12 * k, l, c, 1.8) + ci(x + 23 * k, y - 3 * k, 8 * k, l, c, 1.8) + ci(x + 26 * k, y - 5 * k, 1.4, 'ink') + pa('M' + (x - 23 * k) + ' ' + y + 'q-10 -2 -14 6', c, 1.8) + ln(x - 10 * k, y + 11 * k, x - 12 * k, y + 17 * k, c, 2) + ln(x + 10 * k, y + 11 * k, x + 12 * k, y + 17 * k, c, 2); };
    var s = rat(204, 40, 1.7, 'l2', 'c2') + mb(100, 38, 'queen', 'c2', 14) + mt(100, 54, 'has all the young') + mt(338, 38, 'a few males') + mt(338, 54, 'mate with her');
    for (var k = 0; k < 8; k++) s += rat(38 + (k % 4) * 60, 104 + Math.floor(k / 4) * 40, 0.8, 'l1', 'c1');
    s += tx(290, 106, 'workers', { b: 1, c: 'c1', z: 14 }) + tx(290, 123, 'dig, bring food, guard', { z: 12 }) + tx(290, 139, 'and raise the young,') + tx(290, 155, 'but do not breed');
    return [430, 168, s];
  };

  F.survivorship = function () {
    var g = plot({ at: [70, 10, 220, 136], x: [0, 100], y: [1, 1000], logy: 1, xt: [0, 50, 100], yt: [1, 10, 100, 1000], xl: 'age, percent of the longest life', yl: 'still alive', yw: 40 });
    var s = g.s + g.f(function (x) { return Math.max(1, 1000 * (1 - 0.1 * x / 85) / (1 + Math.exp((x - 90) / 1.6))); }, 0, 100, 'c1', 2.8) + g.f(function (x) { return Math.pow(10, 3 - 3 * x / 100); }, 0, 100, 'c3', 2.4) + g.f(function (x) { return Math.max(1, Math.pow(10, 1.1 * Math.exp(-x / 60) + 1.9 * Math.exp(-x / 3) + 0) * (1 - 0) - 0.55 * x / 100); }, 0, 100, 'c2', 2.8);
    s += tx(300, 32, 'people: few young, K', { c: 'c1', b: 1, z: 12 }) + tx(300, 78, 'songbirds: steady loss', { c: 'c3', b: 1, z: 11.5 }) + tx(300, 124, 'oysters: millions', { c: 'c2', b: 1, z: 12 }) + tx(300, 140, 'of eggs, r', { c: 'c2', b: 1, z: 12 });
    return [436, 180, s];
  };

  F.joints = function () {
    var s = mb(70, 16, 'hinge') + mb(210, 16, 'saddle') + mb(350, 16, 'ball and socket'), bone = 'fill';
    s += pa('M58 30V78Q58 88 70 88T82 78V30Z', S, 2, bone) + pa('M62 100Q70 92 78 100L118 134L106 148L62 114Z', S, 2, bone) + arc(70, 96, 48, 300, 340, 'c2', 2.2, { head: 1 }) + arc(70, 96, 48, 320, 285, 'c2', 2.2, { head: 1 });
    s += pa('M196 30V76Q210 92 224 76V30Z', S, 2, bone) + pa('M186 84Q210 108 234 84V108Q222 114 220 146H200Q198 114 186 108Z', S, 2, bone) + ar(166, 60, 166, 96, 'c2', 2.2, { both: 1 }) + ar(244, 118, 270, 104, 'c2', 2.2, { both: 1 });
    s += pa('M322 28H378V58A30 30 0 0 0 322 58Z', S, 2, bone) + ci(350, 70, 22, bone, S, 2) + pa('M343 91V148H357V91', S, 2, bone) + arc(350, 92, 46, 205, 250, 'c2', 2.2, { head: 1 }) + arc(350, 92, 46, 335, 290, 'c2', 2.2, { head: 1 });
    s += mt(70, 172, 'elbow: one way') + mt(210, 172, 'thumb: two ways') + mt(350, 172, 'hip, shoulder: all ways');
    return [430, 180, s];
  };

  F.lifetimeline = function () {
    var X = function (v) { return 30 + 370 * (450 - v) / 450; }, s = ln(X(450), 128, X(0), 128, 'ink', 2.4);
    [400, 300, 200, 100, 0].forEach(function (v) { s += ln(X(v), 123, X(v), 133, 'ink', 1.6) + mt(X(v), 148, v || 'now', null, 11.5); });
    s += mt(215, 165, 'millions of years ago');
    [['insects', 400, 28, 'c1'], ['mammals', 225, 62, 'c2'], ['flowering plants', 135, 96, 'c3']].forEach(function (q, k) { s += bx(X(q[1]), q[2] - 13, X(0) - X(q[1]), 20, 'l' + q[3][1], q[3], 1.6, 3) + tx(X(q[1]) + (k ? -6 : 8), q[2] + 2, q[0], { a: k ? 'e' : 's', b: 1, c: q[3] }) + ln(X(q[1]), q[2] + 7, X(q[1]), 123, q[3], 1.2, '3 3'); });
    return [420, 172, s];
  };

  F.pth = function () {
    var s = bx(120, 8, 180, 38, 'l2', 'c2', 1.8, 8) + mb(210, 24, 'parathyroid glands') + mt(210, 39, 'feel the low calcium', null, 11.5);
    s += ar(210, 48, 210, 74, 'c2', 2.4) + tx(218, 66, 'parathyroid hormone', { c: 'c2', b: 1 });
    [['bone', 'gives up calcium', 70], ['kidney', 'keeps calcium', 210], ['gut', 'takes in more', 350]].forEach(function (q) { s += bx(q[2] - 62, 78, 124, 38, 'fill', S, 1.5, 7) + mb(q[2], 94, q[0]) + mt(q[2], 109, q[1], null, 11.5) + ar(q[2], 118, q[2], 142, 'c1', 2.2); });
    s += bx(8, 144, 404, 28, 'l1', 'c1', 1.6, 6) + mb(210, 163, 'blood: the calcium rises again', 'c1');
    return [420, 178, s];
  };

  F.sulfhydryl = function () {
    var s = pa('M10 40C60 10 90 70 150 40', 'c1', 7) + pa('M10 130C60 160 90 100 150 130', 'c1', 7) + ln(90, 44, 90, 60, 'c5', 3) + mb(100, 73, 'SH', 'c5', 15) + ln(90, 126, 90, 112, 'c5', 3) + mb(100, 108, 'SH', 'c5', 15);
    s += ar(172, 86, 226, 86, 'ink', 2.4) + mt(199, 76, '− 2 H');
    s += pa('M250 40C300 10 330 70 410 40', 'c1', 7) + pa('M250 130C300 160 330 100 410 130', 'c1', 7) + ln(332, 47, 332, 64, 'c5', 3) + mb(332, 77, 'S', 'c5', 16) + ln(332, 81, 332, 92, 'c5', 3) + mb(332, 107, 'S', 'c5', 16) + ln(332, 111, 332, 124, 'c5', 3) + tx(346, 90, 'disulfide', { c: 'c5', b: 1 });
    s += mt(80, 172, 'two cysteines, apart') + mt(330, 172, 'held together');
    return [420, 180, s];
  };

  F.dikaryon = function () {
    var cellbox = function (x, w, l) { return bx(x, 44, w, 48, l, 'c3', 2, 10); }, s = '';
    s += cellbox(6, 40, 'l3') + ci(26, 68, 8, 'c1') + cellbox(54, 40, 'l3') + ci(74, 68, 8, 'c2') + mt(50, 116, 'two cells') + mb(50, 30, 'n and n');
    s += ar(102, 68, 134, 68, 'ink', 2.2) + cellbox(142, 86, 'l3') + ci(170, 68, 8, 'c1') + ci(200, 68, 8, 'c2') + mt(185, 116, 'one cell,') + mt(185, 132, 'two nuclei') + mb(185, 30, 'n + n', 'c3');
    s += ar(236, 68, 268, 68, 'ink', 2.2) + cellbox(276, 56, 'l3') + ci(304, 68, 12, 'c4') + mt(304, 116, 'nuclei join') + mb(304, 30, '2n', 'c4');
    s += ar(340, 68, 364, 68, 'ink', 2.2) + dots([[378, 56], [398, 56], [378, 78], [398, 78]], 8, 'l5', 'c5') + mt(390, 116, 'spores') + mb(390, 30, 'n', 'c5');
    s += mt(185, 162, 'only fungi stay long at this stage: the dikaryon', 'c3');
    return [424, 170, s];
  };

  F.retro = function () {
    var box = function (x, y, w, t, c) { return bx(x, y, w, 28, 'l' + c, 'c' + c, 1.8, 6) + mb(x + w / 2, y + 19, t); };
    var s = tx(6, 20, 'most RNA viruses, such as measles', { b: 1 }) + box(6, 30, 86, 'RNA', 2) + ar(96, 44, 180, 44, 'ink', 2.2) + mt(138, 38, 'copied') + box(184, 30, 86, 'RNA', 2) + ar(274, 44, 326, 44, 'ink', 2.2) + box(330, 30, 86, 'protein', 1);
    s += tx(6, 100, 'HIV, a retrovirus', { b: 1, c: 'c4' }) + box(6, 110, 86, 'RNA', 2) + ar(96, 124, 180, 124, 'c4', 2.6) + mt(138, 116, 'reverse', 'c4') + mt(138, 142, 'transcriptase', 'c4') + box(184, 110, 86, 'DNA', 4) + ar(274, 124, 326, 124, 'ink', 2.2) + box(330, 110, 86, 'RNA', 2) + mt(227, 156, 'built into the') + mt(227, 171, 'DNA of the cell');
    return [422, 178, s];
  };

  F.graves = function () {
    var side = function (x, t, ab) {
      var s = mb(x + 95, 16, t) + bx(x, 96, 190, 62, 'l5', 'c5', 2, 8) + mt(x + 95, 131, 'thyroid cell') + pa('M' + (x + 80) + ' 102V80H' + (x + 70) + 'V66H' + (x + 82) + 'V74H' + (x + 108) + 'V66H' + (x + 120) + 'V80H' + (x + 110) + 'V102Z', 'c5', 1.8, 'paper');
      if (ab) s += ln(x + 95, 70, x + 95, 52, 'c4', 6) + ln(x + 95, 54, x + 78, 34, 'c4', 6) + ln(x + 95, 54, x + 112, 34, 'c4', 6) + tx(x + 124, 48, 'antibody', { b: 1, c: 'c4' });
      else s += bx(x + 85, 54, 20, 18, 'c1', null, 0, 4) + tx(x + 112, 58, 'TSH', { b: 1, c: 'c1' });
      return s;
    };
    var s = side(4, 'healthy', 0) + side(224, 'Graves’ disease', 1);
    s += mt(99, 176, 'hormone when it is needed') + mt(319, 176, 'too much hormone, all the time', 'c2');
    return [420, 184, s];
  };

  F.lancelet = function () {
    var s = pa('M14 92C60 52 280 40 410 84C300 132 80 138 14 92Z', S, 2, 'fill') + pa('M34 88C100 66 280 58 392 84', 'c5', 8) + pa('M40 78C110 54 280 48 388 78', 'c1', 3.4), k;
    for (k = 0; k < 8; k++) s += ln(66 + k * 15, 98, 60 + k * 15, 116, 'c3', 3);
    s += pa('M176 106C230 112 280 108 318 100', 'c2', 5) + pa('M390 74l24 -16v44l-24 -10z', S, 1.6, 'l1');
    s += tx(110, 16, 'nerve cord', { b: 1, c: 'c1' }) + ln(140, 20, 150, 60, 'c1', 1.2) + tx(226, 16, 'notochord', { b: 1, c: 'c5' }) + ln(254, 20, 258, 62, 'c5', 1.2) + tx(400, 50, 'tail', { b: 1, a: 'm' });
    s += tx(60, 158, 'gill slits', { b: 1, c: 'c3' }) + ln(94, 146, 98, 118, 'c3', 1.2) + tx(218, 158, 'gut', { b: 1, c: 'c2' }) + ln(230, 146, 234, 114, 'c2', 1.2) + tx(414, 158, 'about 5 cm, no backbone', { a: 'e' });
    return [424, 166, s];
  };

  F.peptidoglycan = function () {
    var s = '', r, k, y;
    for (r = 0; r < 3; r++) { y = 32 + r * 54; for (k = 0; k < 9; k++) s += bx(12 + k * 31, y - 10, 27, 20, k % 2 ? 'l1' : 'l3', k % 2 ? 'c1' : 'c3', 1.8, 9) + (k < 8 ? ln(39 + k * 31, y, 43 + k * 31, y, 'ink', 2) : ''); }
    for (r = 0; r < 2; r++) for (k = 1 + r; k < 9; k += 2) for (y = 0; y < 5; y++) s += ci(12 + k * 31 + 13, 46 + r * 54 + y * 6.6 + 0.5, 3.3, 'c2');
    s += tx(304, 30, 'chains of two', { b: 1 }) + tx(304, 46, 'sugars, in turn') + tx(304, 86, 'short chains of', { b: 1, c: 'c2' }) + tx(304, 102, 'amino acids', { b: 1, c: 'c2' }) + tx(304, 118, 'tie them') + tx(304, 146, 'penicillin stops', { c: S }) + tx(304, 161, 'the tying', { c: S });
    return [420, 170, s];
  };

  F.bloom = function () {
    var g = function (y0, c, l) { return y0; }, s = '';
    [['nothing added', 20, 0], ['+ magnesium', 122, 0], ['+ nitrate', 224, 1], ['+ iron', 326, 1]].forEach(function (q) {
      s += pa('M' + q[1] + ' 34V136Q' + q[1] + ' 146 ' + (q[1] + 10) + ' 146H' + (q[1] + 62) + 'Q' + (q[1] + 72) + ' 146 ' + (q[1] + 72) + ' 136V34', S, 2) + bx(q[1] + 2, 48, 68, 96, q[2] ? 'l3' : 'l1', null, 0, 7) + mb(q[1] + 36, 22, q[0], q[2] ? 'c3' : 'ink', 12);
      for (var k = 0; k < (q[2] ? 46 : 5); k++) { var h = Math.abs(Math.sin(k * 12.99 + 4) * 43758.5), v = Math.abs(Math.sin(k * 78.23 + 1) * 24634.6); s += ci(q[1] + 8 + (h % 1) * 56, 56 + (v % 1) * 82, 3.2, 'c3'); }
      s += mt(q[1] + 36, 164, q[2] ? 'bloom' : 'no change', q[2] ? 'c3' : S);
    });
    return [420, 172, s];
  };

  F.groundtissue = function () {
    var hexes = function (x, t, f) { var s = '', k, p; [[0, 0], [38, 0], [76, 0], [19, 33], [57, 33], [0, 66], [38, 66], [76, 66]].forEach(function (q) { p = []; for (k = 0; k < 6; k++) { var a = (60 * k + 30) * Math.PI / 180; p.push([x + 24 + q[0] + 20.6 * Math.cos(a), 50 + q[1] + 20.6 * Math.sin(a)]); } s += f(p); }); return s + mb(x + 62, 18, t); };
    var s = hexes(4, 'parenchyma', function (p) { return pa(poly(p) + 'Z', 'c3', 1.6, 'l3'); });
    s += hexes(148, 'collenchyma', function (p) { return pa(poly(p) + 'Z', 'c3', 2, 'l3') + dots(p, 5.5, 'c3'); });
    s += hexes(292, 'sclerenchyma', function (p) { return pa(poly(p) + 'Z', 'c5', 9, 'paper'); });
    s += mt(66, 158, 'thin walls:', 'c3') + mt(66, 173, 'stores, makes sugar') + mt(210, 158, 'thick corners:', 'c3') + mt(210, 173, 'bends, celery strings') + mt(354, 158, 'thick, with lignin:', 'c5') + mt(354, 173, 'dead and hard');
    return [424, 180, s];
  };

  F.systole = function () {
    var heart = function (x, t, sys) {
      var s = mb(x + 90, 16, t), v = sys ? 'l2' : 'l1', w = sys ? 0 : 10;
      s += bx(x + 12, 30, 62, 42, 'l4', 'c4', 2, 10) + mt(x + 43, 55, 'atrium') + pa('M' + (x + 14 - w) + ' 84H' + (x + 106 + w) + 'V122Q' + (x + 98 + w) + ' 152 ' + (x + 50) + ' 156Q' + (x + 18 - w) + ' 150 ' + (x + 14 - w) + ' 122Z', 'c2', sys ? 4.5 : 2, v) + mt(x + 60, 124, 'ventricle');
      s += pa('M' + (x + 83) + ' 84V30H' + (x + 105) + 'V84', 'c2', 2, sys ? 'l2' : 'fill') + tx(x + 111, 50, 'artery');
      if (sys) s += ln(x + 20, 78, x + 68, 78, 'ink', 4) + ar(x + 94, 100, x + 94, 38, 'c2', 3) + tx(x + 111, 70, 'out', { b: 1, c: 'c2' });
      else s += ln(x + 20, 78, x + 28, 94, 'ink', 4) + ln(x + 68, 78, x + 60, 94, 'ink', 4) + ar(x + 44, 66, x + 44, 108, 'c4', 3) + ln(x + 82, 80, x + 107, 80, 'ink', 4);
      return s;
    };
    var s = heart(8, 'systole: it squeezes', 1) + heart(222, 'diastole: it fills', 0);
    s += mt(98, 176, 'valve to the artery open', 'c2') + mt(312, 176, 'valve from the atrium open', 'c4');
    return [420, 184, s];
  };

  F.trophs = function () {
    var x = [118, 270], y = [38, 100], s = mb(x[0] + 74, 14, 'carbon from CO_2') + mb(x[1] + 74, 14, 'carbon from food') + mb(x[0] + 74, 29, 'auto', 'c3') + mb(x[1] + 74, 29, 'hetero', 'c2');
    s += tx(108, 60, 'energy from', { a: 'e' }) + tx(108, 76, 'light: photo', { a: 'e', b: 1, c: 'c5' }) + tx(108, 122, 'from chemicals:', { a: 'e' }) + tx(108, 138, 'chemo', { a: 'e', b: 1, c: 'c4' });
    [[0, 0, 'photoautotroph', 'plants, algae', 'l3'], [1, 0, 'photoheterotroph', 'some bacteria', 'fill'], [0, 1, 'chemoautotroph', 'bacteria at deep vents', 'fill'], [1, 1, 'chemoheterotroph', 'animals, fungi', 'l2']].forEach(function (q) { s += bx(x[q[0]], y[q[1]], 148, 56, q[4], S, 1.4, 7) + mb(x[q[0]] + 74, y[q[1]] + 25, q[2]) + mt(x[q[0]] + 74, y[q[1]] + 43, q[3]); });
    return [424, 164, s];
  };

  /* a zigzag of bonds from a point, each at an angle in degrees: the corners */
  function chain(x, y, L, dirs) { var p = [[x, y]]; dirs.forEach(function (d) { x += L * Math.cos(d * Math.PI / 180); y -= L * Math.sin(d * Math.PI / 180); p.push([x, y]); }); return p; }

  F.retinal = function () {
    var draw = function (x, y, dirs) {
      var L = 19, p = chain(x, y, L, dirs), at = {}, b = [], k, R = 19, rx = x - R * Math.cos(Math.PI / 6), ry = y + R * 0.5, v;
      p.forEach(function (q, i) { at['c' + i] = [q[0], q[1], i === p.length - 1 ? 'O' : '', i === p.length - 1 ? 'c2' : 'ink']; });
      for (k = 0; k < p.length - 1; k++) b.push('c' + k + (k % 2 ? '=' : '-') + 'c' + (k + 1));
      for (k = 1; k < 6; k++) { v = (30 + 60 * k) * Math.PI / 180; at['r' + k] = [rx + R * Math.cos(v), ry - R * Math.sin(v)]; }
      b.push('c0=r1', 'r1-r2', 'r2-r3', 'r3-r4', 'r4-r5', 'r5-c0');
      var me = function (n, i) { var a = dirs[i - 1] * Math.PI / 180, c = dirs[i] * Math.PI / 180, ux = Math.cos(a) - Math.cos(c), uy = Math.sin(a) - Math.sin(c), h = Math.hypot(ux, uy); at[n] = [p[i][0] + 16 * ux / h, p[i][1] - 16 * uy / h]; b.push('c' + i + '-' + n); };
      me('m1', 3); me('m2', 7);
      at.m3 = [at.r1[0], at.r1[1] - 16]; b.push('r1-m3'); at.m4 = [at.r5[0] - 9, at.r5[1] + 14]; at.m5 = [at.r5[0] + 9, at.r5[1] + 14]; b.push('r5-m4', 'r5-m5');
      return K.mol(at, b.join(' '), { z: 13 }) + ln(p[5][0], p[5][1], p[6][0], p[6][1], 'c2', 4.5);
    };
    var s = mb(100, 16, '11-cis: bent') + draw(44, 66, [30, -30, 30, -30, 30, -30, -90, -30, -90, -30]) + mb(326, 16, 'all-trans: straight') + draw(244, 86, [30, -30, 30, -30, 30, -30, 30, -30, 30, -30]);
    s += ar(166, 60, 214, 60, 'c5', 3) + mb(190, 50, 'light', 'c5') + mt(326, 146, 'the new shape starts the signal,') + mt(326, 162, 'and you see');
    return [440, 172, s];
  };

  F.aldosterone = function () {
    var s = bx(4, 30, 100, 128, 'l5', 'c5', 1.6, 6) + bx(124, 30, 168, 128, 'fill', S, 1.8, 10) + bx(312, 30, 104, 128, 'l2', 'c2', 1.6, 6);
    s += mb(54, 20, 'urine', 'c5') + mb(208, 20, 'cell of the kidney tube') + mb(364, 20, 'blood', 'c2');
    var on = function (x, y, t, c) { return ci(x, y, 13, 'paper', c, 2) + mb(x, y + 4.5, t, c, 12); };
    s += on(54, 62, 'Na^+', 'c1') + ar(72, 62, 336, 62, 'c1', 3) + on(354, 62, 'Na^+', 'c1') + mt(208, 54, 'sodium goes back', 'c1');
    s += on(354, 104, 'K^+', 'c4') + ar(336, 104, 72, 104, 'c4', 3) + on(54, 104, 'K^+', 'c4') + mt(208, 96, 'potassium goes out', 'c4');
    s += ar(72, 140, 336, 140, 'c3', 2.4, { dash: '6 4' }) + mt(208, 132, 'water follows the sodium', 'c3') + mt(210, 175, 'so the blood pressure rises');
    return [420, 182, s];
  };

  F.flagella = function () {
    var s = mb(100, 16, 'bacterium') + mb(320, 16, 'eukaryote'), k;
    s += pa('M10 76H58M10 86H58', 'c3', 3) + bx(26, 66, 20, 30, 'l2', 'c2', 2, 4) + pa('M46 81q8 -14 18 -4', 'ink', 3) + pa(wave(64, 190, 78, 11, 30), 'c1', 3.4) + arc(36, 81, 27, 60, -60, 'c2', 2, { head: 1 });
    s += mt(36, 116, 'motor', 'c2') + mt(100, 138, 'one stiff screw of flagellin', 'c1') + mb(100, 156, 'turns');
    var X = 270, Y = 82; s += ci(X, Y, 42, 'fill', S, 2) + ci(X - 7, Y, 5.5, 'l1', 'c1', 1.8) + ci(X + 7, Y, 5.5, 'l1', 'c1', 1.8);
    for (k = 0; k < 9; k++) { var a = k * 40 * Math.PI / 180, x = X + 29 * Math.cos(a), y = Y + 29 * Math.sin(a), t = a + Math.PI / 2 + 0.3; s += ci(x - 4 * Math.cos(t), y - 4 * Math.sin(t), 5, 'l3', 'c3', 1.6) + ci(x + 4 * Math.cos(t), y + 4 * Math.sin(t), 5, 'l3', 'c3', 1.6); }
    s += pa('M334 106C346 70 366 128 380 92S402 74 410 60', 'c3', 5) + mt(270, 140, 'cut across:', 'c3') + mt(270, 156, 'microtubules', 'c3') + mb(374, 156, 'bends') + ln(216, 8, 216, 164, 'grid', 1.4);
    return [424, 168, s];
  };

  F.tubefeet = function () {
    var s = '', k, a, p = [], X = 100, Y = 92;
    for (k = 0; k < 10; k++) { a = (k * 36 - 90) * Math.PI / 180; var d = k % 2 ? 30 : 78; p.push([X + d * Math.cos(a), Y + d * Math.sin(a)]); }
    s += pa(poly(p) + 'Z', 'c2', 2, 'l2') + ci(X, Y, 15, 'none', 'c1', 4);
    for (k = 0; k < 5; k++) { a = (k * 72 - 90) * Math.PI / 180; s += ln(X + 15 * Math.cos(a), Y + 15 * Math.sin(a), X + 66 * Math.cos(a), Y + 66 * Math.sin(a), 'c1', 3.4); for (var j = 24; j < 62; j += 11) { var q = 9 - j / 9; s += ln(X + j * Math.cos(a) - q * Math.sin(a), Y + j * Math.sin(a) + q * Math.cos(a), X + j * Math.cos(a) + q * Math.sin(a), Y + j * Math.sin(a) - q * Math.cos(a), 'c1', 1.8); } }
    s += tx(4, 16, 'ring and canals', { b: 1, c: 'c1' }) + mb(320, 16, 'a row of tube feet');
    s += ln(220, 58, 416, 58, 'c1', 6) + tx(300, 46, 'seawater', { c: 'c1' }) + ar(364, 42, 404, 42, 'c1', 2);
    [250, 300, 350, 396].forEach(function (x, i) { var out = i % 2, r = out ? 7 : 12, len = out ? 56 : 22; s += ci(x, 80, r, 'l1', 'c1', 2) + ln(x, 61, x, 68, 'c1', 3) + pa('M' + (x - 5) + ' ' + (80 + r) + 'V' + (90 + len) + 'H' + (x - 9) + 'V' + (95 + len) + 'H' + (x + 9) + 'V' + (90 + len) + 'H' + (x + 5) + 'V' + (80 + r), 'c2', 2, 'l1'); });
    s += ln(220, 152, 416, 152, S, 3) + mt(318, 170, 'bulb squeezed: the foot goes out');
    return [424, 176, s];
  };

  F.startcodon = function () {
    var m = 'GCCAUGGAAUUC'.split(''), x0 = 78, w = 24, y = 112;
    var s = ov(x0 + 4.5 * w + 14, 62, 86, 48, 'l5', 'c5', 2) + ov(x0 + 4.5 * w + 14, 130, 96, 24, 'l5', 'c5', 2) + mt(244, 62, 'ribosome', 'c5');
    m.forEach(function (b, k) { var on = k > 2 && k < 6; s += bx(x0 + k * w, y, w, 24, on ? 'l3' : 'paper', on ? 'c3' : S, on ? 2.4 : 1.4) + mb(x0 + (k + 0.5) * w, y + 17, b, on ? 'c3' : 'ink', 14); });
    s += tx(x0 - 8, y + 17, 'mRNA 5′', { a: 'e' }) + tx(x0 + 12 * w + 6, y + 17, '3′') + mb(x0 + 4.5 * w, y + 60, 'AUG: start', 'c3');
    var X = x0 + 4.5 * w; s += pa('M' + (X - 30) + ' 104H' + (X + 30) + 'V90H' + (X + 9) + 'V48H' + (X - 9) + 'V90H' + (X - 30) + 'Z', 'c1', 2, 'l1') + 'UAC'.split('').map(function (b, k) { return mb(X + (k - 1) * 19, 102, b, 'c1', 12); }).join('') + ci(X, 34, 16, 'l2', 'c2', 2) + mb(X, 39, 'Met', 'c2') + tx(126, 24, 'methionine', { a: 'e', c: 'c2', b: 1 });
    return [420, 178, s];
  };

  F.ribozyme = function () {
    var rung = function (x1, y1, x2, y2) { return ln(x1, y1, x2, y2, 'c1', 2); }, s = '', k;
    s += pa('M70 140C64 120 74 110 74 96V52C74 28 108 28 108 52V92C120 98 136 98 148 92V46C148 22 182 22 182 46V96C182 110 192 120 188 140', 'c1', 5);
    for (k = 0; k < 4; k++) s += rung(77, 58 + k * 11, 105, 58 + k * 11) + rung(151, 52 + k * 11, 179, 52 + k * 11);
    s += pa('M40 158H120', 'c2', 5) + pa('M138 158H222', 'c2', 5) + ln(70, 142, 70, 156, 'c1', 2) + ln(82, 144, 82, 156, 'c1', 0.01) + ln(188, 142, 188, 156, 'c1', 2);
    s += pa('M129 128V150', 'c4', 3) + K.head(129, 156, Math.PI / 2, 'c4', 8) + mb(129, 122, 'cut', 'c4');
    s += tx(214, 60, 'the ribozyme: one strand', { b: 1, c: 'c1' }) + tx(214, 76, 'of RNA, folded on itself') + tx(234, 162, 'another strand of RNA', { b: 1, c: 'c2' }) + tx(214, 112, 'The ribosome joins amino') + tx(214, 128, 'acids with RNA as well.');
    return [420, 174, s];
  };

  F.transmembrane = function () {
    var s = '', k, y1 = 58, y2 = 116, skip = function (x) { return (x > 72 && x < 130) || (x > 192 && x < 250); };
    for (k = 0; k < 35; k++) { var x = 10 + k * 11.8; if (skip(x)) continue; s += ci(x, y1, 4.6, 'c5') + ln(x - 2, y1 + 4, x - 2, y1 + 25, 'c5', 1.3) + ln(x + 2, y1 + 4, x + 2, y1 + 25, 'c5', 1.3) + ci(x, y2, 4.6, 'c5') + ln(x - 2, y2 - 4, x - 2, y2 - 25, 'c5', 1.3) + ln(x + 2, y2 - 4, x + 2, y2 - 25, 'c5', 1.3); }
    [[101, 'c1', 'l1', 'H_2O', 'aquaporin'], [221, 'c4', 'l4', 'Na^+', 'sodium channel']].forEach(function (q) { s += bx(q[0] - 25, 46, 17, 82, q[2], q[1], 2, 8) + bx(q[0] + 8, 46, 17, 82, q[2], q[1], 2, 8) + ar(q[0], 36, q[0], 142, q[1], 2.4) + mb(q[0], 28, q[3], q[1]) + mb(q[0], 160, q[4], q[1]); });
    s += ov(344, 150, 26, 15, 'l3', 'c3', 2) + mb(344, 155, 'Ras', 'c3') + pa('M344 135C338 126 350 122 344 112V96', 'c3', 2.4) + tx(414, 40, 'outside', { a: 'e', c: S }) + tx(414, 172, 'inside', { a: 'e', c: S });
    return [420, 178, s];
  };

  F.adaptiverad = function () {
    var tips = [[40, 'leaves', 'c1'], [125, 'bark', 'c2'], [210, 'flowers', 'c6'], [295, 'fungi', 'c4'], [380, 'sap', 'c5']];
    var fly = function (x, y, c, k) { return ov(x - 7 * k, y - 5 * k, 9 * k, 4 * k, 'paper', S, 1.2, 35) + ov(x + 7 * k, y - 5 * k, 9 * k, 4 * k, 'paper', S, 1.2, -35) + ov(x, y + 2 * k, 4.5 * k, 9 * k, c) + ci(x, y - 9 * k, 4 * k, c); };
    var s = mt(210, 14, 'many species, each with its own plant');
    tips.forEach(function (q) { s += pa('M210 138C210 112 ' + q[0] + ' 124 ' + q[0] + ' 82', q[2], 2.4) + fly(q[0], 50, q[2], 1.25) + mt(q[0], 76, q[1], q[2]); });
    s += ln(210, 138, 210, 150, 'ink', 3) + fly(170, 154, 'ink', 1.1) + tx(222, 162, 'one kind of fly comes to Hawaii', { b: 1 });
    return [420, 172, s];
  };

  F.warningcolor = function () {
    var frog = function (x, y, l, c, spots) { var s = ov(x, y, 25, 15, l, c, 2) + ci(x + 23, y - 6, 9, l, c, 2) + ci(x + 27, y - 9, 1.8, 'ink') + pa('M' + (x - 14) + ' ' + (y + 11) + 'q-16 4 -8 12h14M' + (x + 14) + ' ' + (y + 12) + 'q4 8 12 11', c, 2.4); return s + (spots ? ci(x - 8, y - 3, 4.4, 'ink') + ci(x + 5, y + 4, 4.4, 'ink') + ci(x - 16, y + 4, 3, 'ink') : ''); };
    var bird = function (x, y) { return ov(x, y, 20, 12, 'l1', 'c1', 2, -14) + ci(x - 18, y - 12, 8, 'l1', 'c1', 2) + pa('M' + (x - 25) + ' ' + (y - 13) + 'l-10 4l10 3z', 'c1', 1.4, 'c5') + ci(x - 20, y - 14, 1.6, 'ink') + pa('M' + (x + 17) + ' ' + (y - 5) + 'l18 -8l-4 14z', 'c1', 2, 'l1'); };
    var s = mb(100, 18, 'the first time') + mb(316, 18, 'after that');
    s += frog(44, 92, 'l2', 'c2', 1) + bird(136, 66) + mt(100, 142, 'one bite: bitter, and sick') + ln(210, 8, 210, 164, 'grid', 1.4);
    s += frog(258, 92, 'l2', 'c2', 1) + bird(372, 58).replace(/^/, '') + ar(352, 34, 398, 24, 'c1', 2, { dash: '4 3' }) + mt(316, 142, 'the bird sees the colours') + mt(316, 158, 'and stays away');
    return [420, 168, s];
  };

  F.krebsstart = function () {
    var c = function (x, y, n, k, w) { return many(n, function (i) { return ci(x + (i - (n - 1) / 2) * 17, y, 8, 'l' + k, 'c' + k, 1.8) + mb(x + (i - (n - 1) / 2) * 17, y + 4, 'C', 'c' + k, 10.5); }); };
    var s = c(62, 40, 2, 2) + mb(62, 22, 'acetyl-CoA', 'c2') + c(62, 116, 4, 1) + mb(62, 142, 'oxaloacetate', 'c1') + ar(84, 48, 146, 72, 'c2', 2.4) + ar(104, 108, 146, 86, 'c1', 2.4);
    s += c(206, 78, 6, 3) + mb(206, 60, 'citrate', 'c3') + mt(206, 104, '2 + 4 = 6') + ar(262, 78, 300, 78, 'ink', 2.4);
    s += c(350, 100, 4, 1) + mb(350, 126, 'oxaloacetate', 'c1') + ar(330, 72, 330, 46, S, 2) + mb(330, 36, 'CO_2', S) + ar(372, 72, 372, 46, S, 2) + mb(372, 36, 'CO_2', S) + mt(350, 88, '6 − 2 = 4');
    s += pa('M350 134V160H62V152', 'c1', 1.8, 'none', '5 4') + K.head(62, 146, -Math.PI / 2, 'c1', 7) + mt(206, 174, 'ready for the next turn', 'c1');
    return [420, 180, s];
  };

  F.deuterostome = function () {
    var emb = function (x) { return pa('M' + (x - 10) + ' 118A46 46 0 1 1 ' + (x + 10) + ' 118C' + (x + 10) + ' 96 ' + (x + 16) + ' 84 ' + (x + 12) + ' 68Q' + x + ' 56 ' + (x - 12) + ' 68C' + (x - 16) + ' 84 ' + (x - 10) + ' 96 ' + (x - 10) + ' 118Z', 'c1', 3, 'l1'); };
    var s = emb(70) + emb(290) + mb(70, 16, 'protostome') + mb(290, 16, 'deuterostome') + mb(70, 138, 'first opening', 'c2') + mb(290, 138, 'first opening', 'c2');
    s += ar(70, 144, 70, 154, 'c2', 2) + ar(290, 144, 290, 154, 'c2', 2) + mb(70, 170, 'mouth', 'c2') + mb(290, 170, 'anus', 'c2');
    s += tx(130, 66, 'insects') + tx(130, 83, 'worms') + tx(130, 100, 'snails') + tx(350, 66, 'sea stars') + tx(350, 83, 'fish') + tx(350, 100, 'people');
    return [420, 178, s];
  };

  F.estivation = function () {
    var fishy = function (x, y) { return pa('M' + x + ' ' + y + 'q24 -13 60 -4l16 -7v18l-16 -6q-36 9 -60 -1z', 'c4', 1.8, 'l4') + ci(x + 12, y - 2, 1.7, 'ink'); };
    var s = mb(70, 16, 'rain') + mb(210, 16, 'dry season') + mb(350, 16, 'rain again');
    [6, 146, 286].forEach(function (x, k) {
      s += bx(x, 92, 128, 60, '#a9825c', null, 0, 0);
      if (k !== 1) s += bx(x, 44, 128, 48, 'l1') + ln(x, 44, x + 128, 44, 'c1', 2) + fishy(x + 26, 70);
      else s += pa('M' + x + ' 92l14 10l12 -10l18 14l10 -14l20 12l14 -12l18 10l22 -10', '#5d4327', 1.6) + ov(x + 64, 126, 32, 17, '#dfc7a3', '#5d4327', 1.6) + pa('M' + (x + 44) + ' 126C' + (x + 48) + ' 112 ' + (x + 82) + ' 114 ' + (x + 80) + ' 128C' + (x + 76) + ' 140 ' + (x + 54) + ' 138 ' + (x + 60) + ' 130', '#8a3fa0', 7) + ci(x + 210 - x, 46, 15, 'l5', 'c5', 2) + ln(x + 64, 92, x + 64, 109, '#5d4327', 2);
    });
    s += mt(70, 172, 'swims') + mt(210, 172, 'sleeps, breathes a little') + mt(350, 172, 'wakes');
    return [420, 180, s];
  };

  F.horses = function () {
    var horse = function (x, y, k, l) { return pa('M' + x + ' ' + y + 'm' + (-22 * k) + ' ' + (-34 * k) + 'q' + 14 * k + ' ' + (-5 * k) + ' ' + 30 * k + ' ' + (-1 * k) + 'l' + 11 * k + ' ' + (-17 * k) + 'l' + 6 * k + ' ' + (-1 * k) + 'l' + 11 * k + ' ' + 11 * k + 'l' + (-4 * k) + ' ' + 4 * k + 'l' + (-9 * k) + ' ' + (-3 * k) + 'l' + (-5 * k) + ' ' + 17 * k + 'l' + (-2 * k) + ' ' + 24 * k + 'h' + (-4 * k) + 'l' + (-2 * k) + ' ' + (-20 * k) + 'q' + (-10 * k) + ' ' + 2 * k + ' ' + (-22 * k) + ' ' + (-1 * k) + 'l' + (-1 * k) + ' ' + 21 * k + 'h' + (-4 * k) + 'l' + (-1 * k) + ' ' + (-20 * k) + 'q' + (-8 * k) + ' ' + (-8 * k) + ' ' + (-4 * k) + ' ' + (-15 * k) + 'z', 'c5', 1.6, l || 'l5'); };
    var s = ln(8, 112, 412, 112, S, 1.6), foot = function (x, n) { var o = '', k; for (k = 0; k < n; k++) { var main = n === 1 || (n === 3 && k === 1) || n === 4; o += bx(x + (k - (n - 1) / 2) * 12 - (n === 1 ? 9 : main ? 4.5 : 3), 126 + (main ? 0 : 3), n === 1 ? 18 : main ? 9 : 6, main ? 20 : 11, 'l2', 'c2', 1.6, 3); } return o; };
    s += horse(62, 112, 0.62) + horse(204, 112, 1.1) + horse(342, 112, 1.75);
    s += foot(62, 4) + foot(204, 3) + foot(342, 1) + mt(62, 162, '4 toes in front') + mt(204, 162, '3 toes') + mt(342, 162, '1 toe: the hoof');
    s += mt(62, 20, '55 million') + mt(62, 35, 'years ago') + mt(190, 20, '35 million') + mt(190, 35, 'years ago') + mt(318, 28, 'now');
    return [420, 170, s];
  };

  F.punnett16 = function () {
    var g = ['YR', 'Yr', 'yR', 'yr'], x0 = 60, y0 = 30, w = 48, h = 34, s = '', r, k;
    for (k = 0; k < 4; k++) s += mb(x0 + (k + 0.5) * w, y0 - 8, g[k]) + tx(x0 - 10, y0 + (k + 0.5) * h + 5, g[k], { a: 'e', b: 1 });
    for (r = 0; r < 4; r++) for (k = 0; k < 4; k++) {
      var a = g[r], b = g[k], j = function (p, q) { return p <= q ? p + q : q + p; }, t = j(a[0], b[0]) + j(a[1], b[1]), yel = /Y/.test(t), wr = /rr/.test(t), hit = yel && wr, pure = t === 'YYrr';
      s += bx(x0 + k * w, y0 + r * h, w, h, pure ? 'l3' : hit ? 'l5' : 'paper', S, 1.2) + (pure ? bx(x0 + k * w + 1.5, y0 + r * h + 1.5, w - 3, h - 3, 'none', 'c3', 3) : '') + tx(x0 + (k + 0.5) * w, y0 + (r + 0.5) * h + 5, t, { a: 'm', b: hit, c: hit ? 'ink' : S });
    }
    s += bx(274, 40, 18, 14, 'l5', S, 1) + tx(300, 52, 'yellow, wrinkled') + tx(300, 68, '3 of 16') + bx(274, 90, 18, 14, 'l3', 'c3', 2.4) + tx(300, 102, 'and breeds true: YYrr', { b: 1 }) + tx(300, 118, '1 of 16 = 6.25%', { b: 1, c: 'c3' });
    return [440, 172, s];
  };

  F.hexokinase = function () {
    var hex = function (x, y) { var p = [], k; for (k = 0; k < 6; k++) p.push([x + 18 * Math.cos(k * Math.PI / 3), y + 18 * Math.sin(k * Math.PI / 3)]); return pa(poly(p) + 'Z', 'c1', 2.2, 'l1'); };
    var s = bx(110, 28, 304, 134, 'fill', S, 0, 12) + ln(110, 24, 110, 166, 'c5', 7) + tx(118, 20, 'inside the cell', { c: S }) + mt(50, 20, 'blood', S);
    s += hex(46, 92) + mt(46, 126, 'glucose') + ar(70, 92, 140, 92, 'c1', 2.4) + hex(166, 92) + mt(166, 126, 'glucose') + ar(192, 92, 300, 92, 'ink', 2.6) + mb(244, 112, 'hexokinase', 'c3');
    s += mb(208, 52, 'ATP', 'c2') + mb(284, 52, 'ADP', 'c2') + pa('M214 58C224 84 262 84 274 62', 'c2', 2) + K.head(277, 57, -1.1, 'c2', 7);
    s += hex(332, 92) + ln(347, 82, 360, 72, 'ink', 2) + ci(368, 66, 11, 'l2', 'c2', 2) + mb(368, 71, 'P', 'c2') + mt(346, 126, 'glucose-6-') + mt(346, 141, 'phosphate') + mt(200, 154, 'charged: it cannot get out', 'c2');
    return [420, 170, s];
  };

  F.monotreme = function () {
    var s = ln(210, 164, 210, 146, 'ink', 2.6) + pa('M210 146H70V112M210 146H262', 'ink', 2.6) + pa('M262 146V128H210V112M262 128H350V112', 'ink', 2.6);
    [['monotremes', 'lay eggs', 'platypus, echidna', 70, 'c2'], ['marsupials', 'a pouch', 'kangaroo, opossum', 210, 'c4'], ['placentals', 'a placenta', 'whale, bat, human', 350, 'c1']].forEach(function (q, i) {
      s += bx(q[3] - 66, 52, 132, 58, 'l' + q[4][1], q[4], 1.8, 8) + mb(q[3], 71, q[0], q[4]) + mt(q[3], 87, q[1]) + mt(q[3], 102, q[2], null, 11.5);
      s += i === 0 ? ov(q[3] - 12, 32, 9, 12, 'l2', 'c2', 2) + ov(q[3] + 12, 32, 9, 12, 'l2', 'c2', 2) : i === 1 ? pa('M190 20Q210 8 230 20V30Q228 46 210 46T190 30Z', 'c4', 2, 'l4') + ci(210, 20, 6, 'paper', 'c4', 2) : ci(350, 30, 17, 'l1', 'c1', 2) + pa('M344 34q-4 -12 6 -12q10 2 6 12q-6 6 -10 0', 'c1', 2, 'paper') + pa('M356 32q8 0 9 -8', 'c2', 2.4);
    });
    s += tx(220, 166, 'mammals: hair and milk', { b: 1 });
    return [420, 172, s];
  };

  F.spiracles = function () {
    var s = pa('M40 76C80 42 300 38 392 80C300 122 80 116 40 76Z', 'c3', 2, 'l3') + ci(34, 74, 17, 'l3', 'c3', 2) + ci(26, 70, 3.4, 'ink') + pa('M28 58q-8 -26 -24 -32M36 57q0 -28 -8 -40', 'c3', 1.8), k;
    s += pa('M70 90H352', 'c1', 3);
    for (k = 0; k < 8; k++) { var x = 92 + k * 34, y = 106 - Math.max(0, k - 5) * 4; s += ln(x, y, x, 90, 'c1', 2.6) + ln(x, 90, x - 8, 68, 'c1', 1.6) + ln(x, 90, x + 8, 66, 'c1', 1.6) + ln(x - 4, 79, x - 14, 74, 'c1', 1.2) + ln(x + 4, 78, x + 14, 76, 'c1', 1.2) + ci(x, y, 4, 'paper', 'ink', 1.8); if (k % 2) s += ar(x, y + 32, x, y + 8, 'c1', 2); }
    s += pa('M120 114l-14 30M190 116l-10 32M250 116l12 32', 'c3', 2.4) + tx(6, 142, 'spiracles', { b: 1 }) + ln(62, 134, 90, 110, 'ink', 1.2) + mt(230, 28, 'tracheae: tubes of air', 'c1') + ln(230, 33, 226, 66, 'c1', 1.2) + mb(330, 142, 'air', 'c1');
    return [420, 156, s];
  };

  F.kinetochore = function () {
    var s = '', half = function (d) { var X = 210, o = '', t; o += pa('M' + (X + d * 4) + ' 90C' + (X + d * 8) + ' 60 ' + (X + d * 26) + ' 48 ' + (X + d * 22) + ' 22', 'c1', 14) + pa('M' + (X + d * 4) + ' 90C' + (X + d * 8) + ' 120 ' + (X + d * 26) + ' 132 ' + (X + d * 22) + ' 158', 'c1', 14); for (t = -2; t < 3; t++) o += ln(X + d * 22, 90 + t * 6, X + d * 160, 90 + t * 2, 'c3', 2); o += bx(X + d * 18 - 5, 73, 10, 34, 'c2', null, 0, 4) + bx(X + d * 164 - 6, 82, 12, 16, 'c5', null, 0, 3); return o; };
    s += half(-1) + half(1) + ar(140, 62, 96, 62, 'c3', 2) + ar(280, 62, 324, 62, 'c3', 2);
    s += tx(258, 26, 'sister chromatids', { b: 1, c: 'c1' }) + tx(258, 128, 'kinetochore', { b: 1, c: 'c2' }) + ln(262, 116, 236, 100, 'c2', 1.4) + tx(6, 128, 'spindle fibers', { b: 1, c: 'c3' }) + tx(414, 74, 'pole', { a: 'e', b: 1, c: 'c5' }) + tx(6, 74, 'pole', { b: 1, c: 'c5' });
    return [420, 172, s];
  };

  F.nestedvert = function () {
    var s = '';
    [['chordates', 4, 6, 412, 170, 'fill', S], ['vertebrates', 74, 24, 336, 146, 'l1', 'c1'], ['jawed: gnathostomes', 150, 42, 254, 122, 'l3', 'c3'], ['tetrapods', 220, 62, 178, 96, 'l5', 'c5'], ['amniotes', 288, 82, 104, 70, 'l2', 'c2']].forEach(function (q) { s += bx(q[1], q[2], q[3], q[4], q[5], q[6], 1.8, 12) + tx(q[1] + 10, q[2] + 14, q[0], { b: 1, z: 12 }); });
    s += tx(16, 100, 'lancelet') + tx(84, 100, 'lamprey') + tx(160, 100, 'shark') + tx(160, 116, 'salmon') + tx(230, 118, 'frog', { b: 1 }) + tx(298, 114, 'lizard') + tx(298, 129, 'bird') + tx(298, 144, 'mammal');
    return [420, 182, s];
  };

  F.alcferment = function () {
    var c = function (x, y, n, k) { return many(n, function (i) { return ci(x + (i - (n - 1) / 2) * 18, y, 9, 'l' + k, 'c' + k, 1.8) + mb(x + (i - (n - 1) / 2) * 18, y + 4, 'C', 'c' + k, 11); }); };
    var s = c(56, 78, 3, 1) + mb(56, 56, 'pyruvate', 'c1') + ar(94, 78, 158, 78, 'ink', 2.6) + c(204, 78, 2, 2) + mb(204, 56, 'acetaldehyde', 'c2') + ar(240, 78, 326, 78, 'ink', 2.6) + c(368, 78, 2, 3) + mb(368, 56, 'ethanol', 'c3');
    s += pa('M126 74V36', S, 2) + K.head(126, 28, -Math.PI / 2, S, 8) + mb(126, 20, 'CO_2, the bubble', S) + pa('M256 110C262 84 302 84 310 104', 'c4', 2) + K.head(312, 111, 1.4, 'c4', 7) + mt(250, 126, 'NADH', 'c4') + mt(318, 126, 'NAD^+', 'c4');
    s += mt(204, 104, '2 carbons') + mt(56, 104, '3 carbons') + mt(368, 104, '2 carbons') + mt(210, 156, 'The NAD^+ goes back, so glycolysis can go on without oxygen.');
    return [420, 164, s];
  };

  F.cisfat = function () {
    var tail = function (x, y, bent, c) { var d = [], k; for (k = 0; k < 16; k++) { var a = -90 + (k % 2 ? 22 : -22); if (bent && k >= 7) a += k === 7 ? 22 : 36; d.push(a); } var p = chain(x, y, 7.4, d); return ci(x, y - 6, 7, 'c5') + pa(poly(p), c, 2.6) + (bent ? ln(p[7][0] + 3, p[7][1] - 2, p[8][0] + 3, p[8][1] - 2, c, 2) : ''); };
    var s = mb(76, 16, 'saturated: straight') + mb(320, 16, 'cis double bonds: bent', 'c1'), k;
    for (k = 0; k < 9; k++) s += tail(16 + k * 15, 42, 0, S);
    [214, 258, 302, 346, 390].forEach(function (x, i) { s += tail(x - 14, 42, i % 2 === 0, i % 2 === 0 ? 'c1' : S); });
    s += mt(76, 170, 'packed tight: stiff') + mt(320, 170, 'room between: fluid', 'c1');
    return [440, 178, s];
  };

  F.totipotent = function () {
    var s = pa('M20 40C36 34 50 34 62 40C58 80 48 120 41 146C34 120 24 80 20 40Z', 'c2', 2, 'l2') + pa('M41 38C36 24 28 18 22 14M41 38C41 22 42 16 42 8M41 38C46 24 54 18 60 14', 'c3', 2.4) + mt(41, 166, 'carrot') + ar(70, 88, 100, 88, 'ink', 2.2);
    s += ci(130, 88, 18, 'l2', 'c2', 2) + ci(130, 88, 6, 'c2') + mt(130, 126, 'one grown cell') + ar(156, 88, 186, 88, 'ink', 2.2);
    s += dots([[216, 82], [232, 76], [224, 94], [240, 90], [212, 98], [230, 108], [246, 104]], 10, 'l5', 'c5') + mt(230, 136, 'a lump: any') + mt(230, 151, 'cell possible') + ar(264, 88, 294, 88, 'ink', 2.2);
    s += pa('M350 96C358 96 366 96 372 96C370 116 366 132 361 146C356 132 352 116 350 96Z', 'c2', 2, 'l2') + pa('M361 96C352 70 336 58 324 52M361 96C360 66 360 50 360 34M361 96C370 70 386 58 398 52M340 64l-14 2M382 64l14 2M360 60l-11 -10M360 60l11 -10M361 46l-8 -8M361 46l8 -8', 'c3', 2.4) + mt(361, 166, 'a whole new plant', 'c3');
    return [420, 174, s];
  };

  F.oviparous = function () {
    var s = '', body = function (x, c, l) { return ov(x, 78, 52, 30, l, c, 2) + ci(x + 50, 58, 13, l, c, 2) + ci(x + 54, 55, 2, 'ink') + pa('M' + (x - 50) + ' 84q-14 4 -14 14', c, 2.4) + ln(x - 24, 106, x - 24, 124, c, 3) + ln(x + 24, 106, x + 24, 124, c, 3); };
    s += body(66, 'c3', 'l3') + body(210, 'c5', 'l5') + body(354, 'c1', 'l1') + ln(4, 124, 424, 124, S, 1.6);
    [30, 46, 62].forEach(function (x) { s += ov(x + 26, 118, 6, 8, 'paper', 'c3', 1.8); });
    [190, 208, 226].forEach(function (x) { s += ov(x, 80, 7, 10, 'paper', 'c5', 1.8); });
    s += ci(350, 80, 17, 'paper', 'c1', 1.8) + pa('M344 84q-4 -12 6 -12q10 2 6 12q-6 6 -10 0', 'c1', 1.8, 'l1') + pa('M357 82q8 2 10 10', 'c2', 2.6);
    s += mb(66, 20, 'oviparous', 'c3', 14) + mb(210, 20, 'ovoviviparous') + mb(354, 20, 'viviparous') + mt(66, 144, 'eggs hatch outside:', 'c3') + mt(66, 160, 'birds, most fish') + mt(210, 144, 'eggs hatch inside:') + mt(210, 160, 'some snakes, guppies') + mt(354, 144, 'fed by the mother:') + mt(354, 160, 'most mammals');
    return [430, 168, s];
  };

  F.turgor = function () {
    var s = mb(110, 16, 'plant cell') + mb(320, 16, 'animal cell'), k;
    s += bx(48, 34, 124, 104, 'none', 'c3', 9, 12) + bx(54, 40, 112, 92, 'l3', 'c5', 2.4, 10) + bx(70, 54, 80, 62, 'l1', 'c1', 1.8, 14) + mt(110, 89, 'water', 'c1');
    [[4, 86, 42, 86], [216, 86, 178, 86]].forEach(function (q) { s += ar(q[0], q[1], q[2], q[3], 'c1', 2.4); });
    s += ar(110, 56, 110, 42, 'c1', 2) + ar(110, 116, 110, 130, 'c1', 2) + ar(68, 86, 56, 86, 'c1', 2) + ar(152, 86, 164, 86, 'c1', 2);
    s += pa('M346 48A44 44 0 1 0 354 122', 'c5', 2.6, 'l1') + ar(244, 86, 270, 86, 'c1', 2.4) + ar(350, 70, 396, 52, 'c1', 2.4) + ar(354, 86, 404, 86, 'c1', 2.4) + ar(350, 102, 396, 122, 'c1', 2.4);
    s += mt(110, 164, 'the cell wall pushes back: firm', 'c3') + mt(320, 164, 'no wall: it bursts', 'c2');
    return [420, 172, s];
  };

  F.tundranpp = function () {
    return [420, 176, bars([['swamp and marsh', 2000, '2,000', 'c3'], ['tropical rainforest', 2200, '2,200', 'c3'], ['estuary', 1500, '1,500', 'c1'], ['boreal forest', 800, '800', 'c5'], ['tundra', 140, '140', 'c2', 1]].sort(function (a, b) { return b[1] - a[1]; }), { left: 134, top: 4, gap: 29, h: 19, right: 60 }) + mt(210, 168, 'grams of dry matter made on each square meter in a year')];
  };

  F.fruittypes = function () {
    var s = mb(70, 16, 'simple') + mb(210, 16, 'aggregate') + mb(350, 16, 'multiple', 'c5');
    s += ci(54, 80, 24, 'l2', 'c2', 2) + ci(92, 90, 24, 'l2', 'c2', 2) + pa('M54 57C58 36 76 30 84 28C88 40 92 54 92 67', 'c3', 2.4);
    var k, r; for (r = 0; r < 4; r++) for (k = 0; k < 4 - r % 2 - (r === 3 ? 1 : 0); k++) s += ci(210 + (k - (3 - r % 2 - (r === 3 ? 1 : 0)) / 2) * 17, 60 + r * 15, 9.5, 'l6', 'c6', 1.8); s += pa('M210 50V34M210 50l-14 -8M210 50l14 -8', 'c3', 2.4);
    s += ov(350, 92, 30, 38, 'l5', 'c5', 2); for (r = 0; r < 5; r++) for (k = 0; k < 3 + r % 2; k++) { var x = 350 + (k - (2 + r % 2) / 2) * 15, y = 66 + r * 13; if (Math.pow((x - 350) / 30, 2) + Math.pow((y - 92) / 38, 2) < 0.9) s += pa('M' + x + ' ' + (y - 6) + 'l7 6l-7 6l-7 -6z', 'c5', 1.4, 'paper'); } s += pa('M350 54V26M350 54C340 44 334 38 328 28M350 54C360 44 366 38 372 28', 'c3', 3);
    s += mt(70, 148, 'one flower,') + mt(70, 164, 'one ovary: cherry') + mt(210, 148, 'one flower, many') + mt(210, 164, 'ovaries: raspberry') + mt(350, 148, 'many flowers:') + mt(350, 164, 'pineapple', 'c5');
    return [420, 172, s];
  };

  F.autonomic = function () {
    var s = bx(136, 4, 138, 24, 'l2', 'c2', 1.6, 6) + mb(205, 21, 'sympathetic', 'c2') + bx(280, 4, 138, 24, 'l1', 'c1', 1.6, 6) + mb(349, 21, 'parasympathetic', 'c1');
    [['heart', 'faster', 'slower'], ['airways', 'wider', 'narrower'], ['adrenal medulla', 'adrenaline out', 'no nerves to it'], ['digestion', 'slower', 'faster'], ['pupils', 'wider', 'narrower']].forEach(function (q, k) { var y = 50 + k * 25; s += ln(4, y + 8, 418, y + 8, 'grid', 1.2) + tx(6, y, q[0], { b: 1 }) + mt(205, y, q[1]) + mt(349, y, q[2]); });
    return [422, 162, s];
  };

  /* ---------------------------------------------------------------- the fourth 50 questions */

  F.p53 = function () {
    var box = function (x, y, w, h, a, b, c, l) { return bx(x, y, w, h, l || 'fill', c || S, 1.6, 7) + (b ? mb(x + w / 2, y + h / 2 - 2, a, c) + mt(x + w / 2, y + h / 2 + 14, b) : mb(x + w / 2, y + h / 2 + 5, a, c)); };
    var s = pa(wave(8, 50, 60, 10, 40), 'c1', 2.6) + pa(wave(8, 50, 60, 10, 40, Math.PI), 'c3', 2.6) + pa(wave(62, 104, 60, 10, 40), 'c1', 2.6) + pa(wave(62, 104, 60, 10, 40, Math.PI), 'c3', 2.6);
    s += pa('M56 40l-5 14l8 8l-6 16', 'c2', 2.4) + mb(56, 28, 'broken DNA', 'c2') + ar(110, 60, 136, 60, S, 2) + box(140, 38, 96, 44, 'p53', 'builds up', 'c1', 'l1') + ar(238, 60, 264, 60, S, 2) + box(268, 38, 146, 44, 'the cell stops', 'before copying its DNA', 'c5', 'l5');
    s += ar(310, 84, 230, 118, 'c3', 2.4) + ar(370, 84, 370, 118, 'c2', 2.4) + box(120, 122, 170, 40, 'repaired', 'the cell goes on', 'c3', 'l3') + box(306, 122, 110, 40, 'not repaired', 'the cell dies', 'c2', 'l2');
    return [420, 170, s];
  };

  F.zoonoses = function () {
    var s = '', y, R = [['a bite', 'rabies', 'c2'], ['a flea or a tick', 'plague, Lyme disease', 'c5'], ['breath or touch', 'bird flu', 'c1']];
    R.forEach(function (q, k) { y = 28 + k * 54; s += ar(112, y + 22, 344, y + 22, q[2], 2.6) + mb(224, y + 14, q[0], q[2]) + mt(224, y + 39, q[1]); });
    s += pa('M22 40l6 -12l10 8h18l10 -8l4 14c6 14 -6 28 -24 28s-28 -14 -24 -30z', S, 2, 'fill') + ci(38, 48, 2.6, 'ink') + ci(56, 48, 2.6, 'ink') + pa('M44 57h6l-3 4z', 'ink', 1, 'ink');
    s += ov(56, 104, 24, 15, 'l5', 'c5', 2) + ci(82, 104, 6, 'l5', 'c5', 2) + pa('M42 92l-10 -8M52 89l-4 -10M64 90l4 -10M42 116l-10 8M52 119l-4 10M64 118l4 10', 'c5', 2);
    s += pa('M20 164c2 -14 22 -22 40 -12c8 -8 22 -6 24 4l10 4l-10 4c-4 12 -18 18 -34 16c-12 0 -20 -6 -30 -16z', 'c1', 2, 'l1') + ci(78, 156, 2.4, 'ink');
    s += ci(382, 62, 17, 'fill', 'ink', 2) + pa('M356 150v-38q0 -24 26 -24t26 24v38', 'ink', 2, 'fill') + mt(382, 170, 'a person');
    return [420, 184, s];
  };

  F.cyp450 = function () {
    var s = '', O = function (x, y, c, t) { return ci(x, y, 15, c === 'c2' ? 'l2' : 'l1', c, 2) + mb(x, y + 5, t || 'O', c, 14); };
    s += bx(8, 44, 66, 40, 'l4', 'c4', 2, 8) + mb(41, 69, 'drug') + mb(96, 70, 'H', 'ink', 15) + ln(74, 64, 86, 64, 'ink', 2) + mb(120, 70, '+', S, 16) + O(146, 64, 'c2') + O(176, 64, 'c1');
    s += ar(202, 64, 258, 64, S, 2.6) + mt(228, 50, 'P450', S) + mt(228, 86, 'and 2 H', S);
    s += bx(268, 18, 66, 40, 'l4', 'c4', 2, 8) + mb(301, 43, 'drug') + ln(334, 38, 346, 38, 'ink', 2) + O(361, 38, 'c2') + ln(376, 38, 383, 38, 'ink', 2) + mb(391, 43, 'H', 'ink', 15) + mb(284, 120, '+', S, 16) + mb(320, 121, 'H', 'ink', 15) + ln(328, 116, 335, 116, 'ink', 2) + O(350, 116, 'c1') + ln(365, 116, 372, 116, 'ink', 2) + mb(380, 121, 'H', 'ink', 15);
    s += mt(336, 76, 'mixes with water:', 'c2') + mt(336, 91, 'easy to remove', 'c2') + mt(350, 150, 'water');
    s += ci(41, 122, 14, 'l5', 'c5', 2) + mb(41, 127, 'Fe', 'c5') + tx(62, 119, 'iron in the enzyme') + tx(62, 134, 'holds the O_2 and splits it');
    return [424, 156, s];
  };

  F.phosserine = function () {
    var side = function (x, end, c) { return K.mol({ n: [x, 92, 'NH'], a: [x + 34, 72], c: [x + 68, 92], o: [x + 68, 124, 'O'], b: [x + 34, 40, ''], h: [x + 60, 24, 'O', c] }, 'n-a a-c c=o a-b b-h', {}) + ln(x - 18, 80, x - 9, 87, S, 1.8, '3 3') + ln(x + 68, 92, x + 86, 80, S, 1.8, '3 3'); };
    var s = mb(76, 156, 'serine') + side(36, 'OH', 'c2') + ln(104, 24, 109, 24, 'c2', 1.8) + tx(111, 28.5, 'H', { b: 1, c: 'c2', z: 13 });
    s += ar(154, 66, 226, 66, 'c1', 3) + mt(190, 54, 'kinase', 'c1') + mt(190, 84, 'ATP to ADP', S, 11.5);
    s += side(256, 'P', 'c2') + ln(325, 24, 335, 24, 'ink', 1.8) + ci(350, 24, 15, 'l1', 'c1', 2) + mb(350, 29, 'P', 'c1', 14) + tx(370, 29, 'O_3^{2−}', { b: 1, c: 'c1', z: 14 }) + mb(310, 156, 'phosphoserine') + tx(342, 58, 'two negative', { c: 'c1' }) + tx(342, 73, 'charges', { c: 'c1' });
    return [424, 164, s];
  };

  F.angioclades = function () {
    return [420, 140, bars([['eudicots', 210, '210', 'c2', 1], ['monocots', 74, '74', 'c1'], ['magnoliids', 10, '10', 'c1'], ['basal groups', 0.2, 'fewer than 1', 'c1']], { left: 92, top: 6, gap: 34, h: 23, right: 90 })];
  };

  F.progest = function () {
    var g = plot({ at: [46, 12, 260, 128], x: [0, 44], y: [0, 180], xt: [0, 8, 16, 24, 32, 40], yt: [0, 50, 100, 150], xl: 'week of pregnancy', yl: 'progesterone, ng/mL', yw: 32 }), s = bx(g.X(0), 12, g.X(8) - g.X(0), 128, 'l5') + bx(g.X(8), 12, g.X(40) - g.X(8), 128, 'l1') + g.s, P = [[0, 1], [3, 20], [6, 24], [8, 25], [12, 34], [18, 52], [24, 80], [30, 112], [36, 145], [40, 158]];
    s += pa(smooth(P.map(function (q) { return [g.X(q[0]), g.Y(q[1])]; })), 'c2', 3) + pa(poly([[g.X(40), g.Y(158)], [g.X(40.8), g.Y(20)], [g.X(43), g.Y(3)]]), 'c2', 3) + ln(g.X(40), 12, g.X(40), 140, 'ink', 1.4, '4 4');
    s += mt(g.X(4), 30, 'ovary', 'c5') + mt(g.X(22), 30, 'placenta', 'c1') + tx(312, 40, 'birth: it falls,', { b: 1 }) + tx(312, 56, 'and the muscle') + tx(312, 71, 'can contract') + ln(308, 36, g.X(40) + 4, 30, S, 1.2);
    return [420, 176, s];
  };

  F.endospore = function () {
    var cell = function (x) { return bx(x, 46, 104, 52, 'l1', 'c1', 2, 26); }, dna = function (x, y, w, c) { return pa(wave(x, x + w, y, 5, 14), c, 2.6); };
    var s = cell(6) + dna(24, 72, 24, 'c2') + dna(64, 72, 24, 'c2') + mt(58, 124, 'it copies its DNA') + ar(114, 72, 138, 72, S, 2);
    s += cell(142) + dna(160, 72, 34, 'c2') + ci(222, 72, 19, 'l5', 'c5', 3) + dna(212, 72, 20, 'c2') + mt(194, 124, 'one copy is wrapped') + ar(250, 72, 274, 72, S, 2);
    s += ci(322, 72, 36, 'l5', 'c5', 3) + ci(322, 72, 28, 'fill', 'c5', 2) + ci(322, 72, 20, 'paper', 'c5', 1.6) + dna(311, 72, 22, 'c2') + mb(322, 124, 'endospore', 'c5') + tx(366, 60, 'thick', { c: 'c5' }) + tx(366, 75, 'coats', { c: 'c5' });
    s += mt(210, 24, 'no food: the cell saves one copy of its DNA') + mt(210, 150, 'It lives through boiling, drying and years without food.');
    return [420, 158, s];
  };

  F.innate = function () {
    var g = plot({ at: [30, 14, 250, 122], x: [0, 14], y: [0, 1.1], xt: [0, 2, 4, 6, 8, 10, 12, 14], xl: 'days after the germ enters', yl: 'activity', grid: false }), s = g.s;
    s += g.f(function (t) { return 0.8 * Math.exp(-Math.pow((t - 1.4) / 1.6, 2)); }, 0, 14, 'c1', 3) + g.f(function (t) { return Math.exp(-Math.pow((t - 8) / 2.2, 2)) + 0.12 * Math.max(0, Math.min(1, (t - 9) / 3)); }, 0, 14, 'c2', 3);
    s += tx(g.X(2.6), 34, 'innate', { b: 1, c: 'c1' }) + tx(g.X(8), 20, 'T cells', { a: 'm', b: 1, c: 'c2', h: 1 }) + tx(g.X(12.1), g.Y(0.2), 'memory', { a: 'm', c: 'c2', z: 11.5 });
    s += tx(292, 38, 'neutrophils,', { c: 'c1' }) + tx(292, 53, 'macrophages, natural', { c: 'c1' }) + tx(292, 68, 'killer cells: ready now', { c: 'c1' }) + tx(292, 100, 'T cells: each one', { c: 'c2' }) + tx(292, 115, 'fits a single target', { c: 'c2' });
    return [424, 172, s];
  };

  F.hpt = function () {
    var b = function (y, t, c, l) { return bx(36, y, 120, 30, l, c, 2, 7) + mb(96, y + 20, t, c); }, s = b(6, 'hypothalamus', 'c4', 'l4') + b(74, 'pituitary', 'c1', 'l1') + b(142, 'thyroid', 'c5', 'l5');
    s += ar(96, 38, 96, 72, 'c3', 2.8) + tx(106, 60, 'TRH: go', { b: 1, c: 'c3' }) + ar(96, 106, 96, 140, 'c3', 2.8) + tx(106, 128, 'TSH: go', { b: 1, c: 'c3' });
    s += ar(158, 157, 226, 157, 'c5', 2.8) + tx(232, 162, 'T3 and T4', { b: 1, c: 'c5', z: 14 }) + pa('M262 146V21H170', 'c2', 2.4) + pa('M262 89H170', 'c2', 2.4) + ln(166, 12, 166, 30, 'c2', 3.4) + ln(166, 80, 166, 98, 'c2', 3.4);
    s += tx(272, 60, 'too much T3 and T4:', { c: 'c2', b: 1 }) + tx(272, 76, 'fewer orders,', { c: 'c2' }) + tx(272, 92, 'so the thyroid', { c: 'c2' }) + tx(272, 108, 'slows down', { c: 'c2' });
    return [420, 180, s];
  };

  F.xylemstar = function () {
    var s = '', k, a, disc = function (x, c) { return ci(x, 70, 44, 'fill', c || S, c ? 3 : 2); }, X = [52, 158, 264, 370];
    s += disc(X[0], 'c2'); var p = []; for (k = 0; k < 8; k++) { a = (k * 45 - 90) * Math.PI / 180; var d = k % 2 ? 7 : 24; p.push([X[0] + d * Math.cos(a), 70 + d * Math.sin(a)]); } s += pa(poly(p) + 'Z', 'c1', 2, 'c1');
    for (k = 0; k < 4; k++) { a = (k * 90 - 45) * Math.PI / 180; s += ci(X[0] + 17 * Math.cos(a), 70 + 17 * Math.sin(a), 5, 'c3'); }
    s += disc(X[1]); for (k = 0; k < 12; k++) { a = k * 30 * Math.PI / 180; s += k % 2 ? ci(X[1] + 27 * Math.cos(a), 70 + 27 * Math.sin(a), 3.6, 'c3') : ci(X[1] + 25 * Math.cos(a), 70 + 25 * Math.sin(a), 5.5, 'c1'); }
    s += disc(X[2]); for (k = 0; k < 8; k++) { a = k * 45 * Math.PI / 180; s += ci(X[2] + 27 * Math.cos(a), 70 + 27 * Math.sin(a), 5.5, 'c1') + ci(X[2] + 36 * Math.cos(a), 70 + 36 * Math.sin(a), 4, 'c3'); }
    s += disc(X[3]); for (k = 0; k < 22; k++) { a = k * 2.4; var q = 8 * Math.sqrt(k + 0.5); s += ci(X[3] + q * Math.cos(a), 70 + q * Math.sin(a), 2.7, 'c1') + ci(X[3] + (q + 5) * Math.cos(a), 70 + (q + 5) * Math.sin(a), 1.8, 'c3'); }
    s += mb(X[0], 134, 'dicot root', 'c2') + mt(X[1], 134, 'monocot root') + mt(X[2], 134, 'dicot stem') + mt(X[3], 134, 'monocot stem') + ci(150, 155, 5, 'c1') + tx(160, 159, 'xylem') + ci(220, 155, 5, 'c3') + tx(230, 159, 'phloem');
    return [420, 166, s];
  };

  F.dntp = function () {
    var P = function (x, t, on) { return ci(x, 62, 21, on ? 'l2' : 'fill', on ? 'c2' : S, 2.4) + mb(x, 67, 'P', on ? 'c2' : S, 16) + mb(x, 30, t, on ? 'c2' : S); };
    var s = P(40, 'gamma') + ln(61, 62, 75, 62, 'ink', 2) + P(96, 'beta') + ln(117, 62, 143, 62, 'ink', 2) + P(164, 'alpha', true) + ln(185, 62, 208, 62, 'ink', 2) + pa('M208 62l22 -20l26 8v26l-26 8z', 'c1', 2.4, 'l1') + mt(232, 68, 'sugar', 'c1', 11) + ln(256, 56, 276, 46, 'ink', 2) + bx(276, 30, 54, 28, 'l3', 'c3', 2, 6) + mb(303, 49, 'base', 'c3');
    s += ln(130, 42, 130, 84, 'c2', 2.4, '5 4') + mt(76, 108, 'these two leave together', S) + pa('M22 90q46 14 92 0', S, 1.6) + mt(252, 108, 'this part joins the new strand', 'c2') + pa('M146 90q90 14 180 0', 'c2', 1.8);
    s += ar(164, 134, 164, 118, 'c2', 2) + mt(164, 149, 'a label here stays in the DNA', 'c2');
    return [420, 158, s];
  };

  F.serprot = function () {
    var g = plot({ at: [30, 10, 250, 140], x: [0, 10], y: [0, 10], xl: 'the reaction goes on', yl: 'energy', bare: false }), s = g.s, P = function (l) { return smooth(l.map(function (q) { return [g.X(q[0]), g.Y(q[1])]; })); };
    s += pa(P([[0, 4], [1.6, 4], [5, 9.4], [8.4, 2.4], [10, 2.4]]), S, 2.4, 'none', '6 4') + pa(P([[0, 4], [1.2, 4], [3, 6.6], [5, 4.6], [7, 6.2], [8.8, 2.4], [10, 2.4]]), 'c2', 3.2) + g.dot(5, 4.6, 'c1', 5);
    s += tx(g.X(5.9), 24, 'without the enzyme', { c: S }) + mt(g.X(5), g.Y(4.6) + 20, 'intermediate', 'c1') + tx(g.X(0.1), g.Y(4) + 16, 'protein', { z: 11.5 }) + tx(g.X(10), g.Y(2.4) + 16, 'pieces', { a: 'e', z: 11.5 });
    s += tx(296, 66, 'with the enzyme:', { b: 1, c: 'c2' }) + tx(296, 82, 'two low hills') + tx(296, 112, 'The serine holds one', {}) + tx(296, 127, 'piece for a moment.');
    return [424, 170, s];
  };

  F.asci = function () {
    var k, s = pa('M66 150C46 120 44 40 72 20C100 40 98 120 80 150z', 'c2', 2.4, 'l2');
    for (k = 0; k < 8; k++) s += ov(72 + (k % 2 ? 5 : -5), 38 + k * 13, 9, 5.6, 'c2', 'paper', 1.2, -18);
    s += pa('M282 150C286 120 262 96 266 70C268 50 316 50 318 70C322 96 298 120 302 150z', 'c1', 2.4, 'l1');
    [[270, 52], [284, 46], [300, 46], [314, 52]].forEach(function (q) { s += ln(q[0], q[1] + 4, q[0], q[1] - 10, 'c1', 2.4) + ov(q[0], q[1] - 17, 5.6, 8, 'c1', 'paper', 1.2); });
    s += tx(112, 58, 'sac fungi', { b: 1, c: 'c2', z: 14 }) + tx(112, 76, 'eight spores in a sac') + tx(112, 100, 'truffles, morels,') + tx(112, 115, "baker's yeast") + tx(330, 72, 'club fungi', { b: 1, c: 'c1', z: 14 }) + tx(330, 90, 'four spores') + tx(330, 105, 'on a club') + tx(330, 129, 'mushrooms');
    return [420, 158, s];
  };

  F.strs = function () {
    var s = '', row = function (y, n, c, l, who) { var k, t = tx(4, y + 17, who, { b: 1 }); t += ln(74, y + 12, 88, y + 12, S, 4); for (k = 0; k < n; k++) t += bx(88 + k * 25, y, 24, 24, l, c, 1.4, 2) + mt(100 + k * 25, y + 16, 'GATA', 'ink', 8.6); return t + ln(88 + n * 25, y + 12, 104 + n * 25, y + 12, S, 4) + tx(110 + n * 25, y + 17, n + ' times', { b: 1, c: c }); };
    s += row(10, 8, 'c1', 'l1', 'person 1') + row(50, 10, 'c2', 'l2', 'person 2') + tx(4, 104, 'Same place, different length.') + tx(4, 128, 'at one place: many people match') + tx(4, 146, 'at all 20 places: far less than one in a trillion', { b: 1 });
    return [420, 154, s];
  };

  F.lysoroute = function () {
    var s = '', k;
    for (k = 0; k < 3; k++) s += pa('M14 ' + (44 + k * 24) + 'q26 -12 52 0t52 0', 'c1', 9) + pa('M14 ' + (44 + k * 24) + 'q26 -12 52 0t52 0', 'l1', 5.4);
    for (k = 0; k < 10; k++) s += ci(20 + k * 10.4, 34 + (k % 3) * 24 - (k % 2), 2.6, 'c1');
    for (k = 0; k < 4; k++) s += pa('M' + (180 + k * 13) + ' 34q18 34 0 68', 'c5', 8) + pa('M' + (180 + k * 13) + ' 34q18 34 0 68', 'l5', 4.6);
    s += ar(128, 68, 172, 68, S, 2.4) + ci(150, 54, 6, 'l1', 'c1', 1.6) + ar(244, 68, 300, 68, S, 2.4) + ci(270, 54, 6, 'l5', 'c5', 1.6) + ci(350, 68, 42, 'l2', 'c2', 2.6) + mb(350, 64, 'pH 5', 'c2', 15) + mt(350, 82, 'acid', 'c2');
    s += mb(66, 124, 'rough ER', 'c1') + mt(66, 140, 'made here') + mb(206, 124, 'Golgi', 'c5') + mt(206, 140, 'tagged here') + mb(350, 128, 'lysosome', 'c2') + mt(350, 144, 'at work here');
    return [420, 152, s];
  };

  F.stopcodon = function () {
    var C = [['AUG', 'Met'], ['GCU', 'Ala'], ['AAG', 'Lys'], ['UAA', '']], s = '', k;
    s += ln(16, 118, 404, 118, 'c1', 3) + tx(4, 150, 'mRNA', { b: 1, c: 'c1' });
    C.forEach(function (q, k) { var x = 40 + k * 90, on = k === 3; s += bx(x, 104, 76, 28, on ? 'l2' : 'l1', on ? 'c2' : 'c1', 2, 4) + mb(x + 38, 124, q[0], on ? 'c2' : 'ink', 16); if (!on) s += ln(x + 38, 102, x + 38, 74, S, 2) + ci(x + 38, 52, 19, 'l3', 'c3', 2) + mb(x + 38, 57, q[1], 'c3') + (k ? ln(x - 33, 52, x + 19, 52, 'c3', 2.6) : ''); });
    s += bx(306, 62, 84, 38, 'l2', 'c2', 2, 8) + mb(348, 78, 'release', 'c2') + mb(348, 93, 'factor', 'c2') + mt(348, 150, 'stop: no amino acid', 'c2') + mt(168, 20, 'start codon: it does bring an amino acid', S, 11.5) + ln(78, 24, 78, 32, S, 1.2);
    return [420, 158, s];
  };

  F.dogranks = function () {
    var L = [['kingdom', 'Animalia', 'sponges to people'], ['phylum', 'Chordata', 'fish, birds, frogs'], ['class', 'Mammalia', 'mice, whales, bats'], ['order', 'Carnivora', 'cats, bears, seals'], ['family', 'Canidae', 'foxes'], ['genus', 'Canis', 'coyotes'], ['species', 'Canis lupus', 'wolves and dogs']], s = '';
    L.forEach(function (q, k) { var on = k === 3, y = 4 + k * 24.5, w = 268 - k * 20; s += bx(76, y, w, 21, on ? 'l2' : 'fill', on ? 'c2' : S, on ? 2.4 : 1.2, 5) + tx(68, y + 15, q[0], { a: 'e', b: on, c: on ? 'c2' : 'ink' }) + tx(86, y + 15, q[1], { b: on, c: on ? 'c2' : 'ink', i: k > 4 }) + tx(76 + w + 8, y + 15, q[2], { c: S, z: 11.5 }); });
    return [456, 178, s];
  };

  F.indirectif = function () {
    var ab = function (x, y, c, turn) { return '<g transform="rotate(' + turn + ' ' + x + ' ' + y + ')">' + pa('M' + x + ' ' + y + 'v-20M' + x + ' ' + (y - 20) + 'l-15 -15M' + x + ' ' + (y - 20) + 'l15 -15', c, 6) + '</g>'; };
    var s = bx(20, 138, 236, 14, 'fill', S, 1.4, 5) + pa('M124 138v-20h24v20z', 'c3', 2, 'l3') + ab(136, 78, 'c1', 180);
    s += ab(98, 56, 'c5', 122) + ab(174, 56, 'c5', -122) + ci(90, 50, 9, 'c2') + ci(182, 50, 9, 'c2');
    [[90, 50], [182, 50]].forEach(function (q) { for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += ln(q[0] + 13 * Math.cos(a), q[1] + 13 * Math.sin(a), q[0] + 19 * Math.cos(a), q[1] + 19 * Math.sin(a), 'c2', 1.8); } });
    s += tx(268, 48, 'red dye (RFP)', { b: 1, c: 'c2' }) + tx(268, 78, 'second antibody:', { b: 1, c: 'c5' }) + tx(268, 93, 'from a goat, against rabbit', { c: 'c5', z: 11.5 }) + tx(268, 118, 'first antibody: rabbit', { b: 1, c: 'c1' }) + tx(268, 144, 'the protein', { b: 1, c: 'c3' });
    return [424, 160, s];
  };

  F.nadcycle = function () {
    var s = bx(20, 14, 150, 40, 'l1', 'c1', 2, 8) + mb(95, 39, 'glycolysis', 'c1', 14) + bx(20, 116, 150, 40, 'l5', 'c5', 2, 8) + mb(95, 141, 'fermentation', 'c5', 14);
    s += pa('M172 34C236 34 236 136 178 136', 'c2', 3) + K.head(172, 136, Math.PI, 'c2', 10) + pa('M18 136C-4 120 -2 50 12 36', 'c3', 3) + K.head(18, 34, -0.6, 'c3', 10);
    s += tx(230, 72, 'NADH: carries', { b: 1, c: 'c2' }) + tx(230, 88, 'two electrons', { c: 'c2' }) + tx(24, 82, 'NAD^+: empty,', { b: 1, c: 'c3' }) + tx(24, 98, 'ready again', { c: 'c3' });
    s += tx(178, 24, 'sugar to pyruvate, 2 ATP') + tx(240, 140, 'pyruvate to lactate,') + tx(240, 156, 'or to ethanol and CO_2');
    return [420, 166, s];
  };

  F.barriers = function () {
    var s = '', A = [['habitat', 0], ['season (temporal)', 0], ['courtship', 0], ['sperm and egg (gametic)', 0]], B = [['the hybrid dies', 0], ['it is sterile: a mule', 0], ['weak offspring:', 1], ['hybrid breakdown', 1]];
    s += mb(92, 16, 'before the zygote', 'c1') + mb(332, 16, 'after the zygote', 'c2') + bx(4, 24, 178, 122, 'l1', 'c1', 1.6, 8) + bx(246, 24, 170, 122, 'l2', 'c2', 1.6, 8);
    A.forEach(function (q, k) { s += mt(93, 48 + k * 26, q[0]); });
    s += mt(331, 48, B[0][0]) + mt(331, 74, B[1][0]) + mb(331, 108, B[2][0], 'c2') + mb(331, 124, B[3][0], 'c2');
    s += ln(214, 14, 214, 52, 'ink', 2, '5 4') + ln(214, 106, 214, 150, 'ink', 2, '5 4') + ci(214, 76, 20, 'l5', 'c5', 2.4) + ci(214, 76, 7, 'c5') + mb(214, 166, 'zygote');
    return [420, 172, s];
  };

  F.mstahl = function () {
    var s = '', T = [['start', [[108, 1, 'c2']]], ['1 round', [[84, 1, 'c4']]], ['2 rounds', [[60, 0.5, 'c1'], [84, 0.5, 'c4']]], ['3 rounds', [[60, 0.75, 'c1'], [84, 0.25, 'c4']]]];
    T.forEach(function (q, k) { var x = 90 + k * 60; s += pa('M' + (x - 15) + ' 22v96q0 16 15 16t15 -16v-96', S, 2, 'fill'); q[1].forEach(function (b) { s += bx(x - 14, b[0] - 5, 28, 3 + 9 * b[1], b[2]) + tx(x, b[0] - 9, b[1] === 1 ? 'all' : b[1] === 0.5 ? '1/2' : b[1] === 0.75 ? '3/4' : '1/4', { a: 'm', z: 10.5 }); }); s += mt(x, 152, q[0], null, 12); });
    s += tx(68, 65, 'light', { a: 'e', c: 'c1', b: 1 }) + tx(68, 90, 'half', { a: 'e', c: 'c4', b: 1 }) + tx(68, 114, 'heavy', { a: 'e', c: 'c2', b: 1 });
    var st = function (y, a, b, t) { return ln(312, y, 348, y, a, 5) + ln(312, y + 9, 348, y + 9, b, 5) + tx(358, y + 9, t); };
    s += st(34, 'c2', 'c2', 'old, old') + st(76, 'c2', 'c1', 'old, new') + st(118, 'c1', 'c1', 'new, new');
    return [420, 160, s];
  };

  F.mycorrhiza = function () {
    var s = pa('M0 34H420', S, 2) + pa('M196 0V34', 'c3', 9) + pa('M196 34C198 70 190 90 176 116M196 48C226 66 236 76 248 96', '#a9835a', 9), k, th = function (d) { return pa(d, 'c2', 1.6); };
    s += pa('M150 14q20 -16 44 6q-26 10 -44 -6M200 10q22 -18 46 2q-22 14 -46 -2', 'c3', 1.6, 'l3');
    [[176, 116, 40, 170], [180, 104, 80, 130], [182, 92, 60, 76], [178, 114, 150, 176], [177, 116, 210, 178], [246, 92, 330, 70], [248, 96, 350, 110], [248, 96, 300, 172], [240, 84, 300, 56]].forEach(function (q, k) { var mx = (q[0] + q[2]) / 2 + (k % 2 ? 14 : -12), my = (q[1] + q[3]) / 2 + (k % 3 ? 12 : -10); s += th('M' + q[0] + ' ' + q[1] + 'Q' + mx + ' ' + my + ' ' + q[2] + ' ' + q[3]) + th('M' + mx + ' ' + my + 'q' + (q[2] - q[0]) * 0.2 + ' ' + (k % 2 ? -22 : 22) + ' ' + (q[2] - q[0]) * 0.36 + ' ' + (k % 2 ? -14 : 26)); });
    s += ar(326, 146, 262, 120, 'c1', 2.6) + tx(330, 146, 'phosphorus', { c: 'c1', b: 1 }) + tx(330, 161, 'and water', { c: 'c1', b: 1 }) + ar(206, 92, 134, 100, 'c5', 2.6) + tx(8, 104, 'sugar for the', { c: 'c5', b: 1 }) + tx(8, 119, 'fungus', { c: 'c5', b: 1 }) + tx(258, 22, 'root: thick') + tx(338, 84, 'threads: thin', { c: 'c2' });
    return [420, 182, s];
  };

  F.tiktaalik = function () {
    var body = function (y, c, l, flat) { return pa('M40 ' + y + 'C64 ' + (y - (flat ? 9 : 17)) + ' 130 ' + (y - 17) + ' 190 ' + (y - 5) + 'l22 ' + (flat ? -8 : -13) + 'v' + (flat ? 18 : 28) + 'l-22 -8C130 ' + (y + 18) + ' 64 ' + (y + (flat ? 9 : 16)) + ' 40 ' + y + 'Z', c, 2, l); };
    var s = body(28, S, 'fill') + ci(58, 24, 2.4, 'ink') + pa('M82 41l-8 12h14l6 -12M156 38l-6 12h13l6 -13', S, 1.8, 'fill');
    s += body(88, 'c2', 'l2', true) + ci(60, 80, 2.4, 'ink') + ci(66, 80, 2.4, 'ink') + pa('M90 100l-8 12l-14 6M150 98l-4 12l-10 5', 'c2', 5) + pa('M68 118l-8 -4M68 118l-9 1M68 118l-7 5', 'c2', 1.8);
    s += body(148, S, 'fill', true) + ci(60, 141, 2.4, 'ink') + pa('M90 160l-8 10l-8 8M156 158l6 10l-6 10', S, 5) + pa('M74 178l-8 -2M74 178l-6 4M156 178l-8 -1M156 178l-5 4', S, 2);
    s += tx(230, 24, '385 million years: a fish', { b: 1 }) + tx(230, 40, 'fins with a few strong bones') + tx(230, 82, '375 million years: Tiktaalik', { b: 1, c: 'c2' }) + tx(230, 98, 'fins with an elbow and a wrist,') + tx(230, 113, 'a neck, eyes on top') + tx(230, 148, '365 million years: legs', { b: 1 }) + tx(230, 164, 'and feet with eight toes');
    return [424, 188, s];
  };

  F.tendril = function () {
    var s = '', k, cx = 208, cy = 88, n = 20, a, b, seg = function (a0, a1, r0, r1, l) { return pa('M' + pt(a0, r0) + 'A' + r0 + ' ' + r0 + ' 0 0 1 ' + pt(a1, r0) + 'L' + pt(a1, r1) + 'A' + r1 + ' ' + r1 + ' 0 0 0 ' + pt(a0, r1) + 'Z', 'paper', 1.2, l); };
    function pt(t, r) { t = t * Math.PI / 180; return (cx + r * Math.cos(t)).toFixed(1) + ' ' + (cy + r * Math.sin(t)).toFixed(1); }
    s += ci(cx, cy, 30, '#b58b5c', '#7a5a36', 2) + ci(cx, cy, 19, 'none', '#7a5a36', 1) + ci(cx, cy, 9, 'none', '#7a5a36', 1) + tx(cx, cy + 4, '', {});
    for (k = 0; k < 9; k++) s += seg(-200 + k * 28, -200 + (k + 1) * 28, 46, 62, 'c3') + seg(-200 + k * 28, -200 + (k + 1) * 28, 32, 45, 'c5');
    s += mb(cx, 176, 'the stick') + ln(cx, 164, cx, 122, S, 1.2) + tx(286, 40, 'far side:', { b: 1, c: 'c3' }) + tx(286, 56, 'long cells', { c: 'c3' }) + ln(282, 44, 262, 54, 'c3', 1.4) + tx(8, 74, 'touched side:', { b: 1, c: 'c5' }) + tx(8, 90, 'short cells', { c: 'c5' }) + ln(92, 80, 168, 86, 'c5', 1.4);
    return [420, 182, s];
  };

  F.adrenalcap = function () {
    var kid = function (x, f) { return pa('M' + x + ' 62C' + (x + f * 44) + ' 52 ' + (x + f * 48) + ' 142 ' + x + ' 138C' + (x - f * 20) + ' 134 ' + (x - f * 8) + ' 112 ' + (x - f * 6) + ' 100C' + (x - f * 8) + ' 88 ' + (x - f * 20) + ' 68 ' + x + ' 62Z', 'c2', 2, 'l2'); };
    var s = kid(60, -1) + kid(124, 1) + pa('M36 66C38 40 62 36 72 62C62 54 46 56 36 66Z', 'c5', 2.2, 'l5') + pa('M148 66C146 40 122 36 112 62C122 54 138 56 148 66Z', 'c5', 2.2, 'l5') + mt(92, 160, 'kidneys') + mb(92, 26, 'adrenal glands', 'c5');
    s += ln(148, 50, 208, 40, S, 1.2, '4 3') + ln(148, 66, 208, 132, S, 1.2, '4 3') + pa('M206 128C206 52 252 30 292 88C300 104 298 122 296 132C276 100 232 100 206 128Z', 'c5', 2.4, 'l5') + pa('M224 104C228 72 252 60 278 98C260 86 238 88 224 104Z', 'c1', 2, 'l1');
    s += tx(306, 62, 'outside:', { b: 1, c: 'c5' }) + tx(306, 78, 'steroids') + tx(306, 93, 'such as cortisol') + ln(302, 62, 276, 68, S, 1.2) + tx(306, 124, 'inside:', { b: 1, c: 'c1' }) + tx(306, 140, 'adrenaline') + ln(302, 122, 258, 86, S, 1.2);
    return [420, 168, s];
  };

  F.auxcyt = function () {
    var s = '', D3 = [70, 210, 350], dish = function (x) { return ov(x, 96, 56, 14, 'fill', S, 2) + pa('M' + (x - 24) + ' 92q0 -16 14 -14q8 -10 18 0q16 -4 16 14z', 'c5', 2, 'l5'); };
    s += dish(D3[0]) + pa('M60 96q-6 14 -16 22M72 98q0 14 -2 24M84 96q6 12 14 20', 'c2', 2.6) + dish(D3[1]) + dish(D3[2]) + pa('M340 80q-4 -20 -14 -30M352 76v-34M364 80q4 -18 14 -26', 'c3', 2.6) + ov(324, 46, 9, 5, 'l3', 'c3', 1.6, 40) + ov(352, 36, 5, 9, 'l3', 'c3', 1.6) + ov(380, 50, 9, 5, 'l3', 'c3', 1.6, -40);
    s += mb(70, 142, 'roots', 'c2') + mb(210, 142, 'a clump of cells') + mb(350, 142, 'shoots', 'c3');
    s += ar(96, 169, 292, 169, S, 1.8, { both: 1 }) + tx(14, 173, 'much auxin', { b: 1, c: 'c2' }) + tx(406, 173, 'much cytokinin', { a: 'e', b: 1, c: 'c3' });
    return [420, 182, s];
  };

  F.mutations = function () {
    var R = [['UAC', 1, 'tyrosine', 'the normal codon', S], ['UAU', 2, 'tyrosine', 'silent', 'c3'], ['UGC', 1, 'cysteine', 'missense', 'c5'], ['UAA', 2, 'stop', 'nonsense', 'c2']], s = '';
    R.forEach(function (q, k) { var y = 6 + k * 38; q[0].split('').forEach(function (b, i) { var on = k && b !== 'UAC'[i]; s += bx(20 + i * 32, y, 30, 30, on ? 'l2' : 'l1', on ? 'c2' : 'c1', on ? 2.6 : 1.4, 4) + mb(35 + i * 32, y + 21, b, on ? 'c2' : 'ink', 16); }); s += ar(126, y + 15, 164, y + 15, S, 2) + mb(210, y + 20, q[2], q[2] === 'stop' ? 'c2' : 'ink', 14) + tx(268, y + 20, q[3], { b: !!k, c: k ? q[4] : 'soft', z: 14 }); });
    return [420, 162, s];
  };

  F.snail = function () {
    var s = '', k, p = [], a, r0;
    s += pa('M64 142C60 128 90 122 120 126H300C330 122 336 100 344 84C352 72 372 78 370 96C368 124 350 146 320 146H70Z', S, 2, 'fill') + ln(350, 80, 344, 56, S, 2.4) + ln(364, 80, 372, 58, S, 2.4) + ci(344, 54, 3.4, 'ink') + ci(372, 56, 3.4, 'ink');
    s += pa('M128 128C84 70 150 6 218 24C270 38 290 90 262 128Z', 'c5', 2.4, 'l5');
    for (k = 0; k <= 60; k++) { a = k / 60 * 4.4 * Math.PI; r0 = 50 * (1 - k / 66); p.push([192 + r0 * 1.15 * Math.cos(a + 0.7), 78 + r0 * Math.sin(a + 0.7)]); }
    s += pa(smooth(p), 'c5', 2) + pa('M140 126C180 114 226 114 266 124C274 104 272 84 268 70', 'c2', 5);
    s += tx(284, 30, 'mantle: adds shell', { b: 1, c: 'c2' }) + tx(284, 46, 'here, at the opening', { c: 'c2' }) + ln(300, 50, 274, 82, 'c2', 1.4) + tx(6, 40, 'the oldest part', { c: 'c5' }) + tx(6, 55, 'is in the middle', { c: 'c5' }) + ln(96, 50, 184, 76, 'c5', 1.3) + mt(196, 162, 'foot');
    return [420, 168, s];
  };

  F.oddsratio = function () {
    var s = '', row = function (y, t, a, b, o) { var i, r = tx(4, y + 24, t, { b: 1 }); for (i = 0; i < 4; i++) r += ci(118 + i * 34, y + 20, 13, i < a ? 'c2' : 'paper', i < a ? 'c2' : S, 2); return r + tx(262, y + 16, 'odds = ' + a + ' to ' + b, { z: 13.5 }) + tx(262, y + 34, o, { b: 1, z: 13.5 }); };
    s += row(4, 'smokers', 2, 2, '= 1') + row(54, 'non-smokers', 1, 3, '= 1/3') + ln(4, 104, 416, 104, 'grid', 1.4) + mb(210, 130, 'odds ratio = 1 ÷ 1/3 = 3', 'c2', 16) + ci(118, 152, 6, 'c2') + tx(130, 156, 'cancer') + ci(200, 152, 6, 'paper', S, 1.6) + tx(212, 156, 'no cancer');
    return [420, 162, s];
  };

  F.calvinplace = function () {
    var s = ov(190, 88, 180, 78, 'l3', 'c3', 3) + ov(190, 88, 172, 70, 'none', 'c3', 1.4), k, j;
    [66, 128, 190].forEach(function (x, i) { for (k = 0; k < 4 + (i % 2); k++) s += bx(x - 22, 62 + k * 12, 44, 9, 'c3', 'paper', 1, 4); if (i) s += ln(x - 40, 78, x - 22, 78, 'c3', 3); });
    s += pa('M278 60a30 30 0 1 1 -14 6', 'c2', 3) + K.head(262, 68, 2.6, 'c2', 10) + mb(282, 86, 'Calvin', 'c2') + mb(282, 101, 'cycle', 'c2');
    s += mt(128, 140, 'light reactions', 'ink') + ar(216, 84, 246, 84, 'c5', 2.4) + mt(231, 74, 'ATP,', 'c5', 11) + mt(231, 102, 'NADPH', 'c5', 11) + tx(376, 40, 'stroma', { b: 1 }) + tx(376, 55, '(liquid)') + ln(372, 42, 338, 58, S, 1.3) + ar(390, 116, 316, 100, S, 2) + tx(376, 132, 'CO_2') + ln(66, 58, 60, 22, S, 1.3) + tx(4, 16, 'thylakoids', { b: 1 });
    return [424, 170, s];
  };

  F.barrbody = function () {
    var X = function (x, y, k, c) { return pa('M' + (x - 14 * k) + ' ' + (y - 24 * k) + 'Q' + (x + 13) + ' ' + y + ' ' + (x - 14 * k) + ' ' + (y + 24 * k) + 'M' + (x + 14 * k) + ' ' + (y - 24 * k) + 'Q' + (x - 13) + ' ' + y + ' ' + (x + 14 * k) + ' ' + (y + 24 * k), c, 7 * k); };
    var s = X(60, 60, 1, 'c1') + X(130, 60, 1, 'c2') + mt(95, 110, 'two X chromosomes') + ar(166, 60, 212, 60, S, 2.6) + ov(296, 74, 74, 62, 'fill', S, 2.4) + pa('M250 74C262 40 280 100 296 62S330 104 340 66', 'c1', 3) + ov(326, 118, 14, 9, 'c2', 'paper', 1.6, -30);
    s += tx(380, 60, 'works', { b: 1, c: 'c1' }) + ln(376, 58, 344, 66, 'c1', 1.3) + tx(352, 148, 'Barr body', { b: 1, c: 'c2' }) + ln(352, 138, 338, 124, 'c2', 1.3) + mt(296, 158, 'nucleus') + tx(8, 142, 'Each cell picks one at random,') + tx(8, 157, 'and its daughters keep the choice.');
    return [424, 166, s];
  };

  F.fairyring = function () {
    var s = bx(0, 0, 420, 178, 'l3'), k, a, x = 142, y = 90;
    for (k = 0; k < 30; k++) { a = k * 12 * Math.PI / 180; s += ln(x + 54 * Math.cos(a), y + 34 * Math.sin(a), x + 114 * Math.cos(a + 0.06), y + 74 * Math.sin(a + 0.06), 'paper', 1.6); }
    s += ov(x, y, 50, 31, '#d9c79a');
    for (k = 0; k < 16; k++) { a = (k * 22.5 - 90) * Math.PI / 180; var X = x + 112 * Math.cos(a), Y = y + 72 * Math.sin(a); s += bx(X - 2.6, Y - 4, 5.2, 11, '#fff7e8', '#8a5a34', 1) + pa('M' + (X - 9) + ' ' + (Y - 2) + 'q9 -15 18 0z', '#8a5a34', 1.4, '#c98a54'); }
    s += tx(x, y - 3, 'food used up', { a: 'm', z: 11.5, c: '#3a2c1c' }) + tx(x, y + 11, 'here', { a: 'm', z: 11.5, c: '#3a2c1c' }) + ar(258, 90, 300, 90, 'ink', 2.4) + tx(306, 78, 'the threads', {}) + tx(306, 94, 'grow outward', { b: 1 }) + tx(306, 110, 'year by year') + tx(270, 24, 'mushrooms at the edge') + ln(266, 22, 222, 30, 'ink', 1.2);
    return [420, 178, s];
  };

  F.broca = function () {
    var s = pa('M60 100C40 60 78 18 150 14C230 4 316 24 330 78C336 104 316 124 286 122C270 140 226 140 206 132C170 146 120 142 112 122C86 124 68 116 60 100Z', S, 2.4, 'fill') + pa('M286 122C300 130 296 152 270 154C250 154 240 146 236 136', S, 2, 'fill') + pa('M112 122C140 108 170 100 230 84', S, 2) + pa('M196 14C190 40 200 60 188 94', S, 1.6);
    s += ov(122, 92, 24, 16, 'l2', 'c2', 2.6) + ov(250, 92, 24, 16, 'l1', 'c1', 2.6) + pa('M146 80C176 50 212 54 232 78', 'c4', 2.6, 'none', '6 4') + tx(4, 158, 'front', { c: S }) + mt(150, 40, 'frontal lobe', S);
    s += tx(4, 28, "Broca's area:", { b: 1, c: 'c2' }) + tx(4, 43, 'speaking', { c: 'c2' }) + ln(38, 50, 104, 82, 'c2', 1.3) + tx(340, 60, "Wernicke's", { b: 1, c: 'c1' }) + tx(340, 75, 'area:', { b: 1, c: 'c1' }) + tx(340, 90, 'understanding', { c: 'c1' }) + ln(336, 76, 275, 90, 'c1', 1.3) + mt(200, 164, 'the left side of the brain');
    return [432, 170, s];
  };

  F.gapjunction = function () {
    var s = '', k, mem = function (y) { var t = '', x; for (x = 14; x < 410; x += 13) if (Math.abs(x - 118) > 25 && Math.abs(x - 300) > 25) t += ci(x, y, 4.6, 'c5') + ci(x, y + 34, 4.6, 'c5') + ln(x - 2, y + 5, x - 2, y + 16, 'c5', 1.4) + ln(x + 2, y + 5, x + 2, y + 16, 'c5', 1.4) + ln(x - 2, y + 18, x - 2, y + 29, 'c5', 1.4) + ln(x + 2, y + 18, x + 2, y + 29, 'c5', 1.4); return t; };
    s += mem(42) + mem(100);
    [118, 300].forEach(function (x) { [[36, 48], [92, 48]].forEach(function (q, i) { s += bx(x - 22, q[0] + (i ? -4 : 0), 13, 52, i ? 'l1' : 'l2', i ? 'c1' : 'c2', 2, 5) + bx(x + 9, q[0] + (i ? -4 : 0), 13, 52, i ? 'l1' : 'l2', i ? 'c1' : 'c2', 2, 5); }); });
    s += ar(118, 18, 118, 160, 'c3', 2.6, { both: 1 }) + ci(300, 58, 4, 'c3') + ci(300, 84, 4, 'c3') + ci(300, 112, 4, 'c3') + tx(140, 20, 'ions and small molecules', { c: 'c3', b: 1 }) + tx(6, 20, 'cell 1', { b: 1 }) + tx(6, 164, 'cell 2', { b: 1 }) + tx(330, 92, 'gap', { c: S }) + tx(140, 164, 'six proteins make each half', {});
    return [420, 172, s];
  };

  F.lariat = function () {
    var ex = function (x, y, w, t, c) { return bx(x, y, w, 24, c === 'c1' ? 'l1' : 'l3', c, 2, 4) + mb(x + w / 2, y + 17, t, c); };
    var s = ex(10, 20, 80, 'exon 1', 'c1') + ln(90, 32, 210, 32, 'c2', 4) + mt(150, 22, 'intron', 'c2') + ex(210, 20, 80, 'exon 2', 'c3') + tx(306, 37, 'pre-mRNA') + ar(150, 46, 150, 68, S, 2.4) + tx(164, 62, 'the spliceosome bends and cuts', { c: S });
    s += ex(210, 108, 80, 'exon 1', 'c1') + ex(290, 108, 80, 'exon 2', 'c3') + mt(290, 152, 'joined: ready to be read');
    s += ci(84, 106, 26, 'none', 'c2', 4) + pa('M84 132q-2 18 -22 24', 'c2', 4) + ci(84, 132, 4.5, 'c2') + tx(114, 146, 'the intron,', { c: 'c2' }) + tx(114, 161, 'a loop', { c: 'c2' });
    return [420, 168, s];
  };

  F.pseudogene = function () {
    var g = function (x, y, c, l, t, bad) { var s = ln(x - 14, y + 13, x + 114, y + 13, S, 3) + bx(x, y, 100, 26, l, c, 2, 4) + mb(x + 50, y + 18, t, c); (bad || []).forEach(function (d) { s += pa('M' + (x + d - 5) + ' ' + (y - 9) + 'l10 10m0 -10l-10 10', 'c2', 2.4); }); return s; };
    var s = g(16, 66, 'c1', 'l1', 'gene') + ar(136, 78, 176, 50, S, 2.2) + ar(136, 82, 176, 110, S, 2.2) + mt(150, 34, 'copied', S) + g(196, 34, 'c1', 'l1', 'gene') + g(196, 100, 'c5', 'l5', 'second copy', [16, 48, 82]);
    s += tx(320, 44, 'keeps the job', { c: 'c1', b: 1 }) + tx(320, 59, 'mutations here', { z: 11.5 }) + tx(320, 73, 'would do harm', { z: 11.5 }) + tx(320, 110, 'free to change', { c: 'c2', b: 1 }) + tx(320, 125, 'until it is broken:', { z: 11.5 }) + tx(320, 139, 'a pseudogene', { z: 11.5, b: 1 });
    return [420, 150, s];
  };

  F.cytofibers = function () {
    /* 1 nanometer is 1.6 units: 7, 10 and 25 nanometers thick */
    var u = 1.6, s = '', k, x;
    for (k = 0; k < 30; k++) { x = 100 + k * 6; s += ci(x, 28 + 3.2 * Math.sin(k * 0.62), 3.2, 'c2') + ci(x + 3, 28 - 3.2 * Math.sin(k * 0.62), 3.2, 'l2', 'c2', 1); }
    for (k = 0; k < 4; k++) s += pa(wave(100, 278, 78, 5.6, 60, k * Math.PI / 2), 'c5', 3.6);
    for (k = 0; k < 27; k++) for (var j = 0; j < 6; j++) s += ci(102 + k * 6.6, 122 + j * 6.4 + (k % 2) * 1.2, 3.2, (k + j) % 2 ? 'l1' : 'c1', 'c1', 0.8);
    s += tx(4, 32, 'microfilament', { b: 1, c: 'c2' }) + tx(4, 82, 'intermediate', { b: 1, c: 'c5' }) + tx(4, 142, 'microtubule', { b: 1, c: 'c1' });
    s += tx(296, 26, 'actin, 7 nm', { b: 1, c: 'c2' }) + tx(296, 41, 'two strands, wound') + tx(296, 76, 'keratin and others, 10 nm', { z: 12 }) + tx(296, 91, 'like a rope') + tx(296, 136, 'tubulin, 25 nm') + tx(296, 151, 'a hollow tube');
    return [440, 168, s];
  };

  F.label16 = function () {
    var chain = function (y, p) { var s = ''; for (var k = 0; k < 6; k++) { var x = 118 + k * 40, on = k < 2; s += (k ? ln(x - 26, y, x - 14, y, 'ink', 2) : '') + ci(x, y, 14, on ? 'c2' : 'fill', on ? 'c2' : S, 2) + tx(x, y + 4.5, k + 1, { a: 'm', b: 1, c: on ? 'paper' : 'ink' }); if (p && (k === 0 || k === 5)) s += ci(x, y - 28, 9, 'l5', 'c5', 1.8) + mb(x, y - 24, 'P', 'c5', 11.5) + ln(x, y - 19, x, y - 14, 'c5', 1.8); } return s; };
    var s = tx(4, 30, 'glucose', { b: 1 }) + chain(26) + ar(218, 44, 218, 66, S, 2.2) + tx(232, 60, 'three steps, no C–C bond is cut', { c: S, z: 11.5 }) + tx(4, 104, 'fructose', { b: 1 }) + tx(4, 119, '1,6-bisphosphate', { z: 11.5 }) + chain(106, true);
    s += ln(218, 122, 218, 158, 'c4', 2.4, '5 4') + tx(228, 142, 'aldolase cuts here,', { c: 'c4' }) + tx(228, 157, 'one step later', { c: 'c4' }) + ci(118, 146, 7, 'c2') + tx(130, 150, 'labeled');
    return [420, 164, s];
  };

  F.earbones = function () {
    var s = pa('M0 70H92M0 112H92', S, 2.4) + ln(92, 58, 104, 126, 'c2', 5) + ar(14, 91, 78, 91, S, 2.4) + mt(46, 84, 'sound', S);
    s += pa('M100 104L118 60Q122 40 138 46Q150 54 142 68', 'c5', 9) + pa('M142 56Q168 46 172 66L176 108', 'c1', 9) + pa('M176 108L206 104M176 108L206 122M208 98V128', 'c3', 5.4);
    s += bx(214, 92, 7, 42, 'c4', null, 0, 3) + pa('M224 60C290 50 360 60 356 108C352 150 268 156 224 146Z', S, 2, 'fill') + pa('M250 104c0 -22 48 -26 54 2c2 22 -34 24 -34 4c0 -12 18 -10 18 0', 'c1', 2) + mt(300, 76, 'inner ear');
    s += mb(66, 150, 'eardrum', 'c2') + ln(78, 138, 97, 112, 'c2', 1.3) + mt(112, 26, 'malleus', 'c5') + ln(118, 30, 130, 42, 'c5', 1.3) + mt(180, 26, 'incus', 'c1') + ln(176, 30, 166, 48, 'c1', 1.3) + mt(174, 150, 'stapes', 'c3') + ln(178, 138, 190, 118, 'c3', 1.3) + tx(222, 166, 'oval window: small', { c: 'c4' }) + ln(226, 154, 218, 138, 'c4', 1.3);
    return [420, 172, s];
  };

  F.breathdrive = function () {
    var a = plot({ at: [40, 24, 148, 100], x: [36, 50], y: [0, 40], xt: [36, 40, 44, 48], yt: [0, 10, 20, 30, 40], xl: 'CO_2 in the blood, mmHg', yl: 'breath, L per min', yw: 26 }), b = plot({ at: [256, 24, 148, 100], x: [100, 30], y: [0, 40], xt: [100, 80, 60, 40], yt: [0, 10, 20, 30, 40], xl: 'O_2 in the blood, mmHg' });
    var s = a.s + b.s + a.f(function (x) { return x < 38 ? 5 : 5 + (x - 38) * 2.5; }, 36, 50, 'c2', 3) + b.f(function (x) { return 5 + 22 * Math.exp(-(x - 32) / 11); }, 100, 31, 'c1', 3);
    s += mb(114, 14, 'a little more: fast', 'c2') + mb(330, 14, 'it can fall a long way', 'c1');
    return [420, 160, s];
  };

  /* ------------------------------------------------------------------------------------------- the fifth set */

  F.eosin = function () {
    var s = pa('M14 104C70 60 110 140 170 100S270 62 326 104S390 120 408 96', 'c5', 24) + pa('M14 104C70 60 110 140 170 100S270 62 326 104S390 120 408 96', 'l5', 19), at = [[70, 40], [150, 48], [232, 34], [312, 48], [110, 152], [250, 150]];
    at.forEach(function (p, k) { var d = p[1] < 90 ? 1 : -1; s += ci(p[0], p[1], 21, 'l2', 'c2', 2) + pa('M' + (p[0] - 11) + ' ' + (p[1] - 6 * d) + 'q-4 ' + -9 * d + ' 6 ' + -8 * d + 'q8 ' + 1 * d + ' 4 ' + 9 * d + 'q8 ' + -10 * d + ' 13 ' + -2 * d + 'q2 ' + 9 * d + ' -8 ' + 8 * d + 'z', 'c4', 1, 'c4');
      [[-10, 7], [0, 10], [9, 6], [-3, 3], [13, 1]].forEach(function (q) { s += ci(p[0] + q[0], p[1] + q[1] * d, 2.3, 'c2'); }); [[-7, 27], [2, 31], [10, 27]].forEach(function (q) { s += ci(p[0] + q[0], p[1] + q[1] * d, 2.3, 'c2'); }); });
    return [420, 184, s + mt(352, 172, 'a parasitic worm', 'c5') + mt(364, 30, 'eosinophil', 'c2')];
  };

  F.sizeex = function () {
    var s = bx(120, 8, 96, 164, 'fill', S, 2, 8), beads = [[146, 34], [190, 40], [152, 78], [194, 86], [144, 122], [188, 132]];
    beads.forEach(function (p) { s += ci(p[0], p[1], 19, 'l1', 'c1', 1.6) + ci(p[0] - 5, p[1] - 4, 4.6, 'paper', 'c1', 1) + ci(p[0] + 7, p[1] + 3, 4.6, 'paper', 'c1', 1) + ci(p[0] - 4, p[1] + 9, 4, 'paper', 'c1', 1); });
    s += pa('M168 12C172 40 166 60 172 90S164 130 170 176', 'c2', 2.4) + ci(170, 164, 8.5, 'c2') + pa('M172 12C150 26 134 34 142 32M156 38C172 56 146 66 146 74', 'c3', 2) + ci(147, 74, 3.4, 'c3') + ci(142, 30, 3.4, 'c3');
    s += tx(6, 40, 'a bead with', {}) + tx(6, 55, 'narrow pores', {}) + ln(88, 44, 126, 36, S, 1.2) + tx(232, 160, 'large: goes around, out first', { c: 'c2', b: 1 }) + tx(232, 66, 'small: in and out', { c: 'c3', b: 1 }) + tx(232, 81, 'of the pores, out last', { c: 'c3', b: 1 }) + ln(228, 66, 152, 74, 'c3', 1.2);
    return [420, 180, s];
  };

  F.karyogamy = function () {
    var s = ci(40, 70, 26, 'l1', 'c1', 2) + ci(40, 70, 8, 'c1') + mt(40, 114, 'n', 'c1') + ci(98, 70, 26, 'l2', 'c2', 2) + ci(98, 70, 8, 'c2') + mt(98, 114, 'n', 'c2') + ar(132, 70, 166, 70, S, 2.2);
    s += ov(212, 70, 40, 27, 'l5', 'c5', 2) + ci(198, 70, 8, 'c1') + ci(226, 70, 8, 'c2') + mt(212, 114, 'n + n') + ar(258, 70, 292, 70, S, 2.2) + ci(330, 70, 30, 'l5', 'c5', 2) + ci(330, 70, 13, 'c4') + mt(330, 114, '2n') + ar(366, 70, 398, 70, S, 2.2);
    s += mb(150, 18, 'plasmogamy', 'c5') + mt(150, 33, 'the cells join') + mb(276, 18, 'karyogamy', 'c4') + mt(276, 33, 'the nuclei join') + mt(382, 56, 'meiosis') + mt(212, 140, 'one cell, two nuclei: this can last for years in a mushroom', S);
    return [420, 148, s];
  };

  F.segments = function () {
    var s = '', k;
    for (k = 0; k < 9; k++) s += ov(38 + k * 17, 52, 11, 24 - Math.abs(k - 4) * 2.2, k % 2 ? 'l5' : 'l2', 'c2', 1.8) + ln(38 + k * 17, 74 - Math.abs(k - 4) * 2.2, 32 + k * 17, 92, 'c2', 1.8);
    s += ci(24, 50, 11, 'l2', 'c2', 1.8) + mt(106, 116, 'arthropod: rings of the body', 'c2');
    s += pa('M226 58Q270 18 352 44L396 24Q388 58 396 90L352 70Q270 98 226 58Z', 'c1', 2, 'l1') + ln(250, 58, 370, 57, 'c1', 3);
    for (k = 0; k < 9; k++) s += ln(262 + k * 12, 50, 262 + k * 12, 66, 'c1', 4) + pa('M' + (257 + k * 12) + ' ' + (38 + k * 0.7) + 'l6 10M' + (257 + k * 12) + ' ' + (78 - k * 0.7) + 'l6 -10', 'c1', 1.4);
    s += ci(240, 54, 2.6, 'c1') + mt(312, 116, 'chordate: vertebrae and muscles', 'c1') + mt(210, 144, 'The same part again and again, then changed for different jobs', S);
    return [420, 152, s];
  };

  F.zygote3 = function () {
    var X = function (w) { return 24 + w * 9.7; }, s = '', b = function (a, z, c, l, t, u) { return bx(X(a), 74, X(z) - X(a), 30, l, c, 2, 3) + (u ? '' : mb((X(a) + X(z)) / 2, 94, t, c)); };
    s += b(0, 2, 'c2', 'l2', '', 1) + b(2, 8, 'c5', 'l5', 'embryo') + b(8, 38, 'c1', 'l1', 'fetus') + ln(X(1), 72, X(1), 48, 'c2', 1.3) + tx(24, 42, 'zygote', { b: 1, c: 'c2' }) + mt(X(5) + 12, 62, 'the organs form', 'c5') + mt(X(23), 62, 'the organs grow and mature', 'c1');
    [0, 2, 8, 20, 38].forEach(function (w) { s += ln(X(w), 104, X(w), 110, S, 1.5) + mt(X(w), 123, w, null, 11); });
    s += mt(X(19), 140, 'weeks after fertilization') + ci(12, 24, 8, 'l2', 'c2', 2) + ar(24, 24, 40, 24, S, 1.8) + many(4, function (k) { return ci(50 + (k % 2) * 9, 20 + Math.floor(k / 2) * 9, 5, 'l2', 'c2', 1.5); }) + tx(70, 28, 'one cell divides', { c: 'c2' }) + mb(X(38) - 4, 62, 'birth', 'ink');
    return [420, 148, s];
  };

  F.helpert = function () {
    var s = pa('M20 88C10 40 60 20 100 34C140 30 160 60 150 90C156 126 120 146 84 140C40 146 16 122 20 88Z', 'c5', 2, 'l5') + ci(70, 90, 20, 'c5') + ci(300, 88, 48, 'l1', 'c1', 2) + ci(306, 90, 22, 'c1');
    s += pa('M150 82h26M150 94h26M176 78v8M176 90v8', 'c3', 4) + ci(184, 88, 6.5, 'c2') + pa('M252 82h-26M252 94h-26M226 78q-10 10 0 20', 'c1', 4) + mb(202, 122, 'piece of', 'c2', 12) + mb(202, 136, 'the bacterium', 'c2', 12) + ln(188, 96, 196, 112, 'c2', 1.2);
    s += mb(82, 164, 'macrophage', 'c5') + mb(304, 156, 'helper T cell', 'c1') + mt(200, 54, 'MHC class II', 'c3') + ln(182, 58, 168, 80, 'c3', 1.2) + mt(238, 30, 'receptor', 'c1') + ln(240, 34, 240, 80, 'c1', 1.2) + ar(354, 70, 392, 44, 'c4', 2.2) + ar(356, 98, 396, 112, 'c4', 2.2) + mt(384, 34, 'cytokines', 'c4', 12);
    return [420, 172, s];
  };

  F.callosum = function () {
    var L = 'M204 40C190 14 130 12 102 40C74 62 78 112 104 134C132 154 176 146 190 120L196 96C180 92 172 80 186 70Q198 66 204 70Z', R = L.replace(/(-?[\d.]+) (-?[\d.]+)/g, function (m, x, y) { return (420 - x) + ' ' + y; });
    var s = pa(L, 'c1', 2, 'l1') + pa(R, 'c2', 2, 'l2') + pa('M120 62Q160 66 184 78Q210 88 236 78Q260 66 300 62', 'c5', 13) + pa('M120 62Q160 66 184 78Q210 88 236 78Q260 66 300 62', 'l5', 7) + pa('M124 60Q160 64 184 76Q210 86 236 76Q260 64 296 60M124 65Q160 69 184 81Q210 91 236 81Q260 69 296 65', 'c5', 1);
    s += tx(4, 100, 'one', { c: 'c1', b: 1 }) + tx(4, 115, 'hemisphere', { c: 'c1', b: 1 }) + tx(346, 100, 'the other', { c: 'c2', b: 1 }) + mb(210, 166, 'corpus callosum: about 200 million fibres', 'c5') + ln(210, 152, 210, 94, 'c5', 1.3);
    return [420, 174, s];
  };

  F.meiosis12 = function () {
    var X = function (x, y, c) { return pa('M' + (x - 5) + ' ' + (y - 13) + 'Q' + (x + 1) + ' ' + y + ' ' + (x - 5) + ' ' + (y + 13) + 'M' + (x + 5) + ' ' + (y - 13) + 'Q' + (x - 1) + ' ' + y + ' ' + (x + 5) + ' ' + (y + 13), c, 4.4); }, one = function (x, y, c) { return ln(x, y - 13, x, y + 13, c, 4.4); };
    var s = ci(54, 84, 36, 'fill', S, 2) + X(42, 84, 'c1') + X(66, 84, 'c2') + ar(96, 72, 134, 52, S, 2) + ar(96, 96, 134, 116, S, 2) + ci(168, 46, 28, 'fill', S, 2) + X(168, 46, 'c1') + ci(168, 122, 28, 'fill', S, 2) + X(168, 122, 'c2');
    [[46, 'c1'], [122, 'c2']].forEach(function (q) { s += ar(202, q[0] - 6, 238, q[0] - 17, S, 2) + ar(202, q[0] + 6, 238, q[0] + 17, S, 2) + ci(262, q[0] - 18, 17, 'fill', S, 1.8) + one(262, q[0] - 18, q[1]) + ci(262, q[0] + 18, 17, 'fill', S, 1.8) + one(262, q[0] + 18, q[1]); });
    s += mb(108, 26, 'meiosis I', 'c4') + mt(54, 140, '2n', S) + mt(168, 88, 'n', S) + mb(222, 88, 'II', 'c4') + tx(292, 52, 'I: the homologues part', {}) + tx(292, 70, '2n becomes n', { b: 1 }) + tx(292, 106, 'II: the sisters part', {}) + tx(292, 124, 'n stays n', { b: 1 });
    return [432, 164, s];
  };

  F.hyphae = function () {
    var s = '', k, br = [[210, 120, 90, 96, 40, 116], [210, 120, 130, 144, 70, 152], [210, 120, 250, 100, 280, 112], [210, 120, 244, 140, 274, 158], [210, 120, 190, 150, 170, 164], [90, 96, 60, 78, 30, 84], [130, 144, 110, 160, 92, 166]];
    s += ln(6, 72, 414, 72, S, 1.6, '4 4') + br.map(function (b) { return pa('M' + b[0] + ' ' + b[1] + 'Q' + b[2] + ' ' + b[3] + ' ' + b[4] + ' ' + b[5], 'c5', 5); }).join('');
    s += pa('M200 118V46h20V118Z', 'c2', 2, 'l2') + pa('M156 48Q210 -14 264 48Q210 56 156 48Z', 'c2', 2, 'c2') + tx(276, 34, 'mushroom: the fruit', { c: 'c2', b: 1 }) + tx(4, 66, 'ground', { c: S }) + tx(4, 140, 'mycelium', { c: 'c5', b: 1 });
    s += bx(286, 100, 128, 34, 'paper', 'c5', 2, 17); for (k = 0; k < 3; k++) s += ln(316 + k * 32, 102, 316 + k * 32, 113, 'c5', 2) + ln(316 + k * 32, 121, 316 + k * 32, 132, 'c5', 2); for (k = 0; k < 4; k++) s += ci(300 + k * 32, 117, 4.5, 'c1');
    return [420, 170, s + tx(286, 150, 'one hypha, close up', { c: 'c5' })];
  };

  F.prosta = function () {
    var z = chain(28, 46, 19, [30, -30, 30, -30, 30, -30, 30]), s, a, b, k, p = [];
    s = pa(poly(chain(20, 66, 17, [30, -30, 30, -30, 30, -30, 30, -30])), 'c1', 2.4) + tx(4, 28, 'arachidonic acid, 20 carbons', { b: 1, c: 'c1' });
    a = chain(20, 66, 14, [30, -30, 30, -30, 30, -30, 30, -30, 30, -30, 30]); b = chain(20, 104, 14, [30, -30, 30, -30, 30, -30, 30, -30]);
    s = tx(4, 24, 'a fatty acid', { b: 1, c: 'c1' }) + tx(4, 39, 'with 20 carbons', { c: 'c1' }) + pa(poly(a), 'c1', 2.4) + pa(poly(b), 'c1', 2.4) + pa('M' + a[a.length - 1].join(' ') + 'q22 20 ' + (b[8][0] - a[a.length - 1][0]) + ' ' + (b[8][1] - a[a.length - 1][1]), 'c1', 2.4);
    s += ar(178, 88, 226, 88, S, 2.4) + mt(202, 78, 'COX', 'c4') + mt(202, 108, 'aspirin', 'c2', 11.5) + mt(202, 121, 'blocks this', 'c2', 11.5);
    for (k = 0; k < 5; k++) p.push([266 + 24 * Math.cos((36 + 72 * k) * Math.PI / 180), 88 - 24 * Math.sin((36 + 72 * k) * Math.PI / 180)]);
    s += pa(poly(p) + 'Z', 'c5', 2.8, 'l5') + pa(poly(chain(p[0][0], p[0][1], 16, [30, -30, 30, -30, 30, -30])), 'c1', 2.4) + pa(poly(chain(p[4][0], p[4][1], 16, [-30, 30, -30, 30, -30, 30, -30])), 'c1', 2.4) + mb(300, 40, 'a prostaglandin', 'c5') + mt(262, 148, 'ring of 5', 'c5') + mt(362, 148, 'two tails', 'c1');
    return [420, 156, s];
  };

  F.lactate = function () {
    var s = box3(8, 62, 86, 'glucose', 'c1') + ar(98, 78, 164, 78, S, 2.4) + mb(131, 66, '2 ATP', 'c3') + mt(131, 98, 'glycolysis', S) + box3(170, 62, 86, 'pyruvate', 'c5') + ar(260, 78, 326, 78, S, 2.4) + box3(332, 62, 82, 'lactate', 'c2') + mt(293, 98, 'no oxygen', S);
    s += qa(290, 118, 212, 172, 134, 118, 'c4', 2.2) + qa(134, 46, 212, -2, 290, 46, 'c4', 2.2) + mb(212, 42, 'NADH', 'c4') + mb(212, 164, 'NAD^+ goes back', 'c4');
    return [420, 170, s];
    function box3(x, y, w, t, c) { return bx(x, y, w, 32, 'l' + c[1], c, 2, 7) + mb(x + w / 2, y + 21, t, c); }
  };

  F.collagen = function () {
    var s = '', k, y, t = ['Gly', 'Pro', 'Hyp'], c = ['c2', 'c1', 'c3'];
    for (k = 0; k < 3; k++) s += pa(wave(14, 250, 50, 17, 118, k * 2 * Math.PI / 3), c[k === 0 ? 0 : k], 6);
    s += mt(132, 92, 'three chains wound together') + tx(4, 122, 'each chain:', {});
    for (k = 0; k < 6; k++) s += bx(78 + k * 32, 108, 29, 21, 'l' + (k % 3 ? 1 : 2), k % 3 ? 'c1' : 'c2', 1.8, 4) + mb(92.5 + k * 32, 123, t[k % 3], k % 3 ? 'c1' : 'c2', 11.5);
    for (k = 0; k < 3; k++) { var a = (90 + 120 * k) * Math.PI / 180, x = 350 + 27 * Math.cos(a), z = 58 - 27 * Math.sin(a); s += ci(x, z, 24, 'l1', 'c1', 2) + ci(350 + 9 * Math.cos(a), 58 - 9 * Math.sin(a), 6.5, 'c2'); }
    s += tx(286, 130, 'seen from the end:', {}) + tx(286, 145, 'only glycine fits inside', { c: 'c2', b: 1 }) + tx(78, 150, 'every third one is glycine', { c: 'c2', b: 1 });
    return [430, 156, s];
  };

  F.haploant = function () {
    var ant = function (x, y, c, wings) { return ov(x, y, 9, 6, c) + ci(x + 13, y - 1, 5, c) + ov(x - 16, y, 11, 7.5, c) + pa('M' + (x - 4) + ' ' + (y + 4) + 'l-5 9M' + x + ' ' + (y + 5) + 'v10M' + (x + 5) + ' ' + (y + 4) + 'l6 9M' + (x + 16) + ' ' + (y - 4) + 'l7 -8', c, 1.6) + (wings ? ov(x - 10, y - 9, 15, 5, 'fill', S, 1.3, -14) : ''); };
    var s = ant(52, 84, 'c2') + mb(46, 116, 'queen, 2n', 'c2') + ar(86, 66, 134, 44, S, 2) + ar(86, 94, 134, 122, S, 2) + ov(154, 38, 12, 17, 'l2', 'c2', 2) + mb(154, 43, 'n', 'c2') + ov(154, 128, 12, 17, 'l2', 'c2', 2) + mb(154, 133, 'n', 'c2');
    s += tx(176, 42, '+', { b: 1, z: 16 }) + pa('M196 38q10 -8 18 0t16 0', 'c1', 1.8) + ci(196, 38, 5, 'c1') + mt(204, 58, 'sperm, n', 'c1', 11.5) + ar(238, 38, 282, 38, S, 2) + ar(178, 128, 282, 128, S, 2) + mt(230, 120, 'not fertilized', S, 12) + ant(316, 38, 'c2') + ant(316, 128, 'c1', 1);
    s += tx(348, 36, 'female', { b: 1, c: 'c2' }) + tx(348, 51, '2n', { c: 'c2' }) + tx(348, 126, 'male', { b: 1, c: 'c1' }) + tx(348, 141, 'n', { c: 'c1' });
    return [420, 156, s];
  };

  F.porphring = function () {
    var s = '', k, five = function (a) { var cx = 118 + 45 * Math.cos(a), cy = 88 + 45 * Math.sin(a), p = [], j; for (j = 0; j < 5; j++) p.push([cx + 21 * Math.cos(a + Math.PI + j * 72 * Math.PI / 180), cy + 21 * Math.sin(a + Math.PI + j * 72 * Math.PI / 180)]); return p; }, R = [];
    for (k = 0; k < 4; k++) R.push(five((45 + 90 * k) * Math.PI / 180));
    R.forEach(function (p, i) { var q = R[(i + 1) % 4], a = p[1], b = q[4], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = Math.hypot(m[0] - 118, m[1] - 88); m = [118 + (m[0] - 118) * (d + 11) / d, 88 + (m[1] - 88) * (d + 11) / d];
      var ends = [p[1], p[4], q[1], q[4]], best = null; [p[1], p[4]].forEach(function (u) { [q[1], q[4]].forEach(function (v) { var g = Math.hypot(u[0] - v[0], u[1] - v[1]); if (!best || g < best[0]) best = [g, u, v]; }); });
      m = [(best[1][0] + best[2][0]) / 2, (best[1][1] + best[2][1]) / 2]; d = Math.hypot(m[0] - 118, m[1] - 88); m = [118 + (m[0] - 118) * (d + 11) / d, 88 + (m[1] - 88) * (d + 11) / d];
      s += pa(poly(p) + 'Z', 'c1', 2.2, 'l1') + pa(poly([best[1], m, best[2]]), 'c1', 2.2); });
    R.forEach(function (p) { s += ln(p[0][0], p[0][1], 118, 88, 'c2', 1.6, '3 3') + ci(p[0][0], p[0][1], 8, 'paper') + mb(p[0][0], p[0][1] + 4.5, 'N', 'c1', 13); });
    s += ci(118, 88, 14, 'l2', 'c2', 2.2) + mb(118, 92.5, 'M', 'c2', 13) + tx(224, 40, 'The metal in the middle:', { b: 1 }) + tx(224, 66, 'Fe  in heme: red blood', { c: 'c2', b: 1 }) + tx(224, 90, 'Mg  in chlorophyll: green leaves', { c: 'c3', b: 1 }) + tx(224, 118, 'Double bonds all around the ring', {}) + tx(224, 133, 'let it absorb visible light.', {});
    return [430, 176, s];
  };

  F.twitch = function () {
    var a = plot({ at: [40, 22, 200, 104], x: [0, 60], y: [0, 100], xt: [0, 20, 40, 60], yt: [0, 50, 100], xl: 'minutes of work', yl: 'force, %', yw: 27 });
    var s = a.s + a.f(function (t) { return 34 * Math.exp(-t / 240); }, 0, 60, 'c2', 3) + a.f(function (t) { return 100 * Math.exp(-t / 5) + 3; }, 0, 60, 'c1', 3) + tx(150, 78, 'slow fibre', { c: 'c2', b: 1 }) + tx(72, 40, 'fast fibre', { c: 'c1', b: 1 });
    s += bx(268, 22, 140, 40, 'c2', null, 0, 20) + many(7, function (k) { return ov(284 + k * 18, 36 + (k % 2) * 12, 7, 3.6, 'l2', 'paper', 1); }) + tx(268, 78, 'myoglobin, many mitochondria', { c: 'c2', z: 11 }) + bx(268, 92, 140, 40, 'l1', 'c1', 2, 20) + ov(300, 106, 7, 3.6, 'c1') + ov(362, 118, 7, 3.6, 'c1') + tx(268, 148, 'little of either', { c: 'c1', z: 11 });
    return [428, 162, s];
  };

  F.auxinjobs = function () {
    var s = pa('M76 150C76 100 80 70 112 40', 'c3', 7) + ov(66, 104, 22, 8, 'l3', 'c3', 1.8, -24) + ov(104, 88, 20, 8, 'l3', 'c3', 1.8, 24) + pa('M76 150q-12 12 -26 14M76 150q0 12 2 20M76 150q14 8 26 16', 'c5', 3) + ln(4, 148, 160, 148, S, 1.6) + ci(150, 22, 11, 'c5');
    s += tx(4, 22, 'Auxin:', { b: 1, c: 'c3' }) + tx(4, 38, 'bends the shoot', {}) + tx(4, 53, 'to the light', {}) + tx(110, 164, 'starts roots', {}) + tx(112, 122, 'makes cells longer', {});
    s += ln(238, 8, 238, 168, 'grid', 1.5) + tx(256, 22, 'Abscisic acid:', { b: 1, c: 'c2' }) + tx(256, 38, 'closes the stomata', {});
    s += ov(300, 90, 14, 32, 'l3', 'c3', 2.4) + ov(329, 90, 14, 32, 'l3', 'c3', 2.4) + tx(356, 86, 'dry soil:', {}) + tx(356, 101, 'pore shut', { c: 'c2', b: 1 }) + tx(256, 148, 'and keeps seeds asleep', {});
    return [430, 172, s];
  };

  F.amniegg = function () {
    var s = ov(150, 88, 122, 76, 'paper', 'ink', 3.4) + ov(150, 88, 114, 69, 'l5', 'c5', 2.4) + ci(100, 84, 38, 'l1', 'c1', 2.4) + ov(184, 112, 36, 26, 'l4', 'c4', 2.2) + ov(196, 62, 24, 18, 'l2', 'c2', 2.2) + pa('M138 92Q156 96 162 104M134 78Q160 62 172 62', S, 3);
    s += pa('M88 98q-10 -22 8 -32q18 -2 16 14q-8 2 -6 10q4 14 18 10', 'ink', 4) + ci(98, 74, 2, 'paper');
    [['amnion: the water', 'c1', 24, 118, 52], ['yolk sac: the food', 'c4', 128, 214, 118], ['allantois: the waste', 'c2', 58, 218, 60], ['chorion: around it all', 'c5', 92, 262, 92], ['shell', 'ink', 160, 236, 146]].forEach(function (q) { s += tx(292, q[2] + 4, q[0], { c: q[1], b: 1, z: 12 }) + ln(288, q[2], q[3], q[4], q[1], 1.2); });
    return [430, 170, s];
  };

  F.cd4hub = function () {
    var s = ci(210, 90, 34, 'l1', 'c1', 2.4) + mb(210, 87, 'helper', 'c1') + mb(210, 102, 'T cell', 'c1'), q = function (x, y, c, a, b) { return ci(x, y, 24, 'l' + c[1], c, 2) + mt(x, y - 30, a, c) + mt(x, y + 40, b, null, 11.5); };
    s += q(60, 90, 'c5', 'macrophage', 'shows a piece') + ar(88, 90, 170, 90, 'c5', 2.6) + mt(128, 82, 'message', 'c5', 12);
    s += q(338, 42, 'c3', 'B cell', '') + tx(368, 40, 'makes', { z: 11.5 }) + tx(368, 54, 'antibodies', { z: 11.5 }) + ar(242, 76, 310, 51, 'c1', 2.6) + q(338, 128, 'c2', 'killer T cell', '') + tx(368, 126, 'kills infected', { z: 11.5 }) + tx(368, 140, 'cells', { z: 11.5 }) + ar(242, 104, 310, 122, 'c1', 2.6) + ar(196, 122, 90, 146, 'c1', 2.6) + mt(140, 162, 'and wakes up the macrophages', 'c1', 11.5);
    return [440, 170, s];
  };

  F.innerear = function () {
    var sp = [], k, a, d; for (k = 0; k <= 60; k++) { a = k / 60 * 5 * Math.PI; d = 34 * (1 - k / 72); sp.push([282 + d * Math.cos(a + 2.7), 106 + d * 0.86 * Math.sin(a + 2.7)]); }
    var tube = function (x, y, rx, ry, t) { return ov(x, y, rx, ry, 'none', 'c1', 11, t) + ov(x, y, rx, ry, 'none', 'l1', 6.5, t); };
    var s = tube(184, 96, 42, 12, 6) + tube(160, 58, 18, 40, -26) + tube(208, 56, 17, 40, 28) + pa(smooth(sp), 'c2', 9) + pa(smooth(sp), 'l2', 5) + ov(214, 110, 32, 18, 'l5', 'c5', 2);
    s += tx(4, 40, 'three loops,', { b: 1, c: 'c1' }) + tx(4, 56, 'full of fluid:', {}) + tx(4, 71, 'balance', { b: 1, c: 'c1' }) + ln(82, 42, 132, 48, 'c1', 1.3) + tx(338, 88, 'the coil:', { b: 1, c: 'c2' }) + tx(338, 104, 'hearing', { b: 1, c: 'c2' }) + mt(206, 150, 'both send their signals through one nerve', S);
    return [420, 160, s];
  };

  F.bicarb = function () {
    var s = pa('M60 10V32C20 40 14 96 52 112C92 126 122 108 128 86L150 82', 'c2', 13) + pa('M60 10V32C20 40 14 96 52 112C92 126 122 108 128 86L150 82', 'l2', 8) + pa('M40 50Q30 96 62 104Q104 108 112 74Q84 84 72 44Z', 'c2', 1.4, 'l2') + mb(68, 86, 'pH 2', 'c2') + tx(4, 142, 'stomach: HCl', { b: 1, c: 'c2' });
    s += pa('M150 82C190 78 200 108 186 146', S, 15) + pa('M150 82C190 78 200 108 186 146', 'fill', 10) + mb(172, 164, 'pH 8', 'c1') + pa('M206 100Q250 78 300 92Q330 98 336 84Q352 96 330 112Q270 122 206 112Z', 'c5', 2, 'l5') + mb(284, 76, 'pancreas', 'c5') + ar(232, 106, 200, 106, 'c1', 2.6) + mb(276, 134, 'HCO_3^– flows in', 'c1');
    s += mt(300, 26, 'H^+ + HCO_3^–  →  CO_2 + H_2O', null, 14) + mt(300, 44, 'the acid is gone', S);
    return [420, 172, s];
  };

  F.lacgfp = function () {
    var row = function (y, on) { var s = ln(20, y, 400, y, S, 4) + bx(40, y - 12, 70, 24, 'l5', 'c5', 2, 4) + mt(75, y + 4.5, 'promoter', 'c5', 11.5) + bx(116, y - 12, 62, 24, 'l4', 'c4', 2, 4) + mt(147, y + 4.5, 'operator', 'c4', 11.5) + bx(196, y - 12, 150, 24, 'l3', 'c3', 2, 4) + mb(271, y + 4.5, 'gene for the green protein', 'c3', 11); return s; };
    var s = row(56) + ov(147, 34, 26, 14, 'c2') + mb(147, 38.5, 'repressor', 'paper', 9.5) + tx(4, 16, 'without lactose: blocked, dark cells', { b: 1 }) + tx(4, 100, 'with lactose: the repressor lets go, and the cells glow', { b: 1 }) + row(142);
    s += ov(172, 116, 0.1, 0.1) + ov(372, 112, 25, 13, 'c2') + ci(394, 104, 6, 'c1') + mt(376, 134, '', 'c1') + ar(60, 124, 116, 124, 'c1', 2.4) + ov(64, 124, 16, 8, 'l1', 'c1', 2) + mt(230, 176, 'mRNA, then green fluorescent protein', 'c3') + ar(190, 160, 340, 160, 'c3', 2.4);
    return [420, 182, s];
  };

  F.nitrify = function () {
    var q = function (x, t, u, c) { return bx(x, 46, 84, 48, 'l' + c[1], c, 2, 8) + mb(x + 42, 66, t, c, 14) + mt(x + 42, 84, u, null, 11.5); };
    var s = q(10, 'NH_4^+', 'ammonium', 'c2') + ar(98, 70, 164, 70, S, 2.6) + q(168, 'NO_2^–', 'nitrite', 'c5') + ar(256, 70, 322, 70, S, 2.6) + q(326, 'NO_3^–', 'nitrate', 'c3') + mt(131, 36, 'Nitrosomonas', 'c1', 12) + mt(289, 36, 'Nitrobacter', 'c1', 12) + mt(131, 60, '+ O_2', null, 12) + mt(289, 60, '+ O_2', null, 12);
    s += tx(10, 124, 'nitrogen: −3', { c: S }) + tx(186, 124, '+3', { c: S }) + tx(344, 124, '+5', { c: S }) + ar(368, 98, 368, 140, 'c3', 2.2) + tx(416, 154, 'taken up by roots, or washed out', { z: 12, a: 'e' });
    return [420, 160, s];
  };

  F.corneapow = function () {
    var s = pa('M120 40C190 10 250 40 250 90S190 170 120 140', S, 2.4, 'fill') + pa('M120 40Q76 90 120 140', 'c1', 5) + ov(140, 90, 13, 34, 'l2', 'c2', 2.2) + ln(128, 44, 128, 62, 'c5', 4) + ln(128, 118, 128, 136, 'c5', 4);
    [-16, 0, 16].forEach(function (d) { s += pa('M8 ' + (90 + d) + 'H' + (d ? 101 : 98) + 'L140 ' + (90 + d * 0.72) + 'L249 90', 'c4', 1.8); });
    s += mb(66, 32, 'cornea', 'c1') + ln(74, 38, 104, 62, 'c1', 1.3) + mb(172, 164, 'lens', 'c2') + ln(162, 152, 144, 120, 'c2', 1.3) + mt(276, 66, 'retina', S);
    s += bars([['cornea', 43, '43 diopters', 'c1', 1], ['lens', 18, '18', 'c2', 1]], { left: 316, top: 96, gap: 30, w: 430, h: 17, right: 12, max: 60 }).replace(/43 diopters/, '43');
    return [430, 172, s + tx(264, 162, 'bending power, diopters', { z: 11.5 })];
  };

  F.c4cam = function () {
    var cellb = function (x, y, w, t, c) { return bx(x, y, w, 62, 'l' + c[1], c, 2, 9) + mt(x + w / 2, y - 6, t, c, 12); };
    var s = tx(4, 16, 'C_4: corn', { b: 1 }) + cellb(8, 46, 88, 'outer cell', 'c3') + cellb(112, 46, 88, 'inner cell', 'c1') + mt(52, 68, 'CO_2 into', null, 12) + mb(52, 84, 'C_4 acid', 'c3', 12) + ar(84, 96, 126, 96, 'c2', 2.4) + mt(156, 68, 'CO_2 out,', null, 12) + mt(156, 84, 'into sugar', null, 12) + mt(104, 130, 'two places', 'c2') + ln(214, 10, 214, 136, 'grid', 1.5);
    s += tx(228, 16, 'CAM: cactus', { b: 1 }) + cellb(228, 46, 88, 'night', 'c4') + cellb(332, 46, 88, 'day', 'c5') + mt(272, 68, 'CO_2 into', null, 12) + mb(272, 84, 'C_4 acid', 'c4', 12) + ar(304, 96, 346, 96, 'c2', 2.4) + mt(376, 68, 'CO_2 out,', null, 12) + mt(376, 84, 'into sugar', null, 12) + mt(324, 130, 'two times', 'c2');
    return [430, 140, s];
  };

  F.citiso = function () {
    var acid = function (x, oh, nm) { var s = '', y; [30, 62, 94].forEach(function (yy, k) { s += mb(x, yy + 5, 'C', 'ink', 14) + ln(x + 9, yy, x + 24, yy, 'ink', 1.8) + tx(x + 28, yy + 5, 'COO^–', { z: 12.5 }) + (k ? ln(x, yy - 24, x, yy - 8, 'ink', 1.8) : '') + ln(x - 9, yy, x - 24, yy, 'ink', 1.8) + (oh === k ? mb(x - 38, yy + 5, 'HO', 'c2', 14) : mt(x - 32, yy + 5, 'H', S, 12.5)); }); return s + mb(x + 6, 124, nm, 'c1'); };
    var s = acid(64, 1, 'citrate') + ar(128, 62, 178, 62, S, 2.4) + mt(153, 52, 'aconitase', S, 11) + mt(153, 80, 'no NADH', 'c2', 11.5) + acid(228, 0, 'isocitrate') + ar(292, 62, 342, 62, S, 2.4) + mb(317, 52, 'NADH', 'c3', 11.5) + mt(317, 80, 'CO_2', S, 11.5) + tx(350, 58, 'α-keto-', { b: 1, c: 'c1' }) + tx(350, 73, 'glutarate', { b: 1, c: 'c1' });
    return [420, 134, s];
  };

  F.abaclose = function () {
    var g = function (x, open) { var w = open ? 13 : 3, s = pa('M' + x + ' 34C' + (x - 44 - w) + ' 34 ' + (x - 44 - w) + ' 126 ' + x + ' 126C' + (x - w * 2) + ' 104 ' + (x - w * 2) + ' 56 ' + x + ' 34Z', 'c3', 2.2, 'l3'); return s + pa('M' + x + ' 34C' + (x + 44 + w) + ' 34 ' + (x + 44 + w) + ' 126 ' + x + ' 126C' + (x + w * 2) + ' 104 ' + (x + w * 2) + ' 56 ' + x + ' 34Z', 'c3', 2.2, 'l3'); };
    var s = g(100, 1) + g(320, 0) + mb(100, 22, 'wet soil: full of water', 'c1') + mb(320, 22, 'dry soil: ABA', 'c2') + mt(100, 146, 'open') + mt(320, 146, 'shut') + ar(162, 80, 250, 80, 'c2', 2.8) + mt(206, 70, 'abscisic acid', 'c2') + ar(284, 66, 262, 54, 'c1', 2) + ar(356, 66, 378, 54, 'c1', 2) + ar(284, 98, 262, 110, 'c5', 2) + ar(356, 98, 378, 110, 'c5', 2) + tx(382, 54, 'water', { c: 'c1', z: 11.5 }) + tx(382, 116, 'K^+', { c: 'c5', z: 12.5 });
    return [420, 152, s];
  };

  F.altgen = function () {
    var s = bx(130, 6, 160, 40, 'l3', 'c3', 2.2, 9) + mb(210, 24, 'sporophyte, 2n', 'c3') + mt(210, 40, 'the fern you see', null, 11.5) + bx(130, 124, 160, 40, 'l5', 'c5', 2.2, 9) + mb(210, 142, 'gametophyte, n', 'c5') + mt(210, 158, 'a small green heart', null, 11.5);
    s += qa(292, 28, 372, 34, 372, 62, 'c2', 2.4) + mb(372, 80, 'spores, n', 'c2') + mt(326, 24, 'meiosis', 'c2', 12) + qa(372, 90, 372, 140, 294, 144, 'c2', 2.4) + qa(128, 144, 52, 140, 52, 92, 'c1', 2.4) + mb(52, 80, 'gametes, n', 'c1') + qa(52, 62, 52, 28, 126, 26, 'c1', 2.4) + mt(76, 24, 'fertilization', 'c1', 12) + ln(110, 86, 316, 86, 'grid', 1.5) + mt(210, 80, 'two sets', S, 11.5) + mt(210, 102, 'one set', S, 11.5);
    return [430, 170, s];
  };

  F.cyto3 = function () {
    /* 1 nanometer is 4 units: 7, 10 and 25 nanometers across */
    var u = 4, s = ci(66, 70, 7 * u / 2 / 1.9, 'l2', 'c2', 2) + ci(66 + 7 * u / 2 / 1.1, 78, 7 * u / 2 / 1.9, 'l2', 'c2', 2), k;
    for (k = 0; k < 7; k++) s += ci(196 + (k ? 13 * Math.cos(k * Math.PI / 3) : 0), 72 + (k ? 13 * Math.sin(k * Math.PI / 3) : 0), 6.6, 'l5', 'c5', 2);
    for (k = 0; k < 13; k++) s += ci(340 + (25 * u / 2 - 9) * Math.cos(k * 2 * Math.PI / 13), 70 + (25 * u / 2 - 9) * Math.sin(k * 2 * Math.PI / 13), 9.2, 'l1', 'c1', 2);
    s += mb(72, 144, 'microfilament', 'c2') + mt(72, 160, '7 nm, actin') + mb(196, 144, 'intermediate', 'c5') + mt(196, 160, '10 nm, keratin') + mb(340, 144, 'microtubule', 'c1') + mt(340, 160, '25 nm, tubulin, hollow') + ln(16, 20, 16 + 10 * u, 20, 'ink', 2.4) + tx(62, 24, '10 nm', {});
    return [420, 168, s];
  };

  F.melatonin24 = function () {
    var a = plot({ at: [44, 14, 360, 112], x: [12, 36], y: [0, 100], xt: [[12, 'noon'], [18, '6 pm'], [24, 'midnight'], [30, '6 am'], [36, 'noon']], yl: 'melatonin', grid: false }), k = function (t) { return 6 + 88 / (1 + Math.exp(-(t - 22.2) * 1.8)) / (1 + Math.exp((t - 30.2) * 1.5)); };
    var s = bx(a.X(19), 14, a.X(30.5) - a.X(19), 112, 'fill') + a.s + a.f(k, 12, 36, 'c4', 3) + mt(a.X(24.7), 118, 'dark', S) + ci(a.X(14.5), 34, 10, 'c5') + ci(a.X(33.5), 34, 10, 'c5') + mt(a.X(14.5), 62, 'light', S) + mt(a.X(33.5), 62, 'light', S) + mt(224, 158, 'A bright screen at night keeps the curve down', S);
    return [420, 164, s];
  };

  F.nucres = function () {
    var r = function (y, n, g, c, note) { return tx(4, y + 5, n, { b: 1 }) + pa(poly(chain(92, y + 6, 17, n === 'methionine' ? [30, -30, 30] : [30])), 'ink', 2) + tx(n === 'methionine' ? 142 : 110, y + (n === 'methionine' ? 2 : 2), g, { b: 1, c: c, z: 14 }) + tx(n === 'methionine' ? 208 : 172, y + 4, note, { z: 12.5 }); };
    var s = r(28, 'serine', 'O–H', 'c3', 'loses H^+, then O^– attacks') + r(64, 'threonine', 'O–H', 'c3', 'the same') + r(100, 'cysteine', 'S–H', 'c3', 'loses H^+ even more easily') + r(138, 'methionine', 'S–CH_3', 'c2', 'no hydrogen to lose: a poor attacker');
    s += ln(4, 120, 416, 120, 'grid', 1.5);
    return [424, 158, s];
  };

  F.thermogenin = function () {
    var s = bx(10, 70, 400, 26, 'l5', 'c5', 2, 3) + tx(12, 116, 'inside the mitochondrion', { c: S }) + tx(12, 28, 'between the membranes', { c: S }), k;
    for (k = 0; k < 9; k++) s += mt(150 + k * 30, 46 + (k % 2) * 12, 'H^+', 'c2', 12.5);
    s += bx(166, 62, 34, 42, 'l1', 'c1', 2.2, 8) + ci(183, 116, 17, 'l1', 'c1', 2.2) + ar(183, 62, 183, 102, 'c2', 2.8) + mb(183, 150, 'ATP synthase', 'c1') + mt(183, 166, 'makes ATP') + bx(306, 62, 34, 42, 'l2', 'c2', 2.2, 8) + ar(323, 60, 323, 128, 'c2', 2.8) + mb(330, 150, 'thermogenin', 'c2') + mt(330, 166, 'makes heat');
    return [420, 172, s];
  };

  F.thymus = function () {
    var s = pa('M60 34Q34 60 44 112Q58 130 74 104Q80 60 72 34Z M96 34Q122 60 112 112Q98 130 82 104Q76 60 84 34Z', 'c5', 2, 'l5') + mb(78, 146, 'thymus', 'c5') + mt(78, 22, 'young T cells', 'c1'), t = function (x, y, c) { return ci(x, y, 12, 'l1', 'c1', 2) + pa('M' + (x + 11) + ' ' + (y - 4) + 'h8m-8 8h8m0 -11v5m0 4v5', c, 2.4); };
    s += t(58, 62, 'c1') + t(96, 88, 'c2') + ar(128, 66, 176, 44, S, 2.2) + ar(128, 96, 176, 118, S, 2.2) + t(202, 40, 'c1') + tx(226, 36, 'ignores the body’s own proteins:', {}) + tx(226, 52, 'goes out to work', { b: 1, c: 'c3' }) + t(202, 120, 'c2') + pa('M190 108l26 26m0 -26l-26 26', 'c2', 3) + tx(226, 116, 'attacks the body’s own proteins:', {}) + tx(226, 132, 'dies here', { b: 1, c: 'c2' });
    return [420, 156, s];
  };

  F.pcr = function () {
    var s = '', a = plot({ at: [270, 18, 140, 104], x: [0, 30], y: [1, 1e9], logy: true, xt: [0, 10, 20, 30], yt: [[1, '1'], [1e3, '10^3'], [1e6, '10^6'], [1e9, '10^9']], xl: 'cycles' });
    s += tx(4, 18, '95 °C: split', { b: 1, c: 'c2' }) + ln(110, 8, 220, 8, 'c1', 4) + ln(110, 24, 220, 24, 'c5', 4) + tx(4, 66, '55 °C: primers', { b: 1, c: 'c4' }) + ln(110, 50, 220, 50, 'c1', 4) + ln(110, 76, 220, 76, 'c5', 4) + ln(196, 56, 220, 56, 'c4', 4) + ln(110, 70, 134, 70, 'c4', 4);
    s += tx(4, 122, '72 °C: copy', { b: 1, c: 'c3' }) + ln(110, 106, 220, 106, 'c1', 4) + ln(110, 132, 220, 132, 'c5', 4) + ar(220, 112, 112, 112, 'c3', 3.4) + ar(110, 126, 218, 126, 'c3', 3.4) + mt(110, 158, 'one molecule has become two') + a.s + a.f(function (n) { return Math.pow(2, n); }, 0, 30, 'c1', 3);
    return [424, 164, s];
  };

  F.murmur = function () {
    var v = function (x, leak) { var s = pa('M' + x + ' 20V130M' + (x + 90) + ' 20V130', 'c2', 5); s += leak ? pa('M' + x + ' 70L' + (x + 34) + ' 88M' + (x + 90) + ' 70L' + (x + 58) + ' 88', 'c5', 5) + ar(x + 46, 116, x + 46, 48, 'c2', 3) + pa('M' + (x + 30) + ' 54q-14 -4 -10 -16q8 -8 12 2M' + (x + 62) + ' 54q14 -4 10 -16q-8 -8 -12 2', 'c2', 2) : pa('M' + x + ' 70L' + (x + 45) + ' 90L' + (x + 90) + ' 70', 'c5', 5) + ar(x + 24, 118, x + 24, 96, 'c2', 2.4) + ar(x + 66, 118, x + 66, 96, 'c2', 2.4); return s; };
    var s = v(28, 0) + v(170, 1) + mt(73, 150, 'closed: quiet') + mt(215, 150, 'leaks: a murmur', 'c2') + tx(286, 36, 'normal', { b: 1 }) + pa('M286 58h18l3 -14l3 24l3 -10h38l3 -10l3 18l3 -8h40', 'c1', 2) + mt(314, 84, 'lub', null, 11) + mt(360, 84, 'dub', null, 11);
    s += tx(286, 108, 'murmur', { b: 1, c: 'c2' }) + pa('M286 130h18l3 -14l3 24l2 -10l3 -6l3 12l3 -12l3 12l3 -12l3 12l3 -12l3 12l3 -12l3 12l3 -6l3 -10l3 18l3 -8h40', 'c2', 2) + mt(336, 156, 'whoosh', 'c2', 11);
    return [420, 162, s];
  };

  F.ortho = function () {
    var s = bx(166, 6, 88, 28, 'l5', 'c5', 2, 6) + mb(210, 25, 'one gene', 'c5') + ar(190, 36, 100, 66, S, 2.2) + ar(230, 36, 320, 66, S, 2.2) + tx(4, 48, 'a new species', { c: 'c1' }) + tx(296, 48, 'the gene is doubled', { c: 'c2' });
    s += bx(20, 74, 74, 28, 'l1', 'c1', 2, 6) + mt(57, 93, 'in a mouse', null, 11.5) + bx(114, 74, 74, 28, 'l1', 'c1', 2, 6) + mt(151, 93, 'in a human', null, 11.5) + bx(238, 74, 74, 28, 'l2', 'c2', 2, 6) + mt(275, 93, 'copy A', null, 11.5) + bx(332, 74, 74, 28, 'l2', 'c2', 2, 6) + mt(369, 93, 'copy B', null, 11.5);
    s += mb(104, 126, 'orthologous', 'c1') + mt(104, 142, 'mostly the same job') + mb(322, 126, 'paralogous', 'c2') + mt(322, 142, 'in one genome: free to change');
    return [420, 150, s];
  };

  F.metabtemp = function () {
    var a = plot({ at: [48, 12, 220, 116], x: [5, 38], y: [0, 10], xt: [10, 20, 30], yt: [[0, ''], [5, ''], [10, '']], xl: 'temperature of the air, °C', yl: 'metabolic rate' });
    var s = a.s + a.f(function (t) { return Math.max(3.2, 10 - (t - 5) * 0.27); }, 5, 35, 'c2', 3) + a.f(function (t) { return 0.35 * Math.pow(2.2, (t - 5) / 10); }, 5, 38, 'c1', 3) + tx(280, 48, 'mouse: warm-blooded,', { b: 1, c: 'c2' }) + tx(280, 63, 'burns more in the cold', {}) + tx(280, 104, 'iguana: as warm as', { b: 1, c: 'c1' }) + tx(280, 119, 'the air around it', {});
    return [430, 160, s];
  };

  F.gramstain = function () {
    var s = '', k, mem = function (y) { return bx(10, y, 180, 9, 'c5', null, 0, 2); }, mem2 = function (y) { return bx(230, y, 180, 9, 'c5', null, 0, 2); };
    s += mem(116) + mem2(116) + mem2(56); for (k = 0; k < 7; k++) s += ln(12, 60 + k * 7.6, 188, 60 + k * 7.6, 'c4', 4); s += ln(232, 88, 408, 88, 'c2', 4) + ln(232, 95, 408, 95, 'c2', 4);
    s += mb(100, 22, 'Gram-positive: violet', 'c4') + mt(100, 40, 'a thick wall holds the dye') + mb(320, 22, 'Gram-negative: pink', 'c2') + mt(320, 40, 'thin wall, second membrane') + mt(100, 142, 'membrane', 'c5') + mt(320, 142, 'membrane', 'c5') + mt(320, 78, 'thin wall', 'c2', 11.5);
    return [420, 148, s];
  };

  F.jumping = function () {
    var d = function (y, x1, x2) { return ln(x1, y, x2, y, 'c1', 4) + ln(x1, y + 9, x2, y + 9, 'c1', 4); };
    var s = tx(4, 18, 'before', { b: 1 }) + d(38, 10, 410) + bx(60, 30, 64, 25, 'l2', 'c2', 2.2, 4) + mb(92, 47, 'element', 'c2', 12) + bx(250, 30, 100, 25, 'l3', 'c3', 2.2, 4) + mb(300, 47, 'gene', 'c3', 12) + qa(92, 58, 190, 104, 292, 62, 'c2', 2.6);
    s += tx(4, 112, 'after', { b: 1 }) + d(128, 10, 410) + bx(210, 120, 54, 25, 'l3', 'c3', 2.2, 4) + mb(237, 137, 'ge', 'c3', 12) + bx(264, 120, 64, 25, 'l2', 'c2', 2.2, 4) + mb(296, 137, 'element', 'c2', 12) + bx(328, 120, 46, 25, 'l3', 'c3', 2.2, 4) + mb(351, 137, 'ne', 'c3', 12) + mt(292, 164, 'the gene is broken', 'c2');
    return [420, 170, s];
  };

  F.heartwood = function () {
    var s = ci(110, 88, 78, 'c5') + ci(110, 88, 72, 'c3') + ci(110, 88, 69, 'l5'), k; for (k = 1; k < 10; k++) s += ci(110, 88, 69 - k * 7, k === 4 ? 'c5' : 'none', 'c5', k < 4 ? 1.2 : 0.1); s += ci(110, 88, 41, 'c2') + many(5, function (i) { return ci(110, 88, 35 - i * 7, 'none', 'l2', 1.2); });
    [['bark', 'c5', 20, 176, 50], ['cambium: grows both ways', 'c3', 54, 182, 72], ['sapwood: carries water', 'c1', 92, 160, 94], ['heartwood: old xylem, blocked', 'c2', 130, 128, 104]].forEach(function (q) { s += tx(214, q[2] + 4, q[0], { b: 1, c: q[1] }) + ln(210, q[2], q[3], q[4], q[1], 1.4); });
    return [420, 172, s + tx(214, 154, 'It holds the tree up, but it is dead.', { c: S })];
  };

  F.stomagas = function () {
    var s = bx(6, 14, 150, 22, 'l3', 'c3', 2, 4) + bx(264, 14, 150, 22, 'l3', 'c3', 2, 4), k;
    s += bx(6, 122, 150, 22, 'l3', 'c3', 2, 4) + bx(264, 122, 150, 22, 'l3', 'c3', 2, 4) + ov(176, 133, 22, 14, 'c3') + ov(244, 133, 22, 14, 'c3') + bx(156, 14, 108, 22, 'l3', 'c3', 2, 4);
    for (k = 0; k < 8; k++) s += ov(30 + k * 52, 58, 10, 18, 'l3', 'c3', 1.6); for (k = 0; k < 5; k++) s += ci([36, 84, 336, 384, 130][k], [98, 104, 100, 96, 94][k], 11, 'l3', 'c3', 1.6);
    s += ar(198, 168, 198, 92, 'ink', 2.6) + ar(212, 92, 212, 168, 'c1', 2.6) + ar(226, 92, 226, 168, 'c2', 2.6) + tx(188, 164, 'CO_2', { a: 'e', b: 1 }) + tx(236, 164, 'water vapor and O_2', { b: 1, c: 'c1' }) + mt(210, 28, 'leaf, cut across', 'c3', 11.5);
    return [420, 174, s];
  };

  F.labor = function () {
    var q = function (x, y, a, b, c) { return bx(x, y, 134, 40, 'l' + c[1], c, 2.2, 9) + mb(x + 67, y + 18, a, c) + mt(x + 67, y + 33, b, null, 11.5); };
    var s = q(143, 4, 'the head pushes', 'on the cervix', 'c5') + q(280, 74, 'the brain sends', 'oxytocin', 'c1') + q(8, 74, 'the uterus squeezes', 'harder', 'c2') + qa(280, 24, 346, 26, 346, 70, 'c4', 2.8) + ar(276, 94, 148, 94, 'c4', 2.8) + qa(74, 70, 74, 26, 139, 24, 'c4', 2.8) + mb(211, 118, 'more and more', 'c4') + mt(211, 138, 'Birth ends the circle. That is positive feedback.', S);
    return [420, 146, s];
  };

  F.enolase = function () {
    var c = function (x, y, t, u, co) { return mb(x, y + 5, t, co || 'ink', 14); };
    var s = mb(60, 40, 'COO^–', 'ink', 13) + ln(60, 46, 60, 58, 'ink', 1.8) + mb(60, 75, 'H–C–O–P', 'ink', 14) + ln(47, 82, 47, 94, 'ink', 1.8) + mb(60, 110, 'HO–C–H', 'ink', 14) + mt(66, 138, '2-phosphoglycerate') + ar(130, 72, 200, 72, S, 2.6) + mt(165, 62, 'enolase', 'c4') + mb(165, 92, 'H_2O leaves', 'c1');
    s = mb(74, 28, 'COO^–', 'ink', 13) + ln(68, 34, 68, 50, 'ink', 1.8) + mb(68, 65, 'C', 'ink', 14) + ln(48, 60, 59, 60, 'ink', 1.8) + mb(40, 65, 'H', 'c1', 14) + ln(77, 60, 88, 60, 'ink', 1.8) + tx(92, 65, 'O–P', { b: 1, z: 14 }) + ln(68, 70, 68, 86, 'ink', 1.8) + mb(68, 101, 'CH_2', 'ink', 14) + ln(82, 96, 93, 96, 'ink', 1.8) + tx(97, 101, 'OH', { b: 1, z: 14, c: 'c1' }) + mt(76, 128, '2-phosphoglycerate');
    s += ar(146, 74, 222, 74, S, 2.6) + mt(184, 64, 'enolase', 'c4') + mb(184, 94, 'H_2O leaves', 'c1');
    s += mb(290, 28, 'COO^–', 'ink', 13) + ln(284, 34, 284, 50, 'ink', 1.8) + mb(284, 65, 'C', 'ink', 14) + ln(293, 60, 304, 60, 'ink', 1.8) + tx(308, 65, 'O–P', { b: 1, z: 14 }) + ln(281, 70, 281, 86, 'c2', 2) + ln(287, 70, 287, 86, 'c2', 2) + mb(284, 101, 'CH_2', 'ink', 14) + mt(304, 128, 'phosphoenolpyruvate, PEP') + tx(344, 84, 'ready to', { c: S }) + tx(344, 99, 'make ATP', { c: S });
    return [420, 136, s];
  };

  F.henle = function () {
    var s = bx(4, 8, 412, 58, 'l5') + bx(4, 66, 412, 104, 'l2') + tx(10, 24, 'cortex', { c: 'c5', b: 1 }) + tx(10, 160, 'medulla', { c: 'c2', b: 1 }), n = function (x, d) { return ci(x, 34, 10, 'c2') + pa('M' + (x + 10) + ' 34q8 -12 14 0t12 2V' + d + 'q9 14 18 0V50q2 -14 14 -10t14 2', 'c1', 4.4); };
    s += n(76, 88) + n(222, 150) + ln(356, 30, 356, 170, 'c4', 7) + pa('M298 40Q330 30 354 40', 'c1', 4.4) + tx(118, 118, 'short loop', { b: 1, c: 'c1' }) + tx(118, 133, 'most nephrons', { z: 11.5 }) + tx(280, 96, 'long loop', { b: 1, c: 'c1' }) + tx(280, 111, 'saves', { z: 11.5 }) + tx(280, 125, 'more water', { z: 11.5 }) + tx(366, 120, 'collecting', { c: 'c4', z: 11 }) + tx(366, 133, 'duct', { c: 'c4', z: 11 });
    return [420, 174, s];
  };

  F.ringdna = function () {
    var s = ci(90, 78, 48, 'none', 'c1', 5) + ci(90, 78, 39, 'none', 'c1', 5) + ci(90, 34, 7, 'c4') + mb(90, 144, 'bacterium: a ring', 'c1') + mt(90, 160, 'no ends, one origin') + tx(104, 22, 'origin', { c: 'c4' });
    s += ln(200, 66, 400, 66, 'c1', 5) + ln(200, 78, 400, 78, 'c1', 5) + bx(196, 58, 30, 28, 'l2', 'c2', 2.2, 4) + bx(376, 58, 30, 28, 'l2', 'c2', 2.2, 4) + [252, 300, 348].map(function (x) { return ci(x, 72, 7, 'c4'); }).join('') + mt(211, 48, 'telomere', 'c2', 12) + mt(388, 48, 'telomere', 'c2', 12) + mt(300, 104, 'many origins', 'c4') + mb(300, 144, 'human: straight pieces', 'c1') + mt(300, 160, 'two ends each');
    return [420, 168, s];
  };

  F.lakechain = function () {
    var q = function (x, t, u, c) { return bx(x, 40, 88, 52, 'l' + c[1], c, 2.2, 9) + mb(x + 44, 62, t, c, 12) + mt(x + 44, 79, u, null, 11); };
    var s = q(4, 'algae', 'use sunlight', 'c3') + ar(94, 66, 110, 66, S, 2.6) + q(113, 'zooplankton', 'eats algae', 'c1') + ar(203, 66, 219, 66, S, 2.6) + q(222, 'small fish', 'eats plankton', 'c5') + ar(312, 66, 328, 66, S, 2.6) + q(331, 'pike', 'eats fish', 'c2');
    s += mt(48, 114, 'producer', 'c3') + mt(157, 114, 'primary', 'c1') + mt(157, 129, 'consumer', 'c1') + mt(266, 114, 'secondary', 'c5') + mt(266, 129, 'consumer', 'c5') + mt(375, 114, 'tertiary', 'c2') + mt(375, 129, 'consumer', 'c2') + ci(48, 16, 10, 'c5') + ar(48, 27, 48, 38, 'c5', 2);
    return [424, 136, s];
  };

  F.swimblad = function () {
    var f = function (x, y, a, b) { return pa('M' + (x - 58) + ' ' + y + 'q50 -42 100 -6l24 -16q-6 22 0 44l-24 -16q-50 36 -100 -6z', 'c1', 2.2, 'l1') + ci(x - 40, y - 4, 2.6, 'c1') + ov(x + 2, y - 5, a, b, 'l5', 'c5', 2.2); };
    var s = f(96, 72, 27, 12) + f(300, 92, 12, 5) + ar(96, 40, 96, 12, 'c3', 3) + ar(300, 122, 300, 152, 'c2', 3) + tx(110, 26, 'more gas: rises', { b: 1, c: 'c3' }) + tx(314, 146, 'less gas: sinks', { b: 1, c: 'c2' }) + mt(100, 118, 'swim bladder', 'c5') + ln(100, 108, 98, 78, 'c5', 1.3) + mt(210, 166, 'The blood brings gas in and takes it out again', S);
    return [430, 172, s];
  };

  F.vitk = function () {
    var s = bx(8, 40, 110, 60, 'l5', 'c5', 2.2, 10) + mb(63, 66, 'clotting', 'c5') + mb(63, 82, 'factor', 'c5') + ln(118, 70, 134, 70, 'ink', 2) + tx(136, 75, 'COO^–', { b: 1, z: 13 }) + ar(184, 70, 252, 70, S, 2.6) + mb(218, 58, 'vitamin K', 'c3') + mt(218, 90, '+ CO_2', null, 12);
    s += bx(262, 40, 76, 60, 'l5', 'c5', 2.2, 10) + mb(300, 74, 'factor', 'c5') + ln(338, 58, 352, 50, 'ink', 2) + ln(338, 82, 352, 90, 'ink', 2) + tx(354, 50, 'COO^–', { b: 1, z: 13 }) + tx(354, 100, 'COO^–', { b: 1, z: 13 }) + ci(376, 72, 13, 'l2', 'c2', 2.2) + mb(376, 76, 'Ca^{2+}', 'c2', 10.5) + mt(210, 128, 'With calcium, the factor sticks to the wound, and the blood clots there.', S, 12);
    return [420, 136, s];
  };

  F.plussense = function () {
    var w = function (x, y, c) { return pa(wave(x, x + 92, y, 5, 23), c, 3); };
    var s = tx(4, 34, '+', { b: 1, z: 20, c: 'c1' }) + w(24, 28, 'c1') + ar(124, 28, 292, 28, 'c3', 2.8) + mt(208, 18, 'the ribosome reads it at once', 'c3') + tx(4, 100, '−', { b: 1, z: 20, c: 'c2' }) + w(24, 94, 'c2') + ar(124, 94, 172, 94, S, 2.6) + w(180, 94, 'c1') + mt(226, 80, '+ copy', 'c1') + ar(280, 94, 296, 94, 'c3', 2.8) + mt(156, 118, 'needs its own', null, 11.5) + mt(156, 132, 'polymerase', null, 11.5);
    [28, 94].forEach(function (y) { s += ov(322, y + 7, 22, 10, 'l5', 'c5', 2) + ov(322, y - 6, 17, 10, 'l5', 'c5', 2) + ci(356, y - 6, 5, 'c4') + ci(366, y + 1, 5, 'c4') + ci(376, y - 6, 5, 'c4') + ci(386, y + 1, 5, 'c4'); });
    return [420, 140, s + mt(370, 58, 'protein', 'c4') + tx(4, 52, 'like mRNA: polio, SARS-CoV-2', { z: 11.5, c: S }) + tx(4, 122, 'influenza, rabies', { z: 11.5, c: S })];
  };

  F.spleen = function () {
    var k, s = '', wall = function (y) { return bx(30, y, 24, 44, 'c5', null, 0, 6); }; s += wall(8) + wall(66) + wall(124);
    s = ''; for (k = 0; k < 5; k++) s += bx(24 + k * 76, 78, 62, 18, 'l5', 'c5', 2, 7);
    s += ov(60, 44, 20, 9, 'l2', 'c2', 2.2) + ar(74, 52, 88, 74, 'c2', 2) + pa('M90 62q8 -4 8 10v28q2 14 10 14q8 -2 4 -14v-28q0 -14 -10 -14q-8 0 -12 4z', 'c2', 2.2, 'l2') + ov(140, 134, 20, 9, 'l2', 'c2', 2.2) + ar(112, 116, 122, 128, 'c2', 2) + tx(4, 22, 'young cell: bends and slips through', { b: 1, c: 'c2' });
    s += ci(318, 58, 15, 'c4') + tx(262, 22, 'old cell: stiff, stuck', { b: 1, c: 'c4' }) + ci(366, 128, 26, 'l1', 'c1', 2.2) + ci(368, 130, 9, 'c1') + ar(352, 104, 326, 76, 'c1', 2.2) + tx(196, 126, 'a macrophage eats it', { c: 'c1' }) + tx(196, 141, 'and saves the iron', { c: 'c1' });
    return [420, 160, s];
  };

  F.transport3 = function () {
    var s = bx(6, 72, 408, 26, 'l5', 'c5', 2, 3), k, d = function (x, y, c) { return ci(x, y, 5, c); };
    [[50, 26], [70, 40], [90, 24], [62, 56], [84, 56]].forEach(function (p) { s += d(p[0], p[1], 'c1'); }); s += d(70, 122, 'c1') + ar(70, 62, 70, 112, 'c1', 2.6) + mb(70, 146, 'simple diffusion', 'c1') + mt(70, 162, 'oxygen, CO_2');
    s += bx(182, 62, 14, 46, 'l3', 'c3', 2.2, 5) + bx(212, 62, 14, 46, 'l3', 'c3', 2.2, 5); [[186, 26], [204, 40], [224, 24], [194, 50], [218, 50]].forEach(function (p) { s += d(p[0], p[1], 'c3'); }); s += d(204, 124, 'c3') + ar(204, 56, 204, 116, 'c3', 2.6) + mb(204, 146, 'facilitated', 'c3') + mt(204, 162, 'a channel helps');
    s += bx(326, 60, 40, 50, 'l2', 'c2', 2.2, 9); [[330, 26], [346, 40], [364, 24], [334, 48], [360, 48]].forEach(function (p) { s += d(p[0], p[1], 'c2'); }); s += d(346, 130, 'c2') + ar(346, 122, 346, 54, 'c2', 2.8) + mb(388, 88, 'ATP', 'c4') + mb(346, 146, 'active', 'c2') + mt(346, 162, 'uphill, costs ATP');
    return [420, 170, s];
  };
})(Figs.F, Figs.k);
