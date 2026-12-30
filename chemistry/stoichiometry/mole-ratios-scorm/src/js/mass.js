/* mass.js: molar masses to the tenths place (the class's standard), added up
 * from the periodic table on screen, and the slips behind a wrong one.
 *
 * ptable.js (from the formula packages) asks Chem for the mass to show, so
 * the two functions it needs are put on Chem here.
 */
var Mass = (function () {
  'use strict';
  /* any periodic table counts: within 1.5% of the class's molar mass (the teacher's rule in the mole packages) */
  var TOL = 0.015;

  /* a standard atomic weight (a string) in tenths, rounded half up with no binary fraction */
  function tenths(sym) {
    var p = ELEMENTS[sym].std.split('.'), d = (p[1] || '') + '00';
    return parseInt(p[0] + d[0], 10) + (+d[1] >= 5 ? 1 : 0);
  }
  function radioactive(sym) { return /^\(/.test(ELEMENTS[sym].std); }
  function atom(sym) { return radioactive(sym) ? ELEMENTS[sym].std : (tenths(sym) / 10).toFixed(1); }
  function of(f) { var c = Chem.parse(f); return Object.keys(c).reduce(function (a, el) { return a + c[el] * tenths(el); }, 0) / 10; }
  function text(f) { return of(f).toFixed(1); }
  /* 2 × 27.0 + 3 × 16.0 */
  function sum(f) { var c = Chem.parse(f); return Object.keys(c).map(function (el) { return c[el] > 1 ? c[el] + ' × ' + atom(el) : atom(el); }).join(' + '); }

  function near(x, v) { return Math.abs(x - v) <= TOL * v + 1e-9; }
  /* why is x not the molar mass of f, which has coefficient co here? */
  function slip(f, co, x) {
    var c = Chem.parse(f), els = Object.keys(c), F = Chem.pretty(f), m = of(f);
    if (co > 1 && near(x, co * m)) return 'That is ' + co + ' × the molar mass of ' + F + '. A molar mass is for 1 mol. The coefficient is used in the table, not here.';
    if (els.length === 1 && c[els[0]] > 1 && near(x, tenths(els[0]) / 10)) return F + ' has ' + c[els[0]] + ' atoms, so its molar mass is ' + c[els[0]] + ' × ' + atom(els[0]) + '.';
    if (near(x, els.reduce(function (a, el) { return a + c[el] * ELEMENTS[el].z; }, 0))) return 'Those are atomic numbers. Use the atomic masses, the numbers with a decimal.';
    if (els.length > 1 && near(x, els.reduce(function (a, el) { return a + tenths(el); }, 0) / 10)) return 'Count every atom in ' + F + '. The small numbers multiply: ' + sum(f) + '.';
    if (els.length === 1 && c[els[0]] === 1) return 'The molar mass of ' + F + ' is its atomic mass on the periodic table.';
    return 'Add up the atomic masses in ' + F + ': ' + sum(f) + '.';
  }

  Chem.tableMass = atom;
  Chem.radioactive = radioactive;
  return { of: of, text: text, sum: sum, atom: atom, near: near, slip: slip, TOL: TOL };
})();

if (typeof module !== 'undefined') module.exports = Mass;
