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
};
