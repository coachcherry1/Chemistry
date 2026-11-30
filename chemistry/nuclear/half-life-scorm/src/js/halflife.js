/* halflife.js: the half-life model, without equations. Every problem is a
 * whole number of half-lives, worked with the arrows (the teacher's method):
 * 600 g -> 300 g -> 150 g, one arrow per half-life.
 *
 *   HL.hl(key)            the half-life shown for an isotope: { v, s, unit } (3 significant figures,
 *                         carbon-14's textbook 5730 years), from nuclides.js
 *   HL.mass(x)            a mass written as the class would (64.0, 1.25, 37.5, 120)
 *   HL.times(n, h)        n half-lives of time, written with the half-life's decimals
 *   HL.near(ans, exact)   any reasonable rounding counts (the teacher: sig figs are not judged): within
 *                         1%, or the exact value rounded to 2 or more significant figures
 *   HL.num(str)           a typed number ("37.5", "37.5 g", "1/16", "6.25%", "1.93e22")
 *   HL.atoms(g, A)        grams of one isotope to atoms: its molar mass is its mass number (the teacher)
 */
var HL = (function () {
  'use strict';
  var AVOGADRO = 6.02e23;

  function decimals(s) { var m = String(s).match(/\.(\d+)$/); return m ? m[1].length : 0; }
  /* x to k significant figures, as a plain string (no exponent), trailing zeros kept */
  function sig(x, k) {
    if (x === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(x)));
    var d = Math.max(0, k - 1 - e);
    var r = Number(x.toPrecision(k));
    return r.toFixed(d);
  }
  function hl(key) {
    var n = Nuc.get(key);
    if (!n || n.hl == null) return null;
    var s = n.key === 'C-14' ? '5730' : sig(+n.hl, 3);
    return { v: +s, s: s, unit: n.unit, key: key };
  }
  /* a mass: 3 significant figures when that is exact, else as many as it needs */
  function mass(x) {
    for (var k = 3; k <= 6; k++) { var s = sig(x, k); if (Math.abs(+s - x) < 1e-9 * Math.max(1, x)) return s; }
    return String(+x.toPrecision(6));
  }
  function times(n, h) {
    var v = n * h.v;
    return v.toFixed(decimals(h.s));
  }
  function unitWord(u, v) { return Nuc.unitName(u, v === 1 ? 1 : 2); }
  function unitShort(u) { return { us: 'μs', s: 's', min: 'min', h: 'h', d: 'days', y: 'years' }[u]; }

  function roundSig(x, k) { return Number(x.toPrecision(k)); }
  function near(ans, exact, tol) {
    if (ans == null || !isFinite(ans)) return false;
    tol = tol == null ? 0.01 : tol;
    if (Math.abs(ans - exact) <= tol * Math.abs(exact) + 1e-12) return true;
    for (var k = 2; k <= 6; k++) if (Math.abs(ans - roundSig(exact, k)) <= 1e-9 * Math.abs(exact)) return true;
    return false;
  }
  /* "37.5", "37.5 g", "1/16", "6.25%", "1.93e22", "1.93 x 10^22" */
  function num(str) {
    var s = String(str == null ? '' : str).trim().replace(/,/g, '').replace(/[−–]/g, '-');
    if (!s) return null;
    var f = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
    if (f) return +f[2] ? +f[1] / +f[2] : null;
    var x = s.match(/^(-?\d*\.?\d+)\s*(?:[x×*]\s*10\s*\^\s*|e)(-?\d+)/i);
    if (x) return +x[1] * Math.pow(10, +x[2]);
    var m = s.match(/^-?\d*\.?\d+/);
    return m ? +m[0] : null;
  }
  function isInt(str) { return /^\s*\d+\s*$/.test(String(str || '')); }
  function atoms(g, A) { return g / A * AVOGADRO; }
  /* 1.93 x 10^22 as [coefficient, exponent] to 3 significant figures */
  function sci(x) {
    var e = Math.floor(Math.log10(x)), c = x / Math.pow(10, e);
    if (+c.toFixed(2) >= 10) { c /= 10; e += 1; }
    return [c.toFixed(2), e];
  }
  /* a fraction 1/2^n written out: 1/2 x 1/2 x 1/2 = 1/8 */
  function halves(n) {
    var parts = [];
    for (var i = 0; i < n; i++) parts.push('1/2');
    return parts.join(' × ') + ' = 1/' + Math.pow(2, n);
  }

  return { AVOGADRO: AVOGADRO, hl: hl, mass: mass, times: times, sig: sig, decimals: decimals, near: near, num: num, isInt: isInt,
           atoms: atoms, sci: sci, halves: halves, unitWord: unitWord, unitShort: unitShort };
})();
