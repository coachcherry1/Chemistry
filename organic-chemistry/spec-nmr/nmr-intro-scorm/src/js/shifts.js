/* shifts.js: the chemical-shift vocabulary, the splitting names and the
 * wording students see as feedback. This is the file to edit to make the
 * activity speak the way you teach. The tables follow Klein, Organic
 * Chemistry, Chapter 15 (Tables 15.1 and 15.2).
 *
 * Every kind of proton in molecules.js names one region `r`. A kind's shift
 * must fall inside its region's range; tools/validate.js refuses a bank where
 * it does not.
 *
 *   label  the type of proton, in Klein's words
 *   where  finishes the sentence "this signal sits in the range for ___"
 *   range  [low, high] in ppm - the window the validator and the grading use
 *   show   the value as students see it, matching Klein's Table 15.2
 *   hint   the reason, shown when a student places a proton of this kind
 *   broad  O-H regions: the signal is a broad singlet and the shift wanders
 *          with concentration, so it is found by elimination, not by range
 */

var REGIONS = {
  alkyl: {
    label: 'Alkyl (methyl, methylene, methine)', where: 'alkyl protons',
    range: [0.8, 2.0], show: '0.9–1.7',
    hint: 'No electronegative atom on their own carbon, so these protons stay shielded and ' +
          'appear upfield.'
  },
  allylic: {
    label: 'Allylic (on a carbon next to a C=C)', where: 'allylic protons',
    range: [1.6, 2.2], show: '~2',
    hint: 'A neighbouring C=C deshields these protons slightly, moving them a little downfield.'
  },
  carbonyl: {
    label: 'Next to a C=O', where: 'protons next to a C=O',
    range: [1.9, 2.7], show: '1.9–2.7',
    hint: 'The C=O deshields protons on the next carbon (inductive effect), shifting them ' +
          'downfield: add about 1 to the benchmark value.'
  },
  benzylic: {
    label: 'Aromatic methyl (a CH₃ on a benzene ring)', where: 'an aromatic methyl',
    range: [2.2, 2.8], show: '~2.5',
    hint: 'A methyl group attached to a benzene ring appears near 2.5 ppm.'
  },
  halide: {
    label: 'Alkyl halide (on the carbon bonded to Br or Cl)', where: 'protons on a carbon bonded to Br or Cl',
    range: [2.0, 4.3], show: '2–4',
    hint: 'Br and Cl are electronegative: by the inductive effect they deshield protons on the ' +
          'carbon they are bonded to, shifting the signal downfield.'
  },
  oxygen: {
    label: 'Next to an O (alcohol, ether or ester)', where: 'protons on a carbon bonded to O',
    range: [3.2, 5.2], show: '~3.3–5',
    hint: 'Oxygen is electronegative: by the inductive effect it deshields protons on the carbon ' +
          'it is bonded to, shifting them well downfield. Add 2.5 to the benchmark value (3 for ' +
          'the O of an ester).'
  },
  vinyl: {
    label: 'Vinylic (on a C=C)', where: 'vinylic protons',
    range: [4.5, 6.5], show: '4.5–6.5',
    hint: 'Vinylic protons, on the carbons of a C=C, appear at 4.5–6.5 ppm.'
  },
  aromatic: {
    label: 'Aryl (on a benzene ring)', where: 'aryl protons',
    range: [6.5, 8.0], show: '6.5–8',
    hint: 'Aryl protons, on a benzene ring, appear at 6.5–8 ppm.'
  },
  aldehyde: {
    label: 'Aldehyde (on the C=O carbon)', where: 'an aldehyde proton',
    range: [9.0, 10.5], show: '~10',
    hint: 'The aldehyde proton appears near 10 ppm, where almost nothing else does.'
  },
  acid: {
    label: 'Carboxylic acid O–H', where: 'a carboxylic acid O–H',
    range: [10.0, 13.0], show: '~12', broad: true,
    hint: 'The farthest-downfield signal you will meet: a broad singlet near 12 ppm.'
  },
  alcohol: {
    label: 'Alcohol O–H', where: 'an alcohol O–H',
    range: [2.0, 5.0], show: '2–5', broad: true,
    hint: 'The O–H proton is labile (it exchanges quickly), so its shift wanders between 2 and ' +
          '5 ppm: a broad singlet you find by elimination.'
  }
};

/* Klein Table 15.1: benchmark values for protons with no electronegative
   neighbours, and what a neighbouring functional group adds. One carbon farther
   away (beta), each effect is about one-fifth as large. */
var BENCHMARKS = { 3: { name: 'methyl', v: 0.9 }, 2: { name: 'methylene', v: 1.2 }, 1: { name: 'methine', v: 1.7 } };
var ADJUSTMENTS = {
  ether:    { alpha: 2.5, beta: 0.5, near: 'next to the O', far: 'one carbon from the O',
              label: 'Oxygen of an alcohol or ether' },
  ester:    { alpha: 3,   beta: 0.6, near: 'next to the ester O', far: 'one carbon from the ester O',
              label: 'Oxygen of an ester' },
  carbonyl: { alpha: 1,   beta: 0.2, near: 'next to the C=O', far: 'one carbon from the C=O',
              label: 'Carbonyl group (C=O)' }
};

/* Klein Table 15.2, as printed in the reference panel. */
var PROTON_TYPES = [
  ['Methyl', 'R–CH₃', '~0.9'],
  ['Methylene', 'R–CH₂–R', '~1.2'],
  ['Methine', 'R₃C–H', '~1.7'],
  ['Allylic', 'C=C–C–H', '~2'],
  ['Alkynyl', 'R–C≡C–H', '~2.5'],
  ['Aromatic methyl', 'Ar–CH₃', '~2.5'],
  ['Alkyl halide', 'R₂CH–X', '2–4'],
  ['Alcohol', 'R–O–H', '2–5'],
  ['Vinylic', 'C=C–H', '4.5–6.5'],
  ['Aryl', 'Ar–H', '6.5–8'],
  ['Aldehyde', 'R–CHO', '~10'],
  ['Carboxylic acid', 'R–COOH', '~12']
];

/* Index = number of neighbouring protons, n. A signal has n + 1 peaks. */
var MULTIPLICITY = ['singlet', 'doublet', 'triplet', 'quartet', 'quintet',
                    'sextet', 'septet', 'octet', 'nonet'];

/* Display names for the `family` field in molecules.js. */
var FAMILIES = {
  alcohol: 'Alcohol', ether: 'Ether', ester: 'Ester', ketone: 'Ketone',
  aldehyde: 'Aldehyde', acid: 'Carboxylic acid', halide: 'Alkyl halide',
  alkene: 'Alkene', arene: 'Aromatic hydrocarbon', alkane: 'Cycloalkane'
};

function rangeText(r) {
  return r.show || (r.range[0].toFixed(1) + '–' + r.range[1].toFixed(1));
}
