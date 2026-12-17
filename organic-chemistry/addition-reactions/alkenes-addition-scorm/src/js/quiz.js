/* quiz.js: module 1's graded checkpoints.
 *
 * Each checkpoint draws `draw` questions: one from each `core` group (an
 * array is a group: one of its questions at random), so a retake sees a
 * different mix. Checkpoint 1: naming, the degree of substitution, a name
 * decoded into its groups (or a picture named), and a vocabulary question.
 * Checkpoint 2: why temperature decides (claim and reason), which
 * conditions favour addition, a graded arrow drawing of the first step (the
 * teacher: arrows are graded once students have made their predictions),
 * and a vocabulary question.
 *
 * The correct choice is always written FIRST; the order is shuffled on
 * screen. Each wrong choice is one named error, with its own feedback line
 * in `wrong` (the misconception and the next move). `why` follows the
 * right answer. `words` are the words to review if the first answer is
 * wrong. No reaction the lesson showed is ever asked (pkg.js LESSON).
 *
 * `check` ties a question to the model (tools/validate.js):
 *   name: alk       choice 0 is the alkene's computed name, no other is
 *   degree: alk     choice 0 is its degree of substitution, no other is
 *   most: true      choice 0 (an alkene) is more substituted than every other choice
 *   adds: id        choice 0 adds the groups of that reaction (a product or, for a
 *                   pictured addition, the name), no other choice does
 */

var QUIZZES = (function () {
  'use strict';

  function only(a, g1, g2) { return { across: [a, g1, g2], only: true }; }

  return {
    A: {
      title: 'Checkpoint 1: alkenes and their additions',
      draw: 4,
      core: [['a-name-m4p1', 'a-name-etp1', 'a-name-hex2Z', 'a-name-ethp2'], ['a-sub-ech', 'a-sub-mb1', 'a-sub-m3p1', 'a-sub-most'],
             ['a-dec-dihyd', 'a-dec-halog', 'a-dec-hydrog', 'a-pic-halohydrin', 'a-pic-hydration'], ['a-voc-vinylic', 'a-voc-addition', 'a-voc-hydr', 'a-voc-subst']],
      pool: [
        /* ------------------------------------------------ naming */
        { id: 'a-name-m4p1', q: 'What is the name of this alkene?', fig: { alk: 'm4p1', noName: true }, check: { name: 'm4p1' },
          choices: ['4-methylpent-1-ene', '2-methylpent-4-ene', '4-methylpentene', '2-methylpentane'],
          wrong: ['That numbers the chain from the wrong end. Number from the end nearer the C=C, so the C=C gets the lower number.',
                  'The C=C needs its number: it could sit at C1 or C2, so the name must say where.',
                  'The -ane ending is for an alkane. With a C=C the ending is -ene.'],
          why: 'Five carbons hold the C=C (pent-); numbered from the end nearer it, the C=C starts at C1 and the methyl is on C4: 4-methylpent-1-ene.', words: ['vinylic'] },
        { id: 'a-name-etp1', q: 'What is the name of this alkene?', fig: { alk: 'etp1', noName: true }, check: { name: 'etp1' },
          choices: ['2-ethylpent-1-ene', '3-methylenehexane', '2-propylbut-1-ene', '4-ethylpent-4-ene'],
          wrong: ['That chain is the longest overall, but it leaves one carbon of the C=C out. The parent chain must hold both carbons of the C=C.',
                  'Both of those chains hold the C=C, but the five-carbon chain is longer than the four-carbon one: take the longest.',
                  'That numbers from the wrong end. The C=C must get the lowest number possible: 1.'],
          why: 'The longest chain that holds both carbons of the C=C has five carbons, numbered from the C=C end: the ethyl group is on C2. 2-Ethylpent-1-ene.', words: ['vinylic'] },
        { id: 'a-name-hex2Z', q: 'What is the name of this alkene?', fig: { alk: 'hex2Z', noName: true }, check: { name: 'hex2Z' },
          choices: ['(Z)-hex-2-ene', '(E)-hex-2-ene', 'hex-2-ene', '(Z)-hex-4-ene'],
          wrong: ['E means the higher-ranked groups are on opposite sides. Here both chains are on the same side.',
                  'Each carbon of the C=C carries an H and a chain, so the C=C is stereogenic: the name needs E or Z.',
                  'Number from the end nearer the C=C: it starts at C2, not C4.'],
          why: 'Six carbons, the C=C at C2, and the two chains on the same side of it: (Z)-hex-2-ene.', words: ['vinylic'] },
        { id: 'a-name-ethp2', q: 'What is the name of this alkene?', fig: { alk: 'ethp2', noName: true }, check: { name: 'ethp2' },
          choices: ['3-ethylpent-2-ene', '3-ethylpent-3-ene', '(E)-3-ethylpent-2-ene', '3-methylhexane'],
          wrong: ['Number from the end nearer the C=C: from the other end the C=C starts at C2, which is lower.',
                  'C3 of the C=C carries two identical ethyl groups, so there is no E or Z.',
                  'Hexane has no C=C, and this molecule does: the name ends in -ene, from a chain that holds the C=C.'],
          why: 'The longest chain through the C=C has five carbons; numbered from the nearer end, the C=C starts at C2 and an ethyl group sits on C3. No E or Z: C3 carries two ethyl groups.', words: ['vinylic'] },

        /* ------------------------------------------ substitution */
        { id: 'a-sub-ech', q: 'What is the degree of substitution of this alkene?', fig: { alk: 'ech' }, check: { degree: 'ech' },
          choices: ['Trisubstituted', 'Disubstituted', 'Tetrasubstituted', 'Monosubstituted'],
          wrong: ['Count the ring carbons too: the vinylic carbon in the ring is bonded to two ring carbons and the ethyl group, and its partner to one more ring carbon.',
                  'Four would need two carbons on each vinylic carbon. One vinylic carbon carries an H.',
                  'Ring carbons count: every carbon bonded to a vinylic carbon is counted.'],
          why: 'Three carbons are bonded to the two vinylic carbons: the ethyl carbon and two ring carbons. Trisubstituted.', words: ['substitution', 'vinylic'] },
        { id: 'a-sub-mb1', q: 'What is the degree of substitution of this alkene?', fig: { alk: 'mb1' }, check: { degree: 'mb1' },
          choices: ['Disubstituted', 'Monosubstituted', 'Trisubstituted', 'Tetrasubstituted'],
          wrong: ['One vinylic carbon carries two carbons (the CH₃ and the ethyl group): that is two, not one.',
                  'Count only carbons bonded to the vinylic carbons: the CH₃ and the first carbon of the ethyl group. The last carbon of the ethyl does not count.',
                  'Four would need every H on the C=C replaced. The CH₂ end still has two H atoms.'],
          why: 'Two carbons are bonded to the vinylic carbons, both on the same one: disubstituted.', words: ['substitution'] },
        { id: 'a-sub-m3p1', q: 'What is the degree of substitution of this alkene?', fig: { alk: 'm3p1' }, check: { degree: 'm3p1' },
          choices: ['Monosubstituted', 'Disubstituted', 'Trisubstituted', 'Tetrasubstituted'],
          wrong: ['The branch is on C3, which is not a vinylic carbon. Only C3 itself is bonded to the C=C.',
                  'Count only the carbons bonded directly to C1 and C2. There is one: C3.',
                  'Four would need two carbons on each vinylic carbon. Here C1 carries none.'],
          why: 'Only one carbon, C3, is bonded to the vinylic carbons: monosubstituted.', words: ['substitution', 'vinylic'] },
        { id: 'a-sub-most', q: 'Which of these alkenes is the most substituted?', check: { most: true },
          choices: [{ alk: 'ethp2' }, { alk: 'hex2Z' }, { alk: 'm4p1' }, { alk: 'etp1' }],
          wrong: ['Each vinylic carbon of this one carries one carbon: two in all, disubstituted.',
                  'The branch is far from the C=C; only one carbon is bonded to the vinylic carbons: monosubstituted.',
                  'Two carbons sit on one vinylic carbon and none on the other: disubstituted.'],
          why: 'Three carbons are bonded to its vinylic carbons (two ethyl carbons and a CH₃): trisubstituted, the most of the four.', words: ['substitution'] },

        /* ------------------------------------- what adds, by name */
        { id: 'a-dec-dihyd', q: 'Dihydroxylation of 2-ethylbut-1-ene gives which product?', fig: { alk: 'ethylb1' }, check: { adds: 'dihydroxylation' },
          choices: [only('ethylb1', 'OH', 'OH'), only('ethylb1', 'H', 'OH'), only('ethylb1', 'Br', 'OH'), only('ethylb1', 'H', 'H')],
          wrong: ['That adds H and OH: hydration. Di- means two: two OH groups.', 'That adds a Br and an OH: halohydrin formation.', 'That adds H and H: hydrogenation. Hydroxyl means OH.'],
          why: 'di- (two) + hydroxyl (OH): an OH on each carbon of the C=C.', words: ['dihydroxylation'] },
        { id: 'a-dec-halog', q: 'Halogenation of 2-ethylbut-1-ene gives which product?', fig: { alk: 'ethylb1' }, check: { adds: 'halogenation' },
          choices: [only('ethylb1', 'Br', 'Br'), only('ethylb1', 'Br', 'OH'), only('ethylb1', 'H', 'Br'), only('ethylb1', 'OH', 'OH')],
          wrong: ['A Br and an OH is halohydrin formation (-hydrin means OH).', 'H and Br is hydrohalogenation (hydro- means H).', 'Two OH groups is dihydroxylation.'],
          why: 'halogen + -ation: a halogen atom on each carbon of the C=C.', words: ['halogenation'] },
        { id: 'a-dec-hydrog', q: 'Hydrogenation of methylenecyclohexane gives which product?', fig: { alk: 'mcy' }, check: { adds: 'hydrogenation' },
          choices: [only('mcy', 'H', 'H'), only('mcy', 'H', 'OH'), only('mcy', 'H', 'Br')],
          wrong: ['H and OH is hydration: water. Hydrogenation adds hydrogen, H and H.', 'H and Br is hydrohalogenation.'],
          why: 'hydrogen + -ation: an H on each carbon; the alkene becomes an alkane.', words: ['hydrogenation', 'hydration'] },
        { id: 'a-pic-halohydrin', q: 'The ringed atoms were added across the C=C. Which reaction is this?', fig: { across: ['ethylb1', 'Br', 'OH'] }, check: { adds: 'halohydrin' },
          choices: ['Halohydrin formation', 'Halogenation', 'Hydration', 'Dihydroxylation'],
          wrong: ['Halogenation adds two halogen atoms. Here one of the two is an OH.', 'Hydration adds H and OH. Here a Br was added, not an H.', 'Dihydroxylation adds two OH groups. Here one is a Br.'],
          why: 'A halogen (Br) and an OH: halo- + -hydrin, halohydrin formation.', words: ['halohydrin'] },
        { id: 'a-pic-hydration', q: 'The ringed atoms were added across the C=C. Which reaction is this?', fig: { across: ['mcy', 'H', 'OH'] }, check: { adds: 'hydration' },
          choices: ['Hydration', 'Hydrogenation', 'Hydrohalogenation', 'Dihydroxylation'],
          wrong: ['Hydrogenation adds H and H. Here one of the two is an OH.', 'Hydrohalogenation adds H and a halogen. Here it is an OH.', 'Dihydroxylation adds two OH groups. Here one is an H.'],
          why: 'H and OH, the parts of water: hydration.', words: ['hydration', 'hydrogenation'] },

        /* ----------------------------------------------- vocabulary */
        { id: 'a-voc-vinylic', q: 'Which carbons of this alkene are vinylic carbons?', fig: { alk: 'm4p1', numbers: true },
          choices: ['C1 and C2', 'C3 and C4', 'C2 and C3', 'C4 and C5'],
          wrong: ['C3 and C4 are bonded to each other by a single bond. Vinylic carbons are the two carbons of the C=C.',
                  'C2 is vinylic, but C3 is only bonded to it. The other vinylic carbon is C1.', 'C4 carries the branch; it is not in the C=C.'],
          why: 'The two carbons of the C=C, C1 and C2, are the vinylic carbons.', words: ['vinylic'] },
        { id: 'a-voc-addition', q: 'What makes this an addition reaction?', fig: { across: ['mb1', 'H', 'Br'] },
          choices: ['Two groups add across the C=C as its π bond breaks', 'Two groups leave from neighbouring carbons and a new π bond forms',
                    'One group takes the place of another group on the same carbon', 'A group moves over to a neighbouring carbon'],
          wrong: ['That is an elimination, the reverse of an addition.', 'That is a substitution, as in SN1 and SN2.', 'That is a rearrangement, such as a hydride shift.'],
          why: 'H and Br add, one to each carbon of the C=C, and the π bond is gone: an addition reaction.', words: ['addition'] },
        { id: 'a-voc-hydr', q: 'Hydration and hydrogenation sound alike. Which one adds water across a C=C, as drawn here?', fig: { across: ['mb1', 'H', 'OH'] },
          choices: ['Hydration, from hydr- (water): H and OH', 'Hydrogenation, from hydrogen: it adds H and H', 'Both: each adds water', 'Neither: water never adds across a C=C bond'],
          wrong: ['Hydrogenation adds hydrogen, H and H, not water.', 'Only one of them adds water; the other adds hydrogen.', 'Water does add across a C=C (with an acid catalyst): hydration.'],
          why: 'Hydration adds water, H and OH; hydrogenation adds hydrogen, H and H.', words: ['hydration', 'hydrogenation'] },
        { id: 'a-voc-subst', q: 'This alkene is trisubstituted. What does that mean?', fig: { alk: 'mpe2', hot: 'vinylic' },
          choices: ['Three carbons are bonded to its two vinylic carbons', 'It has three C=C double bonds in the molecule',
                    'Three H atoms sit on the two vinylic carbons of the C=C', 'Its parent chain is three carbons long'],
          wrong: ['It has one C=C. Tri- counts the carbons bonded to the C=C.', 'Count carbons, not H atoms: the degree of substitution counts carbons on the vinylic carbons.',
                  'The chain length gives the name’s stem (pent- here), not the degree of substitution.'],
          why: 'Tri- means three: three carbons are bonded to the two vinylic carbons (blue).', words: ['substitution', 'vinylic'] }
      ]
    },

    B: {
      title: 'Checkpoint 2: why and how',
      draw: 4,
      core: [['b-why-temp', 'b-why-dh', 'b-why-ds'], ['b-cond-add', 'b-cond-elim', 'b-cond-bars'], ['b-arrows', 'b-arrows2', 'b-arrows3'],
             ['b-voc-inter', 'b-voc-elim', 'b-voc-hydrohal']],
      pool: [
        /* -------------------------------------------- why: claim and reason */
        { id: 'b-why-temp', q: 'HBr adds to 2-methylbut-1-ene when cold, but at high temperature the product loses HBr again. Which statement best explains why?',
          fig: { eqx: ['mb1', 'H', 'Br'] },
          choices: ['ΔS is negative, so −TΔS grows with T until it beats the negative ΔH', 'ΔH turns positive when it is hot, because the heat weakens the new σ bonds',
                    'The π bond is stronger than the σ bonds once the mixture is hot', 'ΔS is positive, so a higher T makes ΔG more negative for the addition'],
          wrong: ['ΔH barely changes with temperature; it stays negative. What changes is −TΔS.', 'A π bond is always weaker than a σ bond, hot or cold.',
                  'Two molecules become one, so ΔS is negative, not positive. That is why heat works against the addition.'],
          why: 'ΔG = ΔH − TΔS. ΔH is negative (helps), ΔS is negative so −TΔS is positive (hurts) and grows with T. Cold, ΔH wins; hot, −TΔS wins and elimination is thermodynamically favorable.',
          words: ['thermo', 'elimination'] },
        { id: 'b-why-dh', q: 'Why is ΔH negative when HBr adds across a C=C?', fig: { viz: 'bondBars' },
          choices: ['A π bond and an H–Br bond break, and two stronger σ bonds form', 'Breaking bonds releases energy, and two bonds break',
                    'The product has more atoms than the alkene had', 'The π bond is stronger than a σ bond, so breaking it releases energy'],
          wrong: ['Breaking bonds takes energy in; making bonds releases it.', 'Counting atoms does not decide ΔH; the strengths of the bonds broken and formed do.',
                  'The π bond is the weaker bond, and breaking any bond takes energy in.'],
          why: 'Bond breaking is endothermic and bond making exothermic. The weak π bond and H–Br break; two σ bonds, C–H and C–Br, form. More energy comes out than goes in.',
          words: ['addition', 'piBond'] },
        { id: 'b-why-ds', q: 'Why is ΔS negative when HBr adds to 3-ethylpent-2-ene?', fig: { eqx: ['ethp2', 'H', 'Br'] },
          choices: ['Two molecules become one, with less freedom to move', 'The π bond breaks, and breaking a bond always lowers the entropy',
                    'Energy is released, so all of the molecules slow right down', 'The product has more bonds in it than the reactants had'],
          wrong: ['Breaking a bond, on its own, gives more freedom, not less. Count the molecules instead.', 'ΔS is about how many ways the particles can be arranged, not about energy released.',
                  'The number of bonds is about the same (one π bond becomes a σ bond, H–Br becomes C–H). Count the molecules.'],
          why: 'Two molecules (the alkene and HBr) become one: fewer particles, fewer ways to arrange them, so ΔS is negative.', words: ['addition'] },

        /* -------------------------------------------- conditions */
        { id: 'b-cond-add', q: 'You want water to add across the C=C of 2-methylbut-1-ene, not the reverse. Which temperature favours the addition?', fig: { eqx: ['mb1', 'H', 'OH'] },
          choices: ['Low temperature', 'High temperature', 'Any temperature: addition always wins', 'Only a very high temperature'],
          wrong: ['Hot, −TΔS grows and the elimination wins.', 'Not always: ΔS is negative, so at high temperature the reverse wins.', 'The hotter it is, the more the elimination is favoured.'],
          why: 'Cold, the negative ΔH outweighs −TΔS: ΔG < 0 and the addition is thermodynamically favorable.', words: ['thermo', 'addition'] },
        { id: 'b-cond-elim', q: 'To make the alkene from this alcohol by elimination instead, which temperature would you choose?', fig: { eqx: ['mb1', 'H', 'OH'] },
          choices: ['High temperature', 'Low temperature', 'Any temperature: elimination always wins', 'Room temperature, the same as for an addition'],
          wrong: ['Cold favours the addition: ΔH wins.', 'Not always: cold, the addition wins.', 'At room temperature the addition is still favoured here.'],
          why: 'Hot, −TΔS is large and positive for the addition, so ΔG of the addition is positive: the elimination (the reverse) is favorable.', words: ['elimination', 'thermo'] },
        { id: 'b-cond-bars', q: 'These bars are for an addition at one temperature. Which direction is thermodynamically favorable there?', fig: { viz: 'gBars', t: 0.85, bare: true },
          choices: ['Elimination: ΔG of the addition is positive', 'Addition: its ΔH is negative, and that always decides',
                    'Neither: the bars cancel each other out exactly', 'Addition: −TΔS is positive, which favours adding'],
          wrong: ['ΔH is only part of ΔG. Here −TΔS is bigger, so ΔG is positive.', 'The ΔG bar is not zero: it is above the line, positive.',
                  'A positive −TΔS works against the addition, not for it.'],
          why: '−TΔS is taller than ΔH is deep, so ΔG of the addition is positive: hot, the elimination is favorable.', words: ['thermo', 'elimination'] },

        /* -------------------------------------------- graded drawings */
        { id: 'b-arrows', type: 'arrows', q: 'Graded drawing: draw the curved arrows for the first step when HBr adds to 2-methylbut-1-ene. Your first Check counts.',
          scene: function () { return AMech.protonation(alk('mb1'), 'HBr'); },
          why: 'Two arrows, a proton transfer: the π bond attacks the H, and the H–Br bond’s pair goes onto Br.', words: ['protonTransfer', 'intermediate'] },
        { id: 'b-arrows2', type: 'arrows', q: 'Graded drawing: draw the curved arrows for the first step when HCl adds to 4-methylpent-1-ene. Your first Check counts.',
          scene: function () { return AMech.protonation(alk('m4p1'), 'HCl'); },
          why: 'Two arrows, a proton transfer: the π bond attacks the H, and the H–Cl bond’s pair goes onto Cl.', words: ['protonTransfer', 'intermediate'] },
        { id: 'b-arrows3', type: 'arrows', q: 'Graded drawing: draw the curved arrows for the first step when HI adds to 1-ethylcyclohexene. Your first Check counts.',
          scene: function () { return AMech.protonation(alk('ech'), 'HI'); },
          why: 'Two arrows, a proton transfer: the π bond attacks the H, and the H–I bond’s pair goes onto I.', words: ['protonTransfer', 'intermediate'] },

        /* -------------------------------------------- vocabulary */
        { id: 'b-voc-inter', q: 'HBr adds to 2-methylbut-1-ene in two steps. Which of these is the intermediate?', fig: { rxn: ['mb1', 'HBr'] },
          choices: [{ cation: ['mb1', 'HBr'] }, { iso: ['mb1', 'HBr', 0] }, { alk: 'mb1' }, { cation: ['mb1', null, 1] }],
          wrong: ['That is the product: what is left at the end. The intermediate is made in step 1 and used up in step 2.',
                  'That is the alkene you start with.',
                  'That carbocation would come from the H going to the other carbon; it is less stable and does not form.'],
          why: 'The carbocation: made in step 1, when the π bond takes the H⁺, and used up in step 2, when Br⁻ attacks it.', words: ['intermediate'] },
        { id: 'b-voc-elim', q: 'Which word names this change?', fig: { across: ['ethp2', 'H', 'Br'], reverse: true },
          choices: ['Elimination', 'Addition', 'Hydrogenation', 'Substitution'],
          wrong: ['In an addition the π bond breaks; here a π bond forms.', 'Hydrogenation adds H₂; here H and Br leave.', 'In a substitution one group takes another’s place; here two groups leave.'],
          why: 'Two groups (H and Br) leave from neighbouring carbons and a π bond forms: an elimination, the reverse of an addition.', words: ['elimination', 'addition'] },
        { id: 'b-voc-hydrohal', q: 'Which reaction adds the two ringed atoms across the C=C?', fig: { across: ['ethp2', 'H', 'Br'] }, check: { adds: 'hydrohalogenation' },
          choices: ['Hydrohalogenation', 'Halogenation', 'Hydration', 'Halohydrin formation'],
          wrong: ['Halogenation adds two halogen atoms. Here one of the two is an H.', 'Hydration adds H and OH. Here it is H and Br.', 'Halohydrin formation adds a halogen and an OH. Here it is an H, not an OH.'],
          why: 'hydro- (H) + halogen: H and Br, hydrohalogenation.', words: ['hydrohalogenation'] }
      ]
    }
  };
})();
