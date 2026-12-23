/* plan.js — one run of an assignment, and the tiles each question offers.
 * No DOM, so tools/validate.js can check every tile set.
 *
 * Item codes, prefixed by a section letter:
 *   L|family        worked example
 *   S|r:Sn4.Cl      quick sort: which rules?
 *   W|, A|, M|      practice (warm-up, acids only, mixed); steps fade
 *   E|a3            find the mistake
 *   X|n:v.N2O4      exit check: no steps
 *   B|...           bonus round, after the assignment is already complete
 * n: name this, f: write its formula.
 */

var Plan = (function () {
  'use strict';

  var SECTIONS = {
    L: 'Worked example', S: 'Quick sort', W: 'Warm-up', A: 'Acids', M: 'Mixed practice',
    E: 'Find the mistake', X: 'Exit check', B: 'Bonus round'
  };

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pool(part) {
    var P = CONTENT.PARTS[part];
    var ionic = Chem.allIonic().filter(function (c) {
      return P.cats.indexOf(c.c.t) >= 0 && P.anions.indexOf(c.a.t) >= 0;
    });
    var cov = P.cov.map(function (f) { return Chem.fromCode('v.' + f); });
    var acids = P.acids.map(function (t) { return Chem.fromCode('h.' + t); });
    return ionic.concat(cov, acids).map(function (c) {
      return { c: c, t: Chem.traits(c), r: Chem.rule(c), code: c.code };
    });
  }

  function first(c) { return c.kind === 'cov' ? c.e1 : c.kind === 'acid' ? c.a.t : c.c.t; }

  /* A slot is [prefix, rule set, test]. Fills it with a compound the run has
     not used, avoiding a first element already seen in the same block. */
  function filler(part, rand) {
    var all = pool(part), used = {};
    return function (slots) {
      var firsts = {};
      return slots.map(function (s) {
        if (typeof s === 'string') { used[s.slice(2)] = true; return s; }
        var ok = all.filter(function (x) { return x.r === s[1] && !used[x.code] && (!s[2] || s[2](x.c, x.t)); });
        var fresh = ok.filter(function (x) { return !firsts[first(x.c)]; });
        var from = fresh.length ? fresh : ok;
        var x = from[Math.floor(rand() * from.length)];
        used[x.code] = true;
        firsts[first(x.c)] = true;
        return s[0] + ':' + x.code;
      });
    };
  }

  function catOf(code) { return Chem.rule(Chem.fromCode(code.slice(2))); }

  /* Never the same type three times running, so the decision stays live.
     `key` is the acid kind inside the acids-only block. */
  function mix(codes, rand, key) {
    var out = codes;
    for (var i = 0; i < 200; i++) {
      out = shuffle(codes, rand);
      var k = out.map(key || catOf);
      if (!k.some(function (x, j) { return j > 1 && x === k[j - 1] && x === k[j - 2]; })) return out;
    }
    return out;
  }

  function acidKind(code) { return Chem.fromCode(code.slice(2)).type; }
  function tag(sec, codes) { return codes.map(function (c) { return sec + '|' + c; }); }

  var bin = function (c, t) { return t.binary; };
  var notOne = function (c) { return c.m > 1 || c.n > 1; };
  var parens = function (c, t) { return t.parens; };
  var poly = function (c) { return c.a.poly; };
  var easyTm = function (c, t) { return t.binary && notOne(c); };
  function kind(k, more) { return function (c, t) { return c.type === k && (!more || more(c, t)); }; }
  function multiH(c) { return c.n > 1; }

  /* Look-alikes only the decision tells apart. Both get sorted. */
  var SORT_TM = [['Sn4.Cl', 'v.CCl4'], ['Pb4.O', 'v.SiO2'], ['Fe3.O', 'v.N2O3'], ['Co2.O', 'v.CO'], ['Sn4.O', 'v.SO2']];
  var SORT_ION = [['NH41.Cl', 'v.NCl3'], ['Ca2.Cl', 'v.SCl2'], ['Al3.Cl', 'v.BCl3'], ['Zn2.O', 'v.NO']];
  var SALTS = [['NO3', 'Na1.NO3'], ['SO4', 'K1.SO4'], ['CO3', 'Ca2.CO3'], ['ClO3', 'K1.ClO3'], ['NO2', 'Na1.NO2'], ['PO4', 'Li1.PO4']];

  function mistakes(part, rand, n) {
    return shuffle(CONTENT.MISTAKES[part], rand).slice(0, n).map(function (m) { return 'E|' + m.id; });
  }

  function newPlan(part, seed) {
    var rand = rng(seed), fill = filler(part, rand);
    function pick(list) { return list[Math.floor(rand() * list.length)]; }

    if (part === 1) {
      var a = pick(SORT_TM), b = pick(SORT_ION);
      var pairs = shuffle([shuffle(a, rand), shuffle(b, rand)], rand);
      var extra = fill(['r:' + a[0], 'r:' + a[1], 'r:' + b[0], 'r:' + b[1], ['r', 'ion', bin], ['r', 'tm', bin]]).slice(4);
      var sort = [extra[0], 'r:' + pairs[0][0], 'r:' + pairs[0][1], extra[1], 'r:' + pairs[1][0], 'r:' + pairs[1][1]];
      return ['L|family'].concat(tag('S', sort), ['L|charges', 'L|ionic', 'L|covalent'],
        tag('M', mix(fill([['n', 'ion', bin], ['n', 'tm', easyTm], ['n', 'tm', easyTm], ['n', 'cov'], ['n', 'cov']]), rand)),
        ['L|formulas'],
        tag('M', mix(fill([['f', 'ion', function (c, t) { return bin(c, t) && notOne(c); }], ['f', 'ion', parens],
                           ['f', 'tm', bin], ['f', 'cov'], ['n', 'tm', poly], ['n', 'cov']]), rand)),
        mistakes(1, rand, 3),
        tag('X', mix(fill([['n', 'tm', easyTm], ['n', 'cov'], ['f', 'ion', parens], ['f', 'tm', notOne]]), rand)));
    }

    /* reserved first, so nothing earlier in the run uses either one */
    var salt = pick(SALTS);
    var pair = shuffle(fill(['n:h.' + salt[0], 'n:' + salt[1]]), rand);
    /* only three -ate acids take more than one H, so these slots fill first */
    var acidF = fill([['f', 'acid', kind('ic', multiH)], ['f', 'acid', kind('ous')], ['f', 'acid', kind('bin')]]);
    var acidN = fill([['n', 'acid', kind('bin')], ['n', 'acid', kind('ic')], ['n', 'acid', kind('ous')], ['n', 'acid', kind('ic')]]);
    return tag('W', fill([['n', 'tm', easyTm], ['n', 'cov'], ['f', 'ion', notOne]])).concat(
      ['L|binary', 'L|oxy'],
      tag('A', mix(acidN, rand, acidKind)),
      ['L|acidFormula'],
      tag('A', mix(acidF, rand, acidKind)),
      tag('M', saltMix(fill, rand, pair)),
      mistakes(2, rand, 3),
      tag('X', mix(fill([['n', 'acid', kind('ous')], ['f', 'acid', kind('ic')], ['n', 'tm', poly], ['n', 'cov']]), rand)));
  }

  /* An acid and the salt of the same ion sit side by side. */
  function saltMix(fill, rand, pair) {
    var rest = fill([['f', 'acid'], ['f', 'tm', notOne], ['n', 'cov'], ['n', 'tm', easyTm]]);
    var out;
    for (var i = 0; i < 200; i++) {
      out = [].concat.apply([], shuffle([pair].concat(rest.map(function (r) { return [r]; })), rand));
      var k = out.map(catOf);
      if (!k.some(function (x, j) { return j > 1 && x === k[j - 1] && x === k[j - 2]; })) break;
    }
    return out;
  }

  /* Five harder ones, two of them from the student's weakest type. */
  function bonus(part, seed, plan, weakest) {
    var rand = rng(seed), P = CONTENT.PARTS[part], seen = {};
    plan.forEach(function (raw) { seen[raw.split(':')[1]] = true; });
    var hard = {
      ion: function (x) { return x.t.parens; },
      tm: function (x) { return x.t.parens || x.t.fourOverTwo; },
      cov: function (x) { return x.t.firstPrefix; },
      acid: function (x) { return x.t.perHypo || x.t.multiH; }
    };
    var all = pool(part).concat(P.hardCov.map(function (f) {
      var c = Chem.fromCode('v.' + f);
      return { c: c, t: { firstPrefix: true }, r: 'cov', code: c.code };
    }));
    var cats = P.rules.concat([weakest]);
    while (cats.length < 5) cats.push(P.rules[Math.floor(rand() * P.rules.length)]);
    var got = cats.map(function (cat, i) {
      var from = all.filter(function (x) { return x.r === cat && hard[cat](x) && !seen[x.code]; });
      if (!from.length) from = all.filter(function (x) { return x.r === cat; });
      var x = from[Math.floor(rand() * from.length)];
      seen[x.code] = true;
      return (i % 2 ? 'f:' : 'n:') + x.code;
    });
    return tag('B', mix(got, rand));
  }

  function valid(raw) {
    var p = String(raw).split('|'), code = p[1] || '';
    if (!SECTIONS[p[0]]) return false;
    if (p[0] === 'L') return !!CONTENT.LESSONS[code];
    if (p[0] === 'E') return !!mistake(code);
    return /^[rnf]:/.test(code) && !!Chem.fromCode(code.slice(2));
  }

  function mistake(id) {
    return CONTENT.MISTAKES[1].concat(CONTENT.MISTAKES[2]).filter(function (m) { return m.id === id; })[0] || null;
  }

  /* ------------------------------------------------------------------ tiles */

  /* The right answer first, then look-alikes, then filler; cut, then shuffle.
     Cutting before shuffling is what guarantees the right tile survives. */
  function options(right, near, filler, need, rand) {
    var out = [];
    [right].concat(near, shuffle(filler, rand)).forEach(function (x) {
      if (x && out.indexOf(x) < 0 && out.length < need) out.push(x);
    });
    return shuffle(out, rand);
  }

  function allowedNear(P, a) { return a.near.filter(function (t) { return P.anions.indexOf(t) >= 0; }); }

  function nameRows(part, c, rand) {
    var P = CONTENT.PARTS[part], AN = Chem.AN, CAT = Chem.CAT;
    if (c.kind === 'acid') {
      var roots = P.acids.map(function (t) { return DATA.ACIDS[t]; });
      var near = /chlor$/.test(c.root) ? ['hypochlor', 'chlor', 'perchlor'] : [];
      if (c.root === 'sulfur') near = ['sulf'];
      if (c.root === 'phosphor') near = ['phosph'];
      return { pre: ['none', 'hydro'], root: options(c.root, near, roots, 4, rand), end: ['ic', 'ous'] };
    }
    if (c.kind === 'cov') {
      var a2 = AN[c.e2], others = P.cov.map(function (f) { return Chem.EL[Chem.fromCode('v.' + f).e1]; });
      return {
        p1: ['none', 'mono', 'di', 'tri', 'tetra'],
        first: options(Chem.EL[c.e1], [], others, 3, rand),
        p2: Chem.PREFIXES.slice(1, 8).concat(c.y > 7 ? [Chem.PREFIXES[c.y]] : []),
        second: options(a2.name, [a2.el], ['oxide', 'chloride', 'fluoride', 'sulfide', 'bromide'], 3, rand)
      };
    }
    return {
      first: options(c.c.name, c.c.near.filter(function (t) { return P.cats.indexOf(t) >= 0; })
        .map(function (t) { return CAT[t].name; }), P.cats.map(function (t) { return CAT[t].name; }), 3, rand),
      num: ['none', 'I', 'II', 'III', 'IV'],
      second: options(c.a.name, (c.a.el ? [c.a.el] : []).concat(allowedNear(P, c.a).map(function (t) { return AN[t].name; })),
        P.anions.map(function (t) { return AN[t].name; }), 4, rand)
    };
  }

  function formulaRows(part, c, rand) {
    var P = CONTENT.PARTS[part];
    var single = P.anions.filter(function (t) { return !Chem.AN[t].poly; });
    if (c.kind === 'cov') {
      return {
        cat: options(c.e1, (DATA.COV_NEAR[c.e1] || []).slice(0, 1), P.cov.map(function (f) { return Chem.fromCode('v.' + f).e1; }), 3, rand),
        an: options(c.e2, [], single, 4, rand)
      };
    }
    var right = c.kind === 'acid' ? 'H' : c.c.t;
    /* in Part 2 an H tile tempts the student to turn a salt into its acid */
    var near = c.kind === 'acid' ? ['Na'] : (P.acids.indexOf(c.a.t) >= 0 ? ['H'] : [])
      .concat(c.c.near.filter(function (t) { return P.cats.indexOf(t) >= 0; }));
    return {
      cat: options(right, near, P.cats, 3, rand),
      an: options(c.a.t, allowedNear(P, c.a), P.anions, 4, rand)
    };
  }

  return {
    SECTIONS: SECTIONS, rng: rng, shuffle: shuffle, newPlan: newPlan, bonus: bonus, valid: valid,
    mistake: mistake, pool: pool, nameRows: nameRows, formulaRows: formulaRows
  };
})();
