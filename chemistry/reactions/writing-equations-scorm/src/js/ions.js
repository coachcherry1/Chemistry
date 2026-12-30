/* ions.js: the class list of 20 polyatomic ions, and everything said about one.
 *
 * Every formula, picture, right answer, slip and card comes from this list.
 *   f     the atoms, as typed            q    the charge
 *   n     the name                       set  1 the six -ates, 2 six more by counting O, 3 on their own
 *   fam   ions on one element: they differ only in the number of O
 *   ah    hint for the atoms             qh   hint for the charge
 *   nh    hint for the name              note the line on its card
 *   like  ions it gets mixed up with (never asked side by side)
 *   also  other ways to write the atoms that count
 * The hints are for the lesson days. The graded quiz uses none of them, since
 * some of them name other ions on the list. Never change the order: saves
 * hold places in this list.
 */
var Ions = (function () {
  'use strict';

  var LIST = [
    { f: 'NO3', q: -1, n: 'nitrate', set: 1, fam: 'N', ah: 'Nitrate, chlorate, bromate and carbonate all have the same number of O.', qh: 'Nitrate, chlorate and bromate all have the same charge.', note: 'Three O, charge 1−.' },
    { f: 'ClO3', q: -1, n: 'chlorate', set: 1, fam: 'Cl', ah: 'Chlorate, nitrate, bromate and carbonate all have the same number of O.', qh: 'Chlorate, nitrate and bromate all have the same charge.', note: 'Three O, charge 1−.' },
    { f: 'BrO3', q: -1, n: 'bromate', set: 1, fam: 'Br', ah: 'Bromate matches chlorate, with bromine in place of chlorine.', qh: 'Bromate, chlorate and nitrate all have the same charge.', note: 'Three O, charge 1−.' },
    { f: 'CO3', q: -2, n: 'carbonate', set: 1, fam: 'C', ah: 'Carbonate has the same number of O as nitrate.', qh: 'Carbonate and sulfate have the same charge.', note: 'Three O, but charge 2−.', like: ['acetate'] },
    { f: 'SO4', q: -2, n: 'sulfate', set: 1, fam: 'S', ah: 'Sulfate and phosphate have one more O than nitrate.', qh: 'Sulfate and carbonate have the same charge.', note: 'Four O, charge 2−.' },
    { f: 'PO4', q: -3, n: 'phosphate', set: 1, fam: 'P', ah: 'Phosphate and sulfate have one more O than nitrate.', qh: 'Phosphate and phosphite have the largest charge on the list.', note: 'Four O, charge 3−.' },

    { f: 'NO2', q: -1, n: 'nitrite', set: 2, fam: 'N', from: 'nitrate', ah: 'Start from nitrate and take one O away.', qh: 'Taking an O away does not change the charge. What is the charge of nitrate?', note: 'Nitrate with one O fewer.' },
    { f: 'ClO2', q: -1, n: 'chlorite', set: 2, fam: 'Cl', from: 'chlorate', ah: 'Start from chlorate and take one O away.', qh: 'Taking an O away does not change the charge. What is the charge of chlorate?', note: 'Chlorate with one O fewer.' },
    { f: 'SO3', q: -2, n: 'sulfite', set: 2, fam: 'S', from: 'sulfate', ah: 'Start from sulfate and take one O away.', qh: 'Taking an O away does not change the charge. What is the charge of sulfate?', note: 'Sulfate with one O fewer.' },
    { f: 'PO3', q: -3, n: 'phosphite', set: 2, fam: 'P', from: 'phosphate', ah: 'Start from phosphate and take one O away.', qh: 'Taking an O away does not change the charge. What is the charge of phosphate?', note: 'Phosphate with one O fewer.' },
    { f: 'ClO', q: -1, n: 'hypochlorite', set: 2, fam: 'Cl', ah: 'hypo- means under: one O fewer than chlorite.', qh: 'Chlorine’s four ions with O all have the same charge.', note: 'Chlorite with one O fewer.' },
    { f: 'ClO4', q: -1, n: 'perchlorate', set: 2, fam: 'Cl', ah: 'per- goes with the most O: one more than chlorate.', qh: 'Chlorine’s four ions with O all have the same charge.', note: 'Chlorate with one O more.', like: ['permanganate'] },

    { f: 'NH4', q: 1, n: 'ammonium', set: 3, fam: 'NH', ah: 'Nitrogen and hydrogen: one more H than ammonia, NH₃.', qh: 'It is the only positive ion on the list.', nh: 'The name is close to ammonia, NH₃.', note: 'The only positive one. Ammonia, NH₃, is a molecule with no charge.', mini: 'NH3' },
    { f: 'OH', q: -1, n: 'hydroxide', set: 3, fam: 'OH', ah: 'hydr- and -ox-: hydrogen and oxygen, one of each.', qh: 'Hydroxide and cyanide have the same charge.', nh: 'The name is built from hydrogen and oxygen.', note: 'One O and one H. The name says both.', like: ['peroxide'] },
    { f: 'CN', q: -1, n: 'cyanide', set: 3, fam: 'CN', ah: 'Carbon and nitrogen, one of each.', qh: 'Cyanide and hydroxide have the same charge.', nh: 'It ends in -ide, like hydroxide.', note: 'One C and one N. It ends in -ide, with no O.' },
    { f: 'C2H3O2', q: -1, n: 'acetate', set: 3, fam: 'Ac', also: ['CH3COO', 'CH3CO2'], ah: 'Carbon, hydrogen and oxygen. There is the same number of C as of O.', qh: 'Acetate and nitrate have the same charge.', nh: 'The name is close to acetic acid, the acid in vinegar.', note: 'Also written CH₃COO⁻. The name is close to acetic acid, the acid in vinegar.', like: ['carbonate'] },
    { f: 'O2', q: -2, n: 'peroxide', set: 3, fam: 'OO', ah: 'Oxygen and nothing else, but more than one atom.', qh: 'It has the same charge as the oxide ion, O²⁻.', nh: 'Like oxide, with a prefix.', note: 'Two O joined together. Oxide, O²⁻, is one O.', like: ['hydroxide'], mini: 'O' },
    { f: 'MnO4', q: -1, n: 'permanganate', set: 3, fam: 'Mn', ah: 'Manganese, with the same number of O as chromate.', qh: 'Permanganate and perchlorate have the same charge.', nh: 'Mn is manganese, and the name has the same prefix as perchlorate.', note: 'Manganese, Mn. Charge 1−, not 2− like chromate.', like: ['chromate', 'dichromate', 'perchlorate'] },
    { f: 'CrO4', q: -2, n: 'chromate', set: 3, fam: 'Cr', ah: 'Chromium, with the same number of O as sulfate.', qh: 'Chromate, dichromate and sulfate all have the same charge.', nh: 'Cr is chromium, and the name ends like sulfate.', note: 'Chromium, Cr. Four O and 2−, like sulfate.', like: ['dichromate', 'permanganate'] },
    { f: 'Cr2O7', q: -2, n: 'dichromate', set: 3, fam: 'Cr2', ah: 'di- means two: two Cr. Two chromates that share one O.', qh: 'Dichromate and chromate have the same charge.', nh: 'Two Cr: the prefix for two, then the name of the ion with one Cr.', note: 'Two Cr that share one O, so seven O.', like: ['chromate', 'permanganate'] }
  ];
  var SETS = [null, 'Six -ates', 'Six more by counting O', 'Eight on their own'];
  var ELEMENT = { H: 'hydrogen', C: 'carbon', N: 'nitrogen', O: 'oxygen', S: 'sulfur', P: 'phosphorus', Cl: 'chlorine', Br: 'bromine', Mn: 'manganese', Cr: 'chromium', Na: 'sodium', Ca: 'calcium', Mg: 'magnesium' };
  /* ions of one element, met in earlier units: the -ide a student writes by mistake */
  var IDES = { nitride: ['N', -3], phosphide: ['P', -3], oxide: ['O', -2], sulfide: ['S', -2], chloride: ['Cl', -1], bromide: ['Br', -1], carbide: ['C', -4], hydride: ['H', -1] };

  var byName = {}, byAtoms = {};
  LIST.forEach(function (x, i) {
    x.i = i;
    byName[x.n] = x;
    byAtoms[x.f] = x;
    (x.also || []).forEach(function (a) { byAtoms[a] = x; });
    x.like = x.like || [];
    x.count = count(x.f);
    /* the element the name is built on */
    x.el = x.f.match(/^(N(?!H)|Cl|Br|C(?!2H|N)|S|P|Mn|Cr)/) ? x.f.match(/^(Cl|Cr|Br|Mn|N|C|S|P)/)[0] : null;
    if (!x.nh) x.nh = 'The start of the name is for ' + ELEMENT[x.el] + '. The ending tells you about the number of O.';
  });

  function count(f) {
    var c = {};
    f.replace(/([A-Z][a-z]?)(\d*)/g, function (m, e, k) { c[e] = (c[e] || 0) + (k ? +k : 1); return ''; });
    return c;
  }
  var SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sub(f) { return f.replace(/\d/g, function (d) { return SUB[+d]; }); }
  /* 1−, 2−, 1+ as on the buttons */
  function charge(q) { return Math.abs(q) + (q > 0 ? '+' : '−'); }
  function sup(q) { return (Math.abs(q) > 1 ? SUP[Math.abs(q)] : '') + (q > 0 ? '⁺' : '⁻'); }
  function pretty(x) { return sub(x.f) + sup(x.q); }
  /* neither one may come right before or after the other */
  function near(a, b) { return a === b || LIST[a].fam === LIST[b].fam || LIST[a].like.indexOf(LIST[b].n) >= 0 || LIST[b].like.indexOf(LIST[a].n) >= 0; }

  /* One question is a cell: the ion's place in the list, twice, plus the way it
     is asked: 0 write the formula, 1 write the name. */
  function cell(i, dir) { return 2 * i + dir; }

  return { LIST: LIST, SETS: SETS, ELEMENT: ELEMENT, IDES: IDES, byName: byName, byAtoms: byAtoms, count: count, sub: sub, sup: sup, charge: charge, pretty: pretty, near: near, cell: cell,
    inSet: function (s) { return LIST.filter(function (x) { return x.set === s; }).map(function (x) { return x.i; }); } };
})();
