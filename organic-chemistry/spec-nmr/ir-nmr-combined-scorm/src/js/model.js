/* model.js: everything about a compound that the activity shows or asks,
 * worked out from its SMILES (mol.js) and its literature shifts
 * (compounds.js): the kinds of protons and their splitting, Klein's shift
 * estimates, the functional group, the IR band table, the pieces each
 * signal gives, the case-file questions with their wrong answers, and the
 * reasons a wrong compound is wrong. No DOM: the tools load it under Node.
 *
 * Splitting is first order and counted the way Klein teaches it: n
 * neighbouring H give n + 1 peaks; equivalent protons do not split each
 * other; an O–H or N–H is labile, so it neither splits nor is split; an
 * aldehyde H is a singlet and does not split its neighbours (Klein 15.7:
 * that coupling is too small to see).
 */

var Model = (function () {
  'use strict';

  var FIELD = 300, J = 7;                 /* MHz, Hz */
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

  /* the group next door that moves a C–H downfield (Table 15.1 and the starred rows) */
  function effectOf(g, j) {
    var a = g.atoms[j];
    if (a.el === 'C' && hasOxo(g, j)) return 'carbonyl';
    if (a.el === 'C' && isNitrileC(g, j)) return 'nitrile';
    if (a.el === 'N') return 'amine';
    return oxygenKind(g, j);
  }

  /* the region of a kind of proton, from its first atom */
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

  /* Klein's estimate for an sp³ C–H: benchmark plus what each group adds */
  function estimate(g, k) {
    var a = g.atoms[k];
    if (kindOf(g, k) !== 'sp3' || !BENCHMARKS[a.h]) return null;
    var parts = [{ text: BENCHMARKS[a.h].name, v: BENCHMARKS[a.h].v }], ok = true;
    g.adj[k].forEach(function (x) {
      if (!ok) return;
      var j = x.j, b = g.atoms[j], fx = effectOf(g, j);
      if (b.el === 'Br' || b.el === 'Cl' || b.arom) { ok = false; return; }
      if (fx) { parts.push({ text: ADJUSTMENTS[fx].near, v: ADJUSTMENTS[fx].alpha, star: ADJUSTMENTS[fx].star }); return; }
      if (b.el !== 'C') { ok = false; return; }
      g.adj[j].forEach(function (y) {
        if (!ok || y.j === k) return;
        var c = g.atoms[y.j];
        if (c.el === 'Br' || c.el === 'Cl') { ok = false; return; }
        var far = effectOf(g, y.j);
        if (far) parts.push({ text: ADJUSTMENTS[far].far, v: ADJUSTMENTS[far].beta, star: ADJUSTMENTS[far].star });
      });
    });
    if (!ok) return null;
    var sum = parts.reduce(function (t, p) { return t + p.v; }, 0);
    return { parts: parts, value: Math.round(sum * 10) / 10 };
  }

  function estimateText(est) {
    var head = est.parts[0], text = head.text + ' ' + head.v.toFixed(1);
    est.parts.slice(1).forEach(function (p) { text += ' + ' + p.v + ' (' + p.text + (p.star ? ' *' : '') + ')'; });
    if (est.parts.length === 1) text += ' (nothing electronegative nearby)';
    return text + ' ≈ ' + est.value.toFixed(1) + ' ppm';
  }

  /* neighbouring H that split atom k (first order, Klein's rules) */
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
             carbonyl: 'on the C=O', nitrile: 'on the C≡N', alkyl: 'on a plain C',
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
    if (set.r === 'oxygen') return head + ' on the ' + (oxygenKind(g, g.adj[k].filter(function (x) { return g.atoms[x.j].el === 'O'; })[0].j) === 'ester' ? 'ester O' : 'O');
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
   * Group-frequency values (empirical), with the bank's own values in
   * compound.ir on top. Scored bands carry their group's window.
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
      /* the stronger ring band is scored (near 1510 in a para ring, near
         1605 in mesitylene: NIST); its partner is drawn weaker */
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

  /* -------------------------------------------------------- patterns
     Klein Figure 15.18: isolated ethyl, isopropyl and tert-butyl. */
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
      s.est = estimate(g, k);
      s.estFits = !!(s.est && s.d != null && Math.abs(s.est.value - s.d) <= 0.5);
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

    c.cls = classOf(g);
    c.hasEsterO = g.atoms.some(function (a, k) { return oxygenKind(g, k) === 'ester'; });
    c.irGroups = irGroupsOf(g);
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
    return c.sets.map(function (s) { return s.nH + '|' + s.n + '|' + s.r; }).sort().join(',');
  }

  function irDiffers(a, b) { return a.irGroups.join() !== b.irGroups.join(); }
  function nmrDiffers(a, b) { return signature(a) !== signature(b); }

  function at(s) { return 'δ ' + s.d.toFixed(2); }

  /* where a kind of proton would sit, in words */
  function whereText(s) {
    if (s.est && (s.estFits || s.d == null)) return estimateText(s.est);
    var r = REGIONS[s.r];
    return 'the range for ' + r.where + ', ' + rangeText(r) + ' ppm';
  }

  /* The first NMR evidence against `dec` in the spectrum of `ans`, in the
     order a student checks: number of signals, H in each, multiplicity,
     chemical shift. */
  function nmrReason(ans, dec) {
    var A = ans.signals, D = dec.sets.slice().sort(function (x, y) { return y.nH - x.nH; });
    var name = dec.name;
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
        return 'Multiplicity: the ' + u.nH + 'H signal at ' + at(u) + ' is a ' + u.mult + '. In ' + name + ', ' + other.env +
               ' would give a ' + other.mult + ': ' + (other.labile ? 'it is labile, so it is not split'
               : other.kind === 'ald' ? 'an aldehyde H is a singlet' : neighbourPhrase(other.n)) + '.';
      }
    }
    var left = D.slice();
    for (var m = 0; m < A.length; m++) {
      var s = A[m];
      var same = left.filter(function (x) { return x.nH === s.nH && x.n === s.n; });
      var hit = same.filter(function (x) { return x.r === s.r; })[0];
      if (hit) { left.splice(left.indexOf(hit), 1); continue; }
      var twin = same[0];
      if (!twin) continue;
      var rs = REGIONS[s.r];
      return 'Chemical shift: the ' + s.nH + 'H ' + s.mult + ' at ' + at(s) + ' sits in the range for ' + rs.where + ' (' +
             rangeText(rs) + ' ppm). In ' + name + ' it would come from ' + twin.env + ': ' + whereText(twin) + '.';
    }
    return null;
  }

  function neighbourPhrase(n) {
    return n === 0 ? 'no neighbouring H' : n === 1 ? '1 neighbouring H' : n + ' neighbouring H';
  }

  function nearBand(c, gid) {
    var b = c.bands.filter(function (x) { return x.g === gid; })[0];
    return b ? Math.round(b.c) : null;
  }

  /* what the IR says against `dec`, or null when the IR cannot tell them apart */
  function irReason(ans, dec) {
    var extra = ans.irGroups.filter(function (x) { return dec.irGroups.indexOf(x) < 0; });
    var missing = dec.irGroups.filter(function (x) { return ans.irGroups.indexOf(x) < 0; });
    var parts = [];
    if (extra.length) {
      var e = extra[0];
      parts.push('this spectrum has ' + IR_GROUPS[e].label + ' (near ' + nearBand(ans, e) + ' cm⁻¹), which ' + dec.name + ' cannot give');
    }
    if (missing.length) {
      var m = missing[0];
      parts.push(dec.name + ' would show ' + IR_GROUPS[m].label + ' (' + IR_GROUPS[m].range + ' cm⁻¹), and this spectrum has none');
    }
    if (!parts.length) return null;
    var text = parts.join('; ') + '.';
    return 'IR: ' + text.charAt(0).toUpperCase() + text.slice(1);
  }

  function verdict(ans, dec) {
    return { ir: irReason(ans, dec), nmr: nmrReason(ans, dec) };
  }

  /* -------------------------------------------------- case-file questions */

  var CONFUSE = {
    acid: ['ester', 'alcohol', 'ketone'], ester: ['acid', 'ketone', 'ether'], ketone: ['aldehyde', 'ester', 'alcohol'],
    aldehyde: ['ketone', 'acid', 'ester'], alcohol: ['ether', 'acid', 'ketone'], ether: ['alcohol', 'ester', 'ketone'],
    amine1: ['amine2', 'amine3', 'nitrile'], amine2: ['amine1', 'amine3', 'alcohol'], amine3: ['amine2', 'amine1', 'ether'],
    nitrile: ['amine1', 'amine3', 'ketone'], halide: ['ether', 'arene', 'alcohol'], arene: ['halide', 'ether', 'ketone']
  };

  function shuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* Q: what functional group? options: the right class, the wrong
     candidates' classes, then the usual confusions */
  function classQuestion(ans, wrongs, rand) {
    var pool = [];
    (wrongs || []).forEach(function (w) { if (w.cls !== ans.cls && pool.indexOf(w.cls) < 0) pool.push(w.cls); });
    CONFUSE[ans.cls].forEach(function (x) { if (pool.indexOf(x) < 0) pool.push(x); });
    var opts = [ans.cls].concat(pool.slice(0, 3));
    /* the right answer is never the longest choice: if it would be, the last
       distractor gives way to the longest one not yet offered */
    var len = function (k) { return CLASSES[k].opt.length; };
    if (opts.slice(1).every(function (k) { return len(k) < len(ans.cls); })) {
      var longer = Object.keys(CLASSES).filter(function (k) { return opts.indexOf(k) < 0 && len(k) >= len(ans.cls); });
      if (longer.length) opts[3] = longer[0];
    }
    return {
      kind: 'class', prompt: 'IR and formula: what is the functional group?',
      options: shuffle(opts, rand).map(function (k) {
        return {
          id: k, text: CLASSES[k].opt, right: k === ans.cls,
          why: k === ans.cls ? 'Yes: ' + CLASSES[k].ir + '.' :
               'Not ' + CLASSES[k].name + ': that would show ' + CLASSES[k].ir + '. This spectrum shows ' + CLASSES[ans.cls].ir + '.'
        };
      })
    };
  }

  /* Q: how many H does each signal stand for? (signals in number order) */
  function hQuestion(ans, rand) {
    var right = ans.signals.map(function (s) { return s.nH; });
    var min = Math.min.apply(null, right);
    var ratio = right.map(function (h) { return h / min; });
    var opts = [{ list: right, slip: null }];
    function add(list, slip) {
      if (opts.some(function (o) { return o.list.join() === list.join(); })) return;
      opts.push({ list: list, slip: slip });
    }
    if (ratio.some(function (x) { return x % 1; })) add(ratio.map(function (x) { return Math.round(x + 0.01); }), 'rounded');
    else if (min > 1) add(ratio, 'unscaled');
    if (right.length > 1) add(right.slice().reverse(), 'reversed');
    var bump = right.slice();
    var big = bump.indexOf(Math.max.apply(null, bump));
    bump[big] += bump[big] > 2 ? -1 : 1;
    add(bump, 'sum');
    var swap = right.slice();
    if (swap.length > 2) { var t = swap[0]; swap[0] = swap[1]; swap[1] = t; add(swap, 'reversed'); }
    var ratioText = ratio.map(function (x) { return +x.toFixed(2); }).join(' : ');
    return {
      kind: 'hcount', prompt: 'NMR integration: how many H does each signal stand for (signal 1 first)?',
      options: shuffle(opts.slice(0, 4), rand).map(function (o) {
        var text = o.list.map(function (h) { return h + 'H'; }).join(', ');
        var why;
        if (!o.slip) why = 'Yes: dividing by the smallest gives ' + ratioText + '; scaled so they add up to the ' + ans.H + ' H of ' + ans.formula + ', that is ' + right.join(' : ') + '.';
        else if (o.slip === 'rounded') why = 'Dividing by the smallest gives ' + ratioText + '. Do not round a half: multiply every number until all are whole, and check they add up to the ' + ans.H + ' H of the formula.';
        else if (o.slip === 'unscaled') why = 'That is the ratio, ' + ratioText + ', but it adds up to ' + ratio.reduce(function (a, b) { return a + b; }, 0) + ' H. Scale it so it adds up to the ' + ans.H + ' H of ' + ans.formula + '.';
        else if (o.slip === 'reversed') why = 'Those are the right numbers in the wrong order. Signal 1 is the farthest left (downfield); read the integration under each box in turn.';
        else why = 'Those add up to ' + o.list.reduce(function (a, b) { return a + b; }, 0) + ' H, but ' + ans.formula + ' has ' + ans.H + '.';
        return { id: o.list.join('-'), text: text, right: !o.slip, why: why };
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
      kind: 'pattern', prompt: 'NMR patterns: which of these is in the spectrum?',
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

  /* --------------------------------------------------- pieces, per signal */

  var PLACE_SLIP = { oxygen: 'carbonyl', carbonyl: 'oxygen', nitrogen: 'carbonyl', nitrile: 'nitrogen', alkyl: 'carbonyl',
                     halide: 'oxygen', benzylic: 'carbonyl', aromatic: 'aldehyde', aldehyde: 'aromatic' };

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

  /* three choices for the piece a signal gives: the right one and two slips */
  function pieceQuestion(c, s, rand) {
    var right = { kind: s.kind, label: s.label, count: s.atoms.length, n: s.n, r: s.r };
    var slips = [];
    var nSlip = { p: Object.assign({}, right, { n: s.n + 1 }), slip: 'n' };
    var other = PLACE_SLIP[s.r];
    if (other && s.kind === 'sp3') slips.push({ p: Object.assign({}, right, { r: other }), slip: 'place' });
    if (s.kind === 'sp3') {
      var alt = s.label === 'CH₃' && s.atoms.length === 1 ? { label: 'CH₂', count: 1 }
              : s.label === 'CH₂' ? { label: 'CH₃', count: 1 }
              : s.label === 'CH₃' ? { label: 'CH₃', count: s.atoms.length - 1 || 2 }
              : { label: 'CH₂', count: 1 };
      slips.push({ p: Object.assign({}, right, alt), slip: 'group' });
    }
    if (s.kind === 'ald' || s.kind === 'ring') slips.push({ p: Object.assign({}, right, { kind: s.kind === 'ald' ? 'ring' : 'ald', r: PLACE_SLIP[s.r] }), slip: 'place' });
    if (s.kind === 'sp3' && s.r !== 'alkyl') slips.push({ p: Object.assign({}, right, { r: 'alkyl' }), slip: 'place' });
    slips = slips.filter(function (x, i) { return slips.findIndex(function (y) { return pieceText(y.p) === pieceText(x.p); }) === i && pieceText(x.p) !== pieceText(right); });
    /* two slips: always the n slip (n + 1 read as n), written with the same
       digits, so the right answer is never the longest choice; then one more */
    slips = [nSlip].concat(shuffle(slips, rand).slice(0, 1));
    var why = {
      n: 'A ' + s.mult + ' has ' + (s.n + 1) + (s.n ? ' peaks' : ' peak') + ', so the group has ' + neighbourPhrase(s.n) + ' (n + 1 = ' + (s.n + 1) + ').',
      place: at(s) + ' sits in the range for ' + REGIONS[s.r].where + ' (' + rangeText(REGIONS[s.r]) + ' ppm)' +
             (s.estFits ? ': ' + estimateText(s.est) : '') + '.',
      group: 'The signal stands for ' + s.nH + ' H: ' + groupText(s.label, s.atoms.length) + '.'
    };
    var opts = [{ p: right, slip: null }].concat(slips);
    return {
      kind: 'piece', signal: s.num, set: s.letter,
      prompt: 'Signal ' + s.num + ' (' + at(s) + ', ' + s.nH + 'H): count the peaks in its box. Which piece?',
      options: shuffle(opts, rand).map(function (o) {
        return { id: pieceText(o.p), text: pieceText(o.p), right: !o.slip,
                 why: o.slip ? why[o.slip] : 'Yes: ' + s.nH + 'H, a ' + s.mult + ', ' + why.place.replace(/^δ [0-9.]+ /, 'and its shift ') };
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
      s.est = estimate(g, k);
      s.d = null;
      s.env = envText(g, s);
      sets.push(s);
    });
    var c = { name: 'your structure', g: g, sets: sets, key: key };
    c.cls = classOf(g);
    c.irGroups = irGroupsOf(g);
    c.bands = [];
    return c;
  }

  /* ----------------------------------------------------------------- the draw
   * Ten problems: Level 1 two (named), Level 2 three, Level 3 three, Level 4
   * two. Every answer is new; no two problems in a row share a formula; a
   * level mixes families; every Level 2 and 3 problem has a wrong option the
   * IR cannot reject (only the NMR can); Level 4 answers split into pieces.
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
    var r = rng(seed), bank = all().filter(function (c) { return !c.worked; });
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
    function wrongsFor(c, n) {
      var tw = shuffle(twins(c), r), rest = shuffle(isomers(c).slice(1).filter(function (x) { return tw.indexOf(x) < 0; }), r);
      var w = [tw[0]].concat(rest).concat(tw.slice(1)).slice(0, n);
      return w.map(function (x) { return x.id; });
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
      var pool = bank.filter(function (c) { return !used[c.id] && isomers(c).length >= 2; });
      var x = pick(pool, r), others = isomers(x).slice(1).filter(function (y) { return nmrDiffers(x, y); });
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
    estimateText: estimateText, whereText: whereText, patternText: patternText, neighbourPhrase: neighbourPhrase,
    classQuestion: classQuestion, hQuestion: hQuestion, patternQuestion: patternQuestion, pieceQuestion: pieceQuestion,
    pieceText: pieceText, assemblyReason: assemblyReason, guessCompound: guessCompound, shuffle: shuffle, kindOf: kindOf
  };
})();

if (typeof module !== 'undefined') module.exports = Model;
