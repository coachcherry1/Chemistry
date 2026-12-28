/* config.js: the one script that differs between the two balancing packages.
 * Every other file in src/js, src/css and tools/ is the same file in
 * balancing-particles-scorm/ and balancing-reaction-types-scorm/, and each
 * validator checks that it still is: a fix goes into both.
 */
var CONFIG = {
  classify: true,                               /* true: every graded reaction is also classified */
  hoh: true,                                    /* true: water is written HOH in every reaction, so it gives no type away */
  store: 'balancing-reaction-types-state',      /* localStorage key, used only outside an LMS */
  minutes: 35
};
