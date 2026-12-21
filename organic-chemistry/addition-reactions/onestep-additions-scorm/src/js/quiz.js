/* quiz.js: module 4's graded checkpoints.
 *
 * Each checkpoint draws `draw` questions: one from each `core` group (an
 * array is a group: one of its questions at random), then a random fill, so
 * a retake sees a different mix. Every checkpoint's core has a vocabulary
 * question, a why question (claim and reason) and a graded arrow drawing;
 * checkpoint 2 also has a graded product build.
 *
 * The correct choice is always written FIRST; the order is shuffled on
 * screen. Each wrong choice is one named error, with its own feedback line
 * in `wrong`. `why` follows the right answer. `words` are the words to
 * review if the first answer is wrong. No reaction the lesson showed is ever
 * asked (pkg.js LESSON), and no meso compound appears (config.js).
 *
 * `check` ties a question to the model (tools/validate.js):
 *   product: [alk, key]   choice 0 is the model's set of products, no other is
 *   outcome: 'racemic'    choice 0 (a reaction) gives that outcome, no other does
 *   backwards: alk        choice 0 (an alkene) is the one cut into the pieces, no other is
 */

var QUIZZES = (function () {
  'use strict';

  return {
    A: {
      title: 'Checkpoint 1: hydroboration-oxidation',
      draw: 4,
      core: [['a-why-syn', 'a-why-bh'], ['a-vocab-syn', 'a-vocab-hbox'], ['a-arrows-hb', 'a-arrows-hb2']],
      pool: [
        { id: 'a-why-syn', q: 'BH₃, then H₂O₂ and NaOH, turns 1-propylcyclohexene into trans-2-propylcyclohexanol: the new H and the OH on the same face. Which statement best explains why?', fig: { rxn: ['pch', 'BH3'], product: true },
          choices: ['B and H add in one step, both from the same side',
                    'The H is small enough to slip round to the other face',
                    'A bridge forms first and is opened from the back side',
                    'The OH and the H attract each other onto one side'],
          wrong: ['Nothing slips round: both new bonds form at the same moment, from the BH₃ on one side.',
                  'That is a bridge, which gives anti addition. BH₃ makes no bridge: one step, no intermediate.',
                  'The OH comes later, in the B’s place. The faces were set when the B and H added together.'],
          why: 'Hydroboration has no intermediate: the B and the H add at the same moment from the BH₃ on one side (syn), and the OH then takes the B’s place exactly. The H went on the propyl’s carbon, on the OH’s face, so the OH is trans to the propyl.',
          words: ['synAddition', 'hydroborationOx'] },
        { id: 'a-why-bh', q: 'BH₃ adds to 2-ethylbut-1-ene and the B goes to C1. Which statement best explains why?', fig: { rxn: ['ethylb1', 'BH3'] },
          choices: ['H is more electronegative than B, so the H goes where δ+ is held better',
                    'B is more electronegative than H, so the B goes to the carbon with more H atoms',
                    'A carbocation forms first at C2, and the B then attacks it from either face',
                    'The B is smaller than the ethyl groups, so it slips onto the crowded carbon'],
          wrong: ['It is the other way round: H (2.1) is more electronegative than B (2.0), so B is δ+.',
                  'No carbocation forms: hydroboration happens in one step, with no intermediate.',
                  'The B is the bulky one: it fits the less crowded carbon, C1.'],
          why: 'H is δ− and B δ+. As the π bond attacks the B, the other carbon becomes δ+ and takes the H; C2, with two ethyl groups, holds δ+ better. The bulky B also fits the less crowded C1.',
          words: ['hydroborationOx'] },

        { id: 'a-vocab-syn', q: 'In this addition both new groups end up on the same face of the old C=C. What is it called?', fig: { viz: 'together', p: 1 },
          choices: ['Syn addition', 'Anti addition', 'Markovnikov addition', 'A rearrangement'],
          wrong: ['Anti puts the two new groups on opposite faces, as a bridge does.', 'Markovnikov is about which carbon gets which group, not the faces.', 'Nothing in the skeleton moves.'],
          why: 'Both groups on the same face: syn addition, the mark of a one-step addition.', words: ['synAddition'] },
        { id: 'a-vocab-hbox', q: 'What is this two-step reaction called?', fig: { rxn: ['hex3E', 'BH3'], product: true },
          choices: ['Hydroboration-oxidation', 'Acid-catalyzed hydration', 'Oxymercuration-demercuration', 'Syn dihydroxylation'],
          wrong: ['Acid-catalyzed hydration uses H₃O⁺. These reagents are BH₃, then H₂O₂ and NaOH.', 'Oxymercuration-demercuration uses Hg(OAc)₂, then NaBH₄.', 'Syn dihydroxylation adds two OH groups. Here an H and one OH add.'],
          why: 'BH₃ adds H and B (hydroboration); H₂O₂, NaOH replaces the B with OH (oxidation).', words: ['hydroborationOx'] },

        { id: 'a-arrows-hb', type: 'arrows', q: 'Graded drawing: draw the curved arrows for hydroboration of 2-ethylbut-1-ene with BH₃. Your first Check counts.',
          scene: function () { return AMech.chain(alk('ethylb1'), 'BH3')[0]; },
          why: 'Two arrows, at once: the π bond attacks the B, and a B–H bond’s pair goes with its H to C2, the more substituted carbon.', words: ['hydroborationOx', 'synAddition'] },
        { id: 'a-arrows-hb2', type: 'arrows', q: 'Graded drawing: draw the curved arrows for hydroboration of (Z)-oct-4-ene with BH₃. Your first Check counts.',
          scene: function () { return AMech.chain(alk('oct4Z'), 'BH3')[0]; },
          why: 'Two arrows, at once: the π bond attacks the B, and a B–H bond’s pair goes with its H to the other carbon of the C=C.', words: ['hydroborationOx'] },

        { id: 'a-product-but1', q: 'What does but-1-ene give with 1) BH₃ 2) H₂O₂, NaOH?', fig: { alk: 'but1' },
          choices: [{ products: ['but1', 'BH3'] }, { products: ['but1', 'H3O'] }, { products: ['but1', 'OsO4'] }],
          check: { product: ['but1', 'BH3'] },
          wrong: ['That is Markovnikov water, from H₃O⁺. Hydroboration puts the OH on the less substituted carbon.', 'Two OH groups is syn dihydroxylation (OsO₄). Hydroboration-oxidation adds one H and one OH.'],
          why: 'The B (then the OH) goes to C1, the less substituted carbon: butan-1-ol, no chirality centre.', words: ['hydroborationOx'] },
        { id: 'a-product-etp1', q: 'Which picture shows what 2-ethylpent-1-ene gives with BH₃, then H₂O₂ and NaOH?', fig: { alk: 'etp1' },
          choices: [{ products: ['etp1', 'BH3'], noName: true }, { products: ['etp1', 'H3O'], noName: true }, { iso: ['etp1', 'BH3', 0], noName: true }],
          check: { product: ['etp1', 'BH3'] },
          wrong: ['The OH on the more substituted carbon is Markovnikov, from H₃O⁺. Hydroboration puts it on C1.', 'Only one enantiomer? C2 is a new chirality centre, and BH₃ adds to either face of the C=C equally: both form.'],
          why: 'OH on C1, H on C2: C2 now carries H, an ethyl, a propyl and CH₂OH, a new chirality centre, made both ways: both enantiomers of 2-ethylpentan-1-ol.',
          words: ['hydroborationOx', 'synAddition'] },
        { id: 'a-which-water', q: 'Which reagents turn 2-ethylbut-1-ene into 2-ethylbutan-1-ol, drawn here?',
          fig: { pair: [{ alk: 'ethylb1' }, { products: ['ethylb1', 'BH3'] }], captions: ['', ''] },
          choices: ['1) BH₃·THF  2) H₂O₂, NaOH', 'H₃O⁺, made from H₂O and H₂SO₄', '1) Hg(OAc)₂, H₂O  2) NaBH₄', 'H₂ with a Pt catalyst'],
          wrong: ['H₃O⁺ puts the OH on the more substituted carbon (Markovnikov): 3-methylpentan-3-ol.', 'Hg(OAc)₂, then NaBH₄, is also Markovnikov: 3-methylpentan-3-ol.', 'H₂ adds two H atoms: no OH at all.'],
          why: 'The OH is on the less substituted carbon: anti-Markovnikov, which only hydroboration-oxidation gives.', words: ['hydroborationOx'] },
        { id: 'a-centres', q: 'Hydroboration-oxidation of (E)-hex-3-ene. What forms?', fig: { rxn: ['hex3E', 'BH3'] },
          check: { outcomeOf: ['hex3E', 'BH3', 'racemic'] },
          choices: ['A racemic mixture', 'One product, no chirality centre', 'One enantiomer only'],
          wrong: ['C3 ends up with H, OH, an ethyl and a propyl: four different groups, a chirality centre.', 'BH₃ adds to either face of the C=C equally, so both enantiomers form.'],
          why: 'C3 becomes a chirality centre (H, OH, ethyl, propyl) and is made both ways: both enantiomers of hexan-3-ol, a racemic mixture.', words: ['hydroborationOx'] }
      ]
    },

    B: {
      title: 'Checkpoint 2: hydrogenation, OsO₄ and ozonolysis',
      draw: 5,
      core: [['b-build-hb', 'b-build-os', 'b-build-h2'], ['b-arrows-hb3', 'b-arrows-bridge'],
             ['b-why-hetero', 'b-why-osmium', 'b-why-ozo'], ['b-vocab-ozo', 'b-vocab-cat', 'b-vocab-syndi', 'b-vocab-hetero']],
      pool: [
        { id: 'b-build-hb', type: 'build', alk: 'ethp2', reagent: 'BH3', q: 'Graded build: build the product of 3-ethylpent-2-ene with 1) BH₃ 2) H₂O₂, NaOH. Your first Check counts.',
          why: 'In one step: B on C2 (the CH end), H on C3, syn; the OH takes the B’s place. C2 is a new chirality centre (H, OH, CH₃ and the rest of the chain); C3 carries two ethyl groups, so it is not one: both enantiomers of 3-ethylpentan-2-ol.',
          words: ['hydroborationOx', 'synAddition'] },
        { id: 'b-build-os', type: 'build', alk: 'hex2Z', reagent: 'OsO4', q: 'Graded build: build the product of (Z)-hex-2-ene with 1) OsO₄ 2) NaHSO₃, H₂O. Your first Check counts.',
          why: 'In one step, both C–O bonds on one face: both OH on wedges (syn). Either face of the C=C equally: both enantiomers of hexane-2,3-diol.',
          words: ['synDihydroxylation', 'synAddition'] },
        { id: 'b-build-h2', type: 'build', alk: 'etp1', reagent: 'H2', q: 'Graded build: build the product of 2-ethylpent-1-ene with H₂ on Pt. Your first Check counts.',
          why: 'Both H from the metal’s side (syn). C2 becomes a chirality centre (H, CH₃, ethyl, propyl): both enantiomers of 3-methylhexane.',
          words: ['catHydrogenation', 'synAddition'] },

        { id: 'b-arrows-hb3', type: 'arrows', q: 'Graded drawing: draw the curved arrows for hydroboration of (E)-hex-3-ene with BH₃. Your first Check counts.',
          scene: function () { return AMech.chain(alk('hex3E'), 'BH3')[0]; },
          why: 'Two arrows, at once: the π bond attacks the B, and a B–H bond’s pair goes with its H to the other carbon.', words: ['hydroborationOx'] },
        { id: 'b-arrows-bridge', type: 'arrows', q: 'Graded drawing: draw the curved arrows for the step in which water opens the bromonium ion from 2-methylpent-1-ene. Your first Check counts.',
          scene: function () { return AMech.chain(alk('mpe1'), 'Br2H2O')[1]; },
          why: 'Two arrows, through a bridge: water’s lone pair attacks the more substituted carbon from the back side, and that carbon’s bond to the Br breaks.', words: ['antiAddition'] },

        { id: 'b-why-hetero', q: 'Why is the Pt called a heterogeneous catalyst in this hydrogenation?', fig: { viz: 'metal', p: 0.6 },
          choices: ['It is a solid, in a different phase from the alkene and H₂',
                    'It is a mixture of several metals, each of a different kind',
                    'It makes several different products at the same time',
                    'It is used up, so a different metal is needed each time'],
          wrong: ['Hetero- means a different phase here, not a mixture of metals: one metal is enough.',
                  'Hydrogenation makes one alkane (or a pair of enantiomers), not a mixture of different products.',
                  'A catalyst is not used up: the Pt is unchanged at the end.'],
          why: 'The Pt is a solid; the alkene and H₂ are in solution or gas around it: a catalyst in a different phase, heterogeneous.', words: ['heteroCatalyst'] },
        { id: 'b-why-osmium', q: 'OsO₄ gives 1-ethyl-2-methylcyclohexene’s diol with both OH on one face. Which statement best explains why?', fig: { rxn: ['emch', 'OsO4'], product: true },
          choices: ['Both C–O bonds form at once, from one side',
                    'A bridge forms and water opens it from the back side',
                    'The two OH groups attract each other onto one face',
                    'The ring forces any two new groups onto one face'],
          wrong: ['That is the peroxy acid route, which gives anti addition.', 'The faces are set as the bonds form, not afterwards.', 'The ring does not decide the faces: Br₂ on cyclohexene gives trans-1,2-dibromocyclohexane, anti.'],
          why: 'OsO₄ adds both O atoms in one step, a ring on one face (the osmate ester); freeing it leaves both OH on that face: syn.', words: ['synDihydroxylation'] },
        { id: 'b-why-ozo', q: 'Ozonolysis of 3-ethylpent-2-ene gives ethanal and pentan-3-one, drawn here. Why is the second piece a ketone?', fig: { products: ['ethp2', 'O3'] },
          choices: ['Its C=O carbon is bonded to two carbons',
                    'Its C=O carbon still carries an H atom',
                    'O₃ always makes one ketone and one aldehyde',
                    'The larger piece is always the ketone'],
          wrong: ['A C=O carbon with an H is an aldehyde. This carbon carried two ethyl groups and no H.', 'It depends on the alkene: 2,3-dimethylbut-2-ene gives two ketones.', 'Size does not decide it: what the C=O carbon carries does.'],
          why: 'That carbon of the C=C carried two ethyl groups and no H, so its C=O is bonded to two carbons: a ketone.', words: ['ozonolysis'] },

        { id: 'b-vocab-ozo', q: 'What is this reaction called?', fig: { rxn: ['hex1', 'O3'], product: true },
          choices: ['Ozonolysis', 'Syn dihydroxylation', 'Anti dihydroxylation', 'Catalytic hydrogenation'],
          wrong: ['Syn dihydroxylation adds two OH and keeps the C–C bond. Here the C=C is cut.', 'Anti dihydroxylation adds two OH, anti. Here the C=C is cut.', 'Hydrogenation adds two H atoms. Here the C=C is cut into two C=O.'],
          why: 'O₃, then DMS, cuts the C=C and puts an O on each end: ozonolysis.', words: ['ozonolysis'] },
        { id: 'b-vocab-cat', q: 'What is this reaction called?', fig: { rxn: ['ethp2', 'H2'], product: true },
          choices: ['Catalytic hydrogenation', 'Hydroboration-oxidation', 'Ozonolysis', 'Acid-catalyzed hydration'],
          wrong: ['Hydroboration-oxidation adds H and OH. Here two H atoms add.', 'Ozonolysis cuts the C=C. Here it becomes a C–C single bond.', 'Hydration adds H and OH. Here two H atoms add.'],
          why: 'H₂ on a metal catalyst adds two H atoms: catalytic hydrogenation.', words: ['catHydrogenation'] },
        { id: 'b-vocab-syndi', q: 'What is this reaction called?', fig: { rxn: ['ech', 'OsO4'], product: true },
          choices: ['Syn dihydroxylation', 'Anti dihydroxylation', 'Hydroboration-oxidation', 'Oxymercuration-demercuration'],
          wrong: ['Anti dihydroxylation uses a peroxy acid, then H₃O⁺, and puts the OH groups on opposite faces.', 'Hydroboration-oxidation adds one H and one OH.', 'Oxymercuration-demercuration adds one H and one OH.'],
          why: 'OsO₄ adds two OH groups to the same face: syn dihydroxylation.', words: ['synDihydroxylation'] },
        { id: 'b-vocab-hetero', q: 'A catalyst that is a solid while what reacts is around it, such as this Pt, is called what?', fig: { viz: 'metal', p: 1 },
          choices: ['A heterogeneous catalyst', 'A homogeneous catalyst', 'An intermediate', 'A reactant'],
          wrong: ['A homogeneous catalyst is in the same phase as the reactants, such as dissolved H₃O⁺.', 'An intermediate is made and then used up during the reaction; the Pt is there from start to end.', 'A reactant is used up; the Pt is not.'],
          why: 'A solid catalyst with the reactants in another phase: a heterogeneous catalyst.', words: ['heteroCatalyst'] },

        { id: 'b-product-ozo', q: 'What does 1-ethylcyclohexene give with O₃, then DMS?', fig: { alk: 'ech' },
          choices: [{ products: ['ech', 'O3'] }, { products: ['ech', 'OsO4'] }, { smiles: 'CCC1(O)CCCCC1', name: '1-ethylcyclohexanol' }],
          check: { product: ['ech', 'O3'] },
          wrong: ['Two OH groups with the ring kept is OsO₄. O₃ cuts the C=C.', 'One OH is hydration. O₃ cuts the C=C and puts an O on each end.'],
          why: 'The ring’s C=C is cut, so the ring opens into one chain: a ketone at one end, an aldehyde at the other, 6-oxooctanal.', words: ['ozonolysis'] },
        { id: 'b-product-diene', q: 'What does 1-methylcyclohexa-1,3-diene give with O₃, then DMS?', fig: { alk: 'mchd13' },
          choices: [{ products: ['mchd13', 'O3'] }, { smiles: 'CC(=O)CCC=CC=O', name: '6-oxohept-2-enal' }, { smiles: 'CC(=O)CCC=O', name: '4-oxopentanal' }],
          check: { product: ['mchd13', 'O3'] },
          wrong: ['Only one C=C was cut. O₃ cuts every C=C, and this ring has two.', 'Both C=C are cut, so the two carbons between them fall away as a piece of their own: ethanedial. Count every carbon.'],
          why: 'Two C=C, two cuts: the ring falls apart into 4-oxopentanal (the CH₃ side keeps a ketone) and ethanedial, the two carbons between the C=C, each now a CHO.', words: ['ozonolysis'] },
        { id: 'b-backwards', q: 'Ozonolysis gave methanal and hexan-3-one, drawn here. Which alkene was it?', fig: { products: ['etp1', 'O3'] },
          choices: [{ alk: 'etp1' }, { alk: 'ethylb1' }, { alk: 'ethp2' }],
          check: { backwards: 'etp1' },
          wrong: ['Cutting 2-ethylbut-1-ene gives methanal and pentan-3-one: count the carbons of the ketone again.', 'Cutting 3-ethylpent-2-ene gives ethanal and pentan-3-one, not methanal.'],
          why: 'Join the C=O carbons of methanal and hexan-3-one with a double bond: CH₂=C(CH₂CH₃)(CH₂CH₂CH₃), 2-ethylpent-1-ene.', words: ['ozonolysis'] },
        { id: 'b-h2-centre', q: 'What forms when 2-ethylbut-1-ene takes up H₂ on Pt?', fig: { rxn: ['ethylb1', 'H2'] },
          check: { outcomeOf: ['ethylb1', 'H2', 'one'] },
          choices: ['One product, no chirality centre', 'A racemic mixture of two enantiomers', 'One enantiomer only'],
          wrong: ['Look at the carbon that gained an H: it carries H, CH₃ and two ethyl groups. Two groups are the same, so it is not a chirality centre.', 'With no chirality centre there are no enantiomers: one product, 3-methylpentane.'],
          why: 'The carbon that gained an H carries H, CH₃ and two ethyl groups: not four different groups, so one product, 3-methylpentane.', words: ['catHydrogenation'] }
      ]
    }
  };
})();
