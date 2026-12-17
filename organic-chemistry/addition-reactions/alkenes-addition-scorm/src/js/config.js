/* config.js: what makes this package itself. Every other file in src/js
 * except pkg.js, steps.js and quiz.js is the same in all six packages of the
 * addition-reactions unit (each validator checks). */
var CONFIG = {
  id: 'alkenes-addition',
  mod: 1,
  title: 'Addition Reactions 1: Alkenes and Addition',
  store: 'addition-m1-alkenes-state',
  schema: 1,
  minutes: 25,
  /* the paths the builder offers in this module (it has no builder) */
  paths: ['cation']
};
