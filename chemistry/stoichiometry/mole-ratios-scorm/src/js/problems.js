/* problems.js: the lesson's problems, the graded pool and the draw.
 *
 * POOL: four kinds, six reactions each. k is for the draw only, students are
 * never told the kind:
 *   M moles to moles   G grams to grams   V a gas in liters at STP (either way)
 *   B backward: from the product wanted to the reactant needed
 * ask: 'forms' (A reacts, how much B forms), 'with' (how much B reacts with A)
 * or 'needs' (how much B is needed to make A). verb: 'breaks down' for one
 * reactant. amts: the amount given, three choices, so an old reaction comes
 * back with a new number.
 *
 * No reaction of the lesson is in the pool, and never a 1 to 1 ratio. Only one
 * amount is given: the question says it reacts completely.
 */
var Gen = (function () {
  'use strict';

  var KINDS = ['M', 'G', 'V', 'B'];
  /* substances the balancing packages do not have */
  var NAMES = { C6H12O6: 'glucose', Na2O: 'sodium oxide', NaBr: 'sodium bromide', AlBr3: 'aluminum bromide', C7H16: 'heptane' };
  function name(f) { return NAMES[f] || Rx.name(f); }

  function q(id, k, eq, A, B, from, to, amts, ask, verb) { return { id: id, k: k, eq: eq, A: A, B: B, from: from, to: to, amts: amts.split(' '), ask: ask || 'forms', verb: verb || 'reacts' }; }
  var POOL = [
    q('rust', 'M', 'Fe + O2 -> Fe2O3', 'Fe', 'Fe2O3', 'mol', 'mol', '0.60 1.4 0.36'),
    q('butane', 'M', 'C4H10 + O2 -> CO2 + H2O', 'C4H10', 'O2', 'mol', 'mol', '0.40 0.60 0.24', 'with'),
    q('na3po4', 'M', 'H3PO4 + NaOH -> Na3PO4 + H2O', 'NaOH', 'Na3PO4', 'mol', 'mol', '0.60 0.45 1.2'),
    q('alcuso4', 'M', 'Al + CuSO4 -> Al2(SO4)3 + Cu', 'Al', 'Cu', 'mol', 'mol', '0.50 0.80 0.24'),
    q('mgagno3', 'M', 'Mg + AgNO3 -> Mg(NO3)2 + Ag', 'Mg', 'Ag', 'mol', 'mol', '0.35 0.24 1.3'),
    q('na2o', 'M', 'Na + O2 -> Na2O', 'O2', 'Na', 'mol', 'mol', '0.15 0.35 0.22', 'with'),

    q('al2o3', 'G', 'Al + O2 -> Al2O3', 'Al', 'Al2O3', 'g', 'g', '5.40 8.10 13.5'),
    q('nabr', 'G', 'Na + Br2 -> NaBr', 'Br2', 'NaBr', 'g', 'g', '16.0 8.00 24.0'),
    q('alcucl2', 'G', 'Al + CuCl2 -> AlCl3 + Cu', 'Al', 'Cu', 'g', 'g', '4.05 8.10 6.75'),
    q('cuoh2', 'G', 'NaOH + CuSO4 -> Cu(OH)2 + Na2SO4', 'NaOH', 'Cu(OH)2', 'g', 'g', '8.00 12.0 4.80'),
    q('fe2o3co', 'G', 'Fe2O3 + CO -> Fe + CO2', 'CO', 'Fe', 'g', 'g', '16.8 25.2 21.0'),
    q('heptane', 'G', 'C7H16 + O2 -> CO2 + H2O', 'C7H16', 'CO2', 'g', 'g', '15.0 5.00 12.5'),

    q('kclo3', 'V', 'KClO3 -> KCl + O2', 'KClO3', 'O2', 'g', 'L', '24.5 36.8 49.0', 'forms', 'breaks down'),
    q('alhcl', 'V', 'Al + HCl -> AlCl3 + H2', 'Al', 'H2', 'g', 'L', '5.40 8.10 2.16'),
    q('caco3', 'V', 'CaCO3 + HCl -> CaCl2 + H2O + CO2', 'HCl', 'CO2', 'g', 'L', '7.30 14.6 11.0'),
    q('kcl', 'V', 'K + Cl2 -> KCl', 'Cl2', 'KCl', 'L', 'g', '2.24 4.48 5.60'),
    q('mgo', 'V', 'Mg + O2 -> MgO', 'O2', 'MgO', 'L', 'g', '2.80 4.48 3.36'),
    q('photo', 'V', 'CO2 + H2O -> C6H12O6 + O2', 'CO2', 'C6H12O6', 'L', 'g', '13.4 26.9 6.72'),

    q('mg3n2', 'B', 'Mg + N2 -> Mg3N2', 'Mg3N2', 'Mg', 'g', 'g', '10.1 20.2 30.3', 'needs'),
    q('zncl2', 'B', 'Zn + HCl -> ZnCl2 + H2', 'ZnCl2', 'HCl', 'g', 'g', '13.6 27.3 20.5', 'needs'),
    q('agcl', 'B', 'AgNO3 + CaCl2 -> AgCl + Ca(NO3)2', 'AgCl', 'CaCl2', 'g', 'g', '14.3 28.7 43.1', 'needs'),
    q('cuo', 'B', 'Cu + O2 -> CuO', 'CuO', 'O2', 'g', 'g', '15.9 23.9 31.8', 'needs'),
    q('albr3', 'B', 'Al + Br2 -> AlBr3', 'AlBr3', 'Br2', 'g', 'g', '26.7 13.3 53.3', 'needs'),
    q('ferment', 'B', 'C6H12O6 -> C2H5OH + CO2', 'C2H5OH', 'C6H12O6', 'g', 'g', '9.20 13.8 23.0', 'needs')
  ];
  var byId = {};
  POOL.forEach(function (p) { byId[p.id] = p; });

  /* one reaction for the whole lesson */
  var LESSON = {
    watch: q('watch', '', 'N2 + H2 -> NH3', 'H2', 'NH3', 'g', 'g', '12.0'),
    fix: q('fix', '', 'N2 + H2 -> NH3', 'N2', 'NH3', 'L', 'g', '11.2')
  };

  var cache = {};
  /* the problem with its i-th amount */
  function problem(p, i) {
    var key = p.id + '|' + (i || 0);
    if (!cache[key]) { var P = cache[key] = Ratio.make({ eq: p.eq, A: p.A, B: p.B, from: p.from, to: p.to, amt: p.amts[i || 0] }); P.id = p.id; P.ask = p.ask; P.verb = p.verb; }
    return cache[key];
  }

  /* iron(III) oxide, Fe₂O₃   or   oxygen gas, O₂, at STP */
  function named(f, u) { return name(f) + (u === 'L' ? ' gas' : '') + ', ' + Chem.pretty(f) + (u === 'L' ? ', at STP' : ''); }
  function prompt(P) {
    var B = named(P.sp[1], P.to), A = P.amt + ' ' + P.from + ' of ' + named(P.sp[0], P.from);
    var head = P.to === 'mol' ? 'How many moles of ' : P.to === 'g' ? 'What mass of ' : 'What volume of ';
    if (P.ask === 'with') return head + B + (P.to === 'mol' ? ', react' : ', reacts') + ' completely with ' + A + '?';
    if (P.ask === 'needs') return head + B + ', is needed to make ' + A + '?';
    return head + B + (P.to === 'mol' ? ', form' : ', forms') + ' when ' + A + ', ' + P.verb + ' completely?';
  }

  /* the simplest form of a ratio, smaller number first: '1:2' */
  function shape(p) { var P = problem(p), a = Math.min(P.c[0], P.c[1]), b = Math.max(P.c[0], P.c[1]), d = a; while (a % d || b % d) d--; return a / d + ':' + b / d; }

  /* four problems, one of each kind, moles to moles first: [[id, amount], ...].
     Reactions already used wait until their kind runs out; at most two of the four have a 1 to 2 ratio. */
  function plan(rand, used) {
    for (var n = 0; n < 400; n++) {
      var four = KINDS.map(function (k) {
        var mine = POOL.filter(function (p) { return p.k === k; }), fresh = mine.filter(function (p) { return used.indexOf(p.id) < 0; });
        if (!fresh.length) { var last = used.filter(function (id) { return byId[id].k === k; }).pop(); fresh = mine.filter(function (p) { return p.id !== last; }); }
        return fresh[Math.floor(rand() * fresh.length)];
      });
      if (n < 300 && four.filter(function (p) { return shape(p) === '1:2'; }).length > 2) continue;
      return [four[0]].concat(UI.shuffle(four.slice(1), rand)).map(function (p) {
        /* a reaction used before comes back with its next number */
        var times = used.filter(function (id) { return id === p.id; }).length;
        return [p.id, times % p.amts.length];
      });
    }
  }

  return { KINDS: KINDS, POOL: POOL, byId: byId, LESSON: LESSON, NAMES: NAMES, name: name, problem: problem, prompt: prompt, named: named, plan: plan, shape: shape };
})();
