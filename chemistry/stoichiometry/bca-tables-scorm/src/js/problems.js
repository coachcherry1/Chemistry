/* problems.js: the lesson's mixtures, and one student's graded questions and
 * tables, made from a seed.
 *
 * Every graded mixture can be drawn: whole particles, each standing for the
 * same number of moles. The set always has one reactant given with the other
 * in excess, one mixture where both run out, and six where one limits. In at
 * least three of the six the reactant with MORE moles limits, the limiting
 * reactant is written first in three, and two are near twins: the same
 * equation with one amount changed, so that the other reactant limits.
 */
var Gen = (function () {
  'use strict';

  var COUNT = 8, QUIZ = 4, APART = 2;

  /* The one list of what the lesson uses. No reaction here is ever graded. */
  var LESSON = {
    react: { rx: 'water', n: [4, 3], part: true },
    worked: { rx: 'water', n: [4, 3], part: true },
    second: { rx: 'water', n: [6, 2], part: true },
    moles: { rx: 'water', n: [4, 3], u: 0.1 },
    plenty: { rx: 'ammonia', n: [3, 0], u: 0.5, xs: 1 },
    limit: { rx: 'ammonia', n: [5, 12], u: 0.5 },
    alone: { rx: 'al2o3', n: [12, 10], u: 0.5 },
    twins: [{ rx: 'co2', n: [6, 4], u: 0.5 }, { rx: 'co2', n: [10, 4], u: 0.5 }],
    /* row: the first row that is wrong */
    mistakes: [
      { rx: 'cao', n: [4, 3], u: 1, row: 'C', bad: { C: ['−2.00', '−2.00', '+2.00'], A: ['2.00', '1.00', '2.00'] },
        q: 'Why is the Change row wrong?',
        c: ['Each change is the moles of reaction times that coefficient', 'The change of a reactant should be +, because it is reacting', 'The Change row should be the same as the Before row'],
        fbs: ['', 'A reactant is used up, so − is right. Look at the numbers.', 'That would use everything up. Only the limiting reactant is all used.'],
        why: 'One mole of reaction uses 2 mol of Ca but 1 mol of O₂. The changes follow the coefficients.' },
      { rx: 'ammonia', n: [4, 9], u: 0.5, row: 'R', L: 0, bad: { C: ['−2.00', '−6.00', '+4.00'], A: ['0', '−1.50', '4.00'] },
        q: 'The After row has −1.50 mol of H₂, which is impossible. What went wrong?',
        c: ['N₂ was chosen because it has fewer moles, not fewer moles of reaction', 'H₂ should have been divided by 2, the coefficient of NH₃, not by 3', 'Neither reactant limits, because there is some of each at the start of the reaction'],
        fbs: ['', 'Each reactant is divided by its own coefficient. 4.50 ÷ 3 is right.', 'One of them still runs out first. Compare 2.00 and 1.50.'],
        why: 'A negative After means you used more than there was. H₂ has the smaller moles of reaction, 1.50, so H₂ limits.' },
      { rx: 'cuo', n: [2, 2], u: 0.5, row: 'B', bad: { B: ['2.00', '1.00', '0'], R: ['1.00', '1.00'], C: ['−2.00', '−1.00', '+2.00'], A: ['0', '0', '2.00'] }, L: 'both',
        q: 'Why is the Before row wrong?',
        c: ['It holds the coefficients, not the amounts in the problem', 'It should hold the grams of each substance, not the moles', 'It should already have some CuO in it, because CuO is made'],
        fbs: ['', 'A BCA table is always in moles.', 'Before means before anything has reacted: no product yet.'],
        why: 'Coefficients are the recipe. Before is what you really have.' }
    ]
  };
  /* the entrance exam's sample problem uses this one */
  var KEEP_OUT = ['alcl3'];

  /* graded reactions, by the ratio of the reactants. None is 1 to 1: there fewer moles would do. */
  var POOL = {
    two: ['mgo', 'nacl', 'kbr', 'no2', 'so3'],
    half: ['znhcl', 'mghcl', 'methane', 'cl2ki'],
    more: ['rust', 'mg3n2', 'li3n', 'p4o10', 'ethene', 'fe2o3co', 'alcucl2']
  };
  var UNITS = [0.05, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.75, 1];

  function exact(x) { return Math.abs(parseFloat(Bca.sf3(x)) - x) < 1e-9; }
  /* can every number in this mixture be written exactly to 3 figures (moles of reaction aside), is it small enough to draw,
     and are the two moles of reaction clearly different? */
  function good(P) {
    if (P.lim !== 'both' && P.xs == null && Math.abs(P.v.R[0] - P.v.R[1]) < 0.08 * Math.max(P.v.R[0], P.v.R[1])) return false;
    var total = function (l) { return l.reduce(function (a, x) { return a + x.n; }, 0); };
    if (total(P.before) > 15 || total(P.after) > 15) return false;
    return P.sp.every(function (f, i) {
      return ['B', 'C', 'A'].every(function (s) {
        var v = P.v[s][i];
        return v == null || (exact(Math.abs(v)) && Math.abs(v - parseFloat(P.t[s][i].replace('−', '-'))) < 1e-9);
      });
    });
  }
  var made = {};
  /* every mixture of a reaction that can be asked: lim 0, 1, 'both' or 'xs' */
  function mixtures(id, want) {
    var key = id + want;
    if (made[key]) return made[key];
    var co = Chem.balance(Rx.get(id)), out = [];
    UNITS.forEach(function (u) {
      for (var k = 1; k <= 4; k++) {
        if (want === 'both') { push({ rx: id, n: [co[0] * k, co[1] * k], u: u }); continue; }
        if (want === 'xs') { push({ rx: id, n: [co[0] * k, 0], u: u, xs: 1 }); push({ rx: id, n: [0, co[1] * k], u: u, xs: 0 }); continue; }
        for (var e = 1; e <= 5; e++) {
          var n = [co[0] * k, co[1] * k];
          n[1 - want] += e;
          push({ rx: id, n: n, u: u });
        }
      }
    });
    function push(o) { var P = Bca.make(o); if (good(P)) { P.o = o; out.push(P); } }
    return (made[key] = out);
  }
  /* the limiting reactant has more moles than the other: "fewer moles" gives the wrong answer */
  function trap(P) { return P.xs == null && P.lim !== 'both' && P.v.B[P.lim] > P.v.B[1 - P.lim]; }

  var sets = {};
  function set(seed) {
    if (sets[seed]) return sets[seed];
    for (var t = 0; t < 6000; t++) {
      var r = trySet(UI.rng(UI.hash('set' + seed + '/' + t)));
      if (r) return (sets[seed] = r);
    }
    throw new Error('no set for seed ' + seed);
  }
  function pick(list, rand) { return list[Math.floor(rand() * list.length)]; }
  function trySet(rand) {
    var ids = UI.shuffle(POOL.two, rand).slice(0, 2).concat(UI.shuffle(POOL.half, rand).slice(0, 2), UI.shuffle(POOL.more, rand).slice(0, 3));
    ids = UI.shuffle(ids, rand);
    var P = [], lims = UI.shuffle([0, 0, 1, 1], rand);
    /* ids 0: the twins. 1 to 4: one limits. 5: both run out. 6: the other in excess. */
    var a = pick(mixtures(ids[0], 0), rand); if (!a) return null;
    var mates = mixtures(ids[0], 1).filter(function (b) { return b.u === a.u && (b.n[0] === a.n[0]) !== (b.n[1] === a.n[1]); });
    if (!mates.length) return null;
    var b = pick(mates, rand);
    P.push(a, b);
    for (var i = 0; i < 4; i++) { var m = mixtures(ids[1 + i], lims[i]); if (!m.length) return null; P.push(pick(m, rand)); }
    if (P.filter(trap).length < 3) return null;
    var both = pick(mixtures(ids[5], 'both'), rand), xs = pick(mixtures(ids[6], 'xs'), rand);
    if (!both || !xs) return null;
    P.push(both, xs);
    var order = UI.shuffle(P, rand), at = function (p) { return order.indexOf(p); };
    if (Math.abs(at(a) - at(b)) <= APART || at(both) < 2 || order[0].sp.length > 3) return null;
    return order.map(function (p) { var q = Bca.make(p.o); q.o = p.o; q.kind = p === both ? 'both' : p === xs ? 'xs' : p === a || p === b ? 'twin' : 'one'; return q; });
  }
  /* the pictures fade over the graded tables: both boxes, then Before only, then none until a miss or the end */
  function fade(i) { return i < 3 ? 'both' : i < 5 ? 'before' : 'none'; }

  /* ------------------------------------------------------ graded questions */

  function used(seed) { return set(seed).map(function (p) { return p.id; }); }
  function quiz(seed) {
    var rand = UI.rng(UI.hash('quiz' + seed)), taken = used(seed);
    var free = UI.shuffle(POOL.two.concat(POOL.half, POOL.more).filter(function (id) { return taken.indexOf(id) < 0; }), rand);
    function find(test, lim) {
      for (var i = 0; i < free.length; i++) {
        var l = UI.shuffle([0, 1], rand);
        for (var j = 0; j < 2; j++) {
          var m = mixtures(free[i], lim == null ? l[j] : lim).filter(test);
          if (m.length) { free.splice(i, 1); return pick(m, rand); }
        }
      }
      throw new Error('no question for seed ' + seed);
    }
    var small = function (P) { return P.before[0].n + P.before[1].n <= 10 && P.sp.length === 3; };
    return [
      qAfter(find(function (P) { return small(P) && P.runs >= 2; })),
      qChange(find(function (P) { return P.sp.length === 3 && P.coefs.some(function (c, i) { return Math.abs(c - Math.abs(P.v.C[i])) > 0.1 * c; }) && changeRows(P).length === 4; })),
      qLeft(find(function (P) { return leftRows(P).length === 4; })),
      qWhy(find(trap))
    ].map(function (q) {
      var order = UI.shuffle([0, 1, 2, 3], rand);
      q.choices = order.map(function (k) { return q.c[k]; });
      q.fbs = order.map(function (k) { return q.f[k]; });
      q.right = order.indexOf(0);
      if (q.draw) q.pics = order.map(function (k) { return q.draw[k]; });
      return q;
    });
  }

  /* picture to picture: which box is After? */
  function qAfter(P) {
    var L = P.lim, E = 1 - L, l = Bca.show(P, L), e = Bca.show(P, E), left = P.after[E].n;
    function box(run, extra) {
      return P.sp.map(function (f, i) { return { f: f, n: extra && extra[i] != null ? extra[i] : i < 2 ? P.before[i].n - P.coefs[i] * run : P.coefs[i] * run }; });
    }
    var gone = {}, swap = {}; gone[E] = 0; swap[E] = 0; swap[L] = left;
    var draw = [P.after, box(P.runs, gone), box(P.runs, swap), box(P.runs - 1)];
    var say = function (it) { return it.filter(function (x) { return x.n > 0; }).map(function (x) { return x.n + ' ' + Chem.pretty(x.f); }).join(', ').replace(/, ([^,]*)$/, ' and $1'); };
    return { id: 'q-after', skill: 'read', P: P, fig: 'before', eq: Chem.equation(P.rx, P.coefs), draw: draw, c: draw.map(say),
      stem: 'These particles react until something runs out. Which box shows what is there after?',
      f: ['', 'Where did the extra ' + e + ' go? Only ' + l + ' runs out, so some ' + e + ' is left.',
        'Look at which one runs out. ' + P.before[L].n + ' ' + l + ' allow ' + P.runs + ' runs; ' + P.before[E].n + ' ' + e + ' would allow more.',
        'There is still enough of both to react once more.'],
      why: l + ' runs out after ' + P.runs + ' runs. ' + left + ' ' + e + ' ' + (left === 1 ? 'is' : 'are') + ' left over.' };
  }

  function row(P, vals) { return P.sp.map(function (f, i) { return Chem.pretty(f) + ' ' + vals[i]; }).join(',  '); }
  function changeRows(P) {
    var s = function (g) { return P.sp.map(function (f, i) { return (i < 2 ? '−' : '+') + Bca.sf3(g(i)); }); };
    var over = P.lim === 'both' ? P.k : P.v.R[1 - P.lim];
    var list = [P.t.C, s(function () { return P.k; }), s(function (i) { return P.coefs[i]; }), s(function (i) { return P.coefs[i] * over; })].map(function (v) { return row(P, v); });
    return list.filter(function (x, i) { return list.indexOf(x) === i; });
  }
  /* pictures to table: which Change row? */
  function qChange(P) {
    return { id: 'q-change', skill: 'change', P: P, fig: 'both', eq: Chem.equation(P.rx, P.coefs), c: changeRows(P),
      stem: 'Which Change row, in moles, fits these two boxes?',
      f: ['', 'Those are all the same number. Each change is the moles of reaction times that coefficient.',
        'Those are the coefficients. Count how many particles of each were used, and what each one stands for.',
        'That uses more ' + Bca.show(P, P.lim) + ' than there was in the Before box.'],
      why: 'The reaction ran for ' + P.kt + ' moles of reaction. Each change is ' + P.kt + ' times the coefficient: − for reactants, + for products.' };
  }

  function leftRows(P) {
    var L = P.lim, E = 1 - L, e = Bca.show(P, E), l = Bca.show(P, L);
    var list = [P.t.A[E] + ' mol of ' + e, P.t.C[E].slice(1) + ' mol of ' + e, P.t.A[E] + ' mol of ' + l, 'Nothing: both are used up'];
    return P.t.A[E] === P.t.C[E].slice(1) || Bca.near(P.v.A[E], Math.abs(P.v.C[E])) ? [] : list;
  }
  function qLeft(P) {
    var L = P.lim, E = 1 - L, e = Bca.show(P, E), l = Bca.show(P, L);
    return { id: 'q-left', skill: 'after', P: P, fig: 'before', eq: Chem.equation(P.rx, P.coefs), c: leftRows(P),
      stem: P.t.B[0] + ' mol of ' + Bca.show(P, 0) + ' and ' + P.t.B[1] + ' mol of ' + Bca.show(P, 1) + ' react. Which reactant is left over, and how much?',
      f: ['', P.t.C[E].slice(1) + ' mol is how much ' + e + ' was used. Take it away from ' + P.t.B[E] + '.',
        l + ' has the smaller moles of reaction, so it runs out. The other one is left over.',
        'The moles of reaction are ' + P.t.R[0] + ' and ' + P.t.R[1] + '. They are different, so one is left over.'],
      why: l + ' limits (' + P.kt + ' moles of reaction). ' + P.t.B[E] + ' − ' + P.t.C[E].slice(1) + ' = ' + P.t.A[E] + ' mol of ' + e + ' left.' };
  }

  function qWhy(P) {
    var L = P.lim, E = 1 - L, l = Bca.show(P, L), e = Bca.show(P, E);
    return { id: 'q-why', skill: 'limit', P: P, fig: 'before', eq: Chem.equation(P.rx, P.coefs),
      c: [l + ', because it has fewer moles of reaction', e + ', because it has fewer moles in the Before row', l + ', because the reactant with more moles always runs out', 'Neither, because both reactants are always used up'],
      stem: P.t.B[0] + ' mol of ' + Bca.show(P, 0) + ' and ' + P.t.B[1] + ' mol of ' + Bca.show(P, 1) + ' are mixed. Which is the limiting reactant, and why?',
      f: ['', 'Fewer moles does not decide it: one run of the reaction uses more ' + l + ' than ' + e + '. Divide each by its coefficient.',
        'The right reactant, but not the reason. More moles does not decide it either. Divide each by its coefficient.',
        'Only when the two match exactly. Divide each by its coefficient and compare.'],
      why: P.t.B[0] + ' ÷ ' + P.coefs[0] + ' = ' + P.t.R[0] + ' and ' + P.t.B[1] + ' ÷ ' + P.coefs[1] + ' = ' + P.t.R[1] + '. The smaller moles of reaction limits.' };
  }

  return { COUNT: COUNT, QUIZ: QUIZ, APART: APART, LESSON: LESSON, KEEP_OUT: KEEP_OUT, POOL: POOL, set: set, quiz: quiz, fade: fade, trap: trap, mixtures: mixtures, good: good };
})();

if (typeof module !== 'undefined') module.exports = Gen;
