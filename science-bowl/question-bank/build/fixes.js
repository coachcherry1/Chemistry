/* fixes.js: the few places where the wording of a DOE question is not used letter for letter. Every other word is the
 * DOE's own. [what is printed, what is used instead]; the README lists them, and the validator checks that nothing else
 * differs. Joined line-break hyphens ("highly- productive") and missing spaces around math are repaired by build.js. */
'use strict';
module.exports = {
  '12.1.8T': [['Procession of the equinox', 'Precession of the equinoxes']],
  '12.7.4T': [['Phosphorous', 'Phosphorus']],
  '14.7.3T': [['occurring in inside', 'occurring inside']],
  '15.10.15B': [['Zn2 Sb N3', 'Zn_{2}SbN_{3}']],
  '16.3.10B': [['Uranus: 3)', 'Uranus; 3)']],
  '15.5.12B': [['more than two pairs of each chromosome', 'more than two copies of each chromosome']],
  '12.16.2B': [['x + z = 13?', 'x + z = 13.']],
  '12.15.13B': [['Lutenizing', 'Luteinizing']],
  '12.6.16B': [['Megazosrodon', 'Megazostrodon']],
  '12.10.7B': [['muliplied', 'multiplied']],
  '12.15.14B': [['webers [WEH-burz]to', 'webers [WEH-burz] to']],
  '15.10.14B': [['2-cyan-o-hexa-3-ene', '2-cyanohexa-3-ene']],
  '16.1.13B': [['photo-iso-mer-i-zation', 'photoisomerization']],
  '16.4.12T': [['butane- thiol', 'butanethiol']],
  '16.7.4T': [['over tsquared', 'over t squared']],
  '16.9.12T': [['radio- isotopes', 'radioisotopes']],
  '17.1.4B': [['SARS- CoV-2', 'SARS-CoV-2']],
  '17.4.16B': [['1,6- bisphosphate', '1,6-bisphosphate']],
  '12.15.15B': [['BYOO-tane]by', 'BYOO-tane] by']],
  '13.5.6B': [['homogenous catalysis', 'homogeneous catalysis']],
  '13.4.2B': [['characterisitcs', 'characteristics'], ['2)They', '2) They']],
};
