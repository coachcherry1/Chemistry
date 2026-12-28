/* problems.js: one student's graded work, from a seed.
 *
 *   Gen.set(seed)    the graded equations: 3 easy, 4 medium, 3 hard, easiest
 *                    first, never a lesson reaction. In the classifying
 *                    package (CONFIG.classify): ten reactions with every one
 *                    of the six types, nitroglycerin last
 *   Gen.quiz(seed)   the graded choice questions: six on balancing, or four
 *                    on the types
 *
 * Every answer comes from Chem: the coefficients from Chem.balance, the
 * counts from Chem.parse, "is it conserved" from Chem.tally. Nothing is
 * typed twice. A choice question is
 *   { id, kind, stem, fig: { rx, coefs } or null, choices: [text], right: index, why }
 * with the choices already shuffled.
 */
var Gen = (function () {
  'use strict';

  var PLAN = [[1, 3], [2, 4], [3, 3]];          /* [level, how many] */
  var CLASSIFY = !!CONFIG.classify;
  var QUIZ = CLASSIFY ? 4 : 6;
  var WHY = CLASSIFY ? 3 : 0;                    /* how many graded reactions also ask why another type is wrong */
  var CORE = 'nitroglycerin';                    /* classifying package: every student's last reaction (the teacher's) */

  /* Every reaction a lesson step shows without a full bench (those are tagged
     lesson in reactions.js): the conservation pictures, or the type cards and
     the sort. None comes back as a graded reaction or a graded picture (the
     teacher: meeting a lesson reaction again teaches nothing). steps.js takes
     its reactions from here. Nitroglycerin is the one exception: it is sorted,
     not balanced, and is every student's last reaction. */
  var LESSON = {
    cards: [{ rx: 'hcl', c: [1, 1, 2] }, { rx: 'mgo', c: [1, 1, 1] }, { rx: 'peroxide', c: [2, 2, 1] }, { rx: 'znhcl', c: [1, 1, 1, 1] }],
    examples: { S: 'mgo', D: 'electrolysis', SR: 'znhcl', DR: 'pbi2', C: 'methane', N: 'caoh2hcl' },
    worked: { water: 'water', type: 'cl2ki' },
    sort: ['kclo3', 'mgagno3', 'cuo', 'baso4', 'propane', 'h3po4naoh', 'hno3', 'nitroglycerin'],
    /* the sorted reactions that are followed by "why is it not a ...?" */
    why: ['cuo', 'h3po4naoh', 'nitroglycerin']
  };
  var SEEN = CLASSIFY ? LESSON.sort.concat(LESSON.worked.type, Object.keys(LESSON.examples).map(function (t) { return LESSON.examples[t]; }))
                      : LESSON.cards.map(function (c) { return c.rx; });
  function fresh(r) { return !r.lesson && SEEN.indexOf(r.id) < 0; }

  function pick(list, rand) { return list[Math.floor(rand() * list.length)]; }
  function pool(level) {
    return Rx.REACTIONS.filter(function (r) { return r.level === level && fresh(r) && !r.big; });
  }
  function sig(r) { return r.l.length + '>' + r.r.length + ':' + Chem.balance(r).join(','); }

  /* The classifying package: ten reactions to balance and classify, at least
     one of each of the six types, easiest first, and the decomposition of
     nitroglycerin last for everyone. */
  function typedPool() {
    return Rx.REACTIONS.filter(function (r) { return r.type && fresh(r) && r.id !== CORE; });
  }
  function setTypes(seed) {
    var rand = UI.rng(seed ^ 0x5bd1e995), all = UI.shuffle(typedPool(), rand), got = [], n = {};
    Chem.TYPE_ORDER.forEach(function (t) {
      var r = all.filter(function (x) { return x.type === t; })[0];
      got.push(r); n[t] = 1;
    });
    all.forEach(function (r) {
      if (got.length < 9 && got.indexOf(r) < 0 && (n[r.type] || 0) < 2 && r.level < 3) { got.push(r); n[r.type]++; }
    });
    got.sort(function (a, b) { return a.level - b.level; });
    got.push(Rx.get(CORE));
    return markWhy(got.map(function (r) { return { id: r.id, rx: r, coefs: Chem.balance(r), level: r.level, type: r.type }; }), rand);
  }

  var setCache = {};
  function set(seed) {
    if (setCache[seed]) return setCache[seed];
    if (CLASSIFY) return (setCache[seed] = setTypes(seed));
    var rand = UI.rng(seed ^ 0x5bd1e995), out = [];
    PLAN.forEach(function (pl) {
      var list = UI.shuffle(pool(pl[0]), rand), seen = {}, got = [];
      /* two equations with the same shape and the same answer teach nothing new */
      list.forEach(function (r) { if (got.length < pl[1] && !seen[sig(r)]) { seen[sig(r)] = 1; got.push(r); } });
      list.forEach(function (r) { if (got.length < pl[1] && got.indexOf(r) < 0) got.push(r); });
      got.forEach(function (r) { out.push({ id: r.id, rx: r, coefs: Chem.balance(r), level: pl[0] }); });
    });
    return (setCache[seed] = out);
  }

  /* ------------------------------------------------------- choice questions */

  /* shuffle, keeping track of the right one */
  function finish(q, right, wrong, rand) {
    var all = [{ t: right, ok: 1 }].concat(wrong.map(function (t) { return { t: t }; }));
    all = UI.shuffle(all, rand);
    q.choices = all.map(function (c) { return c.t; });
    q.right = all.map(function (c) { return !!c.ok; }).indexOf(true);
    /* what is wrong with each wrong choice (q.no gives it from the choice's text) */
    q.fbs = q.choices.map(function (t, k) { return k === q.right ? null : q.no(t); });
    delete q.no;
    return q;
  }

  var ELNAME = function (el) { return Particles.EL[el][0]; };

  /* [coefficient, formula, element] */
  var COUNT_PLAIN = [[3, 'CO2', 'O'], [4, 'NH3', 'H'], [5, 'H2O', 'H'], [3, 'CH4', 'H'], [2, 'SO3', 'O'], [4, 'AlCl3', 'Cl'], [3, 'N2O5', 'O'], [5, 'C2H6', 'H']];
  var COUNT_BRACKET = [[2, 'Ca(NO3)2', 'O'], [3, 'Ca(OH)2', 'H'], [2, 'Al(OH)3', 'O'], [2, 'Al2(SO4)3', 'O'], [3, 'Pb(NO3)2', 'N'], [2, 'Ca3(PO4)2', 'O'], [4, 'Al(OH)3', 'H']];

  function countQ(id, item, rand) {
    var n = item[0], f = item[1], el = item[2];
    var per = Chem.parse(f)[el], right = n * per;
    var m = new RegExp(el + '(\\d*)').exec(f), inner = m && m[1] ? +m[1] : 1;
    var wrong = [];
    [per, n * inner, inner, n + per, n, right + n, right + per, right * 2].forEach(function (x) {
      if (x > 0 && x !== right && wrong.indexOf(x) < 0 && wrong.length < 3) wrong.push(x);
    });
    return finish({
      id: id, kind: 'count', fig: null,
      no: function (t) {
        var x = +t, one = Chem.pretty(f);
        if (x === per) return 'That is how many are in ONE ' + one + '. The coefficient says there are ' + n + ' of them.';
        if (x === n * inner && inner !== per) return 'Look at the brackets: the subscript outside them multiplies everything inside.';
        if (x === inner) return 'That is only the subscript next to ' + el + '. The brackets and the coefficient count too.';
        if (x === n + per) return 'The coefficient and the count in one ' + one + ' are multiplied, not added.';
        if (x === n) return 'That is how many ' + one + ' there are. Each one has more than one ' + el + ' atom.';
        return 'Count the ' + el + ' atoms in one ' + one + ' first, then multiply by the coefficient.';
      },
      stem: 'How many ' + ELNAME(el) + ' atoms are in ' + n + ' ' + Chem.pretty(f) + '?',
      why: 'One ' + Chem.pretty(f) + ' has ' + per + ' ' + el + ' atom' + (per > 1 ? 's' : '') +
           (inner !== per ? ' (the subscript outside the brackets multiplies everything inside them)' : '') +
           '. The coefficient says there are ' + n + ' of them: ' + n + ' × ' + per + ' = ' + right + '.'
    }, String(right), wrong.map(String), rand);
  }

  /* reactions small enough to draw clearly in a question */
  function small() {
    return Rx.REACTIONS.filter(function (r) {
      var c = Chem.balance(r);
      return !r.big && SEEN.indexOf(r.id) < 0 && r.level < 3 && c.reduce(function (a, b) { return a + b; }, 0) <= 7 && Chem.elements(r).length <= 3;
    });
  }

  /* is this picture conserved? want: true (a conserved picture, sometimes doubled) or false (one element off) */
  function balQ(id, want, rand, avoid) {
    var list = UI.shuffle(small().filter(function (r) { return avoid.indexOf(r.id) < 0; }), rand), r, coefs, i;
    for (i = 0; i < list.length && !coefs; i++) {
      r = list[i];
      var base = Chem.balance(r);
      if (want) {
        coefs = rand() < 0.5 && base.reduce(function (a, b) { return a + b; }, 0) <= 4 ? base.map(function (c) { return c * 2; }) : base;
      } else {
        /* one coefficient changed by one, so that exactly one element is off */
        var tries = [];
        base.forEach(function (c, j) {
          [1, -1].forEach(function (d) {
            if (c + d < 1) return;
            var t = base.slice(); t[j] = c + d;
            if (Chem.tally(r, t).filter(function (x) { return !x.ok; }).length === 1) tries.push(t);
          });
        });
        if (tries.length) coefs = pick(tries, rand);
      }
    }
    var tal = Chem.tally(r, coefs), off = tal.filter(function (x) { return !x.ok; })[0];
    var yes = 'Yes: every atom is conserved';
    var nos = tal.map(function (x) { return { el: x.el, t: 'No: the number of ' + ELNAME(x.el) + ' atoms changes' }; });
    var right = off ? nos.filter(function (x) { return x.el === off.el; })[0].t : yes;
    var wrong = (off ? [yes] : []).concat(nos.filter(function (x) { return !off || x.el !== off.el; }).map(function (x) { return x.t; })).slice(0, 3);
    var counts = tal.map(function (x) { return x.el + ': ' + x.left + ' before, ' + x.right + ' after'; }).join('; ');
    return finish({
      no: function (t) {
        if (t === yes) return 'Count again, one element at a time: one of them is not the same on both sides.';
        var x = tal[nos.map(function (z) { return z.t; }).indexOf(t)];
        return 'There are ' + x.left + ' ' + x.el + ' atoms before and ' + x.right + ' after: that number does not change.';
      },
      id: id, kind: 'conserved', fig: { rx: r, coefs: coefs }, rxid: r.id,
      stem: 'Count the atoms in the picture. Does it obey the law of conservation of mass?',
      why: counts + '. ' + (off ? 'Atoms cannot ' + (off.right > off.left ? 'appear from nowhere' : 'vanish') + ', so this picture cannot be right.'
                                : 'Every atom in the reactants is in the products, so the mass is the same before and after.')
    }, right, wrong, rand);
  }

  /* the inventory of an equation as written: how many of a polyatomic ion on each side? */
  function ionList() {
    var out = [];
    Rx.REACTIONS.forEach(function (r) {
      if (r.lesson || r.big) return;
      var ones = Chem.species(r).map(function () { return 1; });
      Chem.inventory(r, ones).forEach(function (row) { if (row.ion && row.left !== row.right) out.push({ rx: r, row: row }); });
    });
    return out;
  }
  function invQ(id, rand) {
    var it = pick(ionList(), rand), r = it.rx, row = it.row, atoms = Chem.parse(row.ion), big = Math.max.apply(null, Object.keys(atoms).map(function (k) { return atoms[k]; }));
    function say(a, b) { return a + ' in the reactants, ' + b + ' in the products'; }
    var right = say(row.left, row.right), wrong = [];
    [say(1, 1), say(row.right, row.left), say(row.left * big, row.right * big), say(row.left + 1, row.right + 1), say(row.left, row.left)].forEach(function (t) {
      if (t !== right && wrong.indexOf(t) < 0 && wrong.length < 3) wrong.push(t);
    });
    return finish({
      no: function (t) {
        if (t === say(row.right, row.left)) return 'Those are the two sides the wrong way round. Reactants are left of the arrow.';
        if (big > 1 && t === say(row.left * big, row.right * big)) return 'That counts the atoms inside the ion. Count each whole ' + row.label + ' as one.';
        if (row.left === row.right || t === say(row.left, row.left) || t === say(1, 1)) return 'The two sides are not the same yet. Look for a subscript outside the brackets.';
        return 'Count the ' + row.label + ' on each side again. A subscript outside the brackets says how many.';
      },
      id: id, kind: 'inventory', fig: null, rxid: r.id, ion: row.ion,
      stem: 'Start an inventory for ' + Chem.equation(r) + ' as it is written, before any coefficients. How many ' + row.name + ' ions, ' + row.label + ', are on each side?',
      why: row.label + ' is on both sides, so it is kept together as one row of the inventory. ' +
           (row.ion === 'OH' && Chem.isHOH(r) ? 'Water is written HOH: one hydroxide and one hydrogen. ' : '') +
           'A subscript outside the brackets counts the ions: ' + right + '.'
    }, right, wrong, rand);
  }

  /* fixed wording; the right answer is first here and never the longest */
  var RULES = [
    { id: 'r-subscript', n: ['A subscript cannot be changed at all, up or down.', 'Count them: H₂O₂ and H₂O both have 2 H atoms. The problem is what the substance is.', 'The order is not the problem. A subscript is never changed.'], stem: 'To balance H₂ + O₂ → H₂O, a student changes H₂O to H₂O₂. Why is that not allowed?',
      c: ['H₂O₂ is a different substance', 'A subscript can only be made smaller, never bigger', 'It puts too many hydrogen atoms in the products',
          'Coefficients must be changed before subscripts are'],
      why: 'A subscript is part of what the substance is: H₂O is water, H₂O₂ is hydrogen peroxide. Only coefficients, the number of particles, may change.' },
    { id: 'r-coefficient', n: ['There is no subscript after C, so each molecule has 1 carbon atom.', 'Each molecule has 2 oxygen atoms: that is the subscript. The 3 is in front of the whole formula.', 'Each molecule is the same as always. The 3 counts something.'], stem: 'What does the coefficient 3 in 3 CO₂ tell you?',
      c: ['There are 3 CO₂ molecules', 'Each molecule has 3 carbon atoms in it', 'Each molecule has 3 oxygen atoms in it',
          'The molecule is 3 times as heavy as usual'],
      why: 'A coefficient counts whole particles: 3 CO₂ is three molecules, each one still 1 C and 2 O.' },
    { id: 'r-mass', n: ['The reactants are used up, but their atoms are not gone. Where do they go?', 'New particles, but made of the atoms that were already there.', 'The number of molecules can change. The atoms in a sealed jar cannot.'], stem: 'A reaction runs in a sealed jar. How does the mass in the jar afterwards compare with the mass before?',
      c: ['The same: no atoms enter or leave', 'Less: the reactants are used up as it runs', 'More: new product particles have been made',
          'It depends on how many product molecules form'],
      why: 'The law of conservation of mass: a reaction only rearranges atoms. The same atoms are there before and after, so the mass is the same.' },
    { id: 'r-same', n: ['The substances themselves change, so their molecules cannot stay the same.', 'In 2 H₂ + O₂ → 2 H₂O the coefficients are 2, 1 and 2: not the same on both sides.', 'The formulas are different on each side, so the subscripts are too.'], stem: 'When an equation is balanced, what is the same on both sides of the arrow?',
      c: ['The number of atoms of each element', 'The number of molecules of each substance', 'The coefficients in front of the formulas',
          'The subscripts inside every one of the formulas'],
      why: 'Atoms are conserved, element by element. The number of molecules can change: 2 H₂ + O₂ (3 molecules) makes 2 H₂O (2 molecules).' },
    { id: 'r-ion', n: ['It often is: when it is on both sides, it is one row.', 'Ten can be counted. Look at where PO₄ appears.', 'Brackets are only there when a formula has more than one of the ion. Look at where PO₄ appears.'], stem: 'In P₄O₁₀ + H₂O → H₃PO₄, why can PO₄ not be a row of the inventory?',
      c: ['PO₄ is on only one side', 'A polyatomic ion is never counted as one piece', 'P₄O₁₀ has too many oxygen atoms to count them',
          'Only an ion written inside brackets is kept together'],
      why: 'An ion is kept together only when it is in the reactants and in the products. Here the reactants have no PO₄, so P and O are counted atom by atom.' },
    { id: 'r-lowest', n: ['The atoms are conserved, but there is one more rule about the numbers.', 'A subscript is never changed. Look at the coefficients.', 'That would break it: the oxygen atoms would no longer match.'], stem: 'A student balances an equation as 4 H₂ + 2 O₂ → 4 H₂O. What should be done with it?',
      c: ['Divide every coefficient by 2', 'Nothing: every atom is conserved', 'Change the subscripts so that it reads 4, 2, 4',
          'Add one more O₂ so the reactants are even'],
      why: 'Every atom is conserved, but an equation is written with the lowest whole-number coefficients: 2 H₂ + O₂ → 2 H₂O.' }
  ];
  function ruleQ(id, rand) {
    var r = pick(RULES, rand);
    return finish({ id: r.id, kind: 'rule', fig: null, stem: r.stem, why: r.why, no: function (t) { return r.n[r.c.indexOf(t) - 1]; } }, r.c[0], r.c.slice(1), rand);
  }

  /* ---------------------------------- questions of the classifying package */

  function typeNames(list) { return list.map(function (t) { return Chem.TYPES[t].name; }); }
  function others(t, rand, n) { return UI.shuffle(Chem.TYPE_ORDER.filter(function (x) { return x !== t; }), rand).slice(0, n); }

  function typeNamed(name) { return Chem.TYPE_ORDER.filter(function (t) { return Chem.TYPES[t].name === name; })[0]; }
  var NEED = { S: 'A synthesis has only one product.', D: 'A decomposition has only one reactant.', SR: 'A single replacement needs an element on its own on each side, each with a compound.',
    DR: 'In a double replacement two compounds trade partners, and it is not an acid with a base.', C: 'A combustion needs a compound of carbon and hydrogen reacting with O₂.',
    N: 'A neutralization needs an acid and a base.' };
  /* which type has this general form? */
  function formQ(id, rand) {
    var t = pick(['S', 'D', 'SR', 'DR'], rand);
    return finish({ id: id, kind: 'form', fig: null, type: t, no: function (x) { var y = typeNamed(x); return x + ' has the form ' + Chem.TYPES[y].form + '. Compare it with the one in the question.'; },
      stem: 'Which type of reaction has the general form ' + Chem.TYPES[t].form + '?',
      why: Chem.TYPES[t].name + ': ' + Chem.TYPES[t].form + '. ' + Chem.TYPES[t].clue
    }, Chem.TYPES[t].name, typeNames(others(t, rand, 3)), rand);
  }
  /* which of these four equations is a ...? */
  function pickQ(id, rand) {
    var t = pick(Chem.TYPE_ORDER, rand), pool = UI.shuffle(typedPool().filter(function (r) { return !r.big && r.level < 3; }), rand);
    function eq(r) { return Chem.equation(r, Chem.balance(r)); }
    var right = pool.filter(function (r) { return r.type === t; })[0];
    var wrong = others(t, rand, 3).map(function (x) { return pool.filter(function (r) { return r.type === x; })[0]; });
    return finish({ id: id, kind: 'pick', fig: null, type: t, rxid: right.id,
      no: function (x) { var r = wrong.filter(function (y) { return eq(y) === x; })[0]; return 'That one is a ' + Chem.TYPES[r.type].name.toLowerCase() + '. ' + Chem.TYPES[r.type].clue; },
      stem: 'Which of these is a ' + Chem.TYPES[t].name.toLowerCase() + ' reaction?',
      why: Chem.TYPES[t].clue + ' The others: ' + wrong.map(function (r) { return eq(r) + ' is a ' + Chem.TYPES[r.type].name.toLowerCase(); }).join('; ') + '.'
    }, eq(right), wrong.map(eq), rand);
  }
  /* what type does this picture show? */
  function pictureQ(id, rand, avoid) {
    var list = small().filter(function (r) { return r.type && !r.lesson && avoid.indexOf(r.id) < 0; });
    var r = pick(list, rand);
    return finish({ id: id, kind: 'picture', fig: { rx: r, coefs: Chem.balance(r) }, type: r.type, rxid: r.id,
      no: function (x) { return NEED[typeNamed(x)] + ' Count the kinds of substance in each box.'; },
      stem: 'What type of reaction does this picture show?',
      why: Chem.equation(r, Chem.balance(r)) + '. ' + Chem.TYPES[r.type].clue + ' That makes it a ' + Chem.TYPES[r.type].name.toLowerCase() + '.'
    }, Chem.TYPES[r.type].name, typeNames(others(r.type, rand, 3)), rand);
  }
  /* the teacher's tie-breaks; the right answer is first here and never the longest */
  var TYPE_RULES = [
    { id: 't-neutral', n: ['The partners do trade, but look at what the two reactants are: this pair has its own name.', 'There is no element on its own here.', 'There are two reactants, not one.'], type: 'N', stem: 'HCl + NaOH → NaCl + HOH: the partners trade places. What is this reaction called in this class?',
      c: ['Neutralization', 'Double replacement', 'Single replacement', 'Decomposition'],
      why: 'An acid and a base make a salt and water. The partners do trade, but acid + base gets its own name: neutralization.' },
    { id: 't-burn', n: ['It burns, but a combustion needs a compound of carbon and hydrogen. Count the products.', 'There are two reactants, not one.', 'A single replacement has two products.'], type: 'S', stem: '2 Sr + O₂ → 2 SrO: strontium burns with a red flame. What type of reaction is it?',
      c: ['Synthesis', 'Combustion', 'Decomposition', 'Single replacement'],
      why: 'There is only one product, so it is a synthesis. Combustion is kept for a compound of carbon and hydrogen making CO₂ and H₂O.' },
    { id: 't-soda', n: ['CO₂ and H₂O form, but nothing reacts with O₂. Count the reactants.', 'Two compounds have to trade partners. Count the reactants.', 'There is no element on its own. Count the reactants.'], type: 'D', stem: '2 NaHCO₃ → Na₂CO₃ + H₂O + CO₂: baking soda is heated and makes CO₂ and H₂O. What type of reaction is it?',
      c: ['Decomposition', 'Combustion', 'Double replacement', 'Single replacement'],
      why: 'There is only one reactant, so it is a decomposition. Nothing reacts with O₂ here, so it is not a combustion.' },
    { id: 't-one-product', n: ['Often, but compounds can join too: N₂O₅ + H₂O.', 'Not always: H₂ + Cl₂ has no oxygen.', 'The state does not matter: water vapour forms in a synthesis too.'], type: 'S', stem: 'What does every synthesis reaction have?',
      c: ['One product', 'Two elements as the reactants', 'Oxygen as one of the reactants', 'A product that is a solid'],
      why: 'Synthesis: however many reactants, and whether they are elements or compounds, they join into one product.' },
    { id: 't-one-reactant', n: ['Not always: baking soda breaks into three compounds.', 'Not always. What the products are does not decide it.', 'Heat often helps, but it does not decide the type.'], type: 'D', stem: 'What does every decomposition reaction have?',
      c: ['One reactant', 'Two elements as the products', 'Oxygen as one of the products', 'Heat written over the arrow'],
      why: 'Decomposition: one reactant breaks into two or more products, which may be elements or compounds.' }
  ];
  function typeRuleQ(id, rand) {
    var r = pick(TYPE_RULES, rand);
    var c = r.c.map(Chem.words);
    return finish({ id: r.id, kind: 'rule', fig: null, stem: Chem.words(r.stem), why: Chem.words(r.why), type: r.type, no: function (t) { return Chem.words(r.n[c.indexOf(t) - 1]); } }, c[0], c.slice(1), rand);
  }
  /* "Why is it not a ...?": the type a reaction could be mistaken for, and the one fact that rules it
     out. c: the right reason first (never the longest), n: what is wrong with each of the others. A
     reason that would also be true and enough is never offered as a wrong choice. */
  var WHYNOT = {
    'N>DR': { stem: 'The partners do trade places here. Why is it not called a double replacement?',
      c: ['An acid reacts with a base', 'One of the products is written HOH', 'One reactant is an element on its own', 'It has one product, not two products'],
      n: ['Water is written HOH in every reaction here, so that tells you nothing. Look at the two reactants.', 'Both reactants are compounds. What kind of compounds are they?', 'Count them: a salt and water are two products.'] },
    'S>C': { stem: 'O₂ is a reactant here. Why is it not a combustion?',
      c: ['No compound of C and H reacts', 'The coefficients in front are too small', 'A combustion has only one reactant, not two', 'The O atoms end up in a new compound'],
      n: ['Coefficients never decide the type. Look at what reacts with the O₂.', 'A combustion has two reactants as well. Look at what reacts with the O₂.', 'They do in a combustion as well. Look at what reacts with the O₂.'] },
    'S>DR': { stem: 'Two compounds react here. Why is it not a double replacement?',
      c: ['There is only one product', 'One reactant is an element on its own', 'Two compounds can never react together', 'One of the two reactants is written HOH'],
      n: ['Both reactants are compounds. Now count the products.', 'They can: that is how a double replacement starts. Count the products.', 'Water can be in several types of reaction. Count the products.'] },
    'S>SR': { stem: 'There is an element on its own in the reactants. Why is it not a single replacement?',
      c: ['There is only one product', 'A replacement never starts with an element', 'The coefficients in front are too small', 'Only a metal can take part in a replacement'],
      n: ['A single replacement does start with an element on its own. Count the products.', 'Coefficients never decide the type. Count the products.', 'A halogen can replace another halogen. Count the products.'] },
    'D>C': { stem: 'CO₂ and H₂O both form here. Why is it not a combustion?',
      c: ['There is only one reactant', 'A combustion never makes any CO₂', 'There is no carbon in the reactant', 'It makes too many different products'],
      n: ['It does: CO₂ and water are what a combustion makes. Count the reactants.', 'Look for the C in the formula: it is there. Count the reactants.', 'The number of products is not what rules it out. Count the reactants.'] },
    'D>SR': { stem: 'An element on its own forms here. Why is it not a single replacement?',
      c: ['There is only one reactant', 'A replacement never sets an element free', 'The element that forms here is a gas', 'The coefficients in front are too small'],
      n: ['It does: the element that is replaced ends up on its own. Count the reactants.', 'It often is in a single replacement too: a metal and an acid make H₂. Count the reactants.', 'Coefficients never decide the type. Count the reactants.'] },
    'D>DR': { stem: 'Two compounds form here. Why is it not a double replacement?',
      c: ['There is only one reactant', 'One product is an element on its own', 'A double replacement has just one product', 'Compounds never form in a double replacement'],
      n: ['Both products are compounds. Now count the reactants.', 'It has two: the partners trade and make two new compounds. Count the reactants.', 'Two new compounds form in one. Count the reactants.'] },
    'SR>DR': { stem: 'Something trades places here. Why is it not a double replacement?',
      c: ['One reactant is an element', 'It has two products, not just one', 'One of the reactants has a metal in it', 'The coefficients on the two sides differ'],
      n: ['A double replacement has two products as well. Look at the reactants.', 'Metals are in most double replacements as well. Is each reactant a compound?', 'Coefficients never decide the type. Is each reactant a compound?'] },
    'DR>SR': { stem: 'Partners are swapped here. Why is it not a single replacement?',
      c: ['Both reactants are compounds', 'It has two products, and not just one', 'A single replacement never has a metal', 'The coefficients on the two sides differ'],
      n: ['A single replacement has two products as well. Look at the reactants.', 'Most of them do have one. Is there an element on its own?', 'Coefficients never decide the type. Is there an element on its own?'] },
    'DR>N': { stem: 'One reactant is a base. Why is it not a neutralization?',
      c: ['No acid reacts with the base', 'It has two products, and not just one', 'One reactant is an element on its own', 'The partners do not trade places in it'],
      n: ['A neutralization has two products as well: a salt and water. Look at the other reactant.', 'Both reactants are compounds. What kind is the other one?', 'They do trade: check which ion each metal ends up with. Then look at the other reactant.'] },
    'C>SR': { stem: 'O₂ is an element on its own here. Why is it not a single replacement?',
      c: ['No element is set free in it', 'There is only one product in it', 'Only a metal can start a replacement', 'The coefficients in front are too large'],
      n: ['Count them: CO₂ and water are two products. Is one of them an element?', 'A halogen can as well. Look at the products: is one of them an element?', 'Coefficients never decide the type. Look at the products.'] }
  };
  function rivalOf(r) {
    function el(f) { return Object.keys(Chem.parse(f)).length === 1; }
    function has(l, f) { return l.indexOf(f) >= 0; }
    switch (r.type) {
      case 'N': return 'DR';
      case 'C': return 'SR';
      case 'SR': return 'DR';
      case 'S': return has(r.l, 'O2') ? 'C' : r.l.some(el) ? 'SR' : 'DR';
      case 'D': return has(r.r, 'CO2') && has(r.r, 'H2O') ? 'C' : r.r.some(el) ? 'SR' : 'DR';
      case 'DR': return r.l.some(function (f) { return Chem.ionCount(f, 'OH') > 0; }) ? 'N' : 'SR';
    }
    return '';
  }
  /* bare: no coefficients (the sort, where nothing has been balanced yet) */
  function whyNot(r, seed, bare) {
    var not = rivalOf(r), w = WHYNOT[r.type + '>' + not], ones = Chem.species(r).map(function () { return 1; }), c = Chem.balance(r);
    var right = w.c[0], list = w.c.map(Chem.words);
    return finish({ id: 'why-' + r.id, kind: 'why', type: r.type, not: not, rxid: r.id, still: true, fig: { rx: r, coefs: bare ? ones : c },
      eq: Chem.equation(r, bare ? null : c), stem: Chem.TYPES[r.type].name + '. ' + Chem.words(w.stem),
      why: right + '. ' + Chem.TYPES[r.type].name + ': ' + Chem.TYPES[r.type].clue,
      no: function (t) { return Chem.words(w.n[list.indexOf(t) - 1]); }
    }, list[0], list.slice(1), UI.rng(seed ^ UI.hash('why' + r.id)));
  }
  /* which of a student's graded reactions also ask it: the neutralization and two more, of three
     different types, never two in a row and never the first or the last */
  function markWhy(list, rand) {
    var n = list.map(function (p) { return p.type; }), got = [];
    var order = UI.shuffle(list.map(function (p, i) { return i; }).filter(function (i) { return i > 0 && i < list.length - 1; }), rand);
    function fits(i) { return got.every(function (j) { return n[j] !== n[i] && Math.abs(i - j) > 1; }); }
    order.sort(function (a, b) { return (n[b] === 'N') - (n[a] === 'N'); });
    order.forEach(function (i) { if (got.length < WHY && fits(i)) got.push(i); });
    got.forEach(function (i) { list[i].why = true; });
    return list;
  }

  function quizTypes(seed) {
    var rand = UI.rng(seed ^ 0x2545f491), out = [];
    out.push(formQ('q-form', rand));
    out.push(typeRuleQ('q-rule', rand));
    out.push(pickQ('q-pick', rand));
    out.push(pictureQ('q-picture', rand, [out[2].rxid]));
    return out;
  }

  var quizCache = {};
  function quiz(seed) {
    if (quizCache[seed]) return quizCache[seed];
    if (CLASSIFY) return (quizCache[seed] = quizTypes(seed));
    var rand = UI.rng(seed ^ 0x2545f491);
    var out = [];
    out.push(countQ('q-count', pick(COUNT_PLAIN, rand), rand));
    out.push(ruleQ('q-rule', rand));
    out.push(balQ('q-bal-a', rand() < 0.5, rand, []));
    out.push(countQ('q-bracket', pick(COUNT_BRACKET, rand), rand));
    out.push(balQ('q-bal-b', !(out[2].choices[out[2].right].slice(0, 3) === 'Yes'), rand, [out[2].rxid]));
    out.push(invQ('q-inventory', rand));
    return (quizCache[seed] = out);
  }

  /* the inventory fades out over the ten graded equations of the balancing package: whole, then the
     reactants only, then only what to count, then none (0 to 3, Bench's opts.fade) */
  function fade(i) { return CLASSIFY || i < 3 ? 0 : i < 5 ? 1 : i < 7 ? 2 : 3; }

  return { fade: fade, WHY: WHY, WHYNOT: WHYNOT, rivalOf: rivalOf, whyNot: whyNot, PLAN: PLAN, QUIZ: QUIZ, CLASSIFY: CLASSIFY, CORE: CORE, typedPool: typedPool, TYPE_RULES: TYPE_RULES, LESSON: LESSON, SEEN: SEEN, COUNT: PLAN.reduce(function (t, p) { return t + p[1]; }, 0), set: set, quiz: quiz, pool: pool,
           RULES: RULES, ionList: ionList, COUNT_PLAIN: COUNT_PLAIN, COUNT_BRACKET: COUNT_BRACKET, countQ: countQ, small: small };
})();

if (typeof module !== 'undefined') module.exports = Gen;
