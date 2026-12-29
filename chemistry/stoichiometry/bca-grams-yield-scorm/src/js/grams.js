/* grams.js: a mixture given in grams, on top of the BCA model (bca.js, shared
 * with package 1).
 *
 *   Gram.make({ rx, n, u, ask, T, pct, inL, outL })
 *
 * n, u: the mixture in moles, as in package 1. The grams given are those moles
 * × the molar mass (tenths), to 3 figures, and always change back to the same
 * moles (Gram.fair), so the table underneath is exact.
 * ask: 'product' (how much of substance T), 'left' (grams of the excess reactant
 * left over) or 'yield' (percent yield of T; pct is about what was collected).
 * inL: the reactant (0 or 1) given in liters of gas at STP, not grams. outL: the
 * product is asked for in liters of gas at STP. 22.4 L is 1 mol of any gas.
 * What is left over and percent yield are always in grams: "how many liters are
 * left" would say which reactant is in excess.
 *
 * The stages of a problem:
 *   G  grams (or liters) to moles, both reactants
 *   T  the BCA table: rows R, C, A, judged by bca.js
 *   M  the amount that answers the question, picked in the table and changed to grams (or liters)
 *   Y  percent yield = actual ÷ theoretical × 100
 *
 * Significant figures never cost anything (the teacher); a short note says
 * what they should be. A number rounded until it is another number is sent
 * back and not counted.
 */
var Gram = (function () {
  'use strict';

  var TOL = 0.015, EPS = 1e-9, STP = 22.4;
  /* gases at STP (0 °C, 1 atm); only these are ever in liters. Hydrogen chloride is left out: with a metal it is an acid in water */
  var GASES = ['H2', 'O2', 'N2', 'Cl2', 'CO', 'CO2', 'CH4', 'C2H4', 'NO', 'SO2', 'NH3'];

  /* n significant figures, as text */
  function sf(x, n) {
    if (Math.abs(x) < EPS) return '0';
    var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10 + 1e-12), k = Math.pow(10, n - 1 - e), v = Math.round(Math.round(x * 1e9) / 1e9 * k + EPS) / k;
    /* 99.96 to 3 figures is 100, not 100.0 */
    return v.toFixed(Math.max(0, n - 1 - (v >= Math.pow(10, e + 1) - EPS ? e + 1 : e)));
  }
  function val(t) { return parseFloat(String(t).replace('−', '-')); }

  function make(o) {
    var P = Bca.make({ rx: o.rx, n: o.n, u: o.u });
    P.o = o;
    P.M = P.sp.map(Mass.of);
    P.g = [0, 1].map(function (i) { return sf(P.v.B[i] * P.M[i], 3); });
    P.ask = o.ask;
    P.T = o.T || 2;
    P.E = P.lim === 'both' ? null : Bca.other(P.lim);
    P.want = o.ask === 'left' ? P.E : P.T;
    P.mol = P.t.A[P.want];
    /* grams of every substance after, each to the figures of its own moles */
    P.ga = P.t.A.map(function (t, i) { return t === '0' ? '0' : sf(val(t) * P.M[i], Bca.figures(t)); });
    P.gt = P.ga[P.want];
    /* the amounts as the question prints them */
    P.u = [0, 1].map(function (i) { return o.inL === i ? 'L' : 'g'; });
    P.q = [0, 1].map(function (i) { return o.inL === i ? sf(P.v.B[i] * STP, 3) : P.g[i]; });
    P.uo = o.outL ? 'L' : 'g';
    if (o.outL) P.gt = sf(val(P.mol) * STP, Bca.figures(P.mol));
    if (o.ask === 'yield') {
      P.act = sf(val(P.gt) * o.pct / 100, 3);
      P.pt = sf(100 * val(P.act) / val(P.gt), 3);
    }
    return P;
  }
  /* do the amounts printed change back to the moles in the table? */
  function fair(P) { return [0, 1].every(function (i) { return Bca.sf3(val(P.q[i]) / (P.u[i] === 'L' ? STP : P.M[i])) === P.t.B[i]; }); }

  /* oxygen, O₂   or   oxygen gas, O₂, at STP */
  function named(P, i, u) { return Rx.name(P.sp[i]) + (u === 'L' ? ' gas' : '') + ', ' + Bca.show(P, i) + (u === 'L' ? ', at STP' : ''); }
  function prompt(P) {
    var start = [0, 1].map(function (i) { return P.q[i] + ' ' + P.u[i] + ' of ' + named(P, i, P.u[i]); }).join(', and ') + ', react until one runs out. ';
    if (P.ask === 'left') return start + 'How many grams of the excess reactant are left over?';
    if (P.ask === 'yield') return start + P.act + ' g of ' + named(P, P.T) + ', is collected. What is the percent yield?';
    return start + 'How many ' + (P.uo === 'L' ? 'liters' : 'grams') + ' of ' + named(P, P.T, P.uo) + ', can form?';
  }
  function stages(P) { return P.ask === 'yield' ? ['G', 'T', 'M', 'Y'] : ['G', 'T', 'M']; }

  /* ------------------------------------------------------------- judging */

  function parse(text) { return Bca.parse(String(text == null ? '' : text).replace(/[a-z%,]/gi, '')); }
  function near(x, v) { return Math.abs(x - v) <= TOL * Math.abs(v) + EPS; }
  /* 'blank', 'right', 'round' (one figure left of a value that needs three) or 'wrong' */
  function kind(text, v) {
    var x = parse(text);
    if (isNaN(x)) return 'blank';
    if (near(x, v)) return 'right';
    var t = String(text).replace(/[^\d.]/g, ''), half = 0.5 * Math.pow(10, -Bca.decimals(t));
    if (x > 0 && Math.abs(x - v) <= half + EPS) return Bca.figures(t) >= 2 ? 'right' : 'round';
    return 'wrong';
  }
  function note(text, want, why) {
    var t = String(text).replace(/[^\d.]/g, '');
    return Bca.figures(t) === Bca.figures(want) ? '' : 'Sig figs: ' + want + ', not ' + t + '. ' + why;
  }

  /* one line of dimensional analysis.
     L: { dir: 'gm' (grams to moles) | 'mg' | 'Lm' (liters at STP to moles) | 'mL', f: formula, co: its coefficient, from: text, to: text }
     mm, out: what was typed (mm: the molar mass, or 22.4). { kind, msg, note, bad: ['mm', 'out'] } */
  function inL(L) { return L.dir === 'Lm' || L.dir === 'mL'; }
  function toMol(L) { return L.dir === 'gm' || L.dir === 'Lm'; }
  function unitOf(L) { return inL(L) ? 'L' : 'g'; }
  /* the number that goes with 1 mol, as text */
  function per(L) { return inL(L) ? String(STP) : Mass.text(L.f); }
  /* why is x not that number? */
  function perSlip(L, x) {
    var F = Chem.pretty(L.f);
    if (!inL(L)) return near(x, STP) ? '22.4 is for liters of a gas at STP. This is in grams, so use the molar mass of ' + F + ': ' + Mass.sum(L.f) + '.' : Mass.slip(L.f, L.co, x);
    if (Mass.near(x, Mass.of(L.f))) return 'That is the molar mass of ' + F + ', for grams. This is in liters: 1 mol of any gas is 22.4 L at STP.';
    if (L.co > 1 && near(x, L.co * STP)) return 'That is ' + L.co + ' × 22.4. 1 mol of any gas is 22.4 L at STP. The coefficient is used in the table, not here.';
    return '1 mol of any gas is 22.4 L at STP.';
  }
  function judgeLine(L, mm, out) {
    var M = val(per(L)), F = Chem.pretty(L.f), a = val(L.from), x = parse(mm), y = parse(out);
    if (isNaN(x) || isNaN(y)) return { kind: 'blank' };
    if (!near(x, M)) {
      var t = String(mm).replace(/[^\d.]/g, '');
      if (x > 0 && Math.abs(x - M) <= 0.5 * Math.pow(10, -Bca.decimals(t)) + EPS) return { kind: 'round', bad: ['mm'] };
      var own = toMol(L) ? a / x : a * x;
      return { kind: 'wrong', msg: perSlip(L, x), bad: near(y, own) || near(y, val(L.to)) ? ['mm'] : ['mm', 'out'] };
    }
    var fn = toMol(L) ? function (m) { return a / m; } : function (m) { return a * m; };
    var k = kind(out, fn(M));
    if (k !== 'right' && near(y, fn(x))) k = 'right';
    if (k === 'right') {
      return { kind: 'right', note: note(out, L.to, (toMol(L) ? 'Dividing' : 'Multiplying') + ' keeps ' + Bca.figures(L.to) + ', like ' + L.from + '.') };
    }
    if (k === 'round') return { kind: 'round', bad: ['out'] };
    var msg, K = per(L), Units = inL(L) ? 'Liters' : 'Grams', by = inL(L) ? '22.4' : 'the molar mass';
    if (toMol(L)) {
      msg = near(y, a * M) ? 'You multiplied. ' + Units + ' have to cancel: ' + L.from + ' ÷ ' + K + '.'
        : near(y, M / a) ? 'Upside down for ' + F + '. It is ' + Units.toLowerCase() + ' ÷ ' + by + ': ' + L.from + ' ÷ ' + K + '.'
        : L.co > 1 && (near(y, a / M / L.co) || near(y, a / M * L.co)) ? 'The coefficient ' + L.co + ' is not used yet. It comes in at moles of reaction.'
        : 'For ' + F + ', divide the ' + Units.toLowerCase() + ' by ' + by + ': ' + L.from + ' ÷ ' + K + '.';
    } else {
      msg = near(y, a / M) || near(y, M / a) ? 'You divided. Moles have to cancel: ' + L.from + ' × ' + K + '.'
        : L.co > 1 && near(y, a * M * L.co) ? 'The coefficient ' + L.co + ' was already used in the table. Just ' + L.from + ' × ' + K + '.'
        : 'For ' + F + ', multiply the moles by ' + by + ': ' + L.from + ' × ' + K + '.';
    }
    return { kind: 'wrong', msg: msg, bad: ['out'] };
  }
  function lineG(P, i) { return { dir: P.u[i] === 'L' ? 'Lm' : 'gm', f: P.sp[i], co: P.coefs[i], from: P.q[i], to: P.t.B[i] }; }
  /* the line for an amount picked in the table: row 'B' | 'C' | 'A', substance i */
  function lineM(P, row, i) {
    var t = P.t[row][i].replace(/^[+−]/, ''), gas = P.uo === 'L' && i === P.want;
    return { dir: gas ? 'mL' : 'mg', f: P.sp[i], co: P.coefs[i], from: t, to: sf(val(t) * (gas ? STP : P.M[i]), Bca.figures(t)) };
  }
  /* is the number for 1 mol of substance i already on screen from the first stage? */
  function known(P, i) { return i < 2 && P.u[i] === 'g'; }

  /* the amount picked in the table: does it answer the question? '' if it does */
  function judgePick(P, row, i) {
    var f = Bca.show(P, i), w = Bca.show(P, P.want);
    if (P.ask === 'left') {
      if (i === P.lim) return f + ' is the limiting reactant: none of it is left. Which reactant is in excess?';
      if (i > 1) return f + ' is made by the reaction. The question asks what is left of a reactant.';
      if (row === 'B') return 'That is how much ' + f + ' there was at the start. How much is left at the end?';
      if (row === 'C') return 'That is how much ' + f + ' was used up, not how much is left.';
      return '';
    }
    if (i < 2) return f + ' is a reactant. ' + (P.ask === 'yield' ? 'Percent yield needs the most ' + w + ' that could form.' : 'The question asks how much ' + w + ' forms.');
    if (i !== P.T) return f + ' is made too, but the question asks about ' + w + '.';
    return '';
  }

  /* percent yield: ( top g ÷ bottom g ) × 100 = pc % */
  function judgeYield(P, top, bot, pc) {
    var a = val(P.act), th = val(P.gt), x = parse(top), y = parse(bot), z = parse(pc), F = Bca.show(P, P.T), g = P.g.map(val), v = P.o.inL == null ? null : val(P.q[P.o.inL]);
    if (isNaN(x) || isNaN(y) || isNaN(z)) return { kind: 'blank' };
    function is(p, q) { return Math.abs(p - q) <= 0.005 * q + EPS; }
    var A = is(x, a), T = is(y, th) || near(y, val(P.mol) * P.M[P.T]);
    if (!A || !T) {
      var bad = (A ? [] : ['top']).concat(T ? [] : ['bot']), msg;
      if (is(y, a) && near(x, th)) msg = 'Upside down. What was collected goes on top, what could form goes on the bottom.';
      else if (!A) msg = (g.some(function (m) { return is(x, m); }) ? 'That is a starting mass. ' : v && is(x, v) ? 'That is a starting volume. ' : '') + 'On top goes the actual yield: the grams of ' + F + ' really collected.';
      else if (is(y, g[0]) || is(y, g[1])) msg = y + ' g is a starting mass. Compare with the most ' + F + ' that could form, from the table.';
      else if (v && is(y, v)) msg = y + ' L is a starting volume. Compare grams with grams, of the same product.';
      else if (is(y, g[0] + g[1])) msg = 'That is all the starting material. Some is left over, so compare with the most ' + F + ' that could form.';
      else if (is(y, val(P.mol))) msg = 'That is in moles. Compare grams with grams.';
      else msg = 'On the bottom goes the theoretical yield: the grams of ' + F + ' you worked out from the table.';
      return { kind: 'wrong', msg: msg, bad: bad };
    }
    var k = kind(pc, 100 * a / th);
    if (k !== 'right' && near(z, 100 * x / y)) k = 'right';
    if (k === 'right') return { kind: 'right', note: note(pc, P.pt, 'Dividing keeps 3, like ' + P.act + '.') };
    if (k === 'round') return { kind: 'round', bad: ['pc'] };
    return { kind: 'wrong', bad: ['pc'], msg: near(z, a / th) ? 'That is the fraction. Multiply by 100 for a percent.'
      : near(z, 100 * th / a) ? 'You divided the other way round: ' + P.act + ' ÷ ' + P.gt + '.' : 'Divide, then multiply by 100: ' + P.act + ' ÷ ' + P.gt + ' × 100.' };
  }

  /* ---------------------------------------------- worked lines, in LaTeX */

  function T(f) { return f.replace(/(\d+)/g, '}_{$1}\\text{'); }
  function unit(u, f) { return '\\text{' + u + ' ' + T(f) + '}'; }
  function texLine(L) {
    var K = per(L), g = unit(unitOf(L), L.f), m = unit('mol', L.f);
    return toMol(L) ? L.from + '\\ \\cancel{' + g + '} \\times \\frac{1\\ ' + m + '}{' + K + '\\ \\cancel{' + g + '}} = ' + L.to + '\\ ' + m
      : L.from + '\\ \\cancel{' + m + '} \\times \\frac{' + K + '\\ ' + g + '}{1\\ \\cancel{' + m + '}} = ' + L.to + '\\ ' + g;
  }
  function texYield(P) { return '\\frac{' + P.act + '\\ \\cancel{\\text{g}}}{' + P.gt + '\\ \\cancel{\\text{g}}} \\times 100 = ' + P.pt + '\\%'; }

  return { make: make, fair: fair, prompt: prompt, stages: stages, sf: sf, val: val, parse: parse, near: near, judgeLine: judgeLine, lineG: lineG, lineM: lineM, known: known,
           inL: inL, toMol: toMol, unitOf: unitOf, per: per, STP: STP, GASES: GASES,
           judgePick: judgePick, judgeYield: judgeYield, texLine: texLine, texYield: texYield, named: named };
})();

if (typeof module !== 'undefined') module.exports = Gram;
