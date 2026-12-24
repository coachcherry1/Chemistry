/* data.js: the words of the activity: the chemical shift ranges, the IR bands, the
 * bonds an IR spectrum shows and the key terms. This is the file to edit to
 * make the activity speak the way you teach.
 *
 * Every position is a round, typical one. Students read a spectrum by range
 * and by shape, never by an exact number, and nothing here is quoted as a
 * measured value. A ketone's and an ester's C=O are both "a carbonyl".
 * No author, book, table or figure is ever named in student text.
 */

/* --------------------------------------------------------------- ¹H NMR */

/* The chemical shift ranges, downfield first ("zone" is a word of this code
   only: students never read it). `range` is where the validator holds every
   typical shift; `show` is what students read. The gaps between the ranges
   keep every signal clearly inside one of them. */
var ZONES = {
  acid:  { range: [11.0, 11.8], show: '11 to 12', what: 'the O–H of a carboxylic acid', chart: 'acid O–H', bar: [11, 12] },
  ald:   { range: [9.4, 10.1],  show: '9 to 10',  what: 'the H of an aldehyde (on the C=O carbon)', chart: 'aldehyde H', bar: [9, 10.2] },
  ring:  { range: [6.8, 8.1],   show: '7 to 8',   what: 'H on a benzene ring', chart: 'ring H', bar: [6.8, 8.2] },
  on:    { range: [3.1, 5.0],   show: '3 to 5',   what: 'C–H on a carbon bonded to an O or a Br', chart: 'on an O or Br', bar: [3, 5] },
  next:  { range: [2.05, 2.95], show: '2 to 3',   what: 'C–H on a carbon bonded to a C=O, a C≡N, an N or a benzene ring', chart: 'on a C=O, C≡N, N or ring', bar: [2, 3] },
  plain: { range: [0.8, 1.9],   show: 'below 2',  what: 'C–H on a plain carbon, with nothing electronegative on it', chart: 'plain C–H', bar: [0.7, 2] }
};

/* the zone of each kind of proton (model.js finds the kind from the structure);
   an O–H or N–H wanders, so it has no zone of its own */
var ZONE_OF = {
  alkyl: 'plain', carbonyl: 'next', nitrile: 'next', benzylic: 'next', nitrogen: 'next',
  halide: 'on', oxygen: 'on', aromatic: 'ring', aldehyde: 'ald', acid: 'acid',
  alcohol: null, amine: null
};

var MULTIPLICITY = ['singlet', 'doublet', 'triplet', 'quartet', 'quintet', 'sextet', 'septet', 'octet', 'nonet'];

/* ------------------------------------------------------------------- IR */

/* the labels of Level 1 */
var IR_FAMILIES = {
  oh:       { label: 'O–H', at: 'near 3300' },
  nh:       { label: 'N–H', at: 'near 3300' },
  ch:       { label: 'C–H', at: 'near 3000' },
  triple:   { label: 'C≡N', at: 'near 2250' },
  carbonyl: { label: 'C=O', at: 'near 1700' },
  cc:       { label: 'C=C (ring)', at: '1600 and 1500' }
};

/* `tol` is the window a scored band must sit in; scored bands sit above
   1500 cm⁻¹ (the fingerprint region is drawn, never scored). */
var IR_GROUPS = {
  oh_alcohol: {
    family: 'oh', label: 'O–H (alcohol)', at: 'near 3300', tol: [3180, 3620],
    hint: 'Broad and rounded, and it ends before the C–H bands: an alcohol O–H.'
  },
  oh_acid: {
    family: 'oh', label: 'O–H (carboxylic acid)', at: '3300 to 2500', tol: [2480, 3320],
    hint: 'Enormously broad: it swallows the C–H bands. Only a carboxylic acid does that.'
  },
  nh_amine1: {
    family: 'nh', label: 'N–H (an NH₂)', at: 'near 3300', tol: [3245, 3500],
    hint: 'Two small spikes: two N–H bonds, an NH₂.'
  },
  nh_amine2: {
    family: 'nh', label: 'N–H (an NH)', at: 'near 3300', tol: [3200, 3460],
    hint: 'One small spike: a single N–H bond.'
  },
  ch_sp3: {
    family: 'ch', label: 'C–H (sp³)', at: 'just right of 3000', tol: [2840, 3000],
    hint: 'Just right of 3000: the H is on an sp³ carbon. Almost every organic spectrum has this.'
  },
  ch_sp2: {
    family: 'ch', label: 'C–H (sp² ring)', at: 'just left of 3000', tol: [3000, 3140],
    hint: 'Just left of 3000: the H is on an sp² carbon, here a benzene ring.'
  },
  ch_aldehyde: {
    family: 'ch', label: 'C–H (aldehyde)', at: '2800 and 2700', tol: [2680, 2840],
    hint: 'Two small bands near 2800 and 2700: the C–H of an aldehyde.'
  },
  cn_nitrile: {
    family: 'triple', label: 'C≡N', at: 'near 2250', tol: [2180, 2300],
    hint: 'Sharp, near 2250, where almost nothing else absorbs.'
  },
  co_carbonyl: {
    family: 'carbonyl', label: 'C=O (a carbonyl)', at: 'near 1700', tol: [1620, 1900],
    hint: 'Strong and sharp near 1700: a carbonyl.'
  },
  cc_arene: {
    family: 'cc', label: 'C=C (benzene ring)', at: '1600 and 1500', tol: [1480, 1650],
    hint: 'A pair of bands near 1600 and 1500: a benzene ring.'
  },
  co_single: {
    family: 'cosingle', label: 'C–O (single bond)', at: '1000 to 1300', fingerprint: true,
    hint: 'In the fingerprint region, so it is not one of the bands you label.'
  }
};

/* why a label is wrong for a band: what that bond's band looks like */
var IR_LOOK = {
  oh: 'an O–H band is broad and rounded near 3300 (in an acid, enormously broad from 3300 to 2500)',
  nh: 'an N–H band is one or two small spikes near 3300',
  ch: 'C–H bands sit close to 3000',
  triple: 'a C≡N band is sharp and near 2250, where almost nothing else absorbs',
  carbonyl: 'a C=O band is strong and sharp near 1700',
  cc: 'a ring C=C gives a pair of bands near 1600 and 1500'
};

/* What an IR spectrum is asked for: which of these bonds does it show?
   `win` is the stretch of the axis lit when the case file points at it. */
var BONDS = {
  oh:   { name: 'an O–H', look: 'a broad, rounded band near 3300', win: [3650, 3080] },
  acid: { name: 'an acid O–H', look: 'one enormously broad band from 3300 to 2500', win: [3400, 2480] },
  nh:   { name: 'an N–H', look: 'one or two small spikes near 3300', win: [3460, 3200] },
  cn:   { name: 'a C≡N', look: 'a sharp band near 2250', win: [2310, 2190] },
  co:   { name: 'a carbonyl (C=O)', look: 'a strong, sharp band near 1700', win: [1810, 1630] }
};

/* The choices of "What does the IR show?": the same six, in the same order,
   every time (left to right along the axis), so nothing but the spectrum
   gives the answer away. */
var READS = [
  { id: 'oh',    bonds: ['oh'],         text: 'An O–H' },
  { id: 'nh',    bonds: ['nh'],         text: 'An N–H' },
  { id: 'cn',    bonds: ['cn'],         text: 'A C≡N' },
  { id: 'co',    bonds: ['co'],         text: 'A carbonyl (C=O)' },
  { id: 'cooh',  bonds: ['co', 'acid'], text: 'A carbonyl and an O–H' },
  { id: 'none',  bonds: [],             text: 'None of these: only C–H' }
];

/* functional-group families (the answer key and the draw; never asked) */
var CLASSES = {
  alcohol: 'an alcohol', ether: 'an ether', ketone: 'a ketone', aldehyde: 'an aldehyde', acid: 'a carboxylic acid',
  ester: 'an ester', amine1: 'a 1° amine', amine2: 'a 2° amine', amine3: 'a 3° amine', nitrile: 'a nitrile',
  halide: 'an alkyl halide', arene: 'an aromatic hydrocarbon'
};

/* ------------------------------------------------------------ key terms
   Words a chemist uses, defined as in the NMR intro: [name, meaning, rivals].
   They are in the glossary, in the term check after each level and, once that
   check is done, in the level's Key terms box. The rivals are the words the
   term check offers beside the right one: words that could be mixed up with
   it, never a random one. Everyday words (check, assemble) are not terms. */
var TERMS = {
  1: [
    ['molecular formula', 'The number of atoms of each element in one molecule, such as C₄H₈O₂. Here it tells you how many H the signals share.',
      ['empirical formula', 'HDI (hydrogen deficiency index)', 'integration (I)', 'constitutional isomers']],
    ['HDI (hydrogen deficiency index)', 'The number of rings plus π bonds in a molecule. A C=O is one π bond, a C≡N two, a benzene ring four in all.',
      ['molecular formula', 'multiplicity (m)', 'n + 1 rule', 'integration (I)']],
    ['carbonyl', 'A C=O. In the IR it is the strong, sharp band near 1700.', ['nitrile', 'hydroxyl group', 'carboxyl group']],
    ['fingerprint region', 'The part of an IR spectrum below 1500 cm⁻¹: many overlapping bands, so you do not read it bond by bond.',
      ['diagnostic region', 'wavenumber (cm⁻¹)', 'absorption band']],
    ['chemical shift (δ)', 'Where a signal sits on the ppm axis. Protons near an electronegative atom appear farther downfield.',
      ['integration (I)', 'multiplicity (m)', 'coupling constant (J)', 'wavenumber (cm⁻¹)']],
    ['integration (I)', 'The area under a signal. Compared with the other signals and scaled to the formula, it gives the number of H.',
      ['chemical shift (δ)', 'multiplicity (m)', 'coupling constant (J)', 'HDI (hydrogen deficiency index)']],
    ['multiplicity (m)', 'How many peaks one signal is split into, such as three for a triplet.',
      ['integration (I)', 'chemical shift (δ)', 'coupling constant (J)']]
  ],
  2: [
    ['constitutional isomers', 'Compounds with the same molecular formula whose atoms are joined in a different order.',
      ['stereoisomers', 'conformations', 'enantiomers']],
    ['chemically equivalent', 'Protons in identical environments, swapped by a rotation or reflection of the molecule: they give one signal.',
      ['constitutional isomers', 'neighbouring protons', 'labile', 'enantiomers']],
    ['n + 1 rule', 'A signal from protons with n neighbouring H is split into one more peak than that: a CH₂ next to a CH₃ is a quartet.',
      ['integration (I)', 'coupling constant (J)', 'HDI (hydrogen deficiency index)', 'chemically equivalent']],
    ['isolated ethyl group', 'A 3H triplet and a 2H quartet: a CH₃CH₂ bonded to something with no H.', ['isopropyl group', 'tert-butyl group', 'propyl group']],
    ['isopropyl group', 'A 6H doublet and a 1H septet: a (CH₃)₂CH.', ['isolated ethyl group', 'tert-butyl group', 'propyl group']],
    ['tert-butyl group', 'A 9H singlet: three CH₃ on one carbon that has no H.', ['isopropyl group', 'isolated ethyl group', 'propyl group']]
  ],
  3: [
    ['deshielded', 'Said of a proton that has lost some electron density to a nearby electronegative atom, so its signal sits farther left.',
      ['shielded', 'labile', 'inductive effect', 'upfield']],
    ['shielded', 'Said of a proton with more electron density around it and no electronegative atom nearby, so its signal sits farther right.',
      ['deshielded', 'labile', 'downfield', 'inductive effect']],
    ['inductive effect', 'An electronegative atom pulling electron density toward itself through the σ bonds: strong on the next carbon, weak farther away.',
      ['resonance', 'spin-spin splitting (coupling)', 'deshielded', 'hydrogen bonding']],
    ['labile', 'Said of an O–H or N–H proton that moves quickly from molecule to molecule: a broad singlet that neither splits nor is split.',
      ['shielded', 'deshielded', 'chemically equivalent']]
  ],
  4: [
    ['upfield', 'Toward the right side of an NMR spectrum, at lower δ.', ['downfield', 'shielded', 'deshielded']],
    ['downfield', 'Toward the left side of an NMR spectrum, at higher δ.', ['upfield', 'shielded', 'deshielded']],
    ['TMS (tetramethylsilane)', 'The reference compound of an NMR spectrum: its signal is set at 0 ppm, and it is not one of your compound’s.',
      ['CDCl₃', 'chemical shift (δ)', 'ppm']],
    ['spin-spin splitting (coupling)', 'Protons on neighbouring carbons breaking each other’s signals into several peaks.',
      ['inductive effect', 'coupling constant (J)', 'integration (I)', 'resonance']]
  ]
};

/* Rivals that are not key terms here: words from this course, with the
   meaning shown when one is picked. */
var RIVALS = {
  'empirical formula': 'The simplest whole-number ratio of the atoms in a compound, such as C₂H₄O for C₄H₈O₂.',
  'nitrile': 'A C≡N. In the IR it is a sharp band near 2250.',
  'hydroxyl group': 'An O–H on a carbon. In the IR it is a broad band near 3300.',
  'carboxyl group': 'A C=O with an O–H on the same carbon: a carboxylic acid.',
  'diagnostic region': 'The part of an IR spectrum above 1500 cm⁻¹, where a band points to one kind of bond.',
  'wavenumber (cm⁻¹)': 'The unit along the bottom of an IR spectrum.',
  'absorption band': 'One dip in an IR spectrum: a bond taking in that energy.',
  'coupling constant (J)': 'The spacing between the peaks of a split signal, in hertz.',
  'stereoisomers': 'Compounds whose atoms are joined in the same order but arranged differently in space.',
  'enantiomers': 'Two molecules that are mirror images and cannot be laid on each other.',
  'conformations': 'Shapes of one molecule that differ only by rotation about single bonds.',
  'neighbouring protons': 'The H on the next carbons: the ones that split a signal.',
  'propyl group': 'A CH₃CH₂CH₂: a 3H triplet, a 2H sextet and another 2H signal.',
  'resonance': 'Electrons spread over several atoms through π bonds and lone pairs.',
  'hydrogen bonding': 'The attraction of an H on N, O or F to a lone pair on another molecule.',
  'CDCl₃': 'The usual solvent for an NMR sample: it has no ¹H, so it gives no signal.',
  'ppm': 'Parts per million, the unit of chemical shift.'
};

if (typeof module !== 'undefined') {
  module.exports = { ZONES: ZONES, ZONE_OF: ZONE_OF, MULTIPLICITY: MULTIPLICITY, IR_FAMILIES: IR_FAMILIES, IR_GROUPS: IR_GROUPS,
                     IR_LOOK: IR_LOOK, BONDS: BONDS, READS: READS, CLASSES: CLASSES, TERMS: TERMS, RIVALS: RIVALS };
}
