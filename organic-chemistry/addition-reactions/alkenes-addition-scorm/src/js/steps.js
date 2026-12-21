/* steps.js: module 1's steps, alkenes and addition (pkg.js lists them).
 *
 *   addition     predict which bond breaks; HBr adds across ethylene (the π
 *                lobes shrink as two σ bonds grow), then it runs backwards
 *   names        the six names decoded into the two groups they add (words
 *                to picture); the first is worked, one step at a time
 *   namepics     six pictures of what added, named (picture to words)
 *   nature       alkenes in everyday things: tap every C=C
 *   naming       Klein's naming steps, one decision at a time: worked,
 *                faded, then alone
 *   subst        tap the carbons on the C=C, then sort six alkenes by their
 *                degree of substitution
 *   temperature  the bonds broken and formed, ΔS, and the temperature slider
 *   paths        what the π bond attacks: draw the first step's arrows, then
 *                the three paths
 */

(function () {
  'use strict';

  var U = App.U, h = U.h, R = App.RENDER;

  function stage() { return U.stage(); }
  var STEM = { 2: 'eth', 3: 'prop', 4: 'but', 5: 'pent', 6: 'hex', 7: 'hept', 8: 'oct' };
  function addsBy(id) { return Add.ADDS.filter(function (a) { return a.id === id; })[0]; }

  /* the word cards of the six names, written out so each has its own card */
  var CARD = {
    hydrohalogenation: function () { return U.wordCard('hydrohalogenation'); },
    hydration: function () { return U.wordCard('hydration'); },
    hydrogenation: function () { return U.wordCard('hydrogenation'); },
    halogenation: function () { return U.wordCard('halogenation'); },
    halohydrin: function () { return U.wordCard('halohydrin'); },
    dihydroxylation: function () { return U.wordCard('dihydroxylation'); }
  };

  /* ========================================================= addition */

  R.addition = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top);
    stage().appendChild(area);
    U.predictPanel(top, 'addition', pr, function (fresh) {
      area.innerHTML = '';
      var back = false;
      var anim = Viz.addition({ p: 0 });
      var slHost = h('div'), after = h('div');
      var turn = h('button', { type: 'button', class: 'primary', text: 'Now run it backwards', hidden: !pr.fwd });
      function reached(p) {
        if (p < 0.999) return;
        if (!back && !pr.fwd) { pr.fwd = 1; U.persist(); paintAfter(true); }
        if (back && !pr.back) { pr.back = 1; U.persist(); paintAfter(true); }
      }
      function makeSlider() {
        slHost.innerHTML = '';
        var sl = U.slider(function (p) { anim.draw(back ? 1 - p : p, back); reached(p); },
          { from: back ? 'Bromoethane' : 'Ethylene + HBr', to: back ? 'Ethylene + HBr' : 'Bromoethane', ms: 4200,
            label: back ? 'Progress of the elimination' : 'Progress of the addition', done: function () { reached(1); } });
        slHost.appendChild(sl.node);
        anim.draw(back ? 1 : 0, back);
        return sl;
      }
      var sl = makeSlider();
      turn.addEventListener('click', function () { back = true; turn.hidden = true; sl.stop(); sl = makeSlider(); });
      function paintAfter(now) {
        after.innerHTML = '';
        turn.hidden = !pr.fwd || back || !!pr.back;
        if (!pr.fwd) return;
        after.appendChild(U.reveal(['In an addition reaction, two groups add across a double bond: the π bond breaks and two new σ bonds form, one to each carbon of the C=C. ' +
          'Here H and Br add across ethylene and bromoethane forms. (How the H and the Br arrive, step by step, comes in part 2.)']));
        after.appendChild(U.wordCard('addition'));
        if (!pr.back) return;
        after.appendChild(U.reveal(['Run backwards, two groups leave from neighbouring carbons and a π bond forms: an elimination, as in E1 and E2. Addition and elimination are the same change, in opposite directions.']));
        after.appendChild(U.panel('Say it back', null, [U.sayBack({
          text: ['In an addition reaction, the ', 0, ' bond breaks and two new ', 1, ' bonds form. Run backwards, it is an ', 2, '.'],
          blanks: [['π', 'σ'], ['σ', 'π'], ['elimination', 'addition', 'rearrangement']],
          why: [['The σ bond between the carbons stays; the weaker π bond breaks.'], ['The new bonds to H and Br are single bonds: σ bonds.'],
                ['Running an addition backwards makes the C=C again: groups leave, an elimination.', 'A rearrangement moves a group within one molecule.']]
        }, pr, 'say', function (f) { if (f || !U.isDone(s.id)) U.complete('An addition breaks the π bond; an elimination makes it.'); })]));
        if (now) U.showArea(after);
      }
      area.appendChild(h('div', { class: 'work work-wide' }, [
        U.panel('HBr adds across ethylene', 'the picture shows what changes', [h('div', { class: 'mol-wrap' }, [anim.node]), slHost, h('div', { class: 'btnrow' }, [turn])]),
        U.panel('What changed', null, [after])
      ]));
      paintAfter(false);
      if (fresh) U.showArea(area);
    });
  };

  /* ============================================================ names */

  /* One name at a time: its parts beside the key of word parts; the student
     picks the two groups; the product draws itself with the new atoms
     ringed, and the word's card appears. The first name is worked. */
  R.names = function (s) {
    var pr = U.progress(s.id);
    var host = h('div'), extra = h('div');
    stage().appendChild(host);
    stage().appendChild(extra);
    var k = pr.k || 0;
    var TILES = [['H', 'H'], ['Br', 'Br (a halogen, X)'], ['OH', 'OH']];
    function solved(i) { return !!pr['g' + i]; }
    function paint() {
      host.innerHTML = '';
      var id = s.order[k], A = addsBy(id);
      var slots = pr['t' + k] ? pr['t' + k].split(',') : [];
      var chips = U.chipRow('Name', s.order.map(function (x) { return addsBy(x).name; }), k, solved, function (i) { return i === 0 || solved(i - 1); },
        function (i) { k = i; pr.k = i; U.persist(); paint(); }, true);
      host.appendChild(chips);
      /* the word, split into its parts */
      var word = h('p', { class: 'word-split' }, PKG.SPLIT[id].map(function (p) { return h('span', { class: 'wpart', text: p }); }));
      var key = h('dl', { class: 'parts-key' }, [].concat.apply([], PKG.PARTS_KEY.map(function (x) { return [h('dt', { text: x[0] }), h('dd', { text: x[1] })]; })));
      var slotRow = h('div', { class: 'slot-row' }, [h('span', { class: 'chips-label', text: 'Adds' }),
        h('button', { type: 'button', class: 'slot' + (slots[0] ? ' filled' : ''), text: slots[0] ? label(slots[0]) : '?', disabled: solved(k), onclick: function () { clear(0); } }),
        h('span', { text: 'and' }),
        h('button', { type: 'button', class: 'slot' + (slots[1] ? ' filled' : ''), text: slots[1] ? label(slots[1]) : '?', disabled: solved(k), onclick: function () { clear(1); } })]);
      var tiles = h('div', { class: 'chips' }, [h('span', { class: 'chips-label', text: 'Tiles' })].concat(TILES.map(function (t) {
        return h('button', { type: 'button', class: 'chip tile', text: t[1], disabled: solved(k) || slots.length >= 2 || (k === 0 && !solved(0)), onclick: function () { put(t[0]); } });
      })));
      var chk = h('button', { type: 'button', class: 'primary', text: 'Check', disabled: solved(k) || slots.length < 2 || (k === 0 && !solved(0)) });
      chk.addEventListener('click', check);
      var left = [word, slotRow, tiles, h('div', { class: 'btnrow' }, [chk])];
      if (k === 0 && !solved(0)) {
        left.splice(1, 0, h('p', { class: 'muted b-note', text: 'Worked for you: press Show this step to see how the parts give the two groups.' }));
        left.push(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary b-show-step', text: 'Show this step', onclick: function () {
          pr['t0'] = A.groups.join(','); win('Worked: hydro- means H, and halogen means a halogen (here Br). Hydrohalogenation adds H and a halogen.'); } })]));
      }
      var right = [];
      if (solved(k)) {
        right.push(U.figure({ across: [s.alk, A.groups[0], A.groups[1]], label: 'adds ' + A.adds }));
        right.push(CARD[id]());
        if (k + 1 < s.order.length) left.push(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: 'Next name →',
          onclick: function () { k = k + 1; pr.k = k; U.persist(); paint(); } })]));
      } else right.push(h('div', { class: 'mol-wrap names-alk' }, [U.figure({ alk: s.alk, name: s.alk === 'ethylene' ? 'ethylene, H₂C=CH₂' : null })]), h('p', { class: 'muted', text: 'Pick the two groups the name says, and the product appears here.' }));
      host.appendChild(h('div', { class: 'work' }, [
        U.panel(A.name, 'what does it add?', left.concat([h('p', { class: 'parts-head', text: 'Word parts' }), key])),
        U.panel(solved(k) ? 'What it makes' : 'Ethylene', null, right)
      ]));
      paintExtra();
    }
    function label(g) { return g === 'Br' ? 'Br (X)' : g; }
    function put(g) {
      var slots = pr['t' + k] ? pr['t' + k].split(',') : [];
      if (slots.length >= 2) return;
      slots.push(g);
      pr['t' + k] = slots.join(','); U.persist(); paint();
    }
    function clear(n) {
      if (solved(k)) return;
      var slots = pr['t' + k] ? pr['t' + k].split(',') : [];
      slots.splice(n, 1);
      pr['t' + k] = slots.join(','); U.persist(); paint();
    }
    function win(msg) {
      pr['g' + k] = 1; U.persist();
      U.say(msg, 'good');
      paint();
      if (s.order.every(function (x, i) { return solved(i); }) && pr.say) U.complete('Six names, six pairs of groups.');
    }
    function check() {
      var A = addsBy(s.order[k]);
      var slots = (pr['t' + k] || '').split(',').filter(Boolean);
      var got = Add.addsOf(slots[0], slots[1]);
      if (got && got.id === A.id) { win('Right: ' + A.name.toLowerCase() + ' adds ' + A.adds + '.'); return; }
      U.say('Not quite. ' + (got ? 'Those two groups would be ' + got.name.toLowerCase() + '. ' : '') + 'Read the parts again with the key: ' +
        PKG.SPLIT[s.order[k]].map(function (p) { return p.trim(); }).join(' + ') + '.', 'bad');
      pr['t' + k] = ''; U.persist(); paint();
    }
    /* once all six are done: the confusable pairs side by side, and a sentence */
    function paintExtra() {
      extra.innerHTML = '';
      if (!s.order.every(function (x, i) { return solved(i); })) return;
      extra.appendChild(U.panel('Easy to mix up', 'side by side', [h('div', { class: 'pair-row compare' }, [
        h('figure', null, [U.figure({ across: [s.alk, 'H', 'OH'], label: 'hydration' }), h('figcaption', { text: 'Hydration: water (H and OH)' })]),
        h('figure', null, [U.figure({ across: [s.alk, 'H', 'H'], label: 'hydrogenation' }), h('figcaption', { text: 'Hydrogenation: hydrogen (H and H)' })])
      ]), h('div', { class: 'pair-row compare' }, [
        h('figure', null, [U.figure({ across: [s.alk, 'Br', 'Br'], label: 'halogenation' }), h('figcaption', { text: 'Halogenation: two halogen atoms' })]),
        h('figure', null, [U.figure({ across: [s.alk, 'Br', 'OH'], label: 'halohydrin formation' }), h('figcaption', { text: 'Halohydrin formation: a halogen and OH' })])
      ]), U.sayBack({
        text: ['Hydration adds ', 0, ', and hydrogenation adds ', 1, '. Halohydrin formation adds ', 2, '.'],
        blanks: [['H and OH', 'H and H', 'OH and OH'], ['H and H', 'H and OH'], ['a halogen and OH', 'two halogen atoms']],
        why: [['H and H is hydrogenation (hydrogen).', 'OH and OH is dihydroxylation (di- means two).'], ['H and OH is hydration (water).'], ['Two halogen atoms is halogenation; -hydrin means an OH.']]
      }, pr, 'say', function (f) { if (f || !U.isDone(s.id)) U.complete('Six names, six pairs of groups.'); })]));
    }
    paint();
  };

  /* ========================================================= namepics */

  R.namepics = function (s) {
    var pr = U.progress(s.id);
    var host = h('div');
    stage().appendChild(host);
    var order = U.shuffle(Add.ADDS.map(function (a, i) { return i; }), U.rng(U.seed() ^ U.hash(s.id)));
    var k = pr.k || 0;
    function solved(i) { return !!pr['ok' + i]; }
    function paint() {
      host.innerHTML = '';
      var A = Add.ADDS[order[k]];
      host.appendChild(U.chipRow('Picture', order.map(function () { return ''; }), k, solved, function (i) { return i === 0 || solved(i - 1); },
        function (i) { k = i; pr.k = i; U.persist(); paint(); }, true));
      var names = Add.ADDS.map(function (a) { return a.name; });
      var chosen = pr['c' + k];
      var row = U.choiceRow(names, order[k], chosen, function (i) {
        pr['c' + k] = i; U.persist();
        if (i === order[k]) {
          pr['ok' + k] = 1; U.persist();
          U.say('Right: ' + A.name.toLowerCase() + ' adds ' + A.adds + '.', 'good');
          if (order.every(function (x, j) { return solved(j); })) U.complete('All six named from their pictures.');
        } else U.say('Not that one: ' + Add.ADDS[i].name.toLowerCase() + ' adds ' + Add.ADDS[i].adds + '. Look at the ringed atoms: what was added?', 'bad');
        paint();
      });
      var kids = [h('div', { class: 'mol-wrap' }, [U.figure({ across: [s.alk, A.groups[0], A.groups[1]], noName: true })]),
        h('p', { class: 'q-text', text: 'The ringed atoms were added across the C=C. Which reaction is this?' }), row];
      if (solved(k) && k + 1 < order.length) kids.push(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: 'Next picture →',
        onclick: function () { k = k + 1; pr.k = k; U.persist(); paint(); } })]));
      host.appendChild(U.panel('Picture ' + (k + 1) + ' of ' + order.length, 'picture to words', kids));
    }
    paint();
  };

  /* =========================================================== nature */

  R.nature = function (s) {
    var pr = U.progress(s.id);
    var grid = h('div', { class: 'cards nature' });
    stage().appendChild(U.panel('Find every C=C', 'tap a carbon of each double bond', [grid]));
    function cc(m) {
      return m.bonds.map(function (b, k) { return k; }).filter(function (k) { var b = m.bonds[k]; return b.order === 2 && m.atoms[b.a].el === 'C' && m.atoms[b.b].el === 'C'; });
    }
    function allDone() { return s.cards.every(function (c, i) { return found(i).length === cc(Mol.parse(c.smiles)).length; }); }
    function found(i) { return pr['f' + i] ? pr['f' + i].split(',').map(Number) : []; }
    function paint() {
      grid.innerHTML = '';
      s.cards.forEach(function (c, i) {
        var m = Mol.parse(c.smiles), dbl = cc(m), got = found(i);
        var hot = {}, picks = {};
        got.forEach(function (k) { hot[m.bonds[k].a] = 'hot'; hot[m.bonds[k].b] = 'hot'; });
        m.atoms.forEach(function (a, j) { if (a.el === 'C' && !hot[j]) picks[j] = 'carbon ' + (j + 1) + ' of ' + c.name; });
        var svgN = Draw.mol(m, { pick: got.length === dbl.length ? null : picks, hot: hot, label: 'Bond-line formula of ' + c.name });
        svgN.addEventListener('click', function (ev) { var t = ev.target.closest('.m-pick'); if (t) tap(i, m, +t.getAttribute('data-drop')); });
        svgN.addEventListener('keydown', function (ev) {
          if (ev.key !== 'Enter' && ev.key !== ' ') return;
          var t = ev.target.closest('.m-pick'); if (t) { ev.preventDefault(); tap(i, m, +t.getAttribute('data-drop')); }
        });
        var done = got.length === dbl.length;
        grid.appendChild(h('div', { class: 'card' + (done ? ' done' : '') }, [
          h('figure', { class: 'mol-card' }, [svgN, h('figcaption', { class: 'name', text: c.name })]),
          h('p', { class: 'muted', text: c.note }),
          h('p', { class: 'readout', text: done ? '✓ ' + dbl.length + ' C=C found' : got.length + ' C=C found so far' })
        ]));
      });
    }
    function tap(i, m, atom) {
      var dbl = cc(m), got = found(i);
      var k = dbl.filter(function (q) { return m.bonds[q].a === atom || m.bonds[q].b === atom; })[0];
      if (k == null) { U.say('That carbon has only single bonds: it is not part of a C=C. Look for the double lines.', 'bad'); return; }
      if (got.indexOf(k) < 0) got.push(k);
      pr['f' + i] = got.join(','); U.persist();
      U.say('Yes: a C=C. Both of its carbons are marked.', 'good');
      paint();
      if (allDone()) U.complete('Every C=C found. Each one can take part in an addition.');
    }
    paint();
  };

  /* =========================================================== naming */

  /* Klein's steps as five decisions: the parent chain, the end it is
     numbered from, the C=C's number, the branches, E or Z. Each is a choice
     (or a tap on the drawing); the name builds as they are made. Worked:
     each decision shown with its reason; faded: the first two shown. */
  function nameParts(m) {
    var nm = Name.name(m);
    var r = /^(?:\(([EZ])\)-)?(.*?)(eth|prop|but|pent|hex|hept|oct)(?:-(\d+)-)?ene$/.exec(nm);
    var num = Name.numbers(m);
    var chain = Object.keys(num).map(Number).sort(function (a, b) { return num[a] - num[b]; });
    return { name: nm, ez: r[1] || null, prefix: r[2].replace(/-$/, ''), stem: r[3], loc: r[4] ? +r[4] : 1, chain: chain, n: chain.length };
  }
  /* the longest carbon chain in the molecule, C=C or not */
  function longest(m) {
    var best = 0;
    m.atoms.forEach(function (a, s0) {
      if (a.el !== 'C') return;
      (function walk(i, seen) {
        best = Math.max(best, seen.length);
        m.carbonsOn(i).forEach(function (x) { if (seen.indexOf(x.j) < 0) walk(x.j, seen.concat([x.j])); });
      })(s0, [s0]);
    });
    return best;
  }
  function renumber(prefix, n) {
    if (!prefix) return '';
    return prefix.replace(/^([\d,]+)-/, function (all, locs) {
      return locs.split(',').map(function (x) { return n + 1 - x; }).sort(function (a, b) { return a - b; }).join(',') + '-';
    });
  }

  function namer(m, o) {
    var P = nameParts(m), long = longest(m);
    var DEC = ['chain', 'end', 'ene', 'branches', 'ez'];
    var worked = o.worked === 'all' ? DEC.length : (o.worked || 0);
    var st = o.state;            /* { d0..d4: answers given, shown } */
    st.shown = Math.min(st.shown || 0, worked);
    function isWorked(d) { return DEC.indexOf(d) < worked; }
    function answered(d) { return st[d] != null; }
    var node = h('div', { class: 'namer' });
    var ezWord = { E: '(E): the higher-ranked groups are on opposite sides', Z: '(Z): the higher-ranked groups are on the same side', none: 'Neither: one carbon of the C=C carries two identical groups' };
    function choices(d) {
      if (d === 'chain') {
        var c = [P.n, P.n - 1, P.n + 1];
        if (long > P.n) c[2] = long;
        return c.filter(function (x, i) { return c.indexOf(x) === i; }).sort(function (a, b) { return a - b; }).map(function (x) { return x + ' carbons'; });
      }
      if (d === 'ene') return [P.loc, P.loc + 1, P.n - P.loc, P.n - P.loc + 1].filter(function (x, i, a) { return x > 0 && a.indexOf(x) === i; }).sort(function (a, b) { return a - b; }).map(function (x) { return 'C' + x; });
      if (d === 'branches') {
        var b = [P.prefix || 'No branches', renumber(P.prefix, P.n) || '1-methyl', P.prefix ? 'No branches' : '2-methyl'];
        return b.filter(function (x, i) { return x && b.indexOf(x) === i; });
      }
      if (d === 'ez') return [ezWord.E, ezWord.Z, ezWord.none];
      return [];
    }
    function right(d) {
      if (d === 'chain') return P.n + ' carbons';
      if (d === 'ene') return 'C' + P.loc;
      if (d === 'branches') return P.prefix || 'No branches';
      if (d === 'ez') return ezWord[P.ez || 'none'];
      if (d === 'end') return P.chain[0];
    }
    function reason(d) {
      if (d === 'chain') return 'The parent chain is the longest chain that holds both carbons of the C=C: ' + P.n + ' carbons (' + P.stem + '-).' +
        (long > P.n ? ' A chain of ' + long + ' carbons exists, but it leaves one carbon of the C=C out.' : '');
      if (d === 'end') return 'Number from the end nearer the C=C: from this end the C=C starts at C' + P.loc + '; from the other end it would start at C' + (P.n - P.loc) + '.';
      if (d === 'ene') return 'The C=C gets the lower number of its two carbons: C' + P.loc + ' and C' + (P.loc + 1) + ', so ' + P.loc + '. The -ane of the alkane becomes -ene.';
      if (d === 'branches') return P.prefix ? 'The branches, numbered from the same end: ' + P.prefix + '.' : 'Every carbon is in the parent chain: no branches.';
      if (d === 'ez') return P.ez ? 'Each carbon of the C=C carries two different groups, so the name needs E or Z. The higher-ranked groups are on ' +
        (P.ez === 'Z' ? 'the same side: (Z).' : 'opposite sides: (E).') : 'One carbon of the C=C carries two identical groups, so there is no E or Z.';
    }
    function nameSoFar() {
      var t = '';
      if (answered('chain')) t = P.stem + '…ene';
      if (answered('ene')) t = P.stem + (P.n > 3 ? '-' + P.loc + '-' : '') + 'ene';
      if (answered('branches')) t = (P.prefix || '') + t;
      if (answered('ez') && P.ez) t = '(' + P.ez + ')-' + t;
      return t;
    }
    function draw() {
      var hot = {}, picks = null, nums = null;
      if (answered('chain')) P.chain.forEach(function (c) { hot[c] = 'hot'; });
      if (answered('end')) nums = true;
      else if (answered('chain') && !isWorked('end')) { picks = {}; picks[P.chain[0]] = 'one end of the chain'; picks[P.chain[P.n - 1]] = 'the other end of the chain'; }
      var svgN = Draw.mol(m, { hot: hot, numbers: nums, pick: picks, label: 'Bond-line formula of the alkene to name' });
      svgN.addEventListener('click', function (ev) { var t = ev.target.closest('.m-pick'); if (t) pick(+t.getAttribute('data-drop')); });
      svgN.addEventListener('keydown', function (ev) {
        if (ev.key !== 'Enter' && ev.key !== ' ') return;
        var t = ev.target.closest('.m-pick'); if (t) { ev.preventDefault(); pick(+t.getAttribute('data-drop')); }
      });
      return svgN;
    }
    function pick(atom) {
      if (answered('end') || o.locked) return;
      if (atom === P.chain[0]) { st.end = atom; o.save(); paint(); o.say('Right: the C=C is nearer this end.', 'good'); return; }
      o.say('From that end the C=C would start at C' + (P.n - P.loc) + '. Number from the end nearer the C=C.', 'bad');
    }
    function choose(d, txt) {
      if (o.locked) return;
      if (txt !== right(d)) {
        var hint = { chain: 'Count the longest chain that holds BOTH carbons of the C=C.', ene: 'The C=C gets the lower of its two carbons’ numbers.',
          branches: 'Name each carbon that is not in the parent chain, with its number from the same end.', ez: 'Does each carbon of the C=C carry two different groups? If so, compare the higher-ranked group on each carbon.' }[d];
        o.say('Not quite. ' + hint, 'bad');
        return;
      }
      st[d] = txt; o.save();
      o.say('Right.', 'good');
      paint();
    }
    function show() {
      var d = DEC[st.shown];
      st[d] = right(d);
      st.shown++;
      o.save(); o.say('', ''); paint();
    }
    function paint() {
      node.innerHTML = '';
      var ol = h('ol', { class: 'b-steps' });
      var qs = { chain: 'How long is the parent chain: the longest chain that holds both carbons of the C=C?', end: 'Number the chain from the end nearer the C=C. Tap the carbon that gets number 1.',
        ene: 'Which number does the C=C get?', branches: 'Name the branches, with their numbers.', ez: 'Does the name need E or Z?' };
      /* each decision in its own scope, so a choice is judged against its own question */
      DEC.some(function (d, i) {
        if (i > 0 && !answered(DEC[i - 1])) return true;
        var kids = [];
        if (isWorked(d) && !answered(d)) {
          kids.push(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary b-show-step', text: 'Show this step', onclick: show })]));
        } else if (answered(d)) {
          kids.push(h('p', { class: 'b-a', text: d === 'end' ? 'C1 is marked; the numbers run from there.' : st[d] }));
          if (isWorked(d)) kids.push(h('p', { class: 'b-why' }, [h('b', { text: 'Worked: ' }), reason(d)]));
        } else if (d !== 'end') {
          kids.push(h('div', { class: 'chips' }, choices(d).map(function (c) {
            return h('button', { type: 'button', class: 'chip', text: c, disabled: !!o.locked, onclick: function () { choose(d, c); } });
          })));
        }
        ol.appendChild(h('li', { class: 'b-step' + (answered(d) ? ' done' : '') }, [h('p', { class: 'b-q' }, [h('span', { class: 'b-n', text: String(i + 1) }), qs[d]])].concat(kids)));
        return false;
      });
      var full = DEC.every(answered);
      var line = h('p', { class: 'name-line' }, [h('span', { class: 'chips-label', text: 'The name: ' }), h('b', { text: nameSoFar() || '…' })]);
      node.appendChild(h('div', { class: 'b-grid' }, [h('div', { class: 'b-pic' }, [h('div', { class: 'mol-wrap big' }, [draw()]), line]), h('div', { class: 'b-side' }, [ol])]));
      if (full && o.onDone) o.onDone(P.name);
    }
    paint();
    return { node: node, P: P };
  }

  R.naming = function (s) {
    var pr = U.progress(s.id);
    var k = pr.k || 0;
    var host = h('div'), extra = h('div');
    stage().appendChild(host);
    stage().appendChild(extra);
    function isDone(i) { return !!pr['ok' + i]; }
    var MODE = { worked: 'Worked example', faded: 'Partly worked', alone: 'On your own' };
    function paint() {
      host.innerHTML = '';
      var spec = s.problems[k];
      var m = alk(spec[0]);
      host.appendChild(U.chipRow('Problem', s.problems.map(function (p, i) { return MODE[p[1]]; }), k, isDone, function (i) { return i === 0 || isDone(i - 1); },
        function (i) { k = i; pr.k = i; U.persist(); paint(); }, true));
      pr['s' + k] = pr['s' + k] || {};
      var nm = namer(m, { worked: spec[1] === 'worked' ? 'all' : spec[1] === 'faded' ? 2 : 0, state: pr['s' + k], locked: isDone(k),
        save: U.persist, say: U.say,
        onDone: function (name) {
          if (isDone(k)) return;
          pr['ok' + k] = 1; U.persist();
          U.say('The name: ' + name + '.', 'good');
          setTimeout(paint, 0);
          if (s.problems.every(function (p, i) { return isDone(i); })) U.complete('Four alkenes named.');
        } });
      var note = spec[1] === 'worked' ? 'Press Show this step to see each decision and the reason for it.'
        : spec[1] === 'faded' ? 'The first two decisions are worked: press Show this step for each. Then you decide the rest.' : 'Decide each step in turn.';
      var kids = [h('p', { class: 'muted b-note', text: note }), nm.node];
      if (isDone(k)) {
        kids.push(h('p', { class: 'name-final muted', text: '✓ All five steps done: the name is under the drawing.' }));
        if (k + 1 < s.problems.length) kids.push(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary', text: 'Next problem →',
          onclick: function () { k = k + 1; pr.k = k; U.persist(); paint(); } })]));
      }
      host.appendChild(U.panel('Problem ' + (k + 1) + ': ' + MODE[spec[1]], null, kids));
      paintExtra();
    }
    function paintExtra() {
      extra.innerHTML = '';
      if (!s.problems.every(function (p, i) { return isDone(i); })) return;
      extra.appendChild(U.panel('Common names you will meet', 'Klein uses these too', [h('div', { class: 'pair-row compare four' }, [
        U.figure({ alk: 'ethylene', name: 'ethylene (ethene)' }), U.figure({ alk: 'propene', name: 'propylene (propene)' }),
        U.figure({ smiles: 'C=CCl', name: 'vinyl chloride' }), U.figure({ smiles: 'C=CCBr', name: 'allyl bromide' })
      ]), U.reveal(['A vinyl group is CH₂=CH– (the C=C carries the next atom directly); an allyl group is CH₂=CHCH₂– (one CH₂ in between).'])]));
    }
    paint();
  };

  /* ============================================================ subst */

  R.subst = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), mid = h('div'), bottom = h('div');
    stage().appendChild(top);
    stage().appendChild(mid);
    stage().appendChild(bottom);
    function attached(m) {
      var e = Add.alkene(m), out = [];
      [e.a, e.b].forEach(function (c) { m.carbonsOn(c).forEach(function (x) { if (x.j !== e.a && x.j !== e.b && out.indexOf(x.j) < 0) out.push(x.j); }); });
      return out;
    }
    function tapsDone(i) { var m = alk(s.tap[i]); return (pr['a' + i] || '').split(',').filter(Boolean).length === attached(m).length; }
    function paintTop() {
      top.innerHTML = '';
      var cards = [U.wordCard('vinylic')];
      var row = h('div', { class: 'pair-row taps' });
      s.tap.forEach(function (id, i) {
        if (i > 0 && !tapsDone(i - 1)) return;
        var m = alk(id), e = Add.alkene(m), att = attached(m);
        var got = (pr['a' + i] || '').split(',').filter(Boolean).map(Number);
        var hot = {}; hot[e.a] = 'hot'; hot[e.b] = 'hot';
        got.forEach(function (j) { hot[j] = 'hot2'; });
        var picks = {};
        if (got.length < att.length) m.atoms.forEach(function (a, j) { if (a.el === 'C' && j !== e.a && j !== e.b && got.indexOf(j) < 0) picks[j] = 'a carbon'; });
        var svgN = Draw.mol(m, { hot: hot, pick: picks, label: 'Bond-line formula of ' + molName(m) + ', the two vinylic carbons marked' });
        svgN.addEventListener('click', function (ev) { var t = ev.target.closest('.m-pick'); if (t) tap(i, +t.getAttribute('data-drop')); });
        svgN.addEventListener('keydown', function (ev) {
          if (ev.key !== 'Enter' && ev.key !== ' ') return;
          var t = ev.target.closest('.m-pick'); if (t) { ev.preventDefault(); tap(i, +t.getAttribute('data-drop')); }
        });
        var done = got.length === att.length;
        row.appendChild(h('figure', { class: 'mol-card' + (done ? ' done' : '') }, [svgN, h('figcaption', { class: 'name', text: molName(m) }),
          h('p', { class: 'readout', text: done ? att.length + ' carbons on the C=C: ' + Add.SUBST[att.length] : got.length + ' found. Tap each carbon bonded to a blue (vinylic) carbon.' })]));
      });
      top.appendChild(h('div', { class: 'work' }, [U.panel('Tap the carbons on the C=C', 'the vinylic carbons are blue', [row]), U.panel('The words', null,
        cards.concat(tapsDone(0) ? [U.wordCard('substitution')] : []))]));
    }
    function tap(i, j) {
      var m = alk(s.tap[i]), att = attached(m);
      var got = (pr['a' + i] || '').split(',').filter(Boolean).map(Number);
      if (att.indexOf(j) < 0) { U.say('That carbon is not bonded to a vinylic (blue) carbon. Count only the carbons right next to the C=C.', 'bad'); return; }
      if (got.indexOf(j) < 0) got.push(j);
      pr['a' + i] = got.join(','); U.persist();
      U.say(got.length === att.length ? 'All found: ' + att.length + ' carbons, ' + Add.SUBST[att.length] + '.' : 'Yes: bonded to a vinylic carbon.', 'good');
      paintTop(); paintMid();
    }
    var BINS = [1, 2, 3, 4];
    function paintMid() {
      mid.innerHTML = '';
      if (!s.tap.every(function (x, i) { return tapsDone(i); })) return;
      var grid = h('div', { class: 'cards sort-cards' });
      s.sort.forEach(function (id, i) {
        var m = alk(id), want = Add.substitution(m), chosen = pr['s' + i];
        var row = h('div', { class: 'choice-row' }, BINS.map(function (n) {
          var cls = 'ghostbtn' + (chosen === n && n === want ? ' right' : chosen === n ? ' wrong' : '');
          return h('button', { type: 'button', class: cls, text: Add.SUBST[n].replace('substituted', ''), disabled: chosen === want,
            onclick: function () { sortPick(i, n, want, m); } });
        }));
        grid.appendChild(h('div', { class: 'card' + (chosen === want ? ' done' : '') }, [U.figure({ alk: id, hot: chosen === want ? 'attached' : 'vinylic' }), row]));
      });
      mid.appendChild(U.panel('Sort six alkenes', 'mono-, di-, tri- or tetrasubstituted', [grid]));
      paintBottom();
    }
    function sortPick(i, n, want, m) {
      pr['s' + i] = n; U.persist();
      if (n === want) U.say('Right: ' + want + ' carbon' + (want > 1 ? 's' : '') + ' on the C=C, ' + Add.SUBST[want] + '.', 'good');
      else U.say('That would mean ' + n + ' carbon' + (n > 1 ? 's' : '') + ' bonded to the vinylic carbons. Count again' +
        (m.bonds.length >= m.atoms.length ? ': in a ring, every ring carbon bonded to a vinylic carbon counts.' : '.'), 'bad');
      paintMid();
    }
    function paintBottom() {
      bottom.innerHTML = '';
      var allSorted = s.sort.every(function (id, i) { return pr['s' + i] === Add.substitution(alk(id)); });
      if (!allSorted) return;
      bottom.appendChild(U.panel('Why it matters', null, [U.reveal(['The more substituted an alkene, the more stable it is. That is why E1 and E2 usually give the more substituted alkene, the Zaitsev product.']),
        U.sayBack({
          text: ['A vinylic carbon is a carbon of the ', 0, '. 2-Methylbut-2-ene has three carbons bonded to its vinylic carbons: its degree of substitution is ', 1, '.'],
          blanks: [['C=C', 'ring', 'chain end'], ['trisubstituted', 'disubstituted', 'tetrasubstituted']],
          why: [['A vinylic carbon is one of the two carbons of the double bond.', 'A vinylic carbon is one of the two carbons of the double bond.'], ['Three carbons: tri-.', 'Three carbons: tri-, not tetra-.']]
        }, pr, 'say', function (f) { if (f || !U.isDone(s.id)) U.complete('Count the carbons on the C=C: that is its degree of substitution.'); })]));
    }
    paintTop();
    paintMid();
  };

  /* ====================================================== temperature */

  /* every molecule in node drawn at one scale (k times its own drawing), so
     a small molecule is not blown up to match a big one */
  function sameScale(node, k) {
    [].forEach.call(node.querySelectorAll('svg.mol'), function (svgN) {
      var vb = (svgN.getAttribute('viewBox') || '').split(/\s+/).map(Number);
      if (vb.length !== 4) return;
      svgN.style.width = (vb[2] * k).toFixed(0) + 'px';
      svgN.style.height = (vb[3] * k).toFixed(0) + 'px';
      svgN.style.maxHeight = 'none';
      svgN.style.maxWidth = '100%';
    });
    return node;
  }

  R.temperature = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div');
    stage().appendChild(top);
    stage().appendChild(area);
    U.predictPanel(top, 'temp', pr, function (fresh) {
      area.innerHTML = '';
      var after = h('div');
      var tv = Viz.temperature({ t: pr.t == null ? 0.2 : pr.t, onChange: function (t) {
        pr.t = Math.round(t * 100) / 100;
        if (t <= 0.15) pr.cold = 1;
        if (t >= 0.85) pr.hot = 1;
        U.persist();
        paintAfter();
      } });
      function paintAfter() {
        after.innerHTML = '';
        if (!(pr.cold && pr.hot)) {
          after.appendChild(h('p', { class: 'muted', text: 'Slide the temperature all the way to cold and all the way to hot.' }));
          return;
        }
        after.appendChild(U.reveal(['Cold: ΔH wins and ΔG is negative, so the addition is thermodynamically favorable. Hot: −TΔS wins and ΔG is positive, so the reverse, the elimination, is.',
          'That is why the eliminations you met are run hot, and additions are run cold or at room temperature.']));
        after.appendChild(say);
      }
      var say = U.panel('Say it back', null, [U.sayBack({
        text: ['σ bonds are stronger than π bonds, so ΔH of an addition is ', 0, '. Two molecules become one, so ΔS is ', 1, '. At low temperature, ', 2, ' is thermodynamically favorable.'],
        blanks: [['negative', 'positive'], ['negative', 'positive'], ['addition', 'elimination']],
        why: [['The bonds formed are stronger than the bonds broken: energy comes out, so ΔH is negative.'], ['Fewer molecules means less freedom: ΔS is negative.'],
              ['Cold, −TΔS is small, so the negative ΔH wins: the addition.']]
      }, pr, 'say', function (f) { if (f || !U.isDone(s.id)) U.complete('Cold: addition. Hot: elimination.'); })]);
      area.appendChild(h('div', { class: 'work' }, [
        U.panel('ΔH: the bonds', 'heights only', [Viz.bondBars(), U.reveal(['The π bond is the weakest bond here. An addition breaks a π bond and an H–Br σ bond, and makes two σ bonds (C–H and C–Br). ' +
          'More energy comes out than goes in, so ΔH is negative.'])]),
        U.panel('ΔS: two molecules become one', null, [sameScale(h('div', { class: 'big-eq' }, [U.figure({ eqx: ['ethylene', 'H', 'Br'] })]), 1.7), U.reveal(['Ethylene and HBr are two molecules; bromoethane is one. Fewer molecules, less freedom to move: ΔS is negative, so −TΔS is positive, and it grows as T rises.']),
          U.wordCard('thermo', { recall: true })])
      ]));
      area.appendChild(U.panel('ΔG = ΔH − TΔS: change the temperature', null, [tv.node, after]));
      paintAfter();
      if (fresh) U.showArea(area);
    });
  };

  /* ============================================================ paths */

  R.paths = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div'), after = h('div');
    stage().appendChild(top);
    stage().appendChild(area);
    stage().appendChild(after);
    U.predictPanel(top, 'attack', pr, function (fresh) {
      area.innerHTML = '';
      var scene = AMech.protonation(alk(s.alk), s.reagent);
      var box = U.arrowBox(scene, pr, 'arw', function (now) { paintAfter(now); }, { endText: 'The H is on the CH₂ end; the other carbon is left with a + charge: a carbocation.' });
      area.appendChild(U.panel('Draw the first step', 'propene + HBr: proton transfer', [
        h('p', { class: 'muted', text: 'Two curved arrows: the π bond attacks the H, and the H–Br bond’s pair of electrons goes onto Br. Tap where the electrons are, then where they go.' }),
        box.node]));
      if (fresh) U.showArea(area);
    });
    function paintAfter(now) {
      after.innerHTML = '';
      after.appendChild(h('div', { class: 'work' }, [
        U.panel('What the π bond attacked decides the path', null, [
          U.reveal(['The π bond is electron rich: it attacks an electrophile first. Here it took the δ+ H of HBr, and a carbocation formed, to be attacked by Br⁻ in the next step. ' +
            'The carbocation is made in one step and used up in the next: an intermediate.']),
          U.wordCard('intermediate')
        ]),
        U.panel('Three paths', 'the chart the next modules fill in', [Chart.table(CONFIG.mod),
          U.reveal(['An H⁺ gives a carbocation (module 2). Br₂ and a few others give a bridge, a three-membered ring with a + charge (module 3). Some reagents add in one step, with no intermediate at all (module 4).'])])
      ]));
      after.appendChild(U.panel('Say it back', null, [U.sayBack({
        text: ['The π bond is electron ', 0, ', so it attacks an ', 1, '. With HBr it takes the H⁺, and the intermediate is a ', 2, '.'],
        blanks: [['rich', 'poor'], ['electrophile', 'nucleophile'], ['carbocation', 'bridge', 'product']],
        why: [['The π bond’s electrons sit above and below the carbons, easy to reach: electron rich.'], ['Something electron rich attacks something electron poor: an electrophile.'],
              ['A bridge comes from Br₂, not from HBr.', 'The product is what is left at the end; the intermediate is made and used up on the way.']]
      }, pr, 'say', function (f) { if (f || !U.isDone(s.id)) U.complete('The π bond attacks first; what it attacks sets the path.'); })]));
      if (now) U.showArea(after);
    }
  };
})();
