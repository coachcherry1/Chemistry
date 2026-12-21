/* add.js: addition reactions of alkenes, computed from the graph (mol.js).
 *
 * The teacher's idea runs the unit: what the π bond attacks decides the
 * path, and the path decides where the groups go and on which faces.
 *
 *   cation   HX (HCl, HBr, HI) and H₃O⁺ (acid-catalyzed hydration). The π
 *            bond takes an H⁺; of the two carbocations it could make, the
 *            more substituted (more stable) one forms: Markovnikov. A 1,2-
 *            hydride or methyl shift happens first when it gives a more
 *            substituted carbocation (react.js, from the SN1/SN2 activity).
 *            The nucleophile (X⁻, or water then a proton transfer) attacks
 *            the flat carbocation from either face: every new chirality
 *            centre comes out both ways.
 *   radical  HBr with peroxides (ROOR): Br goes to the less substituted
 *            carbon (anti-Markovnikov), H to the more substituted; no
 *            carbocation, so no rearrangement; either face. Why is Klein's
 *            chapter 10.
 *
 * analyse(m, key) tells the whole story: the carbons, which one gets the H,
 * the carbocation and its degree, the shift, the capture carbon, the
 * product's constitution and every stereoisomer formed (`isomers`), and a
 * word for the outcome ('one', 'racemic', 'mixture'). Nothing about a
 * product is typed anywhere else; tools/validate.js checks this file
 * against Klein's own examples.
 *
 * same(A, B) decides whether two drawings are the same compound, stereo
 * included, by trying every way to lay one graph on the other (so two
 * drawings of a meso compound match, and a student's drawing matches the
 * model's whatever its atom order). parityAt() reads a configuration from
 * a 2D drawing with wedges and dashes, the way layout.js draws one.
 */

var Add = (function () {
  'use strict';

  var REAGENTS = {
    HCl: { key: 'HCl', text: 'HCl', path: 'cation', acid: 'Cl', nuc: 'NaCl', X: 'Cl', adds: 'H and Cl', name: 'Hydrohalogenation' },
    HBr: { key: 'HBr', text: 'HBr', path: 'cation', acid: 'Br', nuc: 'NaBr', X: 'Br', adds: 'H and Br', name: 'Hydrohalogenation' },
    HI:  { key: 'HI', text: 'HI', path: 'cation', acid: 'I', nuc: 'NaI', X: 'I', adds: 'H and I', name: 'Hydrohalogenation' },
    HBrROOR: { key: 'HBrROOR', text: 'HBr, ROOR', path: 'radical', X: 'Br', adds: 'H and Br', name: 'Hydrobromination with peroxides' },
    H3O: { key: 'H3O', text: 'H₃O⁺', long: 'H₂O, H₂SO₄ (dilute)', path: 'cation', acid: 'H3O', nuc: 'H2O', X: 'O', adds: 'H and OH',
           name: 'Acid-catalyzed hydration' },
    /* through a bridge: the bridge atom's group (bx) ends on the less substituted carbon, the
       nucleophile's group (ny) on the more substituted one, from the opposite face (anti) */
    Br2: { key: 'Br2', text: 'Br₂', path: 'bridge', bridge: 'Br', bx: 'Br', ny: 'Br', nuc: 'Br⁻', anti: true, adds: 'Br and Br', name: 'Halogenation' },
    Cl2: { key: 'Cl2', text: 'Cl₂', path: 'bridge', bridge: 'Cl', bx: 'Cl', ny: 'Cl', nuc: 'Cl⁻', anti: true, adds: 'Cl and Cl', name: 'Halogenation' },
    Br2H2O: { key: 'Br2H2O', text: 'Br₂, H₂O', path: 'bridge', bridge: 'Br', bx: 'Br', ny: 'OH', nuc: 'H₂O', anti: true, adds: 'Br and OH',
              name: 'Halohydrin formation' },
    Cl2H2O: { key: 'Cl2H2O', text: 'Cl₂, H₂O', path: 'bridge', bridge: 'Cl', bx: 'Cl', ny: 'OH', nuc: 'H₂O', anti: true, adds: 'Cl and OH',
              name: 'Halohydrin formation' },
    /* oxymercuration-demercuration: NaBH₄ puts an H where the Hg was, so only the OH's place is set */
    HgOAc: { key: 'HgOAc', text: '1) Hg(OAc)₂, H₂O\n2) NaBH₄', path: 'bridge', bridge: 'Hg', bx: 'H', ny: 'OH', nuc: 'H₂O', anti: false, adds: 'H and OH',
             name: 'Oxymercuration-demercuration' },
    /* anti dihydroxylation: a peroxy acid makes an epoxide, H₃O⁺ opens it from the back side */
    RCO3H: { key: 'RCO3H', text: '1) RCO₃H\n2) H₃O⁺', path: 'bridge', bridge: 'O', bx: 'OH', ny: 'OH', nuc: 'H₂O', anti: true, adds: 'OH and OH',
             name: 'Anti dihydroxylation' },
    /* in one step: both new bonds form at once, from the same face (syn); gl
       goes on the less substituted carbon, gm on the more substituted one */
    BH3: { key: 'BH3', text: '1) BH₃·THF\n2) H₂O₂, NaOH', path: 'onestep', syn: true, gl: 'OH', gm: 'H', adds: 'H and OH',
           name: 'Hydroboration-oxidation' },
    H2: { key: 'H2', text: 'H₂, Pt', path: 'onestep', syn: true, gl: 'H', gm: 'H', adds: 'H and H', name: 'Catalytic hydrogenation' },
    OsO4: { key: 'OsO4', text: '1) OsO₄\n2) NaHSO₃, H₂O', path: 'onestep', syn: true, gl: 'OH', gm: 'OH', adds: 'OH and OH',
            name: 'Syn dihydroxylation' },
    KMnO4: { key: 'KMnO4', text: 'KMnO₄, NaOH (cold)', path: 'onestep', syn: true, gl: 'OH', gm: 'OH', adds: 'OH and OH',
             name: 'Syn dihydroxylation' },
    /* ozonolysis adds in one step too, then cuts the C=C: each of its carbons becomes C=O */
    O3: { key: 'O3', text: '1) O₃\n2) DMS', path: 'onestep', cleave: true, adds: 'an O to each carbon, cutting the C=C', name: 'Ozonolysis' }
  };

  var PATH = {
    cation: 'Through a carbocation',
    bridge: 'Through a bridge',
    onestep: 'In one step',
    radical: 'With peroxides: no carbocation'
  };

  /* -------------------------------------------------------- the alkene */

  /* The C=C of m: { k, a, b }. */
  function alkene(m) {
    for (var k = 0; k < m.bonds.length; k++) {
      var b = m.bonds[k];
      if (b.order === 2 && m.atoms[b.a].el === 'C' && m.atoms[b.b].el === 'C') return { k: k, a: b.a, b: b.b };
    }
    throw new Error('No C=C in ' + Name.name(m));
  }

  /* Carbons on c other than `not` (its partner in the C=C). */
  function others(m, c, not) { return m.carbonsOn(c).filter(function (x) { return x.j !== not; }).length; }

  /* Degree of substitution of the alkene: the carbons on the two vinylic carbons. */
  function substitution(m) {
    var e = alkene(m);
    return others(m, e.a, e.b) + others(m, e.b, e.a);
  }
  var SUBST = ['unsubstituted', 'monosubstituted', 'disubstituted', 'trisubstituted', 'tetrasubstituted'];

  /* The alkene with an H⁺ on carbon `proto`: the carbocation at the other end.
     opts.drawH: the new H as a real atom (for mechanisms). */
  function protonate(m, proto, opts) {
    var e = alkene(m);
    var plus = proto === e.a ? e.b : e.a;
    var out = m.clone();
    out.bonds[e.k].order = 1;
    out.bonds[e.k].cfg = null;
    out.atoms[plus].charge = 1;
    out.atoms[proto].parity = null;
    var h = null;
    if (opts && opts.drawH) {
      h = out.add('H', { id: 'Hplus' });
      out.bond(proto, h, 1);
    } else out.atoms[proto].h++;
    out.plus = plus;
    out.hNew = h;
    return out;
  }

  /* ---------------------------------------------- what adds, by name */

  /* The six additions named in Klein's table of what adds across a C=C.
     groups: [on the less substituted carbon, on the more substituted one]
     (a halogen is drawn as Br). */
  var ADDS = [
    { id: 'hydrohalogenation', name: 'Hydrohalogenation', groups: ['H', 'Br'], adds: 'H and a halogen' },
    { id: 'hydration', name: 'Hydration', groups: ['H', 'OH'], adds: 'H and OH' },
    { id: 'hydrogenation', name: 'Hydrogenation', groups: ['H', 'H'], adds: 'H and H' },
    { id: 'halogenation', name: 'Halogenation', groups: ['Br', 'Br'], adds: 'two halogen atoms' },
    { id: 'halohydrin', name: 'Halohydrin formation', groups: ['Br', 'OH'], adds: 'a halogen and OH' },
    { id: 'dihydroxylation', name: 'Dihydroxylation', groups: ['OH', 'OH'], adds: 'OH and OH' }
  ];
  function addsOf(gLess, gMore) {
    function k(g) { return g === 'Cl' || g === 'I' ? 'Br' : g; }
    var want = [k(gLess), k(gMore)].sort().join();
    return ADDS.filter(function (a) { return a.groups.slice().sort().join() === want; })[0] || null;
  }

  /* The alkene with gLess added to its less substituted carbon and gMore to
     the more substituted one ('H', 'Br', 'Cl', 'I' or 'OH'). Every new atom
     is a real atom, H included, so a drawing can mark it; out.added lists
     them (opts.implicitH: new H atoms stay implicit). No configuration is
     given: these pictures show what adds. */
  function across(m, gLess, gMore, opts) {
    var e = alkene(m), out = m.clone();
    var more = others(m, e.a, e.b) >= others(m, e.b, e.a) ? e.a : e.b, less = more === e.a ? e.b : e.a;
    out.bonds[e.k].order = 1;
    out.bonds[e.k].cfg = null;
    out.added = [];
    [[less, gLess], [more, gMore]].forEach(function (x) {
      var c = x[0], g = x[1];
      out.atoms[c].parity = null;
      /* opts.implicitH: a new H stays implicit, for a plain drawing */
      if (g === 'H' && opts && opts.implicitH) { out.atoms[c].h++; return; }
      var j = out.add(g === 'OH' ? 'O' : g, { id: 'add' + c, h: g === 'OH' ? 1 : 0 });
      out.bond(c, j, 1);
      out.added.push(j);
    });
    return out;
  }

  /* -------------------------------------------------------- the bridge */

  /* The bridged intermediate of reagent R: the C=C becomes a single bond
     and the bridge atom bonds to both carbons (Br⁺, Cl⁺, the protonated
     epoxide's OH⁺, the mercurinium ion's Hg⁺ carrying OAc). opts.epoxide:
     the neutral epoxide before it is protonated. */
  function bridged(m, R, opts) {
    var e = alkene(m), out = m.clone();
    out.bonds[e.k].order = 1;
    out.bonds[e.k].cfg = null;
    out.atoms[e.a].parity = null; out.atoms[e.b].parity = null;
    var el = R.bridge, epox = opts && opts.epoxide;
    var x = out.add(el, { id: 'bridge', charge: epox ? 0 : 1, h: el === 'O' && !epox ? 1 : 0 });
    out.bond(e.a, x, 1);
    out.bond(e.b, x, 1);
    if (el === 'Hg') {
      /* the acetate on the mercury: OC(=O)CH₃ */
      var o1 = out.add('O', { id: 'oac1' }), c1 = out.add('C', { id: 'oac2' }), o2 = out.add('O', { id: 'oac3' }), c2 = out.add('C', { id: 'oac4', h: 3 });
      out.bond(x, o1, 1); out.bond(o1, c1, 1); out.bond(c1, o2, 2); out.bond(c1, c2, 1);
    }
    out.bridge = x;
    return out;
  }

  /* An addition through a bridge: groups bx and ny added to carbons xAt and
     nyAt, anti (bx on a wedge, ny on a dash, in the alkene's frame) when the
     reagent is stereospecific. Returns the one product so drawn. */
  function bridgeProduct(m, R, xAt, nyAt) {
    var p = m.clone(), e = alkene(m);
    p.bonds[e.k].order = 1; p.bonds[e.k].cfg = null;
    p.atoms[e.a].parity = null; p.atoms[e.b].parity = null;
    var marks = {};
    [[xAt, R.bx, 'w'], [nyAt, R.ny, 'd']].forEach(function (g) {
      if (g[1] === 'H') { p.atoms[g[0]].h++; return; }
      var j = p.add(g[1] === 'OH' ? 'O' : g[1], { id: 'nu' + g[0], h: g[1] === 'OH' ? 1 : 0 });
      p.bond(g[0], j, 1);
      marks[j] = g[2];
    });
    if (R.anti) {
      var L = Layout.layout(p, { ref: Layout.layout(m).pos });
      [xAt, nyAt].forEach(function (c) {
        if (!Mol.isCentre(p, c)) return;
        var nb = p.nb(c).map(function (x) { return x.j; });
        if (p.atoms[c].h === 1) nb.push(-1);
        p.atoms[c].parity = { nb: nb, sign: parityAt(p, c, L.pos, marks, nb) };
      });
    }
    return p;
  }

  /* The syn product of a bridge addition (both new groups on one face), as
     a wrong answer: the anti product with one centre turned over, and its
     mirror image if that is a different compound. */
  function syn(an) {
    var p = an.product.clone();
    var c = p.atoms[an.xAt] && p.atoms[an.xAt].parity ? an.xAt : an.at;
    var par = p.atoms[c].parity;
    if (par) p.atoms[c].parity = { nb: par.nb.slice(), sign: -par.sign };
    return dedupe([p, mirror(p)]);
  }

  /* In one step, syn: group gl on carbon lAt and gm on carbon mAt, both on
     the wedge face of the alkene's own drawing. A new H is made a real atom
     for the drawing that sets the faces, then folded back into the carbon's
     H count with its place in the parity kept (-1). */
  function synProduct(m, R, lAt, mAt) {
    var p = m.clone(), e = alkene(m);
    p.bonds[e.k].order = 1; p.bonds[e.k].cfg = null;
    p.atoms[e.a].parity = null; p.atoms[e.b].parity = null;
    var marks = {}, hs = [];
    [[lAt, R.gl], [mAt, R.gm]].forEach(function (g) {
      var j = p.add(g[1] === 'OH' ? 'O' : g[1], { id: 'nu' + g[0], h: g[1] === 'OH' ? 1 : 0 });
      p.bond(g[0], j, 1);
      marks[j] = 'w';
      if (g[1] === 'H') hs.push(j);
    });
    var L = Layout.layout(p, { ref: Layout.layout(m).pos });
    [lAt, mAt].forEach(function (c) {
      if (!Mol.isCentre(p, c)) return;
      var nb = p.nb(c).map(function (x) { return x.j; });
      if (p.atoms[c].h === 1) nb.push(-1);
      p.atoms[c].parity = { nb: nb, sign: parityAt(p, c, L.pos, marks, nb) };
    });
    hs.forEach(function (j) {
      var c = p.nb(j)[0].j;
      p.atoms[c].h++;
      if (p.atoms[c].parity) p.atoms[c].parity.nb = p.atoms[c].parity.nb.map(function (q) { return q === j ? -1 : q; });
    });
    return hs.length ? p.without(hs) : p;
  }

  /* Ozonolysis: every C=C cut, an O put on each of its carbons (C=O). The
     pieces, each with `back` (its atom k was atom back[k] of m, or a new O). */
  function ozonolysis(m) {
    var p = m.clone(), cuts = [];
    p.bonds.forEach(function (b, k) { if (b.order === 2 && p.atoms[b.a].el === 'C' && p.atoms[b.b].el === 'C') cuts.push(k); });
    var ends = [];
    cuts.forEach(function (k) { ends.push(p.bonds[k].a, p.bonds[k].b); });
    p.bonds = p.bonds.filter(function (b, k) { return cuts.indexOf(k) < 0; });
    ends.forEach(function (c) { p.atoms[c].parity = null; p.bond(c, p.add('O', { id: 'oz' + c }), 2); });
    var seen = {}, pieces = [];
    p.atoms.forEach(function (a, i) {
      if (seen[i]) return;
      var comp = [], stack = [i];
      seen[i] = 1;
      while (stack.length) {
        var u = stack.pop();
        comp.push(u);
        p.nb(u).forEach(function (x) { if (!seen[x.j]) { seen[x.j] = 1; stack.push(x.j); } });
      }
      var q = p.without(p.atoms.map(function (x, j) { return j; }).filter(function (j) { return comp.indexOf(j) < 0; }));
      q.back = {};
      Object.keys(q.map).forEach(function (old) { q.back[q.map[old]] = +old < m.atoms.length ? +old : null; });
      pieces.push(q);
    });
    return pieces;
  }

  /* ------------------------------------------------------------ analyse */

  function analyse(m, key) {
    var R = REAGENTS[key];
    if (!R) throw new Error('Unknown reagent ' + key);
    var e = alkene(m);
    var da = others(m, e.a, e.b), db = others(m, e.b, e.a);
    var out = { key: key, reagent: R, path: R.path, a: e.a, b: e.b, alkene: m };
    if (R.path === 'cation') {
      /* the H goes where the more substituted carbocation results */
      var proto = da < db ? e.a : da > db ? e.b : e.a;
      var plus = proto === e.a ? e.b : e.a;
      out.proto = proto; out.plus = plus;
      out.cationDeg = others(m, plus, proto) + 1;
      out.otherDeg = others(m, proto, plus) + 1;
      out.regio = da === db ? 'symmetric' : 'Markovnikov';
      var cat = protonate(m, proto);
      out.cation = cat;
      var shift = React.bestShift(cat, plus);
      out.shift = shift;
      var fin = shift ? React.doShift(cat, plus, shift) : cat;
      var at = shift ? shift.from : plus;
      out.final = fin; out.at = at;
      out.product = React.capture(fin, at, R.nuc, 0);
      if (shift) out.unshifted = React.capture(cat, plus, R.nuc, 0);
      out.touched = [e.a, e.b].concat(shift ? [shift.from] : []);
      if (da === db) {
        /* the other orientation: the same product, or a real tie */
        var cat2 = protonate(m, plus);
        var sh2 = React.bestShift(cat2, proto);
        var p2 = React.capture(sh2 ? React.doShift(cat2, proto, sh2) : cat2, sh2 ? sh2.from : proto, R.nuc, 0);
        out.tie = !same(p2, out.product);
      }
    } else if (R.path === 'bridge') {
      /* the nucleophile opens the bridge at the more substituted carbon
         (it carries more of the + charge); no free carbocation, no shift */
      var nyAt = da > db ? e.a : da < db ? e.b : e.a;
      var xAt = nyAt === e.a ? e.b : e.a;
      out.at = nyAt; out.xAt = xAt; out.proto = xAt; out.plus = null; out.shift = null;
      out.regio = da === db ? 'symmetric' : 'Markovnikov';
      out.bridged = bridged(m, R);
      if (R.bridge === 'O') out.epoxide = bridged(m, R, { epoxide: true });
      out.product = bridgeProduct(m, R, xAt, nyAt);
      out.touched = [e.a, e.b];
      if (da === db && R.bx !== R.ny) out.tie = !sameSkeleton(bridgeProduct(m, R, nyAt, xAt), out.product);
      if (R.anti) {
        /* the bridge on the other face gives the mirror image */
        out.isomers = dedupe([out.product, mirror(out.product)]);
        out.centres = out.touched.filter(function (c) { return Mol.isCentre(out.product, c); });
        out.outcome = !out.centres.length ? 'one' : out.isomers.length === 1 ? 'meso' : 'racemic';
        out.name = describe(out.isomers);
        return out;
      }
    } else if (R.path === 'onestep') {
      out.touched = [e.a, e.b];
      out.shift = null; out.plus = null; out.proto = null;
      if (R.cleave) {
        out.pieces = ozonolysis(m);
        out.isomers = out.pieces;
        out.product = out.pieces[0];
        out.centres = [];
        out.outcome = 'pieces';
        out.regio = 'none';
        /* the same piece twice (a symmetric alkene, or both ends of a diene): two molecules of ... */
        var pn = [], cnt = {};
        out.pieces.forEach(function (q) { var x = Name.name(q); if (!cnt[x]) { cnt[x] = 0; pn.push(x); } cnt[x]++; });
        out.name = pn.map(function (x) { return cnt[x] > 1 ? (['', '', 'two', 'three'][cnt[x]] || cnt[x]) + ' molecules of ' + x : x; }).join(' and ');
        return out;
      }
      /* gm on the more substituted carbon: for BH₃ the H, so the OH ends on
         the less substituted carbon (anti-Markovnikov) */
      var mAt = da > db ? e.a : da < db ? e.b : e.a;
      var lAt = mAt === e.a ? e.b : e.a;
      out.at = mAt; out.xAt = lAt;
      out.regio = da === db ? 'symmetric' : R.gl !== R.gm ? 'anti-Markovnikov' : 'none';
      out.product = synProduct(m, R, lAt, mAt);
      if (da === db && R.gl !== R.gm) out.tie = !sameSkeleton(synProduct(m, R, mAt, lAt), out.product);
      /* the two faces of the C=C are equally open: the mirror image too */
      out.isomers = dedupe([out.product, mirror(out.product)]);
      out.centres = out.touched.filter(function (c) { return Mol.isCentre(out.product, c); });
      out.outcome = !out.centres.length ? 'one' : out.isomers.length === 1 ? 'meso' : 'racemic';
      out.name = describe(out.isomers);
      return out;
    } else if (R.path === 'radical') {
      /* Br on the less substituted carbon, H on the more substituted */
      var brC = da < db ? e.a : da > db ? e.b : e.a;
      var hC = brC === e.a ? e.b : e.a;
      out.proto = hC; out.at = brC; out.plus = null;
      out.regio = da === db ? 'symmetric' : 'anti-Markovnikov';
      var p = m.clone();
      p.bonds[e.k].order = 1; p.bonds[e.k].cfg = null;
      p.atoms[hC].h++;
      var x = p.add(R.X, { id: 'nu0' });
      p.bond(brC, x, 1);
      out.product = p;
      out.touched = [e.a, e.b];
      if (da === db) {
        var q = m.clone();
        q.bonds[e.k].order = 1; q.bonds[e.k].cfg = null;
        q.atoms[brC].h++;
        var x2 = q.add(R.X, { id: 'nu0' });
        q.bond(hC, x2, 1);
        out.tie = !same(q, p);
      }
    }
    /* every stereoisomer: each new chirality centre both ways (a flat
       carbocation or radical is attacked from either face) */
    var prod = out.product;
    out.centres = out.touched.filter(function (c, i, all) { return all.indexOf(c) === i && Mol.isCentre(prod, c); });
    out.isomers = enumerate(prod, out.centres);
    out.outcome = out.centres.length === 0 ? 'one' : out.centres.length === 1 && !hasOldCentre(m) ? 'racemic' : 'mixture';
    out.name = describe(out.isomers);
    return out;
  }

  function hasOldCentre(m) { return m.atoms.some(function (a) { return !!a.parity; }); }

  /* Every parity assignment of the centres, duplicates removed. */
  function enumerate(m, centres) {
    var list = [];
    var n = centres.length;
    for (var mask = 0; mask < (1 << n); mask++) {
      var c = m.clone();
      centres.forEach(function (at, k) {
        var nb = c.nb(at).map(function (x) { return x.j; });
        for (var h = 0; h < c.atoms[at].h; h++) nb.push(-1);
        c.atoms[at].parity = { nb: nb, sign: (mask >> k) & 1 ? -1 : 1 };
      });
      if (!list.some(function (x) { return same(x, c); })) list.push(c);
    }
    return list;
  }

  /* --------------------------------------------------- one compound? */

  /* Drawn H atoms counted on their atom again (play.js keeps them drawn). */
  function fold(m) {
    var gone = [];
    var out = m.clone();
    out.atoms.forEach(function (a, i) {
      if (a.el !== 'H') return;
      var nb = out.nb(i);
      if (nb.length !== 1) return;
      var c = out.atoms[nb[0].j];
      c.h++;
      if (c.parity) c.parity.nb = c.parity.nb.map(function (j) { return j === i ? -1 : j; });
      gone.push(i);
    });
    return gone.length ? out.without(gone) : out;
  }

  /* Every way to lay graph A onto graph B, atom for atom (elements, H
     counts, charges and bond orders all agree). Calls f(map) for each until
     it returns true. */
  function isomorphisms(A, B, f) {
    var n = A.atoms.length;
    if (n !== B.atoms.length || A.bonds.length !== B.bonds.length) return false;
    function inv(m) {
      var lab = m.atoms.map(function (a, i) {
        return a.el + ':' + a.h + ':' + a.charge + ':' + m.nb(i).map(function (x) { return x.order; }).sort().join('');
      });
      for (var r = 0; r < 3; r++) {
        lab = lab.map(function (l, i) {
          return l + '|' + m.nb(i).map(function (x) { return lab[x.j] + '/' + x.order; }).sort().join(',');
        });
        var uniq = {};
        lab.forEach(function (l) { uniq[l] = uniq[l] || ('c' + Object.keys(uniq).length); });
        lab = lab.map(function (l) { return uniq[l]; });
      }
      return lab;
    }
    /* the two graphs must be refined together for the classes to agree */
    var both = new Mol.M();
    A.atoms.forEach(function (a) { both.add(a.el, { h: a.h, charge: a.charge }); });
    A.bonds.forEach(function (b) { both.bond(b.a, b.b, b.order); });
    B.atoms.forEach(function (a) { both.add(a.el, { h: a.h, charge: a.charge }); });
    B.bonds.forEach(function (b) { both.bond(b.a + n, b.b + n, b.order); });
    var cls = inv(both);
    var ca = cls.slice(0, n), cb = cls.slice(n);
    var countA = {}, countB = {};
    ca.forEach(function (c) { countA[c] = (countA[c] || 0) + 1; });
    cb.forEach(function (c) { countB[c] = (countB[c] || 0) + 1; });
    if (Object.keys(countA).some(function (c) { return countA[c] !== countB[c]; })) return false;
    var order = A.atoms.map(function (a, i) { return i; }).sort(function (p, q) { return countA[ca[p]] - countA[ca[q]]; });
    var map = {}, used = {};
    var found = false;
    (function go(k) {
      if (found) return;
      if (k === n) { if (f(map)) found = true; return; }
      var i = order[k];
      for (var j = 0; j < n; j++) {
        if (used[j] || cb[j] !== ca[i]) continue;
        var ok = A.nb(i).every(function (x) {
          if (map[x.j] == null) return true;
          var bk = B.bondBetween(j, map[x.j]);
          return bk >= 0 && B.bonds[bk].order === x.order;
        });
        if (!ok) continue;
        map[i] = j; used[j] = 1;
        go(k + 1);
        delete map[i]; delete used[j];
        if (found) return;
      }
    })(0);
    return found;
  }

  /* The same compound, configuration included? */
  function same(A0, B0) {
    var A = fold(A0), B = fold(B0);
    var la = A.atoms.map(function (a, i) { return Mol.rs(A, i); });
    var lb = B.atoms.map(function (a, i) { return Mol.rs(B, i); });
    var ea = A.bonds.map(function (b, k) { return Mol.ez(A, k); });
    return isomorphisms(A, B, function (map) {
      for (var i = 0; i < la.length; i++) if (la[i] !== lb[map[i]]) return false;
      for (var k = 0; k < A.bonds.length; k++) {
        if (!ea[k]) continue;
        var bk = B.bondBetween(map[A.bonds[k].a], map[A.bonds[k].b]);
        if (Mol.ez(B, bk) !== ea[k]) return false;
      }
      return true;
    });
  }

  /* The same constitution (configuration aside)? */
  function sameSkeleton(A, B) { return isomorphisms(fold(plain(A)), fold(plain(B)), function () { return true; }); }

  /* The same set of compounds? */
  function sameSet(L1, L2) {
    var a = dedupe(L1), b = dedupe(L2);
    return a.length === b.length && a.every(function (x) { return b.some(function (y) { return same(x, y); }); });
  }
  function dedupe(L) { var out = []; L.forEach(function (x) { if (!out.some(function (y) { return same(x, y); })) out.push(x); }); return out; }

  /* The mirror image: every configuration inverted. */
  function mirror(m) {
    var c = m.clone();
    c.atoms.forEach(function (a) { if (a.parity) a.parity = { nb: a.parity.nb.slice(), sign: -a.parity.sign }; });
    return c;
  }

  /* A copy with no configurations (the constitution only). */
  function plain(m) {
    var c = m.clone();
    c.atoms.forEach(function (a) { a.parity = null; });
    c.bonds.forEach(function (b) { b.cfg = null; });
    return c;
  }

  /* ------------------------------------------------------ words for it */

  /* The name of a set of products, as Klein would say it. */
  function describe(list) {
    if (!list.length) return '';
    var base = Name.name(plain(list[0]));
    if (list.length === 1) return Name.name(list[0]) || base;
    /* a ring's cis or trans is kept: both enantiomers share it */
    var n0 = Name.name(list[0]);
    if (/^(cis|trans)-/.test(n0) && Name.name(list[1]) === n0) base = n0;
    if (list.length === 2 && same(list[0], mirror(list[1]))) return base + ' (both enantiomers, in equal amounts)';
    return base + ' (a mixture of stereoisomers)';
  }

  /* ------------------------------------------------ reading a drawing */

  /* The parity sign of atom c in a drawing: positions P (layout units, y up)
     of its drawn neighbours, marks { neighbour: 'w' | 'd' } on its bonds, an
     implicit H (if any) opposite the rest. 0 if a neighbour is missing. */
  function parityAt(m, c, P, marks, nbOrder) {
    var V = {}, sum = [0, 0, 0], ok = true;
    m.nb(c).forEach(function (x) {
      if (!P[x.j] || !P[c]) { ok = false; return; }
      var d = [P[x.j][0] - P[c][0], P[x.j][1] - P[c][1]], l = Math.hypot(d[0], d[1]) || 1;
      var z = marks[x.j] === 'w' ? 0.9 : marks[x.j] === 'd' ? -0.9 : 0;
      V[x.j] = [d[0] / l, d[1] / l, z];
      sum = GEOM.add(sum, GEOM.unit(V[x.j]));
    });
    if (!ok) return 0;
    V[-1] = GEOM.mul(sum, -1);
    var nb = nbOrder || m.nb(c).map(function (x) { return x.j; }).concat(m.atoms[c].h === 1 ? [-1] : []);
    var v = nb.map(function (j) { return V[j]; });
    if (v.length !== 4 || v.some(function (q) { return !q; })) return 0;
    var det = GEOM.det3(GEOM.sub(v[1], v[0]), GEOM.sub(v[2], v[0]), GEOM.sub(v[3], v[0]));
    return det > 0 ? 1 : -1;
  }

  /* ------------------------------------------------------------ synthesis */

  /* Reagents applied in turn (module 5). An addition reagent (REAGENTS) adds
     across the C=C; an elimination reagent (ELIM: NaOEt, t-BuOK) acts on an
     alkyl halide and keeps its major product (React.predict, the SN1/SN2
     activity's model: Zaitsev with NaOEt, Hofmann with t-BuOK, SN2 with NaOEt
     at a 1° carbon). Returns { ok, isomers, steps: [{ key, isomers, mech }] },
     or { ok: false, at, why } naming the step that cannot work. */
  var ELIM = { NaOEt: 'NaOEt', tBuOK: 't-BuOK' };
  function hasCC(m) { return m.bonds.some(function (b) { return b.order === 2 && m.atoms[b.a].el === 'C' && m.atoms[b.b].el === 'C'; }); }
  function route(m, keys) {
    var cur = [m], steps = [];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i], x = cur[0];
      if (!REAGENTS[k]) {
        /* a base or nucleophile of the substitution and elimination activity: its major product */
        var RR = React.REAGENTS[k];
        if (!RR) return { ok: false, at: i, steps: steps, why: 'Unknown reagents: ' + k + '.' };
        var label = ELIM[k] || RR.text;
        if (!React.lg(x)) return { ok: false, at: i, steps: steps, why: label + ' needs a leaving group (a Br on an sp³ carbon) to react; ' + Name.name(Add.plain(x)) + ' has none.' };
        var r = React.predict(x, k), major = r.products.filter(function (q) { return q.role === 'major'; })[0];
        if (!major) return { ok: false, at: i, steps: steps, why: label + ' gives no clear major product here.' };
        if (ELIM[k] && major.mech !== 'E2') {
          return { ok: false, at: i, steps: steps, mech: major.mech,
                   why: label + ' with ' + Name.name(Add.plain(x)) + ' (a ' + r.deg + '° carbon) substitutes (' + major.mech + '): ' + major.name + ', no alkene.' };
        }
        cur = [major.mol];
        steps.push({ key: k, isomers: cur, mech: major.mech, regio: major.regio });
      } else {
        if (!hasCC(x)) return { ok: false, at: i, steps: steps, why: Name.name(Add.plain(x)) + ' has no C=C, so ' + REAGENTS[k].text.replace(/\n/g, ' ') + ' has nothing to add to. Make an alkene first.' };
        var an = analyse(x, k);
        if (an.tie) return { ok: false, at: i, steps: steps, why: 'The two carbons of the C=C are alike: two products would form.' };
        cur = an.isomers;
        steps.push({ key: k, isomers: cur, an: an });
      }
    }
    return { ok: true, isomers: cur, steps: steps };
  }

  return {
    REAGENTS: REAGENTS, PATH: PATH, SUBST: SUBST, ADDS: ADDS, addsOf: addsOf, across: across,
    alkene: alkene, substitution: substitution, protonate: protonate, analyse: analyse, enumerate: enumerate, bridged: bridged, bridgeProduct: bridgeProduct, syn: syn,
    fold: fold, same: same, sameSkeleton: sameSkeleton, sameSet: sameSet, dedupe: dedupe, mirror: mirror, plain: plain,
    describe: describe, parityAt: parityAt, others: others, synProduct: synProduct, ozonolysis: ozonolysis,
    route: route, ELIM: ELIM, hasCC: hasCC
  };
})();
