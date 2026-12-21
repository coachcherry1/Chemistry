/* analysis.js — reads a compound's graph and works out what its ¹H NMR
 * spectrum must look like: how many protons each kind holds (integration),
 * how many neighboring protons split it (n + 1 rule), Klein's benchmark-plus-
 * adjustment estimate of its chemical shift (Table 15.1), the splitting
 * patterns it contains (ethyl, isopropyl, tert-butyl), and, for the Solve
 * level, the one difference that rules a wrong structure out.
 *
 * Nothing here touches the DOM, so tools/validate.js and tools/answer-key.js
 * load it under Node and check the bank with exactly the logic students see.
 *
 * Splitting is first order: every vicinal coupling counts the same, O-H
 * protons are labile (no splitting either way), equivalent protons do not
 * split each other, and coupling through more than three bonds is ignored.
 */

var Chem = (function () {
  'use strict';

  var cache = {};

  function bondsOf(mol, i) {
    var out = [];
    mol.bonds.forEach(function (b) {
      if (b[0] === i) out.push({ j: b[1], order: b[2] || 1 });
      else if (b[1] === i) out.push({ j: b[0], order: b[2] || 1 });
    });
    return out;
  }

  function isCarbonylCarbon(mol, i) {
    return bondsOf(mol, i).some(function (b) {
      return b.order === 2 && mol.atoms[b.j].t === 'O';
    });
  }

  /* What one neighboring atom contributes to the splitting of kind `sid`. */
  function neighborPart(mol, j, sid) {
    var a = mol.atoms[j];
    if (a.h > 0) {
      if (a.oh) return { key: 'oh', text: 'the O–H', h: a.h, counts: false,
                         note: 'labile: it exchanges, so it does not split' };
      if (a.s === sid) return { key: 'eq' + a.t, text: 'an equivalent ' + a.t, plural: 'equivalent ' + a.t + ' groups',
                                h: a.h, counts: false, note: 'equivalent protons do not split each other' };
      return { key: a.t, text: 'the ' + a.t, plural: a.t + ' groups', h: a.h, counts: true };
    }
    if (a.t === 'C') {
      return isCarbonylCarbon(mol, j)
        ? { key: 'C=O', text: 'the C=O carbon', h: 0, counts: false }
        : { key: 'C', text: 'a carbon with no protons', h: 0, counts: false };
    }
    if (a.t === '') return { key: 'ring', text: 'a ring carbon with no protons', h: 0, counts: false };
    return { key: a.t, text: 'the ' + a.t, h: 0, counts: false };
  }

  function neighborParts(mol, i, sid) {
    return bondsOf(mol, i).map(function (b) { return neighborPart(mol, b.j, sid); });
  }

  /* Neighboring protons that split a group: protons on directly bonded atoms,
     except a labile O-H and except protons of the group's own kind. */
  function splitCount(mol, i, sid) {
    if (mol.atoms[i].oh) return 0;
    return neighborParts(mol, i, sid).reduce(function (sum, p) {
      return sum + (p.counts ? p.h : 0);
    }, 0);
  }

  function sets(mol) {
    if (cache[mol.id]) return cache[mol.id];
    var ids = Object.keys(mol.sets);
    var out = ids.map(function (id, index) {
      var def = mol.sets[id];
      var atoms = [];
      mol.atoms.forEach(function (a, i) { if (a.h > 0 && a.s === id) atoms.push(i); });
      var first = mol.atoms[atoms[0]] || { t: '?', h: 0 };
      var n = atoms.length ? splitCount(mol, atoms[0], id) : 0;
      return {
        id: id, index: index, atoms: atoms,
        text: first.t, h: first.h, nH: first.h * atoms.length,
        d: def.d, r: def.r, env: def.env, all: def.all || def.env, why: def.why,
        br: !!def.br, oh: !!first.oh,
        n: n, lines: n + 1, mult: MULTIPLICITY[n] || (n + 1) + ' lines'
      };
    });
    cache[mol.id] = out;
    return out;
  }

  function setById(mol, id) {
    var all = sets(mol);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  function joinList(items) {
    if (items.length < 2) return items.join('');
    return items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];
  }

  var COUNT_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];

  /* "the CH₃ (3 H) and the O (no protons)" - what a group is bonded to. */
  function neighborText(mol, set) {
    var parts = neighborParts(mol, set.atoms[0], set.id);
    var grouped = [];
    parts.forEach(function (p) {
      for (var k = 0; k < grouped.length; k++) {
        if (grouped[k].key === p.key && grouped[k].plural) { grouped[k].times++; return; }
      }
      grouped.push({ key: p.key, part: p, plural: p.plural, times: 1 });
    });
    return joinList(grouped.map(function (g) {
      var p = g.part;
      if (g.times > 1) {
        var name = COUNT_WORDS[g.times] + ' ' + p.plural;
        return p.counts ? name + ' (' + p.h * g.times + ' H)' : name + ' (' + p.note + ')';
      }
      if (p.note) return p.text + ' (' + p.note + ')';
      if (p.h) return p.text + ' (' + p.h + ' H)';
      return /no protons$/.test(p.text) ? p.text : p.text + ' (no protons)';
    }));
  }

  function neighborPhrase(n) {
    return n === 0 ? 'no neighboring protons'
         : n === 1 ? '1 neighboring proton' : n + ' neighboring protons';
  }

  /* ------------------------------------------- benchmark shift estimates
   *
   * Klein's method (Table 15.1): start from the benchmark for the group -
   * methyl 0.9, methylene 1.2, methine 1.7 - and add for each functional
   * group next door (alpha) or one carbon away (beta, about one-fifth as
   * much). It covers alkyl protons near O and C=O. Anything else - halides,
   * rings, C=C, O-H - is read from Table 15.2 instead, so estimate() returns
   * null and callers quote the region's value.
   */
  function hasDouble(mol, i) {
    return bondsOf(mol, i).some(function (b) { return b.order > 1; });
  }

  function inRing(mol, i) {
    return (mol.rings || []).some(function (r) { return r.indexOf(i) >= 0; });
  }

  function isSp3Carbon(mol, i) {
    var a = mol.atoms[i];
    return /^C(?!l)/.test(a.t) && !hasDouble(mol, i) && !inRing(mol, i);
  }

  /* methyl / methylene / methine for an sp3 C-H group, else null */
  function groupType(mol, i) {
    var a = mol.atoms[i];
    if (!(a.h > 0) || a.oh || !isSp3Carbon(mol, i)) return null;
    return BENCHMARKS[a.h] ? BENCHMARKS[a.h].name : null;
  }

  /* what kind of oxygen atom j is, seen from a carbon bonded to it */
  function oxygenKind(mol, j) {
    var a = mol.atoms[j];
    if (a.t !== 'O' && a.t !== 'OH') return null;
    if (hasDouble(mol, j)) return null;
    var ester = bondsOf(mol, j).some(function (b) { return isCarbonylCarbon(mol, b.j); });
    return ester ? 'ester' : 'ether';
  }

  function isHalogen(mol, j) { return /^(Br|Cl|F|I)$/.test(mol.atoms[j].t); }

  function effectOf(mol, j) {
    if (isCarbonylCarbon(mol, j)) return 'carbonyl';
    return oxygenKind(mol, j);
  }

  function estimate(mol, set) {
    var i = set.atoms[0];
    var type = groupType(mol, i);
    if (!type) return null;
    var base = BENCHMARKS[mol.atoms[i].h];
    var parts = [{ text: type, v: base.v }];
    var ok = true;
    bondsOf(mol, i).forEach(function (b) {
      if (!ok) return;
      var j = b.j, fx = effectOf(mol, j);
      if (isHalogen(mol, j)) { ok = false; return; }
      if (fx) { parts.push({ text: ADJUSTMENTS[fx].near, v: ADJUSTMENTS[fx].alpha }); return; }
      if (!isSp3Carbon(mol, j)) { ok = false; return; }   /* allylic, aromatic methyl ... */
      bondsOf(mol, j).forEach(function (c) {
        if (!ok || c.j === i) return;
        if (isHalogen(mol, c.j)) { ok = false; return; }
        var far = effectOf(mol, c.j);
        if (far) parts.push({ text: ADJUSTMENTS[far].far, v: ADJUSTMENTS[far].beta });
      });
    });
    if (!ok) return null;
    var sum = parts.reduce(function (t, p) { return t + p.v; }, 0);
    return { parts: parts, value: Math.round(sum * 10) / 10 };
  }

  /* "methylene 1.2 + 3 (next to the ester O) ≈ 4.2 ppm" */
  function estimateText(est) {
    var head = est.parts[0];
    var text = head.text + ' ' + head.v.toFixed(1);
    est.parts.slice(1).forEach(function (p) { text += ' + ' + p.v + ' (' + p.text + ')'; });
    if (est.parts.length === 1) text += ' (no electronegative neighbors)';
    return text + ' ≈ ' + est.value.toFixed(1) + ' ppm';
  }

  /* --------------------------------------------------- splitting patterns
   *
   * Klein Figure 15.18: an isolated ethyl group (3H triplet + 2H quartet), an
   * isopropyl group (6H doublet + 1H septet) and a tert-butyl group (9H
   * singlet). Equivalent groups (the two ethyls of diethyl ether) count once.
   */
  function hNeighbors(mol, i) {
    return bondsOf(mol, i).filter(function (b) {
      var a = mol.atoms[b.j];
      return a.h > 0 && !a.oh;
    }).map(function (b) { return b.j; });
  }

  function patterns(mol) {
    var out = [], seen = {};
    function add(key, name, kinds) {
      if (seen[key]) return;
      seen[key] = true;
      out.push({ name: name, kinds: kinds });
    }
    mol.atoms.forEach(function (a, i) {
      if (!isSp3Carbon(mol, i)) return;
      var hn = hNeighbors(mol, i);
      if (a.t === 'CH₂' && hn.length === 1 && mol.atoms[hn[0]].t === 'CH₃' &&
          hNeighbors(mol, hn[0]).length === 1) {
        var pair = setById(mol, a.s).atoms.length > 1;
        add('ethyl' + a.s, pair ? 'two equivalent isolated ethyl groups' : 'isolated ethyl group',
            [setById(mol, mol.atoms[hn[0]].s), setById(mol, a.s)]);
      }
      if (a.t === 'CH' && hn.length === 2 && hn.every(function (j) {
        return mol.atoms[j].t === 'CH₃' && hNeighbors(mol, j).length === 1;
      })) {
        add('iso' + a.s, 'isopropyl group', [setById(mol, mol.atoms[hn[0]].s), setById(mol, a.s)]);
      }
      if (a.t === 'C' && hn.length >= 3) {
        var methyls = hn.filter(function (j) {
          return mol.atoms[j].t === 'CH₃' && hNeighbors(mol, j).length === 0;
        });
        if (methyls.length === 3 && mol.atoms[methyls[0]].s === mol.atoms[methyls[1]].s &&
            mol.atoms[methyls[1]].s === mol.atoms[methyls[2]].s) {
          add('tbu' + mol.atoms[methyls[0]].s, 'tert-butyl group', [setById(mol, mol.atoms[methyls[0]].s)]);
        }
      }
    });
    return out;
  }

  /* "an isolated ethyl group: 3H triplet + 2H quartet" */
  function patternText(p) {
    return p.name + ': ' + p.kinds.map(function (k) { return k.nH + 'H ' + k.mult; }).join(' + ');
  }

  function plural(n, word) {
    return n + ' ' + word + (n === 1 ? '' : 's');
  }

  /* ------------------------------------------------ telling compounds apart
   *
   * The Solve level shows a spectrum with the integration printed under each
   * signal. What a student can read off it, signal by signal, is the H count,
   * the multiplicity and the shift region. Two compounds that agree on all
   * three for every signal cannot be told apart at this level, so one is
   * never offered as a decoy for the other.
   */
  function signatureKey(mol) {
    return sets(mol).map(function (s) { return s.nH + '|' + s.n + '|' + s.r; }).sort().join(',');
  }

  function indistinguishable(a, b) {
    return signatureKey(a) === signatureKey(b);
  }

  function tally(list, f) {
    var t = {};
    list.forEach(function (x) { var k = f(x); t[k] = (t[k] || 0) + 1; });
    return t;
  }

  function overlap(ta, tb) {
    var n = 0;
    Object.keys(ta).forEach(function (k) { n += Math.min(ta[k], tb[k] || 0); });
    return n;
  }

  /* How hard `b` is to tell from `a` - higher means a better decoy. It
     compares what a student sees: the number of signals first, then the
     splitting pattern and the shape of the integration (2 : 3 looks the same
     whether it is 2H : 3H or 4H : 6H), then the H counts and the shift
     regions. Bromoethane therefore draws diethyl ether - two signals, a
     quartet and a triplet in a 2 : 3 ratio - where only the printed H counts
     decide it. */
  function similarity(a, b) {
    var A = sets(a), B = sets(b);
    function feature(f) { return overlap(tally(A, f), tally(B, f)); }
    var minA = Math.min.apply(null, A.map(function (s) { return s.nH; }));
    var minB = Math.min.apply(null, B.map(function (s) { return s.nH; }));
    var score = 0;
    if (A.length === B.length) score += 4;
    score += feature(function (s) { return s.n; });
    score += overlap(tally(A, function (s) { return s.nH / minA; }),
                     tally(B, function (s) { return s.nH / minB; }));
    score += feature(function (s) { return s.nH; }) * 0.5;
    score += feature(function (s) { return s.r; }) * 0.75;
    score += feature(function (s) { return s.n + '|' + s.r; });
    if (a.family === b.family) score += 1;
    if (a.formula === b.formula) score += 2;
    return score;
  }

  /* The first piece of evidence in the spectrum of `ans` that rules out the
     structure `dec`, checked in the order a student should check: number of
     signals, then integration, then multiplicity, then chemical shift. Each
     message opens with the characteristic it rests on, so the vocabulary
     arrives with the reasoning. `dOf` gives the shift actually drawn for a
     kind of proton, so the message quotes what is on screen. */
  function contrast(ans, dec, dOf) {
    dOf = dOf || function (s) { return s.d; };
    function at(s) { return 'δ ' + dOf(s).toFixed(2); }
    var A = sets(ans).slice().sort(function (x, y) { return dOf(y) - dOf(x); });
    var D = sets(dec);
    var name = dec.name;

    if (A.length !== D.length) {
      return 'Number of signals: ' + name + ' has ' + D.length +
             (D.length === 1 ? ' kind of proton' : ' kinds of protons') + ', so it would give ' +
             plural(D.length, 'signal') + '. This spectrum has ' + A.length + '.';
    }

    var need = tally(A, function (s) { return s.nH; });
    var have = tally(D, function (s) { return s.nH; });
    for (var i = 0; i < A.length; i++) {
      var a = A[i];
      if ((have[a.nH] || 0) >= need[a.nH]) continue;
      if (!have[a.nH]) {
        return 'Integration: the signal at ' + at(a) + ' is ' + a.nH + 'H. ' + (a.nH === 1
          ? 'That is a proton with no equivalent partner, and every proton in ' + name +
            ' has at least one.'
          : name + ' has no set of ' + a.nH + ' chemically equivalent protons.');
      }
      var k = have[a.nH];
      return 'Integration: this spectrum has ' + COUNT_WORDS[need[a.nH]] + ' ' + a.nH + 'H signals, but ' +
             name + ' has only ' + COUNT_WORDS[k] + (a.nH === 1
               ? (k === 1 ? ' proton' : ' protons') + ' with no equivalent partner.'
               : ' set' + (k === 1 ? '' : 's') + ' of ' + a.nH + ' chemically equivalent protons.');
    }

    /* pair signals by H count and multiplicity */
    var pool = D.slice(), unmatched = [];
    A.forEach(function (s) {
      for (var k = 0; k < pool.length; k++) {
        if (pool[k].nH === s.nH && pool[k].n === s.n) { pool.splice(k, 1); return; }
      }
      unmatched.push(s);
    });
    if (unmatched.length) {
      var u = unmatched[0];
      var other = pool.filter(function (s) { return s.nH === u.nH; })[0];
      if (other) {
        return 'Multiplicity: the ' + u.nH + 'H signal at ' + at(u) + ' is a ' + u.mult + '. In ' +
               name + ', ' + other.all + ' would give a ' + other.mult + ' — ' +
               (other.oh ? 'it is labile, so it is not split' : neighborPhrase(other.n)) + '.';
      }
    }

    /* same counts, same multiplicity: the chemical shift has to decide it */
    var left = D.slice();
    for (var m = 0; m < A.length; m++) {
      var s = A[m];
      var same = left.filter(function (x) { return x.nH === s.nH && x.n === s.n; });
      var hit = same.filter(function (x) { return x.r === s.r; })[0];
      if (hit) { left.splice(left.indexOf(hit), 1); continue; }
      var twin = same[0];
      if (!twin) continue;
      var rs = REGIONS[s.r], rt = REGIONS[twin.r];
      var est = estimate(dec, twin);
      return 'Chemical shift: the ' + s.nH + 'H ' + s.mult + ' at ' + at(s) + ' sits in the range for ' +
             rs.where + ' (' + rangeText(rs) + ' ppm). In ' + name + ', the ' + twin.nH + 'H ' +
             twin.mult + ' comes from ' + twin.all + (est
               ? ': ' + estimateText(est) + '.'
               : ', which would sit at ' + rangeText(rt) + ' ppm.');
    }

    return name + ' would give a very similar spectrum — compare the shifts signal by signal.';
  }

  return {
    sets: sets,
    setById: setById,
    splitCount: splitCount,
    neighborText: neighborText,
    neighborPhrase: neighborPhrase,
    isCarbonylCarbon: isCarbonylCarbon,
    groupType: groupType,
    estimate: estimate,
    estimateText: estimateText,
    patterns: patterns,
    patternText: patternText,
    signatureKey: signatureKey,
    indistinguishable: indistinguishable,
    similarity: similarity,
    contrast: contrast,
    joinList: joinList,
    plural: plural
  };
})();
