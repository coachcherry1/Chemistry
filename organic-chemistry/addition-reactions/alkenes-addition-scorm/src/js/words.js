/* words.js: the vocabulary of the whole unit, written once.
 *
 * The teacher asked for vocabulary taught the way it sticks (robust
 * vocabulary instruction, Marzano's six steps, the Frayer model, word
 * parts, dual coding, spaced retrieval). Every word here has:
 *   t       the word, exactly as Klein writes it
 *   mod     the module that teaches it (0: a word from chapters 5 to 7, recalled)
 *   d       its meaning in plain words
 *   parts   its word parts, where they help (hydro-, -onium, syn, anti ...)
 *   ex      a picture of an example (an app.js figure, drawn from the model),
 *           exText what to look at in it
 *   non     a picture of a non-example, nonText why it is not one
 *   klein   one sentence in Klein's words
 * A step shows a word card where the word is first needed (App.U.wordCard);
 * the Vocabulary drawer lists this module's words first, then earlier
 * modules', then the recalled ones. tools/validate.js checks every word of a
 * module has a card in its steps, a picture, and at least four more uses.
 */

var Words = (function () {
  'use strict';

  var W = {
    /* ---------------------------------------- recalled (chapters 5 to 7) */
    carbocation: { t: 'Carbocation', mod: 0,
      d: 'A carbon with only three bonds and a + charge. It is flat, with an empty p orbital above and below. 3° is more stable than 2°, and 2° more than 1°, because alkyl groups are electron-donating.',
      ex: { cation: ['mp', 'HBr'] }, exText: 'The C⁺ has three bonds and an empty p orbital: a 3° carbocation.',
      non: { smiles: 'CC(C)C', name: '2-methylpropane' }, nonText: 'Every carbon has four bonds: no carbocation.' },
    nucleophile: { t: 'Nucleophile', mod: 0,
      d: 'Something electron rich that attacks an electrophile with a pair of electrons: a lone pair, or a π bond.',
      parts: 'nucleo- (the nucleus, which is positive) + -phile (loving): it seeks out a positive charge.',
      ex: { smiles: '[Br-]', name: 'Br⁻' }, exText: 'Br⁻ attacks a carbocation with a lone pair.',
      non: { cation: ['mp', 'HBr'], caption: 'a carbocation' }, nonText: 'A carbocation is electron poor: it is attacked, it does not attack.' },
    electrophile: { t: 'Electrophile', mod: 0,
      d: 'Something electron poor that is attacked by a nucleophile: an H⁺, a carbocation.',
      parts: 'electro- (electrons) + -phile (loving): it seeks out electrons.',
      ex: { cation: ['mp', 'HBr'], caption: 'a carbocation' }, exText: 'A C⁺ is short of electrons.',
      non: { smiles: '[Br-]', name: 'Br⁻' }, nonText: 'Br⁻ has electrons to give: it is a nucleophile.' },
    hydrideShift: { t: 'Hydride shift', mod: 0,
      d: 'A carbocation rearrangement: an H on the carbon next to the C⁺ moves over with its pair of electrons, making a more stable carbocation.',
      parts: 'hydride: H with a pair of electrons (H⁻).',
      ex: { mech: ['m3b1', 'HCl', 1] }, exText: 'The H moves with its pair: the 2° carbocation becomes 3°.',
      non: { mech: ['dm33b1', 'HBr', 1] }, nonText: 'Here a CH₃ moves instead: a methyl shift.' },
    methylShift: { t: 'Methyl shift', mod: 0,
      d: 'A carbocation rearrangement: a CH₃ on the carbon next to the C⁺ moves over with its pair of electrons, making a more stable carbocation.',
      ex: { mech: ['dm33b1', 'HBr', 1] }, exText: 'A CH₃ moves with its pair: the 2° carbocation becomes 3°.',
      non: { mech: ['m3b1', 'HCl', 1] }, nonText: 'Here an H moves: a hydride shift.' },
    regioselective: { t: 'Regioselective', mod: 0,
      d: 'More than one product could form, differing in where the groups go, and one of them is major.',
      parts: 'regio- (region: where) + selective (one is chosen over the other).',
      ex: { rxn: ['propene', 'HBr'], product: true }, exText: 'Br could go on either carbon; it goes on C2.',
      non: { rxn: ['chx', 'HBr'], product: true }, nonText: 'Both ends of the C=C are alike: only one product can form, so there is nothing to select.' },
    chiralityCentre: { t: 'Chirality centre', mod: 0,
      d: 'A carbon with four different groups. Klein calls it a chiral center.',
      ex: { smiles: 'CC(Br)CC', name: '2-bromobutane' }, exText: 'C2 carries H, Br, CH₃ and CH₂CH₃: four different groups.',
      non: { smiles: 'CC(C)(C)Br', name: '2-bromo-2-methylpropane' }, nonText: 'C2 carries three CH₃ groups: not four different groups.' },
    enantiomers: { t: 'Enantiomers', mod: 0,
      d: 'Two molecules that are mirror images and cannot be laid on top of each other.',
      ex: { products: ['but1', 'HCl'] }, exText: 'The two 2-chlorobutanes are mirror images.',
      non: { products: ['mp', 'HCl'] }, nonText: 'No chirality centre: one compound, no mirror-image partner.' },
    racemic: { t: 'Racemic mixture', mod: 2,
      d: 'Equal amounts of a pair of enantiomers. A flat carbocation is attacked from either face equally, so a new chirality centre comes out both ways, half and half.',
      parts: 'racemic: from the Latin for a bunch of grapes, the source of the first known one (racemic acid, in wine). Read it as “both, half and half.”',
      ex: { products: ['but1', 'HBr'] }, exText: 'Both enantiomers of 2-bromobutane, in equal amounts.',
      non: { products: ['mp', 'HBr'] }, nonText: 'No new chirality centre: one product, not a mixture.' },
    protonTransfer: { t: 'Proton transfer', mod: 0,
      d: 'Klein’s pattern in which an H moves from one atom to another without its electrons (H⁺). Two curved arrows.',
      ex: { mech: ['mp', 'HBr', 0] }, exText: 'The π bond takes the H; the H–Br bond’s pair goes to Br.',
      non: { mech: ['mp', 'HBr', 1] }, nonText: 'One arrow, from a lone pair to a C⁺: a nucleophilic attack.' },
    nucAttack: { t: 'Nucleophilic attack', mod: 0,
      d: 'Klein’s pattern in which a nucleophile (a lone pair or a π bond) makes a new bond to an electrophile. One curved arrow.',
      ex: { mech: ['mp', 'HBr', 1] }, exText: 'A lone pair of Br⁻ makes a new bond to the carbocation.',
      non: { mech: ['mp', 'HBr', 0] }, nonText: 'An H moves without its electrons: a proton transfer.' },
    piBond: { t: 'π bond', mod: 0,
      d: 'The second bond of a C=C: two p orbitals overlapping side by side, above and below the line between the carbons. It is weaker than a σ bond, so it is the bond that breaks in an addition.',
      parts: 'π (pi, the Greek p): made from p orbitals. σ (sigma) bonds lie on the line between the nuclei.',
      ex: { viz: 'sigmaPi' }, exText: 'The π bond is above and below; the σ bond is on the line between the carbons.',
      non: { smiles: 'CC', name: 'ethane' }, nonText: 'Only σ bonds: every carbon has four single bonds.' },
    ez: { t: 'E and Z', mod: 0,
      d: 'How a C=C with two different groups on each carbon is named. Rank the two groups on each carbon by atomic number: Z (together) when the higher-ranked groups are on the same side, E (opposite) when they are on opposite sides.',
      parts: 'Z: German zusammen (together). E: German entgegen (opposite).',
      ex: { alk: 'pent2Z' }, exText: 'The two chains are on the same side: Z.',
      non: { alk: 'mp' }, nonText: 'One carbon of the C=C carries two identical CH₃ groups: no E or Z.' },
    elimination: { t: 'Elimination', mod: 0,
      d: 'Two groups leave from neighbouring carbons and a π bond forms: the reverse of an addition. It is favoured at high temperature.',
      ex: { across: ['mp', 'H', 'Br'], reverse: true }, exText: 'H and Br leave and the C=C forms.',
      non: { across: ['mp', 'H', 'Br'] }, nonText: 'H and Br add and the π bond breaks: an addition.' },
    thermo: { t: 'Thermodynamically favorable', mod: 0,
      d: 'ΔG is negative: the products are lower in free energy than the reactants. ΔG = ΔH − TΔS, so the temperature can change which way it goes.',
      ex: { viz: 'gBars', t: 0.1 }, exText: 'Cold: ΔG is negative, so the addition is thermodynamically favorable.',
      non: { viz: 'gBars', t: 0.9 }, nonText: 'Hot: ΔG is positive for the addition, so the reverse (elimination) is.' },
    leChatelier: { t: 'Le Châtelier’s principle', mod: 0,
      d: 'A system at equilibrium shifts to undo a change: add more of a reactant and more product forms; take one away and it re-forms.',
      ex: { viz: 'eqMini', water: 0.9 }, exText: 'Lots of water: mostly alcohol.',
      non: { viz: 'eqMini', water: 0.1 }, nonText: 'Little water: mostly alkene.' },

    /* -------------------------------------------- module 1 (alkenes) */
    addition: { t: 'Addition reaction', mod: 1,
      d: 'Two groups add across a double bond: the π bond breaks and two new σ bonds form, one to each carbon of the C=C.',
      parts: 'add (put on) + across the double bond: one group goes on each carbon.',
      ex: { across: ['mp', 'H', 'Br'] }, exText: 'H and Br add across the C=C (the new atoms are ringed).',
      non: { across: ['mp', 'H', 'Br'], reverse: true }, nonText: 'An elimination is the reverse: two groups leave and a π bond forms.',
      klein: 'In an addition reaction, two groups are added across a double bond.' },
    vinylic: { t: 'Vinylic carbon', mod: 1,
      d: 'A carbon of the C=C double bond. Every alkene has two.',
      ex: { alk: 'mp', hot: 'vinylic' }, exText: 'The two carbons of the double bond (blue).',
      non: { alk: 'mp', hot: 'methyls' }, nonText: 'These carbons are bonded to a vinylic carbon, but they are not in the C=C.' },
    substitution: { t: 'Degree of substitution', mod: 1,
      d: 'How many carbons are attached to the two vinylic carbons: monosubstituted (1) up to tetrasubstituted (4). The more substituted alkene is the Zaitsev product of eliminations.',
      parts: 'mono- (1), di- (2), tri- (3), tetra- (4) + substituted (a carbon in place of an H).',
      ex: { alk: 'mb2', hot: 'attached' }, exText: '2-methylbut-2-ene: three carbons (orange) on the C=C, trisubstituted.',
      non: { alk: 'propene', hot: 'attached' }, nonText: 'Propene: one carbon on the C=C, monosubstituted.' },
    hydrohalogenation: { t: 'Hydrohalogenation', mod: 1,
      d: 'Adding H and X (Cl, Br or I) across a C=C, with HX.',
      parts: 'hydro- (H) + halogen + -ation (a process): adding H and a halogen.',
      ex: { across: ['mp', 'H', 'Br'] }, exText: 'H and Br add.',
      non: { across: ['mp', 'H', 'OH'] }, nonText: 'H and OH add: hydration, not hydrohalogenation.' },
    hydration: { t: 'Hydration', mod: 1,
      d: 'Adding water, H and OH, across a C=C: an alcohol forms.',
      parts: 'hydr- (water, as in hydrate) + -ation: adding water. Not hydrogenation, which adds H₂.',
      ex: { across: ['mp', 'H', 'OH'] }, exText: 'H and OH add: an alcohol.',
      non: { across: ['mp', 'H', 'H'] }, nonText: 'H and H add: hydrogenation, not hydration.' },
    hydrogenation: { t: 'Hydrogenation', mod: 1,
      d: 'Adding H₂, an H on each carbon of the C=C: the alkene becomes an alkane. Margarine is made by hydrogenating vegetable oils.',
      parts: 'hydrogen + -ation: adding hydrogen. Not hydration, which adds water.',
      ex: { across: ['mp', 'H', 'H'] }, exText: 'H and H add: an alkane.',
      non: { across: ['mp', 'H', 'OH'] }, nonText: 'H and OH add: hydration.' },
    halogenation: { t: 'Halogenation', mod: 1,
      d: 'Adding two halogen atoms (Br and Br, or Cl and Cl) across a C=C, one on each carbon.',
      parts: 'halogen + -ation: adding halogen atoms (two of them).',
      ex: { across: ['mp', 'Br', 'Br'] }, exText: 'A Br adds to each carbon.',
      non: { across: ['mp', 'Br', 'OH'] }, nonText: 'A Br and an OH add: halohydrin formation.' },
    halohydrin: { t: 'Halohydrin formation', mod: 1,
      d: 'Adding a halogen and an OH across a C=C. The product, with X on one carbon and OH on the next, is a halohydrin.',
      parts: 'halo- (a halogen) + -hydrin (OH, from water): a halogen and an OH.',
      ex: { across: ['mp', 'Br', 'OH'] }, exText: 'A Br and an OH add.',
      non: { across: ['mp', 'Br', 'Br'] }, nonText: 'Two Br atoms add: halogenation.' },
    dihydroxylation: { t: 'Dihydroxylation', mod: 1,
      d: 'Adding two OH groups across a C=C, one on each carbon: a diol forms. Antifreeze is a diol, ethane-1,2-diol.',
      parts: 'di- (two) + hydroxyl (OH) + -ation: adding two OH groups.',
      ex: { across: ['mp', 'OH', 'OH'] }, exText: 'An OH adds to each carbon: a diol.',
      non: { across: ['mp', 'H', 'OH'] }, nonText: 'Only one OH adds (and an H): hydration.' },
    ethylene: { t: 'Ethylene', mod: 1,
      d: 'The common name of ethene, CH₂=CH₂, the simplest alkene. Plants give it off to ripen fruit, and it is made into polyethylene (plastic bags and bottles).',
      ex: { alk: 'ethylene' }, exText: 'Ethene, C₂H₄.', non: { smiles: 'CC', name: 'ethane' }, nonText: 'Ethane has no C=C.' },
    propylene: { t: 'Propylene', mod: 1,
      d: 'The common name of propene, CH₂=CHCH₃. It is made into polypropylene (yogurt cups, rope).',
      ex: { alk: 'propene' }, exText: 'Propene.', non: { smiles: 'CCC', name: 'propane' }, nonText: 'Propane has no C=C.' },
    vinyl: { t: 'Vinyl group', mod: 1,
      d: 'The group CH₂=CH–, a C=C with one more bond to the rest of the molecule. Vinyl chloride is made into PVC pipes.',
      ex: { smiles: 'C=CCl', name: 'vinyl chloride (chloroethene)' }, exText: 'The C=C carries the Cl directly.',
      non: { smiles: 'C=CCBr', name: 'allyl bromide (3-bromopropene)' }, nonText: 'One CH₂ sits between the C=C and the Br: an allyl group.' },
    allyl: { t: 'Allyl group', mod: 1,
      d: 'The group CH₂=CHCH₂–: a C=C, then one CH₂, then the rest of the molecule.',
      ex: { smiles: 'C=CCBr', name: 'allyl bromide (3-bromopropene)' }, exText: 'A CH₂ sits between the C=C and the Br.',
      non: { smiles: 'C=CCl', name: 'vinyl chloride (chloroethene)' }, nonText: 'The Cl is on the C=C itself: a vinyl group.' },
    intermediate: { t: 'Intermediate', mod: 1,
      d: 'A species made in one step of a mechanism and used up in a later step. It is never the product. When HBr adds to an alkene, the intermediate is a carbocation.',
      parts: 'inter- (between): it comes between the reactants and the products.',
      ex: { cation: ['mp', 'HBr'] }, exText: 'The carbocation: made in step 1, used up in step 2.',
      non: { iso: ['mp', 'HBr', 0] }, nonText: 'The product: it is what is left at the end.' },

    /* ---------------------------------------- module 2 (carbocations) */
    regiochemistry: { t: 'Regiochemistry', mod: 2,
      d: 'Where the groups end up: which carbon of the C=C gets which group.',
      parts: 'regio- (region: where) + chemistry.',
      ex: { pair: [{ smiles: 'CC(Br)C', name: '2-bromopropane' }, { smiles: 'BrCCC', name: '1-bromopropane' }], captions: ['Br on C2', 'Br on C1'] },
      exText: 'The two possible products of propene and HBr differ only in where the Br is.',
      non: { products: ['but1', 'HBr'], name: 'the two enantiomers of 2-bromobutane' }, nonText: 'These two differ in their faces (wedge or dash), not in where the Br is: that is stereochemistry.' },
    markovnikov: { t: 'Markovnikov addition', mod: 2,
      d: 'The halogen (or OH) goes to the more substituted carbon of the C=C, and the H goes to the carbon that already has more H atoms, because that path makes the more stable carbocation.',
      parts: 'Markovnikov: the Russian chemist who saw the pattern in 1869.',
      ex: { rxn: ['mp', 'HBr'], product: true }, exText: 'The Br goes to the more substituted carbon.',
      non: { rxn: ['mp', 'HBrROOR'], product: true }, nonText: 'With peroxides the Br goes to the less substituted carbon: anti-Markovnikov.',
      klein: 'Hydrohalogenation is regioselective: the halogen is generally installed at the more substituted position (Markovnikov addition).' },
    antiMarkovnikov: { t: 'Anti-Markovnikov addition', mod: 2,
      d: 'The halogen (or OH) goes to the less substituted carbon of the C=C: the opposite of Markovnikov.',
      parts: 'anti- (against) + Markovnikov.',
      ex: { rxn: ['mp', 'HBrROOR'], product: true }, exText: 'HBr with peroxides: the Br goes to the less substituted carbon.',
      non: { rxn: ['mp', 'HBr'], product: true }, nonText: 'HBr alone: Markovnikov.',
      klein: 'In the presence of peroxides, addition of HBr proceeds via an anti-Markovnikov addition.' },
    peroxide: { t: 'Peroxide (ROOR)', mod: 2,
      d: 'A compound with two O atoms bonded to each other. Its weak O–O bond starts a different path for HBr (the reason comes later in the course), with Br going to the less substituted carbon.',
      parts: 'per- (extra) + oxide: one O more than usual, O–O.',
      ex: { smiles: 'CC(C)(C)OOC(C)(C)C', name: 'a peroxide (ROOR)' }, exText: 'Two O atoms bonded to each other.',
      non: { smiles: 'CCOCC', name: 'an ether (ROR)' }, nonText: 'One O between the carbons: not a peroxide.' },
    acidHydration: { t: 'Acid-catalyzed hydration', mod: 2,
      d: 'Water adds across a C=C (H and OH) with an acid catalyst (H₃O⁺, made from H₂O and H₂SO₄): Markovnikov, through a carbocation.',
      parts: 'acid-catalyzed (sped up by an acid that is given back) + hydration (adding water).',
      ex: { rxn: ['mb2', 'H3O'], product: true }, exText: 'The OH goes to the more substituted carbon.',
      non: { rxn: ['mb2', 'HCl'], product: true }, nonText: 'HCl adds H and Cl: hydrohalogenation.' },
    catalyst: { t: 'Catalyst', mod: 2,
      d: 'Something that speeds a reaction up and is given back unchanged at the end. In acid-catalyzed hydration, H₃O⁺ gives an H⁺ in step 1 and gets one back in step 3.',
      ex: { viz: 'cycle' }, exText: 'The H⁺ (red) goes in and comes back out.',
      non: { text: 'HBr is used up: its H and Br both end up in the product, so it is a reagent, not a catalyst.' }, nonText: '' },
    backAttack: { t: 'Back-side attack', mod: 0,
      d: 'A nucleophile attacking a carbon from the side opposite the bond that breaks, as in SN2. The carbon’s other three groups swing over like an umbrella in the wind: inversion of configuration.',
      ex: { products: ['chx', 'Br2'] }, exText: 'Br⁻ opens the bromonium ion from the back side: the two Br end up on opposite faces.',
      non: { products: ['chx', 'HBr'] }, nonText: 'A flat carbocation is attacked from either face: no back side.' },
    zaitsev: { t: 'Zaitsev product', mod: 0,
      d: 'The more substituted alkene an elimination can make. A strong base that is not bulky, such as NaOEt or NaOMe, gives it as the major product.',
      ex: { smiles: 'CC=C(C)C', name: '2-methylbut-2-ene' }, exText: 'From 2-bromo-2-methylbutane with NaOEt: the C=C has three carbons on it.',
      non: { smiles: 'C=C(C)CC', name: '2-methylbut-1-ene' }, nonText: 'Only two carbons on the C=C: the less substituted alkene.' },
    hofmann: { t: 'Hofmann product', mod: 0,
      d: 'The less substituted alkene an elimination can make. A bulky base, t-BuOK, takes the most open H and gives it as the major product.',
      ex: { smiles: 'C=C(C)CC', name: '2-methylbut-1-ene' }, exText: 'From 2-bromo-2-methylbutane with t-BuOK: the C=C has only two carbons on it.',
      non: { smiles: 'CC=C(C)C', name: '2-methylbut-2-ene' }, nonText: 'The more substituted alkene: what NaOEt gives.' },
    concerted: { t: 'Concerted', mod: 0,
      d: 'Happening in one step: every bond that breaks and every bond that forms changes at the same moment, with no intermediate. SN2 is concerted.',
      parts: 'concert (acting together, as players do in a concert).',
      ex: { mech: ['mp', 'BH3', 0] }, exText: 'Both arrows at once: the π bond attacks the B as a B–H pair carries its H to the other carbon.',
      non: { cation: ['mp', 'HBr'] }, nonText: 'HBr makes this carbocation first, an intermediate that waits for Br⁻: two steps, not concerted.' },
    aldehyde: { t: 'Aldehyde', mod: 0,
      d: 'A compound with a C=O whose carbon also carries an H (a CHO group, at the end of a chain). Its name ends in -al.',
      ex: { smiles: 'CCC=O', name: 'propanal' }, exText: 'The C=O carbon carries an H: an aldehyde.',
      non: { smiles: 'CC(C)=O', name: 'propan-2-one' }, nonText: 'The C=O carbon carries two carbons: a ketone.' },
    ketone: { t: 'Ketone', mod: 0,
      d: 'A compound with a C=O whose carbon is bonded to two carbons. Its name ends in -one.',
      ex: { smiles: 'CC(C)=O', name: 'propan-2-one' }, exText: 'The C=O carbon carries two carbons: a ketone.',
      non: { smiles: 'CCC=O', name: 'propanal' }, nonText: 'The C=O carbon carries an H: an aldehyde.' },
    oxonium: { t: 'Oxonium ion', mod: 2,
      d: 'An O with three bonds and a + charge. In hydration, water attacks the carbocation and makes one; a proton transfer then turns it into the alcohol.',
      parts: 'ox- (oxygen) + -onium (a positive ion, as in ammonium).',
      ex: { smiles: 'CC(C)(C)[OH2+]', name: 'an oxonium ion', mechStyle: true }, exText: 'The O has three bonds and a + charge.',
      non: { smiles: 'CC(C)(C)O', name: '2-methylpropan-2-ol' }, nonText: 'The alcohol: the O has two bonds and no charge.' }
,

    /* ------------------------------------------ module 3 (bridges) */
    bridge: { t: 'Bridge (bridged intermediate)', mod: 3,
      d: 'A three-membered ring made of the two carbons of the old C=C and one more atom that carries a + charge (Br⁺, Cl⁺, Hg⁺ or OH⁺). Both carbons stay bonded to it, so there is no free carbocation and nothing rearranges.',
      parts: 'bridged: the extra atom bridges the two carbons, bonded to both.',
      ex: { bridged: ['mp', 'Br2'] }, exText: 'The Br⁺ is bonded to both carbons: a bridge.',
      non: { cation: ['mp', 'HBr'] }, nonText: 'A carbocation: one carbon has only three bonds, nothing bridges it.' },
    inducedDipole: { t: 'Induced dipole', mod: 3,
      d: 'A dipole made by a neighbour: the electron-rich π bond pushes the electrons of Br–Br away, so the near Br becomes δ+ and the far Br δ−.',
      parts: 'induced (brought about by something else) + dipole (two poles, δ+ and δ−).',
      ex: { viz: 'polarize', p: 1 }, exText: 'Near the π bond, Br₂ is δ+ at the near end and δ− at the far end.',
      non: { viz: 'polarize', p: 0 }, nonText: 'Far from any π bond, Br–Br is nonpolar: its electrons are shared equally.' },
    bromonium: { t: 'Bromonium ion', mod: 3,
      d: 'The bridge Br₂ makes: a three-membered ring of two carbons and a Br⁺. With Cl₂ it is a chloronium ion.',
      parts: 'brom- (bromine) + -onium (a positive ion, as in oxonium and ammonium).',
      ex: { bridged: ['chx', 'Br2'] }, exText: 'The Br⁺ bridges the two carbons of cyclohexene’s old C=C.',
      non: { cation: ['chx', 'HBr'] }, nonText: 'A carbocation: the + charge on one carbon, nothing bridging it.' },
    antiAddition: { t: 'Anti addition', mod: 3,
      d: 'The two new groups add to opposite faces of the C=C: one on a wedge, the other on a dash. A bridge is opened from the back side, so its additions are anti.',
      parts: 'anti- (opposite, as in anti-coplanar).',
      ex: { products: ['chx', 'Br2'] }, exText: 'trans-1,2-Dibromocyclohexane: one Br on a wedge, one on a dash.',
      non: { smiles: 'Br[C@H]1CCCC[C@H]1Br', name: 'cis-1,2-dibromocyclohexane' }, nonText: 'Both Br on the same face (here both on dashes): a syn addition would give this. Br₂ never does.' },
    bromohydrin: { t: 'Bromohydrin', mod: 3,
      d: 'A halohydrin with Br: a Br on one carbon and an OH on the next. Br₂ in water makes one; the OH goes to the more substituted carbon, anti to the Br. With Cl₂ it is a chlorohydrin.',
      parts: 'bromo- (Br) + -hydrin (OH, from water).',
      ex: { products: ['mch', 'Br2H2O'] }, exText: 'The OH on the more substituted carbon, the Br on the next one, on opposite faces.',
      non: { products: ['mch', 'Br2'] }, nonText: 'Two Br atoms and no OH: a dibromide.' },
    mercurinium: { t: 'Mercurinium ion', mod: 3,
      d: 'The bridge Hg(OAc)₂ makes: two carbons and an Hg⁺ (carrying OAc) in a three-membered ring. Water opens it at the more substituted carbon.',
      parts: 'mercur- (mercury, Hg) + -onium (a positive ion).',
      ex: { bridged: ['dm33b1', 'HgOAc'] }, exText: 'The Hg⁺ bridges the two carbons; no carbocation forms, so nothing rearranges.',
      non: { bridged: ['dm33b1', 'Br2'] }, nonText: 'A Br⁺ bridging the carbons: a bromonium ion.' },
    oxymerc: { t: 'Oxymercuration-demercuration', mod: 3,
      d: 'Adding H and OH (Markovnikov) through a mercurinium ion, with no rearrangement: first Hg(OAc)₂ and water (oxy- and mercur-ation), then NaBH₄ swaps the Hg for an H (de-mercur-ation).',
      parts: 'oxy- (O, the OH added) + mercur- (Hg added) + de- (removed): the Hg goes on, then comes off.',
      ex: { rxn: ['dm33b1', 'HgOAc'], product: true }, exText: 'The OH on C2 and the skeleton unchanged: no methyl shift.',
      non: { rxn: ['dm33b1', 'H3O'], product: true }, nonText: 'Acid-catalyzed hydration goes through a carbocation, which rearranges first.' },
    peroxyAcid: { t: 'Peroxy acid (RCO₃H)', mod: 3,
      d: 'A carboxylic acid with one O more, R–C(=O)–O–O–H. Its weak O–O bond lets it hand one O to a C=C, making an epoxide. MCPBA is a common one.',
      parts: 'per- (one more) + oxy (O) + acid.',
      ex: { smiles: 'CC(=O)OO', name: 'peroxyacetic acid (RCO₃H)' }, exText: 'The O–O bond: one O is handed to the C=C.',
      non: { smiles: 'CC(=O)O', name: 'acetic acid (RCO₂H)' }, nonText: 'No O–O bond: an ordinary carboxylic acid.' },
    epoxide: { t: 'Epoxide', mod: 3,
      d: 'A three-membered ring of two carbons and an O, with no charge. A peroxy acid makes one from a C=C; H₃O⁺ then protonates it into a bridge.',
      parts: 'ep- (on, across) + oxide (O): an O across the two carbons.',
      ex: { epoxide: 'chx' }, exText: 'An O bridging the two carbons of cyclohexene’s old C=C (cyclohexene oxide).',
      non: { smiles: 'OC1CCCCC1', name: 'cyclohexanol' }, nonText: 'An O on one carbon only (an OH): an alcohol, not a ring, not an epoxide.' },
    synAddition: { t: 'Syn addition', mod: 4,
      d: 'The two new groups add to the same face of the C=C: both on wedges (or both on dashes). An addition in one step is syn: both new bonds form at the same moment, from one side.',
      parts: 'syn- (together, on the same side).',
      ex: { products: ['pent2Z', 'OsO4'] }, exText: 'Both OH on wedges (in the mirror image, both on dashes): the same face.',
      non: { products: ['pent2Z', 'RCO3H'] }, nonText: 'One OH on a wedge, the other on a dash: anti addition, through a bridge.' },
    hydroborationOx: { t: 'Hydroboration-oxidation', mod: 4,
      d: 'Adding H and OH across a C=C, anti-Markovnikov and syn: BH₃ adds in one step (the B to the less substituted carbon, an H to the other), then H₂O₂ with NaOH puts an OH where the B was.',
      parts: 'hydro- (H) + bor- (boron) + -ation; then oxidation: the B is replaced by an O.',
      ex: { rxn: ['mch', 'BH3'], product: true }, exText: 'The OH on the less substituted carbon; the new H and OH on the same face.',
      non: { rxn: ['mch', 'H3O'], product: true }, nonText: 'Acid-catalyzed hydration: the OH on the more substituted carbon (Markovnikov).' },
    catHydrogenation: { t: 'Catalytic hydrogenation', mod: 4,
      d: 'Adding H₂ across a C=C on a metal (Pt, Pd or Ni): both H atoms come from the metal’s side, so the addition is syn. The alkene becomes an alkane.',
      parts: 'hydrogen + -ation (adding H₂), catalytic (with a catalyst).',
      ex: { viz: 'metal', p: 1 }, exText: 'Two H atoms add from the metal’s side, at once.',
      non: { rxn: ['mb2', 'BH3'], product: true }, nonText: 'Hydroboration-oxidation adds H and OH, not H and H.' },
    heteroCatalyst: { t: 'Heterogeneous catalyst', mod: 4,
      d: 'A catalyst in a different phase from what reacts: a solid metal (Pt, Pd or Ni) with the alkene and H₂ around it. It speeds up the reaction and is not used up.',
      parts: 'hetero- (different) + -geneous (kind, as in genus).',
      ex: { viz: 'metal', p: 0.6 }, exText: 'The solid Pt holds the H atoms and the alkene on its surface.',
      non: { viz: 'cycle' }, nonText: 'H₃O⁺ in hydration is dissolved with the reactants: a catalyst, but not a heterogeneous one.' },
    synDihydroxylation: { t: 'Syn dihydroxylation', mod: 4,
      d: 'Adding two OH groups to the same face of a C=C: OsO₄ (then NaHSO₃ in water) or cold KMnO₄ with NaOH. A ring of O atoms forms on one face in one step, then lets go of the diol.',
      parts: 'syn (same face) + di (two) + hydroxyl (OH) + -ation (adding).',
      ex: { products: ['mch', 'OsO4'] }, exText: 'Both OH on the same face of the ring.',
      non: { products: ['mch', 'RCO3H'] }, nonText: 'Anti dihydroxylation (a peroxy acid, then H₃O⁺): the two OH on opposite faces.' },
    ozonolysis: { t: 'Ozonolysis', mod: 4,
      d: 'Cutting a C=C with O₃ (then DMS): each carbon of the C=C becomes a C=O. A carbon that carried an H gives an aldehyde; a carbon with two carbon groups gives a ketone.',
      parts: 'ozone (O₃) + -lysis (cutting apart, as in hydrolysis).',
      ex: { rxn: ['mb2', 'O3'], product: true }, exText: 'The C=C is cut: ethanal (an aldehyde) and propan-2-one (a ketone).',
      non: { rxn: ['mb2', 'OsO4'], product: true }, nonText: 'OsO₄ adds two OH and keeps the C–C bond.' },
    synthesis: { t: 'Synthesis', mod: 5,
      d: 'Making a target compound from a starting compound by choosing the reagents for each step. In a one-step synthesis one reaction does it; in a two-step synthesis the first reaction makes a compound the second one needs.',
      parts: 'syn- (together) + thesis (putting): putting a molecule together.',
      ex: { route: ['mch', ['BH3']], show: true }, exText: 'The target, trans-2-methylcyclohexanol, from 1-methylcyclohexene: the reagents are what you choose.',
      non: { text: 'Predicting a product: the reagents are given and the product is asked. In a synthesis the product is given and the reagents are asked.' }, nonText: '' },
    retrosynthesis: { t: 'Retrosynthesis', mod: 5,
      d: 'Working backwards from the target to the starting compound, one step at a time. The open arrow ⇒ means "can be made from".',
      parts: 'retro- (backwards) + synthesis.',
      ex: { retro: ['CCC(C)Br', ['tBuOK', 'HBrROOR']] }, exText: 'Read from the left: 1-bromobutane can be made from but-1-ene, which can be made from 2-bromobutane.',
      non: { route: ['CCC(C)Br', ['tBuOK', 'HBrROOR']], show: true }, nonText: 'The same two steps written forwards (→): the synthesis itself.' },
    protEpoxide: { t: 'Protonated epoxide', mod: 3,
      d: 'An epoxide whose O has taken an H⁺ from H₃O⁺: the O now carries a + charge, a bridge like the bromonium ion. Water opens it from the back side: anti, a trans diol.',
      ex: { bridged: ['chx', 'RCO3H'] }, exText: 'The OH⁺ bridges the two carbons.',
      non: { epoxide: 'chx' }, nonText: 'The epoxide itself: no charge, not yet a bridge to open.' }
  };

  var ORDER = Object.keys(W);

  function get(id) {
    var w = W[id];
    if (!w) throw new Error('No word ' + id);
    return w;
  }

  /* The Vocabulary drawer: this module's words, then earlier modules', then
     the words recalled from earlier topics. */
  function glossary(mod) {
    var box = document.createElement('div');
    box.className = 'glossary';
    var groups = [
      { head: 'This module', ids: ORDER.filter(function (k) { return W[k].mod === mod; }) },
      { head: 'Earlier modules', ids: ORDER.filter(function (k) { return W[k].mod > 0 && W[k].mod < mod; }) },
      { head: 'From earlier topics', ids: ORDER.filter(function (k) { return W[k].mod === 0; }) }
    ];
    groups.forEach(function (g) {
      if (!g.ids.length) return;
      var h4 = document.createElement('h4');
      h4.textContent = g.head;
      box.appendChild(h4);
      var dl = document.createElement('dl');
      dl.className = 'vocab';
      g.ids.forEach(function (k) {
        var w = W[k];
        var dt = document.createElement('dt');
        dt.textContent = w.t;
        var dd = document.createElement('dd');
        dd.textContent = w.d + (w.parts ? ' (' + w.parts + ')' : '');
        dl.appendChild(dt);
        dl.appendChild(dd);
      });
      box.appendChild(dl);
    });
    return box;
  }

  return { W: W, ORDER: ORDER, get: get, glossary: glossary };
})();
