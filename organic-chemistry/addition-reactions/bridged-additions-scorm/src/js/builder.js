/* builder.js: the student builds the product of an addition, the way the
 * mechanism makes it (words to picture).
 *
 * Path mode follows the teacher's chart, one decision at a time:
 *   0  Which path? Through a carbocation, or (HBr with peroxides) none.
 *   1  Through a carbocation: which carbon takes the H⁺? The carbocation
 *      is drawn, with its degree. With peroxides: which carbon takes the Br?
 *   2  Can the carbocation rearrange? A hydride or methyl shift from a
 *      lettered carbon next door, or none.
 *   3  The nucleophile attacks the carbocation: the product is drawn.
 *   4  Faces: the new group in the page, on a wedge or on a dash, and
 *      "+ enantiomer" when both form.
 * Check compares the student's compounds with add.js's, configuration
 * included (Add.same), and names the slip: the H on the wrong carbon, a
 * shift missed or invented, a wedge on a carbon that is not a chirality
 * centre (Klein's common mistake), the enantiomer missing or added to a
 * single product. Ungraded, each decision is answered at once; graded, the
 * first Check of the finished product is what counts.
 *
 * In one step (BH₃ then H₂O₂, NaOH; H₂ on a metal; OsO₄ or cold KMnO₄): where
 * the B goes (hydroboration only), then the faces of both new groups, syn;
 * a new H is drawn so its face can be set. Ozonolysis is not built here.
 * Through a bridge (Br₂, Cl₂, Br₂ in water, Hg(OAc)₂, a protonated
 * epoxide) the path is followed the same way: which path, which carbon the
 * nucleophile attacks (only when the two new groups differ: it opens the
 * bridge at the more substituted carbon), then the faces of BOTH new groups
 * (anti: one wedge, one dash) and + enantiomer. Check names the slips: syn
 * for anti, the nucleophile on the wrong carbon, the enantiomer missing, an
 * "enantiomer" added to a compound that is its own mirror image.
 *
 * Worked and faded (o.worked: 'all' or a count): the first decisions are
 * worked for the student one at a time. Each starts as its question with a
 * Show step button; pressed, the answer is filled in, the drawing moves on
 * and the reason is written under the question. Nothing is filled in ahead
 * of time, so every problem starts from the alkene. o.shown and o.onShow
 * keep the count across a reload.
 */

var Builder = (function () {
  'use strict';

  function h(tag, attrs, kids) { return App.U.h(tag, attrs, kids); }
  var LETTERS = ['a', 'b', 'c', 'd'];

  function make(m, key, o) {
    o = o || {};
    var an = Add.analyse(m, key);
    var R = Add.REAGENTS[key];
    var e = Add.alkene(m);
    /* one frame for every drawing: the alkene's, so nothing flips between decisions */
    var frame = Layout.layout(m).pos;
    var st = { path: null, pick: null, shift: null, mark: null, mark2: null, enan: false };
    var locked = false;
    /* the decisions in order, and how many are worked (then shown so far) */
    /* two groups placed, then both faces: through a bridge (GX the bridge
       atom's group, GY the nucleophile's) or in one step (GX on the less
       substituted carbon, GY on the more substituted one, syn) */
    var BR = an.path === 'bridge', ONE = an.path === 'onestep', TWO = BR || ONE;
    var GX = ONE ? R.gl : R.bx, GY = ONE ? R.gm : R.ny;
    var twoKinds = TWO && GX !== GY;
    var DEC = an.path === 'radical' ? ['path', 'pick', 'faces'] : TWO ? (twoKinds ? ['path', 'pick', 'faces'] : ['path', 'faces']) : ['path', 'pick', 'shift', 'faces'];
    /* partly worked always leaves the student at least the last decision (OsO₄ or Br₂ has only two) */
    var worked = o.worked === 'all' ? DEC.length : Math.min(o.worked || 0, DEC.length - 1);
    var shown = Math.min(o.shown || 0, worked);
    var ANS = answerFor(m, key);
    function apply(d) {
      if (d === 'path') st.path = ANS.path;
      if (d === 'pick') { st.pick = ANS.pick; if (ANS.path === 'radical') st.shift = 'none'; }
      if (d === 'shift') st.shift = ANS.shift;
      if (d === 'faces') { st.mark = ANS.mark; st.mark2 = ANS.mark2; st.enan = ANS.enan; }
    }
    for (var di = 0; di < shown; di++) apply(DEC[di]);
    function isWorked(d) { return DEC.indexOf(d) >= 0 && DEC.indexOf(d) < worked; }
    function isShown(d) { return DEC.indexOf(d) >= 0 && DEC.indexOf(d) < shown; }
    var paths = (CONFIG.paths || ['cation', 'radical']).slice();
    var node = h('div', { class: 'builder' });
    node.__builder = true;
    var pic = h('div', { class: 'b-pic' });
    var side = h('div', { class: 'b-side' });
    var showBox = h('div', { class: 'b-show', hidden: true });
    node.appendChild(h('div', { class: 'b-grid' }, [pic, side]));
    node.appendChild(showBox);

    function say(t, k) { if (o.say) o.say(t, k); }
    function graded() { return !!o.graded; }

    /* ------------------------------------------------------ what is built */

    function vinylName(c) { return 'the ' + ['CH₂', 'CH', 'C'][Add.others(m, c, c === e.a ? e.b : e.a)] + ' end'; }

    function cationOf(proto) { return Add.protonate(m, proto); }

    /* the shifts on offer from the carbocation at c: [{ kind, from, group, letter }] */
    function shiftsFor(cat, c) {
      var out = [];
      cat.carbonsOn(c).forEach(function (x, n) {
        var j = x.j;
        if (cat.hCount(j) > 0) out.push({ kind: 'H', from: j, n: n });
        cat.carbonsOn(j).forEach(function (y) {
          if (y.j === c) return;
          if (cat.atoms[y.j].h === 3 && cat.carbonsOn(y.j).length === 1 && !out.some(function (s) { return s.kind === 'CH3' && s.from === j; })) out.push({ kind: 'CH3', from: j, group: y.j, n: n });
        });
      });
      var letters = {};
      var k = 0;
      out.forEach(function (s) { if (letters[s.from] == null) letters[s.from] = LETTERS[k++]; s.letter = letters[s.from]; });
      return out;
    }

    var ION = { Br: 'bromonium ion', Cl: 'chloronium ion', Hg: 'mercurinium ion', O: 'protonated epoxide' };
    function grp(g) { return g === 'OH' ? 'OH' : g; }
    function nucB() { return R.ny === 'OH' ? 'water' : R.ny + '⁻'; }

    /* The product the student's choices make (no configuration yet). */
    function built() {
      if (TWO || st.path === 'bridge' || st.path === 'onestep') {
        if (st.path !== an.path) return null;
        /* a bridge: the pick is where the nucleophile attacks; one step: where GX (the B) goes */
        var ny = twoKinds ? (ONE ? (st.pick == null ? null : st.pick === e.a ? e.b : e.a) : st.pick) : an.at;
        if (ny == null) return null;
        var xa = ny === e.a ? e.b : e.a;
        var q = m.clone();
        q.bonds[e.k].order = 1; q.bonds[e.k].cfg = null;
        q.atoms[e.a].parity = null; q.atoms[e.b].parity = null;
        var ix = {}, hs = [];
        [[xa, GX, 'xi'], [ny, GY, 'nu']].forEach(function (g) {
          /* a new H is drawn in one step, so its face can be set */
          if (g[1] === 'H' && !ONE) { q.atoms[g[0]].h++; return; }
          var j = q.add(g[1] === 'OH' ? 'O' : g[1], { id: 'nu' + g[0], h: g[1] === 'OH' ? 1 : 0 });
          q.bond(g[0], j, 1);
          ix[g[2]] = j;
          if (g[1] === 'H') hs.push(j);
        });
        return { mol: q, at: ny, xAt: xa, nu: ix.nu, xi: ix.xi, hs: hs, bridge: true };
      }
      if (st.path === 'radical') {
        if (st.pick == null) return null;
        var p = m.clone(), other = st.pick === e.a ? e.b : e.a;
        p.bonds[e.k].order = 1; p.bonds[e.k].cfg = null;
        p.atoms[other].h++;
        var x = p.add(R.X, { id: 'nu0' });
        p.bond(st.pick, x, 1);
        return { mol: p, at: st.pick, nu: x };
      }
      if (st.pick == null || st.shift == null) return null;
      var cat = cationOf(st.pick), plus = st.pick === e.a ? e.b : e.a;
      var fin = cat, at = plus;
      if (st.shift !== 'none') { fin = React.doShift(cat, plus, st.shift); at = st.shift.from; }
      var prod = React.capture(fin, at, R.nuc, 0);
      return { mol: prod, at: at, nu: fin.atoms.length };
    }

    /* The student's compounds: the built product with its configuration
       read off the drawing, and its enantiomer if asked for. */
    function compounds(b, L) {
      if (b.bridge) {
        var mk = {};
        if (st.mark && b.xi != null) mk[b.xi] = st.mark;
        if (st.mark2 && b.nu != null) mk[b.nu] = st.mark2;
        var q = b.mol.clone();
        [[b.xAt, b.xi], [b.at, b.nu]].forEach(function (g) {
          if (g[1] == null || !mk[g[1]] || !Mol.isCentre(q, g[0])) return;
          var nb2 = q.nb(g[0]).map(function (x) { return x.j; });
          if (q.atoms[g[0]].h === 1) nb2.push(-1);
          q.atoms[g[0]].parity = { nb: nb2, sign: Add.parityAt(q, g[0], L.pos, mk, nb2) };
        });
        if (b.hs && b.hs.length) {
          /* the drawn H atoms go back into their carbons' H counts */
          b.hs.forEach(function (j) {
            var c = q.nb(j)[0].j;
            q.atoms[c].h++;
            if (q.atoms[c].parity) q.atoms[c].parity.nb = q.atoms[c].parity.nb.map(function (x) { return x === j ? -1 : x; });
          });
          q = q.without(b.hs);
        }
        return st.enan ? [q, Add.mirror(q)] : [q];
      }
      var marks = {};
      if (st.mark) marks[b.nu] = st.mark;
      var p = b.mol.clone();
      if (st.mark && Mol.isCentre(p, b.at)) {
        var nb = p.nb(b.at).map(function (x) { return x.j; });
        if (p.atoms[b.at].h === 1) nb.push(-1);
        p.atoms[b.at].parity = { nb: nb, sign: Add.parityAt(p, b.at, L.pos, marks, nb) };
      }
      return st.enan ? [p, Add.mirror(p)] : [p];
    }

    /* --------------------------------------------------------- judging */

    function judge() {
      if (st.path && st.path !== an.path && (TWO || st.path === 'bridge' || st.path === 'onestep')) {
        return { ok: false, kind: 'path', msg: ONE ? R.text + ' adds in one step: both new bonds form at once, with no carbocation and no bridge, and the two new groups end up syn.'
          : BR ? R.text + ' makes a bridge (a ' + ION[R.bridge] + '), not a free carbocation: no rearrangement, and the two new groups end up anti.'
          : st.path === 'onestep' ? R.text + ' gives an H⁺, and an H⁺ makes a carbocation. Only BH₃, H₂ on a metal, OsO₄ (or cold KMnO₄) and O₃ add in one step.'
          : R.text + ' gives an H⁺, and an H⁺ makes a carbocation, not a bridge. Only Br₂, Cl₂, Hg(OAc)₂ and a protonated epoxide make bridges.' };
      }
      var b = built();
      if (b && b.bridge) return judgeBridge(b);
      if (!b) return { ok: false, msg: 'Finish building first: answer every question on the right.', unfinished: true };
      var wantPath = an.path;
      if (st.path !== wantPath) {
        return { ok: false, kind: 'path', msg: wantPath === 'radical'
          ? 'With peroxides (ROOR), HBr does not go through a carbocation: the Br goes to the less substituted carbon (anti-Markovnikov).'
          : R.text + ' has no peroxides: the π bond takes an H⁺ and a carbocation forms.' };
      }
      if (!Add.sameSkeleton(b.mol, an.product)) {
        if (wantPath === 'radical') return { ok: false, kind: 'regio', msg: 'With peroxides the Br goes to the less substituted carbon of the C=C (anti-Markovnikov), and the H to the more substituted one.' };
        if (st.pick !== an.proto && an.regio !== 'symmetric') {
          var cat = cationOf(st.pick);
          return { ok: false, kind: 'regio', msg: 'That H made a ' + Chart.degreeWord(cat, cat.plus) + '. Markovnikov: the H goes to the carbon that leaves the more stable (more substituted) carbocation.' };
        }
        if (an.shift && st.shift === 'none') return { ok: false, kind: 'shift', msg: 'The ' + Chart.degreeWord(an.cation, an.plus) + ' sits next to a carbon whose ' + (an.shift.kind === 'H' ? 'H' : 'CH₃') + ' can move over (a ' + (an.shift.kind === 'H' ? 'hydride' : 'methyl') + ' shift), making a 3° carbocation. It rearranges first.' };
        if (!an.shift && st.shift !== 'none') return { ok: false, kind: 'shift', msg: 'That shift would not make a more stable carbocation, so it does not happen. The carbocation stays where it is.' };
        return { ok: false, kind: 'shift', msg: 'A different group shifts: the one that makes the most stable (3°) carbocation.' };
      }
      var L = Layout.layout(b.mol, { ref: frame });
      var centre = Mol.isCentre(b.mol, b.at);
      if (st.mark && !centre) return { ok: false, kind: 'wedge', msg: 'The carbon with the new ' + groupText() + ' is not a chirality centre (two of its groups are the same), so its bonds are drawn in the page: no wedge or dash. That is Klein’s common mistake.' };
      if (centre && !st.mark) return { ok: false, kind: 'stereo', msg: 'The carbon with the new ' + groupText() + ' is a chirality centre. Show its configuration with a wedge or a dash.' };
      var mine = compounds(b, L);
      if (Add.sameSet(mine, an.isomers)) return { ok: true, msg: 'Right: ' + an.name + '.' };
      if (an.isomers.length === 2 && mine.length === 1) return { ok: false, kind: 'racemic', msg: 'The carbocation is flat: the ' + nucWord() + ' attacks the top face and the bottom face equally, so the new chirality centre forms both ways. Add the enantiomer.' };
      if (an.isomers.length === 1 && mine.length === 2) return { ok: false, kind: 'racemic', msg: 'No chirality centre forms, so there is only one product: no enantiomer.' };
      return { ok: false, kind: 'stereo', msg: 'Not that set of stereoisomers. Look at which carbons are chirality centres.' };
    }
    function groupText() { return R.X === 'O' ? 'OH' : R.X; }

    function judgeBridge(b) {
      if (!Add.sameSkeleton(compounds(b, Layout.layout(b.mol, { ref: frame }))[0], an.product)) return { ok: false, kind: 'regio', msg: ONE
        ? 'The B goes to the less substituted carbon (H is more electronegative than B, so the H goes to the carbon that holds δ+ better), and the OH later takes its place: anti-Markovnikov.'
        : 'The bridge opens at the more substituted carbon: it carries more of the + charge. The ' + grp(R.ny) + ' goes there, the ' + grp(R.bx) + ' on the other carbon.' };
      var L = Layout.layout(b.mol, { ref: frame });
      var gs = [[b.xAt, b.xi, st.mark, GX], [b.at, b.nu, st.mark2, GY]];
      for (var k = 0; k < gs.length; k++) {
        var g = gs[k];
        if (g[1] == null) continue;
        var centre = Mol.isCentre(b.mol, g[0]);
        if (g[2] && !centre) return { ok: false, kind: 'wedge', msg: 'The carbon with the ' + grp(g[3]) + ' on ' + LET[k] + ' is not a chirality centre (two of its groups are the same), so that bond is drawn in the page: no wedge or dash.' };
        if (centre && !g[2]) return { ok: false, kind: 'stereo', msg: 'The carbon with the ' + grp(g[3]) + ' on ' + LET[k] + ' is a chirality centre. Show its configuration with a wedge or a dash.' };
      }
      var both = gs.every(function (g) { return g[1] != null && Mol.isCentre(b.mol, g[0]); });
      if (R.anti && both && st.mark === st.mark2) return { ok: false, kind: 'syn', msg: 'Both groups on the same face is syn addition. The bridge is opened from the back side: anti, one group on a wedge and the other on a dash.' };
      if (R.syn && both && st.mark !== st.mark2) return { ok: false, kind: 'anti', msg: 'One group on a wedge and the other on a dash is anti addition. In one step both new bonds form at once, from the same face: syn, both on wedges (or both on dashes).' };
      var mine = compounds(b, L);
      if (Add.sameSet(mine, an.isomers)) return { ok: true, msg: 'Right: ' + an.name + '.' };
      if (an.isomers.length === 2 && mine.length === 1) return { ok: false, kind: 'racemic', msg: ONE ? 'Both faces of the C=C are equally open, so both enantiomers form. Add the enantiomer.'
        : 'The bridge forms on either face of the C=C equally, so both enantiomers form. Add the enantiomer.' };
      if (an.isomers.length === 1 && mine.length === 2) return { ok: false, kind: 'meso', msg: Add.same(mine[0], mine[1]) ? 'Those two drawings are one compound: it is the same as its mirror image, so there is no enantiomer to add.' : 'Only one compound forms here: no enantiomer.' };
      return { ok: false, kind: 'stereo', msg: R.anti ? 'Not that set of stereoisomers. The two new groups end up anti: one on a wedge, the other on a dash.' : 'Not that set of stereoisomers. Look at which carbons are chirality centres.' };
    }
    var LET = ['a', 'b'];

    /* why each worked decision is what it is, from the model */
    function reason(d) {
      if (BR) return reasonBridge(d);
      if (ONE) return reasonOne(d);
      var gt = groupText();
      if (d === 'path') return an.path === 'radical' ? 'ROOR is a peroxide. With peroxides, HBr does not make a carbocation.'
        : 'There are no peroxides (ROOR), so the π bond takes an H⁺ and a carbocation forms.';
      if (d === 'pick') {
        if (an.path === 'radical') return 'With peroxides the Br goes on the less substituted carbon, ' + vinylName(an.at) + ' (anti-Markovnikov). The H goes on the other carbon.';
        if (an.regio === 'symmetric') return 'Both carbons of the C=C give the same carbocation, so the H can go on either one.';
        var other = an.proto === e.a ? e.b : e.a;
        var worse = cationOf(other);
        return 'The H goes on ' + vinylName(an.proto) + '. That leaves a ' + Chart.degreeWord(cationOf(an.proto), other)
          + '; on ' + vinylName(other) + ' it would leave only a ' + Chart.degreeWord(worse, worse.plus) + '. The more stable carbocation forms (Markovnikov).';
      }
      if (d === 'shift') {
        if (!an.shift) return an.cationDeg === 3 ? 'It is already a 3° carbocation: no shift makes it more stable, so it stays.'
          : 'No shift from a carbon next door would make a more stable carbocation, so it stays.';
        var plus = an.proto === e.a ? e.b : e.a;
        var L = shiftsFor(cationOf(an.proto), plus).filter(function (x) { return x.from === an.shift.from && x.kind === an.shift.kind; })[0].letter;
        return 'A ' + (an.shift.kind === 'H' ? 'hydride' : 'methyl') + ' shift from ' + L + ': the ' + (an.shift.kind === 'H' ? 'H' : 'CH₃')
          + ' on ' + L + ' moves over with its pair of electrons, and the + moves to ' + L + '. That makes a 3° carbocation, which is more stable.';
      }
      if (d === 'faces') {
        if (!an.centres.length) return 'The carbon with the new ' + gt + ' is not a chirality centre (two of its groups are the same), so its bonds are drawn in the page: one product.';
        return an.path === 'radical'
          ? 'The carbon with the new Br is a chirality centre, and both configurations form equally: draw a wedge and add the enantiomer (a racemic mixture).'
          : 'The carbon with the new ' + gt + ' is a chirality centre. The flat carbocation is attacked from either face equally, so both enantiomers form: draw a wedge and add the enantiomer (a racemic mixture).';
      }
      return '';
    }
    function reasonBridge(d) {
      var ion = ION[R.bridge];
      if (d === 'path') return R.text + (R.bridge === 'O' ? ': the peroxy acid gives the π bond an O (an epoxide), and H₃O⁺ protonates it into a bridge, a ' : ' makes a bridge, a ') + ion + ', with no free carbocation.';
      if (d === 'pick') {
        if (an.regio === 'symmetric') return 'Both carbons of the bridge are alike: ' + nucB() + ' can open either one.';
        return nucB().charAt(0).toUpperCase() + nucB().slice(1) + ' opens the bridge at ' + vinylName(an.at) + ', the more substituted carbon: it carries more of the + charge. The ' + grp(R.ny) + ' goes there, the ' + grp(R.bx) + ' on the other carbon.';
      }
      if (d === 'faces') {
        if (!an.centres.length) return 'No chirality centre forms: every bond is drawn in the page, and there is one product.';
        if (!R.anti) return 'The carbon with the OH is a chirality centre, and the bridge forms on either face equally: draw a wedge and add the enantiomer.';
        if (an.outcome === 'meso') return 'The bridge is opened from the back side: anti, one group on a wedge and the other on a dash. This product has a mirror plane: one meso compound, no enantiomer.';
        return 'The bridge is opened from the back side: anti, ' + (an.centres.length === 2 ? 'one group on a wedge and the other on a dash' : 'shown on the chirality centre with a wedge or dash') + '. The bridge forms on either face of the C=C equally, so the enantiomer forms too.';
      }
      return '';
    }
    function reasonOne(d) {
      if (d === 'path') return R.text + ' adds in one step: both new bonds form at the same moment, with no carbocation and no bridge, so nothing rearranges.';
      if (d === 'pick') return 'The B goes to ' + vinylName(an.xAt) + ', the less substituted carbon: H is more electronegative than B, so the H moves to the carbon that holds δ+ better, the more substituted one; and the bulky B fits better at the less crowded carbon. H₂O₂, NaOH then puts the OH where the B was (anti-Markovnikov).';
      if (d === 'faces') {
        if (!an.centres.length) return 'No chirality centre forms: every bond is drawn in the page, and there is one product.';
        return 'Both new bonds form at once, from the same face: syn, both new groups on wedges. Either face of the C=C can be attacked equally, so the enantiomer forms too.';
      }
      return '';
    }
    function showStep() {
      if (locked || shown >= worked) return;
      apply(DEC[shown]);
      shown++;
      if (o.onShow) o.onShow(shown);
      say('', '');
      paint();
      if (shown === DEC.length && o.onCheck) { var r = judge(); r.worked = true; o.onCheck(r); }
    }
    function showButton() {
      return h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary b-show-step', disabled: locked, text: 'Show this step', onclick: showStep })]);
    }
    function why(d) { return h('p', { class: 'b-why' }, [h('b', { text: 'Worked: ' }), reason(d)]); }
    function letterBadge(t) { return h('span', { class: 'letter-badge', text: t }); }
    function nucWord() { return R.X === 'O' ? 'water' : R.X + '⁻'; }

    /* ------------------------------------------------------------ drawing */

    /* the carbocation as it stands: lettered while the shift is undecided,
       the shifted one after a shift */
    function cationFig() {
      var cat = Add.protonate(m, st.pick, { drawH: true });
      var plus = cat.plus, num = {};
      var offer = shiftsFor(cationOf(st.pick), plus);
      if (st.shift == null) offer.forEach(function (s) { num[s.from] = s.letter; });
      else if (st.shift !== 'none') {
        /* the letter stays on the carbon the group came from, where the + is now */
        offer.forEach(function (s) { if (s.from === st.shift.from) num[s.from] = s.letter; });
        cat = React.doShift(cat, plus, st.shift); plus = st.shift.from;
      }
      return h('figure', { class: 'mol-card' }, [Draw.mol(cat, { mech: true, letters: num, ref: frame, label: 'The carbocation: ' + Chart.degreeWord(cat, plus), cls: 'b-mol' }),
        h('figcaption', { class: 'name', text: (st.shift && st.shift !== 'none' ? 'after the shift: ' : '') + Chart.degreeWord(cat, plus) })]);
    }

    /* the bridge, drawn in the alkene's frame; its two carbons clickable while
       the student decides where the nucleophile attacks */
    function bridgeFig(picks) {
      /* in one step there is no intermediate: the alkene itself */
      var d0 = ONE ? Draw.mol(m, { ref: frame, pick: picks, label: 'The alkene: no intermediate forms', cls: 'b-mol' })
        : Draw.mol(an.bridged, { mech: true, ref: frame, pick: picks, label: 'The ' + ION[R.bridge], cls: 'b-mol' });
      if (picks) {
        d0.addEventListener('click', function (ev) { var t = ev.target.closest('.m-pick'); if (t) pick(+t.getAttribute('data-drop')); });
        d0.addEventListener('keydown', function (ev) {
          if (ev.key !== 'Enter' && ev.key !== ' ') return;
          var t = ev.target.closest('.m-pick'); if (t) { ev.preventDefault(); pick(+t.getAttribute('data-drop')); }
        });
      }
      return h('figure', { class: 'mol-card' }, [d0, h('figcaption', { class: 'name', text: ONE ? 'no intermediate: one step' : 'the ' + ION[R.bridge] })]);
    }

    function paint() {
      pic.innerHTML = '';
      side.innerHTML = '';
      var b = built();
      var row = h('div', { class: 'b-row' });
      if (TWO && st.path === an.path) {
        if (!b) {
          var pk = {};
          if (!isWorked('pick')) [e.a, e.b].forEach(function (c) { pk[c] = vinylName(c); });
          row.appendChild(bridgeFig(pk));
        } else {
          row.appendChild(bridgeFig(null));
          var LB = Layout.layout(b.mol, { ref: frame });
          LB.wedge = {};
          if (st.mark && b.xi != null) LB.wedge[b.mol.bondBetween(b.xAt, b.xi)] = { from: b.xAt, type: st.mark };
          if (st.mark2 && b.nu != null) LB.wedge[b.mol.bondBetween(b.at, b.nu)] = { from: b.at, type: st.mark2 };
          var listB = compounds(b, LB);
          var lets = {}; lets[b.xAt] = 'a'; lets[b.at] = 'b';
          row.appendChild(h('span', { class: 'b-arrow', text: '⟶' }));
          var kidsB = [Draw.mol(b.mol, { layout: LB, letters: lets, label: 'Your product: ' + Name.name(Add.plain(b.mol)), cls: 'b-mol' })];
          if (listB.length === 2) {
            kidsB.push(h('span', { class: 'plus', text: '+' }));
            kidsB.push(Draw.mol(listB[1], { ref: frame, label: 'its enantiomer', cls: 'b-mol' }));
          }
          row.appendChild(h('figure', { class: 'mol-card' }, [h('div', { class: 'iso-row' }, kidsB), h('figcaption', { class: 'name', text: 'your product' })]));
        }
        pic.appendChild(h('div', { class: 'mol-wrap big' }, [row]));
        side.appendChild(steps());
        return;
      }
      if (st.path === 'cation' && st.pick != null) row.appendChild(cationFig());
      if (b) {
        var L = Layout.layout(b.mol, { ref: frame });
        L.wedge = {};
        if (st.mark) L.wedge[b.mol.bondBetween(b.at, b.nu)] = { from: b.at, type: st.mark };
        var list = compounds(b, L);
        if (row.children.length) row.appendChild(h('span', { class: 'b-arrow', text: '⟶' }));
        var prodKids = [Draw.mol(b.mol, { layout: L, label: 'Your product: ' + Name.name(Add.plain(b.mol)), cls: 'b-mol' })];
        if (list.length === 2) {
          prodKids.push(h('span', { class: 'plus', text: '+' }));
          prodKids.push(Draw.mol(list[1], { ref: frame, label: 'its enantiomer', cls: 'b-mol' }));
        }
        row.appendChild(h('figure', { class: 'mol-card' }, [h('div', { class: 'iso-row' }, prodKids), h('figcaption', { class: 'name', text: 'your product' })]));
      } else if (!(st.path === 'cation' && st.pick != null)) {
        var picks = {};
        if (st.path && !isWorked('pick')) [e.a, e.b].forEach(function (c) { picks[c] = vinylName(c); });
        var fig = h('figure', { class: 'mol-card' }, [Draw.mol(m, { pick: picks, label: 'Bond-line formula of ' + molName(m), cls: 'b-mol' }),
          h('figcaption', { class: 'name', text: molName(m) + ' + ' + R.text })]);
        var d = fig.querySelector('svg');
        d.addEventListener('click', function (ev) { var t = ev.target.closest('.m-pick'); if (t) pick(+t.getAttribute('data-drop')); });
        d.addEventListener('keydown', function (ev) {
          if (ev.key !== 'Enter' && ev.key !== ' ') return;
          var t = ev.target.closest('.m-pick'); if (t) { ev.preventDefault(); pick(+t.getAttribute('data-drop')); }
        });
        row.appendChild(fig);
      }
      pic.appendChild(h('div', { class: 'mol-wrap big' }, [row]));
      side.appendChild(steps());
    }

    function stepRow(n, text, done, kids) {
      return h('li', { class: 'b-step' + (done ? ' done' : '') }, [h('p', { class: 'b-q' }, [h('span', { class: 'b-n', text: String(n) }), text])].concat(kids || []));
    }

    function steps() {
      var ol = h('ol', { class: 'b-steps' });
      /* 0: the path */
      var pathNames = { cation: 'Through a carbocation', radical: 'With peroxides: no carbocation', bridge: 'Through a bridge', onestep: 'In one step' };
      /* a worked decision: Show step until shown, then its reason */
      function kidsFor(d, kids) {
        if (!isWorked(d)) return kids;
        if (!isShown(d)) return [showButton()];
        return (kids || []).concat([why(d)]);
      }
      var click = isWorked('pick') ? '' : ' Click it in the drawing.';
      ol.appendChild(stepRow(1, 'Which path?', st.path != null, kidsFor('path', [h('div', { class: 'chips' }, paths.map(function (p) {
        return h('button', { type: 'button', class: 'chip' + (st.path === p ? ' current' : ''), 'aria-pressed': st.path === p ? 'true' : 'false', disabled: locked || isWorked('path'),
          onclick: function () { choosePath(p); } }, [pathNames[p]]);
      }))])));
      if (!st.path) return ol;
      if (TWO || st.path === 'bridge' || st.path === 'onestep') {
        if (st.path !== an.path) return checkRow(ol);
        return bridgeRows(ol, kidsFor, click);
      }
      if (st.path === 'radical') {
        ol.appendChild(stepRow(2, 'Which carbon of the C=C takes the Br?' + click, st.pick != null,
          kidsFor('pick', st.pick != null && !isWorked('pick') ? [h('p', { class: 'b-a', text: 'Br on ' + vinylName(st.pick) + '; H on the other carbon.' })] : null)));
      } else {
        ol.appendChild(stepRow(2, 'Step 1: the π bond takes an H⁺. Which carbon gets the H?' + click, st.pick != null,
          kidsFor('pick', st.pick != null && !isWorked('pick') ? [h('p', { class: 'b-a', text: 'H on ' + vinylName(st.pick) + ': ' + Chart.degreeWord(cationOf(st.pick), st.pick === e.a ? e.b : e.a) + '.' })] : null)));
        if (st.pick != null) {
          var cat = cationOf(st.pick), plus = st.pick === e.a ? e.b : e.a;
          var opts = shiftsFor(cat, plus);
          var off = locked || isWorked('shift');
          var btns = [h('button', { type: 'button', class: 'chip' + (st.shift === 'none' ? ' current' : ''), disabled: off, onclick: function () { chooseShift('none'); } }, ['No: it stays'])]
            .concat(opts.map(function (s) {
              var on = st.shift && st.shift !== 'none' && st.shift.from === s.from && st.shift.kind === s.kind;
              return h('button', { type: 'button', class: 'chip' + (on ? ' current' : ''), disabled: off, onclick: function () { chooseShift(s); },
                'aria-label': (s.kind === 'H' ? 'Hydride shift from ' : 'Methyl shift from ') + s.letter }, [(s.kind === 'H' ? 'Hydride shift from ' : 'Methyl shift from '), letterBadge(s.letter)]);
            }));
          ol.appendChild(stepRow(3, opts.length ? 'Can the carbocation rearrange? The carbons next to it are lettered in the drawing.' : 'Can the carbocation rearrange?', st.shift != null,
            kidsFor('shift', [h('div', { class: 'chips' }, btns)])));
        }
      }
      var b = built();
      if (!b) return ol;
      ol.appendChild(stepRow(st.path === 'radical' ? 3 : 4, st.path === 'radical' ? 'The H goes to the other carbon. The product is drawn.'
        : 'Step 2: ' + nucWord() + ' attacks the carbocation' + (R.X === 'O' ? ' (then a second water takes an H⁺ off the O)' : '') + '. The product is drawn.', true));
      var gt = groupText();
      var foff = locked || isWorked('faces');
      var seg = h('div', { class: 'seg', role: 'group', 'data-g': 'mark', 'aria-label': 'The bond to the new ' + gt }, [['in the page', null], ['wedge', 'w'], ['dash', 'd']].map(function (x) {
        return h('button', { type: 'button', class: 'mini', 'aria-pressed': st.mark === x[1] ? 'true' : 'false', disabled: foff,
          onclick: function () { st.mark = x[1]; paint(); } }, [x[0]]);
      }));
      var en = h('button', { type: 'button', class: 'mini', 'aria-pressed': st.enan ? 'true' : 'false', disabled: foff,
        onclick: function () { st.enan = !st.enan; paint(); } }, ['+ enantiomer']);
      ol.appendChild(stepRow(st.path === 'radical' ? 4 : 5, 'Faces: draw the bond to the ' + gt + ', and add the enantiomer if both form.', isShown('faces'),
        kidsFor('faces', [h('div', { class: 'b-faces' }, [h('span', { class: 'chips-label', text: gt + ':' }), seg, en])])));
      return checkRow(ol);
    }

    function checkRow(ol) {
      if (worked === DEC.length) return ol;      /* a worked example has no Check */
      var chk = h('button', { type: 'button', class: 'primary b-check', disabled: locked, text: graded() ? 'Check (counts)' : 'Check' });
      chk.addEventListener('click', function () {
        var r = judge();
        if (r.unfinished) { say(r.msg, 'bad'); return; }
        if (o.onCheck) o.onCheck(r);
      });
      ol.appendChild(h('li', { class: 'b-step' }, [h('div', { class: 'btnrow' }, [chk])]));
      return ol;
    }

    /* the rows of a bridge: where the nucleophile attacks, then both faces */
    function bridgeRows(ol, kidsFor, click) {
      var n = 2;
      if (twoKinds) {
        ol.appendChild(stepRow(n++, ONE ? 'Which carbon gets the B (the OH takes its place later)?' + click
          : 'The bridge (' + ION[R.bridge] + ') forms. Which carbon does ' + nucB() + ' attack?' + click, st.pick != null,
          kidsFor('pick', st.pick != null && !isWorked('pick') ? [h('p', { class: 'b-a', text: ONE ? 'B (then OH) on ' + vinylName(st.pick) + '; H on the other carbon.'
            : grp(R.ny) + ' on ' + vinylName(st.pick) + '; ' + grp(R.bx) + ' on the other carbon.' })] : null)));
      }
      var b = built();
      if (!b) return ol;
      ol.appendChild(stepRow(n++, ONE ? 'One step, one face: no intermediate, no rearrangement.' +
        (key === 'BH3' ? ' H₂O₂, NaOH then puts an OH where the B was.' : '') + ' The product is drawn, its carbons lettered a and b.'
        : (twoKinds ? '' : 'The bridge (' + ION[R.bridge] + ') forms. ') + 'The back of the bridge is opened by ' + nucB() +
        (R.ny === 'OH' ? ' (then a proton transfer)' : '') + (R.bridge === 'Hg' ? '; NaBH₄ then puts an H where the Hg was' : '') + '. The product is drawn, its two carbons lettered a and b.', true));
      var foff = locked || isWorked('faces');
      var segs = [];
      [['mark', b.xi, GX, 'a'], ['mark2', b.nu, GY, 'b']].forEach(function (g) {
        if (g[1] == null) return;
        segs.push(h('span', { class: 'chips-label', text: grp(g[2]) + ' on ' + g[3] + ':' }));
        segs.push(h('div', { class: 'seg', role: 'group', 'data-g': g[0], 'aria-label': 'The bond to the ' + grp(g[2]) + ' on carbon ' + g[3] }, [['in the page', null], ['wedge', 'w'], ['dash', 'd']].map(function (x) {
          return h('button', { type: 'button', class: 'mini', 'aria-pressed': st[g[0]] === x[1] ? 'true' : 'false', disabled: foff,
            onclick: function () { st[g[0]] = x[1]; paint(); } }, [x[0]]);
        })));
      });
      segs.push(h('button', { type: 'button', class: 'mini', 'aria-pressed': st.enan ? 'true' : 'false', disabled: foff,
        onclick: function () { st.enan = !st.enan; paint(); } }, ['+ enantiomer']));
      ol.appendChild(stepRow(n++, 'Faces: draw the bonds to the new groups, and add the enantiomer if it forms.', isShown('faces'),
        kidsFor('faces', [h('div', { class: 'b-faces' }, segs)])));
      return checkRow(ol);
    }

    /* ---------------------------------------------------------- choices */

    function choosePath(p) {
      if (locked) return;
      if (!graded() && p !== an.path) {
        say(ONE ? 'Look at the reagent again: ' + R.text + ' adds in one step: both new bonds form at once, with no carbocation and no bridge.'
          : p === 'onestep' ? 'In one step means no intermediate at all. Only BH₃, H₂ on a metal, OsO₄ (or cold KMnO₄) and O₃ add that way, not ' + R.text + '.'
          : BR ? 'Look at the reagent again: ' + R.text + ' makes a bridge (a ' + ION[R.bridge] + '), not a carbocation.'
          : p === 'bridge' ? 'An H⁺ makes a carbocation, not a bridge. Only Br₂, Cl₂, Hg(OAc)₂ and a protonated epoxide make bridges.'
          : an.path === 'radical' ? 'Look at the reagents again: ROOR is a peroxide. With peroxides, HBr does not make a carbocation.'
          : 'There are no peroxides here: the π bond takes an H⁺ and makes a carbocation.', 'bad');
        return;
      }
      st.path = p; st.pick = null; st.shift = null; st.mark = null; st.mark2 = null; st.enan = false;
      say('', '');
      paint();
    }
    function pick(c) {
      if (locked || !st.path || isWorked('pick') || (c !== e.a && c !== e.b)) return;
      if (!graded() && ONE) {
        if (an.regio !== 'symmetric' && c !== an.xAt) { say('The B goes to the less substituted carbon: H is more electronegative than B, so the H goes to the carbon that holds δ+ better, and the bulky B fits the less crowded one. Try the other carbon.', 'bad'); return; }
        say('Right: the B (and later the OH) on the less substituted carbon: anti-Markovnikov.', 'good');
      } else if (!graded() && BR) {
        if (an.regio !== 'symmetric' && c !== an.at) { say(nucB().charAt(0).toUpperCase() + nucB().slice(1) + ' opens the bridge at the more substituted carbon: it carries more of the + charge. Try the other carbon.', 'bad'); return; }
        say('Right: the more substituted carbon carries more of the + charge.', 'good');
      } else if (!graded()) {
        var want = st.path === 'radical' ? an.at : an.proto;
        if (an.regio !== 'symmetric' && c !== want) {
          if (st.path === 'radical') say('With peroxides the Br goes to the less substituted end of the C=C. Try the other carbon.', 'bad');
          else { var cat = cationOf(c); say('An H there would leave a ' + Chart.degreeWord(cat, cat.plus) + '. The H goes where the more stable carbocation results. Try the other carbon.', 'bad'); }
          return;
        }
        say(st.path === 'radical' ? 'Right: anti-Markovnikov.' : 'Right: that leaves the more stable carbocation.', 'good');
      }
      st.pick = c; st.shift = st.path === 'radical' || TWO ? 'none' : null; st.mark = null; st.mark2 = null; st.enan = false;
      paint();
    }
    function chooseShift(s) {
      if (locked) return;
      if (!graded()) {
        var want = an.shift;
        if (s === 'none' && want) { say('Look again: a shift from the carbon next door would make a 3° carbocation, which is more stable.', 'bad'); return; }
        if (s !== 'none' && !want) { say('That shift would not make a more stable carbocation, so it does not happen.', 'bad'); return; }
        if (s !== 'none' && (s.from !== want.from || s.kind !== want.kind)) { say('A shift from there would not give the most stable carbocation. Try the other one.', 'bad'); return; }
        say(s === 'none' ? 'Right: no shift makes a more stable carbocation.' : 'Right: a ' + (s.kind === 'H' ? 'hydride' : 'methyl') + ' shift makes a 3° carbocation.', 'good');
      }
      st.shift = s; st.mark = null; st.enan = false;
      paint();
    }

    /* the right product beside the builder, to copy (no opt out) */
    function showMe() {
      showBox.innerHTML = '';
      showBox.appendChild(h('p', { class: 'muted', text: 'The right product. Build it yourself, then press Check:' }));
      showBox.appendChild(App.U.productCard(an.isomers, { ref: frame }));
      showBox.hidden = false;
    }
    function lock() { locked = true; paint(); }
    paint();
    var api = { node: node, lock: lock, showMe: showMe, judge: judge, an: an, st: st, m: m, key: key, set: function (s) { Object.assign(st, s); paint(); },
                worked: function () { return worked; }, shown: function () { return shown; }, decisions: function () { return DEC.length; },
                shifts: function () { return st.pick == null ? [] : shiftsFor(cationOf(st.pick), st.pick === e.a ? e.b : e.a); } };
    node.__api = api;     /* for tools/walkthrough.js and tools/layout.js */
    return api;
  }

  /* The choices that build the model's answer (for tools/ and Show me). */
  function answerFor(m, key) {
    var an = Add.analyse(m, key);
    if (an.path === 'onestep') {
      var R1 = an.reagent, ot = { path: 'onestep', pick: R1.gl !== R1.gm ? an.xAt : null, shift: 'none', mark: null, mark2: null, enan: an.isomers.length === 2 };
      /* syn: both new groups on wedges, where the carbon becomes a chirality centre */
      if (Mol.isCentre(an.product, an.xAt)) ot.mark = 'w';
      if (Mol.isCentre(an.product, an.at)) ot.mark2 = 'w';
      return ot;
    }
    if (an.path === 'bridge') {
      var R = an.reagent, bt = { path: 'bridge', pick: R.bx !== R.ny ? an.at : null, shift: 'none', mark: null, mark2: null, enan: an.isomers.length === 2 };
      if (R.bx !== 'H' && Mol.isCentre(an.product, an.xAt)) bt.mark = 'w';
      if (Mol.isCentre(an.product, an.at)) bt.mark2 = R.anti ? 'd' : 'w';
      return bt;
    }
    var s = { path: an.path, pick: an.path === 'radical' ? an.at : an.proto, shift: an.path === 'radical' ? 'none' : (an.shift || 'none'), mark: null, enan: false };
    if (an.centres.length === 1) { s.mark = 'w'; s.enan = an.isomers.length === 2; }
    return s;
  }

  return { make: make, answerFor: answerFor };
})();
