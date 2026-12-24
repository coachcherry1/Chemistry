/* model.js: everything about a compound that the activity shows or asks,
 * worked out from its SMILES (mol.js) and its typical shifts (compounds.js):
 * the kinds of protons and their splitting, the shift range and area of each, the IR
 * band table, the bonds the IR shows, the pieces each signal gives, the
 * case-file questions with their wrong answers, and the reasons a wrong
 * compound is wrong. No DOM: the tools load it under Node.
 *
 * Splitting is first order: n neighbouring H give n + 1 peaks; equivalent
 * protons do not split each other; an O–H or N–H is labile, so it neither
 * splits nor is split; an aldehyde H is a singlet and does not split its
 * neighbours (that coupling is too small to see).
 *
 * Two rules from the teacher shape the questions. The IR is read by bond:
 * every C=O is "a carbonyl", and the formula and the NMR settle which kind.
 * Shifts are read by range (ZONES in data.js), never as exact numbers.
 * The areas are measured ones: arbitrary units with a little error, to be
 * divided, rounded and scaled to the formula (areasOf below).
 */

var Model = (function () {
  'use strict';

  /* The splitting is drawn as on a 100 MHz instrument, so singlets to
     quartets can be read straight off the trace without a close-up. */
  var FIELD = 100, J = 7;                 /* MHz, Hz */
  var GAP = 0.05;                         /* ppm that must stay clear between two signals */
  var LETTERS = 'abcdefghij';
  var COUNT = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];
  var cache = {};

  function byId(id) {
    for (var i = 0; i < COMPOUNDS.length; i++) if (COMPOUNDS[i].id === id) return COMPOUNDS[i];
    throw new Error('Model: no compound ' + id);
  }

  function hasOxo(g, k) { return g.adj[k].some(function (x) { return Mol.isOxoO(g, x.j); }); }
  function isNitrileC(g, k) { return g.adj[k].some(function (x) { return x.o === 3; }); }

  /* what kind of H an atom carries */
  function kindOf(g, k) {
    var a = g.atoms[k];
    if (!a.h) return null;
    if (a.el === 'O') return g.adj[k].some(function (x) { return hasOxo(g, x.j); }) ? 'acid' : 'alcohol';
    if (a.el === 'N') return 'amine';
    if (a.el === 'C' && hasOxo(g, k)) return 'ald';
    if (a.arom) return 'ring';
    return 'sp3';
  }

  function oxygenKind(g, j) {
    if (g.atoms[j].el !== 'O' || Mol.isOxoO(g, j)) return null;
    return g.adj[j].some(function (x) { return hasOxo(g, x.j); }) ? 'ester' : 'ether';
  }

  /* what the carbon of a kind of proton is bonded to, from its first atom */
  function regionOf(g, k, kind) {
    if (kind === 'acid' || kind === 'alcohol' || kind === 'amine') return kind;
    if (kind === 'ald') return 'aldehyde';
    if (kind === 'ring') return 'aromatic';
    var order = ['oxygen', 'halide', 'nitrogen', 'benzylic', 'carbonyl', 'nitrile'];
    var found = g.adj[k].map(function (x) {
      var b = g.atoms[x.j];
      if (b.el === 'O') return 'oxygen';
      if (b.el === 'Br' || b.el === 'Cl') return 'halide';
      if (b.el === 'N') return 'nitrogen';
      if (b.arom) return 'benzylic';
      if (b.el === 'C' && hasOxo(g, x.j)) return 'carbonyl';
      if (b.el === 'C' && isNitrileC(g, x.j)) return 'nitrile';
      return 'alkyl';
    });
    for (var i = 0; i < order.length; i++) if (found.indexOf(order[i]) >= 0) return order[i];
    return 'alkyl';
  }

  /* neighbouring H that split atom k (first order) */
  function splitCount(g, cls, k) {
    var kind = kindOf(g, k);
    if (kind !== 'sp3' && kind !== 'ring') return 0;
    return g.adj[k].reduce(function (t, x) {
      var kj = kindOf(g, x.j);
      if (kj !== 'sp3' && kj !== 'ring') return t;
      if (cls[x.j] === cls[k]) return t;
      return t + g.atoms[x.j].h;
    }, 0);
  }

  function hNeighbours(g, k) {
    return g.adj[k].filter(function (x) {
      var kj = kindOf(g, x.j);
      return kj === 'sp3' || kj === 'ring';
    }).map(function (x) { return x.j; });
  }

  function placeText(r) {
    return { oxygen: 'on an O atom', halide: 'on the Br', nitrogen: 'on the N atom', benzylic: 'on the ring',
             carbonyl: 'on the C=O', nitrile: 'on the C≡N', alkyl: 'on a plain carbon',
             aromatic: 'on the ring', aldehyde: 'on the C=O' }[r] || '';
  }

  /* "the two CH₃ groups next to the CH" */
  function envText(g, set) {
    var k = set.atoms[0], n = set.atoms.length;
    if (set.kind === 'acid') return 'the O–H of the acid';
    if (set.kind === 'alcohol') return 'the O–H';
    if (set.kind === 'amine') return g.atoms[k].h === 2 ? 'the two H of the NH₂' : 'the N–H';
    if (set.kind === 'ald') return n > 1 ? 'the two aldehyde H, each on a C=O carbon' : 'the aldehyde H, on the C=O carbon';
    if (set.kind === 'ring') return 'the ' + COUNT[n] + ' ring H';
    var head = n > 1 ? 'the ' + COUNT[n] + ' ' + set.label + ' groups' : 'the ' + set.label;
    if (set.r === 'oxygen') return head + ' on the O';
    if (set.r !== 'alkyl') return head + ' ' + placeText(set.r);
    var nbs = hNeighbours(g, k).map(function (j) { return Mol.label(g, j); });
    var uniq = nbs.filter(function (x, i) { return nbs.indexOf(x) === i; });
    if (!uniq.length) return head + ' on a carbon with no H';
    return head + ' next to the ' + uniq.join(' and the ');
  }

  function classOf(g) {
    var has = function (f) { return g.atoms.some(function (a, k) { return f(a, k); }); };
    if (has(function (a, k) { return kindOf(g, k) === 'acid'; })) return 'acid';
    if (has(function (a, k) { return oxygenKind(g, k) === 'ester'; })) return 'ester';
    if (has(function (a, k) { return kindOf(g, k) === 'ald'; })) return 'aldehyde';
    if (has(function (a, k) { return a.el === 'C' && hasOxo(g, k); })) return 'ketone';
    if (has(function (a, k) { return a.el === 'C' && isNitrileC(g, k); })) return 'nitrile';
    if (has(function (a) { return a.el === 'N' && a.h === 2; })) return 'amine1';
    if (has(function (a) { return a.el === 'N' && a.h === 1; })) return 'amine2';
    if (has(function (a) { return a.el === 'N'; })) return 'amine3';
    if (has(function (a, k) { return kindOf(g, k) === 'alcohol'; })) return 'alcohol';
    if (has(function (a) { return a.el === 'O'; })) return 'ether';
    if (has(function (a) { return a.el === 'Br' || a.el === 'Cl'; })) return 'halide';
    return 'arene';
  }

  /* the IR groups the structure must show in the diagnostic region */
  function irGroupsOf(g) {
    var out = [];
    function add(x) { if (out.indexOf(x) < 0) out.push(x); }
    g.atoms.forEach(function (a, k) {
      var kind = kindOf(g, k);
      if (kind === 'acid') add('oh_acid');
      if (kind === 'alcohol') add('oh_alcohol');
      if (kind === 'amine') add(a.h === 2 ? 'nh_amine1' : 'nh_amine2');
      if (kind === 'ald') add('ch_aldehyde');
      if (kind === 'ring') add('ch_sp2');
      if (kind === 'sp3') add('ch_sp3');
      if (a.el === 'C' && isNitrileC(g, k)) add('cn_nitrile');
      if (a.el === 'C' && hasOxo(g, k)) add('co_carbonyl');
    });
    if (g.rings.length) add('cc_arene');
    var order = Object.keys(IR_GROUPS);
    return out.sort(function (x, y) { return order.indexOf(x) - order.indexOf(y); });
  }

  /* ------------------------------------------------------------ IR bands
   * Typical positions for each group, with the bank's own in compound.ir on
   * top. Scored bands carry their group's window.
   */
  function irBands(c, ov) {
    ov = ov || {};
    var g = c.g, bands = [];
    function band(gid, cc, w, d, s) {
      var b = { g: gid, c: cc, w: w, d: d, s: s || 'l' };
      if (gid && IR_GROUPS[gid] && !IR_GROUPS[gid].fingerprint) { b.t = true; b.tol = IR_GROUPS[gid].tol.slice(); }
      bands.push(b);
    }
    var nSp3 = 0;
    g.atoms.forEach(function (a, k) { if (kindOf(g, k) === 'sp3') nSp3 += a.h; });
    var gem = g.atoms.some(function (a, k) {
      return a.el === 'C' && !a.arom && g.adj[k].filter(function (x) { return g.atoms[x.j].el === 'C' && g.atoms[x.j].h === 3; }).length >= 2;
    });
    if (nSp3) {
      var dch = Math.min(0.86, 0.36 + 0.045 * nSp3);
      band('ch_sp3', ov.ch || 2962, 30, dch);
      band(null, 2932, 30, dch * 0.82);
      band(null, 2874, 28, dch * 0.6);
      band(null, 1465, 26, 0.42);
      band(null, gem ? 1385 : 1378, 20, 0.34);
      if (gem) band(null, 1366, 18, 0.32);
    }
    var cls = c.cls;
    if (c.irGroups.indexOf('ch_sp2') >= 0) {
      band('ch_sp2', 3035, 24, 0.3);
      /* the stronger ring band is scored; its partner is drawn weaker */
      band('cc_arene', ov.ring || 1605, 16, 0.5);
      band(null, ov.ring2 || 1510, 16, 0.2);
      band(null, ov.oop || 820, 24, 0.78);
    }
    if (c.irGroups.indexOf('ch_aldehyde') >= 0) {
      band('ch_aldehyde', ov.cho || 2820, 26, 0.38);
      band(null, (ov.cho || 2820) - 100, 24, 0.36);
    }
    if (c.irGroups.indexOf('co_carbonyl') >= 0) {
      var co = ov.co || { ketone: 1715, aldehyde: 1728, ester: 1740, acid: 1710 }[cls] || 1715;
      band('co_carbonyl', co, cls === 'acid' ? 30 : 24, 0.92);
    }
    if (cls === 'ketone') { band(null, 1360, 24, 0.42); band(null, 1170, 30, 0.38); }
    if (cls === 'aldehyde') band(null, 1390, 22, 0.3);
    if (cls === 'ester' || c.hasEsterO) { band('co_single', ov.co1 || 1240, 38, 0.86); band(null, 1050, 40, 0.58); }
    if (cls === 'acid') {
      band('oh_acid', ov.oh || 3000, 700, 0.62, 'g');
      band('co_single', ov.co1 || 1290, 38, 0.62);
      band(null, 1415, 26, 0.4);
      band(null, 935, 60, 0.45);
    }
    if (cls === 'alcohol') {
      band('oh_alcohol', ov.oh || 3340, 280, 0.78, 'g');
      band('co_single', ov.co1 || 1050, 40, 0.8);
    }
    if (cls === 'ether') band('co_single', ov.co1 || 1120, 40, 0.88);
    if (cls === 'amine1') {
      band('nh_amine1', ov.nh || 3370, 50, 0.35);
      band(null, (ov.nh || 3370) - 80, 50, 0.3);
      band(null, 1610, 40, 0.3);
      band(null, 1070, 36, 0.34);
      band(null, 810, 70, 0.42);
    }
    if (cls === 'amine2') { band('nh_amine2', ov.nh || 3290, 50, 0.2); band(null, 1140, 34, 0.44); band(null, 730, 70, 0.44); }
    if (cls === 'amine3') band(null, 1040, 34, 0.4);
    if (c.irGroups.indexOf('cn_nitrile') >= 0) band('cn_nitrile', ov.cn || 2250, 14, 0.55);
    if (cls === 'halide') { band(null, 1250, 22, 0.5); band(null, 640, 26, 0.55); band(null, 560, 26, 0.5); }
    (ov.extra || []).forEach(function (e) { band(null, e[0], 36, e[1]); });
    return bands;
  }

  /* ---------------------------------------- what the IR is read for */

  /* the bonds of BONDS that a structure shows, left to right along the axis */
  function bondsOf(irGroups) {
    var has = function (x) { return irGroups.indexOf(x) >= 0; }, out = [];
    if (has('oh_alcohol')) out.push('oh');
    if (has('nh_amine1') || has('nh_amine2')) out.push('nh');
    if (has('cn_nitrile')) out.push('cn');
    if (has('co_carbonyl')) out.push('co');
    if (has('oh_acid')) out.push('acid');
    return out;
  }
  function readOf(irGroups) {
    var key = bondsOf(irGroups).join();
    return READS.filter(function (r) { return r.bonds.join() === key; })[0] || null;
  }

  /* -------------------------------------------------------- patterns:
     isolated ethyl, isopropyl and tert-butyl. */
  function patternsOf(c) {
    var g = c.g, out = [], seen = {};
    function setOf(k) { return c.setOfAtom[k]; }
    g.atoms.forEach(function (a, k) {
      if (kindOf(g, k) !== 'sp3') return;
      var hn = hNeighbours(g, k);
      if (a.h === 2 && hn.length === 1 && g.atoms[hn[0]].h === 3 && hNeighbours(g, hn[0]).length === 1) {
        var key = 'ethyl' + setOf(k).letter;
        if (!seen[key]) {
          seen[key] = true;
          out.push({ id: 'ethyl', name: setOf(k).atoms.length > 1 ? 'two equivalent isolated ethyl groups' : 'isolated ethyl group',
                     sets: [setOf(hn[0]), setOf(k)] });
        }
      }
      if (a.h === 1 && hn.length === 2 && hn.every(function (j) { return g.atoms[j].h === 3 && hNeighbours(g, j).length === 1; })) {
        var key2 = 'iso' + setOf(k).letter;
        if (!seen[key2]) { seen[key2] = true; out.push({ id: 'isopropyl', name: 'isopropyl group', sets: [setOf(hn[0]), setOf(k)] }); }
      }
      if (a.h === 0) return;
    });
    g.atoms.forEach(function (a, k) {
      if (a.el !== 'C' || a.h !== 0 || a.arom) return;
      var me = g.adj[k].filter(function (x) { return g.atoms[x.j].el === 'C' && g.atoms[x.j].h === 3 && hNeighbours(g, x.j).length === 0; });
      if (me.length === 3) {
        var key3 = 'tbu' + setOf(me[0].j).letter;
        if (!seen[key3]) { seen[key3] = true; out.push({ id: 'tbutyl', name: 'tert-butyl group', sets: [setOf(me[0].j)] }); }
      }
    });
    return out;
  }

  function patternText(p) {
    return p.name + ': ' + p.sets.map(function (s) { return s.nH + 'H ' + s.mult; }).join(' + ');
  }

  /* ------------------------------------------- how wide a signal is drawn */

  function pascal(n) {
    var row = [1];
    for (var k = 0; k < n; k++) {
      var next = [1];
      for (var i = 1; i < row.length; i++) next.push(row[i - 1] + row[i]);
      next.push(1);
      row = next;
    }
    return row;
  }
  /* half the width of a signal, in ppm: its lines, except the outermost ones
     that are too small to see (under 3% of the tallest), and its own width */
  function halfWidth(s) {
    var row = pascal(s.n), top = Math.max.apply(null, row), first = 0;
    while (row[first] / top < 0.03) first++;
    return (s.n / 2 - first) * J / FIELD + (s.labile ? (s.kind === 'acid' ? 0.2 : 0.08) : 0.015);
  }
  /* pairs of neighbouring signals with less than `gap` ppm between them */
  function overlaps(signals, gap) {
    var iv = signals.map(function (s) { var h = halfWidth(s); return [s.d - h, s.d + h, s.num]; })
                    .sort(function (a, b) { return a[0] - b[0]; });
    var out = [];
    for (var i = 0; i + 1 < iv.length; i++) if (iv[i + 1][0] - iv[i][1] < gap - 1e-9) out.push([iv[i][2], iv[i + 1][2]]);
    return out;
  }

  /* ------------------------------------------------- integration values

     What a spectrometer prints under each signal: its measured area, in
     arbitrary units, as in the NMR intro. One scale for the whole spectrum
     and a little error on every signal, up to 3%; an O–H or N–H, which
     exchanges, reads 3 to 7% low. So nobody can read the H straight off:
     divide by the smallest, round, scale to the formula. The values are drawn
     again until that works for certain (each ratio within 0.2 of its whole or
     half, each area within a quarter of an H of its count) and until they are
     neither exact nor, by chance, the H themselves. */
  function areasOf(c) {
    var seed = 2166136261;
    for (var i = 0; i < c.id.length; i++) { seed ^= c.id.charCodeAt(i); seed = Math.imul(seed, 16777619); }
    var r = rng(seed >>> 0), h = c.signals.map(function (s) { return s.nH; }), min = Math.min.apply(null, h);
    for (var t = 0; t < 4000; t++) {
      var unit = (2.4 + r() * 7.4) / min;
      var a = c.signals.map(function (s) {
        var e = s.labile ? -0.03 - 0.04 * r() : (r() < 0.5 ? -1 : 1) * (0.004 + 0.026 * r());
        return Math.round(s.nH * unit * (1 + e) * 100) / 100;
      });
      if (areasWork(h, a)) return a;
    }
    throw new Error('Model: no integration values for ' + c.id);
  }
  function areasWork(h, a) {
    var sum = 0, H = 0, min = Math.min.apply(null, h), low = Math.min.apply(null, a);
    a.forEach(function (x, k) { sum += x; H += h[k]; });
    var each = sum / H;
    if (each > 0.8 && each < 1.25) return false;
    if (h.some(function (x, k) { return Math.abs(a[k] / each - x) > 0.25 || Math.abs(a[k] / low - x / min) > 0.2; })) return false;
    return h.length === 1 || h.some(function (x, k) { return Math.abs(a[k] / low - x / min) >= 0.02; });
  }

  /* -------------------------------------------------------------- build */

  function build(def) {
    var g = Mol.parse(def.smiles);
    var cls = Mol.classes(g), pos = Mol.layout(g);
    var c = { id: def.id, name: def.name, smiles: def.smiles, def: def, g: g, cls: null, pos: pos };
    c.formula = Mol.formula(g);
    c.formulaPlain = Mol.formulaPlain(g);
    c.hdi = Mol.hdi(g);
    c.H = Mol.counts(g).H;

    /* kinds of protons, in the order their first atom appears */
    var order = [], members = {};
    g.atoms.forEach(function (a, k) {
      if (!a.h) return;
      if (!members[cls[k]]) { members[cls[k]] = []; order.push(cls[k]); }
      members[cls[k]].push(k);
    });
    c.sets = order.map(function (id, n) {
      var atoms = members[id], k = atoms[0], kind = kindOf(g, k);
      var s = {
        atoms: atoms, kind: kind, labile: kind === 'acid' || kind === 'alcohol' || kind === 'amine',
        label: Mol.label(g, k), h: g.atoms[k].h, nH: g.atoms[k].h * atoms.length,
        d: def.d ? def.d[n] : null, r: regionOf(g, k, kind)
      };
      s.n = splitCount(g, cls, k);
      s.mult = MULTIPLICITY[s.n] || (s.n + 1) + ' lines';
      s.zone = ZONE_OF[s.r];
      return s;
    });
    /* letters run left to right across the drawing, then top to bottom */
    var drawOrder = c.sets.slice().sort(function (x, y) {
      var px = Math.min.apply(null, x.atoms.map(function (k) { return pos[k].x; }));
      var py = Math.min.apply(null, y.atoms.map(function (k) { return pos[k].x; }));
      if (Math.abs(px - py) > 1e-6) return px - py;
      return pos[y.atoms[0]].y - pos[x.atoms[0]].y;
    });
    drawOrder.forEach(function (s, n) { s.letter = LETTERS.charAt(n); });
    c.setOfAtom = {};
    c.sets.forEach(function (s) {
      s.env = envText(g, s);
      s.atoms.forEach(function (k) { c.setOfAtom[k] = s; });
    });
    /* signal order: downfield first, numbered 1, 2, 3 ... */
    c.signals = c.sets.slice().sort(function (x, y) { return y.d - x.d; });
    c.signals.forEach(function (s, n) { s.num = n + 1; });
    areasOf(c).forEach(function (a, n) { c.signals[n].area = a; });
    c.areaPerH = c.signals.reduce(function (t, s) { return t + s.area; }, 0) / c.H;

    c.cls = classOf(g);
    c.hasEsterO = g.atoms.some(function (a, k) { return oxygenKind(g, k) === 'ester'; });
    c.irGroups = irGroupsOf(g);
    c.read = readOf(c.irGroups);
    c.clear = !overlaps(c.signals.map(function (s) { return Object.assign({ set: s }, s); }), GAP).length;
    c.bands = irBands(c, def.ir);
    c.patterns = patternsOf(c);
    c.tiles = Mol.tiles(g);
    c.key = Mol.key(g);
    c.worked = !!def.worked;

    /* the drawing for structures.js: ring bonds drawn single under the circle */
    c.mol = {
      id: c.id, name: c.name,
      atoms: g.atoms.map(function (a, k) {
        return { x: pos[k].x, y: pos[k].y, t: Mol.label(g, k), h: a.h, s: c.setOfAtom[k] ? c.setOfAtom[k].letter : null };
      }),
      bonds: g.bonds.map(function (b) {
        var ring = g.atoms[b[0]].arom && g.atoms[b[1]].arom;
        return [b[0], b[1], ring ? 1 : b[2]];
      }),
      rings: g.rings
    };
    return c;
  }

  function get(id) { return cache[id] || (cache[id] = build(byId(id))); }
  function all() { return COMPOUNDS.map(function (d) { return get(d.id); }); }

  /* compounds sharing a molecular formula with c, c first */
  function isomers(c) {
    return [c].concat(all().filter(function (x) { return x.id !== c.id && x.formulaPlain === c.formulaPlain; }));
  }

  /* ------------------------------------------------- comparing compounds */

  function signature(c) {
    return c.sets.map(function (s) { return s.nH + '|' + s.n + '|' + (s.zone || s.r); }).sort().join(',');
  }

  /* only what a student is asked to read: which bonds the IR shows */
  function irDiffers(a, b) { return a.read !== b.read; }
  function nmrDiffers(a, b) { return signature(a) !== signature(b); }

  /* how alike two NMR spectra look: the number of signals, the H in each, the
     splitting and where they sit */
  function similarity(a, b) {
    function shared(f) {
      var pool = b.sets.map(f), n = 0;
      a.sets.forEach(function (s) { var k = pool.indexOf(f(s)); if (k >= 0) { n++; pool.splice(k, 1); } });
      return n;
    }
    return (a.sets.length === b.sets.length ? 3 : 0) + 2 * shared(function (s) { return s.nH + '|' + s.n; }) +
           shared(function (s) { return s.nH; }) + shared(function (s) { return s.zone || s.r; });
  }

  /* a signal is named by where it sits, to the nearest 0.1 on the axis */
  function near(s) { return 'near ' + (Math.round(s.d * 10 + 1e-6) / 10).toFixed(1); }

  /* where a kind of proton sits, in words: "between 3 and 5: C–H on ..." */
  function zoneText(s) {
    var z = s.zone && ZONES[s.zone];
    if (!z) return s.kind === 'amine' ? 'an N–H can sit almost anywhere from 1 to 5' : 'an O–H can sit almost anywhere from 1 to 5';
    return zoneName(s.zone) + ': ' + z.what;
  }
  function zoneName(id) { var t = ZONES[id].show; return t.indexOf('below') === 0 ? t : 'between ' + t.replace(' to ', ' and '); }

  /* The first NMR evidence against `dec` in the spectrum of `ans`, in the
     order a student checks: number of signals, H in each, multiplicity,
     chemical shift. */
  function nmrReason(ans, dec) {
    var A = ans.signals, D = dec.sets.slice().sort(function (x, y) { return y.nH - x.nH; });
    var name = lower(dec.name);
    if (A.length !== D.length) {
      return 'Number of signals: ' + name + ' has ' + D.length + (D.length === 1 ? ' kind of proton' : ' kinds of protons') +
             ', so it would give ' + D.length + (D.length === 1 ? ' signal' : ' signals') + '. This spectrum has ' + A.length + '.';
    }
    var hA = A.map(function (s) { return s.nH; }).sort(function (x, y) { return x - y; });
    var hD = D.map(function (s) { return s.nH; }).sort(function (x, y) { return x - y; });
    if (hA.join() !== hD.join()) {
      return 'Integration: this spectrum’s signals stand for ' + hA.join(', ') + ' H (smallest to largest). ' + name +
             ' would give ' + hD.join(', ') + ' H, from its kinds of protons.';
    }
    var pool = D.slice(), unmatched = [];
    A.forEach(function (s) {
      for (var k = 0; k < pool.length; k++) {
        if (pool[k].nH === s.nH && pool[k].n === s.n) { pool.splice(k, 1); return; }
      }
      unmatched.push(s);
    });
    if (unmatched.length) {
      var u = unmatched[0], other = pool.filter(function (x) { return x.nH === u.nH; })[0];
      if (other) {
        return 'Multiplicity: the ' + u.nH + 'H signal ' + near(u) + ' is a ' + u.mult + '. In ' + name + ', ' + other.env +
               ' would give a ' + other.mult + ': ' + (other.labile ? 'it is labile, so it is not split'
               : other.kind === 'ald' ? 'an aldehyde H is a singlet' : neighbourPhrase(other.n)) + '.';
      }
    }
    var left = D.slice();
    for (var m = 0; m < A.length; m++) {
      var s = A[m];
      var same = left.filter(function (x) { return x.nH === s.nH && x.n === s.n; });
      var hit = same.filter(function (x) { return (x.zone || x.r) === (s.zone || s.r); })[0];
      if (hit) { left.splice(left.indexOf(hit), 1); continue; }
      var twin = same[0];
      if (!twin || !s.zone || !twin.zone) continue;
      return 'Chemical shift: the ' + s.nH + 'H ' + s.mult + ' ' + near(s) + ' is ' + zoneText(s) + '. In ' + name +
             ' it would come from ' + twin.env + ', ' + zoneName(twin.zone) + '.';
    }
    return null;
  }

  function neighbourPhrase(n) {
    return n === 0 ? 'no neighbouring H' : n === 1 ? '1 neighbouring H' : n + ' neighbouring H';
  }

  /* what the IR says against `dec`, or null when the IR cannot tell them apart */
  function irReason(ans, dec) {
    var A = bondsOf(ans.irGroups), D = bondsOf(dec.irGroups);
    var extra = A.filter(function (x) { return D.indexOf(x) < 0; });
    var missing = D.filter(function (x) { return A.indexOf(x) < 0; });
    if (extra.length) return 'IR: this spectrum shows ' + BONDS[extra[0]].name + ' (' + BONDS[extra[0]].look + '), and ' + lower(dec.name) + ' has none.';
    if (missing.length) return 'IR: ' + lower(dec.name) + ' would show ' + BONDS[missing[0]].name + ' (' + BONDS[missing[0]].look + '), and this spectrum has none.';
    return null;
  }

  function verdict(ans, dec) {
    return { ir: irReason(ans, dec), nmr: nmrReason(ans, dec) };
  }

  /* -------------------------------------------------- case-file questions */

  /* a name inside a sentence: 2-Methylpropanal, but "in 2-methylpropanal" */
  function lower(name) { return name.replace(/(^|-|\()([A-Z])(?=[a-z])/g, function (m, a, b) { return a + b.toLowerCase(); }); }

  function shuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* what the formula adds to the IR: the atoms the IR does not show */
  function formulaClue(c) {
    var n = Mol.counts(c.g), nCO = 0;
    c.g.atoms.forEach(function (a, k) { if (Mol.isOxoO(c.g, k)) nCO++; });
    var ring = c.g.rings.length ? ' An HDI of ' + c.hdi + ' and the pair of bands near 1600 and 1500 say there is a benzene ring.' : '';
    if (c.read.id === 'co') {
      return (n.O > nCO ? ' The formula has more O than that, and it is not an O–H, so it sits between two carbons.' : '') + ring;
    }
    if (c.read.id === 'none') {
      if (n.O) return ' The formula has an O that the IR does not show, so it sits between two carbons.' + ring;
      if (n.N) return ' The formula has an N with no N–H and no C≡N, so the N is bonded to three carbons.';
      if (n.Br || n.Cl) return ' The Br is in the formula; the part of the IR you read does not show it.';
      return ring;
    }
    return ring;
  }

  /* what the case file keeps from the IR */
  function readLine(c) {
    var n = Mol.counts(c.g), nCO = 0;
    c.g.atoms.forEach(function (a, k) { if (Mol.isOxoO(c.g, k)) nCO++; });
    var t = { oh: 'an O–H', nh: 'an N–H', cn: 'a C≡N', co: 'a carbonyl, no O–H', cooh: 'a carbonyl and an O–H', none: 'no O–H, N–H, C=O or C≡N' }[c.read.id];
    if (c.read.id === 'co' && n.O > nCO) t += '; another O between carbons';
    if (c.read.id === 'none' && n.O) t += '; the O is between carbons';
    if (c.read.id === 'none' && n.N) t += '; the N is on three carbons';
    if (c.g.rings.length) t += '; a benzene ring';
    return t;
  }

  /* Q: what does the IR show? The same six choices every time, read left to
     right along the axis; each wrong one says which band is or is not there. */
  function readQuestion(c) {
    var A = c.read.bonds;
    function lookOf(b) { return b !== 'nh' ? BONDS[b].look : c.cls === 'amine1' ? 'two small spikes near 3300' : 'one small spike near 3300'; }
    function sentence(list) { return list.map(function (b) { return lookOf(b) + ', ' + BONDS[b].name; }).join(', and '); }
    return {
      kind: 'read', prompt: 'What does the IR show?',
      options: READS.map(function (o) {
        var why;
        if (o.id === c.read.id) {
          why = A.length ? 'Yes: ' + sentence(A) + '.' : 'Yes: nothing broad or spiky near 3300, nothing near 2250 and nothing strong near 1700.';
          if (o.id === 'cooh') why += ' Together they are a carboxylic acid.';
          why += formulaClue(c);
        } else {
          var extra = o.bonds.filter(function (b) { return A.indexOf(b) < 0; });
          var missed = A.filter(function (b) { return o.bonds.indexOf(b) < 0; });
          var parts = [];
          if (extra.length) parts.push(BONDS[extra[0]].name.charAt(0).toUpperCase() + BONDS[extra[0]].name.slice(1) + ' would be ' + BONDS[extra[0]].look + ', and this spectrum has none.');
          if (missed.length) parts.push('Look again: there ' + (missed[0] === 'nh' && c.cls === 'amine1' ? 'are ' : 'is ') + lookOf(missed[0]) + '.');
          why = parts.join(' ');
          if (o.id === 'oh' && c.read.id === 'cooh') why = 'There is an O–H, but look again near 1700: there is also a strong, sharp band, a carbonyl.';
        }
        return { id: o.id, text: o.text, right: o.id === c.read.id, why: why };
      })
    };
  }

  /* Q: how many H does each signal stand for? (signals in number order)
     Every wrong choice but one adds up to the H of the formula, so only the
     areas can reject it: two signals exchanged, or one H given to the wrong
     signal. The other is the simplest ratio, left unscaled, where the formula
     holds a multiple of it. */
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function ratioText(list) { return list.map(function (x) { return String(+x.toFixed(1)); }).join(' : '); }
  function likelyH(h) { return h <= 4 || h === 6 || h === 9; }
  function hSlips(right, rand) {
    var seen = {}, out = [];
    seen[right.join()] = true;
    function add(list) {
      if (seen[list.join()] || list.some(function (h) { return h < 1; })) return;
      seen[list.join()] = true;
      var off = list.filter(function (h, k) { return h !== right[k]; }).length;
      var moved = list.reduce(function (t, h, k) { return t + Math.abs(h - right[k]); }, 0);
      /* closest first; a count no group could give (7H, 11H) last */
      out.push({ list: list, score: moved + off * 0.5 + list.filter(function (h, k) { return h !== right[k] && !likelyH(h); }).length * 3 + rand() });
    }
    for (var i = 0; i < right.length; i++) {
      for (var j = 0; j < right.length; j++) {
        if (i === j) continue;
        var x = right.slice(), t = x[i]; x[i] = x[j]; x[j] = t; add(x);
        [1, 2].forEach(function (d) { var y = right.slice(); y[i] -= d; y[j] += d; add(y); });
      }
    }
    return out.sort(function (a, b) { return a.score - b.score; }).map(function (o) { return o.list; });
  }
  function hQuestion(ans, rand) {
    var sig = ans.signals, right = sig.map(function (s) { return s.nH; }), one = right.length === 1;
    var min = Math.min.apply(null, right), low = Math.min.apply(null, sig.map(function (s) { return s.area; }));
    var ratio = right.map(function (h) { return h / min; });
    var opts = [{ list: right, slip: null }];
    if (one) {
      [sig[0].h, 1, 2 * sig[0].h, sig[0].atoms.length, right[0] / 2, right[0] - 1].forEach(function (h) {
        if (opts.length < 4 && h % 1 === 0 && !opts.some(function (o) { return o.list[0] === h; })) opts.push({ list: [h], slip: 'one' });
      });
    } else {
      var g = right.reduce(gcd);
      if (g > 1) opts.push({ list: right.map(function (h) { return h / g; }), slip: 'unscaled', times: g });
      hSlips(right, rand).slice(0, 4 - opts.length).forEach(function (l) { opts.push({ list: l, slip: 'match' }); });
    }
    function sum(l) { return l.reduce(function (a, b) { return a + b; }, 0); }
    /* the first signal whose area does not fit the choice, and what it does fit */
    function misfit(list) {
      var k = 0;
      list.forEach(function (h, i) { if (Math.abs(h - right[i]) / right[i] > Math.abs(list[k] - right[k]) / right[k]) k = i; });
      var s = sig[k], each = ans.areaPerH.toFixed(1);
      return 'Those add up to ' + ans.H + ', but check them against the areas. ' + ans.H + ' H share the total, so one H is worth about ' + each +
             ': the signal ' + near(s) + ', area ' + s.area.toFixed(2) + ', is ' + s.nH + 'H, not ' + list[k] + 'H.';
    }
    var steps = 'Divide each area by the smallest, ' + low.toFixed(2) + ': about ' + ratioText(ratio) + '. ' +
      (ratio.join() === right.join() ? 'That already adds up to the ' + ans.H + ' H of ' + ans.formula + '.'
        : 'That adds up to ' + +sum(ratio).toFixed(1) + ' and ' + ans.formula + ' has ' + ans.H + ' H, so multiply by ' + min + ': ' + right.join(' : ') + '.');
    return {
      kind: 'hcount', prompt: one ? 'There is one signal. How many H does it stand for?' : 'How many H does each signal stand for, left to right?',
      options: shuffle(opts, rand).map(function (o) {
        var why;
        if (one) why = o.slip ? 'One signal has to stand for every H in the formula, and ' + ans.formula + ' has ' + ans.H + '.' : 'Yes: one signal, so all ' + ans.H + ' H of ' + ans.formula + ' are equivalent.';
        else if (!o.slip) why = 'Yes. ' + steps;
        else if (o.slip === 'unscaled') why = 'That is the ratio, but it adds up to ' + sum(o.list) + ' H and ' + ans.formula + ' has ' + ans.H + '. Scale it up to the formula.';
        else why = misfit(o.list);
        return { id: o.list.join('-'), text: o.list.map(function (h) { return h + 'H'; }).join(', '), right: !o.slip, slip: o.slip, why: why };
      })
    };
  }

  var PATTERN_OPTS = [['ethyl', 'an isolated ethyl group (3H triplet + 2H quartet)'],
                      ['isopropyl', 'an isopropyl group (6H doublet + 1H septet)'],
                      ['tbutyl', 'a tert-butyl group (9H singlet)'],
                      ['none', 'none of these three']];

  function patternQuestion(ans) {
    var present = ans.patterns.map(function (p) { return p.id; });
    var name = { ethyl: 'isolated ethyl group', isopropyl: 'isopropyl group', tbutyl: 'tert-butyl group' };
    return {
      kind: 'pattern', prompt: 'Which of these patterns is in the NMR spectrum?',
      options: PATTERN_OPTS.map(function (p) {
        var right = p[0] === 'none' ? !present.length : present.indexOf(p[0]) >= 0;
        var why;
        if (right) why = p[0] === 'none' ? 'Yes: none of the three patterns is here, so read each signal on its own.'
                                          : 'Yes: ' + patternText(ans.patterns[present.indexOf(p[0])]) + '.';
        else if (p[0] === 'none') why = 'Look again: ' + patternText(ans.patterns[0]) + '.';
        else why = 'An ' + name[p[0]] + ' would give ' + p[1].replace(/^an? [^(]*\(/, '').replace(/\)$/, '') + '. ' +
                   (present.length ? 'This spectrum has ' + patternText(ans.patterns[0]) + '.' : 'This spectrum has none of the three.');
        return { id: p[0], text: p[1], right: right, why: why };
      })
    };
  }

  /* ------------------------------------------------------- the term check */

  /* the meaning of a word, a key term or a rival */
  function meaning(name) {
    for (var lv = 1; lv <= 4; lv++) for (var k = 0; k < TERMS[lv].length; k++) if (TERMS[lv][k][0] === name) return TERMS[lv][k][1];
    if (!RIVALS[name]) throw new Error('Model: no meaning for ' + name);
    return RIVALS[name];
  }
  /* two of the level's terms and one from an earlier level (at Level 1, a
     third of its own), each beside three words it could be mixed up with */
  function termRounds(lv, rand) {
    var own = shuffle(TERMS[lv], rand), earlier = [];
    for (var k = 1; k < lv; k++) earlier = earlier.concat(TERMS[k]);
    return own.slice(0, 2).concat([lv === 1 ? own[2] : pick(earlier, rand)]).map(function (t) {
      return { name: t[0], means: t[1], opts: shuffle([t[0]].concat(shuffle(t[2], rand).slice(0, 3)), rand) };
    });
  }

  /* --------------------------------------------------- pieces, per signal */

  /* a wrong place for a group, always in a different shift range: first where another
     signal of the same compound sits, then what the formula has, then a plain
     carbon */
  function placeSlip(c, s) {
    var other = c.signals.filter(function (x) { return x.kind === 'sp3' && x.r !== s.r && x.zone !== s.zone; })[0];
    if (other) return other.r;
    if (s.zone !== 'plain') return 'alkyl';
    var n = Mol.counts(c.g);
    return n.O ? (c.read.bonds.indexOf('co') >= 0 ? 'carbonyl' : 'oxygen') : n.Br ? 'halide' : n.N ? (c.read.id === 'cn' ? 'nitrile' : 'nitrogen') : 'benzylic';
  }

  function groupText(label, count) {
    if (count === 1) return 'a ' + label;
    return COUNT[count] + ' ' + label;
  }

  function nbText(n) { return n + ' neighbouring H'; }
  function pieceText(p) {
    if (p.kind === 'ald') return 'an aldehyde H (–CHO), ' + nbText(p.n);
    if (p.kind === 'ring') return groupText('ring H', p.count) + ', ' + nbText(p.n) + ', on the ring';
    return groupText(p.label, p.count) + ', ' + nbText(p.n) + ', ' + placeText(p.r);
  }

  /* Four choices for the piece a signal gives, two by two: the right number
     of neighbours or the number of peaks read as neighbours, in the right
     place or another. Each value is written twice, so no choice stands out:
     both readings, the splitting and the chemical shift, are needed. */
  function pieceQuestion(c, s, rand) {
    var right = { kind: s.kind, label: s.label, count: s.atoms.length, n: s.n, r: s.r };
    var where = s.kind === 'sp3' ? { r: placeSlip(c, s) }
              : { kind: s.kind === 'ald' ? 'ring' : 'ald', r: s.kind === 'ald' ? 'aromatic' : 'aldehyde' };
    var peaks = 'a ' + s.mult + ' has ' + (s.n + 1) + (s.n ? ' peaks' : ' peak') + ', so ' + neighbourPhrase(s.n);
    function group(p) { return p.kind === 'ald' ? 'an aldehyde H' : p.kind === 'ring' ? 'H on a benzene ring' : 'a group ' + placeText(p.r); }
    var sits = near(s) + ' is ' + zoneName(s.zone) + ', which fits ' + group(right) + ', not ' + group(Object.assign({}, right, where));
    var opts = [
      { p: right, slip: null, why: 'Yes: ' + s.nH + 'H, ' + peaks + '. It sits ' + near(s) + ', ' + zoneText(s) + '.' + (s.zone === 'next' ? ' Here that is ' + placeText(s.r).replace('on ', '') + '.' : '') },
      { p: Object.assign({}, right, { n: s.n + 1 }), slip: 'n', why: 'Count the peaks again: ' + peaks + '.' },
      { p: Object.assign({}, right, where), slip: 'place', why: 'Read the chemical shift again: ' + sits + '.' },
      { p: Object.assign({}, right, where, { n: s.n + 1 }), slip: 'both', why: 'Both readings are off: ' + peaks + '; ' + sits + '.' }
    ];
    return {
      kind: 'piece', signal: s.num, set: s.letter,
      prompt: 'The signal ' + near(s) + ': which piece is it?',
      options: shuffle(opts, rand).map(function (o) {
        return { id: pieceText(o.p), text: pieceText(o.p), piece: o.p, right: !o.slip, slip: o.slip, why: o.why };
      })
    };
  }

  /* --------------------------------------------- Level 4: assembled guesses */

  /* what is wrong with a row of tiles, in words; null when it is the answer */
  function assemblyReason(ans, row) {
    var built = Mol.fromTiles(row);
    if (built.error === 'empty') return { text: 'Put the pieces in the row first.' };
    if (built.error === 'end-inside') return { text: Mol.TILES[row[built.at]].text + ' has only one open bond, so it can only go at an end of the row.' };
    if (built.error === 'open-end') return { text: Mol.TILES[row[built.at]].text + ' has two open bonds, so it cannot end the row: something must go on both sides.' };
    var g = built.g, f = Mol.formula(g);
    if (Mol.key(g) === ans.key) return null;
    if (f !== ans.formula) {
      return { text: 'Your structure is ' + f + ', but the formula is ' + ans.formula + '. Use every atom of the formula, and only those: check the pieces left over.', formula: f };
    }
    var guess = guessCompound(g);
    var why = nmrReason(ans, guess) || irReason(ans, guess);
    return { text: 'Your structure has the right formula, but it does not fit the spectrum. ' + (why || 'Compare it with the spectrum signal by signal.'), formula: f };
  }

  /* a compound object for any graph, with shifts estimated (for feedback) */
  function guessCompound(g) {
    var key = Mol.key(g);
    var known = all().filter(function (x) { return x.key === key; })[0];
    if (known) return known;
    var cls = Mol.classes(g), sets = [], members = {}, order = [];
    g.atoms.forEach(function (a, k) {
      if (!a.h) return;
      if (!members[cls[k]]) { members[cls[k]] = []; order.push(cls[k]); }
      members[cls[k]].push(k);
    });
    order.forEach(function (id) {
      var atoms = members[id], k = atoms[0], kind = kindOf(g, k);
      var s = { atoms: atoms, kind: kind, labile: kind === 'acid' || kind === 'alcohol' || kind === 'amine',
                label: Mol.label(g, k), h: g.atoms[k].h, nH: g.atoms[k].h * atoms.length, r: regionOf(g, k, kind) };
      s.n = splitCount(g, cls, k);
      s.mult = MULTIPLICITY[s.n] || (s.n + 1) + ' lines';
      s.zone = ZONE_OF[s.r];
      s.d = null;
      s.env = envText(g, s);
      sets.push(s);
    });
    var c = { name: 'your structure', g: g, sets: sets, key: key };
    c.cls = classOf(g);
    c.irGroups = irGroupsOf(g);
    c.read = readOf(c.irGroups);
    c.bands = [];
    return c;
  }

  /* ----------------------------------------------------------------- the draw
   * Ten problems: Level 1 two (named), Level 2 three, Level 3 three, Level 4
   * two. Every answer is new; no two problems in a row share a formula; a
   * level mixes families; every Level 2 and 3 problem has a wrong option the
   * IR cannot reject (only the NMR can); Level 4 answers split into pieces.
   * A compound whose signals would touch on the drawing is only ever a wrong
   * option.
   * Then one Which spectrum? pair for each of Levels 2 to 4. */
  var FAM = { alcohol: 'O', ether: 'O', ketone: 'CO', aldehyde: 'CO', acid: 'COO', ester: 'COO',
              amine1: 'N', amine2: 'N', amine3: 'N', nitrile: 'CN', halide: 'X', arene: 'Ar' };
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function pick(a, r) { return a[Math.floor(r() * a.length)]; }
  function plan(seed) {
    var r = rng(seed), bank = all().filter(function (c) { return !c.worked && c.clear; });
    function twins(c) { return isomers(c).slice(1).filter(function (x) { return !irDiffers(c, x); }); }
    function ok2(c) { return isomers(c).length >= 3 && twins(c).length > 0; }
    function ok3(c) { return isomers(c).length >= 4 && twins(c).length > 0; }
    function ok4(c) { return !!c.tiles && c.signals.length >= 2 && c.tiles.length >= 3; }
    var used = {}, seq = [];
    function choose(pool, n, avoidFam) {
      var out = [], fams = {};
      shuffle(pool, r).forEach(function (c) {
        if (out.length >= n || used[c.id]) return;
        var last = seq[seq.length - 1];
        if (last && last.formulaPlain === c.formulaPlain) return;
        if (out.some(function (x) { return x.formulaPlain === c.formulaPlain; })) return;
        if (avoidFam && fams[FAM[c.cls]]) return;
        out.push(c); used[c.id] = true; fams[FAM[c.cls]] = true; seq.push(c);
      });
      if (out.length < n && avoidFam) return out.concat(choose(pool, n - out.length, false));
      return out;
    }
    /* wrong options that look most like the answer: the closest one the IR
       cannot reject (so the NMR must), the closest one it can (so the IR
       matters), then the closest of the rest */
    function wrongsFor(c, n) {
      var list = shuffle(isomers(c).slice(1), r).sort(function (x, y) { return similarity(c, y) - similarity(c, x); });
      var w = [twins(c).sort(function (x, y) { return list.indexOf(x) - list.indexOf(y); })[0]];
      var other = list.filter(function (x) { return irDiffers(c, x); })[0];
      if (other) w.push(other);
      return w.concat(list.filter(function (x) { return w.indexOf(x) < 0; })).slice(0, n).map(function (x) { return x.id; });
    }
    var showcase = bank.filter(function (c) { return c.g.rings.length || c.cls === 'nitrile' || /^amine/.test(c.cls) || c.cls === 'halide'; });
    var plain = bank.filter(function (c) { return showcase.indexOf(c) < 0 && c.signals.length >= 2; });
    var l1 = choose(plain, 1, false).concat(choose(showcase, 1, false));
    var l2 = choose(bank.filter(ok2), 3, true);
    var l3 = choose(bank.filter(ok3), 3, true);
    var l4 = choose(bank.filter(ok4), 2, true);
    var plan = {
      l1: l1.map(function (c) { return { a: c.id }; }),
      l2: l2.map(function (c) { return { a: c.id, w: wrongsFor(c, 2) }; }),
      l3: l3.map(function (c) { return { a: c.id, w: wrongsFor(c, 3) }; }),
      l4: l4.map(function (c) { return { a: c.id }; }),
      cards: {}
    };
    [2, 3, 4].forEach(function (lv) {
      var pool = bank.filter(function (c) {
        return !used[c.id] && isomers(c).slice(1).some(function (y) { return y.clear && nmrDiffers(c, y); });
      });
      var x = pick(pool, r), others = isomers(x).slice(1).filter(function (y) { return y.clear && nmrDiffers(x, y); });
      var y = pick(others, r);
      used[x.id] = true;
      plan.cards[lv] = [x.id, y.id, r() < 0.5 ? 0 : 1];
    });
    return plan;
  }

  return {
    FIELD: FIELD, J: J, get: get, all: all, plan: plan, FAM: FAM, isomers: isomers, byId: byId,
    signature: signature, irDiffers: irDiffers, nmrDiffers: nmrDiffers,
    verdict: verdict, nmrReason: nmrReason, irReason: irReason,
    near: near, zoneText: zoneText, zoneName: zoneName, placeText: placeText, patternText: patternText, neighbourPhrase: neighbourPhrase,
    readQuestion: readQuestion, readLine: readLine, bondsOf: bondsOf, hQuestion: hQuestion, areasWork: areasWork, ratioText: ratioText, similarity: similarity, termRounds: termRounds, meaning: meaning, patternQuestion: patternQuestion, pieceQuestion: pieceQuestion,
    pieceText: pieceText, assemblyReason: assemblyReason, guessCompound: guessCompound, shuffle: shuffle, kindOf: kindOf, lower: lower,
    pascal: pascal, halfWidth: halfWidth, overlaps: overlaps, GAP: GAP
  };
})();

if (typeof module !== 'undefined') module.exports = Model;
