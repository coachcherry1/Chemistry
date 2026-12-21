/* steps.js: module 4's steps, in one step (pkg.js lists them).
 *
 *   syn            both new bonds at once, from one side: syn, beside anti
 *   boron          the B–H bond (B δ+, H δ−) and hydroboration's step both
 *                  ways round (δ+ held well and room for the B, or not)
 *   hbmech         hydroboration's two arrows: worked, faded, alone
 *   oxidation      the OH where the B was; three builds
 *   water3         three ways to add water on one alkene; six cards
 *   hydrogenation  H₂ on a metal; sort four hydrogenations
 *   osmium         syn dihydroxylation beside anti
 *   ozone          cut the C=C, then name each new C=O
 *   backwards      from the pieces back to the alkene
 *   predict        the builder: carbocation, bridge or one step?
 */

(function () {
  'use strict';

  var U = App.U, h = U.h, R = App.RENDER, P = App.PREDICT;

  function stage() { return U.stage(); }
  function an(id, key) { return Add.analyse(alk(id), key); }
  function rtext(key) { return Add.REAGENTS[key].text; }
  function product(id, key) { return U.productCard(an(id, key).isomers, { ref: U.frame(alk(id)) }); }
  function done(id) { return U.isDone(id); }
  function next(text, go) { return h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: text, onclick: go })]); }
  function choicesFig(list, answer, chosen, onPick, labels) {
    /* picture choices that stay on screen once answered (ungraded) */
    var row = h('div', { class: 'q-choices figs' });
    list.forEach(function (node, i) {
      var b = h('button', { type: 'button', class: 'choice' + (chosen === i ? (i === answer ? ' right' : ' wrong') : ''), disabled: chosen === answer, 'data-choice': i }, [node]);
      if (labels) b.setAttribute('aria-label', labels[i]);
      b.addEventListener('click', function () { onPick(i); });
      row.appendChild(b);
    });
    return row;
  }

  /* =============================================================== syn */

  R.syn = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'syn', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var pic = Viz.together({ p: pr.seen ? 1 : 0 });
      var read = h('p', { class: 'readout' });
      var sl = U.slider(function (p) {
        pic.draw(p);
        read.textContent = p < 0.95 ? 'Left: both O atoms come down together. Right: the Br bridge sits on top, the second Br comes from below.'
          : 'In one step both new bonds form at the same moment, from the same side: syn. Through a bridge they form one at a time, from opposite sides: anti.';
        if (p >= 0.98 && !pr.seen) { pr.seen = 1; U.persist(); }
      }, { p: pr.seen ? 1 : 0, from: 'Apart', to: 'Added' });
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('One step or a bridge', 'move the slider', [pic, sl.node, read]),
        U.panel('A new word', null, [U.reveal([U.verdict(P.syn, pr.psyn) + 'With no intermediate, nothing can turn round or open from the other side: the two groups arrive together, on one face.']),
          U.wordCard('synAddition'), U.wordCard('antiAddition', { recall: true, cls: 'small' })])
      ]));
      area.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['In one step both new bonds form at the ', 0, ', from the ', 1, ' side: ', 2, ' addition.'],
        blanks: [['same moment', 'different times'], ['same', 'opposite'], ['syn', 'anti']],
        why: [['A bridge forms one bond first and the other later. In one step there is no later.'], ['Both groups come from the reagent on one side of the C=C.'], ['Anti means opposite faces: the bridge’s way.']]
      }, pr, 'say', function (f) { if (f || !done(s.id)) U.complete('Syn addition: one step, one face.'); })]));
      if (fresh) U.showArea(area);
    });
  };

  /* ============================================================= boron */

  R.boron = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'boron', pr, function (fresh) {
      if (opened) return;
      opened = true;
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('The B–H bond', 'H 2.1, B 2.0', [Viz.bh(), U.reveal(['H is a little more electronegative than B, so the B–H bond’s electrons sit closer to the H: H is δ−, B is δ+. B has only three bonds and an empty p orbital: the π bond attacks the B.'])]),
        U.panel('Both ways round', 'the step, as it happens', [Viz.hbWays(), U.reveal([U.verdict(P.boron, pr.pboron) +
          'As the π bond attacks the B, its electrons leave the other carbon, which becomes δ+ while the H arrives. A carbon with more alkyl groups holds δ+ better, so the H goes to the more substituted carbon and the B to the less substituted one.',
          'Sterics agree: the B and its groups are bigger than an H, so the B fits at the less crowded carbon. Either way, the B ends up on the less substituted carbon: the same rule as HBr, with B playing the part of the H⁺.'])])
      ]));
      area.appendChild(h('div', { class: 'pair-row' }, [U.wordCard('antiMarkovnikov', { recall: true, cls: 'small' }), U.wordCard('concerted', { recall: true, cls: 'small' })]));
      area.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['H is ', 0, ' electronegative than B, so the B is ', 1, '. The B goes to the ', 2, ' substituted carbon, and the H to the other.'],
        blanks: [['more', 'less'], ['δ+', 'δ−'], ['less', 'more']],
        why: [['H 2.1, B 2.0: the H pulls the pair a little closer.'], ['The partner that loses some of its share of the pair is δ+.'], ['The more substituted carbon gets the H: it holds the δ+ better, and the bulky B fits the less crowded carbon.']]
      }, pr, 'say', function (f) { if (f || !done(s.id)) U.complete('B to the less substituted carbon: electronegativity and sterics agree.'); })]));
      if (fresh) U.showArea(area);
    });
  };

  /* ======================================== drawing arrows, problem by problem */

  function drawSet(s, pr, which, onAll, o) {
    o = o || {};
    var k = pr.k || 0;
    var host = h('div');
    function scenesOf(i) { return which(AMech.chain(alk(s.problems[i][0]), s.problems[i][1])); }
    function doneProb(i) {
      if (s.problems[i][2] === 'worked') return !!pr['w' + i];
      return scenesOf(i).every(function (sc, j) { return pr['p' + i + 's' + j]; });
    }
    function label(i) {
      var p = s.problems[i];
      return (p[2] === 'worked' ? 'Worked: ' : Array.isArray(p[2]) ? 'One arrow given: ' : 'Your turn: ') + molName(alk(p[0]));
    }
    function paint() {
      host.innerHTML = '';
      var spec = s.problems[k];
      var m = alk(spec[0]), A = an(spec[0], spec[1]);
      var scenes = scenesOf(k);
      host.appendChild(U.chipRow('Problem', s.problems.map(function (p, i) { return label(i); }), k,
        doneProb, function (i) { return i === 0 || doneProb(i - 1); }, function (i) { k = i; pr.k = i; U.persist(); paint(); }, true));
      var side = h('div');
      if (o.side) side.appendChild(o.side(A, spec));
      if (spec[2] === 'worked') {
        var cb = U.chainBox(scenes);
        host.appendChild(h('div', { class: 'work work-wide' }, [U.panel('Worked: ' + molName(m) + ' + ' + rtext(spec[1]), 'play it', [cb.node]), U.panel('What forms', null, [side])]));
        host.appendChild(U.panel('Say it back', null, [U.sayBack(o.say, pr, 'say' + k, function () {
          if (!pr['w' + k]) { pr['w' + k] = 1; U.persist(); }
          if (k + 1 < s.problems.length) host.appendChild(next('Next problem →', function () { k = k + 1; pr.k = k; U.persist(); paint(); }));
          else if (!done(s.id)) onAll();
        })]));
        return;
      }
      var j = 0;
      while (j < scenes.length - 1 && pr['p' + k + 's' + j]) j++;
      var drawHost = h('div'), after = h('div');
      function draw() {
        drawHost.innerHTML = '';
        var here = j;
        var fade = Array.isArray(spec[2]) && here === 0 ? spec[2] : null;
        var ab = U.arrowBox(scenes[here], pr, 'p' + k + 's' + here, function (fresh) {
          if (fresh) U.say('Right. Watch it play.', 'good');
          after.innerHTML = '';
          after.appendChild(side);
          if (s.problems.every(function (p, i) { return doneProb(i); })) { if (!done(s.id)) onAll(); }
          else if (k + 1 < s.problems.length) drawHost.appendChild(next('Next problem →', function () { k = k + 1; pr.k = k; U.persist(); paint(); }));
        }, { fade: fade });
        if (fade && !pr['p' + k + 's' + here]) drawHost.appendChild(h('p', { class: 'muted', text: 'One arrow is drawn for you (grey). Add the rest, then press Check.' }));
        drawHost.appendChild(ab.node);
      }
      host.appendChild(h('div', { class: 'work work-wide' }, [
        U.panel('Draw the arrows', molName(m) + ' + ' + rtext(spec[1]), [drawHost]),
        U.panel('What forms', 'after the arrows', [after])
      ]));
      draw();
      if (doneProb(k)) after.appendChild(side);
    }
    paint();
    return host;
  }

  /* the alkylborane the step makes, then the alcohol after H₂O₂, NaOH */
  function boraneThenAlcohol(A, spec) {
    var m = alk(spec[0]);
    var sc = AMech.chain(m, 'BH3')[0];
    var bor = Play.outcome(sc).products[0];
    return h('div', null, [
      U.rxn(h('figure', { class: 'mol-card' }, [Draw.mol(bor, { mech: true, ref: sc.frame, label: 'The alkylborane: B on the less substituted carbon' }),
        h('figcaption', { class: 'name', text: 'after the step: B and H on the same face' })]), 'H₂O₂, NaOH', [product(spec[0], 'BH3')])
    ]);
  }

  /* =========================================================== hbmech */

  R.hbmech = function (s) {
    var pr = U.progress(s.id);
    stage().appendChild(drawSet(s, pr, function (ch) { return ch; }, function () {
      U.complete('Hydroboration, three times: the π bond attacks the B while a B–H pair moves its H to the other carbon.');
    }, {
      side: boraneThenAlcohol,
      say: {
        text: ['In one step the π bond attacks the ', 0, ', and a B–H bond’s pair goes, with its H, to the ', 1, ' carbon. Both bonds form on the ', 2, ' face.'],
        blanks: [['B', 'H'], ['more substituted', 'less substituted'], ['same', 'opposite']],
        why: [['The B is δ+ with an empty p orbital: the π bond attacks it.'], ['The H goes where the δ+ is held better: the more substituted carbon.'], ['Both bonds form at once, from the BH₃ on one side: syn.']]
      }
    }));
  };

  /* ======================================================= the builder */

  function buildSet(s, pr, host, onAll) {
    var k = pr.k || 0;
    function isDone(i) { return !!pr['ok' + i]; }
    var MODE = { worked: 'Worked example', faded: 'Partly worked', alone: 'On your own' };
    function paint() {
      host.innerHTML = '';
      var spec = s.problems[k];
      var m = alk(spec[0]);
      var mode = spec[2];
      var chips = U.chipRow('Problem', s.problems.map(function (p) { return molName(alk(p[0])) + ' + ' + rtext(p[1]); }), k,
        isDone, function (i) { return i === 0 || isDone(i - 1); }, function (i) { k = i; pr.k = i; U.persist(); paint(); }, true);
      function finished(msg) {
        pr['ok' + k] = 1; U.persist();
        U.say(msg, 'good');
        b.lock();
        if (s.problems.every(function (p, i) { return isDone(i); })) onAll(msg);
        else if (k + 1 < s.problems.length) host.appendChild(next('Next problem →', function () { k = k + 1; pr.k = k; U.persist(); paint(); }));
      }
      var b = Builder.make(m, spec[1], {
        say: U.say,
        worked: mode === 'worked' ? 'all' : mode === 'faded' ? 2 : 0,
        shown: pr['s' + k] || 0,
        onShow: function (n) { pr['s' + k] = n; U.persist(); },
        onCheck: function (r) {
          if (r.worked) { finished('That is the worked example: ' + b.an.name + '. Next, a partly worked one.'); return; }
          if (r.ok) { finished(r.msg); return; }
          pr['m' + k] = (pr['m' + k] || 0) + 1; U.persist();
          U.say(r.msg, 'bad');
          if (pr['m' + k] >= 3) b.showMe();
        } });
      var note = mode === 'worked' ? 'Press Show this step to see each decision, the reason for it, and the drawing it makes.'
        : mode === 'faded' ? (b.worked() === 1 ? 'The first decision is worked: press Show this step. Then you decide the rest and press Check.'
          : 'The first ' + ['', 'one', 'two', 'three'][b.worked()] + ' decisions are worked: press Show this step for each. Then you decide the rest and press Check.')
        : 'Decide each step in turn, then press Check.';
      host.appendChild(chips);
      host.appendChild(U.panel('Problem ' + (k + 1) + ': ' + MODE[mode], molName(m) + ' + ' + rtext(spec[1]), [h('p', { class: 'muted b-note', text: note }), b.node]));
      if (isDone(k)) b.lock();
      else if ((pr['m' + k] || 0) >= 3) b.showMe();
    }
    paint();
  }

  /* ======================================================== oxidation */

  R.oxidation = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div'), builds = h('div');
    stage().appendChild(top); stage().appendChild(area); stage().appendChild(builds);
    var opened = false;
    U.predictPanel(top, 'oxidation', pr, function (fresh) {
      if (opened) return;
      opened = true;
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('The OH goes where the B was', 'H₂O₂, NaOH: shown, not drawn', [boraneThenAlcohol(an(s.alk, 'BH3'), [s.alk, 'BH3']),
          U.reveal([U.verdict(P.oxidation, pr.poxidation) + 'The OH takes the B’s place exactly, so the H and the OH are on the same face (syn). On the ring that puts the OH trans to the CH₃: the H went on the CH₃’s carbon, on the OH’s face. Both enantiomers form: the BH₃ adds to either face of the C=C equally.'])]),
        U.panel('A new word', null, [U.wordCard('hydroborationOx')])
      ]));
      builds.appendChild(h('h3', { class: 'sub-head', text: 'Build three: two chirality centres, one, or none' }));
      var host = h('div');
      builds.appendChild(host);
      buildSet(s, pr, host, function (msg) { U.complete(msg + ' Three hydroboration-oxidations built.'); });
      if (fresh) U.showArea(area);
    });
  };

  /* =========================================================== water3 */

  var WATER = ['BH3', 'HgOAc', 'H3O'];
  R.water3 = function (s) {
    var pr = U.progress(s.id);
    pr.c = pr.c || {};
    var top = h('div'), area = h('div'), cards = h('div');
    stage().appendChild(top); stage().appendChild(area); stage().appendChild(cards);
    var opened = false;
    U.predictPanel(top, 'water3', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var m = alk(s.alk);
      var rows = WATER.map(function (k) {
        var A = an(s.alk, k);
        var how = { BH3: 'in one step: anti-Markovnikov, syn, no rearrangement', HgOAc: 'through a bridge: Markovnikov, no rearrangement', H3O: 'through a carbocation: Markovnikov, and it rearranges (a methyl shift)' }[k];
        return h('div', { class: 'spoke' }, [U.rxn(alk(s.alk), rtext(k), [product(s.alk, k)]), h('p', { class: 'muted', text: how })]);
      });
      area.appendChild(U.panel('One alkene, three alcohols', molName(m), [h('div', { class: 'spokes' }, rows),
        U.reveal([U.verdict(P.water3, pr.pwater3) + 'Choose the reagents for the alcohol you want: the OH on the less substituted carbon needs BH₃; on the more substituted carbon with the skeleton kept, Hg(OAc)₂; H₃O⁺ only where a rearrangement does not matter.'])]));
      paintCards();
      if (fresh) U.showArea(area);
    });
    function paintCards() {
      cards.innerHTML = '';
      var grid = h('div', { class: 'cards water-cards' });
      s.cards.forEach(function (c, i) {
        var id = c[0], key = c[1], mode = c[2], A = an(id, key);
        var got;
        if (mode === 'p') {
          /* the reagents given: which product? (one picture per different product) */
          var sets = [];
          WATER.forEach(function (k) { var x = an(id, k).isomers; if (!sets.some(function (y) { return Add.sameSet(y.iso, x); })) sets.push({ iso: x, k: k }); });
          var order = U.shuffle(sets.map(function (x, j) { return j; }), U.rng(U.seed() ^ (131 + i)));
          var ans = order.map(function (j) { return sets[j].k; }).indexOf(sets.filter(function (x) { return Add.sameSet(x.iso, A.isomers); })[0].k);
          got = pr.c[i] === ans;
          var row = choicesFig(order.map(function (j) { return U.productCard(sets[j].iso, { ref: U.frame(alk(id)), cls: 'choice-fig' }); }), ans, pr.c[i], function (ch) {
            pr.c[i] = ch; U.persist();
            if (ch === ans) U.say('Right: ' + A.name + '.', 'good');
            else U.say('That is what ' + rtext(sets[order[ch]].k).replace(/\n/g, ' ') + ' gives. ' + rtext(key).replace(/\n/g, ' ') + ' goes ' + pathWord(key) + '.', 'bad');
            paintCards(); check();
          }, order.map(function (j) { return Add.describe(sets[j].iso); }));
          grid.appendChild(h('div', { class: 'card' + (got ? ' done' : '') }, [h('p', { class: 'q-text', text: 'Which alcohol forms?' }),
            U.rxn(alk(id), rtext(key), []), row]));
        } else {
          /* the alcohol wanted: which reagents? */
          var opts = U.shuffle(WATER.slice(), U.rng(U.seed() ^ (171 + i)));
          var a2 = opts.indexOf(key);
          got = pr.c[i] === a2;
          var row2 = U.choiceRow(opts.map(function (k) { return rtext(k).replace(/\n/g, ' '); }), a2, pr.c[i], function (ch) {
            pr.c[i] = ch; U.persist();
            if (ch === a2) U.say('Right: ' + rtext(key).replace(/\n/g, ' ') + ' goes ' + pathWord(key) + '.', 'good');
            else U.say(rtext(opts[ch]).replace(/\n/g, ' ') + ' would give ' + an(id, opts[ch]).name + '.', 'bad');
            paintCards(); check();
          });
          grid.appendChild(h('div', { class: 'card' + (got ? ' done' : '') }, [h('p', { class: 'q-text', text: 'Which reagents make this alcohol?' }),
            U.rxn(alk(id), '?', [product(id, key)]), row2]));
        }
      });
      cards.appendChild(U.panel('Six to match', 'reagents to alcohol, alcohol to reagents', [grid]));
    }
    function pathWord(k) { return { BH3: 'in one step: anti-Markovnikov', HgOAc: 'through a bridge: Markovnikov, no rearrangement', H3O: 'through a carbocation: Markovnikov, and it can rearrange' }[k]; }
    function check() {
      var all = s.cards.every(function (c, i) { return cardRight(c, i); });
      if (all && !done(s.id)) U.complete('Six matched: the alcohol you want decides the reagents.');
    }
    function cardRight(c, i) {
      if (c[2] === 'p') {
        var sets = [];
        WATER.forEach(function (k) { var x = an(c[0], k).isomers; if (!sets.some(function (y) { return Add.sameSet(y.iso, x); })) sets.push({ iso: x, k: k }); });
        var order = U.shuffle(sets.map(function (x, j) { return j; }), U.rng(U.seed() ^ (131 + i)));
        var want = order.map(function (j) { return sets[j].k; }).indexOf(sets.filter(function (x) { return Add.sameSet(x.iso, an(c[0], c[1]).isomers); })[0].k);
        return pr.c[i] === want;
      }
      return pr.c[i] === U.shuffle(WATER.slice(), U.rng(U.seed() ^ (171 + i))).indexOf(c[1]);
    }
  };

  /* ===================================================== hydrogenation */

  R.hydrogenation = function (s) {
    var pr = U.progress(s.id);
    pr.s = pr.s || {};
    var BINS = ['A pair of enantiomers', 'One product, no chirality centre'];
    var OUT = { racemic: 0, one: 1 };
    var top = h('div'), area = h('div'), sortArea = h('div');
    stage().appendChild(top); stage().appendChild(area); stage().appendChild(sortArea);
    var opened = false;
    U.predictPanel(top, 'hydrogenation', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var pic = Viz.metal({ p: pr.seen ? 1 : 0 });
      var sl = U.slider(function (p) {
        pic.draw(p);
        if (p >= 0.98 && !pr.seen) { pr.seen = 1; U.persist(); paintSort(); }
      }, { p: pr.seen ? 1 : 0, from: 'Start', to: 'Alkane' });
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('H₂ on a metal', 'move the slider', [pic, sl.node, U.reveal([U.verdict(P.hydrogenation, pr.phydrogenation) +
          'The H–H bond breaks on the metal. The alkene lies flat on the metal, so both H atoms reach the C=C from below at once: syn. The metal is not used up.',
          'Everyday: margarine is made by partly hydrogenating vegetable oils, turning some C=C into C–C so the fat is solid at room temperature.'])]),
        U.panel('Two new words', null, [U.wordCard('catHydrogenation'), U.wordCard('heteroCatalyst', { cls: 'small' })])
      ]));
      if (pr.seen) paintSort();
      if (fresh) U.showArea(area);
    });
    function paintSort() {
      sortArea.innerHTML = '';
      var grid = h('div', { class: 'cards sort-cards' });
      s.sort.forEach(function (rx, i) {
        var a2 = an(rx[0], rx[1]), ans = OUT[a2.outcome];
        var row = U.choiceRow(BINS, ans, pr.s[i], function (c) {
          pr.s[i] = c; U.persist();
          U.say(c === ans ? (ans === 0 ? 'Right: a carbon that gained an H now carries four different groups. Both H add syn, from either face of the C=C: both enantiomers.'
            : 'Right: no carbon that gained an H carries four different groups: one product.')
            : (ans === 0 ? 'Look at the carbons that gained an H: at least one now carries four different groups, a chirality centre.'
            : 'Check each carbon that gained an H: does it carry four different groups? Here none does.'), c === ans ? 'good' : 'bad');
          paintSort(); finish();
        });
        grid.appendChild(h('div', { class: 'card' + (pr.s[i] === ans ? ' done' : '') }, [
          h('div', { class: 'rxn mini-rxn' }, [Draw.mol(alk(rx[0]), { label: molName(alk(rx[0])) }), h('div', { class: 'yields' }, [h('span', { class: 'reagent-text', text: rtext(rx[1]) })]),
            Draw.mol(Add.plain(a2.product), { ref: U.frame(alk(rx[0])), label: 'The product, with no configuration shown' })]),
          h('p', { class: 'muted', text: molName(alk(rx[0])) + ' + H₂' }), row]));
      });
      sortArea.appendChild(U.panel('Sort four hydrogenations', 'what forms?', [grid]));
      if (!sortArea.querySelector('.saybox')) sortArea.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['H₂ adds with a metal catalyst: both H come from the ', 0, '’s side, so the addition is ', 1, '. The metal is a ', 2, ' catalyst.'],
        blanks: [['metal', 'solvent'], ['syn', 'anti'], ['heterogeneous', 'dissolved']],
        why: [['The H atoms sit on the metal surface, under the alkene.'], ['Both H arrive from below, the same face.'], ['The metal is a solid, a different phase from the alkene and H₂.']]
      }, pr, 'say', function () { finish(); })]));
    }
    function finish() {
      var sorted = s.sort.every(function (x, j) { return pr.s[j] === OUT[an(x[0], x[1]).outcome]; });
      if (sorted && pr.say && !done(s.id)) U.complete('Catalytic hydrogenation: syn, on a heterogeneous catalyst.');
    }
  };

  /* ============================================================ osmium */

  R.osmium = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'osmium', pr, function (fresh) {
      if (opened) return;
      opened = true;
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('Syn: OsO₄', 'one step, one face', [Viz.osmate(), U.rxn(alk(s.alk), rtext('OsO4'), [U.productCard(an(s.alk, 'OsO4').isomers, { ref: U.frame(alk(s.alk)), name: 'syn: both OH on one face (both enantiomers)' })]),
          h('p', { class: 'muted', text: 'Cold KMnO₄ with NaOH does the same; with NMO only a little OsO₄ is needed.' })]),
        U.panel('Anti: a peroxy acid, then H₃O⁺', 'through a bridge', [U.rxn(alk(s.alk), rtext('RCO3H'), [U.productCard(an(s.alk, 'RCO3H').isomers, { ref: U.frame(alk(s.alk)), name: 'anti: the two OH on opposite faces (both enantiomers)' })]),
          U.reveal([U.verdict(P.osmium, pr.posmium) + 'Same two OH groups, different faces: OsO₄ makes both C–O bonds at once on one face (syn); the protonated epoxide is opened from the back side (anti). The two products are not mirror images of each other.'])])
      ]));
      area.appendChild(U.panel('A new word', null, [U.wordCard('synDihydroxylation')]));
      area.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['OsO₄ adds both O atoms in ', 0, ' step, so the two OH end up ', 1, '. A peroxy acid, then H₃O⁺, puts them ', 2, '.'],
        blanks: [['one', 'two'], ['syn', 'anti'], ['anti', 'syn']],
        why: [['The ring of O atoms forms on one face all at once.'], ['Both O come from the OsO₄ on one side.'], ['The protonated epoxide is opened from the back side.']]
      }, pr, 'say', function (f) { if (f || !done(s.id)) U.complete('Syn dihydroxylation with OsO₄; anti with a peroxy acid.'); })]));
      if (fresh) U.showArea(area);
    });
  };

  /* ============================================================= ozone */

  function isRing(m) { return m.bonds.length >= m.atoms.filter(function (a) { return a.el !== 'H'; }).length; }
  /* the C=C bonds of m (a diene has two) */
  function cc(m) {
    return m.bonds.filter(function (b) { return b.order === 2 && m.atoms[b.a].el === 'C' && m.atoms[b.b].el === 'C'; });
  }
  /* m with the C=C bonds in `cut` erased: its pieces, each with `back` (atom k was atom back[k] of m) */
  function piecesAfter(m, cut) {
    var p = m.clone();
    var gone = function (b) { return cut.some(function (x) { return (x.a === b.a && x.b === b.b) || (x.a === b.b && x.b === b.a); }); };
    p.bonds = p.bonds.filter(function (b) { return !gone(b); });
    cut.forEach(function (x) { p.atoms[x.a].parity = null; p.atoms[x.b].parity = null; });
    var seen = {}, out = [];
    p.atoms.forEach(function (a, i) {
      if (seen[i]) return;
      var comp = [], stack = [i];
      seen[i] = 1;
      while (stack.length) { var u = stack.pop(); comp.push(u); p.nb(u).forEach(function (x) { if (!seen[x.j]) { seen[x.j] = 1; stack.push(x.j); } }); }
      var q = p.without(p.atoms.map(function (x, j) { return j; }).filter(function (j) { return comp.indexOf(j) < 0; }));
      q.back = {};
      Object.keys(q.map).forEach(function (old) { q.back[q.map[old]] = +old; });
      out.push(q);
    });
    return out;
  }
  /* the carbons that get an O, in each piece: [{ piece, atom, kind }] */
  function ends(A) {
    var out = [];
    A.pieces.forEach(function (q, pi) {
      q.atoms.forEach(function (a, i) {
        if (q.back[i] != null) return;
        var c = q.nb(i)[0].j;
        out.push({ piece: pi, atom: c, o: i, kind: q.atoms[c].h >= 1 ? 'aldehyde' : 'ketone' });
      });
    });
    return out;
  }

  R.ozone = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'ozone', pr, function (fresh) {
      if (opened) return;
      opened = true;
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('How Klein cuts it', null, [h('ol', { class: 'cut-steps' }, [
          h('li', { text: 'Find the C=C and cut it: erase the double bond.' }),
          h('li', { text: 'Put an O on each end: each carbon of the old C=C becomes C=O.' }),
          h('li', { text: 'Name each C=O: an aldehyde if that carbon carries an H, a ketone if it carries two carbons.' })
        ]), h('p', { class: 'muted', text: 'O₃ adds in one step to make an ozonide (shown, not drawn); DMS then splits it into the two C=O compounds.' })]),
        U.panel('A new word', null, [U.wordCard('ozonolysis')])
      ]));
      area.appendChild(h('div', { class: 'pair-row' }, [U.wordCard('aldehyde', { recall: true, cls: 'small' }), U.wordCard('ketone', { recall: true, cls: 'small' })]));
      var host = h('div');
      area.appendChild(host);
      cutSet(host);
      if (fresh) U.showArea(area);
    });
    function cutSet(host) {
      var k = pr.k || 0;
      function isDone(i) { return !!pr['ok' + i]; }
      function paint() {
        host.innerHTML = '';
        var spec = s.problems[k], m = alk(spec[0]), A = an(spec[0], 'O3'), fr = U.frame(m), DB = cc(m);
        var worked = spec[2] === 'worked';
        host.appendChild(U.chipRow('Problem', s.problems.map(function (p, i) { return (p[2] === 'worked' ? 'Worked: ' : 'Your turn: ') + molName(alk(p[0])); }), k,
          isDone, function (i) { return i === 0 || isDone(i - 1); }, function (i) { k = i; pr.k = i; U.persist(); paint(); }, true));
        var st = pr['st' + k] = pr['st' + k] || { c: [], t: {} };
        var en = ends(A);
        var body = h('div');
        /* the molecule as cut so far: its pieces in the alkene's frame, the cut carbons marked */
        function cutDrawing(list, pickable) {
          var cutB = list.map(function (i) { return DB[i]; }), endsOf = {};
          cutB.forEach(function (b) { endsOf[b.a] = 1; endsOf[b.b] = 1; });
          var row = h('div', { class: 'iso-row' });
          piecesAfter(m, cutB).forEach(function (q, i) {
            if (i) row.appendChild(h('span', { class: 'plus', text: '+' }));
            var hot = {}, pk = null;
            Object.keys(q.back).forEach(function (j) { if (endsOf[q.back[j]]) hot[j] = 'hot'; });
            if (pickable) { pk = {}; q.atoms.forEach(function (a, j) { if (a.el === 'C') pk[j] = 'carbon ' + (q.back[j] + 1); }); }
            var d = Draw.mol(q, { ref: U.pieceRef(q, fr) || fr, hot: hot, pick: pk, label: list.length ? 'a piece, its cut ends marked' : molName(m) + ': click a carbon of a C=C to cut it' });
            d.__back = q.back;
            row.appendChild(d);
          });
          return row;
        }
        /* 1. cut: click a carbon of each C=C (or press Show this step) */
        if (st.c.length < DB.length) {
          var row = cutDrawing(st.c, !worked);
          row.addEventListener('click', function (ev) {
            var t = ev.target.closest('.m-pick'); if (!t) return;
            var c = t.closest('svg').__back[+t.getAttribute('data-drop')];
            var i = DB.findIndex(function (b) { return b.a === c || b.b === c; });
            if (i < 0) { U.say('Ozonolysis cuts only a C=C. Click a carbon of ' + (DB.length > 1 ? 'a' : 'the') + ' C=C.', 'bad'); return; }
            if (st.c.indexOf(i) >= 0) { U.say('That C=C is cut already. Look for another C=C.', 'bad'); return; }
            st.c.push(i); U.persist();
            U.say(st.c.length < DB.length ? 'Cut. This molecule has another C=C: find it and cut it too.' : 'Cut. Now each end gets an O.', 'good');
            paint();
          });
          body.appendChild(h('figure', { class: 'mol-card' }, [row, h('figcaption', { class: 'name', text: st.c.length ? 'cut so far: the marked carbons were the ends of a C=C' : molName(m) })]));
          body.appendChild(worked ? h('div', null, [h('p', { class: 'b-why', text: 'Worked: the C=C is the only bond that is cut.' }), next('Show this step', function () { st.c = DB.map(function (b, i) { return i; }); U.persist(); paint(); })])
            : h('p', { class: 'muted', text: 'Click a carbon of the C=C to cut it.' }));
        } else {
          /* 2. the O atoms on, then 3. aldehyde or ketone for each new C=O */
          var letters = 'abcdef';
          /* the pieces with an O on each end, each new C=O lettered beside its O */
          var lettered = h('figure', { class: 'mol-card' }), lrow = h('div', { class: 'iso-row' });
          A.pieces.forEach(function (q, pi) {
            var lets = {};
            en.forEach(function (x, j) { if (x.piece === pi) lets[x.o] = letters[j]; });
            if (pi) lrow.appendChild(h('span', { class: 'plus', text: '+' }));
            lrow.appendChild(Draw.mol(q, { ref: U.pieceRef(q, fr), letters: lets, label: 'Bond-line formula of ' + Name.name(q) + ', the new C=O groups lettered' }));
          });
          lettered.appendChild(lrow);
          lettered.appendChild(h('figcaption', { class: 'name', text: A.name }));
          body.appendChild(h('div', { class: 'rxn fig-rxn cut-row' }, [
            h('figure', { class: 'mol-card' }, [cutDrawing(st.c, false), h('figcaption', { class: 'name', text: DB.length > 1 ? 'both C=C cut: the marked carbons were their ends' : 'the C=C cut: its two carbons marked' })]),
            h('div', { class: 'yields' }, [h('span', { class: 'reagent-text', text: 'an O on each end' })]),
            lettered]));
          var allT = true;
          en.forEach(function (x, j) {
            var right = x.kind === 'aldehyde' ? 0 : 1;
            if (worked) st.t[j] = right;
            if (st.t[j] !== right) allT = false;
            var lab = 'The C=O at ' + letters[j] + ' (in ' + Name.name(A.pieces[x.piece]) + '):';
            body.appendChild(h('div', { class: 'cut-type' }, [h('span', { class: 'chips-label', text: lab }), U.choiceRow(['Aldehyde (C=O with an H)', 'Ketone (C=O with two carbons)'], right, st.t[j], function (c) {
              st.t[j] = c; U.persist();
              U.say(c === right ? 'Right.' : x.kind === 'aldehyde' ? 'That C=O carbon still carries an H: an aldehyde.' : 'That C=O carbon is bonded to two carbons: a ketone.', c === right ? 'good' : 'bad');
              paint();
            })]));
          });
          if (allT && !isDone(k)) { pr['ok' + k] = 1; U.persist(); }
          if (isDone(k)) {
            body.appendChild(U.reveal(['Ozonolysis of ' + molName(m) + ' gives ' + A.name + '.' + (DB.length > 1 ? ' Two C=C, two cuts: four new C=O.' : '') +
              (DB.length === 1 && A.pieces.length === 1 ? ' A ring alkene stays in one piece: the ring opens into a chain with a C=O at each end.' : '') +
              (DB.length > 1 && m.atoms.length - A.pieces.length > 0 && isRing(m) ? ' A ring with two C=C falls apart into two pieces: each cut opens the ring once.' : '')]));
            if (s.problems.every(function (p, i) { return isDone(i); })) { if (!done(s.id)) U.complete('Cut, then an O on each end: ozonolysis.'); }
            else if (k + 1 < s.problems.length) body.appendChild(next('Next problem →', function () { k = k + 1; pr.k = k; U.persist(); paint(); }));
          }
        }
        host.appendChild(U.panel('Problem ' + (k + 1), molName(m) + ' + ' + rtext('O3'), [body]));
      }
      paint();
    }
  };

  /* ========================================================= backwards */

  R.backwards = function (s) {
    var pr = U.progress(s.id);
    pr.c = pr.c || {};
    var host = h('div');
    stage().appendChild(host);
    function paint() {
      host.innerHTML = '';
      var grid = h('div', { class: 'cards back-cards' });
      s.cards.forEach(function (c, i) {
        var target = an(c[0], 'O3');
        var order = U.shuffle([0, 1, 2], U.rng(U.seed() ^ (211 + i)));
        var ans = order.indexOf(0);
        var row = choicesFig(order.map(function (j) { return h('figure', { class: 'mol-card' }, [Draw.mol(alk(c[j]), { label: molName(alk(c[j])), cls: 'choice-fig' }), h('figcaption', { class: 'name', text: molName(alk(c[j])) })]); }), ans, pr.c[i], function (ch) {
          pr.c[i] = ch; U.persist();
          var picked = c[order[ch]];
          U.say(ch === ans ? 'Right: join the two C=O carbons with a double bond and you have ' + molName(alk(picked)) + '.'
            : 'Cutting ' + molName(alk(picked)) + ' would give ' + an(picked, 'O3').name + '. Join the two C=O carbons of these pieces with a double bond.', ch === ans ? 'good' : 'bad');
          paint();
          if (s.cards.every(function (x, j) { return pr.c[j] === U.shuffle([0, 1, 2], U.rng(U.seed() ^ (211 + j))).indexOf(0); }) && !done(s.id)) U.complete('Three alkenes found from their pieces.');
        }, order.map(function (j) { return molName(alk(c[j])); }));
        grid.appendChild(h('div', { class: 'card' + (pr.c[i] === ans ? ' done' : '') }, [h('p', { class: 'q-text', text: 'Ozonolysis gave these. Which alkene was it?' }),
          U.piecesCard(target, alk(c[0])), row]));
      });
      host.appendChild(U.panel('Work backwards', 'join the two C=O carbons with a C=C', [grid]));
    }
    paint();
  };

  /* ========================================================== predict */

  R.predict = function (s) {
    var pr = U.progress(s.id);
    var host = h('div');
    stage().appendChild(host);
    buildSet(s, pr, host, function (msg) { U.complete(msg + ' All six predicted.'); });
  };
})();
