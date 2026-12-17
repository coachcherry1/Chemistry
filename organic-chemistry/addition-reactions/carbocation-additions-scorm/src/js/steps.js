/* steps.js: module 2's steps, through a carbocation (pkg.js lists them).
 *
 *   where        predict where the Br goes; Markovnikov, regiochemistry
 *   why          the two carbocations step 1 could make; the race over two hills
 *   mechWorked   Mechanism 8.1 worked: play each step, then say it back
 *   mechYours    draw the arrows: faded (one arrow given), then alone
 *   faces        the flat carbocation in 3D, attacked from each face; sort
 *                six additions into one product or a pair of enantiomers
 *   shift        hydride and methyl shifts, drawn step by step
 *   hydration    acid-catalyzed hydration: Markovnikov water, the catalyst
 *   hydmech      Mechanism 8.2 worked, then faded; the oxonium ion
 *   equilibrium  dilute or concentrated acid: the water slider
 *   peroxides    HBr with ROOR: anti-Markovnikov, and only HBr
 *   predict      the builder: worked, faded, then alone
 */

(function () {
  'use strict';

  var U = App.U, h = U.h, R = App.RENDER, P = App.PREDICT;

  function stage() { return U.stage(); }
  function an(id, key) { return Add.analyse(alk(id), key); }
  function rtext(key) { return Add.REAGENTS[key].text; }
  function product(id, key) { return U.productCard(an(id, key).isomers, { ref: U.frame(alk(id)) }); }

  /* The alkene with its two vinylic carbons marked, and a legend saying how
     many H atoms and carbons each carries. */
  function labelled(m) {
    var e = Add.alkene(m), hot = {}, rows = [];
    [e.a, e.b].forEach(function (c, k) {
      var other = c === e.a ? e.b : e.a;
      var n = Add.others(m, c, other);
      hot[c] = k ? 'hot2' : 'hot';
      rows.push(h('li', { class: 'leg-' + (k ? 'b' : 'a') }, [h('span', { class: 'leg-dot' }), (m.atoms[c].h ? 'CH' + (m.atoms[c].h > 1 ? '₂' : '') + ' end: ' : 'C end: ') +
        m.atoms[c].h + ' H, ' + n + ' carbon' + (n === 1 ? '' : 's') + ' on it' + (n > Add.others(m, other, c) ? ' (more substituted)' : n < Add.others(m, other, c) ? ' (less substituted)' : '')]));
    });
    return h('figure', { class: 'mol-card' }, [Draw.mol(m, { hot: hot, label: 'Bond-line formula of ' + molName(m) + ' with the two carbons of the C=C marked' }),
      h('figcaption', { class: 'name', text: molName(m) }), h('ul', { class: 'legend-list' }, rows)]);
  }

  /* ============================================================= where */

  R.where = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top);
    stage().appendChild(area);
    var m = alk(s.alk), A = an(s.alk, s.reagent);
    U.predictPanel(top, 'where', pr, function (fresh) {
      area.innerHTML = '';
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('What forms', null, [
          U.rxn(labelled(m), rtext(s.reagent), [product(s.alk, s.reagent)]),
          U.reveal(['The Br goes to the more substituted carbon (the one with more carbons on it), and the H to the CH₂ end, which already had more H atoms. ' +
            'Of the two possible products, one forms: the addition is regioselective.'])
        ]),
        U.panel('Two new words', null, [U.wordCard('regiochemistry'), U.wordCard('markovnikov')])
      ]));
      area.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['HBr adds to 2-methylpropene with the Br on the ', 0, ' carbon and the H on the carbon that already had ', 1, ' H atoms: ', 2, ' addition.'],
        blanks: [['more substituted', 'less substituted'], ['more', 'fewer'], ['Markovnikov', 'anti-Markovnikov']],
        why: [['The Br is on the C that carries two CH₃ groups: the more substituted one.'], ['The CH₂ end had two H atoms, the other end none.'], ['Anti-Markovnikov is the opposite: Br on the less substituted carbon.']]
      }, pr, 'say', function (f) { if (f || !U.isDone(s.id)) U.complete('Markovnikov addition: next, why it happens.'); })]));
      if (fresh) U.showArea(area);
    });
  };

  /* =============================================================== why */

  R.why = function (s) {
    var pr = U.progress(s.id);
    var m = alk(s.alk), A = an(s.alk, s.reagent);
    var e = Add.alkene(m);
    var other = A.proto === e.a ? e.b : e.a;
    var top = h('div'), area = h('div');
    stage().appendChild(top);
    stage().appendChild(area);
    var good = Add.protonate(m, A.proto, { drawH: true }), bad = Add.protonate(m, other, { drawH: true });
    var lowW = Chart.degreeWord(good, good.plus), highW = Chart.degreeWord(bad, bad.plus);
    U.predictPanel(top, 'hill', pr, function (fresh) {
      area.innerHTML = '';
      var race = Viz.race({ low: lowW, high: highW, share: 0.9 });
      var go = h('button', { type: 'button', class: 'primary', text: pr.raced ? 'Race them again' : 'Race 20 molecules' });
      var after = h('div');
      function done() {
        if (!pr.raced) { pr.raced = 1; U.persist(); }
        after.innerHTML = '';
        after.appendChild(U.reveal([
          'Nearly every molecule crosses the lower hill, to the ' + lowW + '. It is the more stable carbocation: its three alkyl groups are electron-donating and spread out the + charge. ' +
          'A more stable carbocation has a lower hill in front of it, so it forms faster.',
          'Br⁻ then attacks that carbocation. So the H goes where it leaves the more stable carbocation, and the Br ends up on the more substituted carbon: Markovnikov.'
        ]));
        if (!U.isDone(s.id)) U.complete('The more stable carbocation wins the race.');
        go.textContent = 'Race them again';
      }
      go.addEventListener('click', function () { race.play(done); });
      area.appendChild(h('div', { class: 'work work-wide' }, [
        U.panel('The race over two hills', 'step 1 only', [race.node, h('div', { class: 'btnrow' }, [go]), after]),
        U.panel('The two carbocations step 1 could make', null, [
          h('div', { class: 'pair-row' }, [
            h('figure', null, [Draw.mol(good, { mech: true, ref: U.frame(m), label: 'H on the CH₂ end: a ' + lowW }), h('figcaption', { text: 'H on the CH₂ end: ' + lowW })]),
            h('figure', null, [Draw.mol(bad, { mech: true, ref: U.frame(m), label: 'H on the other end: a ' + highW }), h('figcaption', { text: 'H on the other end: ' + highW })])
          ]),
          U.wordCard('carbocation', { recall: true, cls: 'small' })
        ])
      ]));
      if (pr.raced) { race.end(); done(); }
      if (fresh) U.showArea(area);
    });
  };

  /* ======================================================= mechWorked */

  R.mechWorked = function (s) {
    var pr = U.progress(s.id);
    var m = alk(s.alk), A = an(s.alk, s.reagent);
    var scenes = AMech.chain(m, s.reagent);
    var prof = AMech.profileFor(A);
    var eb = U.energyBox(prof.pts, { p: 0 });
    var cb = U.chainBox(scenes, {
      titles: scenes.map(function (sc) { return sc.title; }),
      onInput: function (i, p) { eb.draw(prof.cuts[i] + (prof.cuts[i + 1] - prof.cuts[i]) * p); }
    });
    var say = U.sayBack({
      text: ['Step 1 is a ', 0, ': the π bond takes the H, and the ', 1, ' carbocation forms. Step 2 is a ', 2, ': Br⁻ attacks the carbocation.'],
      blanks: [['proton transfer', 'nucleophilic attack', 'loss of a leaving group'], ['more stable (3°)', 'less stable (1°)'], ['nucleophilic attack', 'proton transfer', 'carbocation rearrangement']],
      why: [['A nucleophilic attack is one arrow to a carbon; here two arrows move an H from Br to the carbon.', 'Nothing leaves the alkene; it gains an H.'],
            ['Watch which end the H went to: the + charge is on the carbon with three carbons on it.'],
            ['A proton transfer moves an H. Here Br⁻ makes a bond to the C⁺ with a lone pair.', 'Nothing rearranges here: Br⁻ attacks directly.']]
    }, pr, 'say', function (f) { if (f || !U.isDone(s.id)) U.complete('Two steps: proton transfer, then nucleophilic attack.'); });
    stage().appendChild(h('div', { class: 'work work-wide' }, [
      U.panel('The mechanism, worked', molName(m) + ' + ' + rtext(s.reagent), [cb.node]),
      U.panel('Energy', null, [eb.node, U.wordCard('intermediate', { recall: true, cls: 'small' })])
    ]));
    stage().appendChild(U.panel('Say it back', null, [say]));
    return { destroy: cb.stop };
  };

  /* ======================================================== mechYours */

  /* Draw every step's arrows. pr keys: p<k>s<i> per problem and step. */
  function drawChain(s, pr, onAll, opts) {
    opts = opts || {};
    var k = pr.k || 0;
    var host = h('div');
    function stepsOf(i) { return AMech.chain(alk(s.problems[i][0]), s.problems[i][1]); }
    function doneProb(i) { return stepsOf(i).every(function (sc, j) { return pr['p' + i + 's' + j]; }); }
    function paint() {
      host.innerHTML = '';
      var spec = s.problems[k];
      var m = alk(spec[0]), A = an(spec[0], spec[1]);
      var scenes = stepsOf(k);
      var prof = AMech.profileFor(A);
      var j = 0;
      while (j < scenes.length - 1 && pr['p' + k + 's' + j]) j++;
      var eb = U.energyBox(prof.pts, { p: prof.cuts[j], upto: prof.cuts[j] });
      var chips = U.chipRow('Problem', s.problems.map(function (p) { return molName(alk(p[0])) + ' + ' + rtext(p[1]); }), k,
        doneProb, function (i) { return i === 0 || doneProb(i - 1); }, function (i) { k = i; pr.k = i; U.persist(); paint(); });
      var stepChips = U.chipRow('Step', scenes.map(function (sc, i) { return (i + 1) + '  ' + sc.title; }), j,
        function (i) { return !!pr['p' + k + 's' + i]; }, function (i) { return i === 0 || !!pr['p' + k + 's' + (i - 1)]; }, function (i) { j = i; draw(); });
      var drawHost = h('div'), after = h('div');
      var fade = spec[2] && j === 0 ? spec[2] : null;
      function draw() {
        drawHost.innerHTML = '';
        var here = j;
        var ab = U.arrowBox(scenes[j], pr, 'p' + k + 's' + j, function (fresh) {
          if (fresh) U.say((here === 0 ? 'Right: a proton transfer. ' : here === scenes.length - 1 ? 'Right: the last step. ' : 'Right. ') + 'Watch it play.', 'good');
          if (here < scenes.length - 1) drawHost.appendChild(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: 'On to step ' + (here + 2) + ' →',
            onclick: function () { j = here + 1; paint(); } })]));
          else paintAfter();
          if (s.problems.every(function (p, i) { return doneProb(i); }) && !U.isDone(s.id)) onAll();
          else if (doneProb(k) && k + 1 < s.problems.length && here === scenes.length - 1) drawHost.appendChild(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: 'Next problem →',
            onclick: function () { k = k + 1; pr.k = k; U.persist(); paint(); } })]));
        }, { fade: fade, onPlay: function (p) { eb.draw(prof.cuts[here] + (prof.cuts[here + 1] - prof.cuts[here]) * p); } });
        drawHost.appendChild(ab.node);
        if (fade) U.say('One arrow is drawn for you (grey). Add the rest, then press Check.', '');
      }
      function paintAfter() {
        after.innerHTML = '';
        after.appendChild(h('div', null, [h('p', { class: 'muted', text: 'The product:' }), U.productCard(A.isomers, { ref: scenes[0].frame })]));
      }
      host.appendChild(h('div', { class: 'work work-wide' }, [
        U.panel('Draw the arrows', null, [chips, stepChips, drawHost]),
        U.panel('Energy', opts.hint || null, [eb.node, after])
      ]));
      draw();
      if (doneProb(k)) paintAfter();
    }
    paint();
    return host;
  }

  R.mechYours = function (s) {
    var pr = U.progress(s.id);
    stage().appendChild(drawChain(s, pr, function () { U.complete('Both mechanisms drawn: proton transfer, then nucleophilic attack, every time.'); }));
  };

  /* ============================================================ faces */

  R.faces = function (s) {
    var pr = U.progress(s.id);
    pr.f = pr.f || 0;
    var A = an(s.alk, s.reagent);
    var top = h('div'), area = h('div'), sortArea = h('div');
    stage().appendChild(top); stage().appendChild(area); stage().appendChild(sortArea);
    var opened = false;
    U.predictPanel(top, 'faces', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var F = Viz.faces(A);
      var face = 1;
      var vb = U.viewerBox({ radius: 4.3, R: GEOM.mmul(Viewer3D.rotX(-1.32), Viewer3D.rotY(0.5)), label: '3D model of the carbocation from pent-1-ene with Br⁻ coming in. Drag or use the arrow keys to turn it.' });
      var read = h('p', { class: 'readout' });
      var sl = U.slider(update, { p: 0, from: 'Carbocation', to: 'Product' });
      var bTop = h('button', { type: 'button', class: 'mini', 'aria-pressed': 'true', text: 'Br⁻ from the top face' });
      var bBot = h('button', { type: 'button', class: 'mini', 'aria-pressed': 'false', text: 'Br⁻ from the bottom face' });
      [bTop, bBot].forEach(function (b, i) {
        b.addEventListener('click', function () {
          face = i ? -1 : 1;
          bTop.setAttribute('aria-pressed', face > 0 ? 'true' : 'false');
          bBot.setAttribute('aria-pressed', face < 0 ? 'true' : 'false');
          sl.set(0);
          if (!U.reduceMotion) sl.play.click();
        });
      });
      var pics = h('div');
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('In 3D', 'drag to turn', [vb.node, sl.node, h('div', { class: 'view-row' }, [bTop, bBot])]),
        U.panel('What forms', null, [read, pics])
      ]));
      vb.start();
      function update(p) {
        vb.viewer().setFrame(F.frame(p, face));
        read.textContent = p < 0.3 ? 'The carbocation is flat. Its empty p orbital (blue) sticks out above and below: both faces are open.'
          : p < 0.8 ? 'Br⁻ comes in from the ' + (face > 0 ? 'top' : 'bottom') + ' face. The other three groups bend away from it.'
          : 'The new C–Br bond is on the ' + (face > 0 ? 'top' : 'bottom') + ' face.';
        if (p >= 0.98) {
          var bit = face > 0 ? 1 : 2;
          if (!(pr.f & bit)) { pr.f |= bit; U.persist(); }
          paintPics();
        }
      }
      function paintPics() {
        pics.innerHTML = '';
        var list = [];
        if (pr.f & 1) list.push(h('figure', null, [Draw.mol(F.product(1), { ref: U.frame(alk(s.alk)), label: 'From the top face: ' + Name.name(F.product(1)) }), h('figcaption', { text: 'From the top: ' + Name.name(F.product(1)) })]));
        if (pr.f & 2) list.push(h('figure', null, [Draw.mol(F.product(-1), { ref: U.frame(alk(s.alk)), label: 'From the bottom face: ' + Name.name(F.product(-1)) }), h('figcaption', { text: 'From the bottom: ' + Name.name(F.product(-1)) })]));
        pics.appendChild(h('div', { class: 'pair-row' }, list));
        if (pr.f === 3) {
          pics.appendChild(U.reveal([U.verdict(P.faces, pr.pfaces) + 'The two faces are equally open, so both products form in equal amounts. They are mirror images: a pair of enantiomers. ' +
            'Klein draws both, or one with “+ En”.']));
          pics.appendChild(U.wordCard('racemic'));
          pics.appendChild(U.sayBack({
            text: ['The carbocation is ', 0, ', so Br⁻ attacks ', 1, ' equally. Equal amounts of the two enantiomers are a ', 2, '.'],
            blanks: [['flat', 'crowded on one side'], ['both faces', 'only the top face'], ['racemic mixture', 'meso compound']],
            why: [['The C⁺ has three bonds in one plane and its empty p orbital above and below.'], ['Nothing blocks either face of a flat carbocation.'], ['A meso compound is one molecule with an internal mirror plane. Two enantiomers in equal amounts are a racemic mixture.']]
          }, pr, 'say', function () { finishCheck(); }));
          paintSort();
        } else U.say('Now let Br⁻ come in from the other face.', '');
      }
      update(0);
      if (pr.f) paintPics();
      if (fresh) U.showArea(area);
    });

    /* one product, or a pair of enantiomers? */
    function paintSort() {
      sortArea.innerHTML = '';
      pr.s = pr.s || {};
      var grid = h('div', { class: 'cards sort-cards' });
      s.sort.forEach(function (rx, i) {
        var a2 = an(rx[0], rx[1]);
        var pair = a2.isomers.length === 2;
        var plainP = Add.plain(a2.product);
        var at = a2.at;
        var lab = {}; lab[at] = '?';
        var hotAt = {}; hotAt[at] = 'hot';
        var got = pr.s[i] === (pair ? 1 : 0);
        var row = U.choiceRow(['One product', 'Racemic mixture'], pair ? 1 : 0, pr.s[i], function (c) {
          pr.s[i] = c; U.persist();
          if (c === (pair ? 1 : 0)) {
            U.say(pair ? 'Right: the carbon marked ? carries four different groups, so it is a new chirality centre, and the flat carbocation is attacked from both faces: a racemic mixture.'
              : 'Right: the carbon marked ? has two identical groups, so it is not a chirality centre. One product, drawn with no wedge or dash.', 'good');
            finishCheck();
          } else U.say(pair ? 'Look at the carbon marked ?: H, the halogen and two different carbon chains. Four different groups: a chirality centre, so both enantiomers form, a racemic mixture.'
            : 'Look at the carbon marked ?: two of its groups are the same, so it is not a chirality centre, and there is only one product.', 'bad');
          paintSort();
        });
        grid.appendChild(h('div', { class: 'card' + (got ? ' done' : '') }, [
          h('div', { class: 'rxn mini-rxn' }, [Draw.mol(alk(rx[0]), { label: molName(alk(rx[0])) }), h('div', { class: 'yields' }, [h('span', { class: 'reagent-text', text: rtext(rx[1]) })]),
            Draw.mol(plainP, { numbers: lab, hot: hotAt, ref: U.frame(alk(rx[0])), label: 'The product, with the carbon that got the new group marked ?' })]),
          h('p', { class: 'muted', text: molName(alk(rx[0])) + ' + ' + rtext(rx[1]) }), row]));
      });
      sortArea.appendChild(U.panel('One product, or a racemic mixture?', 'is the carbon marked ? a chirality centre?', [grid, U.wordCard('chiralityCentre', { recall: true, cls: 'small' })]));
    }
    /* done when the sentence is said back and all six are sorted */
    function finishCheck() {
      var sorted = s.sort.every(function (x, j) { var p2 = an(x[0], x[1]).isomers.length === 2; return pr.s && pr.s[j] === (p2 ? 1 : 0); });
      if (sorted && pr.say && !U.isDone(s.id)) U.complete('All six sorted. A new chirality centre from a carbocation always comes out as a racemic mixture.');
      else if (!sorted && pr.say) U.say('Now sort the six additions below.', '');
    }
  };

  /* ============================================================ shift */

  R.shift = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'shift', pr, function (fresh) {
      if (opened) return;
      opened = true;
      area.appendChild(drawChain(s, pr, function () {
        U.complete('Both rearrangements drawn. Through a carbocation, always ask: can it rearrange to a more stable one?');
      }, { hint: 'products: major, then minor' }));
      area.appendChild(U.reveal(['Klein: when a shift is possible, HX addition gives a mixture of the rearranged and the unrearranged products, so it is only useful when rearrangements are not a concern. ' +
        'The rearranged product (from the more stable carbocation) is the major one here.']));
      area.appendChild(h('div', { class: 'pair-row' }, [U.wordCard('hydrideShift', { recall: true, cls: 'small' }), U.wordCard('methylShift', { recall: true, cls: 'small' })]));
      if (fresh) U.showArea(area);
    });
  };

  /* ======================================================== hydration */

  R.hydration = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'hydration', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var m = alk(s.alk);
      var rates = h('div', { class: 'rate-row' }, [['ethylene', '1'], ['propene', 'about 1 million'], ['mp', 'about 100 billion']].map(function (x) {
        var a2 = alk(x[0]), A2 = an(x[0], 'H3O');
        var cat = Add.protonate(a2, A2.proto, { drawH: true });
        return h('figure', { class: 'rate-card' }, [Draw.mol(a2, { label: molName(a2) }), h('span', { class: 'yields-small', text: '→' }),
          Draw.mol(cat, { mech: true, ref: U.frame(a2), label: Chart.degreeWord(cat, cat.plus) }),
          h('figcaption', null, [h('b', { text: molName(a2) + ': ' }), Chart.degreeWord(cat, cat.plus) + ', relative rate ' + x[1]])]);
      }));
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('Water adds Markovnikov', 'H₂O with H₂SO₄ is written H₃O⁺', [U.rxn(m, 'H₃O⁺', [product(s.alk, 'H3O')]),
          U.reveal([U.verdict(P.hydration, pr.phydration) + 'The OH goes to the more substituted carbon, just as Br did: the same carbocation decides it.']), U.wordCard('acidHydration')]),
        U.panel('The acid is given back', null, [Viz.cycle(), U.wordCard('catalyst')])
      ]));
      area.appendChild(U.panel('The more stable the carbocation, the faster', 'Klein’s relative rates', [rates,
        h('p', { class: 'muted', text: 'Each alkyl group on the carbocation makes it more stable and the reaction many times faster.' })]));
      area.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['With H₃O⁺, the OH goes to the ', 0, ' carbon. The acid is a ', 1, ': the H⁺ it gives in step 1 comes ', 2, ' in step 3.'],
        blanks: [['more substituted', 'less substituted'], ['catalyst', 'reactant', 'product'], ['back', 'off as H₂']],
        why: [['The same carbocation decides it: the H goes where the more stable carbocation results.'], ['A reactant is used up. The acid is given back.', 'The acid is not made by the reaction.'], ['Water takes the H⁺ back off the O.']]
      }, pr, 'say', function (f) { if (f || !U.isDone(s.id)) U.complete('Next: the three steps.'); })]));
      if (fresh) U.showArea(area);
    });
  };

  /* ========================================================== hydmech */

  R.hydmech = function (s) {
    var pr = U.progress(s.id);
    var k = pr.k || 0;
    var host = h('div');
    stage().appendChild(host);
    function paint() {
      host.innerHTML = '';
      var spec = s.problems[k];
      var chips = U.chipRow('Problem', s.problems.map(function (p, i) { return (i ? 'Your turn: ' : 'Worked: ') + molName(alk(p[0])); }), k,
        function (i) { return !!pr['done' + i]; }, function (i) { return i === 0 || !!pr.done0; }, function (i) { k = i; pr.k = i; U.persist(); paint(); });
      host.appendChild(chips);
      if (spec[2] === 'worked') worked(spec); else yours(spec);
    }
    function worked(spec) {
      var m = alk(spec[0]), A = an(spec[0], spec[1]);
      var scenes = AMech.chain(m, spec[1]);
      var prof = AMech.profileFor(A);
      var eb = U.energyBox(prof.pts, { p: 0 });
      var cb = U.chainBox(scenes, { onInput: function (i, p) { eb.draw(prof.cuts[i] + (prof.cuts[i + 1] - prof.cuts[i]) * p); } });
      host.appendChild(h('div', { class: 'work work-wide' }, [
        U.panel('Hydration, worked', molName(m) + ' + H₃O⁺', [cb.node]),
        U.panel('Energy', null, [eb.node, U.wordCard('oxonium', { cls: 'small' })])
      ]));
      host.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['Step 1, a ', 0, ', makes the carbocation. Step 2: water attacks it, making an ', 1, '. Step 3, a proton transfer: a second ', 2, ' takes the H⁺ off the O.'],
        blanks: [['proton transfer', 'nucleophilic attack'], ['oxonium ion', 'alcohol', 'alkene'], ['water', 'Br⁻', 'carbocation']],
        why: [['The π bond takes an H from H₃O⁺: an H moving without its electrons.'], ['The alcohol comes after step 3. After step 2 the O has three bonds and a + charge.', 'Nothing here is an alkene any more.'], ['There is no Br⁻ in hydration.', 'The carbocation is gone after step 2.']]
      }, pr, 'say0', function () { pr.done0 = 1; U.persist(); U.say('Worked example done. Now your turn.', 'good');
        host.appendChild(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: 'Your turn →', onclick: function () { k = 1; pr.k = 1; U.persist(); paint(); } })])); })]));
    }
    function yours(spec) {
      var sub = { problems: [spec], id: s.id };
      var pr2 = pr.y = pr.y || {};
      host.appendChild(drawChain(sub, pr2, function () { pr.done1 = 1; U.persist(); U.complete('All three steps drawn: proton transfer, nucleophilic attack, proton transfer.'); }));
    }
    paint();
  };

  /* ====================================================== equilibrium */

  R.equilibrium = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false, box = null;
    U.predictPanel(top, 'water', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var m = alk(s.alk), alc = an(s.alk, 'H3O').product;
      var read = h('p', { class: 'readout' });
      var eq = h('div', { class: 'eq-line' });
      box = Viz.eqBox({ left: m, right: alc, value: 0.5, onChange: paintEq });
      var range = h('input', { type: 'range', min: 0, max: 100, value: 50, class: 'prog-range', 'aria-label': 'Amount of water: from very little (concentrated acid) to a lot (dilute acid)' });
      range.addEventListener('input', function () { box.set(+range.value / 100); });
      function paintEq(k) {
        var v = +range.value / 100;
        eq.innerHTML = '';
        eq.appendChild(Draw.mol(m, { label: molName(m), scale: 26 }));
        eq.appendChild(h('span', { class: 'eq-plus', text: '+ H₂O' }));
        eq.appendChild(h('span', { class: 'eq-arrows' + (k.alcohol > k.alkene ? ' fwd' : k.alcohol < k.alkene ? ' back' : ''), text: '⇌', 'aria-label': 'equilibrium arrows' }));
        eq.appendChild(Draw.mol(alc, { label: molName(alc), scale: 26, ref: U.frame(m) }));
        read.textContent = (v > 0.75 ? 'Dilute acid: lots of water. ' : v < 0.25 ? 'Concentrated acid: very little water. ' : '') +
          'The flask holds ' + k.alcohol + ' alcohol and ' + k.alkene + ' alkene molecules: mostly ' + (k.alcohol > k.alkene ? 'alcohol.' : k.alcohol < k.alkene ? 'alkene.' : 'half and half.');
        if (v > 0.85) pr.hi = 1;
        if (v < 0.15) pr.lo = 1;
        if (pr.hi && pr.lo && !U.isDone(s.id)) {
          U.persist();
          U.complete('Lots of water pushes the equilibrium to the alcohol; little water pulls it back to the alkene.');
          area.appendChild(U.reveal([U.verdict(P.water, pr.pwater) + 'Dilute acid (mostly water) favours the alcohol; concentrated acid (very little water) favours the alkene. ' +
            'The second is the acid-catalyzed dehydration (E1) you met with eliminations: the same equilibrium, run backwards.']));
        }
      }
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('The flask', 'move the slider', [box.node, h('div', { class: 'range-row' }, [h('span', { text: 'Little water' }), range, h('span', { text: 'Lots of water' })]), read]),
        U.panel('One equilibrium', null, [eq, U.wordCard('leChatelier', { recall: true, cls: 'small' })])
      ]));
      box.set(0.5);
      if (pr.hi && pr.lo) area.appendChild(U.reveal(['Dilute acid (mostly water) favours the alcohol; concentrated acid (very little water) favours the alkene: the dehydration (E1) you met with eliminations.']));
      if (fresh) U.showArea(area);
    });
    return { destroy: function () { if (box) box.destroy(); } };
  };

  /* ======================================================== peroxides */

  R.peroxides = function (s) {
    var pr = U.progress(s.id);
    pr.c = pr.c || {};
    var top = h('div'), area = h('div');
    stage().appendChild(top); stage().appendChild(area);
    var opened = false;
    U.predictPanel(top, 'peroxide', pr, function (fresh) {
      if (opened) return;
      opened = true;
      var m = alk(s.alk);
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('Peroxides switch HBr', null, [
          U.rxn(m, 'HBr', [product(s.alk, 'HBr')]),
          U.rxn(alk(s.alk), 'HBr, ROOR', [product(s.alk, 'HBrROOR')]),
          U.reveal([U.verdict(P.peroxide, pr.pperoxide) + 'With peroxides, HBr goes by a different path with no carbocation (the reason comes later in the course), and the Br goes to the less substituted carbon: anti-Markovnikov. It works for HBr only, not HCl or HI.'])
        ]),
        U.panel('Two new words', null, [U.wordCard('antiMarkovnikov'), U.wordCard('peroxide')])
      ]));
      /* four quick cards */
      var cards = [['HBr', 'HBr'], ['HBrROOR', 'HBr, ROOR'], ['HCl', 'HCl'], ['HCl', 'HCl, ROOR']];
      var grid = h('div', { class: 'cards' });
      function paintCards() {
        grid.innerHTML = '';
        cards.forEach(function (c, i) {
          var A = an(s.alk, c[0]);
          var right = Add.plain(A.product);
          var R2 = Add.REAGENTS[c[0]];
          var wrongP = A.path === 'radical' ? Add.plain(an(s.alk, 'HBr').product)
            : (function () { var e = Add.alkene(m), p = m.clone(); p.bonds[e.k].order = 1; p.atoms[A.at].h++; var x = p.add(R2.X, {}); p.bond(A.proto, x, 1); return p; })();
          var order = U.shuffle([0, 1], U.rng(U.seed() ^ (31 + i)));
          var got = pr.c[i] === 0;
          var btns = order.map(function (o) {
            var mm = o === 0 ? right : wrongP;
            var b = h('button', { type: 'button', class: 'choice' + (got && o === 0 ? ' right' : '') + (pr.c[i] === o && o ? ' wrong' : ''), disabled: got, 'data-choice': o },
              [Draw.mol(mm, { label: Name.name(mm), cls: 'choice-fig', ref: U.frame(m) })]);
            b.setAttribute('aria-label', Name.name(mm));
            b.addEventListener('click', function () {
              pr.c[i] = o; U.persist();
              if (o === 0) {
                U.say(c[1] === 'HCl, ROOR' ? 'Right: peroxides change only HBr. HCl still adds Markovnikov.' : 'Right.', 'good');
                if (cards.every(function (x, j) { return pr.c[j] === 0; })) U.complete('Peroxides: anti-Markovnikov, and only with HBr.');
              } else U.say(c[1] === 'HCl, ROOR' ? 'Peroxides switch only HBr. HCl with peroxides still goes through a carbocation: Markovnikov.'
                : c[1] === 'HBr, ROOR' ? 'With peroxides the Br goes to the less substituted carbon.' : 'Without peroxides the halogen goes to the more substituted carbon (Markovnikov).', 'bad');
              paintCards();
            });
            return b;
          });
          grid.appendChild(h('div', { class: 'card' + (got ? ' done' : '') }, [h('p', { class: 'q-text', text: molName(m) + ' + ' + c[1] }), h('div', { class: 'q-choices figs two' }, btns)]));
        });
      }
      paintCards();
      area.appendChild(U.panel('Which product?', 'four quick ones', [grid]));
      if (fresh) U.showArea(area);
    });
  };

  /* ========================================================== predict */

  R.predict = function (s) {
    var pr = U.progress(s.id);
    var k = pr.k || 0;
    var host = h('div');
    stage().appendChild(host);
    function isDone(i) { return !!pr['ok' + i]; }
    function paint() {
      host.innerHTML = '';
      var spec = s.problems[k];
      var m = alk(spec[0]);
      var chips = U.chipRow('Problem', s.problems.map(function (p, i) { return (i + 1) + '  ' + molName(alk(p[0])) + ' + ' + rtext(p[1]); }), k,
        isDone, function (i) { return i === 0 || isDone(i - 1); }, function (i) { k = i; pr.k = i; U.persist(); paint(); });
      var b = Builder.make(m, spec[1], { say: U.say, onCheck: function (r) {
        if (r.ok) {
          pr['ok' + k] = 1; U.persist();
          U.say(r.msg, 'good');
          b.lock();
          if (s.problems.every(function (p, i) { return isDone(i); })) U.complete(r.msg + ' All five predicted.');
          else if (k + 1 < s.problems.length) host.appendChild(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: 'Next problem →',
            onclick: function () { k = k + 1; pr.k = k; U.persist(); paint(); } })]));
          return;
        }
        pr['m' + k] = (pr['m' + k] || 0) + 1; U.persist();
        U.say(r.msg, 'bad');
        if (pr['m' + k] >= 3) b.showMe();
      } });
      var mode = spec[2];
      var A = b.an;
      var note = null;
      if (mode === 'worked') {
        b.set(Builder.answerFor(m, spec[1]));
        var e = Add.alkene(m), other = A.proto === e.a ? e.b : e.a;
        note = U.reveal(['Worked for you. Path: HBr has no peroxides, so a carbocation forms.',
          'Where the H goes: on the end with more H atoms, leaving the ' + Chart.degreeWord(Add.protonate(m, A.proto), other) + '.',
          'Rearrangement: ' + (A.shift ? 'a ' + (A.shift.kind === 'H' ? 'hydride' : 'methyl') + ' shift.' : 'none makes it more stable, so none.'),
          'Faces: the Br goes on a carbon that ' + (A.centres.length ? 'is a chirality centre, so both enantiomers.' : 'is not a chirality centre, so one product, in the page.'),
          'Press Check to see it is right.']);
      } else if (mode === 'faded') {
        var ans = Builder.answerFor(m, spec[1]);
        b.set({ path: ans.path, pick: ans.pick, shift: null });
        note = U.reveal(['The path and the H are done for you. Decide the rest.']);
      }
      host.appendChild(chips);
      host.appendChild(U.panel('Build the product', molName(m) + ' + ' + rtext(spec[1]), [b.node, note]));
      if (isDone(k)) b.lock();
      else if ((pr['m' + k] || 0) >= 3) b.showMe();
    }
    paint();
  };
})();
