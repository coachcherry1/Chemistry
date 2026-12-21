/* quiz.js: module 5's graded checkpoints.
 *
 * Each checkpoint draws `draw` questions: one from each `core` group (an
 * array is a group: one of its questions at random), then a random fill, so
 * a retake sees a different mix. Checkpoint 1 (predicting): a why question, a
 * vocabulary question, a graded build and a graded arrow drawing in its core.
 * Checkpoint 2 (synthesis): a one-step synthesis, a two-step synthesis, a why
 * question and a vocabulary question.
 *
 * The correct choice is always written FIRST; the order is shuffled on
 * screen. Each wrong choice is one named error, with its own feedback line
 * in `wrong`. No reaction or route the lesson showed is ever asked (pkg.js
 * LESSON and ROUTES), and no meso compound appears (config.js).
 *
 * `check` ties a question to the model (tools/validate.js):
 *   product: [alk, key]          choice 0 is the model's set of products, no other is
 *   outcomeOf: [alk, key, o]     this reaction gives outcome o (one, racemic)
 *   route: [start, [keys, ...]]  one route per choice: choice 0 makes its target, no other does
 */

var QUIZZES = (function () {
  'use strict';

  return {
    A: {
      title: 'Checkpoint 1: predicting products',
      draw: 5,
      core: [['a-why-shift', 'a-why-faces'], ['a-vocab-regio', 'a-vocab-anti'], ['a-build-1', 'a-build-2', 'a-build-3'], ['a-arrows-1', 'a-arrows-2', 'a-arrows-3']],
      pool: [
        { id: 'a-why-shift', q: '3,3-Dimethylbut-1-ene with H₃O⁺ gives 2,3-dimethylbutan-2-ol, drawn here. Which statement best explains why the skeleton changed?', fig: { rxn: ['dm33b1', 'H3O'], product: true },
          choices: ['The first carbocation is 2°, and a methyl shift makes it 3°',
                    'Water adds to the less substituted carbon first',
                    'A bridge forms and is opened at the more substituted carbon',
                    'H₃O⁺ adds in one step, so a methyl moves along with the new bonds'],
          wrong: ['Water attacks the carbocation, and the carbocation decides where: here it moved first.',
                  'H₃O⁺ makes a carbocation, not a bridge. A bridge would keep the skeleton.',
                  'Nothing moves in a one-step addition. H₃O⁺ gives an H⁺ first: a carbocation, which can rearrange.'],
          why: 'The H⁺ makes a 2° carbocation next to a carbon with three CH₃ groups; a methyl shifts with its pair and leaves a 3° carbocation, which water attacks.', words: ['methylShift', 'carbocation'] },
        { id: 'a-why-faces', q: 'OsO₄ gives 1-ethyl-2-methylcyclohexene a cis diol; a peroxy acid, then H₃O⁺, gives it a trans diol. Which statement best explains why?', fig: { pair: [{ products: ['emch', 'OsO4'] }, { products: ['emch', 'RCO3H'] }], captions: ['OsO₄', 'RCO₃H, then H₃O⁺'] },
          choices: ['OsO₄ adds both O at once; the epoxide is opened from the back side',
                    'OsO₄ makes a carbocation, and water attacks it from either face',
                    'The ring forces OsO₄ onto one face of the C=C',
                    'The peroxy acid adds both of its O atoms at once, one to each face of the ring'],
          wrong: ['OsO₄ makes no carbocation: both C–O bonds form in one step, from one side.',
                  'The ring does not decide: the same ring gives the trans diol by the other route.',
                  'The peroxy acid adds one O, the epoxide; the second OH comes from water opening it from the back side.'],
          why: 'OsO₄ makes both C–O bonds in one step from one face: syn, cis. The protonated epoxide is opened by water from the back side: anti, trans.', words: ['synDihydroxylation', 'antiAddition'] },

        { id: 'a-vocab-regio', q: 'In this addition the Br went to the more substituted carbon. What is that called?', fig: { rxn: ['pent1', 'HBr'], product: true },
          choices: ['Markovnikov addition', 'Anti-Markovnikov addition', 'Syn addition', 'Anti addition'],
          wrong: ['Anti-Markovnikov puts the Br on the less substituted carbon, as HBr with peroxides does.', 'Syn and anti are about faces, not which carbon gets the Br.', 'Syn and anti are about faces, not which carbon gets the Br.'],
          why: 'The H to the less substituted carbon, the Br to the more substituted one: Markovnikov addition.', words: ['markovnikov'] },
        { id: 'a-vocab-anti', q: 'In this product the two new Br are on opposite faces of the old C=C. What is that called?', fig: { rxn: ['ech', 'Br2'], product: true },
          choices: ['Anti addition', 'Syn addition', 'Markovnikov addition', 'A rearrangement'],
          wrong: ['Syn puts both groups on the same face.', 'Markovnikov is about which carbon gets which group, not the faces.', 'Nothing in the skeleton moved.'],
          why: 'One Br on a wedge, one on a dash: opposite faces, anti addition, from a bridge opened from the back side.', words: ['antiAddition'] },

        { id: 'a-build-1', type: 'build', alk: 'm3h3E', reagent: 'HBr', q: 'Graded build: build the product of (E)-3-methylhex-3-ene with HBr. Your first Check counts.',
          why: 'Through a carbocation: the H to C4, the Br to C3 (3°), no shift. C3 becomes a chirality centre attacked from either face: both enantiomers.', words: ['markovnikov', 'racemic'] },
        { id: 'a-build-2', type: 'build', alk: 'pch', reagent: 'BH3', q: 'Graded build: build the product of 1-propylcyclohexene with 1) BH₃ 2) H₂O₂, NaOH. Your first Check counts.',
          why: 'In one step: the B (then the OH) on the less substituted carbon, the H on the propyl’s carbon, both on one face: trans-2-propylcyclohexanol, both enantiomers.', words: ['hydroborationOx', 'synAddition'] },
        { id: 'a-build-3', type: 'build', alk: 'm4p1', reagent: 'Br2H2O', q: 'Graded build: build the product of 4-methylpent-1-ene with Br₂ in water. Your first Check counts.',
          why: 'Through a bridge: water opens the bromonium ion at C2, the more substituted carbon: 1-bromo-4-methylpentan-2-ol, both enantiomers.', words: ['bromohydrin', 'antiAddition'] },

        { id: 'a-arrows-1', type: 'arrows', q: 'Graded drawing: draw the curved arrows for the first step of HBr adding to hept-1-ene. Your first Check counts.',
          scene: function () { return AMech.chain(alk('hept1'), 'HBr')[0]; },
          why: 'A proton transfer: the π bond attacks the H, and the H–Br bond’s pair leaves with the Br. The carbocation is 2°.', words: ['protonTransfer', 'carbocation'] },
        { id: 'a-arrows-2', type: 'arrows', q: 'Graded drawing: draw the curved arrows for hydroboration of 2-ethylbut-1-ene. Your first Check counts.',
          scene: function () { return AMech.chain(alk('ethylb1'), 'BH3')[0]; },
          why: 'Two arrows, at once: the π bond attacks the B, and a B–H pair carries its H to the more substituted carbon.', words: ['hydroborationOx', 'concerted'] },
        { id: 'a-arrows-3', type: 'arrows', q: 'Graded drawing: draw the curved arrows that make the bromonium ion from 2-methylpent-1-ene and Br₂. Your first Check counts.',
          scene: function () { return AMech.chain(alk('mpe1'), 'Br2')[0]; },
          why: 'Three arrows: the π bond attacks the near Br, that Br’s lone pair attacks the other carbon, and the Br–Br bond breaks.', words: ['bromonium', 'bridge'] },

        { id: 'a-product-shift', q: 'What does 3-methylbut-1-ene give with HBr?', fig: { alk: 'm3b1' },
          choices: [{ products: ['m3b1', 'HBr'] }, { smiles: 'CC(C)C(C)Br', name: '2-bromo-3-methylbutane' }, { products: ['m3b1', 'HBrROOR'] }],
          check: { product: ['m3b1', 'HBr'] },
          wrong: ['That is the Br on the first carbocation. It is 2°, beside a 3° carbon with an H: a hydride shift comes first.', 'Br on the less substituted carbon is HBr with peroxides.'],
          why: 'The H⁺ makes a 2° carbocation; a hydride shift makes it 3°; Br⁻ attacks there: 2-bromo-2-methylbutane.', words: ['hydrideShift'] },
        { id: 'a-centres', q: 'Br₂ adds to (Z)-pent-2-ene. What forms?', fig: { rxn: ['pent2Z', 'Br2'] },
          check: { outcomeOf: ['pent2Z', 'Br2', 'racemic'] },
          choices: ['A racemic mixture', 'One product, no chirality centre', 'One enantiomer only'],
          wrong: ['Each carbon of the C=C gains a Br and ends up with four different groups: two chirality centres.', 'The bridge forms on either face of the C=C equally: both enantiomers of the anti product.'],
          why: 'Two new chirality centres, added anti; the bridge forms on either face equally: a pair of enantiomers, a racemic mixture.', words: ['racemic', 'antiAddition'] },
        { id: 'a-product-ozo', q: 'What does 1-ethylcyclohexene give with O₃, then DMS?', fig: { alk: 'ech' },
          choices: [{ products: ['ech', 'O3'] }, { products: ['ech', 'OsO4'] }, { smiles: 'CCC1(O)CCCCC1', name: '1-ethylcyclohexanol' }],
          check: { product: ['ech', 'O3'] },
          wrong: ['Two OH with the ring kept is OsO₄. O₃ cuts the C=C.', 'One OH is a hydration. O₃ cuts the C=C and puts an O on each end.'],
          why: 'The ring’s C=C is cut, so the ring opens into one chain: a ketone at one end, an aldehyde at the other, 6-oxooctanal.', words: ['ozonolysis'] }
      ]
    },

    B: {
      title: 'Checkpoint 2: planning a synthesis',
      draw: 5,
      core: [['b-syn-1', 'b-syn-2', 'b-syn-3'], ['b-route-1', 'b-route-2', 'b-route-3'], ['b-why-base', 'b-why-two'], ['b-vocab-retro', 'b-vocab-synth']],
      pool: [
        { id: 'b-syn-1', q: 'Which reagents make 4-methylpentan-1-ol from 4-methylpent-1-ene in one step?', fig: { route: ['m4p1', ['BH3']] },
          choices: ['1) BH₃·THF  2) H₂O₂, NaOH', 'H₃O⁺, made from H₂O and H₂SO₄', '1) Hg(OAc)₂, H₂O  2) NaBH₄', 'H₂ with a Pt catalyst'],
          check: { route: ['m4p1', [['BH3'], ['H3O'], ['HgOAc'], ['H2']]] },
          wrong: ['H₃O⁺ is Markovnikov: the OH on C2, 4-methylpentan-2-ol.', 'Hg(OAc)₂ is Markovnikov too: 4-methylpentan-2-ol.', 'H₂ adds two H atoms: no OH at all.'],
          why: 'The OH is on the less substituted carbon: anti-Markovnikov, which only hydroboration-oxidation gives.', words: ['synthesis', 'hydroborationOx'] },
        { id: 'b-syn-2', q: 'Which reagents make this trans diol from 1-methylcyclohexene in one step?', fig: { route: ['mch', ['RCO3H']] },
          choices: ['1) RCO₃H  2) H₃O⁺', '1) OsO₄  2) NaHSO₃, H₂O', 'KMnO₄, NaOH (cold)', '1) O₃  2) DMS'],
          check: { route: ['mch', [['RCO3H'], ['OsO4'], ['KMnO4'], ['O3']]] },
          wrong: ['OsO₄ adds both OH to the same face: the cis diol.', 'Cold KMnO₄ is syn too: the cis diol.', 'O₃ cuts the C=C: 6-oxoheptanal.'],
          why: 'The two OH are on opposite faces: anti. Only the epoxide, opened from the back side by water, gives that.', words: ['synthesis', 'antiAddition'] },
        { id: 'b-syn-3', q: 'Which reagents make 3,3-dimethylbutan-2-ol from 3,3-dimethylbut-1-ene in one step?', fig: { route: ['dm33b1', ['HgOAc']] },
          choices: ['1) Hg(OAc)₂, H₂O  2) NaBH₄', 'H₃O⁺, made from H₂O and H₂SO₄', '1) BH₃·THF  2) H₂O₂, NaOH', '1) RCO₃H  2) H₃O⁺'],
          check: { route: ['dm33b1', [['HgOAc'], ['H3O'], ['BH3'], ['RCO3H']]] },
          wrong: ['H₃O⁺ makes a carbocation, and a methyl shifts: 2,3-dimethylbutan-2-ol, a different skeleton.', 'BH₃ is anti-Markovnikov: the OH on C1, 3,3-dimethylbutan-1-ol.', 'A peroxy acid, then H₃O⁺, adds two OH groups.'],
          why: 'Markovnikov with the skeleton kept: the mercurinium ion is a bridge, so nothing can rearrange.', words: ['synthesis', 'oxymerc'] },

        { id: 'b-route-1', q: 'Which reagents, in order, make 1-bromo-2-methylpentane from 2-bromo-2-methylpentane?', fig: { route: ['CCCC(C)(C)Br', ['tBuOK', 'HBrROOR']] },
          choices: ['1) t-BuOK  2) HBr, ROOR', '1) NaOEt  2) HBr, ROOR', '1) t-BuOK  2) HBr, no peroxides', '1) HBr, ROOR  2) NaOEt'],
          check: { route: ['CCCC(C)(C)Br', [['tBuOK', 'HBrROOR'], ['NaOEt', 'HBrROOR'], ['tBuOK', 'HBr'], ['HBrROOR', 'NaOEt']]] },
          wrong: ['NaOEt gives the Zaitsev alkene, 2-methylpent-2-ene; HBr with ROOR then puts the Br on C3.', 'HBr alone is Markovnikov: the Br goes back to C2.', 'An alkyl bromide has no C=C for HBr to add to: eliminate first.'],
          why: 't-BuOK gives the Hofmann alkene, 2-methylpent-1-ene; HBr with ROOR puts the Br on C1, the less substituted carbon (anti-Markovnikov).', words: ['synthesis', 'hofmann'] },
        { id: 'b-route-2', q: 'Which reagents, in order, make 2-bromo-2-methylbutane from 1-bromo-3-methylbutane?', fig: { route: ['CC(C)CCBr', ['tBuOK', 'HBr']] },
          choices: ['1) t-BuOK  2) HBr', '1) NaOEt  2) HBr', '1) t-BuOK  2) HBr, ROOR', 'HBr'],
          check: { route: ['CC(C)CCBr', [['tBuOK', 'HBr'], ['NaOEt', 'HBr'], ['tBuOK', 'HBrROOR'], ['HBr']]] },
          wrong: ['NaOEt with a 1° bromide substitutes (SN2): an ether, no alkene.', 'With ROOR the Br goes to the less substituted carbon: back to 1-bromo-3-methylbutane.', 'An alkyl bromide has no C=C for HBr to add to.'],
          why: 't-BuOK eliminates even at a 1° carbon: 3-methylbut-1-ene. HBr makes a 2° carbocation, a hydride shifts to make it 3°, and the Br lands on C2 of the new chain.', words: ['synthesis', 'hydrideShift'] },
        { id: 'b-route-3', q: 'Which reagents, in order, make (E)-pent-2-ene from pent-1-ene?', fig: { route: ['pent1', ['HBr', 'NaOEt']] },
          choices: ['1) HBr  2) NaOEt', '1) HBr  2) t-BuOK', '1) HBr, ROOR  2) NaOEt', 'NaOEt'],
          check: { route: ['pent1', [['HBr', 'NaOEt'], ['HBr', 'tBuOK'], ['HBrROOR', 'NaOEt'], ['NaOEt']]] },
          wrong: ['t-BuOK gives the Hofmann alkene: pent-1-ene again.', 'With ROOR the Br goes on C1, and NaOEt substitutes a 1° bromide (SN2).', 'An alkene has no leaving group: NaOEt has nothing to eliminate.'],
          why: 'HBr puts the Br on C2 (Markovnikov); NaOEt eliminates to the Zaitsev alkene, (E)-pent-2-ene.', words: ['synthesis', 'zaitsev'] },

        { id: 'b-why-base', q: 'A synthesis starts from 1-bromobutane, drawn here, and needs but-1-ene first. Which statement best explains why it uses t-BuOK, not NaOEt?', fig: { smiles: 'CCCCBr', name: '1-bromobutane' },
          choices: ['NaOEt substitutes a 1° bromide (SN2); bulky t-BuOK eliminates',
                    'NaOEt is too weak a base to pull an H off the carbon beside the Br',
                    't-BuOK is a nucleophile only, so it cannot substitute',
                    'NaOEt gives the Hofmann product here'],
          wrong: ['Ethoxide is a strong base. At a 1° carbon it is also a strong nucleophile with an open back side: SN2 wins.',
                  't-BuOK is a strong base and a strong nucleophile, but too bulky to attack the carbon: it removes an H.',
                  'NaOEt gives the Zaitsev product when it eliminates, and here it substitutes instead.'],
          why: 'At a 1° carbon ethoxide attacks the back side (SN2) and makes an ether. t-BuOK is too bulky to attack the carbon, so it removes an H (E2).', words: ['hofmann', 'elimination'] },
        { id: 'b-why-two', q: 'Why does 2-methylpent-2-ene to 2-methylpent-1-ene, drawn here, take two steps?', fig: { pair: [{ alk: 'mpe2' }, { alk: 'mpe1' }], captions: ['start', 'target'] },
          choices: ['No one reagent moves a C=C: add HBr, then eliminate',
                    'H₂ on Pt moves the C=C from between C2 and C3 to between C1 and C2',
                    'An alkene can never be turned into another alkene, so it cannot be done',
                    'BH₃ moves the C=C, and H₂O₂ fixes it'],
          wrong: ['H₂ removes the C=C: an alkane.', 'It can be done: HBr (Markovnikov), then t-BuOK (Hofmann).', 'BH₃, then H₂O₂ and NaOH, adds H and OH: an alcohol.'],
          why: 'Add HBr (Br on C2, Markovnikov), then eliminate with t-BuOK, which gives the less substituted alkene: 2-methylpent-1-ene.', words: ['synthesis', 'retrosynthesis'] },

        { id: 'b-vocab-retro', q: 'What is this way of writing a plan, with the open arrows ⇒, called?', fig: { retro: ['CCCCBr', ['tBuOK', 'HBr']] },
          choices: ['Retrosynthesis', 'Synthesis', 'A mechanism', 'An elimination'],
          wrong: ['A synthesis is written forwards with ordinary arrows (→). This one runs backwards from the target.', 'A mechanism shows curved arrows for electrons, not the reagents of each step.', 'An elimination is one reaction; this is a plan of two, written backwards.'],
          why: 'Working backwards from the target, each open arrow ⇒ meaning "can be made from": retrosynthesis.', words: ['retrosynthesis'] },
        { id: 'b-vocab-synth', q: 'Choosing the reagents that make a given product, drawn here, from a given start is called what?', fig: { route: ['m4p2E', ['OsO4']] },
          choices: ['A synthesis', 'A retrosynthesis', 'A mechanism', 'An elimination'],
          wrong: ['Retrosynthesis is the way of working it out backwards (⇒); making it is the synthesis.', 'A mechanism shows how the electrons move, not which reagents to choose.', 'An elimination makes a C=C; this adds two OH groups.'],
          why: 'Making a target from a start by choosing the reagents: a synthesis (here OsO₄, syn dihydroxylation).', words: ['synthesis'] }
      ]
    }
  };
})();
