/* steps.js: module 5's steps, predicting products and planning a synthesis
 * (pkg.js lists them).
 *
 *   reagentsort  every reagent of the unit into its column, the product drawn
 *   kleinq       the path, then Klein's three questions: worked, faded, alone
 *   predict      the builder, every path mixed
 *   onestepsyn   the product given: the three questions, then the reagents
 *   aorse        addition, SN2, SN1, E2 or E1, then the product
 *   twostep      a synthesis in one or two steps: a reagent for each arrow
 *
 * Every answer comes from the model: Add.analyse for an addition, React (the
 * substitution and elimination activity's model) for SN1, SN2, E1 and E2, and
 * Add.route for a synthesis (reagents applied in turn).
 */

(function () {
  'use strict';

  var U = App.U, h = U.h, R = App.RENDER, P = App.PREDICT;

  function stage() { return U.stage(); }
  function an(id, key) { return Add.analyse(alk(id), key); }
  function kt(key) { return U.keyText(key).replace(/\n/g, ' '); }
  function done(id) { return U.isDone(id); }
  function next(text, go, cls) { return h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary' + (cls ? ' ' + cls : ''), text: text, onclick: go })]); }
  function nm(m) { return Name.name(Add.plain(m)); }

  /* a row of answer buttons: more than one may be right (two reagents can give one product) */
  function answerRow(opts, chosen, isRight, onPick) {
    var row = h('div', { class: 'choice-row' });
    var settled = chosen != null && isRight(chosen);
    opts.forEach(function (t, i) {
      var b = h('button', { type: 'button', class: 'ghostbtn' + (chosen === i ? (isRight(i) ? ' right' : ' wrong') : ''), text: t, disabled: settled });
      b.addEventListener('click', function () { onPick(i); });
      row.appendChild(b);
    });
    return row;
  }

  /* One question at a time (the teacher: a worked problem shows one decision at a
     a time). qs: [{ q, opts, ans | ok(i), bad(i), reason }]; the first `worked`
     are worked: Show this step fills each in with its reason. st.a holds the
     choices; onChange repaints. */
  function askChain(qs, st, worked, onChange) {
    var ol = h('ol', { class: 'b-steps kq-steps' });
    var right = function (q, i) { return q.ok ? q.ok(i) : i === q.ans; };
    var all = true;
    for (var i = 0; i < qs.length; i++) {
      var q = qs[i], got = st.a[i] != null && right(q, st.a[i]);
      var li = h('li', { class: 'b-step' + (got ? ' done' : '') }, [h('p', { class: 'b-q' }, [h('span', { class: 'b-n', text: String(i + 1) }), q.q])]);
      if (i < worked) {
        if (!got) {
          (function (q, i) {
            li.appendChild(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'mini b-show-step', text: 'Show this step', onclick: function () {
              for (var j = 0; j < q.opts.length; j++) if (right(q, j)) { st.a[i] = j; break; }
              U.persist(); onChange();
            } })]));
          })(q, i);
        } else {
          li.appendChild(h('p', { class: 'b-a', text: q.opts[st.a[i]] }));
          li.appendChild(h('p', { class: 'b-why' }, [h('b', { text: 'Worked: ' }), q.reason]));
        }
      } else {
        (function (q, i) {
          li.appendChild(answerRow(q.opts, st.a[i], function (j) { return right(q, j); }, function (j) {
            st.a[i] = j; U.persist();
            U.say(right(q, j) ? 'Right. ' + q.reason : q.bad(j), right(q, j) ? 'good' : 'bad');
            onChange();
          }));
        })(q, i);
        if (got) li.appendChild(h('p', { class: 'b-why', text: q.reason }));
      }
      ol.appendChild(li);
      if (!got) { all = false; break; }
    }
    return { node: ol, done: all };
  }

  /* ------------------------------------------------ the paths and Klein's questions */

  var PATHS = ['cation', 'bridge', 'onestep', 'radical'];
  var PATHLAB = { cation: 'Through a carbocation', bridge: 'Through a bridge', onestep: 'In one step', radical: 'No carbocation (HBr with peroxides)' };
  var PATHBAD = {
    cation: 'Only an H⁺ (from HBr, HCl or H₃O⁺) makes a carbocation.',
    bridge: 'A bridge comes from Br₂ or Cl₂ (with or without water), Hg(OAc)₂, or a peroxy acid.',
    onestep: 'Only BH₃, H₂ on a metal, OsO₄ (or cold KMnO₄) and O₃ add in one step.',
    radical: 'Only HBr with peroxides (ROOR) adds with no carbocation.'
  };
  var PATHWHY = {
    HBr: 'HBr gives an H⁺ to the π bond first: a carbocation.', HCl: 'HCl gives an H⁺ to the π bond first: a carbocation.',
    H3O: 'H₃O⁺ gives an H⁺ to the π bond first: a carbocation.', HBrROOR: 'With peroxides HBr adds with no carbocation.',
    Br2: 'Br₂ makes a bromonium ion: a bridge.', Cl2: 'Cl₂ makes a chloronium ion: a bridge.',
    Br2H2O: 'Br₂ makes a bromonium ion, and water opens it: a bridge.', Cl2H2O: 'Cl₂ makes a chloronium ion, and water opens it: a bridge.',
    HgOAc: 'Hg(OAc)₂ makes a mercurinium ion: a bridge.', RCO3H: 'A peroxy acid makes an epoxide, which H₃O⁺ protonates: a bridge.',
    BH3: 'BH₃ adds its B and an H at the same moment: one step.', H2: 'H₂ adds on a metal, both H at once: one step.',
    OsO4: 'OsO₄ adds both O atoms at once: one step.', KMnO4: 'Cold KMnO₄ adds both O atoms at once: one step.', O3: 'O₃ adds in one step, then the C=C is cut.'
  };
  var GROUPS = { HBr: 'H and Br', HCl: 'H and Cl', H3O: 'H and OH', HBrROOR: 'H and Br', Br2: 'Br and Br', Cl2: 'Cl and Cl', Br2H2O: 'Br and OH',
                 Cl2H2O: 'Cl and OH', HgOAc: 'H and OH', RCO3H: 'OH and OH', BH3: 'H and OH', H2: 'H and H', OsO4: 'OH and OH', KMnO4: 'OH and OH' };
  var GROUP_BY = { 'H and Br': 'HBr', 'H and OH': 'H₃O⁺, Hg(OAc)₂ or BH₃', 'Br and Br': 'Br₂', 'OH and OH': 'OsO₄ or a peroxy acid', 'Br and OH': 'Br₂ in water',
                   'H and H': 'H₂ on a metal', 'H and Cl': 'HCl', 'Cl and Cl': 'Cl₂', 'Cl and OH': 'Cl₂ in water' };
  var REGIO = ['Markovnikov', 'Anti-Markovnikov', 'Neither: the same group goes on both carbons', 'Neither: the two carbons of the C=C are alike'];
  var STEREO = ['It does not matter: no new chirality centre', 'Hardly: one new chirality centre, both enantiomers',
                'It matters: two new chirality centres, added syn', 'It matters: two new chirality centres, added anti'];

  /* the questions for alkene `id` and reagent `key` (withPath: carbocation, bridge or one step first) */
  function kleinQs(id, key, withPath) {
    var A = an(id, key), qs = [], g = GROUPS[key], gg = g.split(' and ');
    var rng = U.rng(U.seed() ^ U.hash(id + key));
    if (withPath) {
      qs.push({ q: 'Carbocation, bridge or one step?', opts: PATHS.map(function (p) { return PATHLAB[p]; }), ans: PATHS.indexOf(A.path),
        reason: PATHWHY[key], bad: function (i) { return PATHBAD[PATHS[i]] + ' Look again at ' + kt(key) + '.'; } });
    }
    var gopts = U.shuffle([g].concat(U.shuffle(Object.keys(GROUP_BY).filter(function (x) { return x !== g; }), rng).slice(0, 3)), rng);
    qs.push({ q: 'Which two groups add?', opts: gopts, ans: gopts.indexOf(g), reason: kt(key) + ' adds ' + g + '.',
      bad: function (i) { return gopts[i] + ' is what ' + GROUP_BY[gopts[i]] + ' adds. Look again at ' + kt(key) + '.'; } });
    var nu = gg[1], same = gg[0] === gg[1];
    var regio = same ? 2 : A.regio === 'symmetric' ? 3 : (A.path === 'radical' || key === 'BH3') ? 1 : 0;
    var rwhy = [
      'The ' + nu + ' goes to the more substituted carbon: Markovnikov' + (A.path === 'cation' ? ', where the more stable carbocation is.' : ', where the bridge holds more of the + charge.'),
      'The ' + (key === 'BH3' ? 'OH' : 'Br') + ' goes to the less substituted carbon: anti-Markovnikov.',
      'Both groups are ' + gg[0] + ': there is no choice to make.',
      'The two carbons of the C=C carry the same groups, so either way round gives the same product.'][regio];
    qs.push({ q: 'Markovnikov or anti-Markovnikov?', opts: REGIO, ans: regio, reason: rwhy, bad: function (i) {
      if (regio === 2) return 'Both groups are ' + gg[0] + ', so which carbon gets which cannot matter.';
      if (i === 2) return 'The two groups are different (' + g + '), so which carbon gets which does matter.';
      if (regio === 3) return 'Count the carbons on each carbon of the C=C: they are the same, so either way round gives one product.';
      if (i === 3) return 'The two carbons of the C=C are not alike: count the carbons on each.';
      return regio === 1 ? 'With ' + kt(key) + ' the ' + (key === 'BH3' ? 'OH' : 'Br') + ' goes to the less substituted carbon.'
        : 'Through a ' + (A.path === 'cation' ? 'carbocation' : 'bridge') + ' the ' + nu + ' goes to the more substituted carbon.';
    } });
    var n = (A.centres || []).length, stereo = n === 0 ? 0 : n === 1 ? 1 : A.path === 'onestep' ? 2 : 3;
    var swhy = ['No carbon that gains a group ends up with four different groups: one product, ' + A.name + '.',
      'One carbon becomes a chirality centre, and the reagent reaches either face of the C=C equally: both enantiomers. Syn or anti cannot show with one centre.',
      'Two carbons become chirality centres, and ' + kt(key) + ' adds both groups at once from one face: syn decides which pair of enantiomers forms.',
      'Two carbons become chirality centres, and the bridge is opened from the back side: anti decides which pair of enantiomers forms.'][stereo];
    qs.push({ q: 'Syn or anti, and does it matter?', opts: STEREO, ans: stereo, reason: swhy, bad: function (i) {
      if (i === 0) return 'Count again: a carbon that gains a group and then carries four different groups is a chirality centre.';
      if (i === 1) return 'Look at both carbons of the C=C: here each one ends up with four different groups.';
      if (n < 2) return 'Syn or anti shows only when two new chirality centres form; here there ' + (n ? 'is one.' : 'are none.');
      return 'Syn is both bonds at once from one side (BH₃, H₂, OsO₄); anti is a bridge opened from the back side.';
    } });
    return qs;
  }

  /* the product drawn in the alkene's frame, the atoms it gained ringed */
  function gained(id, isomers) {
    var m = alk(id), fr = U.frame(m), row = h('div', { class: 'iso-row' });
    isomers.forEach(function (p, i) {
      var hot = {};
      p.atoms.forEach(function (a, j) { if (j >= m.atoms.length && a.el !== 'H') hot[j] = 'hot'; });
      if (i) row.appendChild(h('span', { class: 'plus', text: '+' }));
      row.appendChild(Draw.mol(p, { ref: fr, hot: hot, label: 'Bond-line formula of ' + Name.name(p) + ', the new groups ringed' }));
    });
    return h('figure', { class: 'mol-card' }, [row, h('figcaption', { class: 'name', text: Add.describe(isomers) })]);
  }

  /* the problems of a step, one at a time, with a chip row */
  function problemSet(s, pr, host, label, paintOne, onAll) {
    var k = pr.k || 0;
    function isDone(i) { return !!pr['ok' + i]; }
    function paint() {
      host.innerHTML = '';
      host.appendChild(U.chipRow('Problem', s.problems.map(label), k, isDone, function (i) { return i === 0 || isDone(i - 1); },
        function (i) { k = i; pr.k = i; U.persist(); paint(); }, true));
      var body = h('div');
      host.appendChild(body);
      paintOne(body, s.problems[k], k, function () {
        if (!isDone(k)) { pr['ok' + k] = 1; U.persist(); }
        if (s.problems.every(function (p, i) { return isDone(i); })) { if (!done(s.id)) onAll(); }
        else if (k + 1 < s.problems.length) body.appendChild(next('Next problem →', function () { k = k + 1; pr.k = k; U.persist(); paint(); }));
      }, paint);
    }
    paint();
  }
  function workedLabel(w) { return w === 'all' ? 'Worked: ' : w ? 'Partly worked: ' : 'Your turn: '; }

  /* =========================================================== the chart */

  R.reagentsort = function (s) {
    var pr = U.progress(s.id);
    pr.c = pr.c || {};
    var host = h('div');
    stage().appendChild(host);
    var m = alk(s.alk);
    function paint() {
      host.innerHTML = '';
      var grid = h('div', { class: 'cards sort-cards reagent-cards' });
      /* shuffled per student (the teacher: no blocked practice, the columns' reagents mixed) */
      U.shuffle(s.cards.map(function (x, i) { return i; }), U.rng(U.seed() ^ U.hash(s.id))).forEach(function (i) {
        var key = s.cards[i];
        var A = an(s.alk, key), ans = PATHS.indexOf(A.path);
        var kids = [h('p', { class: 'q-text', text: kt(key) })];
        kids.push(U.choiceRow(PATHS.map(function (p) { return PATHLAB[p]; }), ans, pr.c[i], function (c) {
          pr.c[i] = c; U.persist();
          U.say(c === ans ? 'Right: ' + PATHWHY[key] : PATHBAD[PATHS[c]] + ' Look again at ' + kt(key) + '.', c === ans ? 'good' : 'bad');
          paint();
          if (s.cards.every(function (k2, j) { return pr.c[j] === PATHS.indexOf(an(s.alk, k2).path); }) && !done(s.id)) U.complete('The chart from memory: thirteen reagents, three paths and the exception.');
        }));
        if (pr.c[i] === ans) kids.push(A.pieces ? U.piecesCard(A, m) : U.productCard(A.isomers, { ref: U.frame(m) }));
        grid.appendChild(h('div', { class: 'card' + (pr.c[i] === ans ? ' done' : '') }, kids));
      });
      host.appendChild(U.panel('Every reagent on ' + molName(m), 'carbocation, bridge or one step?', [U.molCard(m), grid]));
    }
    paint();
  };

  /* ================================================== Klein's three questions */

  R.kleinq = function (s) {
    var pr = U.progress(s.id);
    var host = h('div');
    stage().appendChild(host);
    problemSet(s, pr, host, function (p) { return workedLabel(p[2]) + molName(alk(p[0])) + ' + ' + kt(p[1]); }, function (body, spec, k, finish, repaint) {
      var st = pr['q' + k] = pr['q' + k] || { a: [] };
      var qs = kleinQs(spec[0], spec[1], true);
      var worked = spec[2] === 'all' ? qs.length : spec[2];
      var chain = askChain(qs, st, worked, repaint);
      var A = an(spec[0], spec[1]);
      var pic = h('div', { class: 'kq-pic' }, [U.rxn(alk(spec[0]), kt(spec[1]), chain.done ? [U.productCard(A.isomers, { ref: U.frame(alk(spec[0])) })] : [h('div', { class: 'qmark', text: '?' })])]);
      var note = spec[2] === 'all' ? 'A worked example: press Show this step for each answer and its reason.'
        : spec[2] ? 'The first ' + ['', 'answer is', 'two answers are', 'three answers are'][spec[2]] + ' worked: press Show this step. Then the rest are yours.'
        : 'Answer each question in turn; the product appears when all four are right.';
      body.appendChild(U.panel('Problem ' + (k + 1), molName(alk(spec[0])) + ' + ' + kt(spec[1]), [h('p', { class: 'muted b-note', text: note }), h('div', { class: 'kq' }, [pic, chain.node])]));
      if (chain.done) {
        body.appendChild(U.reveal([A.name + '. ' + qs.map(function (q) { return q.reason; }).slice(1).join(' ')]));
        finish();
      }
    }, function () { U.complete('The three questions, five times: the path first, then which groups, where, and which faces.'); });
    if (!host.querySelector('.word-card')) host.parentNode.insertBefore(h('div', { class: 'pair-row' }, [U.wordCard('synAddition', { recall: true, cls: 'small' }), U.wordCard('antiAddition', { recall: true, cls: 'small' })]), host);
  };

  /* ============================================================ the builder */

  function buildSet(s, pr, host, onAll) {
    var k = pr.k || 0;
    function isDone(i) { return !!pr['ok' + i]; }
    var MODE = { worked: 'Worked example', faded: 'Partly worked', alone: 'On your own' };
    function paint() {
      host.innerHTML = '';
      var spec = s.problems[k];
      var m = alk(spec[0]);
      var mode = spec[2];
      var chips = U.chipRow('Problem', s.problems.map(function (p) { return molName(alk(p[0])) + ' + ' + kt(p[1]); }), k,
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
          if (r.worked) { finished('That is the worked example: ' + b.an.name + '.'); return; }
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
      host.appendChild(U.panel('Problem ' + (k + 1) + ': ' + MODE[mode], molName(m) + ' + ' + kt(spec[1]), [h('p', { class: 'muted b-note', text: note }), b.node]));
      if (isDone(k)) b.lock();
      else if ((pr['m' + k] || 0) >= 3) b.showMe();
    }
    paint();
  }

  R.predict = function (s) {
    var pr = U.progress(s.id);
    var host = h('div');
    stage().appendChild(host);
    buildSet(s, pr, host, function (msg) { U.complete(msg + ' Seven products predicted, every path mixed.'); });
  };

  /* ===================================================== one-step synthesis */

  var ALL = ['HBr', 'HBrROOR', 'H3O', 'HgOAc', 'BH3', 'Br2', 'Br2H2O', 'RCO3H', 'OsO4', 'KMnO4', 'H2', 'O3'];

  R.onestepsyn = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), host = h('div');
    stage().appendChild(top); stage().appendChild(host);
    top.appendChild(h('div', null, [U.wordCard('synthesis'), U.panel('Say it back', null, [U.sayBack({
      text: ['In a synthesis the ', 0, ' is given and the ', 1, ' are asked. Compare the start with the target: which groups were added, ', 2, ', and on which faces.'],
      blanks: [['product', 'reagent'], ['reagents', 'products'], ['where', 'how fast']],
      why: [['Predicting gives the reagents; a synthesis gives the product.'], ['You choose the reagents.'], ['Markovnikov or anti-Markovnikov: where the groups went.']]
    }, pr, 'say', function () { if (s.problems.every(function (p, i) { return pr['ok' + i]; }) && !done(s.id)) U.complete('One-step syntheses: the product decides the reagents.'); })])]));
    problemSet(s, pr, host, function (p) { return workedLabel(p[2]) + 'to ' + an(p[0], p[1]).name.replace(/ \(both.*$/, ''); }, function (body, spec, k, finish, repaint) {
      var st = pr['q' + k] = pr['q' + k] || { a: [] };
      var target = an(spec[0], spec[1]).isomers;
      var works = ALL.filter(function (key) { var A = an(spec[0], key); return !A.tie && !A.pieces && Add.sameSet(A.isomers, target); });
      var qs = kleinQs(spec[0], spec[1], false);
      qs.push({ q: 'Which reagents?', opts: ALL.map(kt), ok: function (i) { return works.indexOf(ALL[i]) >= 0; },
        reason: works.length > 1 ? 'Both work: ' + works.map(kt).join(' and ') + ' give the same product here.' : kt(spec[1]) + ': the only reagents that give exactly this product.',
        bad: function (i) {
          var key = ALL[i], A = an(spec[0], key);
          if (A.pieces) return kt(key) + ' cuts the C=C: ' + A.name + '.';
          return kt(key) + ' gives ' + A.name + (A.shift ? ' (its carbocation rearranges)' : '') + ', not the target.';
        } });
      var worked = spec[2] === 'all' ? qs.length : spec[2];
      var chain = askChain(qs, st, worked, repaint);
      var pic = h('div', { class: 'kq-pic' }, [h('div', { class: 'rxn' }, [U.molCard(alk(spec[0])),
        h('div', { class: 'yields' }, [h('span', { class: 'reagent-text', text: chain.done ? works.map(kt).join('\nor ') : '?' })]), gained(spec[0], target)])]);
      body.appendChild(U.panel('Problem ' + (k + 1), 'the target is given', [h('p', { class: 'muted b-note', text: spec[2] === 'all' ? 'A worked example: press Show this step for each answer.' : 'The new groups are ringed. Answer each question, then choose the reagents.' }),
        h('div', { class: 'kq' }, [pic, chain.node])]));
      if (chain.done) finish();
    }, function () { if (pr.say && !done(s.id)) U.complete('One-step syntheses: the product decides the reagents.'); });
  };

  /* ============================================ addition, substitution or elimination */

  var BINS = ['Addition', 'SN2', 'SN1', 'E2', 'E1'];
  function startMol(x) { return U.startMol(x); }
  function sortAnswer(c) {
    if (ALKENES[c[0]]) return { bin: 0, iso: an(c[0], c[1]).isomers };
    var r = React.predict(Mol.parse(c[0]), c[1]);
    var major = r.products.filter(function (p) { return p.role === 'major'; })[0];
    return { bin: BINS.indexOf(major.mech), iso: [major.mol], r: r };
  }
  R.aorse = function (s) {
    var pr = U.progress(s.id);
    pr.c = pr.c || {};
    var host = h('div');
    stage().appendChild(host);
    function paint() {
      host.innerHTML = '';
      var grid = h('div', { class: 'cards sort-cards' });
      U.shuffle(s.cards.map(function (x, i) { return i; }), U.rng(U.seed() ^ U.hash(s.id))).forEach(function (i) {
        var c = s.cards[i];
        var A = sortAnswer(c), m = startMol(c[0]);
        var kids = [U.rxn(m, ALKENES[c[0]] ? kt(c[1]) : React.REAGENTS[c[1]].text, pr.c[i] === A.bin ? [U.productCard(A.iso, { ref: ALKENES[c[0]] ? U.frame(m) : null })] : [h('div', { class: 'qmark', text: '?' })])];
        kids.push(U.choiceRow(BINS, A.bin, pr.c[i], function (ch) {
          pr.c[i] = ch; U.persist();
          var deg = ALKENES[c[0]] ? 0 : React.degree(m), fn = ALKENES[c[0]] ? '' : React.FUNCTIONS[React.REAGENTS[c[1]].fn].short.toLowerCase();
          U.say(ch === A.bin ? 'Right: ' + (A.bin === 0 ? 'an alkene adds.' : 'a ' + deg + '° alkyl halide with ' + React.REAGENTS[c[1]].text + ' (' + fn + '): ' + BINS[A.bin] + '.')
            : ALKENES[c[0]] ? 'This is an alkene: it has a C=C to add to, and no leaving group.' : ch === 0 ? 'An alkyl halide has no C=C to add to: it is substituted or eliminated.'
            : 'Look at the carbon with the Br (' + deg + '°) and the function of ' + React.REAGENTS[c[1]].text + ' (' + fn + '): then the decision table.', ch === A.bin ? 'good' : 'bad');
          paint();
          if (s.cards.every(function (x, j) { return pr.c[j] === sortAnswer(x).bin; }) && !done(s.id)) U.complete('Addition for an alkene; substitution or elimination for an alkyl halide.');
        }));
        grid.appendChild(h('div', { class: 'card' + (pr.c[i] === A.bin ? ' done' : '') }, kids));
      });
      host.appendChild(U.panel('Sort six reactions', 'addition, SN2, SN1, E2 or E1?', [grid]));
    }
    paint();
    host.parentNode.insertBefore(h('div', { class: 'pair-row' }, [U.wordCard('zaitsev', { recall: true, cls: 'small' }), U.wordCard('hofmann', { recall: true, cls: 'small' })]), host);
  };

  /* ========================================================= two-step synthesis */

  R.twostep = function (s) {
    var pr = U.progress(s.id);
    var top = h('div'), area = h('div'), host = h('div');
    stage().appendChild(top); stage().appendChild(area); stage().appendChild(host);
    var opened = false;
    function open(fresh) {
      if (opened) return;
      opened = true;
      if (s.id === 'movebr') area.appendChild(h('div', null, [U.wordCard('retrosynthesis'), U.panel('Say it back', null, [U.sayBack({
        text: ['Retrosynthesis works ', 0, ' from the target. The open arrow ⇒ means "', 1, '". To move a Br, first ', 2, '.'],
        blanks: [['backwards', 'forwards'], ['can be made from', 'reacts to give'], ['eliminate', 'add HBr']],
        why: [['Start at the product and ask what it can be made from.'], ['The ordinary arrow → means reacts to give; ⇒ points back to the start.'], ['An alkyl bromide has no C=C to add HBr to.']]
      }, pr, 'say', function () { check(); })])]));
      problems();
      if (fresh) U.showArea(area);
    }
    if (P[s.id]) U.predictPanel(top, s.id, pr, function (fresh) { open(fresh); });
    else open(false);
    function check() {
      if (s.problems.every(function (p, i) { return pr['ok' + i]; }) && (s.id !== 'movebr' || pr.say) && !done(s.id)) U.complete(s.choose ? 'Five syntheses planned: one step or two, a reagent for each arrow.' : 'Two steps: an elimination and an addition, in the order the target needs.');
    }
    function problems() {
      problemSet(s, pr, host, function (p) { return workedLabel(p[2]) + 'to ' + Add.describe(Add.route(startMol(p[0]), p[1]).isomers).replace(/ \(both.*$/, ''); }, function (body, spec, k, finish, repaint) {
        var st = pr['q' + k] = pr['q' + k] || { a: [] };
        var start = startMol(spec[0]), keys = spec[1], target = Add.route(start, keys).isomers, offer = s.offer;
        var reaches = function (chosen, rest) {
          /* can the steps chosen so far, then `rest` more, make the target? */
          var r = Add.route(start, chosen);
          if (!r.ok) return false;
          if (!rest) return Add.sameSet(r.isomers, target);
          return offer.some(function (k2) { return reaches(chosen.concat([k2]), rest - 1); });
        };
        var qs = [], n = keys.length;
        if (s.choose) qs.push({ q: 'One step or two?', opts: ['One step', 'Two steps'], ans: n - 1,
          reason: n === 1 ? 'One reaction adds the groups the target needs to the start.' : 'No one reagent does it: the first step makes a compound the second step needs.',
          bad: function () { return n === 1 ? 'Look again: one addition makes this target from the start.' : 'No single reagent makes this target from the start. Which compound could the last step start from?'; } });
        var pre = s.choose ? 1 : 0;
        var chosen = function (upto) { var out = []; for (var j = 0; j < upto; j++) out.push(offer[st.a[pre + j]]); return out; };
        for (var j = 0; j < n; j++) {
          (function (j) {
            qs.push({ q: n > 1 ? 'Step ' + (j + 1) + ': which reagents?' : 'Which reagents?', opts: offer.map(kt),
              ok: function (i) { return reaches(chosen(j).concat([offer[i]]), n - j - 1); },
              reason: (function () {
                var key = keys[j], R2 = Add.route(start, keys.slice(0, j + 1));
                var made = Add.describe(R2.isomers);
                if (Add.ELIM[key]) return kt(key) + ' eliminates (E2): ' + made + (R2.steps[j].regio ? ', the ' + R2.steps[j].regio + ' product.' : '.');
                return kt(key) + ' adds across the C=C: ' + made + '.';
              })(),
              bad: function (i) {
                var r = Add.route(start, chosen(j).concat([offer[i]]));
                if (!r.ok) return r.why;
                return kt(offer[i]) + ' makes ' + Add.describe(r.isomers) + (j + 1 < n ? ', and no second step from it gives the target.' : ', not the target.');
              } });
          })(j);
        }
        var worked = spec[2] === 'all' ? qs.length : spec[2] ? spec[2] + pre : 0;
        var chain = askChain(qs, st, worked, repaint);
        /* the route drawn so far: start → (reagents or ?) → each intermediate found → target */
        var got = 0;
        for (var j2 = 0; j2 < n; j2++) if (st.a[pre + j2] != null && qs[pre + j2].ok(st.a[pre + j2]) && (j2 === 0 || got === j2)) got = j2 + 1;
        var R3 = Add.route(start, chosen(got)), full = Add.route(start, keys);
        /* each addition product drawn in its alkene's frame, as the retrosynthesis below draws it (nothing flips) */
        var drawn = function (iso, prev, key) { return U.productCard(iso, { ref: Add.ELIM[key] ? null : U.frame(prev) }); };
        var row = h('div', { class: 'rxn fig-rxn route-row' });
        row.appendChild(U.productCard([start], {}));
        for (var j3 = 0; j3 < (s.choose && st.a[0] !== n - 1 ? 1 : n); j3++) {
          var known = j3 < got;
          row.appendChild(h('div', { class: 'yields' }, [h('span', { class: 'reagent-text', text: known ? kt(chosen(got)[j3]) : '?' })]));
          if (j3 < n - 1) row.appendChild(known ? drawn(R3.steps[j3].isomers, j3 ? R3.steps[j3 - 1].isomers[0] : start, keys[j3]) : h('div', { class: 'qmark', text: '?' }));
        }
        row.appendChild(drawn(target, n > 1 ? full.steps[n - 2].isomers[0] : start, keys[n - 1]));
        body.appendChild(U.panel('Problem ' + (k + 1), 'make the target', [h('p', { class: 'muted b-note', text: spec[2] === 'all' ? 'A worked example: press Show this step for each answer.'
          : spec[2] ? 'The first step is worked: press Show this step. The rest is yours.' : 'Answer each question; each right reagent draws the compound it makes.' }), h('div', { class: 'kq kq-wide' }, [row, chain.node])]));
        if (chain.done) {
          body.appendChild(h('div', { class: 'retro-note' }, [h('p', { class: 'muted', text: 'Read it backwards (retrosynthesis):' }), U.figure({ retro: [spec[0], keys] })]));
          finish(); check();
        }
      }, function () { check(); });
    }
  };
})();
