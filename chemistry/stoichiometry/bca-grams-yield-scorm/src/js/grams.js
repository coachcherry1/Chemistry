/* grams.js: a mixture given in grams, on top of the BCA model (bca.js, shared
 * with package 1).
 *
 *   Gram.make({ rx, n, u, ask, T, pct })
 *
 * n, u: the mixture in moles, as in package 1. The grams given are those moles
 * × the molar mass (tenths), to 3 figures, and always change back to the same
 * moles (Gram.fair), so the table underneath is exact.
 * ask: 'product' (grams of substance T), 'left' (grams of the excess reactant
 * left over) or 'yield' (percent yield of T; pct is about what was collected).
 *
 * The stages of a problem:
 *   G  grams to moles, both reactants
 *   T  the BCA table: rows R, C, A, judged by bca.js
 *   M  the amount that answers the question, picked in the table and changed to grams
 *   Y  percent yield = actual ÷ theoretical × 100
 *
 * Significant figures never cost anything (the teacher); a short note says
 * what they should be. A number rounded until it is another number is sent
 * back and not counted.
 */
var Gram = (function () {
  'use strict';

  var TOL = 0.015, EPS = 1e-9;

  /* n significant figures, as text */
  function sf(x, n) {
    if (Math.abs(x) < EPS) return '0';
    var d = n - 1 - Math.floor(Math.log(Math.abs(x)) / Math.LN10 + 1e-12), k = Math.pow(10, d);
    return (Math.round(Math.round(x * 1e9) / 1e9 * k + EPS) / k).toFixed(Math.max(0, d));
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
    if (o.ask === 'yield') {
      P.act = sf(val(P.gt) * o.pct / 100, 3);
      P.pt = sf(100 * val(P.act) / val(P.gt), 3);
    }
    return P;
  }
  /* do the grams printed change back to the moles in the table? */
  function fair(P) { return [0, 1].every(function (i) { return Bca.sf3(val(P.g[i]) / P.M[i]) === P.t.B[i]; }); }

  function named(P, i) { return Rx.name(P.sp[i]) + ', ' + Bca.show(P, i); }
  function prompt(P) {
    var start = P.g[0] + ' g of ' + named(P, 0) + ', and ' + P.g[1] + ' g of ' + named(P, 1) + ', react until one runs out. ';
    if (P.ask === 'left') return start + 'How many grams of the excess reactant are left over?';
    if (P.ask === 'yield') return start + P.act + ' g of ' + named(P, P.T) + ', is collected. What is the percent yield?';
    return start + 'How many grams of ' + named(P, P.T) + ', can form?';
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
     L: { dir: 'gm' (grams to moles) | 'mg', f: formula, co: its coefficient, from: text, to: text }
     mm, out: what was typed. { kind, msg, note, bad: ['mm', 'out'] } */
  function judgeLine(L, mm, out) {
    var M = Mass.of(L.f), F = Chem.pretty(L.f), a = val(L.from), x = parse(mm), y = parse(out);
    if (isNaN(x) || isNaN(y)) return { kind: 'blank' };
    if (!Mass.near(x, M)) {
      var t = String(mm).replace(/[^\d.]/g, '');
      if (x > 0 && Math.abs(x - M) <= 0.5 * Math.pow(10, -Bca.decimals(t)) + EPS) return { kind: 'round', bad: ['mm'] };
      var own = L.dir === 'gm' ? a / x : a * x;
      return { kind: 'wrong', msg: Mass.slip(L.f, L.co, x), bad: near(y, own) || near(y, val(L.to)) ? ['mm'] : ['mm', 'out'] };
    }
    var fn = L.dir === 'gm' ? function (m) { return a / m; } : function (m) { return a * m; };
    var k = kind(out, fn(M));
    if (k !== 'right' && near(y, fn(x))) k = 'right';
    if (k === 'right') {
      return { kind: 'right', note: note(out, L.to, (L.dir === 'gm' ? 'Dividing' : 'Multiplying') + ' keeps ' + Bca.figures(L.to) + ', like ' + L.from + '.') };
    }
    if (k === 'round') return { kind: 'round', bad: ['out'] };
    var msg;
    if (L.dir === 'gm') {
      msg = near(y, a * M) ? 'You multiplied. Grams have to cancel: ' + L.from + ' ÷ ' + Mass.text(L.f) + '.'
        : near(y, M / a) ? 'Upside down for ' + F + '. It is grams ÷ molar mass: ' + L.from + ' ÷ ' + Mass.text(L.f) + '.'
        : L.co > 1 && (near(y, a / M / L.co) || near(y, a / M * L.co)) ? 'The coefficient ' + L.co + ' is not used yet. It comes in at moles of reaction.'
        : 'For ' + F + ', divide the grams by the molar mass: ' + L.from + ' ÷ ' + Mass.text(L.f) + '.';
    } else {
      msg = near(y, a / M) || near(y, M / a) ? 'You divided. Moles have to cancel: ' + L.from + ' × ' + Mass.text(L.f) + '.'
        : L.co > 1 && near(y, a * M * L.co) ? 'The coefficient ' + L.co + ' was already used in the table. Just ' + L.from + ' × ' + Mass.text(L.f) + '.'
        : 'For ' + F + ', multiply the moles by the molar mass: ' + L.from + ' × ' + Mass.text(L.f) + '.';
    }
    return { kind: 'wrong', msg: msg, bad: ['out'] };
  }
  function lineG(P, i) { return { dir: 'gm', f: P.sp[i], co: P.coefs[i], from: P.g[i], to: P.t.B[i] }; }
  /* the line for an amount picked in the table: row 'B' | 'C' | 'A', substance i */
  function lineM(P, row, i) {
    var t = P.t[row][i].replace(/^[+−]/, '');
    return { dir: 'mg', f: P.sp[i], co: P.coefs[i], from: t, to: sf(val(t) * P.M[i], Bca.figures(t)) };
  }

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
    var a = val(P.act), th = val(P.gt), x = parse(top), y = parse(bot), z = parse(pc), F = Bca.show(P, P.T), g = P.g.map(val);
    if (isNaN(x) || isNaN(y) || isNaN(z)) return { kind: 'blank' };
    function is(p, q) { return Math.abs(p - q) <= 0.005 * q + EPS; }
    var A = is(x, a), T = is(y, th) || near(y, val(P.mol) * P.M[P.T]);
    if (!A || !T) {
      var bad = (A ? [] : ['top']).concat(T ? [] : ['bot']), msg;
      if (is(y, a) && near(x, th)) msg = 'Upside down. What was collected goes on top, what could form goes on the bottom.';
      else if (!A) msg = (g.some(function (v) { return is(x, v); }) ? 'That is a starting mass. ' : '') + 'On top goes the actual yield: the grams of ' + F + ' really collected.';
      else if (is(y, g[0]) || is(y, g[1])) msg = y + ' g is a starting mass. Compare with the most ' + F + ' that could form, from the table.';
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
    var M = Mass.text(L.f), g = unit('g', L.f), m = unit('mol', L.f);
    return L.dir === 'gm' ? L.from + '\\ \\cancel{' + g + '} \\times \\frac{1\\ ' + m + '}{' + M + '\\ \\cancel{' + g + '}} = ' + L.to + '\\ ' + m
      : L.from + '\\ \\cancel{' + m + '} \\times \\frac{' + M + '\\ ' + g + '}{1\\ \\cancel{' + m + '}} = ' + L.to + '\\ ' + g;
  }
  function texYield(P) { return '\\frac{' + P.act + '\\ \\cancel{\\text{g}}}{' + P.gt + '\\ \\cancel{\\text{g}}} \\times 100 = ' + P.pt + '\\%'; }

  return { make: make, fair: fair, prompt: prompt, stages: stages, sf: sf, val: val, parse: parse, near: near, judgeLine: judgeLine, lineG: lineG, lineM: lineM,
           judgePick: judgePick, judgeYield: judgeYield, texLine: texLine, texYield: texYield, named: named };
})();

if (typeof module !== 'undefined') module.exports = Gram;
