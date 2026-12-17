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

  /* Klein's energy diagrams (shapes only, no numbers). */
  var PROFILES = {
    hx: [{ E: 0, t: 'Alkene + HX' }, { E: 1, t: '', ts: true }, { E: 0.62, t: 'Carbocation' }, { E: 0.72, t: '', ts: true }, { E: -0.32, t: 'Product' }],
    hxShift: [{ E: 0, t: 'Alkene + HX' }, { E: 1, t: '', ts: true }, { E: 0.64, t: '2° C⁺' }, { E: 0.72, t: '', ts: true },
              { E: 0.42, t: '3° C⁺' }, { E: 0.52, t: '', ts: true }, { E: -0.32, t: 'Product' }],
    h3o: [{ E: 0, t: 'Alkene + H₃O⁺' }, { E: 1, t: '', ts: true }, { E: 0.62, t: 'Carbocation' }, { E: 0.7, t: '', ts: true },
          { E: 0.12, t: 'Oxonium ion' }, { E: 0.2, t: '', ts: true }, { E: -0.18, t: 'Alcohol' }]
  };

  /* The profile for a reaction's chain, and where each step starts on it. */
  function profileFor(an) {
    if (an.reagent.acid === 'H3O') return { pts: PROFILES.h3o, cuts: [0, 1 / 3, 2 / 3, 1] };
    if (an.shift) return { pts: PROFILES.hxShift, cuts: [0, 1 / 3, 2 / 3, 1] };
    return { pts: PROFILES.hx, cuts: [0, 0.5, 1] };
  }

  return { protonation: protonation, cationDrawn: cationDrawn, attack: attack, oxonium: oxonium, deprotonation: deprotonation,
           shift: shift, chain: chain, PROFILES: PROFILES, profileFor: profileFor, acid: acid };
})();
