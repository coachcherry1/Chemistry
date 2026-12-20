/* amech.js: the mechanisms of the addition reactions, as scenes for the
 * curved-arrow tool (arrows.js) and the player (play.js).
 *
 * A scene is the species of one step, drawn by draw.js, and the arrows the
 * step needs, named by Klein's four patterns. Every species and every atom
 * an arrow uses comes from add.js, so a scene is always the reaction the
 * step is about. Keys are mech.js's: 'lp:s:i' a lone pair on atom i of
 * species s, 'bond:s:i-j' a bond, 'atom:s:i' an atom.
 *
 * A π bond's arrow to an atom (an H, later a Br or the Hg) makes the new
 * bond from the end the scene names in `via`: the end that gives the more
 * stable carbocation, as add.js decided. Klein's wording for the steps:
 *   Mechanism 8.1  proton transfer, then nucleophilic attack
 *   Mechanism 8.2  proton transfer, nucleophilic attack, proton transfer
 * and a carbocation rearrangement between them when one happens.
 *
 * chain(m, key) gives every step of a reaction in order, each starting
 * from what the last one made (the H added in step 1 stays drawn).
 */

var AMech = (function () {
  'use strict';

  var K = Mech.keys, PAT = Mech.PATTERN;

  /* A small species with some of its H atoms drawn. */
  function species(smiles, drawH) {
    var m = Mol.parse(smiles);
    var hs = [];
    for (var i = 0; i < (drawH || 0); i++) hs.push(m.explicitH(0));
    return { mol: m, hs: hs };
  }

  /* The acid that gives the H⁺: H–X, or H₃O⁺ with its three H atoms drawn. */
  function acid(key) {
    var R = Add.REAGENTS[key];
    if (R.acid === 'H3O') {
      var w = species('[OH3+]', 3);
      return { mol: w.mol, h: w.hs[0], x: 0, text: 'H₃O⁺', xName: 'the O' };
    }
    var a = species(R.acid, 1);
    return { mol: a.mol, h: a.hs[0], x: 0, text: 'H' + R.acid, xName: R.acid };
  }

  /* ---------------------------------------------------- the steps */

  /* Step 1: the π bond takes the H⁺ (two arrows: a proton transfer). The H
     goes to `proto`, as add.js decided, or the carbon given. */
  function protonation(m, key, proto) {
    var an = Add.analyse(m, key);
    proto = proto != null ? proto : an.proto;
    var e = Add.alkene(m);
    var plus = proto === e.a ? e.b : e.a;
    var al = m.clone();
    var A = acid(key);
    /* the frame every later step of this reaction is drawn in */
    var frame = Layout.layout(al, { orient: [proto, plus, 0], mech: true }).pos;
    var pi = K.bk(0, e.a, e.b);
    var via = {};
    via[pi] = [0, proto];
    var X = A.mol.atoms[A.x].el;
    var Xn = A.xName;
    return {
      title: 'Proton transfer',
      key: key, proto: proto, plus: plus, frame: frame,
      species: [
        { mol: al, opts: { mech: true, orient: [proto, plus, 0] } },
        { mol: A.mol, opts: { mech: true, lp: [A.x], orient: [A.h, A.x, 62] }, anchor: { sp: 0, atom: proto, dx: 0.2, dy: 1.5, me: A.h } }
      ],
      arrows: [
        { from: [pi], to: [K.ak(1, A.h)], pattern: PAT.pt },
        { from: [K.bk(1, A.h, A.x)], to: [K.ak(1, A.x)], pattern: PAT.pt }
      ],
      via: via,
      wrong: function (f, t) {
        if (f === pi && t === K.ak(1, A.x)) return 'The π bond takes the H, the electron-poor (δ+) end of ' + A.text + ', not ' + Xn + '.';
        if (f === pi && /^atom:0:/.test(t)) return 'An arrow from the π bond goes to what it attacks: the H of ' + A.text + '.';
        if (f === K.bk(1, A.h, A.x) && t === K.ak(1, A.h)) return 'The electrons of the H–' + X + ' bond go to ' + Xn + ', the more electronegative atom. ' + (X === 'O' ? 'Water is left behind.' : X + '⁻ leaves.');
        if (/^lp:1:/.test(f)) return 'The lone pairs on ' + Xn + ' stay where they are in this step. The π bond takes the H.';
        if (/^bond:0:/.test(f) && f !== pi) return 'The single bonds of the alkene stay. The electrons that move are the π bond’s.';
        return null;
      },
      missing: { 'Proton transfer': 'A proton transfer takes two arrows: the π bond to the H, and the H–' + X + ' bond onto ' + Xn + '.' },
      anchor: { a: [0, plus], b: [0, proto] }
    };
  }

  /* The carbocation after step 1, with the new H drawn (as play.js leaves it). */
  function cationDrawn(m, proto) {
    return Add.protonate(m, proto, { drawH: true });
  }

  /* Nucleophilic attack: X⁻, or water, on the carbocation at c. */
  function attack(cat, c, key, proto, frame) {
    var R = Add.REAGENTS[key];
    var water = R.acid === 'H3O';
    var nu = water ? species('O', 2) : { mol: Mol.parse('[' + R.X + '-]'), hs: [] };
    var who = water ? 'Water' : R.X + '⁻';
    var anchorAt = proto != null ? proto : null;
    return {
      title: 'Nucleophilic attack',
      key: key, at: c,
      species: [
        { mol: cat, opts: { mech: true, ref: frame || null, orient: !frame && anchorAt != null ? [anchorAt, c, 0] : null } },
        { mol: nu.mol, opts: { mech: true, lp: [0], orient: water ? [0, nu.hs[0], 120] : null }, anchor: { sp: 0, atom: c, dx: 1.35, dy: 1.9, me: 0 } }
      ],
      arrows: [{ from: [K.lk(1, 0)], to: [K.ak(0, c)], pattern: PAT.nuc }],
      wrong: function (f, t) {
        if (f === K.lk(1, 0) && /^atom:0:/.test(t)) return who + ' attacks the carbon with the positive charge: the carbocation.';
        if (f === K.lk(1, 0)) return 'A lone pair on the nucleophile attacks the carbocation, the carbon with the + charge.';
        if (/^bond:1:/.test(f)) return 'The O–H bonds of water stay. A lone pair on the O attacks the carbocation.';
        if (/^bond:0:/.test(f)) return 'No bond breaks in this step. ' + who + ' attacks the carbocation with a lone pair.';
        return null;
      },
      missing: {},
      anchor: anchorAt != null ? { a: [0, c], b: [0, anchorAt] } : null
    };
  }

  /* The oxonium ion: the carbocation with water on it, both H atoms drawn. */
  function oxonium(cat, c) {
    var out = cat.clone();
    var o = out.add('O', { h: 0, charge: 1, id: 'Ow' });
    out.bond(c, o, 1);
    out.atoms[c].charge = 0;
    var h1 = out.add('H', { id: 'Hw1' }), h2 = out.add('H', { id: 'Hw2' });
    out.bond(o, h1, 1); out.bond(o, h2, 1);
    return { mol: out, o: o, h: h1, h2: h2 };
  }

  /* Proton transfer: a second water takes an H from the oxonium ion. */
  function deprotonation(ox, c, proto, frame) {
    var w = species('O', 2);
    return {
      title: 'Proton transfer',
      species: [
        { mol: ox.mol, opts: { mech: true, lp: [ox.o], ref: frame || null, orient: !frame && proto != null ? [proto, c, 0] : null } },
        { mol: w.mol, opts: { mech: true, lp: [0], orient: [0, w.hs[0], 150] }, anchor: { sp: 0, atom: ox.h, out: ox.o, dist: 1.9, me: 0, back: w.hs[0] } }
      ],
      arrows: [
        { from: [K.lk(1, 0)], to: [K.ak(0, ox.h)], pattern: PAT.pt },
        { from: [K.bk(0, ox.o, ox.h)], to: [K.ak(0, ox.o)], pattern: PAT.pt }
      ],
      wrong: function (f, t) {
        if (f === K.bk(0, ox.o, ox.h) && t === K.ak(0, ox.h)) return 'The electrons of the O–H bond stay on the O, which loses its positive charge.';
        if (f === K.lk(1, 0) && t === K.ak(0, c)) return 'This water is a base, not a nucleophile: its lone pair takes an H from the O⁺.';
        if (f === K.lk(1, 0) && t !== K.ak(0, ox.h)) return 'The second water acts as a base: its lone pair takes an H on the O⁺.';
        if (/^lp:0:/.test(f)) return 'The O⁺ does not attack anything: it gives up an H. Start from the second water’s lone pair.';
        return null;
      },
      missing: { 'Proton transfer': 'A proton transfer takes two arrows: water’s lone pair to the H, and the O–H bond onto the O.' },
      anchor: { a: [0, c], b: [0, ox.o] }
    };
  }

  /* A 1,2-shift on the drawn carbocation (mech.js's scene, Klein's pattern). */
  function shift(cat, c, s, frame) {
    var sc = Mech.shift(cat, c, s);
    if (frame) sc.species[0].opts.ref = frame;
    sc.anchor = { a: [0, c], b: [0, s.from] };
    return sc;
  }

  /* ------------------------------------------------------ whole chains */

  /* Every step of an addition through a carbocation, in order. */
  function chain(m, key) {
    var an = Add.analyse(m, key);
    if (an.path === 'bridge') return bridgeChain(m, key);
    /* in one step: only hydroboration is drawn (H₂ on the metal, OsO₄'s
       ring and the ozonide are shown, not drawn) */
    if (an.path === 'onestep') return key === 'BH3' ? [hydroboration(m)] : [];
    var R = Add.REAGENTS[key];
    var list = [protonation(m, key, an.proto)];
    var frame = list[0].frame;
    var cat = cationDrawn(m, an.proto);
    var at = an.plus;
    if (an.shift) {
      list.push(shift(cat, an.plus, an.shift, frame));
      var after = cat.clone();
      var s = an.shift;
      after.atoms[an.plus].charge = 0;
      after.atoms[s.from].charge = 1;
      if (s.kind === 'H') { after.atoms[s.from].h--; after.atoms[an.plus].h++; }
      else {
        var k = after.bondBetween(s.from, s.group);
        after.bonds[k] = { a: an.plus, b: s.group, order: 1, cfg: null };
      }
      cat = after;
      at = s.from;
    }
    list.push(attack(cat, at, key, an.proto, frame));
    if (R.acid === 'H3O') list.push(deprotonation(oxonium(cat, at), at, an.proto, frame));
    list.forEach(function (sc) { sc.frame = frame; });
    return list;
  }

  /* -------------------------------------------------- through a bridge */

  /* The frame a bridge reaction is drawn in: the C=C level, the carbon
     that keeps the bridge atom's group on the left. */
  /* The frame of a bridge mechanism: the C=C across the page, the bridge
     on top (as Klein draws it). The reagent that makes the bridge comes
     down from above; the nucleophile opens it from below, the back side.
     A drawing with the bridge below is turned over (mirrored top to
     bottom: a flat alkene drawing has no wedges, so it is the same alkene). */
  function bridgeFrame(m, an) {
    var o = { orient: [an.xAt, an.at, 0], mech: true };
    var F = Layout.layout(m.clone(), o).pos;
    var ion = an.epoxide || an.bridged;
    var B = Layout.layout(ion.clone(), { ref: F, mech: true }).pos[ion.bridge];
    if (B && B[1] < (F[an.xAt][1] + F[an.at][1]) / 2) F = Layout.layout(m.clone(), Object.assign({ mirrorY: true }, o)).pos;
    return F;
  }

  /* Where the nucleophile waits: on the back side of the carbon it attacks
     (away from the bridge), in the most open spot. Returns [dx, dy]. */
  function backSpot(ion, at, frame) {
    var P = Layout.layout(ion.clone(), { ref: frame, mech: true }).pos, B = P[ion.bridge], C = P[at];
    var away = Math.atan2(C[1] - B[1], C[0] - B[0]), best = null;
    [1.75, 2.2].forEach(function (R) {
      for (var d = -100; d <= 100; d += 10) {
        var a = away + d * Math.PI / 180, q = [C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)], dmin = Infinity;
        Object.keys(P).forEach(function (k) { if (+k !== at) dmin = Math.min(dmin, Math.hypot(P[k][0] - q[0], P[k][1] - q[1])); });
        /* in favour of straight behind the bond that breaks and of close by,
           and never beside the bridge atom (it would look bonded to it) */
        var score = Math.min(dmin, 1.5) - Math.abs(d) / 300 - (R - 1.75) / 3 - (Math.hypot(B[0] - q[0], B[1] - q[1]) < 2.3 ? 1 : 0);
        if (!best || score > best.s) best = { s: score, a: a, R: R };
      }
    });
    return [best.R * Math.cos(best.a), best.R * Math.sin(best.a), best.a * 180 / Math.PI];
  }

  /* Step 1 with Br₂ or Cl₂, in one step: the π bond attacks the near
     halogen, the X–X bond breaks, and a lone pair of the near halogen
     attacks the other carbon: the bridge (three arrows). */
  function bridgeForm(m, key) {
    var an = Add.analyse(m, key), R = an.reagent, e = Add.alkene(m);
    var a = an.xAt, b = an.at, X = R.bridge;
    var al = m.clone();
    var X2 = Mol.parse(X + X);
    var frame = bridgeFrame(m, an);
    var pi = K.bk(0, e.a, e.b);
    var via = {}; via[pi] = [0, a];
    return {
      title: 'The bridge forms', key: key, xAt: a, at: b, frame: frame,
      species: [
        { mol: al, opts: { mech: true, ref: frame } },
        { mol: X2, opts: { mech: true, lp: [0, 1], orient: [0, 1, 90] }, anchor: { sp: 0, atom: a, dx: 0.62, dy: 1.5, me: 0 } }
      ],
      arrows: [
        { from: [pi], to: [K.ak(1, 0)], pattern: PAT.nuc },
        { from: [K.bk(1, 0, 1)], to: [K.ak(1, 1)], pattern: PAT.lg },
        { from: [K.lk(1, 0)], to: [K.ak(0, b)], pattern: PAT.nuc }
      ],
      via: via,
      wrong: function (f, t) {
        if (f === pi && t === K.ak(1, 1)) return 'The π bond attacks the near ' + X + ', the one made δ+ when the π bond pushed the ' + X + '–' + X + ' electrons away.';
        if (f === pi && /^atom:0:/.test(t)) return 'An arrow from the π bond goes to what it attacks: the near ' + X + '.';
        if (f === K.bk(1, 0, 1) && t === K.ak(1, 0)) return 'The ' + X + '–' + X + ' bond’s pair goes to the far ' + X + ', which leaves as ' + X + '⁻.';
        if (f === K.lk(1, 1)) return 'The far ' + X + ' leaves; it attacks nothing. A lone pair of the near ' + X + ' closes the bridge.';
        if (f === K.lk(1, 0) && t !== K.ak(0, b)) return 'A lone pair of the near ' + X + ' attacks the other carbon of the C=C, closing the three-membered ring.';
        if (/^bond:0:/.test(f) && f !== pi) return 'The single bonds of the alkene stay. The electrons that move are the π bond’s.';
        return null;
      },
      missing: { 'Nucleophilic attack': 'Two arrows attack: the π bond attacks the near ' + X + ', and a lone pair of that ' + X + ' attacks the other carbon.',
                 'Loss of a leaving group': 'The ' + X + '–' + X + ' bond breaks: its pair goes onto the far ' + X + '.' },
      anchor: { a: [0, b], b: [0, a] }
    };
  }

  /* anti: the bridge atom's group on a wedge, the nucleophile's on a dash,
     read from a drawing in the alkene's frame (add.js does the same) */
  function antiStereo(g, carbons, xi, ni, frame) {
    var L = Layout.layout(g, { ref: frame, mech: true });
    var marks = {}; marks[xi] = 'w'; marks[ni] = 'd';
    carbons.forEach(function (c) {
      if (!Mol.isCentre(g, c)) return;
      var nb = g.nb(c).map(function (x) { return x.j; });
      if (g.atoms[c].h === 1) nb.push(-1);
      g.atoms[c].parity = { nb: nb, sign: Add.parityAt(g, c, L.pos, marks, nb) };
    });
  }

  /* The bridge opened from the back side at the more substituted carbon by
     the nucleophile (X⁻ or water): nucleophilic attack and loss of a
     leaving group in one step, two arrows. */
  function bridgeOpen(ion, an, frame) {
    var R = an.reagent, at = an.at, xAt = an.xAt, br = ion.bridge;
    var water = R.ny === 'OH';
    var nu = water ? species('O', 2) : { mol: Mol.parse('[' + R.ny + '-]'), hs: [] };
    var who = water ? 'Water' : R.ny + '⁻';
    var bEl = ion.atoms[br].el, bName = bEl === 'O' ? 'the O⁺' : 'the ' + bEl;
    var spot = backSpot(ion, at, frame);
    return {
      title: 'The bridge opens', key: an.key, at: at, xAt: xAt, nuH: nu.hs, frame: frame,
      species: [
        { mol: ion, opts: { mech: true, ref: frame } },
        { mol: nu.mol, opts: { mech: true, lp: [0], orient: water ? [0, nu.hs[0], spot[2] - 60] : null }, anchor: { sp: 0, atom: at, dx: spot[0], dy: spot[1], me: 0 } }
      ],
      arrows: [
        { from: [K.lk(1, 0)], to: [K.ak(0, at)], pattern: PAT.nuc },
        { from: [K.bk(0, at, br)], to: [K.ak(0, br)], pattern: PAT.lg }
      ],
      stereo: R.anti ? function (g1, idx) { antiStereo(g1, [xAt, at], idx(0, br), idx(1, 0), frame); } : null,
      wrong: function (f, t) {
        if (f === K.lk(1, 0) && t === K.ak(0, xAt)) return who + ' attacks the more substituted carbon of the bridge: it carries more of the + charge.';
        if (f === K.lk(1, 0) && t === K.ak(0, br)) return who + ' attacks a carbon of the bridge, from the back side, not ' + bName + '.';
        if (f === K.lk(1, 0)) return 'A lone pair of ' + (water ? 'water' : who) + ' attacks a carbon of the bridge.';
        if (f === K.bk(0, xAt, br)) return 'The bond that breaks is the one to the carbon being attacked: the bridge opens there.';
        if (f === K.bk(0, at, br) && t === K.ak(0, at)) return 'The pair of the breaking bond goes back to ' + bName + ', which loses its + charge.';
        if (/^bond:1:/.test(f)) return 'The O–H bonds of water stay. A lone pair on the O attacks.';
        return null;
      },
      missing: { 'Nucleophilic attack': who + '’s lone pair attacks the more substituted carbon, from the back side.',
                 'Loss of a leaving group': 'The bond from that carbon to ' + bName + ' breaks: its pair goes onto ' + bName + '.' },
      anchor: { a: [0, at], b: [0, xAt] }
    };
  }

  /* H₃O⁺ gives the epoxide's O an H: a proton transfer, two arrows. */
  function epoxideProtonation(ep, an, frame) {
    var o = ep.bridge, A = acid('H3O');
    return {
      title: 'Proton transfer', key: an.key, frame: frame,
      species: [
        { mol: ep, opts: { mech: true, ref: frame, lp: [o] } },
        { mol: A.mol, opts: { mech: true, lp: [A.x], orient: [A.h, A.x, 90] }, anchor: { sp: 0, atom: o, dx: 0, dy: 1.25, me: A.h } }
      ],
      arrows: [
        { from: [K.lk(0, o)], to: [K.ak(1, A.h)], pattern: PAT.pt },
        { from: [K.bk(1, A.h, A.x)], to: [K.ak(1, A.x)], pattern: PAT.pt }
      ],
      wrong: function (f, t) {
        if (f === K.lk(0, o) && t !== K.ak(1, A.h)) return 'The epoxide’s O takes an H from H₃O⁺: its lone pair goes to the H.';
        if (f === K.bk(1, A.h, A.x) && t === K.ak(1, A.h)) return 'The O–H bond’s pair stays on the O of H₃O⁺, which becomes water.';
        if (/^bond:0:/.test(f)) return 'No bond of the epoxide breaks yet. First its O takes an H.';
        return null;
      },
      missing: { 'Proton transfer': 'A proton transfer takes two arrows: the O’s lone pair to the H, and the H–O bond onto the O of H₃O⁺.' },
      anchor: { a: [0, o], b: [0, an.at] }
    };
  }

  /* Every step of an addition through a bridge, in order. The mercurinium
     ion's formation, the epoxidation and NaBH₄'s step are shown, not drawn;
     their scenes start from the bridge. */
  function bridgeChain(m, key) {
    var an = Add.analyse(m, key), R = an.reagent;
    var frame = bridgeFrame(m, an);
    var list = [];
    var ion = an.bridged.clone();
    ion.bridge = an.bridged.bridge;
    if (R.bridge === 'Br' || R.bridge === 'Cl') list.push(bridgeForm(m, key));
    if (R.bridge === 'O') {
      var ep = an.epoxide.clone(); ep.bridge = an.epoxide.bridge;
      list.push(epoxideProtonation(ep, an, frame));
      /* the H it took stays drawn */
      ion = ep.clone(); ion.bridge = ep.bridge;
      ion.atoms[ion.bridge].charge = 1;
      var hh = ion.add('H', { id: 'Hplus' });
      ion.bond(ion.bridge, hh, 1);
    }
    var open = bridgeOpen(ion, an, frame);
    list.push(open);
    if (R.ny === 'OH') {
      var out = Play.outcome(open), n0 = ion.atoms.length;
      /* drawn as the opening left it: laid out from the bridge and from
         where the water came, as the played opening is */
      var ionP = Layout.layout(ion.clone(), { ref: frame, mech: true }).pos, sp = backSpot(ion, an.at, frame);
      var ref2 = {};
      Object.keys(ionP).forEach(function (k) { ref2[k] = ionP[k]; });
      ref2[n0] = [ionP[an.at][0] + sp[0], ionP[an.at][1] + sp[1]];
      list.push(deprotonation({ mol: out.g1, o: n0, h: n0 + open.nuH[0], h2: n0 + open.nuH[1] }, an.at, null, ref2));
    }
    list.forEach(function (sc) { sc.frame = frame; });
    return list;
  }

  /* Hydroboration, in one step: the π bond attacks the B (from the less
     substituted carbon, whose end gets the B) while a B–H bond's pair goes,
     with its H, to the more substituted carbon. Both bonds form at once,
     on the same face: syn. Two arrows. BH₃ comes down from above. */
  function hydroboration(m) {
    var an = Add.analyse(m, 'BH3'), e = Add.alkene(m);
    var lAt = an.xAt, mAt = an.at;
    var frame = Layout.layout(m.clone(), { orient: [lAt, mAt, 0], mech: true }).pos;
    var bh = species('B', 3);
    var hM = bh.hs[0];
    var pi = K.bk(0, e.a, e.b);
    var via = {}; via[pi] = [0, lAt]; via[K.bk(1, 0, hM)] = [1, hM];
    return {
      title: 'Hydroboration: one step', key: 'BH3', xAt: lAt, at: mAt, frame: frame,
      species: [
        { mol: m.clone(), opts: { mech: true, ref: frame } },
        /* the B over the less substituted carbon, one H pointing down at the other */
        { mol: bh.mol, opts: { mech: true, orient: [0, hM, -30] }, anchor: { sp: 0, atom: lAt, dx: 0.05, dy: 1.45, me: 0 } }
      ],
      arrows: [
        { from: [pi], to: [K.ak(1, 0)], pattern: PAT.nuc },
        { from: [K.bk(1, 0, hM)], to: [K.ak(0, mAt)], pattern: PAT.nuc }
      ],
      via: via,
      stereo: function (g1, idx) {
        /* syn: the B and the H it gave on the same (wedge) face */
        var L = Layout.layout(g1, { ref: frame, mech: true });
        var marks = {}; marks[idx(1, 0)] = 'w'; marks[idx(1, hM)] = 'w';
        [lAt, mAt].forEach(function (c) {
          if (!Mol.isCentre(g1, c)) return;
          var nb = g1.nb(c).map(function (x) { return x.j; });
          if (g1.atoms[c].h === 1) nb.push(-1);
          g1.atoms[c].parity = { nb: nb, sign: Add.parityAt(g1, c, L.pos, marks, nb) };
        });
      },
      wrong: function (f, t) {
        if (f === pi && t === K.ak(1, hM)) return 'The π bond attacks the B, which is δ+ and has an empty p orbital, not the H (δ−).';
        if (f === pi && /^atom:0:/.test(t)) return 'An arrow from the π bond goes to what it attacks: the B.';
        if (f === K.bk(1, 0, hM) && t === K.ak(0, lAt)) return 'The H goes to the more substituted carbon, the one that would hold δ+ better; the B goes to the less substituted one.';
        if (f === K.bk(1, 0, hM) && t !== K.ak(0, mAt)) return 'The B–H bond’s pair goes, with its H, to the more substituted carbon of the C=C.';
        if (/^bond:0:/.test(f) && f !== pi) return 'The single bonds of the alkene stay. The electrons that move are the π bond’s.';
        return null;
      },
      missing: { 'Nucleophilic attack': 'Two arrows, both at once: the π bond attacks the B, and a B–H bond’s pair (with its H) goes to the other carbon.' },
      anchor: { a: [0, mAt], b: [0, lAt] }
    };
  }

  /* The oxidation (H₂O₂, NaOH), shown not drawn (the teacher's scope): the
     B, with its H atoms, becomes an OH in the same place; an H drawn on a
     carbon goes back into the carbon's H count, its place in the parity kept. */
  function oxidize(p) {
    var b = p.atoms.findIndex(function (x) { return x.el === 'B'; });
    if (b < 0) return p;
    var onB = p.nb(b).filter(function (x) { return p.atoms[x.j].el === 'H'; }).map(function (x) { return x.j; });
    var q = p.clone();
    q.atoms[b].el = 'O'; q.atoms[b].h = 1; q.atoms[b].charge = 0;
    var onC = q.atoms.map(function (x, i) { return i; }).filter(function (i) { return q.atoms[i].el === 'H' && onB.indexOf(i) < 0 && q.nb(i).length === 1; });
    onC.forEach(function (j) {
      var c = q.nb(j)[0].j;
      q.atoms[c].h++;
      if (q.atoms[c].parity) q.atoms[c].parity.nb = q.atoms[c].parity.nb.map(function (x) { return x === j ? -1 : x; });
    });
    return q.without(onB.concat(onC));
  }

  /* Klein's energy diagrams (shapes only, no numbers). */
  var PROFILES = {
    hx: [{ E: 0, t: 'Alkene + HX' }, { E: 1, t: '', ts: true }, { E: 0.62, t: 'Carbocation' }, { E: 0.72, t: '', ts: true }, { E: -0.32, t: 'Product' }],
    hxShift: [{ E: 0, t: 'Alkene + HX' }, { E: 1, t: '', ts: true }, { E: 0.64, t: '2° C⁺' }, { E: 0.72, t: '', ts: true },
              { E: 0.42, t: '3° C⁺' }, { E: 0.52, t: '', ts: true }, { E: -0.32, t: 'Product' }],
    h3o: [{ E: 0, t: 'Alkene + H₃O⁺' }, { E: 1, t: '', ts: true }, { E: 0.62, t: 'Carbocation' }, { E: 0.7, t: '', ts: true },
          { E: 0.12, t: 'Oxonium ion' }, { E: 0.2, t: '', ts: true }, { E: -0.18, t: 'Alcohol' }],
    bridge: [{ E: 0, t: 'Alkene + X₂' }, { E: 1, t: '', ts: true }, { E: 0.5, t: 'Bridge' }, { E: 0.68, t: '', ts: true }, { E: -0.4, t: 'Product' }],
    bridgeW: [{ E: 0, t: 'Alkene + X₂' }, { E: 1, t: '', ts: true }, { E: 0.5, t: 'Bridge' }, { E: 0.64, t: '', ts: true },
              { E: 0.1, t: 'Oxonium ion' }, { E: 0.18, t: '', ts: true }, { E: -0.3, t: 'Product' }],
    onestep: [{ E: 0, t: 'Alkene + reagent' }, { E: 1, t: '', ts: true }, { E: -0.4, t: 'Product' }],
    bridgeO: [{ E: 0, t: 'Epoxide + H₃O⁺' }, { E: 0.5, t: '', ts: true }, { E: 0.3, t: 'Bridge' }, { E: 0.62, t: '', ts: true },
              { E: 0.1, t: 'Oxonium ion' }, { E: 0.18, t: '', ts: true }, { E: -0.3, t: 'Diol' }]
  };

  /* The profile for a reaction's chain, and where each step starts on it. */
  function profileFor(an) {
    if (an.path === 'onestep') return { pts: PROFILES.onestep, cuts: [0, 1] };
    if (an.path === 'bridge') {
      if (an.reagent.bridge === 'O') return { pts: PROFILES.bridgeO, cuts: [0, 1 / 3, 2 / 3, 1] };
      if (an.reagent.ny === 'OH') return { pts: PROFILES.bridgeW, cuts: an.reagent.bridge === 'Hg' ? [1 / 3, 2 / 3, 1] : [0, 1 / 3, 2 / 3, 1] };
      return { pts: PROFILES.bridge, cuts: [0, 0.5, 1] };
    }
    if (an.reagent.acid === 'H3O') return { pts: PROFILES.h3o, cuts: [0, 1 / 3, 2 / 3, 1] };
    if (an.shift) return { pts: PROFILES.hxShift, cuts: [0, 1 / 3, 2 / 3, 1] };
    return { pts: PROFILES.hx, cuts: [0, 0.5, 1] };
  }

  return { protonation: protonation, cationDrawn: cationDrawn, attack: attack, oxonium: oxonium, deprotonation: deprotonation,
           bridgeForm: bridgeForm, bridgeOpen: bridgeOpen, epoxideProtonation: epoxideProtonation, bridgeChain: bridgeChain, bridgeFrame: bridgeFrame,
           shift: shift, chain: chain, PROFILES: PROFILES, profileFor: profileFor, acid: acid, hydroboration: hydroboration, oxidize: oxidize };
})();
