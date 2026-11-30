/* nuclides.js: the elements and the radioactive isotopes of the nuclear unit.
 * Shared by alpha-beta-decay-scorm and half-life-scorm: the two copies must be
 * identical (each validator checks).
 *
 * Every isotope here is real and decays (at least 90% of the time) the way its
 * mode says: 'a' alpha, 'b' beta (an electron leaves). Half-lives are from
 * NNDC NuDat 3 (ENSDF evaluations), in the unit given; null where no problem
 * uses one. Carbon-14 keeps the textbook 5730 years (NNDC: 5700 +/- 30).
 * The daughter is never typed: it is computed from the parent and the
 * particle (the validator checks it against a list of known decays).
 *
 * The nuclear symbol is written as the class writes it: mass number top left,
 * atomic number bottom left, the element symbol in the middle. The alpha
 * particle is 4 over 2 He and the beta particle is 0 over -1 beta (the
 * teacher's notation).
 */
var Nuc = (function () {
  'use strict';

  var NAMES = ('H hydrogen,He helium,Li lithium,Be beryllium,B boron,C carbon,N nitrogen,O oxygen,F fluorine,Ne neon,' +
    'Na sodium,Mg magnesium,Al aluminum,Si silicon,P phosphorus,S sulfur,Cl chlorine,Ar argon,K potassium,Ca calcium,' +
    'Sc scandium,Ti titanium,V vanadium,Cr chromium,Mn manganese,Fe iron,Co cobalt,Ni nickel,Cu copper,Zn zinc,' +
    'Ga gallium,Ge germanium,As arsenic,Se selenium,Br bromine,Kr krypton,Rb rubidium,Sr strontium,Y yttrium,Zr zirconium,' +
    'Nb niobium,Mo molybdenum,Tc technetium,Ru ruthenium,Rh rhodium,Pd palladium,Ag silver,Cd cadmium,In indium,Sn tin,' +
    'Sb antimony,Te tellurium,I iodine,Xe xenon,Cs cesium,Ba barium,La lanthanum,Ce cerium,Pr praseodymium,Nd neodymium,' +
    'Pm promethium,Sm samarium,Eu europium,Gd gadolinium,Tb terbium,Dy dysprosium,Ho holmium,Er erbium,Tm thulium,Yb ytterbium,' +
    'Lu lutetium,Hf hafnium,Ta tantalum,W tungsten,Re rhenium,Os osmium,Ir iridium,Pt platinum,Au gold,Hg mercury,' +
    'Tl thallium,Pb lead,Bi bismuth,Po polonium,At astatine,Rn radon,Fr francium,Ra radium,Ac actinium,Th thorium,' +
    'Pa protactinium,U uranium,Np neptunium,Pu plutonium,Am americium,Cm curium,Bk berkelium,Cf californium,Es einsteinium,Fm fermium,' +
    'Md mendelevium,No nobelium,Lr lawrencium,Rf rutherfordium,Db dubnium,Sg seaborgium,Bh bohrium,Hs hassium,Mt meitnerium,Ds darmstadtium,' +
    'Rg roentgenium,Cn copernicium,Nh nihonium,Fl flerovium,Mc moscovium,Lv livermorium,Ts tennessine,Og oganesson').split(',');

  var EL = [null], BY = {};
  NAMES.forEach(function (s, i) {
    var p = s.split(' ');
    EL.push({ z: i + 1, sym: p[0], name: p[1] });
    BY[p[0]] = i + 1;
  });

  /* Where an element sits in the table: row 1 to 7, and rows 9 and 10 for the
     lanthanides (58 to 71) and actinides (90 to 103); lanthanum and actinium
     in group 3. */
  function place(z) {
    if (z === 1) return { row: 1, col: 1 };
    if (z === 2) return { row: 1, col: 18 };
    var starts = [[3, 2], [11, 3], [19, 4], [37, 5], [55, 6], [87, 7]];
    var row = 0, first = 0;
    for (var i = starts.length - 1; i >= 0; i--) if (z >= starts[i][0]) { first = starts[i][0]; row = starts[i][1]; break; }
    var k = z - first;
    if (row <= 3) return { row: row, col: k < 2 ? k + 1 : k + 11 };
    if (row <= 5) return { row: row, col: k + 1 };
    /* periods 6 and 7 */
    if (k < 3) return { row: row, col: k + 1 };
    if (k < 17) return { row: row === 6 ? 9 : 10, col: k + 1 };
    return { row: row, col: k - 13 };
  }

  /* [symbol, mass number, mode, half-life, unit, use] */
  var LIST = [
    ['H', 3, 'b', '12.32', 'y', 'glow-in-the-dark exit signs'],
    ['C', 14, 'b', '5730', 'y', 'carbon dating'],
    ['Na', 24, 'b', '14.997', 'h', 'finding leaks in pipes'],
    ['P', 32, 'b', '14.268', 'd', 'a tracer in biology labs'],
    ['S', 35, 'b', '87.37', 'd', 'a tracer in biology labs'],
    ['Ca', 45, 'b', '162.61', 'd', null],
    ['Fe', 59, 'b', '44.495', 'd', 'studying iron in the blood'],
    ['Co', 60, 'b', '5.2714', 'y', 'radiation therapy and sterilizing medical tools'],
    ['Ni', 63, 'b', '101.2', 'y', null],
    ['Kr', 85, 'b', '10.739', 'y', null],
    ['Rb', 87, 'b', null, 'y', null],
    ['Sr', 89, 'b', '50.563', 'd', 'easing bone cancer pain'],
    ['Sr', 90, 'b', '28.79', 'y', 'fallout from nuclear tests'],
    ['Y', 90, 'b', '64.05', 'h', 'treating liver cancer'],
    ['Tc', 99, 'b', '211100', 'y', null],
    ['I', 131, 'b', '8.0252', 'd', 'treating thyroid disease'],
    ['Xe', 133, 'b', '5.2475', 'd', 'lung scans'],
    ['Cs', 137, 'b', '30.08', 'y', 'fallout from the Chernobyl accident'],
    ['Pm', 147, 'b', '2.6234', 'y', null],
    ['Au', 198, 'b', '2.6941', 'd', null],
    ['Tl', 208, 'b', '3.053', 'min', null],
    ['Pb', 210, 'b', '22.20', 'y', null],
    ['Pb', 212, 'b', '10.64', 'h', null],
    ['Pb', 214, 'b', '27.06', 'min', null],
    ['Bi', 210, 'b', '5.012', 'd', null],
    ['Bi', 214, 'b', '19.9', 'min', null],
    ['Ra', 228, 'b', '5.75', 'y', null],
    ['Ac', 228, 'b', '6.15', 'h', null],
    ['Th', 234, 'b', '24.10', 'd', null],
    ['Pa', 234, 'b', null, 'min', null],
    ['U', 239, 'b', '23.45', 'min', null],
    ['Np', 239, 'b', '2.356', 'd', null],
    ['Sm', 147, 'a', null, 'y', null],
    ['Nd', 144, 'a', null, 'y', null],
    ['Gd', 152, 'a', null, 'y', null],
    ['Bi', 209, 'a', null, 'y', null],
    ['Po', 210, 'a', '138.376', 'd', null],
    ['Po', 212, 'a', '0.299', 'us', null],
    ['Po', 214, 'a', '164.3', 'us', null],
    ['Po', 216, 'a', '0.145', 's', null],
    ['Po', 218, 'a', '3.098', 'min', null],
    ['Rn', 220, 'a', '55.6', 's', null],
    ['Rn', 222, 'a', '3.8235', 'd', 'a gas that seeps into basements'],
    ['Ra', 223, 'a', '11.43', 'd', null],
    ['Ra', 224, 'a', '3.6319', 'd', null],
    ['Ra', 226, 'a', '1600', 'y', 'old glow-in-the-dark watch dials'],
    ['Th', 228, 'a', '1.9116', 'y', null],
    ['Th', 230, 'a', '75400', 'y', null],
    ['Th', 232, 'a', '1.40e10', 'y', 'most of natural thorium'],
    ['U', 234, 'a', '245500', 'y', null],
    ['U', 235, 'a', '7.04e8', 'y', 'nuclear reactor fuel'],
    ['U', 238, 'a', '4.468e9', 'y', 'most of natural uranium'],
    ['Np', 237, 'a', '2.144e6', 'y', null],
    ['Pu', 238, 'a', '87.7', 'y', 'powering spacecraft such as the Curiosity rover'],
    ['Pu', 239, 'a', '24110', 'y', 'made in nuclear reactors'],
    ['Am', 241, 'a', '432.6', 'y', 'smoke detectors'],
    ['Cm', 242, 'a', '162.8', 'd', null],
    ['Cm', 244, 'a', '18.11', 'y', null],
    ['Cf', 252, 'a', '2.645', 'y', null]
  ];

  var UNITS = { us: 'microseconds', s: 'seconds', min: 'minutes', h: 'hours', d: 'days', y: 'years' };

  var PARTICLE = {
    a: { A: 4, Z: 2, sym: 'He', name: 'alpha particle', short: 'alpha' },
    b: { A: 0, Z: -1, sym: 'β', name: 'beta particle', short: 'beta' }
  };

  var NUC = {}, ORDER = [];
  LIST.forEach(function (r) {
    var z = BY[r[0]], key = r[0] + '-' + r[1];
    var o = { key: key, sym: r[0], Z: z, A: r[1], N: r[1] - z, mode: r[2], hl: r[3], unit: r[4], use: r[5],
              name: EL[z].name + '-' + r[1] };
    NUC[key] = o; ORDER.push(o);
  });

  function el(z) { return EL[z] || null; }
  function symOf(z) { return z === -1 ? 'β' : EL[z] ? EL[z].sym : null; }
  function zOf(sym) { return sym === 'β' ? -1 : BY[sym] || null; }
  function get(key) { return NUC[key] || null; }

  /* The daughter: the parent's numbers minus the particle's. */
  function daughter(n) {
    var pa = PARTICLE[n.mode], A = n.A - pa.A, Z = n.Z - pa.Z;
    return { A: A, Z: Z, sym: symOf(Z), key: symOf(Z) + '-' + A };
  }
  /* Backwards: the parent's numbers are the daughter's plus the particle's. */
  function parentOf(A, Z, mode) {
    var pa = PARTICLE[mode];
    return { A: A + pa.A, Z: Z + pa.Z, sym: symOf(Z + pa.Z) };
  }

  /* Plain-text nuclear symbols, for feedback lines, the answer key and LMS records. */
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';
  function sup(n) { return String(n).replace(/-/g, '⁻').replace(/\d/g, function (d) { return SUP[d]; }); }
  function sub(n) { return String(n).replace(/-/g, '₋').replace(/\d/g, function (d) { return SUB[d]; }); }
  function text(A, Z, sym) { return sup(A) + sub(Z) + (sym || symOf(Z)); }
  function ptext(mode) { var p = PARTICLE[mode]; return text(p.A, p.Z, p.sym); }

  /* a number with a true minus sign */
  function num(v) { return String(v).replace(/-/g, '−'); }

  /* The stacked nuclear symbol, as HTML. */
  function html(A, Z, sym, cls) {
    return UI.h('span', { class: 'nuc' + (cls ? ' ' + cls : ''), 'aria-label': say(A, Z, sym) }, [
      UI.h('span', { class: 'nuc-az', 'aria-hidden': 'true' }, [UI.h('span', { class: 'nuc-a', text: String(A) }), UI.h('span', { class: 'nuc-z', text: num(Z) })]),
      UI.h('span', { class: 'nuc-s', 'aria-hidden': 'true', text: sym || symOf(Z) })
    ]);
  }
  function say(A, Z, sym) {
    sym = sym || symOf(Z);
    if (sym === 'β') return 'beta particle, mass number 0, atomic number minus 1';
    if (sym === 'α') return 'alpha particle, mass number 4, atomic number 2';
    if (sym === 'He' && A === 4) return 'helium-4, mass number 4, atomic number 2';
    var e = EL[zOf(sym)];
    return (e ? e.name : sym) + '-' + A + ', mass number ' + A + ', atomic number ' + Z;
  }

  /* Sentences with nuclear symbols in them: each run like ²³⁵₉₂U becomes the
     stacked symbol, the rest stays text. Returns nodes for UI.h. */
  var RICH = /([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)([₀₁₂₃₄₅₆₇₈₉₋]+)(β|α|[A-Z][a-z]?)/g;
  function back(str, set) { return parseInt(str.replace(/[⁻₋]/g, '-').replace(/./g, function (c) { var k = set.indexOf(c); return k >= 0 ? String(k) : c; }), 10); }
  function rich(str) {
    var out = [], last = 0, m;
    str = String(str);
    RICH.lastIndex = 0;
    while ((m = RICH.exec(str))) {
      if (m.index > last) out.push(str.slice(last, m.index));
      out.push(html(back(m[1], SUP), back(m[2], SUB), m[3], 'inline'));
      last = m.index + m[0].length;
    }
    if (last < str.length) out.push(str.slice(last));
    return out;
  }
  function setRich(el, str) {
    el.textContent = '';
    rich(str).forEach(function (n) { el.appendChild(typeof n === 'string' ? document.createTextNode(n) : n); });
  }

  /* 'pb' -> 'Pb'; 'beta' or 'β' -> 'β' and 'alpha' or 'α' -> 'α' only where a particle may be meant
     (the alpha particle may be written ⁴₂He or ⁴₂α: both count). */
  function normSym(s, particleOk) {
    s = String(s || '').replace(/\s+/g, '');
    if (!s) return '';
    if (particleOk && /^(β|beta|ß)$/i.test(s)) return 'β';
    if (particleOk && /^(α|alpha)$/i.test(s)) return 'α';
    return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
  }

  function unitName(u, n) {
    var w = UNITS[u];
    return n === 1 ? w.replace(/s$/, '') : w;
  }

  return {
    EL: EL, LIST: ORDER, PARTICLE: PARTICLE, UNITS: UNITS,
    el: el, symOf: symOf, zOf: zOf, get: get, place: place,
    daughter: daughter, parentOf: parentOf,
    num: num, rich: rich, setRich: setRich, sup: sup, sub: sub, text: text, ptext: ptext, html: html, say: say, normSym: normSym, unitName: unitName
  };
})();
