/* problems.js: the lesson's mixtures, and one student's graded questions and
 * tables, made from a seed.
 *
 * Every graded mixture can be drawn: whole particles, each standing for the
 * same number of moles. Both amounts are always given. The four tables are
 * four reactions: three where one reactant limits (in at least two of them it
 * is the one with MORE moles, and it is not always the one written first) and
 * one where both run out.
 *
 * The four questions (the teacher: finding the limiting reactant must not be
 * enough). In every one, three of the four choices have the right limiting
 * reactant, so the rest of the table has to be worked out. In the two that
 * show a whole box or row, the leftover (or used) amount and the product are
 * each right in two choices and wrong in two, so neither number settles it.
 */
var Gen = (function () {
  'use strict';

  var COUNT = 4, QUIZ = 4;

  /* The one list of what the lesson uses. No reaction here is ever graded. */
  var LESSON = {
    react: { rx: 'water', n: [4, 3], part: true },
    worked: { rx: 'water', n: [4, 3], part: true },
    second: { rx: 'water', n: [6, 2], part: true },
    moles: { rx: 'water', n: [4, 3], u: 0.1 },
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
    if (P.lim !== 'both' && Math.abs(P.v.R[0] - P.v.R[1]) < 0.08 * Math.max(P.v.R[0], P.v.R[1])) return false;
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
  /* every mixture of a reaction that can be asked: want 0 or 1 (which one limits) or 'both' */
  function mixtures(id, want) {
    var key = id + want;
    if (made[key]) return made[key];
    var co = Chem.balance(Rx.get(id)), out = [];
    UNITS.forEach(function (u) {
      for (var k = 1; k <= 4; k++) {
        if (want === 'both') { push({ rx: id, n: [co[0] * k, co[1] * k], u: u }); continue; }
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
  function trap(P) { return P.lim !== 'both' && P.v.B[P.lim] > P.v.B[1 - P.lim]; }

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
    var ids = [pick(POOL.two, rand), pick(POOL.half, rand), pick(POOL.more, rand)];
    ids.push(pick(POOL.two.concat(POOL.half, POOL.more).filter(function (id) { return ids.indexOf(id) < 0; }), rand));
    ids = UI.shuffle(ids, rand);
    var lims = UI.shuffle([0, 1, rand() < 0.5 ? 0 : 1], rand), P = [];
    for (var i = 0; i < 3; i++) { var m = mixtures(ids[i], lims[i]); if (!m.length) return null; P.push(pick(m, rand)); }
    if (P.filter(trap).length < 2) return null;
    var both = pick(mixtures(ids[3], 'both'), rand);
    if (!both) return null;
    P.push(both);
    var order = UI.shuffle(P, rand);
    if (order[0] === both || order[0].sp.length > 3) return null;
    return order.map(function (p) { var q = Bca.make(p.o); q.o = p.o; q.kind = p === both ? 'both' : 'one'; return q; });
  }
  /* the pictures fade over the graded tables: both boxes, then Before only, then none until a miss or the end */
  function fade(i) { return i < 1 ? 'both' : i < 2 ? 'before' : 'none'; }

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
    var three = function (P) { return P.sp.length === 3; };
    return [
      qAfter(find(function (P) { return three(P) && afterParts(P); })),
      qChange(find(function (P) { return three(P) && changeParts(P); })),
      qLeft(find(leftParts)),
      qAdd(find(addParts))
    ].map(function (q) {
      var order = UI.shuffle([0, 1, 2, 3], rand);
      q.choices = order.map(function (k) { return q.c[k]; });
      q.fbs = order.map(function (k) { return q.f[k]; });
      q.right = order.indexOf(0);
      if (q.draw) q.pics = order.map(function (k) { return q.draw[k]; });
      return q;
    });
  }

  function text(x, like) { return x.toFixed(Math.min.apply(null, like.map(Bca.decimals))); }
  /* every number written to the same decimal place: how it is written must not give the answer away */
  function alike(l) { return l.every(function (t) { return Bca.decimals(t) === Bca.decimals(l[0]); }); }
  /* no two of these numbers are close enough to be taken for each other */
  function apart(l) { return l.every(function (x, i) { return l.every(function (y, j) { return i === j || Math.abs(x - y) > 0.1 * Math.max(Math.abs(x), Math.abs(y)); }); }); }
  /* the product that the OTHER reactant could make: what you get from the larger moles of reaction */
  function toomuch(P) { return P.coefs[2] * P.v.R[1 - P.lim]; }

  /* picture to picture: which box is After?
     left over / product: right, right | 0, right | right, too much | "fewer particles run out": the wrong one left (1 to 1), too much */
  function afterParts(P) {
    var L = P.lim, E = 1 - L, big = P.before[E].n / P.coefs[E], left = P.after[E].n;
    /* run once, the coefficients themselves would be right */
    if (!trap(P) || P.runs < 2 || big !== Math.round(big) || P.coefs[2] * big + left > 14) return null;
    return { left: left, made: P.after[2].n, over: P.coefs[2] * big, big: big, other: P.before[L].n - P.before[E].n };
  }
  function qAfter(P) {
    var L = P.lim, E = 1 - L, l = Bca.show(P, L), e = Bca.show(P, E), x = afterParts(P), p = Bca.show(P, 2);
    function box(nl, ne, np) { var n = [0, 0, np]; n[L] = nl; n[E] = ne; return P.sp.map(function (f, i) { return { f: f, n: n[i] }; }); }
    var draw = [box(0, x.left, x.made), box(0, 0, x.made), box(0, x.left, x.over), box(x.other, 0, x.over)];
    var say = function (it) { return it.filter(function (y) { return y.n > 0; }).map(function (y) { return y.n + ' ' + Chem.pretty(y.f); }).join(', ').replace(/, ([^,]*)$/, ' and $1'); };
    var times = function (n) { return n + (n === 1 ? ' run' : ' runs'); }, allow = function (n) { return n === 1 ? ' allows ' : ' allow '; };
    return { id: 'q-after', skill: 'read', P: P, fig: 'before', eq: Chem.equation(P.rx, P.coefs), draw: draw, c: draw.map(say),
      stem: 'These particles react until something runs out. Which box shows what is there after?',
      f: ['', 'The product is right, but count the ' + e + ' that was used. Is all of it gone?',
        'What is left over is right, but that is too much ' + p + '. ' + l + ' runs out after ' + times(P.runs) + '. How much ' + p + ' does that make?',
        'Look at which one runs out. ' + P.before[L].n + ' ' + l + allow(P.before[L].n) + times(P.runs) + '; ' + P.before[E].n + ' ' + e + ' would allow ' + x.big + '.'],
      why: l + ' runs out after ' + times(P.runs) + '. That makes ' + x.made + ' ' + p + ' and uses ' + (P.coefs[E] * P.runs) + ' of the ' + P.before[E].n + ' ' + e + ', so ' + x.left + (x.left === 1 ? ' is' : ' are') + ' left over.' };
  }

  function row(P, vals) { return P.sp.map(function (f, i) { return Chem.pretty(f) + ' ' + vals[i]; }).join(',  '); }
  /* amounts to a row: which Change row?
     excess / product: right, right | all of it, right | right, too much | all of it, too much (with more of the limiting one than there is) */
  function changeParts(P) {
    var L = P.lim, E = 1 - L, over = toomuch(P), need = P.coefs[L] * P.v.R[E];
    if (![P.k, P.v.R[E], over, need].every(exact)) return null;
    if (P.coefs.every(function (c, i) { return Bca.near(Math.abs(P.v.C[i]), c); })) return null;
    var x = { over: Bca.sf3(over), need: Bca.sf3(need) };
    /* the right row is never the longest line */
    return x.over.length < P.t.C[2].length - 1 && P.t.B[E].length < P.t.C[E].length - 1 ? null : x;
  }
  function qChange(P) {
    var L = P.lim, E = 1 - L, l = Bca.show(P, L), e = Bca.show(P, E), x = changeParts(P);
    function vals(nl, ne, np) { var v = ['', '', '+' + np]; v[L] = '−' + nl; v[E] = '−' + ne; return row(P, v); }
    var cl = P.t.C[L].slice(1), ce = P.t.C[E].slice(1), cp = P.t.C[2].slice(1);
    return { id: 'q-change', skill: 'change', P: P, fig: 'before', eq: Chem.equation(P.rx, P.coefs),
      c: [vals(cl, ce, cp), vals(cl, P.t.B[E], cp), vals(cl, ce, x.over), vals(x.need, P.t.B[E], x.over)],
      stem: P.t.B[0] + ' mol of ' + Bca.show(P, 0) + ' and ' + P.t.B[1] + ' mol of ' + Bca.show(P, 1) + ' react until one runs out. Which is the Change row, in moles?',
      f: ['', 'That uses all the ' + e + '. Only ' + l + ' runs out. Multiply the moles of reaction by the coefficient of ' + e + '.',
        'The reactants are right. The product comes from the same moles of reaction, ' + P.kt + ', not from ' + P.t.R[E] + '.',
        'That uses ' + x.need + ' mol of ' + l + ', and there is only ' + P.t.B[L] + '. Compare the moles of reaction again.'],
      why: l + ' limits, with ' + P.kt + ' moles of reaction. Each change is ' + P.kt + ' times the coefficient: − for reactants, + for products.' };
  }

  /* how much is left: the right amount, the amount used, Before minus Before as if they react 1 to 1, and nothing (both used up) */
  function leftParts(P) {
    var L = P.lim, E = 1 - L, one = P.v.B[E] - P.v.B[L];
    if (trap(P) || one <= 0 || !exact(P.k) || !apart([P.v.A[E], Math.abs(P.v.C[E]), one])) return null;
    var x = { one: text(one, [P.t.B[0], P.t.B[1]]) };
    return alike([P.t.A[E], P.t.C[E], x.one]) ? x : null;
  }
  function qLeft(P) {
    var L = P.lim, E = 1 - L, e = Bca.show(P, E), l = Bca.show(P, L), x = leftParts(P), used = P.t.C[E].slice(1);
    return { id: 'q-left', skill: 'after', P: P, fig: 'before', eq: Chem.equation(P.rx, P.coefs),
      c: [P.t.A[E] + ' mol of ' + e, used + ' mol of ' + e, x.one + ' mol of ' + e, 'Nothing: both run out'],
      stem: P.t.B[0] + ' mol of ' + Bca.show(P, 0) + ' and ' + P.t.B[1] + ' mol of ' + Bca.show(P, 1) + ' are mixed and react. What is left over?',
      f: ['', used + ' mol is how much ' + e + ' was used. How much is left?',
        'That is ' + P.t.B[E] + ' − ' + P.t.B[L] + ', as if they react 1 to 1. Look at the coefficients: how much ' + e + ' is used?',
        'The moles of reaction are ' + P.t.R[0] + ' and ' + P.t.R[1] + '. They are different, so one is left over.'],
      why: l + ' limits (' + P.kt + ' moles of reaction), so ' + P.kt + ' × ' + P.coefs[E] + ' = ' + used + ' mol of ' + e + ' is used. ' + P.t.B[E] + ' − ' + used + ' = ' + P.t.A[E] + ' mol is left.' };
  }

  /* what to add so that both run out: the right amount, the total needed, the leftover matched 1 to 1, and the other reactant to make the moles equal */
  function addParts(P) {
    if (!trap(P)) return null;
    var L = P.lim, E = 1 - L, total = P.coefs[L] * P.v.R[E], more = total - P.v.B[L], even = P.v.B[L] - P.v.B[E];
    if (![P.k, P.v.R[E], total, more].every(exact) || !apart([more, total, P.v.A[E]])) return null;
    var x = { total: Bca.sf3(total), more: text(more, [Bca.sf3(total), P.t.B[L]]), even: text(even, [P.t.B[0], P.t.B[1]]) };
    return alike([x.total, x.more, P.t.A[E], x.even]) ? x : null;
  }
  function qAdd(P) {
    var L = P.lim, E = 1 - L, e = Bca.show(P, E), l = Bca.show(P, L), x = addParts(P);
    return { id: 'q-add', skill: 'limit', P: P, fig: 'before', eq: Chem.equation(P.rx, P.coefs),
      c: [x.more + ' mol of ' + l, x.total + ' mol of ' + l, P.t.A[E] + ' mol of ' + l, x.even + ' mol of ' + e],
      stem: P.t.B[0] + ' mol of ' + Bca.show(P, 0) + ' and ' + P.t.B[1] + ' mol of ' + Bca.show(P, 1) + ' are mixed. What could you add so that both reactants run out together?',
      f: ['', 'That is the total ' + l + ' needed. How much is there already?',
        P.t.A[E] + ' mol of ' + e + ' would be left over, but they do not react 1 to 1. Look at the coefficients.',
        'That makes the moles equal, not the moles of reaction. ' + e + ' is the one left over already.'],
      why: e + ' has ' + P.t.R[E] + ' moles of reaction. To match it, ' + l + ' needs ' + P.t.R[E] + ' × ' + P.coefs[L] + ' = ' + x.total + ' mol. There is ' + P.t.B[L] + ' already, so add ' + x.more + '.' };
  }

  return { COUNT: COUNT, QUIZ: QUIZ, LESSON: LESSON, KEEP_OUT: KEEP_OUT, POOL: POOL, set: set, quiz: quiz, fade: fade, trap: trap, mixtures: mixtures, good: good };
})();

if (typeof module !== 'undefined') module.exports = Gen;
