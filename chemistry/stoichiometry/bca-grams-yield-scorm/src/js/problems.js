/* problems.js: the lesson's mixtures, and one student's four graded problems,
 * made from a seed.
 *
 * Every problem gives the amounts of BOTH reactants (the teacher: no table when a
 * reactant is only said to be in excess). The four problems use four reactions:
 * one asks for liters of a gas product at STP, one for grams of the excess
 * reactant left over, and two for the percent yield, never side by side. In one
 * of the last three a gas is given in liters at STP; every other amount is in
 * grams. So liters are changed to moles once and moles to liters once, and the
 * unit has to be read each time.
 *
 * Neither shortcut works: in at least two of the four the reactant with the
 * LARGER number in the question runs out, in at least two the one with MORE
 * moles does, and it is not always the one written first.
 */
var Gen = (function () {
  'use strict';

  var COUNT = 4;

  /* The one list of what the lesson uses. No reaction here is ever graded. */
  var LESSON = {
    warm: { rx: 'mgo', n: [4, 3], u: 0.5 },
    convert: [{ dir: 'gm', f: 'H2O', co: 1, from: '36.0', to: '2.00' }, { dir: 'mg', f: 'CO2', co: 1, from: '0.250', to: '11.0' }, { dir: 'Lm', f: 'N2', co: 1, from: '4.48', to: '0.200' }],
    worked: { rx: 'ammonia', n: [2, 8], u: 0.25, ask: 'product' },
    faded: { rx: 'co2', n: [8, 3], u: 0.125, ask: 'product', inL: 1, outL: true },
    alone: { rx: 'cuo', n: [6, 4], u: 0.1, ask: 'left', inL: 1 },
    yield: { rx: 'ammonia', n: [2, 8], u: 0.25, ask: 'yield', pct: 80 },
    faded2: { rx: 'al2o3', n: [8, 9], u: 0.1, ask: 'yield', pct: 75 },
    /* line: the first line that is wrong. fix: the stage the student does again */
    mistakes: [
      { rx: 'cao', n: [2, 2], u: 0.1, ask: 'product', line: 'B', fix: 'G',
        bad: { B: ['8.02', '6.40', '0'], R: ['4.01', '6.40'], C: ['−8.02', '−4.01', '+8.02'], A: ['0', '2.39', '8.02'] }, last: '8.02 mol × 56.1 g/mol = 450. g of CaO',
        q: 'This student gets 450. g of CaO from 14.4 g of reactants. What went wrong in the Before row?',
        c: ['It holds grams. They have to be changed to moles first', 'It holds moles. They have to be changed to grams first', 'The two amounts should have been divided by 2 and by 1'],
        fbs: ['', '8.02 and 6.40 are the grams in the problem. The table is always in moles.', 'Dividing by the coefficients comes in the next row, and it needs moles.'],
        why: 'Coefficients count moles, not grams, so the table only works in moles.' },
      { rx: 'co2', n: [6, 4], u: 0.05, ask: 'product', line: 'M', fix: 'M', last: '0.300 mol × 88.0 g/mol = 26.4 g of CO₂',
        q: 'The table is right. Why is 26.4 g of CO₂ wrong?',
        c: ['The molar mass was multiplied by the coefficient, 2', 'The moles should have been divided by the molar mass', 'The moles of O₂ left over should have been used, not CO₂'],
        fbs: ['', 'Moles to grams is multiplying. Look at the molar mass that was used.', 'The question asks for grams of CO₂, so its own moles are right.'],
        why: 'A molar mass is for 1 mol: 44.0 g for CO₂. The coefficient was already used in the table. The mass check shows it too: 26.4 g cannot come from 14.8 g.' },
      { rx: 'cuo', n: [4, 3], u: 0.1, ask: 'yield', pct: 84.9, line: 'Y', fix: 'Y',
        q: 'What is wrong with this percent yield?',
        c: ['It divides by the starting grams, not by what could form', 'It should be 35.0 ÷ 27.0, with the larger number on top', 'It should compare moles of Cu with moles of CuO collected'],
        fbs: ['', 'The part collected goes on top, and the whole that could form goes on the bottom.', 'Percent yield compares the same product twice: what you got and what you could get.'],
        why: 'Not all 35.0 g can become CuO: some O₂ is left over. Compare with the CuO the table says could form.' }
    ]
  };
  /* the entrance exam's sample problems use these */
  var KEEP_OUT = ['alcl3', 'water'];

  /* graded reactions, by the ratio of the reactants (none is 1 to 1), with the product asked about */
  var POOL = {
    two: { nacl: 2, kbr: 2, no2: 2, so3: 2 },
    half: { znhcl: 2, mghcl: 2, methane: 2, cl2ki: 3 },
    more: { rust: 2, mg3n2: 2, li3n: 2, p4o10: 2, ethene: 2, fe2o3co: 2, alcucl2: 3 }
  };
  var TARGET = {};
  Object.keys(POOL).forEach(function (k) { Object.keys(POOL[k]).forEach(function (id) { TARGET[id] = POOL[k][id]; }); });
  /* where a gas can be in liters: the gas product, and the gas reactants (0, 1) */
  var GASOUT = { methane: 2, ethene: 2, znhcl: 3, mghcl: 3, fe2o3co: 3 };
  var GASIN = { nacl: [1], no2: [0, 1], so3: [0, 1], methane: [0, 1], cl2ki: [0], rust: [1], mg3n2: [1], li3n: [1], p4o10: [1], ethene: [0, 1], fe2o3co: [1] };
  var UNITS = [0.05, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5];
  var PCT = [62, 68, 71, 74, 78, 82, 86, 88, 91, 94];

  function exact(x) { return Math.abs(parseFloat(Bca.sf3(x)) - x) < 1e-9; }
  function total(l) { return l.reduce(function (a, x) { return a + x.n; }, 0); }
  /* 110: two figures or three? No number like that is ever printed */
  function vague(t) { return /^\d+0$/.test(t); }
  /* the table is exact to 3 figures, small enough to draw, not a near tie, and the grams change back to the same moles */
  function good(P) {
    if (Math.abs(P.v.R[0] - P.v.R[1]) < 0.12 * Math.max(P.v.R[0], P.v.R[1])) return false;
    if (total(P.before) > 14 || total(P.after) > 14) return false;
    if (!Gram.fair(P) || P.g.concat(P.q).some(function (t) { return +t < 0.5 || +t > 150; })) return false;
    if (Bca.figures(P.t.A[P.E]) < 2 || P.g.concat(P.q, P.ga, P.gt).some(vague)) return false;
    /* 22.4 L as an amount would look like the number to use */
    if (P.q.concat(P.uo === 'L' ? P.gt : []).indexOf('22.4') >= 0) return false;
    return P.sp.every(function (f, i) {
      return ['B', 'C', 'A'].every(function (s) { var v = P.v[s][i]; return exact(Math.abs(v)) && Math.abs(v - Gram.val(P.t[s][i])) < 1e-9; });
    });
  }
  var made = {};
  /* every mixture of a reaction in which reactant lim (0 or 1) runs out. form: 'g' all in grams, '0' or '1' that reactant in liters, 'out' the gas product in liters */
  function mixtures(id, lim, form) {
    var key = id + lim + (form = form || 'g');
    if (made[key]) return made[key];
    var co = Chem.balance(Rx.get(id)), out = [];
    UNITS.forEach(function (u) {
      for (var k = 1; k <= 4; k++) for (var e = 1; e <= 5; e++) {
        var n = [co[0] * k, co[1] * k];
        n[1 - lim] += e;
        var P = Gram.make({ rx: id, n: n, u: u, ask: 'product', T: form === 'out' ? GASOUT[id] : TARGET[id], outL: form === 'out', inL: form === '0' || form === '1' ? +form : null });
        if (P.lim === lim && good(P)) out.push(P);
      }
    });
    return (made[key] = out);
  }
  /* the shortcuts that would give the wrong reactant: the smaller number in the question, the fewer moles */
  function larger(P) { return +P.q[P.lim] > +P.q[P.E]; }
  function moreMoles(P) { return P.v.B[P.lim] > P.v.B[P.E]; }

  function pick(l, rand) { return l[Math.floor(rand() * l.length)]; }
  /* two percent yields are never side by side */
  var ORDERS = [['left', 'yield', 'product', 'yield'], ['yield', 'left', 'yield', 'product'], ['yield', 'product', 'yield', 'left']];
  function trySet(rand) {
    var keys = function (k) { return Object.keys(POOL[k]); };
    var ids = [pick(keys('two'), rand), pick(keys('half'), rand), pick(keys('more'), rand)];
    ids.push(pick(Object.keys(TARGET).filter(function (id) { return ids.indexOf(id) < 0; }), rand));
    ids = UI.shuffle(ids, rand);
    var asks = ORDERS[Math.floor(rand() * ORDERS.length)], out = asks.indexOf('product');
    if (GASOUT[ids[out]] == null) return null;
    var could = [0, 1, 2, 3].filter(function (i) { return i !== out && GASIN[ids[i]]; });
    if (!could.length) return null;
    var gas = pick(could, rand);
    var lims = UI.shuffle([0, 1, rand() < 0.5 ? 0 : 1, rand() < 0.5 ? 0 : 1], rand);
    var pcts = UI.shuffle(PCT, rand);
    var P = [];
    for (var i = 0; i < COUNT; i++) {
      var m = mixtures(ids[i], lims[i], i === out ? 'out' : i === gas ? String(pick(GASIN[ids[i]], rand)) : 'g');
      if (!m.length) return null;
      var o = pick(m, rand).o, q = Gram.make(o);
      /* a starting amount can never pass for the theoretical yield */
      if (asks[i] === 'yield' && [+q.g[0], +q.g[1], +q.g[0] + +q.g[1], +q.q[0], +q.q[1]].some(function (v) { return Math.abs(v - q.gt) < 0.04 * q.gt; })) return null;
      q = Gram.make({ rx: o.rx, n: o.n, u: o.u, T: o.T, ask: asks[i], pct: pcts[i], inL: o.inL, outL: o.outL });
      if (q.act && vague(q.act)) return null;
      P.push(q);
    }
    if (P.filter(larger).length < 2 || P.filter(moreMoles).length < 2 || P[0].sp.length > 3) return null;
    return P;
  }
  var sets = {};
  function set(seed) {
    if (sets[seed]) return sets[seed];
    var rand = UI.rng(UI.hash('grams' + seed));
    for (var k = 0; k < 4000; k++) { var s = trySet(rand); if (s) return (sets[seed] = s); }
    throw new Error('no set for seed ' + seed);
  }
  /* the picture fades: the Before box beside the first table, then none until a miss or the end */
  function fade(i) { return i < 1 ? 'before' : 'none'; }

  /* what is graded in one problem: a point for each */
  function items(P) { return ['G', 'R', 'C', 'A', 'M'].concat(P.ask === 'yield' ? ['Y'] : []); }
  var ITEMS = 22;

  return { COUNT: COUNT, ITEMS: ITEMS, LESSON: LESSON, KEEP_OUT: KEEP_OUT, POOL: POOL, TARGET: TARGET, GASIN: GASIN, GASOUT: GASOUT, PCT: PCT, mixtures: mixtures, set: set, fade: fade, items: items,
           larger: larger, moreMoles: moreMoles };
})();

if (typeof module !== 'undefined') module.exports = Gen;
