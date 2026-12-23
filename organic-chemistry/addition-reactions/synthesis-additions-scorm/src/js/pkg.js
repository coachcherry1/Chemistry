/* pkg.js: module 5 of the addition-reactions unit, predicting products and
 * planning a synthesis.
 *
 * Every path is taught by now (modules 2 to 4); this module mixes them. Part 1
 * asks Klein's three questions of any addition and builds the product; part 2
 * turns the question round: the product is given, the reagents are asked, in
 * one step or two (an E2 from the substitution and elimination activity, then
 * an addition, or the other way round).
 *
 * No meso compounds (the teacher did not teach them this year: config.js
 * meso: false, and the validator keeps them out).
 *
 * LESSON lists every addition the lesson shows and ROUTES every synthesis it
 * works; tools/validate.js fails if one of them is ever a graded question.
 */

var PKG = {
  PARTS: [
    { n: 1, name: 'Predicting products' },
    { n: 2, name: 'Planning a synthesis' },
    { n: 3, name: 'Results', results: true }
  ],

  STEPS: [
    { id: 'warmup', part: 1, kind: 'warmup', title: 'From memory',
      text: 'Five things from earlier modules and from substitution and elimination that this module builds on. Answer from memory; nothing here is graded.',
      items: [
        { from: 'Elimination', q: 't-BuOK reacts with 2-bromo-2-methylbutane. Which alkene is the major product?', fig: { smiles: 'CCC(C)(C)Br', name: '2-bromo-2-methylbutane' },
          choices: [{ alk: 'mb1' }, { alk: 'mb2' }],
          why: 't-BuOK is bulky: it takes the most open H, on the CH₃, and gives the less substituted alkene, the Hofmann product.',
          wrong: ['That is the more substituted alkene, the Zaitsev product: what NaOEt gives. t-BuOK is too bulky to reach the inside H.'] },
        { from: 'The function of the reagent', q: 'What is ethoxide, from NaOEt?', fig: { smiles: 'CC[O-]', name: 'ethoxide (from NaOEt)' },
          choices: ['A strong nucleophile and a strong base', 'A nucleophile only', 'A weak nucleophile and a weak base'],
          why: 'A negative charge on an uncrowded O: a strong base and a strong nucleophile. At a 1° carbon it substitutes (SN2); at a 2° or 3° carbon it eliminates (E2).',
          wrong: ['A nucleophile only is a weak base, such as I⁻ or ⁻CN. Ethoxide is a strong base too.', 'Neutral ethanol is weak; the negative charge makes ethoxide strong at both.'] },
        { from: 'In one step', q: 'BH₃, then H₂O₂ and NaOH, adds to 2-methylpropene. Where does the OH go?', fig: { rxn: ['mp', 'BH3'] },
          choices: ['The less substituted carbon', 'The more substituted carbon'],
          why: 'The B goes to the less substituted carbon (B δ+, H δ−, and the B is bulky); the OH takes its place: anti-Markovnikov.',
          wrong: ['That is Markovnikov, what H₃O⁺ or Hg(OAc)₂ gives.'] },
        { from: 'Through a bridge', q: 'Br₂ adds to cyclohexene. Syn or anti?', fig: { rxn: ['chx', 'Br2'] },
          choices: ['Anti: the two Br on opposite faces', 'Syn: the two Br on the same face'],
          why: 'The bromonium ion is opened from the back side: anti, the trans dibromide.',
          wrong: ['Syn needs both bonds made at once, from one side. Br₂ goes through a bridge, opened from the back side.'] },
        { from: 'Ozonolysis', q: 'What does O₃, then DMS, do to 2-methylbut-2-ene?', fig: { rxn: ['mb2', 'O3'] },
          choices: ['Cuts the C=C: each carbon becomes a C=O', 'Adds two OH groups to the same face', 'Adds H and OH'],
          why: 'Ozonolysis cuts the C=C: ethanal and propan-2-one.',
          wrong: ['Two OH groups on one face is OsO₄. O₃ cuts the C=C.', 'H and OH is a hydration. O₃ cuts the C=C.'] }
      ] },
    { id: 'reagents', part: 1, kind: 'reagentsort', title: 'From memory: the chart', alk: 'mb2',
      cards: ['HBr', 'HCl', 'H3O', 'HBrROOR', 'Br2', 'Cl2', 'Br2H2O', 'HgOAc', 'RCO3H', 'BH3', 'H2', 'OsO4', 'O3'],
      text: 'Every reagent of the unit on one alkene. Put each card in its column from memory; its product is drawn when it is placed.' },
    { id: 'klein', part: 1, kind: 'kleinq', title: 'Three questions',
      /* [alkene, reagent, how many questions are worked ('all' for a worked example)] */
      problems: [['mch', 'Br2', 'all'], ['pent2Z', 'OsO4', 2], ['mpe1', 'BH3', 1], ['hex1', 'HBr', 0], ['emch', 'H2', 0]],
      text: 'First: carbocation, bridge or one step? Then three questions: which groups, where, which faces. The first problem is worked, the next two partly; then they are yours.' },
    { id: 'predict', part: 1, kind: 'predict', title: 'Predict the products',
      problems: [['m3b1', 'HCl', 'faded'], ['hex3Z', 'Br2', 'alone'], ['mpe2', 'HBrROOR', 'alone'], ['ech', 'BH3', 'alone'], ['mpe2', 'HgOAc', 'alone'], ['hex2Z', 'OsO4', 'alone'], ['chx', 'RCO3H', 'alone']],
      text: 'Seven additions, every path mixed. Build each product the way the mechanism makes it.' },
    { id: 'quiz-A', part: 1, kind: 'quiz', quiz: 'A', title: 'Checkpoint 1', text: '' },

    { id: 'onestep', part: 2, kind: 'onestepsyn', title: 'One-step synthesis',
      /* [alkene, the model's reagent, worked or alone]: the target is what that reagent gives */
      problems: [['mch', 'BH3', 'all'], ['m3b1', 'HgOAc', 0], ['mpe2', 'H3O', 0], ['hex2Z', 'OsO4', 0], ['mb1', 'HBrROOR', 0], ['pch', 'Br2H2O', 0]],
      text: 'Now the product is given. Compare it with the start: which groups were added, where, on which faces? Then choose the reagents.' },
    { id: 'sort', part: 2, kind: 'aorse', title: 'Addition, substitution or elimination?',
      cards: [['mp', 'HBr'], ['CCCBr', 'NaCN'], ['CC(C)(C)Br', 'EtOH'], ['CCC(C)Br', 'NaOEt'], ['CCC(C)(C)Br', 'EtOH'], ['chx', 'Br2']],
      text: 'An alkene adds. An alkyl halide is substituted or eliminated. Sort each reaction, then see its product.' },
    { id: 'movebr', part: 2, kind: 'twostep', title: 'Move a Br',
      /* [start, the model's reagents in order, how many steps are worked] */
      problems: [['CCC(C)(C)Br', ['tBuOK', 'HBrROOR'], 'all'], ['CC(C)CBr', ['tBuOK', 'HBr'], 1], ['CCC(C)Br', ['tBuOK', 'HBrROOR'], 0]],
      offer: ['NaOEt', 'tBuOK', 'HBr', 'HBrROOR'],
      text: 'Eliminate to make an alkene, then add HBr where you want the Br. Choose the reagents for each arrow.' },
    { id: 'movepi', part: 2, kind: 'twostep', title: 'Move a C=C',
      problems: [['mb2', ['HBr', 'tBuOK'], 'all'], ['mb1', ['HBr', 'NaOEt'], 0], ['but1', ['HBr', 'NaOEt'], 0]],
      offer: ['NaOEt', 'tBuOK', 'HBr', 'HBrROOR'],
      text: 'The other way round: add HBr to make an alkyl bromide, then eliminate to put the C=C where you want it.' },
    { id: 'plan', part: 2, kind: 'twostep', title: 'Plan it yourself', choose: true,
      problems: [['hex3E', ['OsO4'], 0], ['CCC(C)(C)Br', ['tBuOK', 'BH3'], 0], ['mb1', ['H3O'], 0], ['CC(C)CBr', ['tBuOK', 'OsO4'], 0], ['hex1', ['Br2H2O'], 0]],
      offer: ['HBr', 'HBrROOR', 'H3O', 'HgOAc', 'BH3', 'Br2', 'Br2H2O', 'RCO3H', 'OsO4', 'H2', 'O3', 'NaOEt', 'tBuOK'],
      text: 'Five targets. Decide first: one step or two? Then choose the reagents for each arrow.' },
    { id: 'quiz-B', part: 2, kind: 'quiz', quiz: 'B', title: 'Checkpoint 2', text: '' },

    { id: 'results', part: 3, kind: 'results', title: 'Results', text: '' }
  ],

  /* Every prediction, with its key. Never graded; tools/validate.js checks
     every key against the model. */
  PREDICT: {
    movebr: { q: 'To make 1-bromo-2-methylbutane from 2-bromo-2-methylbutane (both drawn), which alkene do you need first?',
      fig: { pair: [{ smiles: 'CCC(C)(C)Br', name: '2-bromo-2-methylbutane' }, { smiles: 'BrCC(C)CC', name: '1-bromo-2-methylbutane' }], captions: ['start', 'target'] },
      choices: [{ alk: 'mb1' }, { alk: 'mb2' }], answer: 0, why: '' },
    movepi: { q: 'To make 2-methylbut-1-ene from 2-methylbut-2-ene (both drawn), which alkyl bromide do you need in the middle?',
      fig: { pair: [{ alk: 'mb2' }, { alk: 'mb1' }], captions: ['start', 'target'] },
      choices: [{ smiles: 'CCC(C)(C)Br', name: '2-bromo-2-methylbutane' }, { smiles: 'CC(C)C(C)Br', name: '2-bromo-3-methylbutane' }], answer: 0, why: '' }
  },

  BIG_IDEAS: [
    'First: carbocation, bridge or one step? Then three questions: which two groups add, Markovnikov or anti-Markovnikov, and syn or anti (it matters only when two new chirality centres form).',
    'A synthesis turns the question round: the product is given and the reagents are asked. Compare the start with the target: which groups were added, where, and on which faces.',
    'When two reagents give the same product, both are right: H₃O⁺ or Hg(OAc)₂ when nothing can rearrange, OsO₄ or cold KMnO₄.',
    'An alkene adds; an alkyl halide is substituted or eliminated. NaOEt eliminates at a 2° or 3° carbon (Zaitsev, the more substituted alkene) but substitutes at a 1° carbon; t-BuOK eliminates even at a 1° carbon (Hofmann, the less substituted alkene).',
    'Move a Br: eliminate, then add HBr (Markovnikov) or HBr with ROOR (anti-Markovnikov). Move a C=C: add HBr, then eliminate with NaOEt or t-BuOK.',
    'Retrosynthesis works backwards from the target: the open arrow ⇒ means "can be made from".'
  ],

  INTRO: {
    title: 'Addition reactions 5: predicting products and planning a synthesis',
    lead: 'Every path is taught: carbocation, bridge and one step. Now you mix them, predict any addition product, and then turn the question round: given a product, choose the reagents that make it, in one step or two.',
    parts: [
      'Part 1, Predicting products: the chart from memory, three questions about the product (worked, partly worked, then yours), seven products built.',
      'Part 2, Planning a synthesis: one-step syntheses, addition or substitution or elimination, moving a Br, moving a C=C, then five plans of your own.'
    ]
  },

  PREREQS: [
    'Modules 2 to 4: carbocations, bridges and one-step additions, every reagent of the chart.',
    'Substitution and elimination: the function of the reagent, SN2 and E2, NaOEt (Zaitsev) and t-BuOK (Hofmann).',
    'Chirality centres, enantiomers and racemic mixtures; syn and anti addition.'
  ],

  /* every addition the lesson shows: never a graded question */
  LESSON: [['mp', 'BH3'], ['chx', 'Br2'], ['mb2', 'O3'],
           ['mb2', 'HBr'], ['mb2', 'HCl'], ['mb2', 'H3O'], ['mb2', 'HBrROOR'], ['mb2', 'Br2'], ['mb2', 'Cl2'], ['mb2', 'Br2H2O'], ['mb2', 'HgOAc'],
           ['mb2', 'RCO3H'], ['mb2', 'BH3'], ['mb2', 'H2'], ['mb2', 'OsO4'],
           ['mch', 'Br2'], ['pent2Z', 'OsO4'], ['mpe1', 'BH3'], ['hex1', 'HBr'], ['emch', 'H2'],
           ['m3b1', 'HCl'], ['hex3Z', 'Br2'], ['mb1', 'HBrROOR'], ['mpe2', 'HBrROOR'], ['ech', 'BH3'], ['mpe2', 'HgOAc'], ['hex2Z', 'OsO4'], ['chx', 'RCO3H'],
           ['mch', 'BH3'], ['m3b1', 'HgOAc'], ['mpe2', 'H3O'], ['pch', 'Br2H2O'], ['mp', 'HBr'],
           ['mb1', 'H3O'], ['hex1', 'Br2H2O'], ['hex3E', 'OsO4']],

  /* every synthesis the lesson works (start, reagents in order): never a graded question */
  ROUTES: [['CCC(C)(C)Br', ['tBuOK', 'HBrROOR']], ['CC(C)CBr', ['tBuOK', 'HBr']], ['CCC(C)Br', ['tBuOK', 'HBrROOR']],
           ['mb2', ['HBr', 'tBuOK']], ['mb1', ['HBr', 'NaOEt']], ['but1', ['HBr', 'NaOEt']],
           ['hex3E', ['OsO4']], ['CCC(C)(C)Br', ['tBuOK', 'BH3']], ['mb1', ['H3O']], ['CC(C)CBr', ['tBuOK', 'OsO4']], ['hex1', ['Br2H2O']]],

  /* the words this module teaches, each with its card in a step */
  WORDS: ['synthesis', 'retrosynthesis']
};
