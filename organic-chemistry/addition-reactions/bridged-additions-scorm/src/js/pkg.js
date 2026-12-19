/* pkg.js: module 3 of the addition-reactions unit, through a bridge (Klein
 * 8.7, 8.10, 8.11): what it teaches, in what order, in what words.
 *
 * Part 1  Bromine makes a bridge: the puzzle a carbocation cannot explain,
 *         Br₂ polarized by the π bond, the bromonium ion, back-side opening
 *         (anti addition), either carbon and either face (both enantiomers).
 *         No meso compounds (the teacher did not teach them this year:
 *         config.js meso: false, and the validator keeps them out)
 * Part 2  Water opens it, and two more bridges: halohydrins, the mercurinium
 *         ion (oxymercuration-demercuration), the protonated epoxide (anti
 *         dihydroxylation), three bridges and one rule, carbocation or bridge
 *
 * LESSON lists every reaction the lesson shows; tools/validate.js fails if
 * one of them is ever a graded question (the graded work is always new).
 */

var PKG = {
  PARTS: [
    { n: 1, name: 'Bromine makes a bridge' },
    { n: 2, name: 'Water opens it, and two more bridges' },
    { n: 3, name: 'Results', results: true }
  ],

  STEPS: [
    { id: 'warmup', part: 1, kind: 'warmup', title: 'From memory',
      text: 'Five things you learned before that this module builds on. Answer from memory; nothing here is graded.',
      items: [
        { from: 'Carbocations', q: 'HBr adds to 2-methylbut-1-ene. Where does the Br go?', fig: { rxn: ['mb1', 'HBr'] },
          choices: ['To the more substituted carbon', 'To the less substituted carbon', 'To either carbon, equally'],
          why: 'Markovnikov: the H goes where it leaves the more stable carbocation, and Br⁻ attacks that carbon, the more substituted one.',
          wrong: ['That is anti-Markovnikov, what HBr does with peroxides. Without them, the more stable carbocation decides.', 'The two carbocations are not equally stable: the 3° one forms much faster.'] },
        { from: 'Racemic mixtures', q: 'Br⁻ attacks this flat carbocation, and the carbon becomes a new chirality centre. What forms?', fig: { cation: ['pent1', 'HBr'] },
          choices: ['A racemic mixture: both enantiomers, equally', 'One enantiomer only', 'One product, drawn with no wedge or dash'],
          why: 'A flat carbocation is attacked from either face equally: both enantiomers in equal amounts, a racemic mixture.',
          wrong: ['Nothing blocks either face of a flat carbocation, so both configurations form.', 'The carbon becomes a chirality centre, so how it is arranged matters: both enantiomers form, and both are drawn.'] },
        { from: 'SN2', q: 'In SN2 the nucleophile attacks this carbon as the Br leaves. From where, and with what result?', fig: { smiles: 'CC[C@@H](C)Br', name: '(R)-2-bromobutane' },
          choices: ['The back side: inversion of configuration', 'The front side: the configuration is kept', 'Either face: a racemic mixture'],
          why: 'Back-side attack, opposite the leaving group: the other three groups swing over like an umbrella, inversion of configuration.',
          wrong: ['The leaving group blocks the front side: SN2 attacks from the back side.', 'Either face is SN1, through a flat carbocation. SN2 has no carbocation.'] },
        { from: 'Chirality', q: 'These two molecules are mirror images that cannot be laid on top of each other. What are they called?',
          fig: { pair: [{ smiles: 'CCC[C@@H](C)Br', noName: true }, { smiles: 'CCC[C@H](C)Br', noName: true }], captions: ['', ''] },
          choices: ['Enantiomers', 'Constitutional isomers', 'The same compound'],
          why: 'Mirror images that cannot be laid on top of each other are enantiomers: here, the two 2-bromopentanes.',
          wrong: ['Constitutional isomers have their atoms bonded in a different order. Here the order is the same; only the 3D arrangement differs.',
                  'Try laying one on the other: the Br and the H trade places. They are not the same compound.'] },
        { from: 'Polarizability', q: 'Which atom has the electron cloud that is most easily pushed aside (the most polarizable)?',
          choices: ['Br', 'Cl', 'F'],
          why: 'Br is the largest of the three: its outer electrons are farthest from the nucleus and held least tightly, so a neighbour can push them aside most easily.',
          wrong: ['Cl is smaller than Br: its electrons are held more tightly.', 'F is the smallest: its electrons are held the most tightly of all.'] }
      ] },
    { id: 'puzzle', part: 1, kind: 'puzzle', title: 'A puzzle: no carbocation', alk: 'chx',
      text: 'Br₂ adds across a C=C too. If it went through a carbocation, as HBr does, we could predict the products. Predict, then see what the experiment finds.' },
    { id: 'polar', part: 1, kind: 'polar', title: 'Bromine becomes an electrophile',
      text: 'Br–Br is nonpolar. So why would an electron-rich π bond attack it? Predict, then move Br₂ toward the π bond.' },
    { id: 'bromonium', part: 1, kind: 'bromonium', title: 'The bromonium ion',
      problems: [['chx', 'Br2', 'worked'], ['but2Z', 'Br2', [0]], ['mp', 'Br2', null]],
      text: 'Step 1 makes a bridge in one step, with three arrows. The first problem is worked; in the second one arrow is given; the third is yours.' },
    { id: 'anti', part: 1, kind: 'anti', title: 'Back-side attack: anti addition', alk: 'but2Z',
      problems: [['chx', 'Br2', [0]], ['propene', 'Br2', null]],
      text: 'Step 2 opens the bridge. Predict which face the second Br goes to, watch it in 3D, then draw the arrows.' },
    { id: 'either', part: 1, kind: 'either', title: 'Either carbon, either face', alk: 'but2Z',
      sort: [['hex3Z', 'Br2'], ['dmb2', 'Br2'], ['chx', 'Cl2'], ['pent1', 'Br2'], ['mp', 'Cl2'], ['oct4Z', 'Cl2']],
      text: 'The bridge can be opened at either carbon, and it forms on either face. Predict, then open the bridge of (Z)-but-2-ene at each carbon in 3D.' },
    { id: 'quiz-A', part: 1, kind: 'quiz', quiz: 'A', title: 'Checkpoint 1', text: '' },

    { id: 'halohydrin', part: 2, kind: 'halohydrin', title: 'Water opens it: halohydrins', alk: 'mp',
      problems: [['mch', 'Br2H2O', [0]]],
      text: 'In water, the bridge meets far more water molecules than Br⁻. Predict where the OH goes, then draw the steps.' },
    { id: 'oxymerc', part: 2, kind: 'oxymerc', title: 'The mercurinium ion', alk: 'dm33b1',
      text: 'Hg(OAc)₂ makes a bridge too. Predict the alcohol, then compare it with what H₃O⁺ gives from the same alkene.' },
    { id: 'epoxide', part: 2, kind: 'epoxide', title: 'The protonated epoxide', alk: 'chx',
      problems: [['but2Z', 'RCO3H', [0]]],
      text: 'A peroxy acid gives the C=C one O atom, an epoxide; H₃O⁺ turns the epoxide into a bridge. Predict, play it, then draw it.' },
    { id: 'three', part: 2, kind: 'three', title: 'Three bridges, one rule', alk: 'chx',
      text: 'The bromonium ion, the mercurinium ion and the protonated epoxide side by side. Match each bridge to its reagents and its product.' },
    { id: 'predict', part: 2, kind: 'predict', title: 'Carbocation or bridge?',
      problems: [['mb2', 'Br2H2O', 'worked'], ['m4p2E', 'Br2', 'faded'], ['m3p1', 'HBr', 'alone'], ['mcy', 'HgOAc', 'alone'], ['pent2Z', 'RCO3H', 'alone'], ['hex1', 'Cl2H2O', 'alone']],
      text: 'Build each product the way the mechanism makes it. First decide: carbocation or bridge?' },
    { id: 'quiz-B', part: 2, kind: 'quiz', quiz: 'B', title: 'Checkpoint 2', text: '' },

    { id: 'results', part: 3, kind: 'results', title: 'Results', text: '' }
  ],

  /* Every prediction, with its key. Never graded; tools/validate.js checks
     every key against the model. */
  PREDICT: {
    puzzle: { q: 'Br₂ adds to cyclohexene. If step 1 made a flat carbocation, as HBr does, which products would form?', fig: { rxn: ['chx', 'Br2'] },
      choices: ['Both the cis and the trans product', 'Only the trans product', 'Only the cis product'], answer: 0,
      why: 'A flat carbocation is attacked from either face, so a carbocation would give both: the second Br on the same face as the first (cis) or the opposite face (trans).' },
    polar: { q: 'Br₂ comes down onto the π bond of ethylene. Where are the electrons of the Br–Br bond pushed?', fig: { viz: 'polarize', p: 0 },
      choices: ['Away from the π bond, toward the far Br', 'Toward the π bond, onto the near Br', 'Nowhere: Br–Br is nonpolar and stays that way'], answer: 0,
      why: 'Electrons repel electrons: the electron-rich π bond pushes the Br–Br bond’s pair toward the far Br. The near Br becomes δ+, an electrophile.' },
    anti: { q: 'Br⁻ attacks this bromonium ion from cyclohexene. Where does the new Br end up, compared with the Br of the bridge?', fig: { bridged: ['chx', 'Br2'] },
      choices: ['On the opposite face (anti)', 'On the same face (syn)', 'On either face, equally'], answer: 0, compact: true, why: '' },
    either: { q: 'Br⁻ can open this bromonium ion from (Z)-but-2-ene at either carbon, always from the back side. What forms?', fig: { bridged: ['but2Z', 'Br2'] },
      choices: ['A pair of enantiomers, in equal amounts', 'One enantiomer only', 'Two products that are not mirror images'], answer: 0, why: '' },
    halohydrin: { q: 'Br₂ in water adds to 2-methylpropene. Which product forms?', fig: { rxn: ['mp', 'Br2H2O'] },
      choices: [{ products: ['mp', 'Br2H2O'] }, { smiles: 'OCC(C)(C)Br', name: '2-bromo-2-methylpropan-1-ol' }, { products: ['mp', 'Br2'] }], answer: 0,
      check: { product: ['mp', 'Br2H2O'] },
      why: 'The OH goes to the more substituted carbon and the Br to the CH₂ end: a bromohydrin. Water, not Br⁻, opens the bridge. Next: why there?' },
    oxymerc: { q: 'Hg(OAc)₂ in water, then NaBH₄, adds H and OH to 3,3-dimethylbut-1-ene. Which alcohol forms?', fig: { rxn: ['dm33b1', 'HgOAc'] },
      choices: [{ products: ['dm33b1', 'HgOAc'] }, { products: ['dm33b1', 'H3O'] }, { smiles: 'OCCC(C)(C)C', name: '3,3-dimethylbutan-1-ol' }], answer: 0,
      check: { product: ['dm33b1', 'HgOAc'] }, why: '' },
    epoxide: { q: 'Cyclohexene with RCO₃H, then H₃O⁺, gains two OH groups. On which faces?', fig: { rxn: ['chx', 'RCO3H'] },
      choices: [{ products: ['chx', 'RCO3H'] }, { syn: ['chx', 'RCO3H'] }, { smiles: 'OC1CCCCC1', name: 'cyclohexanol' }], answer: 0,
      check: { product: ['chx', 'RCO3H'] }, why: '' }
  },

  BIG_IDEAS: [
    'Carbocation, bridge or one step: ask it first. Br₂, Cl₂, Hg(OAc)₂ and a protonated epoxide go through a bridge.',
    'A bridge is a three-membered ring: the two carbons of the old C=C and an atom with a + charge (the bromonium ion, the mercurinium ion, the protonated epoxide). There is no free carbocation, so nothing rearranges.',
    'Br–Br is nonpolar, but the π bond pushes its electrons to the far Br: an induced dipole. The near Br is δ+, and the π bond attacks it.',
    'The nucleophile opens the bridge from the back side, as in SN2: the two new groups end up on opposite faces, anti addition.',
    'A new chirality centre made through a bridge forms both ways round: the bridge forms on the top face or the bottom face equally, and either carbon can be opened. Both enantiomers form in equal amounts (a racemic mixture), each one anti.',
    'The nucleophile attacks the more substituted carbon: it carries more of the + charge. In water, water opens the bridge: a bromohydrin, the OH on the more substituted carbon.',
    'Oxymercuration-demercuration adds H and OH, Markovnikov, with no rearrangement. A peroxy acid makes an epoxide; H₃O⁺ opens it anti: a trans diol (anti dihydroxylation).'
  ],

  INTRO: {
    title: 'Addition reactions 3: through a bridge',
    lead: 'Br₂, Cl₂, Hg(OAc)₂ and peroxy acids add across a C=C through a bridge: a three-membered ring with a + charge. How the bridge is opened decides which faces and which carbons get the new groups.',
    parts: [
      'Part 1, Bromine makes a bridge: why Br₂ cannot be going through a carbocation, how Br₂ becomes an electrophile, the bromonium ion, back-side attack and anti addition, and why both enantiomers form.',
      'Part 2, Water opens it, and two more bridges: halohydrins, oxymercuration-demercuration, epoxides and anti dihydroxylation. Then you decide carbocation or bridge yourself.'
    ]
  },

  PREREQS: [
    'Module 2: Markovnikov addition, carbocations and their rearrangements, racemic mixtures.',
    'SN2: back-side attack and inversion of configuration.',
    'Chirality centres and enantiomers.',
    'Klein’s four arrow patterns: proton transfer, nucleophilic attack, loss of a leaving group, carbocation rearrangement.',
    'Polarizability: a large atom’s electron cloud is easily pushed aside.'
  ],

  /* every reaction the lesson shows (word cards included): never a graded question */
  LESSON: [['chx', 'Br2'], ['but2Z', 'Br2'], ['mp', 'Br2'], ['propene', 'Br2'], ['hex3Z', 'Br2'], ['dmb2', 'Br2'],
           ['chx', 'Cl2'], ['mp', 'Cl2'], ['oct4Z', 'Cl2'], ['pent1', 'Br2'], ['mp', 'Br2H2O'], ['mch', 'Br2H2O'], ['mch', 'Br2'], ['dm33b1', 'HgOAc'], ['dm33b1', 'H3O'],
           ['dm33b1', 'Br2'], ['chx', 'RCO3H'], ['but2Z', 'RCO3H'], ['chx', 'HgOAc'], ['mb2', 'Br2H2O'], ['m4p2E', 'Br2'], ['m3p1', 'HBr'], ['mcy', 'HgOAc'],
           ['pent2Z', 'RCO3H'], ['hex1', 'Cl2H2O'], ['mp', 'HBr'], ['chx', 'HBr']],

  /* the words this module teaches, each with its card in a step */
  WORDS: ['bridge', 'inducedDipole', 'bromonium', 'antiAddition', 'bromohydrin', 'mercurinium', 'oxymerc', 'peroxyAcid', 'epoxide', 'protEpoxide']
};
