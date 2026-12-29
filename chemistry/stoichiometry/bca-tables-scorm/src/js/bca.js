/* bca.js: the model. One mixture of two reactants, its whole BCA table, and
 * the judging of every box.
 *
 * A mixture is counted in drawn particles: n of each reactant, each standing
 * for u moles. So the table, the pictures and the answers are one thing:
 *
 *   Before              n × u                         (products 0, "xs" for plenty)
 *   Moles of reaction   Before ÷ coefficient          (the smallest limits)
 *   Change              moles of reaction × coefficient, − for reactants, + for products
 *   After               Before + Change
 *
 * With part: true the table counts particles, not moles (u is 1, whole
 * numbers), and "moles of reaction" reads "times it can run".
 *
 * Significant figures never cost anything (the teacher): a right value with
 * the wrong figures counts, and one short line says what they should be and
 * why. A value rounded so far that it is no longer the value (2 for 1.67) is
 * not an answer yet: not counted, check again.
 */
var Bca = (function () {
  'use strict';

  var STAGES = ['B', 'R', 'C', 'A'];
  var NAMES = { B: 'Before', R: 'Moles of reaction', C: 'Change', A: 'After' };
  function rowName(P, s) { return s === 'R' && P.part ? 'Times it can run' : NAMES[s]; }
  var EPS = 1e-9;

  function clean(x) { return Math.round(x * 1e9) / 1e9; }
  /* three significant figures, as text */
  function sf3(x) {
    if (Math.abs(x) < EPS) return '0';
    var d = 2 - Math.floor(Math.log(Math.abs(x)) / Math.LN10 + 1e-12);
    var t = (Math.round(clean(x) * Math.pow(10, d) + (x > 0 ? EPS : -EPS)) / Math.pow(10, d)).toFixed(Math.max(0, d));
    return t;
  }
  function decimals(t) { var i = t.indexOf('.'); return i < 0 ? 0 : t.length - i - 1; }
  function figures(t) {
    t = t.replace(/^[+\-−]/, '');
    var d = t.replace('.', '').replace(/^0+/, '');
    return t.indexOf('.') < 0 ? d.length : d.length;
  }

  /* o: { rx: reaction id, n: [particles of each reactant], u: moles per particle, xs: index of a reactant there is plenty of, part } */
  function make(o) {
    var rx = Rx.get(o.rx), co = Chem.balance(rx), sp = Chem.species(rx), u = o.part ? 1 : o.u;
    var fmt = o.part ? function (x) { return String(clean(x)); } : sf3;
    var P = { rx: rx, id: rx.id, coefs: co, sp: sp, nr: 2, n: o.n.slice(), u: u, part: !!o.part, xs: o.xs == null ? null : o.xs };
    var runs = [0, 1].map(function (i) { return P.xs === i ? Infinity : o.n[i] / co[i]; });
    var k = Math.min(runs[0], runs[1]);
    P.runs = k;                                       /* in drawn particles */
    P.lim = Math.abs(runs[0] - runs[1]) < EPS ? 'both' : runs[0] < runs[1] ? 0 : 1;
    P.v = { B: [], R: [], C: [], A: [] };
    P.t = { B: [], R: [], C: [], A: [] };
    sp.forEach(function (f, i) {
      var left = i < 2, plenty = P.xs === i;
      var b = left ? clean(o.n[i] * u) : 0, c = clean(co[i] * k * u);
      P.v.B[i] = plenty ? null : b;
      P.t.B[i] = plenty ? 'xs' : left ? fmt(b) : '0';
      if (left) { P.v.R[i] = plenty ? null : clean(b / co[i]); P.t.R[i] = plenty ? 'plenty' : fmt(b / co[i]); }
      P.v.C[i] = left ? -c : c;
      P.t.C[i] = (left ? '−' : '+') + fmt(c);
      if (plenty) { P.v.A[i] = null; P.t.A[i] = 'xs'; return; }
      P.v.A[i] = clean(b + P.v.C[i]);
      P.t.A[i] = Math.abs(P.v.A[i]) < EPS ? '0' : !left ? fmt(c)
        : o.part ? fmt(P.v.A[i]) : P.v.A[i].toFixed(Math.min(decimals(P.t.B[i]), decimals(fmt(c))));
    });
    P.k = clean(k * u);
    P.kt = fmt(P.k);
    /* what each box of particles holds */
    P.before = [0, 1].map(function (i) { return { f: sp[i], n: P.xs === i ? Math.round(co[i] * k) + 3 : o.n[i] }; });
    P.after = sp.map(function (f, i) { return { f: f, n: i < 2 ? P.before[i].n - Math.round(co[i] * k) : Math.round(co[i] * k) }; });
    return P;
  }

  function other(i) { return i === 0 ? 1 : 0; }
  function show(P, i) { return Chem.pretty(P.sp[i]); }
  /* 0.150 mol of nitrogen monoxide, NO */
  function amount(P, i) { return P.t.B[i] + ' mol of ' + Rx.name(P.sp[i]) + ', ' + show(P, i); }
  function unit(P) { return P.part ? '' : ' mol'; }
  function prompt(P) {
    if (P.part) return P.n[0] + ' ' + show(P, 0) + ' particles and ' + P.n[1] + ' ' + show(P, 1) + ' particles are mixed.';
    if (P.xs != null) {
      var g = other(P.xs);
      return amount(P, g) + ' reacts with excess ' + Rx.name(P.sp[P.xs]) + ', ' + show(P, P.xs) + '.';
    }
    return amount(P, 0) + ', and ' + amount(P, 1) + ', are mixed.';
  }

  /* ------------------------------------------------------------- judging */

  function parse(text) {
    var t = String(text == null ? '' : text).trim().replace(/−/g, '-').replace(/\s|mol/g, '').replace(/^\+/, '');
    return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : NaN;
  }
  function near(x, v) { return Math.abs(v) < EPS ? Math.abs(x) < 1e-6 : Math.abs(x - v) <= 0.012 * Math.abs(v) + EPS; }

  /* why these figures, in as few words as possible; '' when they are right */
  function sigNote(P, s, i, text) {
    if (P.part) return '';
    var want = P.t[s][i].replace(/^[+−]/, ''), t = String(text).trim().replace(/^[+\-−]/, '');
    if (want === '0' || Math.abs(parse(t)) < EPS) return '';
    var fine = s === 'A' && i < 2 ? decimals(t) === decimals(want) : figures(t) === 3;
    if (fine) return '';
    var why = s === 'B' ? 'Copy every digit given.'
      : s === 'R' ? 'Dividing keeps 3, like ' + P.t.B[i] + '.'
      : s === 'C' ? 'Multiplying keeps 3, like ' + P.kt + '.'
      : i < 2 ? 'Subtracting keeps ' + decimals(want) + ' decimal place' + (decimals(want) === 1 ? '' : 's') + '.'
      : 'Starting from 0, it matches the change.';
    return 'Sig figs: ' + want + ', not ' + t + '. ' + why;
  }

  /* the slip behind a wrong number, and the next move */
  function slip(P, s, i, x) {
    var f = show(P, i), c = P.coefs[i], b = P.v.B[i], j = other(i), a = Math.abs(x);
    var run = P.part ? 'number of runs' : 'moles of reaction', runs = P.part ? 'numbers of runs' : run;
    if (s === 'B') {
      if (i >= 2) return 'Nothing has reacted yet, so there is no ' + f + ' in Before: 0.';
      if (near(a, c)) return c + ' is the coefficient. Before holds the amount of ' + f + ' you really have.';
      return 'Before for ' + f + ' is the amount given in the problem.';
    }
    if (s === 'R') {
      if (c !== 1 && near(a, b)) return P.t.B[i] + ' is the ' + (P.part ? 'number' : 'moles') + ' of ' + f + ' you start with. Now divide by its coefficient, ' + c + '.';
      if (c !== 1 && near(a, b * c)) return 'You multiplied ' + f + ' by its coefficient. Divide: ' + P.t.B[i] + ' ÷ ' + c + '.';
      if (near(a, c / b)) return 'Upside down for ' + f + '. It is ' + (P.part ? 'particles' : 'moles') + ' ÷ coefficient: ' + P.t.B[i] + ' ÷ ' + c + '.';
      if (P.coefs[j] !== c && near(a, b / P.coefs[j])) return P.coefs[j] + ' is the coefficient of ' + show(P, j) + '. Divide ' + f + ' by its own coefficient, ' + c + '.';
      return 'For ' + f + ', divide what you have by its coefficient: ' + P.t.B[i] + ' ÷ ' + c + '.';
    }
    if (s === 'C') {
      if (c !== 1 && near(a, P.k)) return P.kt + ' is the ' + run + '. For ' + f + ', multiply it by the coefficient, ' + c + '.';
      if (near(a, c)) return c + ' is the coefficient of ' + f + '. Multiply it by the ' + run + ', ' + P.kt + '.';
      if (i < 2 && b != null && near(a, b)) return 'That uses up all the ' + f + '. The reaction stops when ' + show(P, P.lim === 'both' ? j : P.lim) + ' runs out.';
      if (P.lim !== 'both' && P.v.R[other(P.lim)] != null && near(a, c * P.v.R[other(P.lim)])) return 'That goes with ' + P.t.R[other(P.lim)] + ', the larger number. The limiting reactant sets it: ' + P.kt + '.';
      return 'For ' + f + ', multiply the ' + run + ' by its coefficient: ' + P.kt + ' × ' + c + '.';
    }
    if (x < 0) return 'After can never be negative: you cannot use more ' + f + ' than you have.';
    if (i >= 2) return near(a, 0) ? f + ' starts at 0 and the reaction makes some. Add the change.' : 'For ' + f + ', add the change to 0.';
    var used = Math.abs(P.v.C[i]);
    if (near(P.v.A[i], 0)) return 'All the ' + f + ' was used: ' + P.t.B[i] + ' take away ' + P.t.C[i].slice(1) + '.';
    if (near(a, b + used)) return 'You added. ' + f + ' is used up, so take the change away from Before.';
    if (near(a, used)) return P.t.C[i].slice(1) + ' is how much ' + f + ' was used. How much is left?';
    if (near(x, 0)) return f + ' is in excess, so some is left: Before take away Change.';
    return 'For ' + f + ', take the change away from Before: ' + P.t.B[i] + ' − ' + P.t.C[i].slice(1) + '.';
  }

  /* one box. text: what was typed; sign: '-', '+' or '' (Change row only).
     { kind: 'blank' | 'sign' | 'round' | 'right' | 'wrong', msg, note } */
  function judge(P, s, i, text, sign) {
    var x = parse(text), v = P.v[s][i], want = Math.abs(v);
    if (isNaN(x)) return { kind: 'blank' };
    if (s === 'C') {
      if (!sign) return { kind: 'sign' };
      if ((sign === '-') !== (i < 2)) {
        return { kind: 'wrong', msg: i < 2 ? show(P, i) + ' is a reactant: it is used up, so its change is −.' : show(P, i) + ' is a product: it is made, so its change is +.' };
      }
      x = Math.abs(x);
    }
    if (near(x, want)) return { kind: 'right', note: sigNote(P, s, i, text) };
    /* the right value, rounded: two figures is still the value, one is not */
    var t = String(text).trim().replace(/^[+\-−]/, ''), half = 0.5 * Math.pow(10, -decimals(t));
    if (!P.part && want > EPS && x > 0 && Math.abs(x - want) <= half + EPS) {
      if (figures(t) >= 2) return { kind: 'right', note: sigNote(P, s, i, text) };
      var known = s === 'R' && near(x, P.coefs[i]);
      if (!known) return { kind: 'round' };
    }
    return { kind: 'wrong', msg: slip(P, s, i, x) };
  }

  function judgeLimit(P, pick) {
    if (pick === P.lim) return { ok: true };
    var run = P.part ? 'number of runs' : 'moles of reaction', runs = P.part ? 'numbers of runs' : run;
    if (P.lim === 'both') return { ok: false, msg: 'The two ' + runs + ' are the same, so neither one is left over.' };
    if (pick === 'both') return { ok: false, msg: 'The two ' + runs + ' are different, so one runs out first. Which is smaller?' };
    var w = show(P, pick), r = show(P, P.lim);
    if (P.v.B[pick] != null && P.v.B[pick] < P.v.B[P.lim]) {
      return { ok: false, msg: 'There is less ' + w + ', but each run of the reaction uses less of it too. Compare the ' + run + ', not the ' + (P.part ? 'particles' : 'moles') + '.' };
    }
    return { ok: false, msg: w + ' could keep going longer. The reactant with the smaller ' + run + ' stops the reaction.' + (P.xs === pick ? ' There is plenty of ' + w + '.' : '') };
  }

  return { STAGES: STAGES, rowName: rowName, make: make, sf3: sf3, decimals: decimals, figures: figures, parse: parse, near: near, judge: judge,
           judgeLimit: judgeLimit, sigNote: sigNote, prompt: prompt, amount: amount, unit: unit, show: show, other: other };
})();

if (typeof module !== 'undefined') module.exports = Bca;
