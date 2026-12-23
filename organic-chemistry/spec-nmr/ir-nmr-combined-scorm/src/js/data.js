/* data.js: the words of the activity. The ¹H NMR tables follow Klein,
 * Organic Chemistry, Chapter 15 (Tables 15.1 and 15.2); the IR labels follow
 * the IR package of this unit. This is the file to edit to make the
 * activity speak the way you teach.
 *
 * A value Klein's tables do not give (amines and nitriles) is starred, and
 * says so wherever it appears, as the chairs package does for a value that
 * is not in Klein.
 */

/* --------------------------------------------------------------- ¹H NMR */

/* Every kind of proton falls in one region. `range` is the window the
   validator holds the literature shift to; `show` is what students see. */
var REGIONS = {
  alkyl: {
    label: 'Alkyl (methyl, methylene, methine)', where: 'alkyl protons', range: [0.8, 2.0], show: '0.9–1.7',
    hint: 'No electronegative atom nearby, so these protons stay shielded and appear upfield.'
  },
  carbonyl: {
    label: 'Next to a C=O', where: 'protons next to a C=O', range: [1.9, 2.8], show: '~2–2.7',
    hint: 'The C=O deshields protons on the next carbon: add about 1 to the benchmark value.'
  },
  nitrile: {
    label: 'Next to a C≡N *', where: 'protons next to a C≡N', range: [1.9, 2.8], show: '~2.3 *', star: true,
    hint: 'The C≡N deshields protons on the next carbon: add about 1.1 to the benchmark value (not in Klein’s table).'
  },
  benzylic: {
    label: 'Aromatic methyl (a CH₃ on a benzene ring)', where: 'an aromatic methyl', range: [2.1, 2.8], show: '~2.5',
    hint: 'A methyl group on a benzene ring appears near 2.3 to 2.5 ppm.'
  },
  nitrogen: {
    label: 'Next to the N of an amine *', where: 'protons on a carbon bonded to N', range: [2.1, 3.2], show: '~2.2–3 *', star: true,
    hint: 'Nitrogen is electronegative, a little less than oxygen: add about 1.4 to the benchmark value (not in Klein’s table).'
  },
  halide: {
    label: 'Alkyl halide (on the carbon bonded to Br)', where: 'protons on a carbon bonded to Br', range: [2.0, 4.3], show: '2–4',
    hint: 'Bromine is electronegative: it deshields protons on the carbon it is bonded to.'
  },
  oxygen: {
    label: 'Next to an O (alcohol, ether or ester)', where: 'protons on a carbon bonded to O', range: [3.0, 5.2], show: '~3–5',
    hint: 'Oxygen deshields protons on the carbon it is bonded to: add 2.5 to the benchmark (3 for the O of an ester).'
  },
  aromatic: {
    label: 'Aryl (on a benzene ring)', where: 'aryl protons', range: [6.5, 8.2], show: '6.5–8',
    hint: 'Protons on a benzene ring appear at 6.5 to 8 ppm.'
  },
  aldehyde: {
    label: 'Aldehyde (on the C=O carbon)', where: 'an aldehyde proton', range: [9.0, 10.5], show: '~10',
    hint: 'The aldehyde proton appears near 10 ppm, where almost nothing else does. It is usually a singlet.'
  },
  acid: {
    label: 'Carboxylic acid O–H', where: 'a carboxylic acid O–H', range: [10.0, 13.0], show: '~12', broad: true,
    hint: 'The farthest downfield signal you will meet: a broad singlet near 12 ppm.'
  },
  alcohol: {
    label: 'Alcohol O–H', where: 'an alcohol O–H', range: [2.0, 5.0], show: '2–5', broad: true,
    hint: 'The O–H proton is labile (it exchanges quickly), so its shift wanders: a broad singlet found by elimination.'
  },
  amine: {
    label: 'Amine N–H *', where: 'an amine N–H', range: [0.5, 3.0], show: '0.5–3 *', broad: true, star: true,
    hint: 'Like an O–H, an N–H is labile: a broad singlet that does not split and is not split (not in Klein’s table).'
  }
};

/* Klein Table 15.1: the benchmark for each kind of group, and what a
   neighbouring group adds (one carbon farther away, about a fifth as much).
   The starred rows are not in Klein's table. */
var BENCHMARKS = { 3: { name: 'methyl', v: 0.9 }, 2: { name: 'methylene', v: 1.2 }, 1: { name: 'methine', v: 1.7 } };
var ADJUSTMENTS = {
  ether:    { alpha: 2.5, beta: 0.5, near: 'next to the O', far: 'one carbon from the O', label: 'Oxygen of an alcohol or ether' },
  ester:    { alpha: 3,   beta: 0.6, near: 'next to the ester O', far: 'one carbon from the ester O', label: 'Oxygen of an ester' },
  carbonyl: { alpha: 1,   beta: 0.2, near: 'next to the C=O', far: 'one carbon from the C=O', label: 'Carbonyl group (C=O)' },
  amine:    { alpha: 1.4, beta: 0.3, near: 'next to the N', far: 'one carbon from the N', label: 'Nitrogen of an amine *', star: true },
  nitrile:  { alpha: 1.1, beta: 0.2, near: 'next to the C≡N', far: 'one carbon from the C≡N', label: 'Nitrile group (C≡N) *', star: true }
};

/* Klein Table 15.2, as printed in the reference, plus the starred rows */
var PROTON_TYPES = [
  ['Methyl', 'R–CH₃', '~0.9'],
  ['Methylene', 'R–CH₂–R', '~1.2'],
  ['Methine', 'R₃C–H', '~1.7'],
  ['Aromatic methyl', 'Ar–CH₃', '~2.5'],
  ['Alkyl halide', 'R₂CH–X', '2–4'],
  ['Alcohol', 'R–O–H', '2–5'],
  ['Aryl', 'Ar–H', '6.5–8'],
  ['Aldehyde', 'R–CHO', '~10'],
  ['Carboxylic acid', 'R–COOH', '~12'],
  ['Amine N–H *', 'R–NH₂, R₂NH', '0.5–3'],
  ['Next to an amine N *', 'R₂N–CH', '~2.2–3'],
  ['Next to a C≡N *', 'N≡C–CH', '~2.3']
];

var MULTIPLICITY = ['singlet', 'doublet', 'triplet', 'quartet', 'quintet', 'sextet', 'septet', 'octet', 'nonet'];

function rangeText(r) { return r.show || (r.range[0].toFixed(1) + '–' + r.range[1].toFixed(1)); }

/* ------------------------------------------------------------------- IR */

var IR_FAMILIES = {
  oh:       { label: 'O–H',  aka: 'O–H stretch' },
  nh:       { label: 'N–H',  aka: 'N–H stretch' },
  ch:       { label: 'C–H',  aka: 'C–H stretch' },
  triple:   { label: 'C≡N',  aka: 'triple-bond stretch' },
  carbonyl: { label: 'C=O',  aka: 'carbonyl stretch' },
  cc:       { label: 'C=C',  aka: 'ring stretch' },
  cosingle: { label: 'C–O',  aka: 'C–O single-bond stretch' }
};

/* `tol` is the window a label may be dropped in; scored bands sit above
   1500 cm⁻¹ (the fingerprint region is drawn, never scored). */
var IR_GROUPS = {
  oh_alcohol: {
    family: 'oh', label: 'O–H (alcohol)', range: '3200–3600', tol: [3180, 3620],
    hint: 'Broad and rounded, and it ends before about 3100: an alcohol O–H, not an acid.'
  },
  oh_acid: {
    family: 'oh', label: 'O–H (carboxylic acid)', range: '2500–3300', tol: [2480, 3320],
    hint: 'Enormously broad: it swallows the C–H peaks and runs down past 2600. Only a carboxylic acid does that.'
  },
  nh_amine1: {
    family: 'nh', label: 'N–H (1° amine)', range: '3300–3400', tol: [3245, 3500],
    hint: 'Count the spikes: two of them means two N–H bonds, an NH₂, so a primary (1°) amine.'
  },
  nh_amine2: {
    family: 'nh', label: 'N–H (2° amine)', range: '3280–3350', tol: [3200, 3460],
    hint: 'Count the spikes: one weak N–H means a single N–H bond, so a secondary (2°) amine.'
  },
  ch_sp3: {
    family: 'ch', label: 'C–H (sp³)', range: '2850–3000', tol: [2840, 3000],
    hint: 'Right of the 3000 line: the H is on an sp³ carbon. Almost every organic spectrum has this.'
  },
  ch_sp2: {
    family: 'ch', label: 'C–H (sp² ring)', range: '3000–3100', tol: [3000, 3140],
    hint: 'Left of the 3000 line: the H is on an sp² carbon, here a benzene ring.'
  },
  ch_aldehyde: {
    family: 'ch', label: 'C–H (aldehyde)', range: '2700–2850', tol: [2680, 2840],
    hint: 'The two weak peaks near 2820 and 2720 are the aldehyde C–H: they prove a –CHO.'
  },
  cn_nitrile: {
    family: 'triple', label: 'C≡N (nitrile)', range: '2210–2260', tol: [2180, 2300],
    hint: 'Sharp and medium strength near 2250, where almost nothing else absorbs: a nitrile.'
  },
  co_carbonyl: {
    family: 'carbonyl', label: 'C=O (carbonyl)', range: '1650–1800', tol: [1620, 1900],
    hint: 'Strong, sharp, and by far the deepest band between 1650 and 1800: a carbonyl.'
  },
  cc_arene: {
    family: 'cc', label: 'C=C (aromatic ring)', range: '1500–1620', tol: [1545, 1650],
    hint: 'A pair of bands near 1600 and 1500: a benzene ring.'
  },
  co_single: {
    family: 'cosingle', label: 'C–O (single bond)', range: '1000–1300', fingerprint: true,
    hint: 'A strong band in the fingerprint region. It backs up an ester, ether or alcohol, but it is not one of the bands you label.'
  }
};

/* --------------------------------------------- functional-group classes */

var CLASSES = {
  alcohol:  { name: 'an alcohol', opt: 'an alcohol: a broad O–H near 3300, no C=O', short: 'broad O–H, no C=O', ir: 'a broad O–H near 3300 and no C=O' },
  ether:    { name: 'an ether', opt: 'an ether: no O–H, no C=O, an O in the formula', short: 'no O–H or C=O, but an O in the formula', ir: 'no O–H and no C=O, yet the formula has an O' },
  ketone:   { name: 'a ketone', opt: 'a ketone: a C=O near 1715, no aldehyde C–H', short: 'C=O, no O–H, no aldehyde C–H', ir: 'a C=O near 1715, no O–H and no aldehyde C–H' },
  aldehyde: { name: 'an aldehyde', opt: 'an aldehyde: a C=O and the C–H pair near 2720', short: 'C=O and the aldehyde C–H pair', ir: 'a C=O near 1730 and the aldehyde C–H pair near 2820 and 2720' },
  acid:     { name: 'a carboxylic acid', opt: 'an acid: a C=O and a huge O–H, 3300 to 2500', short: 'C=O and a very broad O–H', ir: 'a C=O and an enormously broad O–H from 3300 down past 2600' },
  ester:    { name: 'an ester', opt: 'an ester: a C=O near 1740, no O–H, two O atoms', short: 'C=O, no O–H, a second O', ir: 'a C=O near 1740 and no O–H, and the formula has a second O' },
  amine1:   { name: 'a 1° amine', opt: 'a 1° amine: two N–H spikes near 3370 and 3290', short: 'two N–H spikes', ir: 'two N–H spikes near 3370 and 3290' },
  amine2:   { name: 'a 2° amine', opt: 'a 2° amine: one weak N–H spike near 3290', short: 'one N–H spike', ir: 'one weak N–H spike near 3290' },
  amine3:   { name: 'a 3° amine', opt: 'a 3° amine: no N–H, but an N in the formula', short: 'no N–H, but an N in the formula', ir: 'no N–H and no C≡N, yet the formula has an N' },
  nitrile:  { name: 'a nitrile', opt: 'a nitrile: a sharp, medium C≡N band near 2250', short: 'C≡N near 2250', ir: 'a sharp C≡N near 2250' },
  halide:   { name: 'an alkyl halide', opt: 'an alkyl halide: only C–H bands; Br in formula', short: 'only C–H; the Br is in the formula', ir: 'only C–H bands; the Br is in the formula, not the IR' },
  arene:    { name: 'an aromatic hydrocarbon', opt: 'an aromatic ring: ring C–H and C=C near 1600', short: 'ring C–H and the ring C=C pair', ir: 'C–H left of 3000 and the ring pair near 1600 and 1500' }
};

/* ------------------------------------------------------------ key terms
   Shown in each level's Key terms box, in the glossary, and in the term
   check after each level. */
var TERMS = {
  1: [
    ['molecular formula', 'The number of atoms of each element in one molecule, such as C₄H₈O₂. Here it tells you how many H the signals share.'],
    ['HDI', 'Hydrogen deficiency index: the number of rings plus π bonds. A C=O is one π bond, a C≡N two, a benzene ring four.'],
    ['functional group', 'The reactive part of a molecule (O–H, C=O, C≡N, N–H ...). The IR names it.'],
    ['diagnostic region', 'The IR spectrum above 1500 cm⁻¹, where each band belongs to one kind of bond.'],
    ['chemical shift (δ)', 'Where a signal sits, in ppm. Protons near an electronegative atom are deshielded and appear farther downfield.'],
    ['integration (I)', 'The area under a signal. Divided by the smallest, it gives the ratio of H; scaled to the formula, the H in each signal.'],
    ['multiplicity (m)', 'How many peaks a signal is split into: n neighbouring H give n + 1 peaks.']
  ],
  2: [
    ['constitutional isomers', 'Compounds with the same molecular formula whose atoms are joined in a different order.'],
    ['chemically equivalent', 'Protons in identical environments, swapped by a rotation or reflection of the molecule: they give one signal.'],
    ['n + 1 rule', 'A signal from protons with n neighbouring H is split into n + 1 peaks.'],
    ['isolated ethyl group', 'A 3H triplet and a 2H quartet: a CH₃CH₂ bonded to something with no H.'],
    ['isopropyl group', 'A 6H doublet and a 1H septet: a (CH₃)₂CH.'],
    ['tert-butyl group', 'A 9H singlet: three CH₃ on one carbon that has no H.']
  ],
  3: [
    ['piece', 'What one signal tells you about one part of the structure: the group, its neighbouring H and what it sits on. Klein calls it a fragment.'],
    ['deshielded', 'A proton whose electrons are pulled away by a nearby electronegative atom: its signal moves downfield (higher δ).'],
    ['labile', 'An O–H or N–H proton that exchanges quickly: a broad singlet that neither splits nor is split.'],
    ['benchmark value', 'Klein’s starting point for an sp³ C–H: methyl 0.9, methylene 1.2, methine 1.7 ppm.']
  ],
  4: [
    ['assemble', 'Klein’s step 4: join the pieces into one structure that uses every atom of the formula.'],
    ['verify', 'Klein’s step 5: check that the structure explains every IR band and every NMR signal.'],
    ['upfield', 'Toward the right of an NMR spectrum, lower δ: shielded protons.'],
    ['downfield', 'Toward the left of an NMR spectrum, higher δ: deshielded protons.']
  ]
};

var TERM_LEVEL_NAMES = { 1: 'Read both spectra', 2: 'Which isomer?', 3: 'Build the case', 4: 'Deduce the structure' };

if (typeof module !== 'undefined') {
  module.exports = { REGIONS: REGIONS, BENCHMARKS: BENCHMARKS, ADJUSTMENTS: ADJUSTMENTS, PROTON_TYPES: PROTON_TYPES,
                     MULTIPLICITY: MULTIPLICITY, rangeText: rangeText, IR_FAMILIES: IR_FAMILIES, IR_GROUPS: IR_GROUPS,
                     CLASSES: CLASSES, TERMS: TERMS, TERM_LEVEL_NAMES: TERM_LEVEL_NAMES };
}
