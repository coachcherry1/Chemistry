/* steps.js: the lesson steps and the graded choice questions.
 *
 *   Steps.review     protons, neutrons and electrons from a nuclear symbol (atoms and ions); the atom drawn
 *   Steps.identity   a nucleus drawn with its counts: write its nuclear symbol (picture to words)
 *   Steps.watchA/B   predict, then watch alpha (polonium-210) or beta (carbon-14) decay
 *   Steps.builds     a run of equations on the builder: worked, then faded, then alone
 *   Steps.which      parent and daughter drawn: alpha or beta?
 *   Steps.chain      uranium-238 to radon-222, link by link, on a chart of mass number against atomic number
 *   Steps.quiz       graded choice questions: select, Submit answer (first Submit counts); a wrong answer is
 *                    struck out with its own feedback and the student picks again (no opt out)
 */
var Steps = (function () {
  'use strict';
  var h = UI.h;
  var LETTERS = 'ABCD';

  function panel(title, hint, kids, cls) {
    return h('section', { class: 'panel' + (cls ? ' ' + cls : '') }, [
      h('div', { class: 'panel-head' }, [h('h3', { text: title }), hint ? h('span', { class: 'hint', text: hint }) : null])
    ].concat(kids || []));
  }
  function fbEl() { return h('p', { class: 'fb', role: 'status' }); }
  function show(fb, text, kind) { Nuc.setRich(fb, text); fb.className = 'fb show ' + kind; }
  function intOf(s) { return Builder.intOf(s); }
  function name(o) { return Nuc.el(o.Z).name + '-' + o.A; }

  /* ---------------------------------------------------------------- figures */
  function fig(spec) {
    var row = h('div', { class: 'fig-row' });
    if (spec.still) {
      var o = typeof spec.still === 'string' ? Nuc.get(spec.still) : spec.still;
      row.appendChild(Nucleus.still(o, { hide: spec.hide }));
    }
    if (spec.pair) {
      var p = Nuc.get(spec.pair[0]), d = Nuc.daughter(p);
      row.appendChild(Nucleus.still(p, { role: 'Parent' }));
      row.appendChild(h('span', { class: 'fig-arrow', 'aria-hidden': 'true', text: '→' }));
      row.appendChild(Nucleus.still(d, { role: 'Daughter' }));
    }
    if (spec.sym) row.appendChild(Nucleus.symbolPic(spec.sym, { charge: spec.charge, bare: spec.bare }));
    if (spec.mini) row.appendChild(h('div', { class: 'mini-key' }, [Nucleus.mini(spec.mini[0], spec.mini[1]), key()]));
    if (spec.two) {
      row.appendChild(Nucleus.still(spec.two[0], { role: 'Start' }));
      row.appendChild(h('span', { class: 'fig-arrow', 'aria-hidden': 'true', text: '→ … →' }));
      row.appendChild(Nucleus.still(spec.two[1], { role: 'End' }));
    }
    if (spec.particle) row.appendChild(Nucleus.particlePic(spec.particle));
    return h('div', { class: 'q-pic' }, [row]);
  }
  function key() {
    return h('p', { class: 'key-line' }, [h('span', { class: 'sw p' }), ' proton (+)  ', h('span', { class: 'sw n' }), ' neutron']);
  }

  /* ------------------------------------------------- cards in a step (shared) */
  function cards(host, count, st, render, cb) {
    st.i = Math.min(st.i || 0, count - 1);
    st.ok = st.ok || [];
    var bar = h('nav', { class: 'cardbar', 'aria-label': 'Cards' });
    var body = h('div', { class: 'card-body' });
    host.appendChild(bar); host.appendChild(body);
    var cur = null;
    function paintBar() {
      bar.innerHTML = '';
      for (var k = 0; k < count; k++) (function (k) {
        var open = k === 0 || st.ok[k - 1];
        bar.appendChild(h('button', { type: 'button', class: 'pnum' + (st.ok[k] ? ' right' : '') + (k === st.i ? ' on' : ''), disabled: !open,
          'aria-label': 'Card ' + (k + 1) + (st.ok[k] ? ', done' : ''), onclick: function () { go(k); } }, [String(k + 1) + (st.ok[k] ? '✓' : '')]));
      })(k);
    }
    function go(k) {
      if (cur && cur.destroy) cur.destroy();
      st.i = k; body.innerHTML = '';
      paintBar();
      var last = k === count - 1;
      var next = h('button', { type: 'button', class: 'primary card-next', hidden: !st.ok[k] || last, text: 'Next one →', onclick: function () { go(k + 1); } });
      cur = render(body, k, function done() {
        st.ok[k] = 1; cb.save(); paintBar();
        if (!last) next.hidden = false;
        if (st.ok.filter(Boolean).length >= count) cb.complete();
      }, next);
      if (!next.parentNode) body.appendChild(h('div', { class: 'btnrow' }, [next]));
    }
    go(st.i);
    return { destroy: function () { if (cur && cur.destroy) cur.destroy(); } };
  }

  /* --------------------------------------------------------------- review */
  function chargeText(q) { return q === 0 ? '' : (Math.abs(q) === 1 ? '' : String(Math.abs(q))) + (q > 0 ? '+' : '−'); }
  function bigSym(c) {
    var s = Nuc.html(c.A, c.Z, null, 'big');
    if (c.q) s.appendChild(h('span', { class: 'nuc-q', text: chargeText(c.q) }));
    return s;
  }
  function review(host, st, cb) {
    var list = Gen.LESSON.review;
    st.v = st.v || list.map(function () { return {}; });
    st.m = st.m || [];
    return cards(host, list.length, st, function (body, k, done, next) {
      var c = list[k], want = { p: c.Z, n: c.A - c.Z, e: c.Z - c.q };
      var v = st.v[k];
      if (c.worked) { v.p = want.p; v.n = want.n; v.e = want.e; }
      if (c.given) c.given.forEach(function (g) { v[g] = want[g]; });
      var ins = {};
      var fb = fbEl();
      var pic = h('div', { class: 'review-pic' });
      function field(kk, label) {
        var i = h('input', { class: 'in-c', inputmode: 'numeric', autocomplete: 'off', 'aria-label': label, value: v[kk] != null ? String(v[kk]) : '' });
        if (c.worked || (c.given && c.given.indexOf(kk) >= 0) || st.ok[k]) { i.readOnly = true; i.classList.add('given'); }
        i.addEventListener('input', function () { v[kk] = i.value.trim(); cb.save(); });
        i.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); check(); } });
        ins[kk] = i;
        return h('label', { class: 'count-field' }, [h('span', { text: label }), i]);
      }
      var checkBtn = h('button', { type: 'button', class: 'primary rv-check', text: 'Check', hidden: !!(c.worked || st.ok[k]), onclick: function () { check(); } });
      var showBtn = h('button', { type: 'button', class: 'ghostbtn', text: 'Show me', hidden: true, onclick: function () {
        ['p', 'n', 'e'].forEach(function (kk) { ins[kk].value = String(want[kk]); v[kk] = want[kk]; });
        finish('Here it is. ' + why());
      } });
      function why() {
        return 'Protons = atomic number = ' + c.Z + '. Neutrons = mass number − atomic number = ' + c.A + ' − ' + c.Z + ' = ' + want.n + '. ' +
          (c.q === 0 ? 'Electrons = protons in a neutral atom = ' + want.e + '.' :
           c.q > 0 ? 'The ' + chargeText(c.q) + ' charge means ' + c.q + ' electron' + (c.q > 1 ? 's' : '') + ' lost: ' + c.Z + ' − ' + c.q + ' = ' + want.e + '.' :
           'The ' + chargeText(c.q) + ' charge means ' + (-c.q) + ' electron gained: ' + c.Z + ' + ' + (-c.q) + ' = ' + want.e + '.');
      }
      function slip(p, n, e) {
        if (p !== want.p) return p === c.A ? 'The protons are the atomic number, the bottom number. The top number counts protons and neutrons together.' : 'The protons are the atomic number, the bottom number.';
        if (n !== want.n) {
          if (n === c.A) return 'That is the mass number: protons and neutrons together. Neutrons = mass number − atomic number.';
          if (n === c.Z) return 'That is the number of protons. Neutrons = mass number − atomic number.';
          return 'Neutrons = mass number − atomic number.';
        }
        if (c.q === 0) return 'In a neutral atom the electrons equal the protons.';
        if (e === c.Z) return 'That would be a neutral atom. The charge ' + chargeText(c.q) + ' means the electrons and protons are not equal.';
        if (e === c.Z + c.q) return c.q > 0 ? 'A positive ion has LOST electrons: fewer electrons than protons.' : 'A negative ion has GAINED electrons: more electrons than protons.';
        return 'Charge = protons − electrons. Work out the electrons from that.';
      }
      function finish(msg) {
        ['p', 'n', 'e'].forEach(function (kk) { ins[kk].readOnly = true; });
        checkBtn.hidden = true; showBtn.hidden = true;
        show(fb, msg, msg.indexOf('Here') === 0 ? 'tip' : 'good');
        pic.innerHTML = ''; pic.appendChild(Nucleus.atom(want.p, want.n, want.e));
        cb.save(); done();
      }
      function check() {
        var p = intOf(ins.p.value), n = intOf(ins.n.value), e = intOf(ins.e.value);
        if (p == null || n == null || e == null) { show(fb, 'Type a whole number in each box, then Check.', 'tip'); return; }
        if (p === want.p && n === want.n && e === want.e) { finish('Right. ' + why()); return; }
        st.m[k] = (st.m[k] || 0) + 1;
        show(fb, slip(p, n, e) + ' Try again.', 'bad');
        if (st.m[k] >= 3) showBtn.hidden = false;
        cb.save();
      }
      var rules = h('ul', { class: 'rules' }, [
        h('li', { text: 'Protons = the atomic number (bottom).' }),
        h('li', { text: 'Neutrons = mass number (top) − atomic number.' }),
        h('li', { text: 'Electrons = protons in a neutral atom. A charge changes only the electrons: 2+ means 2 lost, 1− means 1 gained.' })
      ]);
      var left = panel('Card ' + (k + 1) + ' of ' + list.length, c.worked ? 'worked for you' : c.given ? 'protons given' : 'your turn', [
        h('div', { class: 'review-sym' }, [bigSym(c), h('span', { class: 'hyphen', text: name(c) + (c.q ? ' ion' : '') })]),
        c.hint ? h('p', { class: 'note', text: c.hint }) : null,
        h('div', { class: 'count-fields' }, [field('p', 'Protons'), field('n', 'Neutrons'), field('e', 'Electrons')]),
        h('div', { class: 'btnrow' }, [checkBtn, showBtn, next]), fb, rules
      ]);
      body.appendChild(h('div', { class: 'grid2 review' }, [left, panel('The atom', 'the nucleus is drawn far bigger than it really is', [pic])]));
      if (c.worked || st.ok[k]) {
        pic.appendChild(Nucleus.atom(want.p, want.n, want.e));
        show(fb, (c.worked ? 'Worked for you. ' : 'Right. ') + why(), c.worked ? 'tip' : 'good');
        if (!st.ok[k]) { st.ok[k] = 1; cb.save(); done(); }
      } else pic.appendChild(h('p', { class: 'muted placeholder', text: 'Check your counts to see this atom drawn.' }));
      return null;
    }, cb);
  }

  /* ------------------------------------------------------------ identity */
  function identity(host, st, cb) {
    var list = Gen.LESSON.identity;
    st.w = st.w || list.map(function () { return {}; });
    return cards(host, list.length, st, function (body, k, done, next) {
      var c = list[k], want = { A: c.p + c.n, Z: c.p, S: Nuc.symOf(c.p) };
      var w = st.w[k];
      var worked = k === 0;
      if (worked) { w.A = String(want.A); w.Z = String(want.Z); w.S = want.S; }
      var fb = fbEl();
      var inA = h('input', { class: 'in-a', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'mass number', value: w.A || '' });
      var inZ = h('input', { class: 'in-z', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'atomic number', value: w.Z || '' });
      var inS = h('input', { class: 'in-s', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'symbol', value: w.S || '' });
      [inA, inZ, inS].forEach(function (i) {
        if (worked || st.ok[k]) { i.readOnly = true; i.classList.add('given'); }
        i.addEventListener('input', function () { w.A = inA.value.trim(); w.Z = inZ.value.trim(); w.S = Nuc.normSym(inS.value); cb.save(); });
        i.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); check(); } });
      });
      var checkBtn = h('button', { type: 'button', class: 'primary id-check', text: 'Check', hidden: !!(worked || st.ok[k]), onclick: function () { check(); } });
      var showBtn = h('button', { type: 'button', class: 'ghostbtn', text: 'Show me', hidden: true, onclick: function () {
        inA.value = want.A; inZ.value = want.Z; inS.value = want.S; w.A = String(want.A); w.Z = String(want.Z); w.S = want.S; finish('Here it is. ' + why());
      } });
      function why() { return 'Atomic number = protons = ' + c.p + ', which is ' + Nuc.el(c.p).name + ' (' + want.S + '). Mass number = ' + c.p + ' + ' + c.n + ' = ' + want.A + ': ' + Nuc.el(c.p).name + '-' + want.A + '.'; }
      function finish(msg) {
        [inA, inZ, inS].forEach(function (i) { i.readOnly = true; });
        checkBtn.hidden = true; showBtn.hidden = true;
        show(fb, msg, msg.indexOf('Here') === 0 ? 'tip' : 'good'); cb.save(); done();
      }
      function check() {
        var A = intOf(inA.value), Z = intOf(inZ.value), S = Nuc.normSym(inS.value);
        if (A == null || Z == null || !S) { show(fb, 'Fill in the mass number, the atomic number and the symbol, then Check.', 'tip'); return; }
        if (A === want.A && Z === want.Z && S === want.S) { finish('Right. ' + why()); return; }
        w.m = (w.m || 0) + 1;
        var msg = Z !== want.Z ? (Z === c.n ? 'The atomic number counts only the protons (the + ones), not the neutrons.' : 'The atomic number is the number of protons.')
          : A !== want.A ? (A === c.n ? 'The mass number counts protons AND neutrons.' : A === c.p ? 'The mass number counts the neutrons too.' : 'Mass number = protons + neutrons.')
          : (!Nuc.zOf(S) ? '"' + S + '" is not an element symbol. ' : S + ' is element ' + Nuc.zOf(S) + '. ') + 'Find atomic number ' + Z + ' on the periodic table.';
        show(fb, msg + ' Try again.', 'bad');
        if (w.m >= 3) showBtn.hidden = false;
        cb.save();
      }
      var bx = h('span', { class: 'nbox', role: 'group', 'aria-label': 'Its nuclear symbol' }, [h('span', { class: 'nbox-az' }, [inA, inZ]), inS]);
      var left = panel('Card ' + (k + 1) + ' of ' + list.length, worked ? 'worked for you' : 'your turn', [
        h('div', { class: 'fig-row' }, [Nucleus.still({ A: want.A, Z: want.Z, sym: want.S }, { hide: true }), h('div', { class: 'id-work' }, [
          h('p', { class: 'prompt', text: 'Write the nuclear symbol of this nucleus.' }), h('div', { class: 'eqline' }, [bx]),
          h('ul', { class: 'rules' }, [h('li', { text: 'Atomic number (bottom) = protons: it decides the element.' }), h('li', { text: 'Mass number (top) = protons + neutrons.' })]),
          h('div', { class: 'btnrow' }, [checkBtn, showBtn, next]), fb])])
      ]);
      body.appendChild(h('div', { class: 'id-grid' }, [left, Ptable.create({ onPick: function (sym) { if (!inS.readOnly) { inS.value = sym; w.S = sym; cb.save(); } } })]));
      if (worked || st.ok[k]) { show(fb, (worked ? 'Worked for you. ' : 'Right. ') + why(), worked ? 'tip' : 'good'); if (!st.ok[k]) { st.ok[k] = 1; cb.save(); done(); } }
      return null;
    }, cb);
  }

  /* ---------------------------------------------------------- watch decay */
  var WATCH = {
    a: { key: function () { return Gen.LESSON.alphaWatch; },
      ask: function (p) { return 'When ' + Nuc.text(p.A, p.Z, p.sym) + ' gives off an alpha particle (2 protons and 2 neutrons), how many protons will the nucleus have left?'; },
      tiles: function (p) { return [
        [String(p.Z - 2), true, 'Right: two protons left with the alpha particle. Press Play.'],
        [String(p.Z), false, 'Two of its protons are in the alpha particle, so the count goes down. Press Play and watch the count.'],
        [String(p.Z - 4), false, 'An alpha particle is 4 particles in all, but only 2 of them are protons. Press Play and watch the count.'],
        [String(p.Z + 2), false, 'The protons leave the nucleus, so there are fewer, not more. Press Play and watch the count.']
      ]; },
      done: function (p) { var d = Nuc.daughter(p); return p.Z + ' protons became ' + d.Z + ', and element ' + d.Z + ' is ' + Nuc.el(d.Z).name + ', ' + d.sym + ': a new element. The mass number went from ' + p.A + ' to ' + d.A + '.'; },
      vocab: [['Radioactive', 'an unstable nucleus that gives off a particle to become more stable. This change is called decay.'], ['Parent', 'the isotope that decays.'], ['Daughter', 'the isotope it becomes.'],
              ['Alpha particle', '2 protons and 2 neutrons: a helium nucleus, written ⁴₂He (or ⁴₂α).']] },
    b: { key: function () { return Gen.LESSON.betaWatch; },
      ask: function (p) { return 'When ' + Nuc.text(p.A, p.Z, p.sym) + ' gives off a beta particle (an electron), what happens to its mass number, ' + p.A + '?'; },
      tiles: function (p) { return [
        ['It stays ' + p.A, true, 'Right: watch why. Press Play.'],
        ['It goes down to ' + (p.A - 1), false, 'An electron is not a proton or a neutron. Press Play and count what is in the nucleus afterwards.'],
        ['It goes up to ' + (p.A + 1), false, 'Nothing joins the nucleus. Press Play and count what is in it afterwards.']
      ]; },
      done: function (p) { var d = Nuc.daughter(p); return 'One neutron became a proton, and the electron left: ' + p.Z + ' protons and ' + p.N + ' neutrons became ' + d.Z + ' and ' + (d.A - d.Z) + '. Still ' + p.A + ' in the nucleus, so the mass number stays ' + p.A + '. Element ' + d.Z + ' is ' + Nuc.el(d.Z).name + ', ' + d.sym + '.'; },
      vocab: [['Beta particle', 'an electron given off by the nucleus, written ⁰₋₁β: mass number 0, atomic number −1.'],
              ['In beta decay', 'a neutron becomes a proton, and the electron leaves.'], ['Daughter', 'the isotope the parent becomes.']] }
  };
  function watch(mode) {
    return function (host, st, cb) {
      var W = WATCH[mode], p = Nuc.get(W.key());
      var fb = fbEl();
      var left = h('div', { class: 'watch-left' });
      var sc = Nucleus.scene(left, p, mode, { locked: st.pick == null, onDone: function () {
        if (st.seen) return;
        st.seen = 1; cb.save();
        show(fb, W.done(p), 'good');
        cb.complete();
      } });
      var tiles = h('div', { class: 'tiles stack', role: 'group', 'aria-label': 'Your prediction' }, W.tiles(p).map(function (t, i) {
        return h('button', { type: 'button', class: 'tile' + (st.pick === i ? (t[1] ? ' on' : ' wrong') : ''), disabled: st.pick != null, text: t[0], onclick: function () {
          st.pick = i; cb.save();
          Array.prototype.forEach.call(tiles.children, function (b, j) { b.disabled = true; if (j === i) b.classList.add(t[1] ? 'on' : 'wrong'); });
          show(fb, t[2], t[1] ? 'good' : 'bad');
          sc.unlock();
        } });
      }));
      var vocab = h('dl', { class: 'vocab' }, [].concat.apply([], W.vocab.map(function (x) { return [h('dt', { text: x[0] }), h('dd', null, Nuc.rich(x[1]))]; })));
      var side = h('div', { class: 'side-col' }, [
        panel('Predict first', 'then Play', [h('p', { class: 'prompt' }, Nuc.rich(W.ask(p))), tiles, fb]),
        panel('New words', null, [vocab])
      ]);
      host.appendChild(h('div', { class: 'watch' }, [panel(p.name, p.use ? 'used for ' + p.use : null, [left]), side]));
      if (st.pick != null) { var t = W.tiles(p)[st.pick]; show(fb, st.seen ? W.done(p) : t[2], st.seen || t[1] ? 'good' : 'bad'); }
      return { destroy: sc.destroy, done: !!st.seen };
    };
  }

  /* -------------------------------------------------- a run of equations */
  function builds(list, intro) {
    return function (host, st, cb) {
      st.w = st.w || list.map(function () { return {}; });
      return cards(host, list.length, st, function (body, k, done, next) {
        var prob = list[k];
        var tag = prob.worked ? 'worked for you: press Play' : prob.given ? 'the ' + (prob.given[0] === 'A' ? 'mass number is' : 'atomic number is') + ' given' : 'your turn';
        var top = h('div', { class: 'card-tag' }, [h('b', { text: 'Equation ' + (k + 1) + ' of ' + list.length + ': ' }), tag]);
        body.appendChild(top);
        var b = Builder.create(body, prob, st.w[k], {
          graded: false, onSave: cb.save,
          onDone: function () { done(); }
        });
        body.querySelector('.bcol').appendChild(h('div', { class: 'btnrow' }, [next]));
        return b;
      }, cb);
    };
  }

  /* --------------------------------------------------------- alpha or beta? */
  function which(host, st, cb) {
    var keys = UI.shuffle(Gen.LESSON.which, UI.rng(UI.hash('which')));
    st.pick = st.pick || [];
    return cards(host, keys.length, st, function (body, k, done, next) {
      var p = Nuc.get(keys[k]), d = Nuc.daughter(p);
      var fb = fbEl();
      var picks = st.pick[k] || (st.pick[k] = []);
      var right = p.mode;
      function reason() {
        return p.mode === 'a'
          ? 'The mass number went down by 4 (' + p.A + ' → ' + d.A + ') and the atomic number by 2 (' + p.Z + ' → ' + d.Z + '): an alpha particle, ⁴₂He, left.'
          : 'The mass number stayed ' + p.A + ' and the atomic number went UP by 1 (' + p.Z + ' → ' + d.Z + '): a neutron became a proton and a beta particle, ⁰₋₁β, left.';
      }
      var tiles = h('div', { class: 'tiles', role: 'group', 'aria-label': 'Alpha or beta' }, [['a', 'Alpha decay'], ['b', 'Beta decay']].map(function (t) {
        var b = h('button', { type: 'button', class: 'tile big-tile' + (picks.indexOf(t[0]) >= 0 ? (t[0] === right ? ' on' : ' wrong') : ''), text: t[1],
          disabled: !!st.ok[k] || picks.indexOf(t[0]) >= 0, onclick: function () {
            picks.push(t[0]); cb.save();
            if (t[0] === right) {
              b.classList.add('on');
              Array.prototype.forEach.call(tiles.children, function (x) { x.disabled = true; });
              show(fb, 'Right. ' + reason(), 'good'); done();
            } else {
              b.classList.add('wrong'); b.disabled = true;
              show(fb, (t[0] === 'a' ? 'An alpha particle takes 4 from the mass number, but here the mass number ' + (p.mode === 'b' ? 'stayed the same.' : 'changed differently.')
                : 'Beta decay keeps the mass number the same, but here it went down by ' + (p.A - d.A) + '.') + ' Look at both numbers and pick again.', 'bad');
            }
          } });
        return b;
      }));
      body.appendChild(h('div', { class: 'which' }, [
        panel('Card ' + (k + 1) + ' of ' + keys.length, 'not graded', [
          h('div', { class: 'eqline small' }, [Nuc.html(p.A, p.Z, p.sym), h('span', { class: 'op', text: '→' }), Nuc.html(d.A, d.Z, d.sym), h('span', { class: 'op', text: '+ ?' })]),
          h('p', { class: 'prompt', text: 'Which decay turned ' + p.name + ' into ' + Nuc.el(d.Z).name + '-' + d.A + '?' }), tiles, fb,
          h('ul', { class: 'rules' }, [h('li', { text: 'Alpha: mass number down 4, atomic number down 2.' }), h('li', { text: 'Beta: mass number the same, atomic number up 1.' })]),
          h('div', { class: 'btnrow' }, [next])
        ]),
        h('div', { class: 'fig-row' }, [Nucleus.still(p, { role: 'Parent' }), h('span', { class: 'fig-arrow', 'aria-hidden': 'true', text: '→' }), Nucleus.still(d, { role: 'Daughter' })])
      ]));
      if (st.ok[k]) show(fb, 'Right. ' + reason(), 'good');
      else if (picks.length) show(fb, 'Look at both numbers and pick again.', 'bad');
      return null;
    }, cb);
  }

  /* ---------------------------------------------------------------- chain */
  /* where each label of the uranium chain sits: [dx, dy, anchor]; unlisted nodes are drawn without a label */
  var CHAIN_LABEL = { 'U-238': [-8, 4, 'end'], 'Th-234': [-8, 4, 'end'], 'Pa-234': [0, 19, 'middle'], 'U-234': [0, -10, 'middle'],
    'Th-230': [-8, 4, 'end'], 'Ra-226': [-8, 4, 'end'], 'Rn-222': [-8, 4, 'end'], 'Pb-206': [-8, 4, 'end'] };
  /* built: how many links the student has made; rest: draw the rest of the chain, dashed, to lead-206 */
  function chainChart(built, rest) {
    var s = Nucleus.svgEl;
    var W = 340, H = 330, x0 = 44, y0 = 290, zMin = 81, zMax = 93, aMin = 204, aMax = 240;
    var X = function (z) { return x0 + (z - zMin) * (W - x0 - 14) / (zMax - zMin); };
    var Y = function (a) { return y0 - (a - aMin) * (y0 - 20) / (aMax - aMin); };
    var keys = Gen.LESSON.chain.concat(rest ? Gen.LESSON.chainRest : []);
    var seq = keys.map(function (k) { return Nuc.get(k); });
    var nodes = [seq[0]].concat(seq.map(function (p) { return Nuc.daughter(p); }));
    var shownNodes = rest ? nodes.length : built + 1;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'nuc-svg chart-svg', role: 'img',
      'aria-label': 'Chart of mass number against atomic number: ' + nodes.slice(0, shownNodes).map(function (o) { return Nuc.el(o.Z).name + '-' + o.A; }).join(', then ') });
    svg.appendChild(s('defs', null, ['a', 'b'].map(function (m) {
      return s('marker', { id: 'carr-' + m, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, markerUnits: 'userSpaceOnUse', orient: 'auto' },
        [s('path', { d: 'M0 0L10 5L0 10z', class: 'head-' + m })]);
    })));
    for (var z = zMin; z <= zMax; z++) {
      svg.appendChild(s('line', { x1: X(z), y1: 20, x2: X(z), y2: y0, class: 'grid' }));
      if (z % 2 === 0) svg.appendChild(s('text', { x: X(z), y: y0 + 15, 'text-anchor': 'middle', class: 'tick' }, [String(z)]));
    }
    for (var a = aMin; a <= aMax; a += 4) {
      svg.appendChild(s('line', { x1: x0, y1: Y(a), x2: W - 14, y2: Y(a), class: 'grid' }));
      svg.appendChild(s('text', { x: x0 - 5, y: Y(a) + 4, 'text-anchor': 'end', class: 'tick' }, [String(a)]));
    }
    svg.appendChild(s('text', { x: (x0 + W) / 2, y: H - 4, 'text-anchor': 'middle', class: 'axis' }, ['atomic number (protons)']));
    svg.appendChild(s('text', { x: 12, y: (20 + y0) / 2, 'text-anchor': 'middle', class: 'axis', transform: 'rotate(-90 12 ' + ((20 + y0) / 2) + ')' }, ['mass number']));
    seq.forEach(function (p, i) {
      if (i + 1 >= shownNodes) return;
      var d = nodes[i + 1], cls = i < built ? '' : 'rest';
      /* from the edge of one dot to the edge of the next */
      var x1 = X(p.Z), y1 = Y(p.A), x2 = X(d.Z), y2 = Y(d.A), L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      svg.appendChild(s('line', { x1: x1 + ux * 6, y1: y1 + uy * 6, x2: x2 - ux * 6, y2: y2 - uy * 6, class: 'cedge ' + p.mode + ' ' + cls, 'marker-end': 'url(#carr-' + p.mode + ')' }));
    });
    nodes.forEach(function (o, i) {
      if (i >= shownNodes) return;
      var cls = i <= built ? '' : 'rest', key = Nuc.symOf(o.Z) + '-' + o.A, at = CHAIN_LABEL[key];
      svg.appendChild(s('circle', { cx: X(o.Z), cy: Y(o.A), r: i <= built ? 5 : 3.5, class: 'cnode ' + cls }));
      if (at && (i <= built || key === 'Pb-206')) svg.appendChild(s('text', { x: X(o.Z) + at[0], y: Y(o.A) + at[1], 'text-anchor': at[2], class: 'clabel' }, [key]));
    });
    /* key, bottom right where the chain never goes */
    var ky = y0 - 12;
    svg.appendChild(s('line', { x1: W - 140, y1: ky, x2: W - 122, y2: ky, class: 'cedge a' }));
    svg.appendChild(s('text', { x: W - 118, y: ky + 4, class: 'tick' }, ['alpha']));
    svg.appendChild(s('line', { x1: W - 76, y1: ky, x2: W - 58, y2: ky, class: 'cedge b' }));
    svg.appendChild(s('text', { x: W - 54, y: ky + 4, class: 'tick' }, ['beta']));
    return svg;
  }

  function chain(host, st, cb) {
    var keys = Gen.LESSON.chain;
    st.w = st.w || keys.map(function () { return {}; });
    var chartBox = h('div', { class: 'chart-box' });
    var note = h('p', { class: 'note', hidden: true, text: 'Radon-222 is a gas. It seeps out of the ground into basements, where it keeps decaying: 8 alpha decays and 6 beta decays in all, from uranium-238 to lead-206, which is stable (it does not decay).' });
    function paintChart() {
      var done = 0;
      while (done < keys.length && st.ok && st.ok[done]) done++;
      chartBox.innerHTML = '';
      chartBox.appendChild(chainChart(done, done >= keys.length));
      note.hidden = done < keys.length;
    }
    var side = panel('The chain so far', 'each link you build is drawn', [chartBox, note]);
    /* the last card: count the decays from the first parent to the last daughter, without the links */
    var first = Nuc.get(keys[0]), last = Nuc.daughter(Nuc.get(keys[keys.length - 1]));
    var c = cards(host, keys.length + 1, st, function (body, k, done, next) {
      if (k === keys.length) return countCard(body, first, last, st, done, side, cb);
      var p = Nuc.get(keys[k]);
      body.appendChild(h('div', { class: 'card-tag' }, [h('b', { text: 'Link ' + (k + 1) + ' of ' + keys.length + ': ' }), p.name + ' gives off ' + (p.mode === 'a' ? 'an alpha particle.' : 'a beta particle.')]));
      var b = Builder.create(body, { parent: keys[k], mode: p.mode, unknown: 'd' }, st.w[k], {
        graded: false, scene: false, compact: true, onSave: cb.save,
        onDone: function () { done(); paintChart(); }
      });
      b.root.querySelector('.bwork').appendChild(side);
      body.querySelector('.bcol').appendChild(h('div', { class: 'btnrow' }, [next]));
      return b;
    }, cb);
    paintChart();
    return c;
  }

  /* How many alpha and beta decays take one isotope to another? Alpha decays first: only they change the
     mass number (down 4 each). Then the betas: each alpha took 2 from the atomic number, each beta adds 1. */
  function seriesCount(p, d) { var a = (p.A - d.A) / 4; return { a: a, b: d.Z - (p.Z - 2 * a) }; }
  function countCard(body, p, d, st, done, side, cb) {
    var want = seriesCount(p, d), v = st.count || (st.count = {});
    var fb = fbEl();
    var ia = h('input', { class: 'in-c in-alpha', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'number of alpha decays', value: v.a || '' });
    var ib = h('input', { class: 'in-c in-beta', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'number of beta decays', value: v.b || '' });
    [ia, ib].forEach(function (i) {
      i.addEventListener('input', function () { v.a = ia.value.trim(); v.b = ib.value.trim(); cb.save(); });
      i.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); check(); } });
    });
    var btn = h('button', { type: 'button', class: 'primary count-check', text: 'Check', onclick: function () { check(); } });
    var why = 'Mass number: ' + p.A + ' − ' + d.A + ' = ' + (p.A - d.A) + ', and only alpha decay changes it (4 each): ' + (p.A - d.A) + ' ÷ 4 = ' + want.a + ' alpha decays. ' +
      'They take ' + want.a + ' × 2 = ' + 2 * want.a + ' from the atomic number: ' + p.Z + ' − ' + 2 * want.a + ' = ' + (p.Z - 2 * want.a) + '. The daughter has ' + d.Z + ', so ' + want.b + ' beta decay' + (want.b === 1 ? '' : 's') + ' (each adds 1).';
    function finish(msg, kind) { ia.readOnly = ib.readOnly = true; btn.hidden = true; show(fb, msg, kind); done(); }
    function check() {
      var a = intOf(ia.value), b = intOf(ib.value);
      if (a == null || b == null) { show(fb, 'Type a whole number in both boxes, then Check.', 'tip'); return; }
      if (a === want.a && b === want.b) { finish('Right. ' + why, 'good'); return; }
      v.m = (v.m || 0) + 1;
      var msg = a === p.A - d.A ? 'That is the drop in the mass number. Each alpha decay takes 4 of it.'
        : a !== want.a ? 'Start with the mass numbers: only alpha decay changes them, by 4 each.'
        : b === 0 ? 'Count the alphas\' effect on the atomic number: ' + p.Z + ' − ' + 2 * a + ' = ' + (p.Z - 2 * a) + ', not ' + d.Z + '. Beta decays make up the difference.'
        : 'Each alpha took 2 from the atomic number and each beta adds 1. Compare ' + (p.Z - 2 * a) + ' with ' + d.Z + '.';
      show(fb, msg + ' Try again.', 'bad');
      if (v.m >= 3) finish('Here it is. ' + why, 'tip');
      cb.save();
    }
    body.appendChild(h('div', { class: 'card-tag' }, [h('b', { text: 'Count the decays: ' }), 'from ' + p.name + ' to ' + Nuc.el(d.Z).name + '-' + d.A + ', from the two symbols alone. Then check it against the chain.']));
    var main = panel('How many of each?', 'use the two numbers only', [
      h('div', { class: 'eqline small' }, [Nuc.html(p.A, p.Z, p.sym), h('span', { class: 'op', text: '→ … →' }), Nuc.html(d.A, d.Z, d.sym)]),
      h('ul', { class: 'rules' }, [h('li', { text: 'Only alpha decay changes the mass number: 4 each.' }), h('li', { text: 'Each alpha takes 2 from the atomic number; each beta adds 1.' })]),
      h('div', { class: 'count-fields' }, [h('label', { class: 'count-field' }, [h('span', { text: 'Alpha decays' }), ia]), h('label', { class: 'count-field' }, [h('span', { text: 'Beta decays' }), ib])]),
      h('div', { class: 'btnrow' }, [btn]), fb]);
    body.appendChild(h('div', { class: 'grid2' }, [main, side]));
    if (st.ok[st.i]) { ia.value = want.a; ib.value = want.b; ia.readOnly = ib.readOnly = true; btn.hidden = true; show(fb, 'Right. ' + why, 'good'); }
    return null;
  }

  /* ------------------------------------------------------------------ quiz */
  /* st.a[i] = { p: first pick, ok: 1 or 0, x: [struck picks], r: 1 once the right one is chosen } */
  function quiz(host, questions, st, cb, opts) {
    opts = opts || {};
    st.a = st.a || [];
    var box = h('div', { class: 'quiz' });
    host.appendChild(box);
    function showQ(i) {
      box.innerHTML = '';
      var q = questions[i], last = i === questions.length - 1, sel = -1;
      var fb = fbEl();
      var nextBtn = h('button', { type: 'button', class: 'primary quiz-next', hidden: true, text: last ? (opts.lastLabel || 'Done →') : 'Next question →', onclick: function () {
        if (last) cb.finish(); else showQ(i + 1);
      } });
      var submit = h('button', { type: 'button', class: 'primary submit-answer', disabled: true, text: 'Submit answer', onclick: function () {
        if (sel < 0) return;
        var a = st.a[i];
        if (a && a.r) return;
        if (!a) {
          a = st.a[i] = { p: sel, ok: sel === q.right ? 1 : 0, x: [] };
          cb.answer(i, a.ok, q, q.choices[sel]);
        }
        if (sel === q.right) a.r = 1; else if (a.x.indexOf(sel) < 0) a.x.push(sel);
        sel = -1;
        cb.save();
        mark();
      } });
      var pics = !!q.pics;
      var buttons = q.choices.map(function (text, k) {
        return h('button', { type: 'button', class: 'choice' + (pics ? ' pic-choice' : ''), 'aria-pressed': 'false', 'aria-label': pics ? 'Picture ' + LETTERS[k] + ': ' + text : null,
          onclick: function () {
            var a = st.a[i];
            if ((a && a.r) || (a && a.x.indexOf(k) >= 0)) return;
            sel = k;
            buttons.forEach(function (b, j) { b.classList.toggle('selected', j === k); b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
            submit.disabled = false;
          } }, pics ? [h('span', { class: 'pic-letter', text: LETTERS[k] }), Nucleus.mini(q.pics[k].mini[0], q.pics[k].mini[1])] : Nuc.rich(text));
      });
      function mark() {
        var a = st.a[i];
        buttons.forEach(function (b, j) {
          b.classList.remove('selected'); b.setAttribute('aria-pressed', 'false');
          if (a.r && j === q.right) b.classList.add('right');
          if (a.x.indexOf(j) >= 0) { b.classList.add('wrong'); b.disabled = true; }
          if (a.r) b.disabled = true;
        });
        submit.disabled = true;
        if (a.r) {
          if (submit.parentNode) submit.parentNode.removeChild(submit);
          show(fb, (a.ok ? 'Right. ' : 'Now it is right (your first answer counted). ') + q.why, a.ok ? 'good' : 'tip');
          nextBtn.hidden = false;
        } else {
          var lastWrong = a.x[a.x.length - 1];
          show(fb, (a.x.length === 1 && !a.ok ? 'Not this time (that first answer counts). ' : '') + q.wrong[lastWrong] + ' Pick again and submit.', 'bad');
        }
      }
      var stemPic = q.fig ? fig(q.fig) : null;
      box.appendChild(panel((opts.title || 'Question') + ' ' + (i + 1) + ' of ' + questions.length, 'graded: your first Submit counts', [
        h('div', { class: 'q-grid' }, [
          h('div', { class: 'q-main' }, [h('p', { class: 'prompt' }, Nuc.rich(q.stem)),
            h('div', { class: pics ? 'pic-choices' : 'choices', role: 'group', 'aria-label': 'Choices' }, buttons),
            pics ? key() : null,
            h('div', { class: 'btnrow' }, [submit, nextBtn]), fb]),
          stemPic
        ])
      ]));
      if (st.a[i]) mark();
    }
    var at = 0;
    while (at < questions.length - 1 && st.a[at] && st.a[at].r) at++;
    showQ(at);
    return { show: showQ };
  }

  return { seriesCount: seriesCount, review: review, identity: identity, watchA: watch('a'), watchB: watch('b'), builds: builds, which: which, chain: chain, quiz: quiz, fig: fig, chainChart: chainChart, WATCH: WATCH };
})();
