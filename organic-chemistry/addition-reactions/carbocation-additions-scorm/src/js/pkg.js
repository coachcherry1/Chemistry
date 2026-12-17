/* pkg.js: module 2 of the addition-reactions unit, through a carbocation
 * (Klein 8.5 and 8.6): what it teaches, in what order, in what words.
 *
 * Part 1  Where the H goes: Markovnikov, the more stable carbocation, the
 *         mechanism (proton transfer, then nucleophilic attack), either face
 * Part 2  Shifts, water and peroxides: carbocation rearrangements,
 *         acid-catalyzed hydration (three steps, the oxonium ion, dilute or
 *         concentrated acid), HBr with peroxides, predicting the products
 *
 * LESSON lists every reaction the lesson shows; tools/validate.js fails if
 * one of them is ever a graded question (the graded work is always new).
 */

var PKG = {
  PARTS: [
    { n: 1, name: 'Where the H goes' },
    { n: 2, name: 'Shifts, water and peroxides' },
    { n: 3, name: 'Results', results: true }
  ],

  STEPS: [
    { id: 'warmup', part: 1, kind: 'warmup', title: 'From memory',
      text: 'Five things you learned before that this module builds on. Answer from memory; nothing here is graded.',
      items: [
        { from: 'Carbocations', q: 'Which carbocation is the most stable?', choices: [{ cation: ['mp', 'HBr'] }, { cation: ['propene', 'HBr'] }, { cation: ['propene', null, 1] }],
          why: 'A 3° carbocation is the most stable: three alkyl groups are electron-donating and spread out its + charge.',
          wrong: ['That is a 2° carbocation: two alkyl groups. A 3° one has three, and is more stable.', 'That is a 1° carbocation: one alkyl group. It is the least stable of the three.'] },
        { from: 'Arrow patterns', q: 'Which of Klein’s patterns is this step?', fig: { mech: ['m3b1', 'HCl', 1] },
          choices: ['Carbocation rearrangement', 'Nucleophilic attack', 'Proton transfer', 'Loss of a leaving group'],
          why: 'An H next to the C⁺ moves over with its pair of electrons: a carbocation rearrangement (a hydride shift).',
          wrong: ['Nucleophilic attack makes a new bond from a lone pair or a π bond to an electrophile. Here an H moves within the carbocation.',
                  'In a proton transfer the H moves without its electrons, from one molecule to another. Here it moves with its pair.',
                  'Nothing leaves here: an H moves to the carbon next door.'] },
        { from: 'SN1', q: 'In SN1, the nucleophile attacks a flat carbocation like this one. From which side?', fig: { cation: ['mp', 'HBr'] },
          choices: ['Either face, equally', 'Only the back side', 'Only the side the leaving group left'],
          why: 'The carbocation is flat, with an empty p orbital above and below: either face equally. That is why SN1 gives both configurations.',
          wrong: ['Back-side attack is SN2, where the leaving group is still attached. A flat carbocation has no back side.', 'Both faces are equally open on a flat carbocation.'] },
        { from: 'Chirality', q: 'These two molecules are mirror images that cannot be laid on top of each other. What are they called?',
          fig: { pair: [{ smiles: 'CC[C@@H](C)Cl', noName: true }, { smiles: 'CC[C@H](C)Cl', noName: true }], captions: ['', ''] },
          choices: ['Enantiomers', 'Meso compounds', 'The same compound', 'Constitutional isomers'],
          why: 'Mirror images that cannot be laid on top of each other are enantiomers: here, the two 2-chlorobutanes.',
          wrong: ['A meso compound is one molecule with an internal mirror plane. These two are different molecules.', 'Try laying one on the other: the Cl and the H trade places. They are not the same compound.', 'Constitutional isomers have their atoms bonded in a different order. Here the order is the same; only the 3D arrangement differs.'] },
        { from: 'Alkenes and addition', q: 'Hydrohalogenation adds which two groups across the C=C?', choices: ['H and a halogen (Cl, Br or I)', 'H and OH', 'Two halogen atoms', 'H and H'],
          why: 'hydro- (H) + halogen: H and X.',
          wrong: ['H and OH is hydration.', 'Two halogens is halogenation.', 'H and H is hydrogenation.'] }
      ] },
    { id: 'where', part: 1, kind: 'where', title: 'Where does the Br go?', alk: 'mp', reagent: 'HBr',
      text: 'An unsymmetrical alkene could give two products with HBr. Predict, then watch which one forms.' },
    { id: 'why', part: 1, kind: 'why', title: 'Why: the more stable carbocation', alk: 'mp', reagent: 'HBr',
      text: 'Step 1 decides it. Look at the two carbocations the π bond could make, then race molecules over the two hills.' },
    { id: 'mech1', part: 1, kind: 'mechWorked', title: 'The mechanism, worked', alk: 'mp', reagent: 'HBr',
      text: 'The mechanism has two steps: proton transfer, then nucleophilic attack. The arrows are drawn for you: play each step, then say what happened.' },
    { id: 'mech2', part: 1, kind: 'mechYours', title: 'The mechanism, your turn', problems: [['mch', 'HBr', [0]], ['but1', 'HCl', null]],
      text: 'Now you draw the arrows. In the first problem one arrow is given; in the second, none.' },
    { id: 'faces', part: 1, kind: 'faces', title: 'Either face of the carbocation', alk: 'pent1', reagent: 'HBr',
      sort: [['propene', 'HI'], ['mb2', 'HCl'], ['hex1', 'HBr'], ['mcy', 'HBr'], ['hex3E', 'HCl'], ['dmb2', 'HCl']],
      text: 'The carbocation is flat. Predict, then let Br⁻ attack from each face. One new word, then sort six additions.' },
    { id: 'quiz-A', part: 1, kind: 'quiz', quiz: 'A', title: 'Checkpoint 1', text: '' },

    { id: 'shift', part: 2, kind: 'shift', title: 'Carbocations rearrange', problems: [['m3b1', 'HCl'], ['dm33b1', 'HBr']],
      text: 'A carbocation can rearrange to a more stable one before the nucleophile arrives. Predict, then draw every step.' },
    { id: 'hydration', part: 2, kind: 'hydration', title: 'Acid-catalyzed hydration', alk: 'mb2',
      text: 'Water adds across the C=C when an acid is present. Predict where the OH goes.' },
    { id: 'hydmech', part: 2, kind: 'hydmech', title: 'Hydration in three steps', problems: [['mb2', 'H3O', 'worked'], ['mch', 'H3O', [0]]],
      text: 'Hydration has three steps: proton transfer, nucleophilic attack, proton transfer. The first problem is worked for you; in the second, one arrow is given.' },
    { id: 'equilibrium', part: 2, kind: 'equilibrium', title: 'Dilute or concentrated acid?', alk: 'mb2',
      text: 'Hydration can run backwards. Predict, then change the amount of water and watch the flask.' },
    { id: 'peroxides', part: 2, kind: 'peroxides', title: 'The exception: HBr with peroxides', alk: 'mp',
      text: 'One reagent breaks the rule. Predict, then compare the products.' },
    { id: 'predict', part: 2, kind: 'predict', title: 'Predict the products',
      problems: [['mpe2', 'HBr', 'worked'], ['pent1', 'HCl', 'faded'], ['m3b1', 'H3O', 'alone'], ['mb2', 'HBrROOR', 'alone'], ['chx', 'H3O', 'alone']],
      text: 'Build each product the way the mechanism makes it: the path, where the H goes, any shift, then the faces.' },
    { id: 'quiz-B', part: 2, kind: 'quiz', quiz: 'B', title: 'Checkpoint 2', text: '' },

    { id: 'results', part: 3, kind: 'results', title: 'Results', text: '' }
  ],

  /* Every prediction, with its key. Never graded; tools/validate.js checks
     every key against the model. */
  PREDICT: {
    where: { q: 'HBr adds to 2-methylpropene. Which product forms?', fig: { rxn: ['mp', 'HBr'] },
      choices: [{ iso: ['mp', 'HBr', 0] }, { smiles: 'CC(C)CBr', name: '1-bromo-2-methylpropane' }], answer: 0,
      check: { product: ['mp', 'HBr'] },
      why: 'The Br goes to the more substituted carbon, and the H to the CH₂ end, which already had more H atoms. Next: why.' },
    hill: { q: 'Which carbocation do you think forms faster from 2-methylpropene?', fig: { alk: 'mp' },
      choices: [{ cation: ['mp', 'HBr'] }, { cation: ['mp', null, 1] }], answer: 0, why: '' },
    faces: { q: 'HBr adds to pent-1-ene. C2 becomes a chirality centre. What forms?', fig: { rxn: ['pent1', 'HBr'], product: 'plain', mark: true },
      choices: ['Both enantiomers, in equal amounts', 'Only one enantiomer', 'Two products that are not mirror images'], answer: 0,
      why: '' },
    shift: { q: 'An H⁺ adds to 3-methylbut-1-ene, leaving this 2° carbocation next to a carbon that carries an H and two CH₃ groups. What happens before Cl⁻ attacks?',
      fig: { pair: [{ alk: 'm3b1' }, { cation: ['m3b1', 'HCl'] }], captions: ['3-methylbut-1-ene', 'after step 1'] },
      choices: ['A hydride shift makes a 3° carbocation', 'Nothing: Cl⁻ attacks the 2° carbocation', 'A methyl shift makes a 3° carbocation'], answer: 0, why: '' },
    hydration: { q: 'Water adds to 2-methylbut-2-ene with an acid catalyst. Which alcohol forms?', fig: { rxn: ['mb2', 'H3O'] },
      choices: [{ iso: ['mb2', 'H3O', 0] }, { smiles: 'CC(O)C(C)C', name: '3-methylbutan-2-ol' }], answer: 0,
      check: { product: ['mb2', 'H3O'] }, why: '' },
    water: { q: 'Hydration and acid-catalyzed dehydration (E1) are one equilibrium, drawn here. To make the alcohol, which acid would you use?', fig: { eq: 'mb2' },
      choices: ['Dilute acid: lots of water', 'Concentrated acid: very little water', 'Either: the water does not matter'], answer: 0, why: '' },
    peroxide: { q: 'HBr with peroxides (ROOR) adds to 2-methylpropene. Where do you think the Br goes?', fig: { rxn: ['mp', 'HBrROOR'] },
      choices: ['To the less substituted carbon', 'To the more substituted carbon, as usual'], answer: 0, compact: true, why: '' }
  },

  BIG_IDEAS: [
    'Carbocation, bridge or one step: ask it first. HX and H₃O⁺ go through a carbocation.',
    'Step 1 is a proton transfer: the π bond takes an H⁺. The H goes where it leaves the more stable (more substituted) carbocation, which forms faster. So the nucleophile ends up on the more substituted carbon: Markovnikov addition.',
    'Step 2 is a nucleophilic attack on the flat carbocation, from either face: a new chirality centre forms both ways, a racemic mixture. No new chirality centre: one product, drawn with no wedge or dash.',
    'A carbocation can rearrange first (a hydride or methyl shift) when that makes it more stable, so these additions give mixtures when a shift is possible.',
    'Acid-catalyzed hydration has three steps: proton transfer, nucleophilic attack by water (an oxonium ion forms), proton transfer. H₃O⁺ is a catalyst: given back at the end.',
    'Hydration and acid-catalyzed dehydration are one equilibrium: dilute acid (lots of water) gives the alcohol, concentrated acid (little water) the alkene (Le Châtelier).',
    'With peroxides (ROOR), HBr adds anti-Markovnikov: Br on the less substituted carbon. Only HBr; the reason comes later in the course.'
  ],

  INTRO: {
    title: 'Addition reactions 2: through a carbocation',
    lead: 'HBr, HCl, HI and water with an acid add across a C=C in two or three steps, through a carbocation. Where the H goes, whether the carbocation rearranges, and which faces it is attacked on decide the product.',
    parts: [
      'Part 1, Where the H goes: Markovnikov addition, why the more stable carbocation wins, the mechanism, and attack from either face.',
      'Part 2, Shifts, water and peroxides: carbocation rearrangements, acid-catalyzed hydration, dilute or concentrated acid, and HBr with peroxides. Then you predict products yourself.'
    ]
  },

  PREREQS: [
    'Module 1: what an addition is, naming alkenes, vinylic carbons and the degree of substitution.',
    'Carbocations: 3° is more stable than 2°, and 2° than 1°.',
    'Klein’s four arrow patterns, from the arrow-pushing activity: proton transfer, nucleophilic attack, loss of a leaving group, carbocation rearrangement.',
    'Chirality centres and enantiomers.',
    'SN1 and E1: the flat carbocation, attacked from either face; acid-catalyzed dehydration.',
    'Le Châtelier’s principle (from chemistry).'
  ],

  /* every reaction the lesson shows: never a graded question */
  LESSON: [['mp', 'HBr'], ['mch', 'HBr'], ['but1', 'HCl'], ['pent1', 'HBr'], ['propene', 'HI'], ['mb2', 'HCl'], ['hex1', 'HBr'], ['mcy', 'HBr'],
           ['hex3E', 'HCl'], ['dmb2', 'HCl'], ['m3b1', 'HCl'], ['dm33b1', 'HBr'], ['mb2', 'H3O'], ['mch', 'H3O'], ['mp', 'HBrROOR'], ['mp', 'HCl'],
           ['mpe2', 'HBr'], ['pent1', 'HCl'], ['m3b1', 'H3O'], ['mb2', 'HBrROOR'], ['chx', 'H3O'], ['propene', 'HBr']],

  /* the words this module teaches, each with its card in a step */
  WORDS: ['regiochemistry', 'markovnikov', 'racemic', 'antiMarkovnikov', 'peroxide', 'acidHydration', 'catalyst', 'oxonium']
};
