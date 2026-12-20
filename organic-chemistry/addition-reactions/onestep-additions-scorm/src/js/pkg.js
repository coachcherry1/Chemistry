/* pkg.js: module 4 of the addition-reactions unit, in one step (Klein 8.8,
 * 8.9, 8.12 and 8.13): what it teaches, in what order, in what words.
 *
 * Part 1  Hydroboration-oxidation: no intermediate means syn; the B–H bond
 *         (B δ+, H δ−) and where the B goes; the step drawn; the OH where the
 *         B was; which way to add water
 * Part 2  Hydrogenation, OsO₄ and ozonolysis: H₂ on a metal, syn
 *         dihydroxylation beside anti, cutting a C=C into two C=O, working
 *         backwards, then every path mixed on the builder
 *
 * No meso compounds (the teacher did not teach them this year: config.js
 * meso: false, and the validator keeps them out): every syn addition here
 * makes a pair of enantiomers or one product with no chirality centre.
 *
 * LESSON lists every reaction the lesson shows; tools/validate.js fails if
 * one of them is ever a graded question (the graded work is always new).
 */

var PKG = {
  PARTS: [
    { n: 1, name: 'Hydroboration-oxidation' },
    { n: 2, name: 'Hydrogenation, OsO₄ and ozonolysis' },
    { n: 3, name: 'Results', results: true }
  ],

  STEPS: [
    { id: 'warmup', part: 1, kind: 'warmup', title: 'From memory',
      text: 'Five things you learned before that this module builds on. Answer from memory; nothing here is graded.',
      items: [
        { from: 'Bridges', q: 'Which path does Br₂ in water take with 2-methylbut-2-ene?', fig: { rxn: ['mb2', 'Br2H2O'] },
          choices: ['Through a bridge, a bromonium ion', 'Through a free carbocation'],
          why: 'Br₂ makes a bridge: a bromonium ion holds both carbons, so there is no free carbocation and nothing rearranges.',
          wrong: ['An H⁺ makes a carbocation. Br₂ makes a bridge: both carbons stay bonded to the Br⁺.'] },
        { from: 'Anti addition', q: 'Br₂ adds to cyclohexene. What kind of addition is this?', fig: { products: ['chx', 'Br2'] },
          choices: ['Anti addition', 'Markovnikov addition', 'A carbocation rearrangement'],
          why: 'One Br on a wedge, one on a dash: opposite faces, anti addition. The bridge is opened from the back side.',
          wrong: ['Markovnikov is about which carbon gets which group. Here both groups are Br; the question is the faces.', 'Nothing moved in the skeleton: the ring is unchanged.'] },
        { from: 'Markovnikov', q: 'HBr adds to 2-methylpent-1-ene. Where does the Br go?', fig: { rxn: ['mpe1', 'HBr'] },
          choices: ['To the more substituted carbon', 'To the less substituted carbon', 'To either carbon, equally'],
          why: 'The H goes where it leaves the more stable carbocation, and Br⁻ attacks that carbon: the more substituted one (Markovnikov).',
          wrong: ['That is anti-Markovnikov, what HBr does with peroxides.', 'The two carbocations are not equally stable: the 3° one forms much faster.'] },
        { from: 'Electronegativity', q: 'Two atoms share a pair of electrons in a bond. Which one pulls the pair closer?',
          choices: ['The one with the larger electronegativity', 'The larger atom', 'The atom with more bonds'],
          why: 'Electronegativity is exactly that pull: the atom with the larger value holds the shared pair closer and becomes δ−.',
          wrong: ['Size alone does not decide it: compare the electronegativities.', 'The number of bonds does not decide it: compare the electronegativities.'] },
        { from: 'Aldehydes and ketones', q: 'Which of these is a ketone?',
          choices: [{ smiles: 'CCC(C)=O', noName: true }, { smiles: 'CCCC=O', noName: true }, { smiles: 'CCCCO', noName: true }],
          why: 'In a ketone the C=O carbon is bonded to two carbons: butan-2-one.',
          wrong: ['The C=O carbon carries an H (at the end of the chain): that is an aldehyde, butanal.', 'There is no C=O at all: that is an alcohol, butan-1-ol.'] }
      ] },
    { id: 'syn', part: 1, kind: 'syn', title: 'No intermediate: syn',
      text: 'In a bridge, the two new groups arrive one at a time, from opposite sides. What if both new bonds form at the same moment? Predict, then watch.' },
    { id: 'boron', part: 1, kind: 'boron', title: 'B is δ+, H is δ−', alk: 'mp',
      text: 'BH₃ adds H and B across a C=C in one step. Predict which carbon gets the B, then see why.' },
    { id: 'hbmech', part: 1, kind: 'hbmech', title: 'Hydroboration in one step',
      problems: [['mp', 'BH3', 'worked'], ['mb2', 'BH3', [0]], ['hex1', 'BH3', null]],
      text: 'Two arrows, both at once. The first problem is worked; in the second one arrow is given; the third is yours.' },
    { id: 'oxidation', part: 1, kind: 'oxidation', title: 'The OH goes where the B was', alk: 'mch',
      problems: [['ech', 'BH3', 'worked'], ['mpe1', 'BH3', 'faded'], ['m4p1', 'BH3', 'alone']],
      text: 'H₂O₂ with NaOH puts an OH exactly where the B was. Predict the product, then build three.' },
    { id: 'water3', part: 1, kind: 'water3', title: 'Which way to add water?', alk: 'dm33b1',
      /* p: the reagents given, pick the product; r: the alcohol wanted, pick the reagents */
      cards: [['m3b1', 'BH3', 'p'], ['m3b1', 'HgOAc', 'r'], ['mb1', 'BH3', 'r'], ['mpe2', 'H3O', 'p'], ['hept1', 'BH3', 'r'], ['mpe2', 'BH3', 'p']],
      text: 'Three ways to add H and OH, three different alcohols. Compare them on one alkene, then match alcohols and reagents.' },
    { id: 'quiz-A', part: 1, kind: 'quiz', quiz: 'A', title: 'Checkpoint 1', text: '' },

    { id: 'hydrogenation', part: 2, kind: 'hydrogenation', title: 'H₂ on a metal',
      sort: [['ech', 'H2'], ['emch', 'H2'], ['mb2', 'H2'], ['m3h3E', 'H2']],
      text: 'H₂ adds across a C=C only with a metal. Predict from which side, then watch it happen on the metal.' },
    { id: 'osmium', part: 2, kind: 'osmium', title: 'Syn dihydroxylation', alk: 'mch',
      text: 'OsO₄ adds two OH groups. Predict the faces, then compare with the peroxy acid route.' },
    { id: 'ozone', part: 2, kind: 'ozone', title: 'Ozonolysis cuts the C=C',
      problems: [['mb2', 'O3', 'worked'], ['mch', 'O3', 'alone'], ['mcy', 'O3', 'alone'], ['iso', 'O3', 'alone'], ['mchd14', 'O3', 'alone']],
      text: 'O₃ adds in one step too, but then the C=C is cut in two. Cut it, then put an O on each end. A molecule can have more than one C=C: O₃ cuts every one.' },
    { id: 'backwards', part: 2, kind: 'backwards', title: 'Work backwards',
      cards: [['hex3E', 'mpe2', 'm4p1'], ['mpe2', 'mb2', 'hex3E'], ['mb1', 'mpe1', 'mb2'], ['chd13', 'chd14', 'hex15']],
      text: 'Work backwards: which alkene was cut to give these pieces? Join the two C=O carbons with a double bond.' },
    { id: 'predict', part: 2, kind: 'predict', title: 'Carbocation, bridge or one step?',
      problems: [['mpe2', 'BH3', 'worked'], ['pent2Z', 'OsO4', 'faded'], ['m3p1', 'H3O', 'alone'], ['hex1', 'Cl2H2O', 'alone'], ['m3h3E', 'BH3', 'alone'], ['hept1', 'HBrROOR', 'alone']],
      text: 'Build each product the way the mechanism makes it. First decide: carbocation, bridge or one step?' },
    { id: 'quiz-B', part: 2, kind: 'quiz', quiz: 'B', title: 'Checkpoint 2', text: '' },

    { id: 'results', part: 3, kind: 'results', title: 'Results', text: '' }
  ],

  /* Every prediction, with its key. Never graded; tools/validate.js checks
     every key against the model. */
  PREDICT: {
    syn: { q: 'OsO₄ makes both new C–O bonds at the same moment, with no intermediate. Where do the two new groups end up?', fig: { viz: 'together', p: 0 },
      choices: ['On the same face of the C=C', 'On opposite faces of the C=C', 'On either face, at random'], answer: 0, why: '' },
    boron: { q: 'BH₃ adds to 2-methylpropene. Which carbon gets the B?', fig: { rxn: ['mp', 'BH3'] },
      choices: ['The CH₂ carbon, the less substituted one', 'The carbon with two CH₃ groups, the more substituted one'], answer: 0, why: '' },
    oxidation: { q: '1-Methylcyclohexene with BH₃, then H₂O₂ and NaOH. Which product forms?', fig: { rxn: ['mch', 'BH3'] },
      choices: [{ products: ['mch', 'BH3'] }, { products: ['mch', 'H3O'] }, { smiles: 'C[C@@H]1CCCC[C@@H]1O', name: 'cis-2-methylcyclohexanol' }], answer: 0,
      check: { product: ['mch', 'BH3'] }, why: '' },
    water3: { q: 'Which alcohol does 3,3-dimethylbut-1-ene give with BH₃, then H₂O₂ and NaOH?', fig: { rxn: ['dm33b1', 'BH3'] },
      choices: [{ products: ['dm33b1', 'BH3'] }, { products: ['dm33b1', 'HgOAc'] }, { products: ['dm33b1', 'H3O'] }], answer: 0,
      check: { product: ['dm33b1', 'BH3'] }, why: '' },
    hydrogenation: { q: 'The alkene lies flat on the metal, which holds the H atoms. From which side do the two H atoms add?', fig: { viz: 'metal', p: 0.6 },
      choices: ['Both from the metal’s side: syn', 'One from each side: anti', 'From either side, at random'], answer: 0, why: '' },
    osmium: { q: 'OsO₄, then NaHSO₃ in water, adds two OH groups to 1-methylcyclohexene. Which product forms?', fig: { rxn: ['mch', 'OsO4'] },
      choices: [{ products: ['mch', 'OsO4'] }, { products: ['mch', 'RCO3H'] }, { smiles: 'CC1(O)CCCCC1', name: '1-methylcyclohexanol' }], answer: 0,
      check: { product: ['mch', 'OsO4'] }, why: '' },
    ozone: { q: 'O₃, then DMS, reacts with 2-methylbut-2-ene. What do you expect?', fig: { rxn: ['mb2', 'O3'] },
      choices: ['The C=C is cut: two molecules, each with a C=O', 'Two OH groups add, as with OsO₄', 'An epoxide forms, as with a peroxy acid'], answer: 0, why: '' }
  },

  BIG_IDEAS: [
    'Carbocation, bridge or one step: ask it first. BH₃, H₂ on a metal, OsO₄ (or cold KMnO₄) and O₃ add in one step.',
    'In one step both new bonds form at the same moment, from the same side: syn addition. There is no intermediate, so nothing rearranges.',
    'Hydroboration: H (2.1) is more electronegative than B (2.0), so B is δ+ and H δ−. The π bond attacks the B; the H moves to the other carbon, which holds the δ+ better when it is the more substituted one. The bulky B also fits better at the less crowded carbon.',
    'H₂O₂, NaOH puts an OH where the B was: hydroboration-oxidation adds H and OH anti-Markovnikov and syn.',
    'Three ways to add water: H₃O⁺ (carbocation: Markovnikov, may rearrange), Hg(OAc)₂ then NaBH₄ (bridge: Markovnikov, no rearrangement), BH₃ then H₂O₂, NaOH (one step: anti-Markovnikov, syn).',
    'H₂ with Pt, Pd or Ni adds two H atoms from the metal’s side: syn. The metal is a heterogeneous catalyst. OsO₄ (or cold KMnO₄) adds two OH groups syn; a peroxy acid then H₃O⁺ adds them anti.',
    'Ozonolysis (O₃, then DMS) cuts the C=C: each of its carbons becomes C=O, an aldehyde where it carried an H, a ketone where it carried two carbons. O₃ cuts every C=C: a diene gives four C=O, and a ring with two C=C falls apart into two pieces. Joining the C=O carbons in pairs with double bonds gives the alkene back.'
  ],

  INTRO: {
    title: 'Addition reactions 4: in one step',
    lead: 'Some reagents add across a C=C with no intermediate at all: both new bonds form at the same moment, from the same side. Hydroboration-oxidation, hydrogenation, OsO₄ and ozonolysis all work this way.',
    parts: [
      'Part 1, Hydroboration-oxidation: why one step means syn, why the B goes to the less substituted carbon, the step drawn with two arrows, the OH where the B was, and which way to add water.',
      'Part 2, Hydrogenation, OsO₄ and ozonolysis: H₂ on a metal, syn dihydroxylation beside anti, cutting a C=C into two C=O (and a diene’s two C=C), working backwards, then every path mixed.'
    ]
  },

  PREREQS: [
    'Modules 2 and 3: carbocations (Markovnikov, rearrangements) and bridges (anti addition, no rearrangement).',
    'Electronegativity: the atom with the larger value pulls a shared pair closer (H 2.1, B 2.0).',
    'Concerted: bonds breaking and forming in the same step, as in SN2 and E2.',
    'Chirality centres, enantiomers and racemic mixtures.',
    'Aldehydes and ketones: a C=O at the end of a chain or between two carbons.'
  ],

  /* every reaction the lesson shows (word cards included): never a graded question */
  LESSON: [['mp', 'BH3'], ['mb2', 'BH3'], ['hex1', 'BH3'], ['mch', 'BH3'], ['mch', 'H3O'], ['ech', 'BH3'], ['mpe1', 'BH3'], ['m4p1', 'BH3'],
           ['dm33b1', 'BH3'], ['dm33b1', 'HgOAc'], ['dm33b1', 'H3O'], ['m3b1', 'BH3'], ['m3b1', 'H3O'], ['m3b1', 'HgOAc'], ['mb1', 'BH3'], ['mb1', 'H3O'],
           ['mb1', 'HgOAc'], ['hept1', 'BH3'], ['hept1', 'H3O'], ['hept1', 'HgOAc'], ['mpe2', 'BH3'], ['mpe2', 'H3O'], ['mpe2', 'HgOAc'], ['ech', 'H2'], ['emch', 'H2'], ['mb2', 'H2'], ['m3h3E', 'H2'], ['mch', 'OsO4'], ['mch', 'RCO3H'],
           ['pent2Z', 'OsO4'], ['pent2Z', 'RCO3H'], ['mb2', 'O3'], ['mch', 'O3'], ['mcy', 'O3'], ['mb2', 'OsO4'], ['hex3E', 'O3'], ['mpe2', 'O3'],
           ['m4p1', 'O3'], ['mb1', 'O3'], ['mpe1', 'O3'], ['iso', 'O3'], ['mchd14', 'O3'], ['chd13', 'O3'], ['chd14', 'O3'], ['hex15', 'O3'], ['m3p1', 'H3O'], ['hex1', 'Cl2H2O'], ['m3h3E', 'BH3'], ['hept1', 'HBrROOR'],
           ['mb2', 'Br2H2O'], ['chx', 'Br2'], ['mpe1', 'HBr']],

  /* the words this module teaches, each with its card in a step */
  WORDS: ['synAddition', 'hydroborationOx', 'catHydrogenation', 'heteroCatalyst', 'synDihydroxylation', 'ozonolysis']
};
