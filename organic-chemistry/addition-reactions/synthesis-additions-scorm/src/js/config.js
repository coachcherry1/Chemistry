/* config.js: what makes this package itself. Every other file in src/js
 * except pkg.js, steps.js and quiz.js is the same in all six packages of the
 * addition-reactions unit (each validator checks). */
var CONFIG = {
  id: 'synthesis-additions',
  mod: 5,
  title: 'Addition Reactions 5: Predicting Products and Synthesis',
  store: 'addition-m5-synthesis-state',
  schema: 1,
  minutes: 40,
  /* the paths the builder offers in this module */
  paths: ['cation', 'bridge', 'onestep', 'radical'],
  /* no meso compounds anywhere students answer (the teacher, Dec 2026: not
     taught this year); tools/validate.js keeps them out */
  meso: false
};
