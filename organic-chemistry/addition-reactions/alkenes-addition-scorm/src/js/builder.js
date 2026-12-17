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
    var st = { path: null, pick: null, shift: null, mark: null, enan: false };
    var locked = false;
    /* the decisions in order, and how many are worked (then shown so far) */
    var DEC = an.path === 'radical' ? ['path', 'pick', 'faces'] : ['path', 'pick', 'shift', 'faces'];
    var worked = o.worked === 'all' ? DEC.length : Math.min(o.worked || 0, DEC.length);
    var shown = Math.min(o.shown || 0, worked);
    var ANS = answerFor(m, key);
    function apply(d) {
      if (d === 'path') st.path = ANS.path;
      if (d === 'pick') { st.pick = ANS.pick; if (ANS.path === 'radical') st.shift = 'none'; }
      if (d === 'shift') st.shift = ANS.shift;
      if (d === 'faces') { st.mark = ANS.mark; st.enan = ANS.enan; }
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

    /* The product the student's choices make (no configuration yet). */
    function built() {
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
      var b = built();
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

    /* why each worked decision is what it is, from the model */
    function reason(d) {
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

    function paint() {
      pic.innerHTML = '';
      side.innerHTML = '';
      var b = built();
      var row = h('div', { class: 'b-row' });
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
      var seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'The bond to the new ' + gt }, [['in the page', null], ['wedge', 'w'], ['dash', 'd']].map(function (x) {
        return h('button', { type: 'button', class: 'mini', 'aria-pressed': st.mark === x[1] ? 'true' : 'false', disabled: foff,
          onclick: function () { st.mark = x[1]; paint(); } }, [x[0]]);
      }));
      var en = h('button', { type: 'button', class: 'mini', 'aria-pressed': st.enan ? 'true' : 'false', disabled: foff,
        onclick: function () { st.enan = !st.enan; paint(); } }, ['+ enantiomer']);
      ol.appendChild(stepRow(st.path === 'radical' ? 4 : 5, 'Faces: draw the bond to the ' + gt + ', and add the enantiomer if both form.', isShown('faces'),
        kidsFor('faces', [h('div', { class: 'b-faces' }, [h('span', { class: 'chips-label', text: gt + ':' }), seg, en])])));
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

    /* ---------------------------------------------------------- choices */

    function choosePath(p) {
      if (locked) return;
      if (!graded() && p !== an.path) {
        say(an.path === 'radical' ? 'Look at the reagents again: ROOR is a peroxide. With peroxides, HBr does not make a carbocation.'
          : 'There are no peroxides here: the π bond takes an H⁺ and makes a carbocation.', 'bad');
        return;
      }
      st.path = p; st.pick = null; st.shift = null; st.mark = null; st.enan = false;
      say('', '');
      paint();
    }
    function pick(c) {
      if (locked || !st.path || isWorked('pick') || (c !== e.a && c !== e.b)) return;
      if (!graded()) {
        var want = st.path === 'radical' ? an.at : an.proto;
        if (an.regio !== 'symmetric' && c !== want) {
          if (st.path === 'radical') say('With peroxides the Br goes to the less substituted end of the C=C. Try the other carbon.', 'bad');
          else { var cat = cationOf(c); say('An H there would leave a ' + Chart.degreeWord(cat, cat.plus) + '. The H goes where the more stable carbocation results. Try the other carbon.', 'bad'); }
          return;
        }
        say(st.path === 'radical' ? 'Right: anti-Markovnikov.' : 'Right: that leaves the more stable carbocation.', 'good');
      }
      st.pick = c; st.shift = st.path === 'radical' ? 'none' : null; st.mark = null; st.enan = false;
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
    var s = { path: an.path, pick: an.path === 'radical' ? an.at : an.proto, shift: an.path === 'radical' ? 'none' : (an.shift || 'none'), mark: null, enan: false };
    if (an.centres.length === 1) { s.mark = 'w'; s.enan = an.isomers.length === 2; }
    return s;
  }

  return { make: make, answerFor: answerFor };
})();
