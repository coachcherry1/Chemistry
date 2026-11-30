/* problems.js: the lesson's isotopes, the graded equations and the choice
 * questions. Every answer comes from nuclides.js (the parent's numbers minus
 * the particle's); nothing is typed twice.
 *
 *   Gen.LESSON         every isotope the lesson uses; none comes back in the graded set
 *   Gen.set(seed)      the 10 graded equations: 3 alpha and 3 beta daughters, 2 missing
 *                      particles (one of each), 2 parents worked backwards (one of each);
 *                      3 of them end with a count (neutrons, or electrons in a neutral atom);
 *                      mixed order, never starting with a backwards or missing-particle one
 *   Gen.quiz(seed, 'A' or 'F')  checkpoint 1 and the final questions: core + random pool
 */
var Gen = (function () {
  'use strict';

  var LESSON = {
    review: [
      { A: 14, Z: 6, q: 0, worked: true }, { A: 60, Z: 27, q: 0, given: ['p'] }, { A: 238, Z: 92, q: 0 },
      { A: 40, Z: 20, q: 2, hint: 'An ion: a 2+ charge means 2 more protons than electrons (2 electrons were lost).' }, { A: 81, Z: 35, q: -1 }
    ],
    identity: [{ p: 90, n: 144 }, { p: 7, n: 7 }, { p: 82, n: 124 }],
    alphaWatch: 'Po-210', betaWatch: 'C-14',
    alphaBuild: ['U-238', 'Ra-226', 'Am-241'],
    betaBuild: ['I-131', 'Sr-90', 'Th-234'],
    which: ['Cs-137', 'Pu-239', 'Pb-214', 'Po-218', 'Co-60', 'Rn-222'],
    backwards: [{ parent: 'Ra-226', mode: 'a', unknown: 'p' }, { parent: 'Bi-214', mode: 'b', unknown: 'p' }, { parent: 'Pb-214', mode: 'b', unknown: 'x' }],
    chain: ['U-238', 'Th-234', 'Pa-234', 'U-234', 'Th-230', 'Ra-226'],
    /* the rest of the chain, drawn after the student's six links */
    chainRest: ['Rn-222', 'Po-218', 'Pb-214', 'Bi-214', 'Po-214', 'Pb-210', 'Bi-210', 'Po-210']
  };

  /* isotopes the choice questions use: kept out of the graded equations too */
  var QUIZ_USES = ['Ra-223', 'Pb-210', 'Th-228', 'Ac-228', 'Ra-224', 'Th-232', 'Ra-228', 'U-235', 'Po-212', 'H-3'];

  function lessonKeys() {
    var k = {};
    [LESSON.alphaWatch, LESSON.betaWatch].concat(LESSON.alphaBuild, LESSON.betaBuild, LESSON.which, LESSON.chain, LESSON.chainRest)
      .forEach(function (x) { k[x] = 1; });
    LESSON.backwards.forEach(function (b) { k[b.parent] = 1; });
    return k;
  }
  function pool(mode) {
    var no = lessonKeys();
    QUIZ_USES.forEach(function (x) { no[x] = 1; });
    return Nuc.LIST.filter(function (n) { return n.mode === mode && !no[n.key]; }).map(function (n) { return n.key; });
  }

  var COUNT = 10;
  var KINDS = [['d', 'a'], ['d', 'a'], ['d', 'a'], ['d', 'b'], ['d', 'b'], ['d', 'b'], ['x', 'a'], ['x', 'b'], ['p', 'a'], ['p', 'b']];

  function set(seed) {
    var rand = UI.rng(UI.hash('set:' + seed));
    var pa = UI.shuffle(pool('a'), rand), pb = UI.shuffle(pool('b'), rand);
    var list = KINDS.map(function (k) {
      return { unknown: k[0], mode: k[1], parent: (k[1] === 'a' ? pa : pb).shift(), follow: null };
    });
    /* three counts, on equations where a nuclide is built */
    var built = UI.shuffle(list.filter(function (p) { return p.unknown !== 'x'; }), rand);
    built[0].follow = 'n'; built[1].follow = 'n'; built[2].follow = 'e';
    var order;
    do { order = UI.shuffle(list, rand); } while (order[0].unknown !== 'd');
    order.forEach(function (p, i) { p.id = 'p' + (i + 1); });
    return order;
  }

  /* ---------------------------------------------------------------- questions */
  function N(key) { return Nuc.get(key); }
  function t(o) { return Nuc.text(o.A, o.Z, o.sym); }
  function nm(o) { return Nuc.el(o.Z).name + '-' + o.A; }
  function nuc(A, Z, sym) { return { A: A, Z: Z, sym: sym || Nuc.symOf(Z) }; }

  /* choices given as [text, wrong-feedback or null for the right one]; the right one is first here and shuffled later */
  function Q(id, stem, fig, rows, why, extra) {
    var q = { id: id, stem: stem, fig: fig, choices: rows.map(function (r) { return r[0]; }), wrong: rows.map(function (r) { return r[1]; }), right: 0, why: why };
    if (extra) Object.keys(extra).forEach(function (k) { q[k] = extra[k]; });
    return q;
  }

  function alphaDaughter(key) {
    var p = N(key), d = Nuc.daughter(p);
    return Q('a-alpha', t(p) + ' gives off an alpha particle, ⁴₂He. Which is the daughter?', { still: key, particle: 'a' }, [
      [t(d), null],
      [t(nuc(p.A - 2, p.Z - 4)), 'Swapped: ⁴₂He takes 4 from the mass number (top) and 2 from the atomic number (bottom).'],
      [t(nuc(p.A - 4, p.Z, p.sym)), 'The atomic number went down, so the element changed: the symbol cannot stay ' + p.sym + '.'],
      [t(nuc(p.A - 4, p.Z - 4)), 'The bottom number of ⁴₂He is 2: the atomic number goes down by 2, not 4.']
    ], 'Mass numbers: ' + p.A + ' = ' + d.A + ' + 4. Atomic numbers: ' + p.Z + ' = ' + d.Z + ' + 2. Element ' + d.Z + ' is ' + Nuc.el(d.Z).name + '.');
  }
  function betaDaughter(key) {
    var p = N(key), d = Nuc.daughter(p);
    return Q('a-beta', t(p) + ' gives off a beta particle, ⁰₋₁β. Which is the daughter?', { still: key, particle: 'b' }, [
      [t(d), null],
      [t(nuc(p.A, p.Z - 1)), 'The bottom number of ⁰₋₁β is −1: ' + p.Z + ' = ? + (−1), so the atomic number goes UP by one.'],
      [t(nuc(p.A - 1, p.Z + 1)), 'The top number of ⁰₋₁β is 0: the mass number does not change.'],
      [t(nuc(p.A, p.Z, p.sym)), 'A neutron became a proton, so there is one more proton: a new element.']
    ], 'Mass numbers: ' + p.A + ' = ' + d.A + ' + 0. Atomic numbers: ' + p.Z + ' = ' + d.Z + ' + (−1). Element ' + d.Z + ' is ' + Nuc.el(d.Z).name + '.');
  }

  function poolA() {
    var th = N('Th-228'), ra = Nuc.daughter(th), ac = N('Ac-228'), r4 = N('Ra-224'), r4d = Nuc.daughter(r4);
    return {
      core: [alphaDaughter('Ra-223'), betaDaughter('Pb-210')],
      more: [
        Q('a-picture', 'Which picture shows a nucleus of ⁷₃Li? (+ is a proton, grey is a neutron.)', { sym: nuc(7, 3), bare: true }, [
          ['3 protons and 4 neutrons', null],
          ['4 protons and 3 neutrons', 'The atomic number, the bottom number 3, is the number of protons.'],
          ['3 protons and 7 neutrons', 'The mass number 7 counts protons and neutrons together: 7 − 3 = 4 neutrons.'],
          ['7 protons and 3 neutrons', 'The bottom number is the protons, and the top number is protons plus neutrons.']
        ], 'The atomic number (3) is the protons; the mass number (7) is protons plus neutrons, so 7 − 3 = 4 neutrons.',
        { pics: [{ mini: [3, 4] }, { mini: [4, 3] }, { mini: [3, 7] }, { mini: [7, 3] }] }),
        Q('a-which', 'The nucleus went from ' + th.Z + ' protons and ' + th.N + ' neutrons to ' + ra.Z + ' protons and ' + (ra.A - ra.Z) + ' neutrons. What did it give off?', { pair: ['Th-228'] }, [
          ['An alpha particle, ⁴₂He', null],
          ['A beta particle, ⁰₋₁β', 'In beta decay a neutron becomes a proton: the protons would go UP by one.'],
          ['Two protons only', 'Count the neutrons too: they went down by 2 as well.'],
          ['Four neutrons', 'Count again: the protons went down by 2 and the neutrons by 2.']
        ], 'Two protons and two neutrons left together: that is an alpha particle, ⁴₂He.'),
        Q('a-beta-what', 'In beta decay, what happens in the nucleus?', { particle: 'b', still: 'Ac-228' }, [
          ['A neutron becomes a proton, and an electron leaves', null],
          ['A proton becomes a neutron, and an electron leaves', 'The other way round: the atomic number goes UP, so there is one more proton.'],
          ['Two protons and two neutrons leave', 'That is an alpha particle, ⁴₂He.'],
          ['An electron from outside joins the nucleus', 'The beta particle leaves the nucleus; nothing joins it.']
        ], 'A neutron becomes a proton and the electron, the beta particle ⁰₋₁β, leaves. One more proton, one fewer neutron.'),
        Q('a-mass-beta', 'When ' + t(ac) + ' gives off a beta particle, what happens to the mass number?', { still: 'Ac-228', particle: 'b' }, [
          ['It stays the same', null],
          ['It goes down by 1', 'The beta particle\'s mass number is 0: nothing is taken from the top row.'],
          ['It goes up by 1', 'The atomic number goes up by 1, not the mass number.'],
          ['It goes down by 4', 'That is alpha decay. ⁰₋₁β has mass number 0.']
        ], 'One neutron became a proton: still ' + ac.A + ' protons and neutrons in all, so the mass number stays ' + ac.A + '.'),
        Q('a-sum', 'In ' + t(r4) + ' → ' + t(r4d) + ' + ⁴₂He, which line shows the atomic numbers adding up?', { pair: ['Ra-224'] }, [
          [r4.Z + ' = ' + r4d.Z + ' + 2', null],
          [r4.A + ' = ' + r4d.A + ' + 4', 'That is the top row, the mass numbers. The atomic numbers are the bottom numbers.'],
          [r4.Z + ' = ' + r4d.Z + ' − 2', 'The parent equals the daughter PLUS the particle.'],
          [r4d.Z + ' = ' + r4.Z + ' + 2', 'The parent is on the left of the arrow: parent = daughter + particle.']
        ], 'The bottom numbers: ' + r4.Z + ' (parent) = ' + r4d.Z + ' (daughter) + 2 (alpha particle).')
      ]
    };
  }

  function poolF() {
    var th = N('Th-232'), a1 = Nuc.daughter(th), b1 = Nuc.daughter(N(a1.key)), b2 = Nuc.daughter(N(b1.key));
    var u = N('U-235');
    var pb = nuc(208, 82), po = Nuc.parentOf(208, 82, 'a');
    return {
      core: [
        Q('f-chain', t(th) + ' gives off an alpha particle. Its daughter gives off a beta particle, and that daughter gives off another beta particle. What is left?', { still: 'Th-232' }, [
          [t(b2), null],
          [t(a1), 'That is only the first step. Two beta decays follow, each raising the atomic number by one.'],
          [t(nuc(a1.A, a1.Z - 2)), 'Each beta decay raises the atomic number by one (⁰₋₁β has −1 on the bottom), not lowers it.'],
          [t(nuc(a1.A - 2, a1.Z + 2)), 'Beta decay does not change the mass number (⁰₋₁β has 0 on top).']
        ], 'Alpha: ' + t(th) + ' → ' + t(a1) + '. Beta: → ' + t(b1) + '. Beta: → ' + t(b2) + '.'),
        (function () {
          /* only alpha changes the mass number (4 each); then betas make up the atomic number */
          var end = nuc(208, 82), a = (th.A - end.A) / 4, b = end.Z - (th.Z - 2 * a);
          return Q('f-series', t(th) + ' decays in a series of alpha and beta decays until it is ' + t(end) + ', which is stable. How many of each?', { two: [th, end] }, [
            [a + ' alpha and ' + b + ' beta', null],
            [(th.Z - end.Z) / 2 + ' alpha and 0 beta', 'Start with the mass numbers: only alpha decay changes them. ' + th.A + ' − ' + end.A + ' = ' + (th.A - end.A) + ', and ' + (th.A - end.A) + ' ÷ 4 = ' + a + '.'],
            [a + ' alpha and 0 beta', a + ' alphas take ' + 2 * a + ' from the atomic number: ' + th.Z + ' − ' + 2 * a + ' = ' + (th.Z - 2 * a) + ', but lead is ' + end.Z + '. Beta decays (each adds 1) make up the difference.'],
            [(th.A - end.A) + ' alpha and ' + (th.Z - end.Z) + ' beta', 'Those are the drops in the two numbers. Each alpha decay takes 4 from the mass number.']
          ], 'Mass number ' + th.A + ' − ' + end.A + ' = ' + (th.A - end.A) + ' = ' + a + ' alpha decays. They take ' + 2 * a + ' from the atomic number: ' + th.Z + ' − ' + 2 * a + ' = ' + (th.Z - 2 * a) + '; lead is ' + end.Z + ', so ' + b + ' beta decays.');
        })(),
        Q('f-neutrons', 'How many neutrons are in one nucleus of ' + t(u) + '?', { sym: nuc(u.A, u.Z) }, [
          [String(u.A - u.Z), null],
          [String(u.Z), 'That is the atomic number, the protons.'],
          [String(u.A), 'That is the mass number: protons and neutrons together.'],
          [String(u.A + u.Z), 'Subtract, do not add: neutrons = mass number − atomic number.']
        ], 'Neutrons = mass number − atomic number = ' + u.A + ' − ' + u.Z + ' = ' + (u.A - u.Z) + '.')
      ],
      more: [
        Q('f-ion', 'How many electrons does the ion ⁴⁰₂₀Ca²⁺ have?', { sym: nuc(40, 20), charge: '2+' }, [
          ['18', null],
          ['20', 'That is a neutral calcium atom. A 2+ ion has lost 2 electrons.'],
          ['22', 'A positive ion has LOST electrons: fewer electrons than protons.'],
          ['40', 'That is the mass number. Electrons come from the atomic number and the charge.']
        ], '20 protons; the 2+ charge means 2 fewer electrons than protons: 20 − 2 = 18.'),
        Q('f-picture-symbol', 'Which nuclear symbol shows this nucleus? (+ is a proton, grey is a neutron.)', { mini: [5, 6] }, [
          [t(nuc(11, 5)), null],
          [t(nuc(6, 5)), 'The mass number counts protons AND neutrons: 5 + 6.'],
          [t(nuc(11, 6, 'C')), 'The atomic number counts only the protons (the + ones): 5, which is boron.'],
          [t(nuc(5, 11, 'Na')), 'The mass number goes on top and the atomic number on the bottom.']
        ], '5 protons is boron (atomic number 5); 5 + 6 = 11 is the mass number.'),
        Q('f-backwards', 'A nucleus gave off an alpha particle and became ' + t(pb) + '. What was the parent?', { still: pb, particle: 'a' }, [
          [t(po), null],
          [t(nuc(pb.A - 4, pb.Z - 2)), 'Working backwards, add: the parent had the alpha particle in it.'],
          [t(nuc(po.A, po.Z - 4)), 'The bottom number of ⁴₂He is 2: the parent\'s atomic number is ' + pb.Z + ' + 2.'],
          [t(nuc(po.A, pb.Z, pb.sym)), 'The parent had 2 more protons, so it is a different element.']
        ], 'Parent = daughter + particle: ' + pb.A + ' + 4 = ' + po.A + ' and ' + pb.Z + ' + 2 = ' + po.Z + ', which is ' + Nuc.el(po.Z).name + '.'),
        Q('f-identity', 'A nucleus has 83 protons and 127 neutrons. Which isotope is it?', { still: nuc(210, 83), hide: true }, [
          ['bismuth-210', null],
          ['bismuth-127', 'The number after the name is the mass number: protons plus neutrons.'],
          ['iodine-210', 'The protons decide the element: element 83, not 127.'],
          ['iodine-127', 'The protons decide the element (83), and the mass number is 83 + 127.']
        ], '83 protons is bismuth; 83 + 127 = 210, so bismuth-210.'),
        Q('f-tritium', 'Hydrogen-3 (tritium, in glow-in-the-dark exit signs) decays to helium-3. What does it give off?', { pair: ['H-3'] }, [
          ['A beta particle, ⁰₋₁β', null],
          ['An alpha particle, ⁴₂He', 'The mass number stays 3. An alpha particle would take 4 away.'],
          ['Nothing: only the name changes', 'The element changed, so the nucleus changed: something left it.'],
          ['A proton', 'The atomic number went UP from 1 to 2: a neutron became a proton.']
        ], 'Same mass number, atomic number up by one: a beta particle. ³₁H → ³₂He + ⁰₋₁β.')
      ]
    };
  }

  function quiz(seed, which) {
    var rand = UI.rng(UI.hash('quiz' + which + ':' + seed));
    var p = which === 'A' ? poolA() : poolF();
    var list = p.core.concat(UI.shuffle(p.more, rand).slice(0, Math.max(0, 4 - p.core.length)));
    list = UI.shuffle(list, rand);
    return list.map(function (q) {
      var order = UI.shuffle(q.choices.map(function (c, i) { return i; }), rand);
      var o = {};
      Object.keys(q).forEach(function (k) { o[k] = q[k]; });
      o.choices = order.map(function (i) { return q.choices[i]; });
      o.wrong = order.map(function (i) { return q.wrong[i]; });
      if (q.pics) o.pics = order.map(function (i) { return q.pics[i]; });
      o.right = order.indexOf(0);
      return o;
    });
  }

  return { LESSON: LESSON, QUIZ_USES: QUIZ_USES, COUNT: COUNT, QUIZ: 4, set: set, quiz: quiz, pool: pool, poolA: poolA, poolF: poolF, lessonKeys: lessonKeys };
})();
