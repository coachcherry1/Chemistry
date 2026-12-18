/* steps.js: module 3's steps, through a bridge (pkg.js lists them).
 *
 *   puzzle      if Br₂ made a carbocation, cis and trans would form; only
 *               trans is found: no free carbocation, a bridge
 *   polar       Br₂ coming down onto a π bond: an induced dipole
 *   bromonium   the bridge forms in one step, three arrows: worked, faded, alone
 *   anti        the bridge opened from the back side in 3D; draw the opening
 *   cistrans    cis and trans alkenes in 3D, each bridge opened at either
 *               carbon; sort six additions (enantiomers, meso, one product)
 *   halohydrin  water opens the bridge at the more substituted carbon
 *   oxymerc     the mercurinium ion; beside it, H₃O⁺ rearranging
 *   epoxide     a peroxy acid's epoxide, protonated into a bridge, opened anti
 *   three       three bridges, one rule: match reagents and products
 *   predict     the builder: carbocation or bridge? worked, faded, then alone
 */

(function () {
  'use strict';

  var U = App.U, h = U.h, R = App.RENDER, P = App.PREDICT;

  function stage() { return U.stage(); }
  function an(id, key) { return Add.analyse(alk(id), key); }
  function rtext(key) { return Add.REAGENTS[key].text; }
  function product(id, key) { return U.productCard(an(id, key).isomers, { ref: U.frame(alk(id)) }); }
  function bridgeCard(id, key, cap) { return U.figure({ bridged: [id, key], caption: cap }); }
  function done(id) { return U.isDone(id); }
  function next(text, go) { return h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: text, onclick: go })]); }

  /* ============================================================ puzzle */

  R.puzzle = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var m = alk(s.alk);
    U.predictPanel(top, 'puzzle', pr, function (fresh) {
      area.innerHTML = '';
      var cis = U.figure({ syn: [s.alk, 'Br2'], name: 'cis-1,2-dibromocyclohexane' });
      var trans = product(s.alk, 'Br2');
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('What a carbocation would give', 'attacked from either face', [U.rxn(m, 'Br₂', [h('div', { class: 'crossed' }, [cis, h('span', { class: 'x-mark', text: '✗ not found' })]), trans])]),
        U.panel('What the experiment finds', null, [U.rxn(alk(s.alk), 'Br₂', [product(s.alk, 'Br2')]),
          U.reveal(['Only the trans product forms: the two Br atoms always end up on opposite faces. A flat carbocation would have given cis as well.',
            'So Br₂ makes no free carbocation. Something holds the first carbon until the second Br arrives, and blocks its face: a bridge.'])])
      ]));
      area.appendChild(U.panel('A new word', null, [U.wordCard('bridge')]));
      area.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['A carbocation would give ', 0, ' products. Only ', 1, ' is found, so there is ', 2, '.'],
        blanks: [['cis and trans', 'only trans'], ['trans', 'cis'], ['no free carbocation', 'a free carbocation']],
        why: [['A flat carbocation is open on both faces, so both products would form.'], ['The cis product is the one that is never found.'], ['A free carbocation would have given cis as well.']]
      }, pr, 'say', function (f) { if (f || !done(s.id)) U.complete('No free carbocation: a bridge. Next, how Br₂ makes it.'); })]));
      if (fresh) U.showArea(area);
    });
  };

  /* ============================================================= polar */

  R.polar = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'polar', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var pic = Viz.polarize({ p: 0 });
      var read = h('p', { class: 'readout' });
      var after = h('div');
      var sl = U.slider(update, { p: pr.near ? 1 : 0, from: 'Far away', to: 'Close', label: 'How close Br₂ is to the π bond' });
      function update(p) {
        pic.draw(p);
        read.textContent = p < 0.3 ? 'Far away, Br–Br shares its electrons equally: it is nonpolar.'
          : p < 0.8 ? 'As Br₂ comes closer, the electron-rich π bond pushes the Br–Br bond’s electrons away from it.'
          : 'Close to the π bond: the near Br is δ+ and the far Br is δ−. Br₂ is now polar: an induced dipole.';
        if (p >= 0.98 && !pr.near) { pr.near = 1; U.persist(); paintAfter(); }
      }
      function paintAfter() {
        after.innerHTML = '';
        after.appendChild(U.reveal([U.verdict(P.polar, pr.ppolar) + 'Electrons repel electrons. Br is a large atom: its electrons are far from the nucleus and easily pushed aside (it is polarizable). ' +
          'The near Br is now δ+, an electrophile, and the π bond attacks it.']));
        after.appendChild(U.sayBack({
          text: ['The π bond pushes the electrons of Br–Br toward the ', 0, ' Br. The near Br becomes ', 1, ': an ', 2, ', which the π bond attacks.'],
          blanks: [['far', 'near'], ['δ+', 'δ−'], ['electrophile', 'nucleophile']],
          why: [['Electrons repel electrons: they move away from the π bond.'], ['The near Br lost some of its share of the electrons.'], ['A nucleophile gives electrons. The near Br, short of them, takes them.']]
        }, pr, 'say', function (f) { if (f || !done(s.id)) U.complete('An induced dipole: the near Br is δ+.'); }));
      }
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('Br₂ meets a π bond', 'move the slider', [pic, sl.node, read]),
        U.panel('A new word', null, [U.wordCard('inducedDipole'), after])
      ]));
      update(pr.near ? 1 : 0);
      if (pr.near) paintAfter();
      if (fresh) U.showArea(area);
    });
  };

  /* ======================================== drawing arrows, problem by problem */

  /* A list of problems [alk, key, fade or 'worked'], each drawing the scenes
     `which(chain)` picks. pr keys: p<k>s<i>. */
  function drawSet(s, pr, which, onAll, o) {
    o = o || {};
    var k = pr.k || 0;
    var host = h('div');
    function scenesOf(i) { var ch = AMech.chain(alk(s.problems[i][0]), s.problems[i][1]); return which(ch); }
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
      var chips = U.chipRow('Problem', s.problems.map(function (p, i) { return label(i); }), k,
        doneProb, function (i) { return i === 0 || doneProb(i - 1); }, function (i) { k = i; pr.k = i; U.persist(); paint(); }, true);
      host.appendChild(chips);
      var side = h('div');
      if (o.side) side.appendChild(o.side(A, spec));
      if (spec[2] === 'worked') {
        var cb = U.chainBox(scenes);
        host.appendChild(h('div', { class: 'work work-wide' }, [U.panel('Worked: ' + molName(m) + ' + ' + rtext(spec[1]), 'play each step', [cb.node]), U.panel('What forms', null, [side])]));
        host.appendChild(U.panel('Say it back', null, [U.sayBack(o.say, pr, 'say' + k, function () {
          if (!pr['w' + k]) { pr['w' + k] = 1; U.persist(); }
          if (k + 1 < s.problems.length) host.appendChild(next('Next problem →', function () { k = k + 1; pr.k = k; U.persist(); paint(); }));
          else if (!done(s.id)) onAll();
        })]));
        return;
      }
      var j = 0;
      while (j < scenes.length - 1 && pr['p' + k + 's' + j]) j++;
      var stepChips = scenes.length > 1 ? U.chipRow('Step', scenes.map(function (sc) { return sc.title; }), j,
        function (i) { return !!pr['p' + k + 's' + i]; }, function (i) { return i === 0 || !!pr['p' + k + 's' + (i - 1)]; }, function (i) { j = i; draw(); }, true) : null;
      var drawHost = h('div'), after = h('div');
      function draw() {
        drawHost.innerHTML = '';
        var here = j;
        var fade = Array.isArray(spec[2]) && here === 0 ? spec[2] : null;
        var ab = U.arrowBox(scenes[here], pr, 'p' + k + 's' + here, function (fresh) {
          if (fresh) U.say('Right. Watch it play.', 'good');
          if (here < scenes.length - 1) { drawHost.appendChild(next('On to step ' + (here + 2) + ' →', function () { j = here + 1; paint(); })); return; }
          paintAfter();
          if (s.problems.every(function (p, i) { return doneProb(i); })) { if (!done(s.id)) onAll(); }
          else if (k + 1 < s.problems.length) drawHost.appendChild(next('Next problem →', function () { k = k + 1; pr.k = k; U.persist(); paint(); }));
        }, { fade: fade });
        if (fade && !pr['p' + k + 's' + here]) drawHost.appendChild(h('p', { class: 'muted', text: 'One arrow is drawn for you (grey). Add the rest, then press Check.' }));
        drawHost.appendChild(ab.node);
      }
      function paintAfter() {
        after.innerHTML = '';
        after.appendChild(side);
      }
      host.appendChild(h('div', { class: 'work work-wide' }, [
        U.panel('Draw the arrows', molName(m) + ' + ' + rtext(spec[1]), [stepChips, drawHost]),
        U.panel('What forms', 'after the arrows', [after])
      ]));
      draw();
      if (doneProb(k)) paintAfter();
    }
    paint();
    return host;
  }

  /* ========================================================= bromonium */

  R.bromonium = function (s) {
    var pr = U.progress(s.id);
    stage().appendChild(drawSet(s, pr, function (ch) { return [ch[0]]; }, function () {
      U.complete('The bromonium ion, three times: the π bond attacks the near Br, Br–Br breaks, a lone pair closes the bridge.');
    }, {
      side: function (A, spec) { return h('div', null, [bridgeCard(spec[0], spec[1]), U.wordCard('bromonium', { cls: 'small' })]); },
      say: {
        text: ['In one step, the π bond attacks the ', 0, ' Br, the Br–Br bond ', 1, ', and a lone pair of that Br attacks the ', 2, ' carbon: a bromonium ion.'],
        blanks: [['near (δ+)', 'far (δ−)'], ['breaks', 'stays'], ['other', 'same']],
        why: [['The near Br is the δ+ end, the one short of electrons.'], ['Its pair goes to the far Br, which leaves as Br⁻.'], ['The Br bonds to both carbons: that is the bridge.']]
      }
    }));
    stage().appendChild(U.wordCard('bridge', { recall: true, cls: 'small' }));
  };

  /* ============================================================== anti */

  R.anti = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div'), drawArea = h('div');
    stage().appendChild(top); stage().appendChild(area); stage().appendChild(drawArea);
    var opened = false;
    U.predictPanel(top, 'anti', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var A = an(s.alk, 'Br2');
      var O = Viz.opening(A);
      var vb = U.viewerBox({ radius: 3.7, R: GEOM.mmul(Viewer3D.rotX(-0.15), Viewer3D.rotY(0.3)),
        label: '3D model of the bromonium ion from (Z)-but-2-ene with Br⁻ coming in from the back side. Drag or use the arrow keys to turn it.' });
      var read = h('p', { class: 'readout' });
      var pics = h('div');
      var sl = U.slider(update, { p: pr.seen ? 1 : 0, from: 'Bridge', to: 'Product' });
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('In 3D: the bromonium ion from (Z)-but-2-ene', 'drag to turn', [vb.node, sl.node, read]),
        U.panel('What forms', null, [U.rxn(alk(s.alk), 'Br₂', []), pics])
      ]));
      vb.start();
      function update(p) {
        vb.viewer().setFrame(O.frame(p));
        read.textContent = p < 0.3 ? 'The Br⁺ bridge (bottom) blocks one face of both carbons. Br⁻ can only come in from the other side: the back side of a C–Br bond.'
          : p < 0.85 ? 'Br⁻ attacks one carbon from the back side as that carbon’s bond to the bridge breaks. Its other groups swing over, like an umbrella in the wind (as in SN2).'
          : 'The new Br is on the face opposite the old one: anti addition.';
        if (p >= 0.98 && !pr.seen) { pr.seen = 1; U.persist(); paintPics(); }
      }
      function paintPics() {
        pics.innerHTML = '';
        pics.appendChild(U.productCard(A.isomers, { ref: U.frame(alk(s.alk)) }));
        pics.appendChild(U.reveal([U.verdict(P.anti, pr.panti) + 'The two Br atoms end up on opposite faces, one on a wedge and one on a dash: anti addition. ' +
          'The bridge forms on the top face or the bottom face equally, so both enantiomers form: a racemic mixture.']));
        pics.appendChild(U.wordCard('antiAddition'));
        pics.appendChild(U.wordCard('backAttack', { recall: true, cls: 'small' }));
        paintDraw();
      }
      update(pr.seen ? 1 : 0);
      if (pr.seen) paintPics();
      if (fresh) U.showArea(area);
    });
    function paintDraw() {
      if (drawArea.firstChild) return;
      drawArea.appendChild(h('h3', { class: 'sub-head', text: 'Now draw the opening' }));
      drawArea.appendChild(drawSet(s, pr, function (ch) { return [ch[1]]; }, function () { sayIt(); }, {
        side: function (A, spec) { return product(spec[0], spec[1]); }
      }));
      if (pr.drawn) sayIt();
    }
    function sayIt() {
      pr.drawn = 1; U.persist();
      if (drawArea.querySelector('.saybox')) return;
      drawArea.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['Br⁻ attacks from the ', 0, ', opposite the bond to the bridge that breaks, so the two Br end up on ', 1, ' faces: ', 2, ' addition.'],
        blanks: [['back side', 'front side'], ['opposite', 'the same'], ['anti', 'syn']],
        why: [['The bridge blocks the front: the Br⁺ sits on that face.'], ['Watch the 3D model: the new Br comes in from the side away from the bridge.'], ['Syn means the same face. The bridge makes the two groups go on opposite faces.']]
      }, pr, 'say', function (f) { if (f || !done(s.id)) U.complete('Anti addition: the bridge is opened from the back side.'); })]));
    }
  };

  /* ========================================================== cistrans */

  R.cistrans = function (s) {
    var pr = U.progress(s.id);
    pr.seen = pr.seen || 0;
    var top = h('div'), area = h('div'), sortArea = h('div');
    stage().appendChild(top); stage().appendChild(area); stage().appendChild(sortArea);
    var opened = false;
    var ALK = [['but2Z', 'cis'], ['but2E', 'trans']];
    U.predictPanel(top, 'cistrans', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var which = 0, other = false;
      var vb = U.viewerBox({ radius: 3.7, R: GEOM.mmul(Viewer3D.rotX(-0.15), Viewer3D.rotY(0.3)), label: '3D model of a bromonium ion opened by Br⁻. Drag or use the arrow keys to turn it.' });
      var read = h('p', { class: 'readout' });
      var pics = h('div');
      var sl = U.slider(update, { p: 0, from: 'Bridge', to: 'Product' });
      var bAlk = ALK.map(function (x, i) {
        return h('button', { type: 'button', class: 'mini', 'aria-pressed': i === which ? 'true' : 'false', text: molName(alk(x[0])) + ' (' + x[1] + ')',
          onclick: function () { which = i; restart(true); } });
      });
      var bC = ['Br⁻ attacks C2', 'Br⁻ attacks C3'].map(function (t, i) {
        return h('button', { type: 'button', class: 'mini', 'aria-pressed': (i === 1) === other ? 'true' : 'false', text: t, onclick: function () { other = i === 1; restart(true); } });
      });
      var O = null;
      function restart(play) {
        bAlk.forEach(function (b, i) { b.setAttribute('aria-pressed', i === which ? 'true' : 'false'); });
        bC.forEach(function (b, i) { b.setAttribute('aria-pressed', (i === 1) === other ? 'true' : 'false'); });
        var A = an(ALK[which][0], 'Br2');
        /* C2 is the carbon the model attacks first; the other button opens the other one */
        O = Viz.opening(A, { other: other });
        sl.set(0);
        if (play && !U.reduceMotion) sl.play.click();
      }
      function update(p) {
        if (!O) return;
        vb.viewer().setFrame(O.frame(p));
        read.textContent = p < 0.85 ? 'The bromonium ion from ' + molName(alk(ALK[which][0])) + ', opened at ' + (other ? 'C3' : 'C2') + ' from the back side.'
          : 'Anti addition: ' + nameOf(ALK[which][0], O.product) + '.';
        if (p >= 0.98) {
          var bit = 1 << (which * 2 + (other ? 1 : 0));
          if (!(pr.seen & bit)) { pr.seen |= bit; U.persist(); }
          paintPics();
        }
      }
      function paintPics() {
        pics.innerHTML = '';
        var m0 = alk('but2Z');
        ALK.forEach(function (x, i) {
          var list = [];
          [0, 1].forEach(function (c) {
            if (!(pr.seen & (1 << (i * 2 + c)))) return;
            var A2 = an(x[0], 'Br2');
            var pp = Viz.opening(A2, { other: c === 1 }).product;
            list.push(h('figure', null, [Draw.mol(pp, { ref: U.frame(alk(x[0])), label: nameOf(x[0], pp) }), h('figcaption', { text: (c ? 'At C3: ' : 'At C2: ') + nameOf(x[0], pp) })]));
          });
          if (!list.length) return;
          var both = (pr.seen >> (i * 2) & 3) === 3;
          pics.appendChild(h('div', { class: 'card' + (both ? ' done' : '') }, [h('p', { class: 'q-text', text: molName(alk(x[0])) + ' (' + x[1] + ') + Br₂' }), h('div', { class: 'pair-row' }, list),
            both ? h('p', { class: 'muted', text: i === 0 ? 'Mirror images that cannot be laid on top of each other: a pair of enantiomers, formed equally (a racemic mixture).'
              : 'Both attacks give the same compound. Cut between C2 and C3: the top half is the mirror image of the bottom half. A meso compound.' }) : null]));
        });
        if (pr.seen === 15) {
          pics.appendChild(U.reveal([U.verdict(P.cistrans, pr.pcistrans) + 'Anti addition to the cis alkene gives a pair of enantiomers; to the trans alkene, one meso compound. ' +
            'Same reaction, different alkene, different stereoisomers: the addition is stereospecific.']));
          paintSort();
        } else U.say('Open both bridges at both carbons: four in all.', '');
      }
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('In 3D', 'drag to turn', [vb.node, sl.node, h('div', { class: 'view-row' }, bAlk), h('div', { class: 'view-row' }, bC), read]),
        U.panel('What forms', null, [pics, U.wordCard('meso', { recall: true, cls: 'small' })])
      ]));
      vb.start();
      restart(false);
      if (pr.seen) paintPics();
      if (fresh) U.showArea(area);
    });

    /* one compound, one name: a meso compound numbered from either end is
       still the attack at C2's compound */
    function nameOf(id, p) {
      var first = Viz.opening(an(id, 'Br2')).product;
      return Name.name(Add.same(p, first) ? first : p);
    }

    var BINS = ['A pair of enantiomers', 'One meso compound', 'One product, no chirality centre'];
    var OUT = { racemic: 0, meso: 1, one: 2 };
    function paintSort() {
      sortArea.innerHTML = '';
      pr.s = pr.s || {};
      var grid = h('div', { class: 'cards sort-cards' });
      s.sort.forEach(function (rx, i) {
        var a2 = an(rx[0], rx[1]);
        var ans = OUT[a2.outcome];
        var got = pr.s[i] === ans;
        var row = U.choiceRow(BINS, ans, pr.s[i], function (c) {
          pr.s[i] = c; U.persist();
          var cis = /Z/.test(Name.name(alk(rx[0]))) || rx[0] === 'chx';
          if (c === ans) U.say(['Right: anti addition gives two new chirality centres here, and the two attacks give mirror images.',
            'Right: the trans alkene and anti addition give two centres whose halves mirror each other: meso.',
            'Right: neither new carbon carries four different groups, so there is one product, drawn with no wedge or dash.'][ans], 'good');
          else U.say(ans === 2 ? 'Check each carbon that gained a group: does it carry four different groups? Here neither does.'
            : ans === 1 ? 'Here the two halves are the same and the alkene is trans: anti addition gives (R,S), a meso compound.'
            : (cis ? 'A cis alkene (or a ring) and anti addition give the (R,R) and (S,S) compounds: a pair of enantiomers.'
              : 'Only one new chirality centre here, made two ways equally: a pair of enantiomers.'), 'bad');
          paintSort();
          finishCheck();
        });
        grid.appendChild(h('div', { class: 'card' + (got ? ' done' : '') }, [
          h('div', { class: 'rxn mini-rxn' }, [Draw.mol(alk(rx[0]), { label: molName(alk(rx[0])) }), h('div', { class: 'yields' }, [h('span', { class: 'reagent-text', text: rtext(rx[1]) })]),
            Draw.mol(Add.plain(a2.product), { ref: U.frame(alk(rx[0])), label: 'The product, with no configuration shown' })]),
          h('p', { class: 'muted', text: molName(alk(rx[0])) + ' + ' + rtext(rx[1]) }), row]));
      });
      sortArea.appendChild(U.panel('Sort six anti additions', 'what forms?', [grid, U.wordCard('racemic', { recall: true, cls: 'small' })]));
      if (!sortArea.querySelector('.saybox')) sortArea.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['Anti addition of Br₂ to a cis alkene gives ', 0, '; to the trans alkene, ', 1, '.'],
        blanks: [['a pair of enantiomers', 'one meso compound'], ['one meso compound', 'a pair of enantiomers']],
        why: [['Look at (Z)-but-2-ene: its two attacks gave (2S,3S) and (2R,3R).'], ['Look at (E)-but-2-ene: both attacks gave the same compound, with an internal mirror plane.']]
      }, pr, 'say', function () { finishCheck(); })]));
    }
    function finishCheck() {
      var sorted = s.sort.every(function (x, j) { return pr.s && pr.s[j] === OUT[an(x[0], x[1]).outcome]; });
      if (sorted && pr.say && !done(s.id)) U.complete('All six sorted: cis gives enantiomers, trans gives meso (when the halves match).');
    }
  };

  /* ======================================================== halohydrin */

  R.halohydrin = function (s) {
    var pr = U.progress(s.id), stops = [];
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'halohydrin', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var m = alk(s.alk);
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('Why water, and why there', null, [Viz.crowd(), U.reveal([
          'Water is the solvent: around each bridge there are far more water molecules than Br⁻ ions, so water opens it.',
          'Water attacks the more substituted carbon, even though it is more crowded. That carbon’s bond to the bridge is longer and weaker, and it carries more of the + charge (a larger δ+), as a more stable carbocation would. Still from the back side: anti.'])]),
        U.panel('A new word', null, [U.wordCard('bromohydrin')])
      ]));
      var cb = U.chainBox(AMech.chain(m, 'Br2H2O'));
      stops.push(cb.stop);
      area.appendChild(U.panel('Worked: ' + molName(m) + ' + ' + rtext('Br2H2O'), 'three steps: play each', [cb.node, product(s.alk, 'Br2H2O')]));
      var drawHost = h('div');
      var say = U.sayBack({
        text: ['In water, ', 0, ' opens the bridge. It attacks the ', 1, ' carbon, which carries more of the + charge. Br and OH on neighbouring carbons: a ', 2, '.'],
        blanks: [['water', 'Br⁻'], ['more substituted', 'less substituted'], ['bromohydrin', 'dibromide']],
        why: [['Br⁻ is there too, but water is everywhere: it is the solvent.'], ['The less substituted carbon has the smaller δ+.'], ['A dibromide has two Br and no OH.']]
      }, pr, 'say', function () { paintDraw(); });
      area.appendChild(U.panel('Say it back', null, [say]));
      area.appendChild(drawHost);
      function paintDraw() {
        if (drawHost.firstChild) return;
        drawHost.appendChild(h('h3', { class: 'sub-head', text: 'Your turn: all three steps' }));
        drawHost.appendChild(drawSet(s, pr, function (ch) { return ch; }, function () {
          U.complete('A bromohydrin: water opens the bridge at the more substituted carbon, from the back side.');
        }, { side: function (A, spec) { return product(spec[0], spec[1]); } }));
      }
      if (pr.say) paintDraw();
      if (fresh) U.showArea(area);
    });
    return { destroy: function () { stops.forEach(function (f) { f(); }); } };
  };

  /* ========================================================== oxymerc */

  R.oxymerc = function (s) {
    var pr = U.progress(s.id), stops = [];
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'oxymerc', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var m = alk(s.alk), A = an(s.alk, 'HgOAc');
      var chain = AMech.chain(m, 'HgOAc');
      var mid = Play.outcome(chain[chain.length - 1]).products[0];
      var cb = U.chainBox(chain);
      stops.push(cb.stop);
      area.appendChild(h('div', { class: 'work work-wide' }, [
        U.panel('Through a bridge', 'Hg(OAc)₂, H₂O, then NaBH₄', [
          h('p', { class: 'muted', text: '1. Hg(OAc)₂ loses one acetate (OAc⁻) and its Hg bridges the C=C: a mercurinium ion (shown here, not drawn).' }),
          U.rxn(alk(s.alk), 'Hg(OAc)₂', [bridgeCard(s.alk, 'HgOAc')]),
          h('p', { class: 'muted', text: '2. Water opens the bridge at the more substituted carbon, then loses an H⁺. Play it:' }),
          cb.node,
          h('p', { class: 'muted', text: '3. NaBH₄ replaces the HgOAc with an H (shown, not drawn):' }),
          U.rxn(h('figure', { class: 'mol-card' }, [Draw.mol(mid, { ref: U.frame(m), label: 'The alcohol still carrying HgOAc' })]), 'NaBH₄', [product(s.alk, 'HgOAc')])
        ]),
        U.panel('Through a carbocation', 'H₃O⁺, the same alkene', [U.rxn(alk(s.alk), 'H₃O⁺', [product(s.alk, 'H3O')]),
          U.reveal([U.verdict(P.oxymerc, pr.poxymerc) + 'H₃O⁺ makes a 2° carbocation, which a methyl shift turns 3°: the skeleton changes. The mercurinium ion is a bridge, never a free carbocation, so nothing shifts: Markovnikov water, skeleton unchanged.']),
          U.wordCard('mercurinium', { cls: 'small' })])
      ]));
      area.appendChild(U.panel('A new word', null, [U.wordCard('oxymerc')]));
      area.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['The mercurinium ion is a ', 0, ', so ', 1, ' rearranges. Water attacks the ', 2, ' carbon; NaBH₄ then replaces the Hg with ', 3, '.'],
        blanks: [['bridge', 'carbocation'], ['nothing', 'a methyl group'], ['more substituted', 'less substituted'], ['H', 'OH']],
        why: [['A carbocation would rearrange here, as H₃O⁺ shows. Hg bridges the two carbons.'], ['Only a free carbocation rearranges.'], ['As with a bromonium ion, the carbon with the larger δ+.'], ['The OH came from water; NaBH₄ brings the H.']]
      }, pr, 'say', function (f) { if (f || !done(s.id)) U.complete('Oxymercuration-demercuration: Markovnikov water, no rearrangement.'); })]));
      if (fresh) U.showArea(area);
    });
    return { destroy: function () { stops.forEach(function (f) { f(); }); } };
  };

  /* ========================================================== epoxide */

  R.epoxide = function (s) {
    var pr = U.progress(s.id), stops = [];
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'epoxide', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var m = alk(s.alk);
      var cb = U.chainBox(AMech.chain(m, 'RCO3H'));
      stops.push(cb.stop);
      area.appendChild(h('div', { class: 'work work-wide' }, [
        U.panel('Step by step', '1) RCO₃H  2) H₃O⁺', [
          h('p', { class: 'muted', text: '1. A peroxy acid hands one O to the C=C: an epoxide (shown here, not drawn).' }),
          U.rxn(alk(s.alk), 'RCO₃H', [U.figure({ epoxide: s.alk })]),
          h('p', { class: 'muted', text: '2. H₃O⁺ protonates the epoxide into a bridge; water opens it from the back side; water takes the extra H⁺. Play it:' }),
          cb.node, product(s.alk, 'RCO3H'),
          U.reveal([U.verdict(P.epoxide, pr.pepoxide) + 'The two OH groups end up on opposite faces: trans-cyclohexane-1,2-diol, both enantiomers. Adding two OH this way is anti dihydroxylation.'])
        ]),
        U.panel('Three new words', null, [U.wordCard('peroxyAcid', { cls: 'small' }), U.wordCard('epoxide', { cls: 'small' }), U.wordCard('protEpoxide', { cls: 'small' })])
      ]));
      var drawHost = h('div');
      area.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['A peroxy acid gives the C=C one O: an ', 0, '. H₃O⁺ protonates it into a ', 1, '; water opens it from the back side, so the two OH are ', 2, '.'],
        blanks: [['epoxide', 'alcohol'], ['bridge', 'carbocation'], ['anti (trans)', 'syn (cis)']],
        why: [['An alcohol has one OH on a carbon. The O here bridges two carbons.'], ['The protonated epoxide still holds both carbons: a bridge, never a free carbocation.'], ['The bridge blocks one face, so water comes in from the other.']]
      }, pr, 'say', function () { paintDraw(); })]));
      area.appendChild(drawHost);
      function paintDraw() {
        if (drawHost.firstChild) return;
        drawHost.appendChild(h('h3', { class: 'sub-head', text: 'Your turn: protonate, open, deprotonate' }));
        drawHost.appendChild(drawSet(s, pr, function (ch) { return ch; }, function () {
          U.complete('Anti dihydroxylation: the protonated epoxide is opened from the back side.');
        }, { side: function (A, spec) { return product(spec[0], spec[1]); } }));
      }
      if (pr.say) paintDraw();
      if (fresh) U.showArea(area);
    });
    return { destroy: function () { stops.forEach(function (f) { f(); }); } };
  };

  /* ============================================================ three */

  R.three = function (s) {
    var pr = U.progress(s.id);
    pr.r = pr.r || {};
    pr.q = pr.q || {};
    var KEYS = ['Br2', 'HgOAc', 'RCO3H'];
    var REAG = ['Br₂', 'Hg(OAc)₂, H₂O', 'RCO₃H, then H₃O⁺'];
    var host = h('div');
    stage().appendChild(host);
    function paint() {
      host.innerHTML = '';
      var grid = h('div', { class: 'cards three-cards' });
      KEYS.forEach(function (key, i) {
        var rOrder = U.shuffle([0, 1, 2], U.rng(U.seed() ^ (91 + i)));
        var rRow = U.choiceRow(rOrder.map(function (o) { return REAG[o]; }), rOrder.indexOf(i), pr.r[i] == null ? null : rOrder.indexOf(pr.r[i]), function (c) {
          var o = rOrder[c];
          pr.r[i] = o; U.persist();
          U.say(o === i ? 'Right.' : ['A Br⁺ bridge comes from Br₂.', 'An Hg bridge comes from Hg(OAc)₂.', 'An OH⁺ bridge is an epoxide (from RCO₃H) protonated by H₃O⁺.'][i], o === i ? 'good' : 'bad');
          paint(); check();
        });
        var order = U.shuffle([0, 1, 2], U.rng(U.seed() ^ (71 + i)));
        var pRow = h('div', { class: 'q-choices figs three' }, order.map(function (o) {
          var A = an(s.alk, KEYS[o]);
          var b = h('button', { type: 'button', class: 'choice' + (pr.q[i] === o ? (o === i ? ' right' : ' wrong') : ''), disabled: pr.q[i] === i, 'data-choice': o },
            [Draw.mol(A.isomers[0], { cls: 'choice-fig', ref: U.frame(alk(s.alk)), label: A.name })]);
          b.setAttribute('aria-label', A.name);
          b.addEventListener('click', function () {
            pr.q[i] = o; U.persist();
            U.say(o === i ? 'Right: ' + A.name + '.' : ['Br⁻ opens the bromonium ion: two Br, anti.', 'Water opens the mercurinium ion; NaBH₄ swaps the Hg for H: one OH.', 'Water opens the protonated epoxide: two OH, anti.'][i], o === i ? 'good' : 'bad');
            paint(); check();
          });
          return b;
        }));
        var ok = pr.r[i] === i && pr.q[i] === i;
        grid.appendChild(h('div', { class: 'card' + (ok ? ' done' : '') }, [bridgeCard(s.alk, key),
          h('p', { class: 'q-text', text: 'Made by:' }), rRow, h('p', { class: 'q-text', text: 'Opened, it gives:' }), pRow]));
      });
      host.appendChild(U.panel('Three bridges', 'each from cyclohexene', [grid]));
      host.appendChild(h('div', { class: 'work' }, [
        U.panel('One rule', null, [h('p', { class: 'rule', text: 'A bridge is opened from the back side (anti), at the more substituted carbon. There is no free carbocation, so nothing rearranges.' }),
          h('p', { class: 'muted', text: 'Oxymercuration-demercuration is the one you cannot see as anti: NaBH₄ replaces the Hg with H, so only one new group (the OH) is left to show a face.' })]),
        U.panel('Say it back', null, [U.sayBack({
          text: ['Every bridge is opened from the ', 0, ' at the ', 1, ' carbon, and since there is no free carbocation, ', 2, '.'],
          blanks: [['back side', 'front side'], ['more substituted', 'less substituted'], ['nothing rearranges', 'it can rearrange']],
          why: [['The bridge blocks the front side.'], ['That carbon carries more of the + charge.'], ['Only a free carbocation rearranges.']]
        }, pr, 'say', function () { check(); }), U.wordCard('bridge', { recall: true, cls: 'small' })])
      ]));
    }
    function check() {
      var all = KEYS.every(function (k, i) { return pr.r[i] === i && pr.q[i] === i; });
      if (all && pr.say && !done(s.id)) U.complete('Three bridges, one rule.');
      else if (all && !pr.say) U.say('All matched. Now say the rule back.', 'good');
    }
    paint();
    check();
  };

  /* ========================================================== predict */

  R.predict = function (s) {
    var pr = U.progress(s.id);
    var k = pr.k || 0;
    var host = h('div');
    stage().appendChild(host);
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
        if (s.problems.every(function (p, i) { return isDone(i); })) U.complete(msg + ' All six predicted.');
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
        : mode === 'faded' ? 'The first two decisions are worked: press Show this step for each. Then you decide the rest and press Check.'
        : 'Decide each step in turn, then press Check.';
      host.appendChild(chips);
      host.appendChild(U.panel('Problem ' + (k + 1) + ': ' + MODE[mode], molName(m) + ' + ' + rtext(spec[1]), [h('p', { class: 'muted b-note', text: note }), b.node]));
      if (isDone(k)) b.lock();
      else if ((pr['m' + k] || 0) >= 3) b.showMe();
    }
    paint();
  };
})();
