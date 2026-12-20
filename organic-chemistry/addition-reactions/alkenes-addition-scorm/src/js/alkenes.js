/* alkenes.js: every alkene in the unit, written once.
 *
 * `smiles` is the molecule; `name` is the name written out by hand from the
 * textbook (the class style: locants before the suffix, (E) or (Z) where the
 * C=C is stereogenic). It is never shown (students see the name name.js
 * computes), but tools/validate.js fails if the two ever differ.
 *
 * alk(id) returns a fresh copy, so a step can draw H atoms on it or react it
 * without touching anyone else's.
 */

var ALKENES = {
  ethylene:  { smiles: 'C=C', name: 'ethene', common: 'ethylene' },
  propene:   { smiles: 'C=CC', name: 'propene' },
  but1:      { smiles: 'C=CCC', name: 'but-1-ene' },
  pent1:     { smiles: 'C=CCCC', name: 'pent-1-ene' },
  hex1:      { smiles: 'C=CCCCC', name: 'hex-1-ene' },
  hept1:     { smiles: 'C=CCCCCC', name: 'hept-1-ene' },
  hex3E:     { smiles: 'CC/C=C/CC', name: '(E)-hex-3-ene' },
  oct4E:     { smiles: 'CCC/C=C/CCC', name: '(E)-oct-4-ene' },
  mp:        { smiles: 'C=C(C)C', name: '2-methylpropene' },
  mb1:       { smiles: 'C=C(C)CC', name: '2-methylbut-1-ene' },
  mb2:       { smiles: 'CC=C(C)C', name: '2-methylbut-2-ene' },
  mpe1:      { smiles: 'C=C(C)CCC', name: '2-methylpent-1-ene' },
  mpe2:      { smiles: 'CCC=C(C)C', name: '2-methylpent-2-ene' },
  dmb2:      { smiles: 'CC(C)=C(C)C', name: '2,3-dimethylbut-2-ene' },
  m3b1:      { smiles: 'C=CC(C)C', name: '3-methylbut-1-ene' },
  dm33b1:    { smiles: 'C=CC(C)(C)C', name: '3,3-dimethylbut-1-ene' },
  m3p1:      { smiles: 'C=CC(C)CC', name: '3-methylpent-1-ene' },
  m4p1:      { smiles: 'C=CCC(C)C', name: '4-methylpent-1-ene' },
  ethylb1:   { smiles: 'C=C(CC)CC', name: '2-ethylbut-1-ene' },
  chx:       { smiles: 'C1=CCCCC1', name: 'cyclohexene' },
  mch:       { smiles: 'CC1=CCCCC1', name: '1-methylcyclohexene' },
  ech:       { smiles: 'CCC1=CCCCC1', name: '1-ethylcyclohexene' },
  mcy:       { smiles: 'C=C1CCCCC1', name: 'methylenecyclohexane' },
  /* module 1: naming (E and Z, the longest chain that holds the C=C) */
  but2E:     { smiles: 'C/C=C/C', name: '(E)-but-2-ene' },
  but2Z:     { smiles: 'C/C=C\\C', name: '(Z)-but-2-ene' },
  pent2Z:    { smiles: 'C/C=C\\CC', name: '(Z)-pent-2-ene' },
  hex2Z:     { smiles: 'C/C=C\\CCC', name: '(Z)-hex-2-ene' },
  m4p2E:     { smiles: 'C/C=C/C(C)C', name: '(E)-4-methylpent-2-ene' },
  ethp2:     { smiles: 'CCC(CC)=CC', name: '3-ethylpent-2-ene' },
  etp1:      { smiles: 'C=C(CC)CCC', name: '2-ethylpent-1-ene' },
  /* module 3: anti addition to cis and trans alkenes */
  hex3Z:     { smiles: 'CC/C=C\\CC', name: '(Z)-hex-3-ene' },
  oct4Z:     { smiles: 'CCC/C=C\\CCC', name: '(Z)-oct-4-ene' },
  /* module 4: syn additions that make chirality centres without a mirror plane */
  emch:      { smiles: 'CCC1=C(C)CCCC1', name: '1-ethyl-2-methylcyclohexene' },
  m3h3E:     { smiles: 'CC/C(C)=C/CC', name: '(E)-3-methylhex-3-ene' },
  pch:       { smiles: 'CCCC1=CCCCC1', name: '1-propylcyclohexene' },
  /* module 4: dienes for ozonolysis (every C=C is cut) */
  iso:       { smiles: 'C=C(C)C=C', name: '2-methylbuta-1,3-diene' },
  hex15:     { smiles: 'C=CCCC=C', name: 'hexa-1,5-diene' },
  chd13:     { smiles: 'C1=CC=CCC1', name: 'cyclohexa-1,3-diene' },
  chd14:     { smiles: 'C1=CCC=CC1', name: 'cyclohexa-1,4-diene' },
  mchd13:    { smiles: 'CC1=CC=CCC1', name: '1-methylcyclohexa-1,3-diene' },
  mchd14:    { smiles: 'CC1=CCC=CC1', name: '1-methylcyclohexa-1,4-diene' }
};

function alk(id) {
  var spec = ALKENES[id];
  if (!spec) throw new Error('Unknown alkene ' + id);
  if (!spec._m) spec._m = Mol.parse(spec.smiles);
  var m = spec._m.clone();
  m.key = id;
  return m;
}

/* The name students see: computed, or the common name where the class uses one. */
function molName(m) {
  var spec = m && m.key && ALKENES[m.key];
  if (spec && spec.common) return spec.common;
  return Name.name(m);
}
