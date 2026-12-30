/* sentences.js: every sentence of the activity, and the draw of the graded four.
 *
 * A sentence is text with its substances marked [formula|words]. eq is the
 * equation without numbers; Chem.balance works the numbers out. In a sentence
 * about burning, the O2 is not mentioned: that is the point of it.
 *   k     join (two elements), split (one compound), burn, swap (two compounds)
 *   back  the same reaction with what forms named first
 * Students never see the four kinds. No sentence of LESSON is ever graded.
 */
var Say = (function () {
  'use strict';

  var POOL = [
    { id: 'crcl3', k: 'join', eq: 'Cr + Cl2 -> CrCl3', say: '[Cr|Chromium metal] reacts with [Cl2|chlorine gas] to form [CrCl3|chromium(III) chloride].', back: '[CrCl3|Chromium(III) chloride] forms when [Cr|chromium metal] reacts with [Cl2|chlorine gas].' },
    { id: 'cabr2', k: 'join', eq: 'Ca + Br2 -> CaBr2', say: '[Ca|Calcium metal] reacts with [Br2|bromine] to form [CaBr2|calcium bromide].', back: '[CaBr2|Calcium bromide] forms when [Ca|calcium metal] reacts with [Br2|bromine].' },
    { id: 'al2s3', k: 'join', eq: 'Al + S -> Al2S3', say: '[Al|Aluminum metal] reacts with [S|sulfur] to form [Al2S3|aluminum sulfide].', back: '[Al2S3|Aluminum sulfide] forms when [Al|aluminum metal] reacts with [S|sulfur].' },
    { id: 'ki', k: 'join', eq: 'K + I2 -> KI', say: '[K|Potassium metal] reacts with [I2|iodine] to form [KI|potassium iodide].', back: '[KI|Potassium iodide] forms when [K|potassium metal] reacts with [I2|iodine].' },
    { id: 'co', k: 'join', eq: 'C + O2 -> CO', say: '[C|Carbon] reacts with [O2|oxygen gas] to form [CO|carbon monoxide].', back: '[CO|Carbon monoxide] forms when [C|carbon] reacts with [O2|oxygen gas].' },
    { id: 'cu2s', k: 'join', eq: 'Cu + S -> Cu2S', say: '[Cu|Copper metal] reacts with [S|sulfur] to form [Cu2S|copper(I) sulfide].', back: '[Cu2S|Copper(I) sulfide] forms when [Cu|copper metal] reacts with [S|sulfur].' },

    { id: 'naclo3', k: 'split', eq: 'NaClO3 -> NaCl + O2', say: '[NaClO3|Sodium chlorate] decomposes to form [NaCl|sodium chloride] and [O2|oxygen gas].' },
    { id: 'nano3', k: 'split', eq: 'NaNO3 -> NaNO2 + O2', say: '[NaNO3|Sodium nitrate] decomposes to form [NaNO2|sodium nitrite] and [O2|oxygen gas].' },
    { id: 'ag2o', k: 'split', eq: 'Ag2O -> Ag + O2', say: '[Ag2O|Silver oxide] decomposes to form [Ag|silver metal] and [O2|oxygen gas].' },
    { id: 'cuco3', k: 'split', eq: 'CuCO3 -> CuO + CO2', say: '[CuCO3|Copper(II) carbonate] decomposes to form [CuO|copper(II) oxide] and [CO2|carbon dioxide].' },
    { id: 'pbo2', k: 'split', eq: 'PbO2 -> PbO + O2', say: '[PbO2|Lead(IV) oxide] decomposes to form [PbO|lead(II) oxide] and [O2|oxygen gas].' },
    { id: 'feoh3', k: 'split', eq: 'Fe(OH)3 -> Fe2O3 + H2O', say: '[Fe(OH)3|Iron(III) hydroxide] decomposes to form [Fe2O3|iron(III) oxide] and [H2O|water].' },

    burn('heptane', 'C7H16', 'heptane'), burn('acetone', 'C3H6O', 'acetone'), burn('glucose', 'C6H12O6', 'glucose'),
    burn('propene', 'C3H6', 'propene'), burn('isopropyl', 'C3H8O', 'isopropyl alcohol'), burn('ammonia', 'NH3', 'ammonia', 'N2', 'nitrogen gas'),

    swap('mgcl2', 'MgCl2 magnesium chloride', 'AgNO3 silver nitrate', 'AgCl silver chloride', 'Mg(NO3)2 magnesium nitrate'),
    swap('pbno32', 'Pb(NO3)2 lead(II) nitrate', 'NaCl sodium chloride', 'PbCl2 lead(II) chloride', 'NaNO3 sodium nitrate'),
    swap('alno33', 'Al(NO3)3 aluminum nitrate', 'NaOH sodium hydroxide', 'Al(OH)3 aluminum hydroxide', 'NaNO3 sodium nitrate'),
    swap('mgoh2', 'Mg(OH)2 magnesium hydroxide', 'HNO3 nitric acid', 'Mg(NO3)2 magnesium nitrate', 'H2O water'),
    swap('nh42so4', '(NH4)2SO4 ammonium sulfate', 'BaCl2 barium chloride', 'BaSO4 barium sulfate', 'NH4Cl ammonium chloride'),
    swap('cuno32', 'Cu(NO3)2 copper(II) nitrate', 'KOH potassium hydroxide', 'Cu(OH)2 copper(II) hydroxide', 'KNO3 potassium nitrate')
  ];

  var LESSON = [
    { id: 'nacl', k: 'join', eq: 'Na + Cl2 -> NaCl', say: '[Na|Sodium metal] reacts with [Cl2|chlorine gas] to form [NaCl|sodium chloride].' },
    { id: 'ali3', k: 'join', eq: 'Al + I2 -> AlI3', say: '[Al|Aluminum metal] reacts with [I2|iodine] to form [AlI3|aluminum iodide].' },
    { id: 'hbr', k: 'join', eq: 'H2 + Br2 -> HBr', say: '[HBr|Hydrogen bromide] forms when [H2|hydrogen gas] reacts with [Br2|bromine].' },
    { id: 'butane', k: 'burn', eq: 'C4H10 + O2 -> CO2 + H2O', say: '[C4H10|Butane, C₄H₁₀,] burns to form [CO2|carbon dioxide] and [H2O|water].' },
    { id: 'zni2', k: 'join', eq: 'Zn + I2 -> ZnI2', say: '[Zn|Zinc metal] reacts with [I2|iodine] to form [ZnI2|zinc iodide].' }
  ];

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function burn(id, f, name, other, oname) {
    var given = name + ', ' + Chem.pretty(f) + ',', a = other || 'CO2', an = oname || 'carbon dioxide';
    return { id: id, k: 'burn', eq: f + ' + O2 -> ' + a + ' + H2O', say: '[' + f + '|' + cap(given) + '] burns to form [' + a + '|' + an + '] and [H2O|water].',
      back: '[' + a + '|' + cap(an) + '] and [H2O|water] form when [' + f + '|' + given + '] burns.' };
  }
  function swap(id, a, b, c, d) {
    function t(x, up) { var i = x.indexOf(' '), n = x.slice(i + 1); return '[' + x.slice(0, i) + '|' + (up ? cap(n) : n) + ']'; }
    function f(x) { return x.split(' ')[0]; }
    return { id: id, k: 'swap', eq: f(a) + ' + ' + f(b) + ' -> ' + f(c) + ' + ' + f(d), say: t(a, 1) + ' reacts with ' + t(b) + ' to form ' + t(c) + ' and ' + t(d) + '.',
      back: t(c, 1) + ' and ' + t(d) + ' form when ' + t(a) + ' reacts with ' + t(b) + '.' };
  }

  /* '[Na|Sodium metal] reacts' -> [{ f: 'Na', t: 'Sodium metal' }, { t: ' reacts' }] */
  function read(text) {
    var out = [];
    text.replace(/\[([^|\]]+)\|([^\]]+)\]|[^[]+/g, function (m, f, t) { out.push(f ? { f: f, t: t } : { t: m }); return ''; });
    return out;
  }
  POOL.concat(LESSON).forEach(function (s) {
    var side = s.eq.split(' -> ');
    s.l = side[0].split(' + '); s.r = side[1].split(' + ');
    s.name = {};
    read(s.say).forEach(function (p) { if (p.f) s.name[p.f] = p.t.replace(/, .*$/, '').replace(/ (metal|gas)$/, '').replace(/^[A-Z]/, function (c) { return c.toLowerCase(); }); });
    if (!s.name.O2 && s.l.indexOf('O2') >= 0) s.name.O2 = 'oxygen';
    s.coefs = Chem.balance({ l: s.l, r: s.r });
  });
  var byId = {};
  POOL.concat(LESSON).forEach(function (s) { byId[s.id] = s; });
  function plain(text) { return read(text).map(function (p) { return p.t; }).join(''); }

  /* ----------------------------------------------------------- the graded four */

  var KINDS = ['join', 'split', 'burn', 'swap'], COMMON = { O2: 1, H2O: 1, CO2: 1 };
  function ones(s) { return s.coefs.every(function (c) { return c === 1; }); }
  function share(a, b) { return a.l.concat(a.r).some(function (f) { return !COMMON[f] && b.l.concat(b.r).indexOf(f) >= 0; }); }

  /* One of each kind, mixed. The first is never the burning one or the one with
     two compounds, exactly one names what forms first (never the first of the
     four), at most one needs no numbers, no two share a compound.
     used: ids of earlier tries, so a retake is new. -> [[id, reversed], ...] */
  function plan(rand, used) {
    for (var go = 0; go < 400; go++) {
      var four = KINDS.map(function (k) {
        var all = POOL.filter(function (s) { return s.k === k; }), fresh = all.filter(function (s) { return used.indexOf(s.id) < 0; });
        /* on a sixth try the four left over can clash: then any sentence may come again */
        return UI.shuffle(fresh.length && go < 200 ? fresh : all, rand)[0];
      });
      four = UI.shuffle(four, rand);
      if (four[0].k === 'burn' || four[0].k === 'swap' || four.filter(ones).length > 1) continue;
      if (four.some(function (a, i) { return four.some(function (b, j) { return j > i && share(a, b); }); })) continue;
      var can = [1, 2, 3].filter(function (i) { return four[i].back; }), r = can[Math.floor(rand() * can.length)];
      return four.map(function (s, i) { return [s.id, i === r ? 1 : 0]; });
    }
    return null;
  }

  return { POOL: POOL, LESSON: LESSON, KINDS: KINDS, byId: byId, read: read, plain: plain, plan: plan, ones: ones, share: share };
})();
