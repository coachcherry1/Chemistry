/* pkg.js: module 1 of the addition-reactions unit, alkenes and addition:
 * what it teaches, in what order, in what words.
 *
 * Part 1  Alkenes: what an addition is (the π bond breaks, two σ bonds
 *         form), the six additions named for what they add (words to
 *         picture, then picture to words), alkenes in everyday things,
 *         naming alkenes, the degree of substitution
 * Part 2  Why and how: temperature decides addition or elimination
 *         (ΔG = ΔH − TΔS), and the π bond's first attack, which sets the
 *         path (carbocation, bridge or one step)
 *
 * LESSON lists every reaction the lesson shows; tools/validate.js fails if
 * one of them is ever a graded question (the graded work is always new).
 */

var PKG = {
  PARTS: [
    { n: 1, name: 'Alkenes' },
    { n: 2, name: 'Why and how' },
    { n: 3, name: 'Results', results: true }
  ],

  STEPS: [
    { id: 'warmup', part: 1, kind: 'warmup', title: 'From memory',
      text: 'Four things you learned before that this module builds on. Answer from memory; nothing here is graded.',
      items: [
        { from: 'Arrow patterns', q: 'Which of Klein’s four patterns is this step?', fig: { mech: ['mp', 'HBr', 0] },
          choices: ['Proton transfer', 'Nucleophilic attack', 'Loss of a leaving group', 'Carbocation rearrangement'],
          why: 'Two arrows move the H from Br onto a carbon without its electrons: a proton transfer.',
          wrong: ['A nucleophilic attack is one arrow from a lone pair or π bond to an electrophile. Here two arrows move an H.',
                  'A leaving group takes a pair of electrons and leaves a carbon. Here an H moves from Br to carbon.',
                  'A rearrangement moves a group within one molecule. Here the H moves from HBr to the alkene.'] },
        { from: 'Nucleophiles and electrophiles', q: 'HBr meets ethylene. Which one is the nucleophile?', fig: { pair: [{ alk: 'ethylene' }, { smiles: '[H]Br', name: 'HBr' }] },
          choices: ['Ethylene: its π bond is electron rich', 'HBr: its H carries a δ+ charge', 'Both, equally'],
          why: 'The π bond is electron rich, so ethylene is the nucleophile. The δ+ H of HBr is electron poor: the electrophile.',
          wrong: ['A δ+ H is electron poor: it is attacked, so HBr is the electrophile.', 'One gives a pair of electrons and the other takes it: the π bond gives, the H takes.'] },
        { from: 'σ and π bonds', q: 'A C=C is one σ bond and one π bond. Which one is weaker?', fig: { viz: 'sigmaPi' },
          choices: ['The π bond, above and below the carbons', 'The σ bond, on the line between the carbons', 'Neither: they are equally strong'],
          why: 'p orbitals overlapping side by side hold less tightly than orbitals overlapping head on: the π bond is weaker. It is the bond an addition breaks.',
          wrong: ['The σ bond overlaps head on, on the line between the nuclei: it is the stronger one.', 'Side-by-side overlap is weaker than head-on overlap, so the two bonds differ.'] },
        { from: 'E and Z', q: 'Is this alkene E or Z?', fig: { alk: 'pent2Z', noName: true },
          choices: ['Z: the two chains on the same side', 'E: the two chains on opposite sides', 'Neither: this C=C is not stereogenic'],
          why: 'Each carbon of the C=C carries an H and a chain; the chains rank higher and sit on the same side: Z (together).',
          wrong: ['Look again: both chains point down, on the same side of the C=C.', 'Each carbon of the C=C carries two different groups (an H and a chain), so it is E or Z.'] }
      ] },
    { id: 'addition', part: 1, kind: 'addition', title: 'What is an addition?',
      text: 'Predict which bond breaks, then watch HBr add across the C=C of ethylene, and run it backwards.' },
    { id: 'names', part: 1, kind: 'names', title: 'The name says what adds', alk: 'ethylene',
      order: ['hydrohalogenation', 'hydration', 'hydrogenation', 'halogenation', 'halohydrin', 'dihydroxylation'],
      text: 'Each addition is named for the two groups it adds. Read the word parts, pick the two groups, and the product draws itself. The first one is worked for you.' },
    { id: 'namepics', part: 1, kind: 'namepics', title: 'Name the addition', alk: 'dmb2',
      text: 'Now the other way round: look at what was added, and name the reaction.' },
    { id: 'nature', part: 1, kind: 'nature', title: 'Alkenes are everywhere',
      cards: [
        { smiles: 'C=C', name: 'ethylene', note: 'Fruit gives it off as it ripens. It is made into polyethylene: plastic bags and bottles.' },
        { smiles: 'C=CC', name: 'propylene', note: 'Made into polypropylene: yogurt cups and rope.' },
        { smiles: 'CC1=CCC(CC1)C(=C)C', name: 'limonene', note: 'The smell of oranges and lemons.' },
        { smiles: 'OCCCCCCC/C=C/C=C/C', name: 'codlemone', note: 'The codling moth’s pheromone. Hung in apple orchards, it keeps the moths from finding each other.' }
      ],
      text: 'Tap a carbon of every C=C in each molecule.' },
    { id: 'naming', part: 1, kind: 'naming', title: 'Naming alkenes',
      problems: [['mpe2', 'worked'], ['ethylb1', 'faded'], ['m4p2E', 'alone'], ['dm33b1', 'alone']],
      text: 'Klein’s steps, one at a time: the parent chain, the numbering, the C=C’s number, the branches, then E or Z.' },
    { id: 'subst', part: 1, kind: 'subst', title: 'Degree of substitution',
      tap: ['mb2', 'chx'],
      sort: ['but1', 'mp', 'mcy', 'mch', 'mpe2', 'dmb2'],
      text: 'Count the carbons bonded to the two carbons of the C=C. Tap them, then sort six alkenes.' },
    { id: 'quiz-A', part: 1, kind: 'quiz', quiz: 'A', title: 'Checkpoint 1', text: '' },

    { id: 'temperature', part: 2, kind: 'temperature', title: 'Addition or elimination? Temperature decides',
      text: 'An addition and the elimination that undoes it are one equilibrium. Predict, then look at the bonds and change the temperature.' },
    { id: 'paths', part: 2, kind: 'paths', title: 'The π bond attacks first', alk: 'propene', reagent: 'HBr',
      text: 'The π bond is electron rich. Predict what it attacks, draw the arrows of that first step, then meet the three paths.' },
    { id: 'quiz-B', part: 2, kind: 'quiz', quiz: 'B', title: 'Checkpoint 2', text: '' },

    { id: 'results', part: 3, kind: 'results', title: 'Results', text: '' }
  ],

  /* Every prediction, with its key. Never graded. */
  PREDICT: {
    addition: { q: 'HBr adds across the C=C of ethylene. Which bond of the double bond breaks?', fig: { pair: [{ alk: 'ethylene' }, { smiles: '[H]Br', name: 'HBr' }] },
      choices: ['The π bond', 'The σ bond', 'Both bonds of the C=C'], answer: 0, compact: true,
      why: 'The π bond is the weaker of the two: it breaks, and the σ bond between the carbons stays. Watch it happen.' },
    temp: { q: 'Adding HBr to ethylene and the elimination that undoes it are one equilibrium, drawn here. At which temperature does the addition win?',
      fig: { eqx: ['ethylene', 'H', 'Br'] },
      choices: ['Low temperature (cold)', 'High temperature (hot)', 'The temperature makes no difference'], answer: 0, why: '' },
    attack: { q: 'HBr meets propene. The π bond is electron rich. What does it attack first?', fig: { pair: [{ alk: 'propene' }, { smiles: '[H]Br', name: 'HBr' }] },
      choices: ['The H of HBr, which carries a δ+ charge', 'The Br of HBr, which carries a δ− charge', 'Nothing: Br⁻ attacks the C=C first'], answer: 0, why: '' }
  },

  /* the word parts of the six names (the names step's key) */
  PARTS_KEY: [
    ['hydro-', 'H'], ['hydr- (as in hydrate)', 'water: H and OH'], ['hydrogen-', 'H₂: H and H'], ['halo-, halogen', 'a halogen (X): Cl, Br or I'],
    ['-hydrin', 'OH, from water'], ['di-', 'two'], ['hydroxyl', 'OH'], ['-ation, formation', 'adding']
  ],
  /* each name split into its parts, and the groups it adds */
  SPLIT: {
    hydrohalogenation: ['hydro', 'halogen', 'ation'],
    hydration: ['hydr', 'ation'],
    hydrogenation: ['hydrogen', 'ation'],
    halogenation: ['halogen', 'ation'],
    halohydrin: ['halo', 'hydrin', ' formation'],
    dihydroxylation: ['di', 'hydroxyl', 'ation']
  },

  BIG_IDEAS: [
    'In an addition reaction two groups add across a C=C: the π bond breaks and two new σ bonds form, one to each carbon. An elimination is the reverse.',
    'The name says what adds: hydrohalogenation (H and X), hydration (H and OH), hydrogenation (H and H), halogenation (X and X), halohydrin formation (X and OH), dihydroxylation (OH and OH).',
    'Name an alkene from the longest chain that holds both carbons of the C=C, numbered from the end nearer the C=C: -ane becomes -ene, the C=C gets the lower number of its two carbons, and E or Z goes in front when the C=C is stereogenic.',
    'The degree of substitution counts the carbons bonded to the two vinylic carbons: monosubstituted (1) to tetrasubstituted (4). In a ring, every ring carbon bonded to a vinylic carbon counts.',
    'σ bonds are stronger than π bonds, so ΔH of an addition is negative; two molecules become one, so ΔS is negative and −TΔS is positive. Cold, ΔH wins and addition is thermodynamically favorable; hot, −TΔS wins and elimination is.',
    'The π bond is electron rich: it attacks an electrophile first. What it attacks decides the path: an H⁺ makes a carbocation, Br₂ a bridge, and some reagents add in one step.'
  ],

  INTRO: {
    title: 'Addition reactions 1: alkenes and addition',
    lead: 'Alkenes react by addition: two groups add across the C=C. This module is the start of the unit: what an addition is, how the reactions and the alkenes are named, and why temperature and the π bond decide what happens.',
    parts: [
      'Part 1, Alkenes: what an addition is, the six additions named for what they add, alkenes in everyday things, naming alkenes, and their degree of substitution.',
      'Part 2, Why and how: why addition wins when cold and elimination when hot, and the π bond’s first attack, which sets the path.'
    ]
  },

  PREREQS: [
    'Bond-line structures, and σ and π bonds.',
    'Naming alkanes: the parent chain, numbering it, naming the branches.',
    'E and Z for a C=C.',
    'Nucleophiles, electrophiles and Klein’s four arrow patterns, from the arrow-pushing activity.',
    'ΔG = ΔH − TΔS, and ΔG < 0 means thermodynamically favorable.',
    'Eliminations (E1 and E2) and the Zaitsev product, from the substitution and elimination activity.'
  ],

  /* every reaction the lesson shows: never a graded question */
  LESSON: [['propene', 'HBr'], ['mp', 'HBr']],

  /* the words this module teaches, each with its card in a step */
  WORDS: ['addition', 'hydrohalogenation', 'hydration', 'hydrogenation', 'halogenation', 'halohydrin', 'dihydroxylation', 'vinylic', 'substitution', 'intermediate']
};
