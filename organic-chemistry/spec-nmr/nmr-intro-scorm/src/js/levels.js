/* levels.js: the five levels: what each asks, how many compounds it draws,
 * what every run of it must include, and the short lesson shown before it.
 *
 * `items` is the number of compounds a level draws. Shorten the activity by
 * lowering it; tools/validate.js checks each level's pool can still fill it.
 *
 * `needs` are filled first - one compound each, unless an earlier pick already
 * covers it - so every run of a level teaches the same things. The places
 * left over are a free draw that prefers a family not yet used. Which compound
 * fills each place still varies, so a retry is a different set.
 *
 * `includes` says the same thing in words, for the answer key - keep the two
 * in step. `ref` names the reference-panel sections shown with the level
 * (built in game.js); `lesson` and `how` are the screen shown before it starts.
 *
 * `terms` is the level's vocabulary, worded to match Klein Chapter 15. The
 * first six appear in the Key terms box on the lesson screen; all of them go
 * into the glossary in the reference panel once the level is unlocked, and
 * into the quick term check on each level-complete screen. A definition must
 * not give its own term away - tools/validate.js checks.
 */

function ofKind(k) { return function (m) { return m.kind === k; }; }
function hasRegion() {
  var list = Array.prototype.slice.call(arguments);
  return function (m) {
    return Chem.sets(m).some(function (s) { return list.indexOf(s.r) >= 0; });
  };
}
function hasSet(test) { return function (m) { return Chem.sets(m).some(test); }; }
function needsScaling(m) {
  var sets = Chem.sets(m);
  var min = Math.min.apply(null, sets.map(function (s) { return s.nH; }));
  return sets.some(function (s) { return s.nH % min !== 0; });
}

var LEVELS = [
  { n: 1, key: 'equiv', name: 'Equivalent protons', items: 5,
    refTitle: 'Reference: equivalence rules and key terms', ref: ['equiv', 'terms'],
    needs: [ofKind('sym'), ofKind('branch'), ofKind('ring'), ofKind('trap')],
    includes: 'a symmetric molecule, a branched one, a ring, and two look-alike groups that are not chemically equivalent',
    blurb: 'Colour chemically equivalent groups alike. Each kind of proton gives one signal.',
    lesson: [
      'In NMR, each H atom is called a proton. Protons in identical environments are ' +
      'chemically equivalent, and each kind of proton produces one signal. Count the kinds of ' +
      'protons and you have counted the signals.',
      'Two groups are chemically equivalent when a symmetry operation (a rotation or a ' +
      'reflection of the molecule) swaps them. The three protons of a CH₃ are always equivalent.',
      'Watch for look-alikes. In methyl acetate both groups are CH₃, but one is bonded to the C=O ' +
      'and the other to an O. Different neighbours, different environments: two signals.'
    ],
    how: 'Pick a colour, then click every group that belongs with it. Use a new colour for each ' +
         'kind of proton, then press Check.',
    terms: [
      { t: 'proton', d: 'What NMR calls each H atom, because its nucleus is a single positively charged particle.' },
      { t: 'chemically equivalent', d: 'In identical environments, swapped by a rotation or reflection of the molecule, so they give one signal.' },
      { t: 'signal', d: 'A peak, or a cluster of peaks, produced by one kind of proton.' },
      { t: 'number of signals', d: 'Tells you how many different kinds of protons a molecule has.' },
      { t: 'symmetry operation', d: 'A rotation or reflection that leaves the molecule looking exactly the same.' }
    ] },

  { n: 2, key: 'shift', name: 'Chemical shift', items: 5,
    refTitle: 'Reference: shift tables and key terms', ref: ['shift', 'terms'],
    needs: [hasRegion('oxygen'), hasRegion('carbonyl'),
            hasRegion('aromatic', 'vinyl', 'aldehyde', 'acid'), hasRegion('halide')],
    includes: 'a C–H on a carbon bonded to O, a C–H next to C=O, a far-downfield signal (aryl, vinylic, aldehyde or acid), and a C–H on a carbon bonded to Br',
    blurb: 'The compound is drawn and its kinds of protons are lettered. Drag each letter onto its signal.',
    lesson: [
      'The location of a signal is its chemical shift, δ, measured in ppm from the reference ' +
      'compound TMS at 0.',
      'Electronegative atoms (O, Cl, Br) and C=O groups pull electron density away from nearby ' +
      'protons: the inductive effect. Deshielded, those protons appear farther left: downfield, ' +
      'at larger δ. Protons with no electronegative neighbours stay shielded and upfield.',
      'To estimate a shift, start from the benchmark values (methyl 0.9, methylene 1.2, ' +
      'methine 1.7) and add 2.5 next to the O of an alcohol or ether, 3 next to the O of an ' +
      'ester, or 1 next to a C=O. One carbon farther away, add about one-fifth as much.'
    ],
    how: 'Each kind of proton is lettered on the structure. Drag each letter onto the signal it ' +
         'produces. The shift tables are in the reference panel under the spectrum.',
    terms: [
      { t: 'chemical shift (δ)', d: 'Where a signal sits along the x-axis, measured in ppm from TMS.' },
      { t: 'shielded', d: 'Surrounded by more electron density, so the signal appears farther right.' },
      { t: 'deshielded', d: 'Stripped of some electron density by a nearby electronegative atom, so the signal moves left.' },
      { t: 'downfield', d: 'Toward the left side of the spectrum, at larger δ.' },
      { t: 'upfield', d: 'Toward the right side of the spectrum, at smaller δ.' },
      { t: 'inductive effect', d: 'An electronegative atom pulling electron density through bonds: strongest on the next carbon, fading with distance.' },
      { t: 'benchmark values', d: 'Starting shifts for protons with no electronegative neighbours: CH₃ ~0.9, CH₂ ~1.2, CH ~1.7 ppm.' },
      { t: 'methyl', d: 'A CH₃ group.' },
      { t: 'methylene', d: 'A CH₂ group.' },
      { t: 'methine', d: 'A carbon carrying a single H, as in R₃C–H.' },
      { t: 'TMS', d: 'Tetramethylsilane, the reference compound whose signal is set at 0 ppm.' },
      { t: 'ppm', d: 'Parts per million: the unit chemical shifts are measured in.' }
    ] },

  { n: 3, key: 'integ', name: 'Integration', items: 4,
    refTitle: 'Reference: using integration values and key terms', ref: ['integ', 'terms'],
    needs: [needsScaling, hasSet(function (s) { return s.nH >= 6; }),
            function (m) { return Chem.sets(m).length >= 3; }],
    includes: 'a ratio with halves to scale up, a set of 6 equivalent protons or more, and three or more signals',
    blurb: 'The compound is hidden. Use the integration values and the formula to count the protons in each signal.',
    lesson: [
      'The area under a signal, its integration, tells you how many protons produce it. The ' +
      'spectrometer prints it as a number under each signal: a measured area in arbitrary ' +
      'units, not a count of protons.',
      'Integration values give a ratio, not a count. Divide each by the smallest, then scale so ' +
      'the total matches the number of H in the molecular formula.',
      'Example: integration values of 7.46 : 5.02 : 7.53 give about 1.5 : 1 : 1.5 after ' +
      'dividing by 5.02 and rounding. The ratio adds up to 4. If the formula has 8 H, each 1.0 ' +
      'in the ratio is worth 2 protons: the signals are 3H, 2H and 3H.'
    ],
    how: 'The compound is hidden. Drag the right number of protons onto each signal.',
    terms: [
      { t: 'integration', d: 'The area under a signal, which tells you how many protons produce it.' },
      { t: 'integration values', d: 'The numbers printed under the signals; they only mean something compared with each other.' },
      { t: 'ratio of protons', d: 'What you get by dividing every integration value by the smallest one.' },
      { t: 'molecular formula', d: 'Gives the total number of H, which turns a ratio into actual counts.' }
    ] },

  { n: 4, key: 'split', name: 'Multiplicity', title: 'Multiplicity (splitting)', items: 5,
    refTitle: 'Reference: multiplicity (n + 1 rule) and key terms', ref: ['split', 'terms'],
    needs: [hasSet(function (s) { return s.n >= 5; }), hasSet(function (s) { return s.oh; }),
            hasSet(function (s) { return !s.oh && s.n === 0; }),
            hasSet(function (s) { return s.n === 3; })],
    includes: 'a sextet or septet, an O–H, a singlet from a group with no neighbouring protons, and a quartet',
    blurb: 'Predict each signal’s multiplicity with the n + 1 rule, then check it against the spectrum.',
    lesson: [
      'The shape of a signal, its multiplicity, is the number of peaks it has. It comes from ' +
      'spin-spin splitting (coupling) by neighbouring protons: with n neighbouring protons, a ' +
      'signal has n + 1 peaks.',
      'In CH₃–CH₂–, the CH₃ has 2 neighbouring protons, so it is a triplet; the CH₂ has 3, so it ' +
      'is a quartet. Because they split each other, both signals have the same spacing: the ' +
      'coupling constant, J.',
      'Equivalent protons do not split each other. An O–H proton is labile (it exchanges too ' +
      'quickly), so it appears as a singlet and does not split its neighbours.'
    ],
    how: 'Drag a multiplicity onto each kind of proton. Once every kind has one, the spectrum ' +
         'appears so you can check your predictions.',
    terms: [
      { t: 'multiplicity', d: 'The number of peaks in a signal.' },
      { t: 'n + 1 rule', d: 'A proton with n neighbouring protons gives a signal with n + 1 peaks.' },
      { t: 'neighbouring protons', d: 'The H atoms on adjacent carbons: the ones that split a signal.' },
      { t: 'spin-spin splitting (coupling)', d: 'Neighbouring protons breaking each other’s signals into several peaks.' },
      { t: 'labile', d: 'Exchanged quickly between molecules, like an O–H proton, so it neither splits nor is split.' },
      { t: 'coupling constant (J)', d: 'The spacing between the peaks of a signal, in hertz; two protons that split each other share the same value.' },
      { t: 'singlet', d: 'A signal with one peak: no neighbouring protons.' },
      { t: 'doublet', d: 'A signal with two peaks: one neighbouring proton.' },
      { t: 'triplet', d: 'A signal with three peaks: two neighbouring protons.' },
      { t: 'quartet', d: 'A signal with four peaks: three neighbouring protons.' },
      { t: 'septet', d: 'A signal with seven peaks: six neighbouring protons, as in an isopropyl CH.' }
    ] },

  { n: 5, key: 'solve', name: 'Solve it', items: 8,
    refTitle: 'Reference: shift tables, integration, patterns and key terms',
    ref: ['shift', 'integ', 'split', 'terms'], needs: [],
    includes: 'a free draw, preferring a compound family not yet used',
    blurb: 'Chemical shift, integration and multiplicity together: identify the compound.',
    lesson: [
      'Every signal has three characteristics: its location (chemical shift, δ), its area ' +
      '(integration, I) and its shape (multiplicity, m). Read all three for each signal, along ' +
      'with the number of signals.',
      'The integration values are measured areas, not proton counts. Divide by the smallest to ' +
      'find the ratio of protons, then compare it with the ratio in each structure.',
      'Look for familiar patterns: an isolated ethyl group (a triplet and a quartet, 3 : 2), an ' +
      'isopropyl group (a doublet and a septet, 6 : 1) and a tert-butyl group (a singlet of ' +
      'nine equivalent protons).',
      'Every option offered fits part of the evidence. Find the one signal that rules each ' +
      'wrong structure out.'
    ],
    how: 'Integration values (measured areas) are printed under each signal. Use their ratio, ' +
         'the chemical shifts and the multiplicities to pick the compound that produced the ' +
         'spectrum.',
    terms: [
      { t: 'δ, I, m', d: 'Shorthand for the three characteristics of every signal: chemical shift, integration and multiplicity.' },
      { t: 'isolated ethyl group', d: 'A triplet and a quartet in a 3 : 2 ratio: CH₃CH₂– with nothing else splitting it.' },
      { t: 'isopropyl group', d: 'A doublet and a septet in a 6 : 1 ratio: (CH₃)₂CH–.' },
      { t: 'tert-butyl group', d: 'A singlet of nine equivalent protons: (CH₃)₃C–.' }
    ] }
];
