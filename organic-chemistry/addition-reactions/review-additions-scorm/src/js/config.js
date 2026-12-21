/* config.js: what makes this package itself. Every other file in src/js
 * except pkg.js, steps.js and quiz.js is the same in all six packages of the
 * addition-reactions unit (each validator checks). */
var CONFIG = {
  id: 'review-additions',
  mod: 6,
  title: 'Addition Reactions 6: Mixed Test Review',
  store: 'addition-m6-review-state',
  schema: 1,
  minutes: 45,
  /* the paths the builder offers in this module */
  paths: ['cation', 'bridge', 'onestep', 'radical'],
  /* no meso compounds anywhere students answer (the teacher, Dec 2026: not
     taught this year); tools/validate.js keeps them out */
  meso: false
};
