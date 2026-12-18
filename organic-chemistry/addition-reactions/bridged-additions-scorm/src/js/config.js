/* config.js: what makes this package itself. Every other file in src/js
 * except pkg.js, steps.js and quiz.js is the same in all six packages of the
 * addition-reactions unit (each validator checks). */
var CONFIG = {
  id: 'bridged-additions',
  mod: 3,
  title: 'Addition Reactions 3: Through a Bridge',
  store: 'addition-m3-bridge-state',
  schema: 1,
  minutes: 40,
  /* the paths the builder offers in this module */
  paths: ['cation', 'bridge', 'radical']
};
