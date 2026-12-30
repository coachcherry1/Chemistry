/* ratio.js: the model of one mole ratio problem.
 *
 *   Ratio.make({ eq: 'Al + O2 -> Al2O3', A: 'Al', B: 'Al2O3', from: 'g', to: 'g', amt: '5.40' })
 *
 * A is the substance given, B the one asked for; from and to are 'g', 'L' (a
 * gas at STP) or 'mol'. The coefficients come from Chem.balance, the molar
 * masses from Mass (tenths), so nothing is typed twice.
 *
 * A unit is a token: 'g0' is grams of A, 'mol1' moles of B; 0 is A, 1 is B, 2
 * is another substance of the equation (only on a card that is not needed).
 * A card is an equality of two sides; placed in the chain it is a tile
 * [card id, f]: f = 0 the left side on top, f = 1 flipped.
 *   m0 m1 m2   grams = 1 mol      s0 s1   22.4 L = 1 mol      r   the mole ratio, both numbers typed
 *
 * Each graded problem is two items, the mole ratio and the answer. An answer
 * that follows from the ratio the student typed is right (one slip is not
 * charged twice). Significant figures never cost anything; a number rounded
 * until it is another number is sent back, not counted.
 */
var Ratio = (function () {
  'use strict';

  var STP = 22.4, TOL = 0.015, EPS = 1e-9;
  /* gases at STP (0 °C, 1 atm); only these are ever in liters. Hydrogen chloride is left out: here it is an acid in water */
  var GASES = ['H2', 'O2', 'N2', 'Cl2', 'CO', 'CO2', 'CH4', 'C4H10', 'NO', 'NH3'];

  /* n significant figures, as text */
  function sf(x, n) {
    var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10 + 1e-12), k = Math.pow(10, n - 1 - e), v = Math.round(Math.round(x * 1e9) / 1e9 * k + EPS) / k;
    return v.toFixed(Math.max(0, n - 1 - (v >= Math.pow(10, e + 1) - EPS ? e + 1 : e)));
  }
  function figures(t) { return t.replace('.', '').replace(/^0+/, '').length; }
  function decimals(t) { var i = t.indexOf('.'); return i < 0 ? 0 : t.length - i - 1; }
  function digits(t) { return String(t).replace(/[^\d.]/g, ''); }

  function make(o) {
    var s = o.eq.split(' -> '), rx = { l: s[0].split(' + '), r: s[1].split(' + ') }, co = Chem.balance(rx), all = rx.l.concat(rx.r);
    var P = { o: o, rx: rx, coefs: co, all: all, from: o.from, to: o.to, amt: o.amt };
    var rest = all.filter(function (f) { return f !== o.A && f !== o.B; });
    P.sp = [o.A, o.B, rest[0]];
    P.c = P.sp.map(function (f) { return f ? co[all.indexOf(f)] : 0; });
    P.start = o.from + '0'; P.target = o.to + '1';
    P.cards = {};
    [0, 1, 2].forEach(function (i) {
      if (!P.sp[i]) return;
      P.cards['m' + i] = [[Mass.text(P.sp[i]), 'g' + i], ['1', 'mol' + i]];
      if (gas(P.sp[i])) P.cards['s' + i] = [[String(STP), 'L' + i], ['1', 'mol' + i]];
    });
    P.cards.r = [[null, 'mol0'], [null, 'mol1']];
    P.path = [];
    if (o.from !== 'mol') P.path.push([o.from === 'g' ? 'm0' : 's0', 1]);
    P.path.push(['r', 1]);
    if (o.to !== 'mol') P.path.push([o.to === 'g' ? 'm1' : 's1', 0]);
    /* one card that is not needed: the other way to measure a gas, or a molar mass nobody asked about */
    var used = P.path.map(function (t) { return t[0]; });
    P.spare = ['s0', 's1', 'm0', 'm1', 'm2'].filter(function (id) {
      if (!P.cards[id] || used.indexOf(id) >= 0) return false;
      return id[0] === 's' ? o.from !== 'mol' : (o.from === 'mol' && o.to === 'mol') || o.from === 'L' || o.to === 'L' || id === 'm2';
    })[0];
    P.tray = used.concat(P.spare);
    P.right = [String(P.c[0]), String(P.c[1])];
    P.v = value(P, P.path, P.right);
    P.ans = sf(P.v, figures(o.amt));
    return P;
  }
  function gas(f) { return GASES.indexOf(f) >= 0; }

  /* ------------------------------------------------------------- a chain */

  function top(P, t) { return P.cards[t[0]][t[1] ? 1 : 0]; }
  function bottom(P, t) { return P.cards[t[0]][t[1] ? 0 : 1]; }
  /* which units cancel: struck { '0:top': 1 (the amount given), '1:bottom': 1, ... }; what is left on top and on the bottom */
  function cancel(P, tiles) {
    var tops = [{ k: '0:top', u: P.start }], bots = [], struck = {};
    tiles.forEach(function (t, i) { tops.push({ k: (i + 1) + ':top', u: top(P, t)[1] }); bots.push({ k: (i + 1) + ':bottom', u: bottom(P, t)[1] }); });
    bots = bots.filter(function (b) {
      var m = tops.filter(function (x) { return !struck[x.k] && x.u === b.u; })[0];
      if (m) { struck[m.k] = 1; struck[b.k] = 1; }
      return !m;
    });
    return { struck: struck, top: tops.filter(function (x) { return !struck[x.k]; }).map(function (x) { return x.u; }), bottom: bots.map(function (x) { return x.u; }) };
  }
  function reaches(P, tiles) { var a = cancel(P, tiles); return !a.bottom.length && a.top.length === 1 && a.top[0] === P.target; }
  /* n: the two numbers typed on the mole ratio card, A then B */
  function num(P, t, side, n) { var s = side === 'top' ? top(P, t) : bottom(P, t); return s[0] == null ? parse(n[+s[1].slice(-1)]) : parseFloat(s[0]); }
  function value(P, tiles, n) { return tiles.reduce(function (x, t) { return x * num(P, t, 'top', n) / num(P, t, 'bottom', n); }, parseFloat(P.amt)); }

  function name(u) { return u.replace(/\d$/, ''); }
  function sub(P, u) { return P.sp[+u.slice(-1)]; }
  /* 'g Al₂O₃' */
  function unit(P, u) { return name(u) + ' ' + Chem.pretty(sub(P, u)); }
  var LONG = { g: 'grams', L: 'liters', mol: 'moles' };
  function words(P, u) { return LONG[name(u)] + ' of ' + Chem.pretty(sub(P, u)); }

  /* -------------------------------------------------------------- judging */

  function parse(t) {
    t = String(t == null ? '' : t).replace(/[,\s]|mol|[gL]$/g, '');
    return /^(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : NaN;
  }
  function near(x, v) { return Math.abs(x - v) <= TOL * v + EPS; }
  /* 'blank', 'right', 'round' (one figure left of a value that needs more) or 'wrong' */
  function kind(text, v) {
    var x = parse(text);
    if (isNaN(x)) return 'blank';
    if (near(x, v)) return 'right';
    var t = digits(text);
    if (x > 0 && Math.abs(x - v) <= 0.5 * Math.pow(10, -decimals(t)) + EPS) return figures(t) >= 2 ? 'right' : 'round';
    /* 20 for 15.3 */
    if (/^[1-9]0+$/.test(t) && Math.abs(x - v) <= 0.5 * Math.pow(10, t.length - 1) + EPS) return 'round';
    return 'wrong';
  }

  /* The units do not work out yet: one line that says what to do next. The
     cards are followed from the start, whatever order they are in. */
  function route(P, tiles) {
    var have = tiles.map(function (t) { return t[0]; });
    if (!tiles.length) return 'Choose a card to start. Which one has ' + unit(P, P.start) + ' on it?';
    if (have.indexOf(P.spare) >= 0) {
      var i = +P.spare.slice(1), F = Chem.pretty(P.sp[i]);
      if (i === 2) return 'This question is not about ' + F + '. Take that card off.';
      if (P.spare[0] === 's') return '22.4 L is for liters of a gas at STP. This question has grams of ' + F + '. Take that card off.';
      return (P.from === 'mol' ? 'Nothing here is in grams.' : 'This question measures ' + F + ' in liters, not grams.') + ' Take the molar mass card off.';
    }
    if (have.some(function (id, k) { return have.indexOf(id) !== k; })) return 'One card is there twice. Take one off.';
    var here = P.start, open = tiles.map(function (t, k) { return k; }), on = true;
    while (on) {
      on = false;
      for (var k = 0; k < open.length && !on; k++) if (bottom(P, tiles[open[k]])[1] === here) { here = top(P, tiles[open[k]])[1]; open.splice(k, 1); on = true; }
      for (k = 0; k < open.length && !on; k++) if (top(P, tiles[open[k]])[1] === here) return 'To cancel ' + unit(P, here) + ', put it on the bottom. Flip conversion ' + (open[k] + 1) + '.';
    }
    if (here === P.start && P.from !== 'mol') return (have.indexOf('r') >= 0 ? 'Coefficients count moles, not ' + LONG[P.from] + '. ' : '') + 'Change ' + words(P, here) + ' to moles first.';
    if (here === 'mol0') return 'You have ' + words(P, here) + '. Which card goes from ' + Chem.pretty(P.sp[0]) + ' to ' + Chem.pretty(P.sp[1]) + '?';
    return 'You have reached ' + words(P, here) + '. The question asks for ' + words(P, P.target) + '.';
  }

  /* the small numbers in a formula */
  function subscripts(f) { return (f.match(/\d+/g) || []).map(Number); }
  /* what is wrong with the two numbers typed? A second miss gets a more direct line. */
  function ratioSlip(P, x, y, again) {
    var a = P.c[0], b = P.c[1], A = Chem.pretty(P.sp[0]), B = Chem.pretty(P.sp[1]);
    var code = Math.abs(x * a - y * b) < 1e-6 ? 'up' : Math.abs(x - y) < 1e-9 ? 'one'
      : P.all.some(function (f, i) { return f !== P.sp[0] && f !== P.sp[1] && P.coefs[i] !== 1 && ((x !== a && x === P.coefs[i] && y === b) || (y !== b && y === P.coefs[i] && x === a)); }) ? 'other'
      : (x !== a && subscripts(P.sp[0]).indexOf(x) >= 0) || (y !== b && subscripts(P.sp[1]).indexOf(y) >= 0) ? 'sub' : 'num';
    var msg = { up: 'Those two numbers are swapped. Each one belongs to the substance beside it.',
      one: 'The equation does not say one for one. Read the number in front of each substance.',
      other: 'One of those is the number in front of another substance. You need ' + A + ' and ' + B + '.',
      sub: 'The small numbers count atoms inside one particle. The number in front counts moles.',
      num: 'Read the number in front of ' + A + ' and the number in front of ' + B + '. No number means 1.' }[code];
    if (again) msg += code === 'num' ? '' : ' Find ' + A + ' in the equation and read its number, then ' + B + '.' + (a === 1 || b === 1 ? ' No number means 1.' : '');
    return { code: code, msg: msg };
  }

  /* 5.40 ÷ 27.0 × 2 ÷ 4 × 102.0 */
  function keys(P) {
    return P.amt + P.path.map(function (t) {
      var T = num(P, t, 'top', P.right), B = num(P, t, 'bottom', P.right), s = function (x, side) { return side[0] == null ? String(x) : side[0]; };
      return (T === 1 && top(P, t)[0] != null ? '' : ' × ' + s(T, top(P, t))) + (B === 1 && bottom(P, t)[0] != null ? '' : ' ÷ ' + s(B, bottom(P, t)));
    }).join('');
  }
  /* why is x not the answer v, when the chain is right? */
  function answerSlip(P, x, again) {
    var v = P.v, a = P.c[0], b = P.c[1], amt = parseFloat(P.amt), A = Chem.pretty(P.sp[0]), B = Chem.pretty(P.sp[1]);
    var per = P.path.map(function (t) { return t[0] === 'r' ? 1 : Math.max(num(P, t, 'top', P.right), num(P, t, 'bottom', P.right)); });
    var K0 = P.from === 'mol' ? 1 : per[0], K1 = P.to === 'mol' ? 1 : per[per.length - 1], n0 = amt / K0, n1 = n0 * b / a, r = x / v, ten = Math.log(r) / Math.LN10;
    var code = near(x, v * a / b) ? 'one' : near(x, v * a * a / b / b) ? 'up'
      : P.to !== 'mol' && (near(x, n1) || near(x, n0)) ? 'mol'
      : (a > 1 && (near(x, v * a) || near(x, v / a))) || (b > 1 && (near(x, v * b) || near(x, v / b))) ? 'twice'
      : (K0 > 1 && near(x, v * K0 * K0)) || (K1 > 1 && near(x, v / K1 / K1)) ? 'inv'
      : Math.abs(ten - Math.round(ten)) < 0.006 ? 'ten' : 'calc';
    var msg = { one: 'The mole ratio is on your card but not in your answer. × ' + b + ' ÷ ' + a + ' belongs in there.',
      up: 'The mole ratio went in upside down. Multiply by the top, ' + b + ', and divide by the bottom, ' + a + '.',
      mol: 'That is still moles. The question asks for ' + words(P, P.target) + '.',
      twice: 'A coefficient was used twice, or only one of the two was used. The ratio is × ' + b + ' ÷ ' + a + ', once.',
      inv: 'One number was multiplied where it should be divided, or the other way round. Top: multiply. Bottom: divide.',
      ten: 'Check the decimal point.',
      calc: 'The cards are right, the arithmetic is not. Multiply by every number on top, divide by every number on the bottom.' }[code];
    if (again) msg += ' Try ' + keys(P) + '.';
    return { code: code, msg: msg };
  }

  /* w: { c: tiles, n: [A, B], a: answer }, again: not the first judged Check.
     { back: line } is sent back and not counted; otherwise { ratio: {ok, code, msg}, ans: {ok, code, msg, note}, done } */
  function judge(P, w, again) {
    if (!w.c.length || !reaches(P, w.c)) return { back: route(P, w.c), at: 'route' };
    var x = parse(w.n[0]), y = parse(w.n[1]);
    if (!(x > 0) || !(y > 0)) return { back: 'The units work. Now type both numbers on the mole ratio card. No number in front of a substance means 1.', at: 'ratio' };
    var good = Math.abs(x * P.c[1] - y * P.c[0]) < 1e-6, own = value(P, w.c, w.n), a = parse(w.a);
    if (!(a > 0)) return { back: 'Now the number: multiply by the top, divide by the bottom.', at: 'ans' };
    var k = kind(w.a, P.v), k2 = good ? k : kind(w.a, own);
    if (k === 'round' || (k !== 'right' && k2 === 'round')) return { back: 'You rounded too far. Keep ' + figures(P.amt) + ' significant figures, like ' + P.amt + '.', at: 'ans' };
    var out = { ratio: { ok: good }, ans: { ok: k === 'right' || k2 === 'right' }, done: good && k === 'right' };
    if (!good) { var s = ratioSlip(P, x, y, again); out.ratio.code = s.code; out.ratio.msg = s.msg; }
    if (!out.ans.ok) { var q = good ? answerSlip(P, a, again) : { code: 'calc', msg: '' }; out.ans.code = q.code; out.ans.msg = q.msg; }
    else if (!good && k !== 'right') out.ans.msg = 'Your answer follows from that ratio, so it counts. Fix the ratio, then work out the new answer.';
    if (out.done) { var t = digits(w.a); out.ans.note = figures(t) === figures(P.ans) ? '' : 'Sig figs: ' + P.ans + ', not ' + t + '. The answer keeps ' + figures(P.amt) + ', like ' + P.amt + '.'; }
    return out;
  }
  /* what went wrong, for the results */
  var WHAT = { up: 'upside down', one: 'left out, or 1 to 1', other: 'the number of another substance', sub: 'the small numbers were used', num: 'other numbers', shown: 'shown',
    mol: 'stopped at moles', twice: 'a coefficient used twice', inv: 'multiplied where it should be divided', ten: 'decimal point', calc: 'arithmetic' };

  /* ------------------------------------------- the worked line, in LaTeX */

  function texUnit(P, u) { return '\\text{' + name(u) + ' ' + sub(P, u).replace(/(\d+)/g, '}_{$1}\\text{') + '}'; }
  function tex(P) {
    var a = cancel(P, P.path);
    function part(n, u, k) { var t = texUnit(P, u).replace(/\\text\{\}/g, ''); return n + '\\ ' + (a.struck[k] ? '\\cancel{' + t + '}' : t); }
    return part(P.amt, P.start, '0:top') + P.path.map(function (t, i) {
      var T = top(P, t), B = bottom(P, t);
      return ' \\times \\frac{' + part(T[0] == null ? P.right[+T[1].slice(-1)] : T[0], T[1], (i + 1) + ':top') + '}{' + part(B[0] == null ? P.right[+B[1].slice(-1)] : B[0], B[1], (i + 1) + ':bottom') + '}';
    }).join('') + ' = ' + P.ans + '\\ ' + texUnit(P, P.target).replace(/\\text\{\}/g, '');
  }
  function equation(P) { return Chem.equation({ l: P.rx.l, r: P.rx.r, type: '' }, P.coefs); }

  return { make: make, top: top, bottom: bottom, cancel: cancel, reaches: reaches, value: value, unit: unit, words: words, name: name, sub: sub, parse: parse, near: near, kind: kind,
    route: route, ratioSlip: ratioSlip, answerSlip: answerSlip, judge: judge, keys: keys, tex: tex, equation: equation, sf: sf, figures: figures, WHAT: WHAT, GASES: GASES, STP: STP };
})();
