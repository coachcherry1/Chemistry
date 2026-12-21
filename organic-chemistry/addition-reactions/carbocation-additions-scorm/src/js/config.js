/* config.js: what makes this package itself. Every other file in src/js
 * except pkg.js, steps.js and quiz.js is the same in all six packages of the
 * addition-reactions unit (each validator checks). */
var CONFIG = {
  id: 'carbocation-additions',
  mod: 2,
  title: 'Addition Reactions 2: Through a Carbocation',
  store: 'addition-m2-carbocation-state',
  schema: 2,
  minutes: 35,
  /* the paths the builder offers in this module */
  paths: ['cation', 'radical']
};
