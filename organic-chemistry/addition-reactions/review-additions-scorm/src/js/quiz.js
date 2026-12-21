/* quiz.js: module 6, one mixed review (it counts).
 *
 * 30 questions a run: each strand filled to its quota at random (about a
 * third substitution and elimination), the core (one graded build, one graded
 * arrow drawing) always in; the order is the student's own with the strands
 * spread out (app.js reviewDraw). A question missed on the first try comes
 * back `returns` questions later, ungraded, at most `maxReturns` times; after
 * a wrong answer the other choices lock for `lock` ms. The results give the
 * first-try score by strand and where to go back to.
 *
 * The correct choice is always written FIRST; the order is shuffled on
 * screen. Each wrong choice is one named error, with its own feedback line.
 * No meso compound appears (config.js).
 *
 * `check` ties a question to the model (tools/validate.js):
 *   product: [alk, key]        choice 0 is the model's set of products, no other is
 *   react: [smiles, key]       choice 0 is the one major SN1, SN2, E1 or E2 product, no other is
 *   path: [alk, key]           choice 0 names the reagent's path
 *   outcomeOf: [alk, key, o]   the reaction gives outcome o
 *   route: [start, [keys...]]  one route per choice: choice 0 makes its target, no other does
 *   backwards: alk             choice 0 is the alkene ozonolysis cuts into the pieces drawn
 *   name: alk                  choice 0 is the alkene's name
 */

var QUIZZES = (function () {
  'use strict';

  /* ------------------------------------------------------------ helpers */

  var PATHS = ['cation', 'bridge', 'onestep', 'radical'];
  var PATHLAB = { cation: 'Through a carbocation', bridge: 'Through a bridge', onestep: 'In one step', radical: 'No carbocation (HBr with peroxides)' };
  var PATHBAD = {
    cation: 'Only an H⁺ (from HBr, HCl or H₃O⁺) makes a carbocation.',
    bridge: 'A bridge comes from Br₂ or Cl₂ (with or without water), Hg(OAc)₂, or a peroxy acid.',
    onestep: 'Only BH₃, H₂ on a metal, OsO₄ (or cold KMnO₄) and O₃ add in one step.',
    radical: 'Only HBr with peroxides (ROOR) adds with no carbocation.'
  };
  function pathQ(id, alk, key, name, rt, path, why) {
    var order = [path].concat(PATHS.filter(function (p) { return p !== path; }));
    return { id: id, strand: 'path', q: 'Which path does ' + name + ' take with ' + rt + '?', fig: { rxn: [alk, key] },
      choices: order.map(function (p) { return PATHLAB[p]; }), wrong: order.slice(1).map(function (p) { return PATHBAD[p]; }),
      check: { path: [alk, key] }, why: why, words: path === 'cation' ? ['carbocation'] : path === 'bridge' ? ['bridge'] : ['concerted'] };
  }
  function prodQ(id, alk, key, name, rt, distract, why, words) {
    return { id: id, strand: 'add', q: 'What does ' + name + ' give with ' + rt + '?', fig: { alk: alk },
      choices: [{ products: [alk, key] }].concat(distract.map(function (d) { return d[0]; })), check: { product: [alk, key] },
      wrong: distract.map(function (d) { return d[1]; }), why: why, words: words };
  }
  function c7Q(id, smi, name, key, rt, distract, why, words) {
    return { id: id, strand: 'c7prod', q: 'What is the major product of ' + name + ' with ' + rt + '?', fig: { smiles: smi, name: name },
      choices: [{ react: [smi, key] }].concat(distract.map(function (d) { return d[0]; })), check: { react: [smi, key] },
      wrong: distract.map(function (d) { return d[1]; }), why: why, words: words };
  }
  var FN = ['Nucleophile only', 'Strong nucleophile and strong base', 'Base only', 'Weak nucleophile, weak base'];

  return {
    R: {
      title: 'The review',
      draw: 30,
      quota: { c7prod: 6, c7why: 4, add: 5, path: 3, stereo: 3, ozone: 2, synth: 3, why: 2, words: 2 },
      strands: {
        c7prod: { label: 'Substitution and elimination products', revisit: 'The substitution and elimination activity: predicting products' },
        c7why: { label: 'The function of the reagent, and why', revisit: 'The substitution and elimination activity: the function of the reagent' },
        add: { label: 'Addition products', revisit: 'Module 5: Predict the products (and the builds of modules 2 to 4)' },
        path: { label: 'Carbocation, bridge or one step', revisit: 'Module 5: the chart from memory; module 1: the three paths' },
        stereo: { label: 'Markovnikov, syn and anti, racemic', revisit: 'Modules 3 and 4: anti and syn addition' },
        ozone: { label: 'Ozonolysis', revisit: 'Module 4: Ozonolysis cuts the C=C' },
        synth: { label: 'Synthesis', revisit: 'Module 5: one-step and two-step synthesis' },
        why: { label: 'Why questions', revisit: 'Modules 2 to 4: the mechanisms and their reasons' },
        words: { label: 'Names and words', revisit: 'Module 1: naming alkenes; the Vocabulary drawer' }
      },
      returns: 4, maxReturns: 2, lock: 4000,
      core: [['r-build-1', 'r-build-2', 'r-build-3', 'r-build-4'], ['r-arrows-1', 'r-arrows-2']],
      pool: [
        /* ============================ substitution and elimination products */
        c7Q('r-c7-1', 'CCC(C)(C)Br', '2-bromo-2-methylbutane', 'NaOEt', 'NaOEt',
          [[{ react: ['CCC(C)(C)Br', 'NaOEt', 'Hofmann'] }, 'That is the Hofmann product, what bulky t-BuOK gives. NaOEt is not bulky: the more substituted alkene.'],
           [{ smiles: 'CCC(C)(C)OCC', name: '2-ethoxy-2-methylbutane' }, 'A 3° carbon is too crowded for SN2, and NaOEt is a strong base: E2.']],
          'A 3° bromide with a strong base: E2. NaOEt is not bulky, so the more substituted alkene, 2-methylbut-2-ene (Zaitsev), is major.', ['zaitsev', 'elimination']),
        c7Q('r-c7-2', 'CCCC(C)(C)Cl', '2-chloro-2-methylpentane', 'tBuOK', 't-BuOK',
          [[{ react: ['CCCC(C)(C)Cl', 'tBuOK', 'Zaitsev'] }, 'That is the Zaitsev product, what NaOEt gives. t-BuOK is bulky: it takes the most open H, on the CH₃.'],
           [{ smiles: 'CCCC(C)(C)O', name: '2-methylpentan-2-ol' }, 'There is no water or hydroxide: t-BuOK is a base, and it eliminates.']],
          'A bulky strong base: E2, the H taken from the open CH₃: the less substituted alkene, 2-methylpent-1-ene (Hofmann).', ['hofmann', 'elimination']),
        c7Q('r-c7-3', 'CCCCBr', '1-bromobutane', 'NaOEt', 'NaOEt',
          [[{ react: ['CCCCBr', 'NaOEt', 'E2'] }, 'At a 1° carbon ethoxide reaches the back side easily: SN2 beats E2.'],
           [{ smiles: 'CCCCO', name: 'butan-1-ol' }, 'There is no water or hydroxide: the nucleophile is ethoxide, so an ether.']],
          'A 1° bromide and a strong nucleophile and strong base that is not bulky: SN2, 1-ethoxybutane.', ['backAttack', 'nucleophile']),
        c7Q('r-c7-4', 'CCCCCBr', '1-bromopentane', 'tBuOK', 't-BuOK',
          [[{ react: ['CCCCCBr', 'tBuOK', 'SN2'] }, 't-BuO⁻ is too bulky to reach the back side of the carbon: it removes an H instead.'],
           [{ smiles: 'CC/C=C/C', name: '(E)-pent-2-ene' }, 'The C=C forms between the carbon that held the Br and the one beside it: C1 and C2.']],
          't-BuOK eliminates even at a 1° carbon: pent-1-ene.', ['hofmann', 'elimination']),
        c7Q('r-c7-5', 'CCC(C)Br', '2-bromobutane', 'NaOEt', 'NaOEt',
          [[{ react: ['CCC(C)Br', 'NaOEt', 'Hofmann'] }, 'That is the Hofmann product. NaOEt gives the more substituted alkene.'],
           [{ smiles: 'C/C=C\\C', name: '(Z)-but-2-ene' }, 'Both but-2-enes form; the trans one, with the CH₃ groups apart, is more stable and major.'],
           [{ react: ['CCC(C)Br', 'NaOEt', 'SN2'] }, 'A 2° carbon with a strong base: E2 is major, SN2 minor.']],
          'A 2° bromide with a strong base: E2, Zaitsev, the trans alkene: (E)-but-2-ene.', ['zaitsev', 'ez']),
        c7Q('r-c7-6', 'CC(C)(C)Br', '2-bromo-2-methylpropane', 'EtOH', 'ethanol (EtOH)',
          [[{ react: ['CC(C)(C)Br', 'EtOH', 'E1'] }, 'E1 forms too, but its alkene is only disubstituted, so SN1 is major.'],
           [{ smiles: 'CC(C)(C)O', name: '2-methylpropan-2-ol' }, 'The nucleophile is ethanol, not water: an ether.']],
          'A 3° bromide with a weak nucleophile and weak base: a carbocation, then SN1: 2-ethoxy-2-methylpropane.', ['carbocation', 'nucleophile']),
        c7Q('r-c7-7', 'CCC(C)(Br)CC', '3-bromo-3-methylpentane', 'EtOH', 'ethanol (EtOH)',
          [[{ react: ['CCC(C)(Br)CC', 'EtOH', 'SN1'] }, 'SN1 forms too, but the E1 alkene here is trisubstituted, so E1 is major.'],
           [{ react: ['CCC(C)(Br)CC', 'EtOH', 'Hofmann'] }, 'E1 gives the more substituted alkene, not the Hofmann one.']],
          'A 3° bromide with ethanol: a carbocation; its E1 alkene, (E)-3-methylpent-2-ene, is trisubstituted, so E1 is major.', ['carbocation', 'zaitsev']),
        c7Q('r-c7-8', 'C[C@@H](Br)CC', '(R)-2-bromobutane', 'NaCN', 'NaCN',
          [[{ react: ['C[C@@H](Br)CC', 'NaCN', 'SN2'], mirror: true }, 'SN2 inverts the carbon: the CN comes in from the back side, so the configuration turns over.'],
           [{ smiles: 'C/C=C/C', name: '(E)-but-2-ene' }, '⁻CN is a nucleophile only (a weak base): it substitutes, it does not eliminate.']],
          'Nucleophile only at a 2° carbon: SN2, back-side attack, inversion: (S)-2-methylbutanenitrile.', ['backAttack', 'nucleophile']),
        c7Q('r-c7-9', 'CC(C)CCBr', '1-bromo-3-methylbutane', 'NaCN', 'NaCN',
          [[{ smiles: 'CC(C)CC#N', name: '3-methylbutanenitrile' }, 'The CN brings its own carbon: the chain grows by one.'],
           [{ smiles: 'C=CC(C)C', name: '3-methylbut-1-ene' }, '⁻CN is a nucleophile only: substitution, not elimination.']],
          'SN2 at a 1° carbon: the CN takes the Br’s place and brings a carbon: 4-methylpentanenitrile.', ['nucleophile']),
        c7Q('r-c7-10', 'BrC1CCCCC1', 'bromocyclohexane', 'NaOEt', 'NaOEt',
          [[{ react: ['BrC1CCCCC1', 'NaOEt', 'SN2'] }, 'A 2° carbon with a strong base: E2 is major, SN2 minor.'],
           [{ smiles: 'OC1CCCCC1', name: 'cyclohexanol' }, 'There is no water or hydroxide: ethoxide is the base.']],
          'A 2° bromide with a strong base: E2, cyclohexene.', ['elimination']),

        /* ============================ the function of the reagent, and why */
        { id: 'r-fn-1', strand: 'c7why', q: 'What is the function of t-BuOK?', fig: { smiles: 'CC(C)(C)[O-]', name: 'tert-butoxide, from t-BuOK' },
          choices: ['Strong base and nucleophile, but bulky', 'Nucleophile only', 'Base only, because it has no lone pair left', 'Weak nucleophile, weak base'],
          wrong: ['A nucleophile only is a weak base, such as ⁻CN or I⁻. t-BuO⁻ is a strong base.', 't-BuO⁻ has lone pairs on its O. It is a strong base and nucleophile, just too bulky to attack a carbon easily.', 'The negative charge on the O makes it strong at both.'],
          why: 'A negative charge on an O: a strong base and a strong nucleophile, but hindered, so it prefers E2 and the Hofmann product.', words: ['hofmann', 'nucleophile'] },
        { id: 'r-fn-2', strand: 'c7why', q: 'What is the function of NaCN?', fig: { smiles: '[C-]#N', name: 'cyanide, from NaCN' },
          choices: [FN[0], FN[2], FN[1], FN[3]],
          wrong: ['⁻CN is a weak base (far weaker than HO⁻).', '⁻CN is a strong nucleophile but a weak base.', 'The negative charge makes ⁻CN a strong nucleophile.'],
          why: '⁻CN is a strong nucleophile and a weak base: nucleophile only, so it substitutes.', words: ['nucleophile'] },
        { id: 'r-fn-3', strand: 'c7why', q: 'What is the function of ethanol (EtOH)?', fig: { smiles: 'CCO', name: 'ethanol' },
          choices: [FN[3], FN[0], FN[1], FN[2]],
          wrong: ['A nucleophile only has a strong nucleophile, such as I⁻ or ⁻CN. Neutral ethanol is weak.', 'Ethoxide (with a negative charge) is strong; neutral ethanol is not.', 'Neutral ethanol is a weak base.'],
          why: 'Neutral, its O small and not polarizable: a weak nucleophile and a weak base, so SN1 and E1 with a 3° substrate.', words: ['nucleophile', 'carbocation'] },
        { id: 'r-why-c7-1', strand: 'c7why', q: '(R)-2-Bromobutane, drawn here, gives the (S) nitrile with NaCN. Which statement best explains why?', fig: { smiles: 'C[C@@H](Br)CC', name: '(R)-2-bromobutane' },
          choices: ['The CN attacks from the back side: inversion', 'A carbocation forms and is attacked from either face', 'The Br leaves first and comes back on the other face', 'Cyanide removes an H and the C=C is rebuilt'],
          wrong: ['Either face would give both enantiomers. One step from the back side gives only (S).', 'The Br does not come back: it leaves as Br⁻ as the CN arrives.', '⁻CN is a nucleophile only: it substitutes.'],
          why: 'SN2: the CN attacks the back side as the Br leaves, and the carbon’s other three groups turn over like an umbrella: inversion.', words: ['backAttack'] },
        { id: 'r-why-c7-2', strand: 'c7why', q: 't-BuOK gives 2-methylbut-1-ene from 2-bromo-2-methylbutane (both drawn). Which statement best explains why?',
          fig: { pair: [{ smiles: 'CCC(C)(C)Br', name: '2-bromo-2-methylbutane' }, { alk: 'mb1' }], captions: ['', ''] },
          choices: ['It is bulky, so it takes the most open H, on a CH₃', 'It is a weak base, so only the easiest H leaves', 'It substitutes first and then eliminates', 'The less substituted alkene is always the more stable one'],
          wrong: ['t-BuO⁻ is a strong base. Its size decides which H it can reach.', 'It eliminates in one step (E2).', 'The more substituted alkene is the more stable; t-BuOK gives the other because of its size.'],
          why: 'A bulky base reaches the H of an outer CH₃ more easily than one in the middle of the chain: the Hofmann product.', words: ['hofmann'] },
        { id: 'r-why-c7-3', strand: 'c7why', q: '1-Bromobutane, drawn here, gives an ether with NaOEt but an alkene with t-BuOK. Which statement best explains why?', fig: { smiles: 'CCCCBr', name: '1-bromobutane' },
          choices: ['Ethoxide reaches the back side; t-BuO⁻ is too bulky', 'Ethoxide is a weaker base than t-BuO⁻', 'An ether is always the major product at a 1° carbon, whatever the base', 't-BuOK makes a carbocation first'],
          wrong: ['Both are strong bases. The difference is size.', 'Not with t-BuOK: it is too bulky to substitute, so it eliminates.', 'A 1° carbocation is far too unstable to form.'],
          why: 'At a 1° carbon the back side is open: ethoxide substitutes (SN2). t-BuO⁻ cannot fit there, so it takes an H (E2).', words: ['backAttack', 'elimination'] },
        { id: 'r-c7-vocab', strand: 'c7why', q: 'What is the more substituted alkene an elimination can make called, as here?', fig: { alk: 'mb2' },
          choices: ['The Zaitsev product', 'The Hofmann product', 'The Markovnikov product', 'The SN1 product'],
          wrong: ['The Hofmann product is the less substituted alkene.', 'Markovnikov is about where groups add to a C=C, not about which C=C forms.', 'SN1 makes a substitution product, not an alkene.'],
          why: 'The more substituted alkene of an elimination: the Zaitsev product (NaOEt, NaOMe).', words: ['zaitsev'] },
        { id: 'r-c7-vocab2', strand: 'c7why', q: 'In SN2 the nucleophile attacks the carbon from the side opposite the leaving group, here the Br. What is that called?', fig: { smiles: 'CCCCBr', name: '1-bromobutane' },
          choices: ['Back-side attack', 'Front-side attack', 'A carbocation rearrangement', 'An elimination'],
          wrong: ['The front side is blocked by the leaving group itself.', 'Nothing rearranges in SN2: there is no carbocation.', 'An elimination removes an H and makes a C=C.'],
          why: 'Opposite the leaving group: back-side attack, which inverts the carbon.', words: ['backAttack'] },

        /* ============================ addition products */
        prodQ('r-add-1', 'ethylb1', 'HBrROOR', '2-ethylbut-1-ene', 'HBr and ROOR',
          [[{ products: ['ethylb1', 'HBr'] }, 'That is HBr alone: Markovnikov. With peroxides the Br goes to the less substituted carbon.'],
           [{ smiles: 'CCC(Br)(CC)CBr', name: '1,2-dibromo-2-ethylbutane' }, 'Two Br is what Br₂ adds. HBr adds one H and one Br.']],
          'No carbocation with peroxides: the Br on the less substituted carbon, C1: 1-bromo-2-ethylbutane.', ['antiMarkovnikov', 'peroxide']),
        prodQ('r-add-2', 'm4p1', 'H3O', '4-methylpent-1-ene', 'H₃O⁺',
          [[{ products: ['m4p1', 'BH3'] }, 'The OH on C1 is anti-Markovnikov: hydroboration-oxidation. H₃O⁺ is Markovnikov.'],
           [{ iso: ['m4p1', 'H3O', 0] }, 'Only one enantiomer? The flat carbocation is attacked from either face: both form.']],
          'Through a 2° carbocation (no better one next door): the OH on C2, both enantiomers of 4-methylpentan-2-ol.', ['markovnikov', 'racemic']),
        prodQ('r-add-3', 'dm33b1', 'HBr', '3,3-dimethylbut-1-ene', 'HBr',
          [[{ smiles: 'CC(C)(C)C(C)Br', name: '2-bromo-3,3-dimethylbutane' }, 'The 2° carbocation is next to a carbon with three CH₃: a methyl shifts first to make it 3°.'],
           [{ products: ['dm33b1', 'HBrROOR'] }, 'Br on C1 is anti-Markovnikov: HBr with peroxides.']],
          'A 2° carbocation, a methyl shift to 3°, then Br⁻: 2-bromo-2,3-dimethylbutane.', ['methylShift', 'carbocation']),
        prodQ('r-add-4', 'hex2Z', 'Br2', '(Z)-hex-2-ene', 'Br₂',
          [[{ syn: ['hex2Z', 'Br2'] }, 'Both Br on the same face is syn. The bridge is opened from the back side: anti.'],
           [{ iso: ['hex2Z', 'Br2', 0] }, 'Only one? The bridge forms on either face of the C=C equally: both enantiomers.']],
          'Through a bromonium ion, opened from the back side: anti, both enantiomers of 2,3-dibromohexane.', ['antiAddition', 'bromonium']),
        prodQ('r-add-5', 'ech', 'HgOAc', '1-ethylcyclohexene', '1) Hg(OAc)₂, H₂O  2) NaBH₄',
          [[{ products: ['ech', 'BH3'] }, 'The OH on the less substituted carbon is hydroboration-oxidation. Oxymercuration is Markovnikov.'],
           [{ products: ['ech', 'OsO4'] }, 'Two OH is OsO₄. Oxymercuration-demercuration adds one H and one OH.']],
          'Water opens the mercurinium ion at the more substituted carbon; NaBH₄ puts an H where the Hg was: 1-ethylcyclohexanol.', ['oxymerc', 'markovnikov']),
        prodQ('r-add-6', 'hept1', 'BH3', 'hept-1-ene', '1) BH₃·THF  2) H₂O₂, NaOH',
          [[{ products: ['hept1', 'H3O'] }, 'The OH on C2 is Markovnikov: H₃O⁺ or Hg(OAc)₂. Hydroboration puts it on C1.'],
           [{ products: ['hept1', 'OsO4'] }, 'Two OH is OsO₄. Hydroboration-oxidation adds one H and one OH.']],
          'The B (then the OH) on the less substituted carbon: heptan-1-ol, no chirality centre.', ['hydroborationOx', 'antiMarkovnikov']),
        prodQ('r-add-7', 'emch', 'Br2', '1-ethyl-2-methylcyclohexene', 'Br₂',
          [[{ syn: ['emch', 'Br2'] }, 'Both Br on one face is syn. The bridge is opened from the back side: anti.'],
           [{ iso: ['emch', 'Br2', 0] }, 'Only one? The bridge forms on either face: both enantiomers.']],
          'Anti addition across the ring: the two Br trans, both enantiomers.', ['antiAddition', 'bromonium']),
        prodQ('r-add-8', 'mb2', 'Cl2H2O', '2-methylbut-2-ene', 'Cl₂ in water',
          [[{ smiles: 'CC(O)C(C)(C)Cl', name: '3-chloro-3-methylbutan-2-ol' }, 'Reversed: water opens the chloronium ion at the more substituted carbon, so the OH goes there.'],
           [{ products: ['mb2', 'Cl2'] }, 'In water, water (far more of it) opens the bridge, not Cl⁻.']],
          'Water opens the chloronium ion at the more substituted carbon: 3-chloro-2-methylbutan-2-ol, both enantiomers.', ['halohydrin', 'markovnikov']),
        { id: 'r-build-1', strand: 'add', type: 'build', alk: 'pent1', reagent: 'HCl', q: 'Graded build: build the product of pent-1-ene with HCl. Your first Check counts.',
          why: 'Through a 2° carbocation: the Cl on C2, a new chirality centre attacked from either face: both enantiomers of 2-chloropentane.', words: ['markovnikov', 'racemic'] },
        { id: 'r-build-2', strand: 'add', type: 'build', alk: 'hex3Z', reagent: 'Cl2', q: 'Graded build: build the product of (Z)-hex-3-ene with Cl₂. Your first Check counts.',
          why: 'Through a chloronium ion opened from the back side: anti; two new chirality centres, both enantiomers of 3,4-dichlorohexane.', words: ['antiAddition'] },
        { id: 'r-build-3', strand: 'add', type: 'build', alk: 'pch', reagent: 'OsO4', q: 'Graded build: build the product of 1-propylcyclohexene with 1) OsO₄ 2) NaHSO₃, H₂O. Your first Check counts.',
          why: 'In one step from one face: both OH syn (cis), both enantiomers.', words: ['synDihydroxylation', 'synAddition'] },
        { id: 'r-build-4', strand: 'add', type: 'build', alk: 'ech', reagent: 'Br2H2O', q: 'Graded build: build the product of 1-ethylcyclohexene with Br₂ in water. Your first Check counts.',
          why: 'Water opens the bromonium ion at the more substituted carbon, from the back side: the OH and the Br trans, both enantiomers.', words: ['bromohydrin', 'antiAddition'] },

        /* ============================ carbocation, bridge or one step */
        pathQ('r-path-1', 'm3h3E', 'H2', '(E)-3-methylhex-3-ene', 'H₂ on Pt', 'onestep', 'H₂ adds on the metal, both H at once: one step, syn.'),
        pathQ('r-path-2', 'hept1', 'HCl', 'hept-1-ene', 'HCl', 'cation', 'HCl gives an H⁺ to the π bond first: a carbocation.'),
        pathQ('r-path-3', 'mpe1', 'HgOAc', '2-methylpent-1-ene', 'Hg(OAc)₂ in water', 'bridge', 'Hg(OAc)₂ makes a mercurinium ion: a bridge, so nothing rearranges.'),
        pathQ('r-path-4', 'm4p1', 'BH3', '4-methylpent-1-ene', 'BH₃', 'onestep', 'BH₃ adds its B and an H at the same moment: one step.'),
        { id: 'r-int-1', strand: 'path', q: 'Which intermediate forms when Br₂ adds to 2-methylbut-1-ene, drawn here?', fig: { alk: 'mb1' },
          choices: [{ bridged: ['mb1', 'Br2'] }, { cation: ['mb1', 'HBr'] }, { epoxide: 'mb1' }],
          wrong: ['A carbocation comes from an H⁺. Br₂ makes a bridge: both carbons stay bonded to the Br⁺.', 'An epoxide comes from a peroxy acid, and its O has no charge.'],
          why: 'Br₂ makes a bromonium ion: the Br⁺ bridges the two carbons of the old C=C.', words: ['bromonium', 'bridge'] },
        { id: 'r-int-2', strand: 'path', q: 'Which intermediate does H₃O⁺ make first with 3-methylbut-1-ene, drawn here?', fig: { alk: 'm3b1' },
          choices: [{ cation: ['m3b1', 'H3O'] }, { bridged: ['m3b1', 'HgOAc'] }, { cation: ['m3b1', 'H3O', 1] }],
          wrong: ['That is the mercurinium ion, from Hg(OAc)₂. H₃O⁺ gives an H⁺: a carbocation.', 'That carbocation is 1°. The H⁺ goes to the CH₂ end so the + lands on the more substituted carbon.'],
          why: 'The H⁺ goes to the CH₂ end: a 2° carbocation, which then shifts a hydride to become 3°.', words: ['carbocation', 'hydrideShift'] },
        { id: 'r-arrows-1', strand: 'path', type: 'arrows', q: 'Graded drawing: draw the curved arrows for the first step of HCl adding to hex-1-ene. Your first Check counts.',
          scene: function () { return AMech.chain(alk('hex1'), 'HCl')[0]; },
          why: 'A proton transfer: the π bond attacks the H, and the H–Cl bond’s pair leaves with the Cl.', words: ['protonTransfer', 'carbocation'] },
        { id: 'r-arrows-2', strand: 'path', type: 'arrows', q: 'Graded drawing: draw the curved arrows for the step in which Br⁻ opens the bromonium ion from cyclohexene. Your first Check counts.',
          scene: function () { return AMech.chain(alk('chx'), 'Br2')[1]; },
          why: 'Two arrows: Br⁻ attacks one carbon from the back side, and that carbon’s bond to the Br⁺ breaks.', words: ['backAttack', 'bromonium'] },

        /* ============================ Markovnikov, syn and anti, racemic */
        { id: 'r-st-1', strand: 'stereo', q: 'OsO₄ adds to (E)-hex-3-ene. What forms?', fig: { rxn: ['hex3E', 'OsO4'] }, check: { outcomeOf: ['hex3E', 'OsO4', 'racemic'] },
          choices: ['A racemic mixture', 'One product, no chirality centre', 'One enantiomer only'],
          wrong: ['Each carbon of the C=C gains an OH and ends up with four different groups: two chirality centres.', 'OsO₄ adds to either face of the C=C equally: both enantiomers.'],
          why: 'Two new chirality centres, added syn, from either face equally: a pair of enantiomers.', words: ['racemic', 'synAddition'] },
        { id: 'r-st-2', strand: 'stereo', q: 'HBr adds to 2-methylbut-2-ene. What forms?', fig: { rxn: ['mb2', 'HBr'] }, check: { outcomeOf: ['mb2', 'HBr', 'one'] },
          choices: ['One product, no chirality centre', 'A racemic mixture of two enantiomers', 'One enantiomer only'],
          wrong: ['The Br goes to the carbon with two CH₃ groups: not four different groups, so no chirality centre.', 'With no chirality centre there are no enantiomers.'],
          why: 'The Br on C2, which carries two CH₃ groups: no chirality centre, one product, 2-bromo-2-methylbutane.', words: ['markovnikov'] },
        { id: 'r-st-3', strand: 'stereo', q: 'Br₂ adds to (Z)-hex-3-ene. What forms?', fig: { rxn: ['hex3Z', 'Br2'] }, check: { outcomeOf: ['hex3Z', 'Br2', 'racemic'] },
          choices: ['A racemic mixture', 'One product, no chirality centre', 'One enantiomer only'],
          wrong: ['Each carbon gains a Br and ends up with H, Br, an ethyl and the rest of the chain: two chirality centres.', 'The bridge forms on either face equally: both enantiomers.'],
          why: 'Anti addition to the cis alkene makes two chirality centres, from either face equally: both enantiomers.', words: ['racemic', 'antiAddition'] },
        { id: 'r-st-4', strand: 'stereo', q: 'From which side do the two H atoms add when H₂ adds on a metal?', fig: { viz: 'metal', p: 1 },
          choices: ['Syn: both from the metal’s side', 'Anti: one H from each face', 'Neither: it goes through a carbocation'],
          wrong: ['The H atoms sit on the metal, all on one side of the alkene.', 'There is no carbocation: H₂ adds in one step on the metal.'],
          why: 'The alkene lies flat on the metal, which holds the H atoms: both arrive from below, syn.', words: ['catHydrogenation', 'synAddition'] },
        { id: 'r-st-5', strand: 'stereo', q: 'Which reagents put an OH on the CH₂ carbon of 2-methylpropene, drawn here?', fig: { alk: 'mp' },
          choices: ['1) BH₃·THF  2) H₂O₂, NaOH', 'H₃O⁺, made from H₂O and H₂SO₄', '1) Hg(OAc)₂, H₂O  2) NaBH₄', 'HBr with ROOR'],
          check: { route: ['mp', [['BH3'], ['H3O'], ['HgOAc'], ['HBrROOR']]] },
          wrong: ['H₃O⁺ is Markovnikov: the OH on the carbon with two CH₃ groups.', 'Oxymercuration is Markovnikov too.', 'HBr with ROOR is anti-Markovnikov, but it adds Br, not OH.'],
          why: 'The OH on the less substituted carbon: anti-Markovnikov, hydroboration-oxidation.', words: ['antiMarkovnikov', 'hydroborationOx'] },
        { id: 'r-st-6', strand: 'stereo', q: 'HCl adds to 2-methylpropene, drawn here. Where does the Cl go?', fig: { alk: 'mp' },
          choices: ['The carbon with two CH₃ groups', 'The CH₂ carbon, at the end of the chain', 'Either carbon, equally often'],
          wrong: ['That is anti-Markovnikov. The H⁺ goes to the CH₂ end, leaving the 3° carbocation.', 'The 3° carbocation forms far faster than the 1° one.'],
          why: 'The H⁺ adds to the CH₂ end, leaving the more stable 3° carbocation, which Cl⁻ attacks: Markovnikov.', words: ['markovnikov', 'carbocation'] },

        /* ============================ ozonolysis */
        { id: 'r-oz-1', strand: 'ozone', q: 'What does 3-ethylpent-2-ene give with O₃, then DMS?', fig: { alk: 'ethp2' },
          choices: [{ products: ['ethp2', 'O3'] }, { products: ['ethp2', 'OsO4'] }, { smiles: 'CCC(=O)CC', name: 'pentan-3-one' }], check: { product: ['ethp2', 'O3'] },
          wrong: ['Two OH and the C–C kept is OsO₄. O₃ cuts the C=C.', 'That is only one piece: the two carbons on the other side of the C=C make ethanal.'],
          why: 'The C=C is cut: pentan-3-one (a ketone, its C=O carbon had two ethyl groups) and ethanal (an aldehyde).', words: ['ozonolysis', 'ketone'] },
        { id: 'r-oz-2', strand: 'ozone', q: 'What does cyclohexa-1,4-diene give with O₃, then DMS?', fig: { alk: 'chd14' },
          choices: [{ products: ['chd14', 'O3'] }, { smiles: 'O=CCC=CCC=O', name: 'hex-3-enedial' }, { smiles: 'O=CCCCCC=O', name: 'hexanedial' }], check: { product: ['chd14', 'O3'] },
          wrong: ['Only one C=C was cut. O₃ cuts every C=C, and this ring has two.', 'That is cyclohexene’s product. Here there are two C=C, so two cuts.'],
          why: 'Two C=C, two cuts: the ring falls apart into two molecules of propanedial.', words: ['ozonolysis', 'aldehyde'] },
        { id: 'r-oz-3', strand: 'ozone', q: 'Ozonolysis gave propanal and propan-2-one, drawn here. Which alkene was it?', fig: { products: ['mpe2', 'O3'] },
          choices: [{ alk: 'mpe2' }, { alk: 'mpe1' }, { alk: 'm4p2E' }], check: { backwards: 'mpe2' },
          wrong: ['Cutting 2-methylpent-1-ene gives methanal and pentan-2-one.', 'Cutting (E)-4-methylpent-2-ene gives ethanal and 2-methylpropanal.'],
          why: 'Join the C=O carbons with a double bond: 2-methylpent-2-ene.', words: ['ozonolysis'] },
        { id: 'r-oz-4', strand: 'ozone', q: 'Ozonolysis of 1-methylcyclohexene gives one molecule, not two. Which statement best explains why?', fig: { rxn: ['mch', 'O3'], product: true },
          choices: ['The C=C is in a ring: cutting it opens the ring', 'O₃ cuts one bond, and then the two ends join up again', 'The CH₃ holds the two pieces together', 'Ozonolysis never makes two molecules from one'],
          wrong: ['Nothing joins again: each end becomes a C=O.', 'The CH₃ is on one end only; the ring keeps the chain in one piece.', 'An open-chain alkene gives two molecules.'],
          why: 'Both carbons of the C=C are in the ring, so cutting the C=C opens the ring into one chain with a C=O at each end: 6-oxoheptanal.', words: ['ozonolysis'] },

        /* ============================ synthesis */
        { id: 'r-syn-1', strand: 'synth', q: 'Which reagents make 1-bromopentane from pent-1-ene in one step?', fig: { route: ['pent1', ['HBrROOR']] },
          choices: ['HBr with ROOR', 'HBr', 'Br₂', '1) BH₃·THF  2) H₂O₂, NaOH'], check: { route: ['pent1', [['HBrROOR'], ['HBr'], ['Br2'], ['BH3']]] },
          wrong: ['HBr alone is Markovnikov: 2-bromopentane.', 'Br₂ adds two Br.', 'Hydroboration adds an OH, not a Br.'],
          why: 'The Br on the less substituted carbon: anti-Markovnikov, HBr with peroxides.', words: ['synthesis', 'antiMarkovnikov'] },
        { id: 'r-syn-2', strand: 'synth', q: 'Which reagents make 1-methylcyclohexanol from 1-methylcyclohexene in one step?', fig: { route: ['mch', ['H3O']] },
          choices: ['H₃O⁺, made from H₂O and H₂SO₄', '1) BH₃·THF  2) H₂O₂, NaOH', '1) OsO₄  2) NaHSO₃, H₂O', 'H₂ with a platinum (Pt) catalyst'], check: { route: ['mch', [['H3O'], ['BH3'], ['OsO4'], ['H2']]] },
          wrong: ['Hydroboration puts the OH on the less substituted carbon: trans-2-methylcyclohexanol.', 'OsO₄ adds two OH.', 'H₂ adds two H: no OH.'],
          why: 'Markovnikov water: the 3° carbocation, then water (Hg(OAc)₂, then NaBH₄, would work too).', words: ['synthesis', 'acidHydration'] },
        { id: 'r-syn-3', strand: 'synth', q: 'Which reagents make butane-1,2-diol from but-1-ene in one step?', fig: { route: ['but1', ['OsO4']] },
          choices: ['1) OsO₄  2) NaHSO₃, H₂O', '1) BH₃·THF  2) H₂O₂, NaOH', '1) O₃  2) DMS', 'Br₂ in water'], check: { route: ['but1', [['OsO4'], ['BH3'], ['O3'], ['Br2H2O']]] },
          wrong: ['Hydroboration adds one OH: butan-1-ol.', 'O₃ cuts the C=C.', 'Br₂ in water adds a Br and an OH.'],
          why: 'Two OH on the two carbons of the C=C: dihydroxylation (a peroxy acid, then H₃O⁺, would work too here: one new chirality centre).', words: ['synthesis', 'synDihydroxylation'] },
        { id: 'r-syn-4', strand: 'synth', q: 'Which reagents, in order, make 1-bromohexane from 2-bromohexane?', fig: { route: ['CCCCC(C)Br', ['tBuOK', 'HBrROOR']] },
          choices: ['1) t-BuOK  2) HBr, ROOR', '1) NaOEt  2) HBr, ROOR', '1) t-BuOK  2) HBr, no peroxides', '1) HBr, ROOR  2) NaOEt'],
          check: { route: ['CCCCC(C)Br', [['tBuOK', 'HBrROOR'], ['NaOEt', 'HBrROOR'], ['tBuOK', 'HBr'], ['HBrROOR', 'NaOEt']]] },
          wrong: ['NaOEt gives the Zaitsev alkene, hex-2-ene, and HBr cannot then reach C1.', 'Without peroxides HBr is Markovnikov: back to 2-bromohexane.', 'An alkyl bromide has no C=C for HBr to add to: eliminate first.'],
          why: 't-BuOK gives the Hofmann alkene, hex-1-ene; HBr with ROOR puts the Br on C1.', words: ['synthesis', 'hofmann'] },
        { id: 'r-syn-5', strand: 'synth', q: 'Which reagents, in order, make trans-cyclohexane-1,2-diol from bromocyclohexane?', fig: { route: ['BrC1CCCCC1', ['NaOEt', 'RCO3H']] },
          choices: ['1) NaOEt  2) RCO₃H, then H₃O⁺', '1) NaOEt  2) OsO₄, then NaHSO₃', '1) NaCN  2) RCO₃H, then H₃O⁺', '1) RCO₃H, then H₃O⁺  2) NaOEt'],
          check: { route: ['BrC1CCCCC1', [['NaOEt', 'RCO3H'], ['NaOEt', 'OsO4'], ['NaCN', 'RCO3H'], ['RCO3H', 'NaOEt']]] },
          wrong: ['OsO₄ adds both OH to one face: the cis diol.', '⁻CN substitutes: no alkene to open.', 'Bromocyclohexane has no C=C to add to: eliminate first.'],
          why: 'E2 makes cyclohexene; the peroxy acid and H₃O⁺ add the two OH anti: the trans diol.', words: ['synthesis', 'antiAddition'] },
        { id: 'r-syn-6', strand: 'synth', q: 'Which reagents, in order, make (E)-hex-2-ene from hex-1-ene?', fig: { route: ['hex1', ['HBr', 'NaOEt']] },
          choices: ['1) HBr  2) NaOEt', '1) HBr  2) t-BuOK', '1) HBr, ROOR  2) NaOEt', 'NaOEt'],
          check: { route: ['hex1', [['HBr', 'NaOEt'], ['HBr', 'tBuOK'], ['HBrROOR', 'NaOEt'], ['NaOEt']]] },
          wrong: ['t-BuOK gives the Hofmann alkene: hex-1-ene again.', 'With ROOR the Br goes on C1, and NaOEt then substitutes (SN2).', 'An alkene has no leaving group for NaOEt.'],
          why: 'HBr puts the Br on C2 (Markovnikov); NaOEt eliminates to the Zaitsev alkene, (E)-hex-2-ene.', words: ['synthesis', 'zaitsev'] },

        /* ============================ why */
        { id: 'r-why-1', strand: 'why', q: 'Br₂ gives cyclohexene only the trans dibromide, drawn here. Which statement best explains why?', fig: { rxn: ['chx', 'Br2'], product: true },
          choices: ['The bromonium ion is opened from the back side', 'A carbocation forms and Br⁻ adds to the less crowded face', 'The two Br atoms repel each other into trans positions', 'Br₂ adds both of its atoms at once from one side'],
          wrong: ['A free carbocation would give cis too. Only trans forms, so there is a bridge.', 'The faces are set as the bonds form, not afterwards.', 'Both at once from one side would be syn: cis.'],
          why: 'The Br⁺ bridges one face; Br⁻ can only attack from the other face, the back side: anti, trans.', words: ['bromonium', 'antiAddition'] },
        { id: 'r-why-2', strand: 'why', q: '3-Methylbut-1-ene gives a rearranged alcohol with H₃O⁺ but not with Hg(OAc)₂ (both drawn). Which statement best explains why?',
          fig: { pair: [{ alk: 'm3b1' }, { products: ['m3b1', 'H3O'] }, { products: ['m3b1', 'HgOAc'] }], captions: ['the alkene', 'with H₃O⁺', 'with Hg(OAc)₂, then NaBH₄'] },
          choices: ['H₃O⁺ makes a free carbocation, which shifts; a bridge cannot', 'Hg(OAc)₂ is a stronger acid, so it adds faster', 'Water attacks the less substituted carbon when Hg(OAc)₂ is used, so nothing moves', 'NaBH₄ undoes the rearrangement afterwards'],
          wrong: ['Speed does not decide it: the mercurinium ion is a bridge, and a bridge has no free carbocation to rearrange.', 'Water attacks the more substituted carbon in both; the difference is the shift.', 'NaBH₄ only replaces the Hg with an H.'],
          why: 'The 2° carbocation from H₃O⁺ shifts a hydride to become 3°. The mercurinium ion holds both carbons, so nothing can shift.', words: ['hydrideShift', 'mercurinium'] },
        { id: 'r-why-3', strand: 'why', q: 'BH₃, then H₂O₂ and NaOH, puts the OH on C1 of 2-methylbut-1-ene (drawn). Which statement best explains why?', fig: { rxn: ['mb1', 'BH3'], product: true },
          choices: ['H is δ− and B δ+, and the bulky B fits the less crowded carbon', 'B is more electronegative than H, so the B goes to the carbon that is δ− in the step', 'A carbocation forms at C2 and the B attacks it', 'The OH is added first and the B moves it'],
          wrong: ['It is the other way round: H (2.1) is more electronegative than B (2.0), so B is δ+.', 'No carbocation forms: hydroboration is one step.', 'The B adds first; the OH only takes its place afterwards.'],
          why: 'As the π bond attacks the δ+ B, the more substituted carbon holds the δ+ better and takes the H; the bulky B fits the open C1.', words: ['hydroborationOx'] },
        { id: 'r-why-4', strand: 'why', q: 'HBr puts the Br of 2-methylpropene on the carbon with two CH₃ groups (drawn). Which statement best explains why?', fig: { rxn: ['mp', 'HBr'], product: true },
          choices: ['The H⁺ goes where it leaves the more stable, 3° carbocation', 'The Br is bulky, so it goes to the more open carbon', 'A bromonium bridge forms first and is opened at the less substituted carbon', 'The H⁺ always adds to the carbon with fewer H atoms'],
          wrong: ['The Br goes to the more crowded carbon here: size does not decide it.', 'HBr makes a carbocation, not a bridge.', 'It is the opposite: the H⁺ goes to the carbon with more H atoms.'],
          why: 'The H⁺ adds to the CH₂ end, leaving a 3° carbocation (alkyl groups push electrons toward it); Br⁻ attacks there: Markovnikov.', words: ['markovnikov', 'carbocation'] },

        /* ============================ names and words */
        { id: 'r-name-1', strand: 'words', q: 'What is the name of this alkene?', fig: { alk: 'm4p2E', noName: true }, check: { name: 'm4p2E' },
          choices: ['(E)-4-methylpent-2-ene', '(Z)-4-methylpent-2-ene', '(E)-2-methylpent-3-ene', '4-methylpent-2-ene'],
          wrong: ['Z means the two larger groups are on the same side; here they are on opposite sides.', 'Number from the end nearer the C=C: it gets 2, the methyl 4.', 'The C=C can be E or Z here, so the name needs it.'],
          why: 'Five carbons with the C=C, numbered from the end nearer it (2), the methyl on 4, the larger groups on opposite sides: (E).', words: ['ez'] },
        { id: 'r-name-2', strand: 'words', q: 'What is the name of this alkene?', fig: { alk: 'ech', noName: true }, check: { name: 'ech' },
          choices: ['1-ethylcyclohexene', '2-ethylcyclohexene', '6-ethylcyclohexene', 'ethylcyclohexane'],
          wrong: ['The C=C takes carbons 1 and 2; then the ethyl gets the lowest number: 1.', 'Number through the C=C first (1 and 2), then give the group the lowest number.', 'A ring with a C=C is a cyclohexene.'],
          why: 'The ring C=C takes 1 and 2; numbering so the ethyl is on C1: 1-ethylcyclohexene.', words: ['vinylic'] },
        { id: 'r-name-3', strand: 'words', q: 'What is the name of this alkene?', fig: { alk: 'dm33b1', noName: true }, check: { name: 'dm33b1' },
          choices: ['3,3-dimethylbut-1-ene', '2,2-dimethylbut-3-ene', '3,3-dimethylbutene', '3,3-dimethylbut-2-ene'],
          wrong: ['Number from the end nearer the C=C: it gets 1.', 'The C=C needs its number: but-1-ene.', 'The C=C is between C1 and C2.'],
          why: 'Four carbons with the C=C, numbered from its end (1), two methyls on 3: 3,3-dimethylbut-1-ene.', words: ['vinylic'] },
        { id: 'r-voc-1', strand: 'words', q: 'What is an addition called that puts both new groups on the same face, as on the left here?', fig: { viz: 'together', p: 1 },
          choices: ['Syn addition', 'Anti addition', 'Markovnikov addition', 'A rearrangement'],
          wrong: ['Anti puts the groups on opposite faces, as on the right.', 'Markovnikov is about which carbon gets which group, not faces.', 'Nothing in the skeleton moves.'],
          why: 'Both on one face: syn addition, the mark of a one-step addition.', words: ['synAddition'] },
        { id: 'r-voc-2', strand: 'words', q: 'What is this intermediate called?', fig: { bridged: ['mb2', 'Br2'], noName: true },
          choices: ['A bromonium ion', 'A carbocation', 'An epoxide', 'A mercurinium ion'],
          wrong: ['A carbocation has a C with only three bonds and a + charge; here the Br⁺ bridges both carbons.', 'An epoxide has a neutral O in the ring.', 'A mercurinium ion has an Hg in the ring.'],
          why: 'A Br⁺ bridging the two carbons of the old C=C: a bromonium ion.', words: ['bromonium'] },
        { id: 'r-voc-3', strand: 'words', q: 'What kind of reaction is this?', fig: { rxn: ['propene', 'HBr'], product: true },
          choices: ['An addition reaction', 'An elimination', 'A substitution', 'A rearrangement'],
          wrong: ['An elimination makes a C=C; here a C=C is used up.', 'In a substitution one group takes another’s place; here two groups add.', 'The skeleton does not change.'],
          why: 'Two groups add across the C=C, and the π bond is gone: an addition reaction.', words: ['addition'] }
      ]
    }
  };
})();
