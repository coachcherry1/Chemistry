/* builder.js: one nuclear equation, with the tally under the arrow.
 * Shared by both nuclear packages (identical copies).
 *
 * The equation is parent -> daughter + particle; one of the three is unknown
 * and is built in a box: the mass number (top), the atomic number (bottom)
 * and the symbol (typed, or tapped on the periodic table). Under the equation
 * the tally adds up both rows, live as the boxes fill:
 *     Mass numbers:    238 = 234 + 4
 *     Atomic numbers:   92 =  90 + 2
 * In the lesson the tally is marked as it fills; in graded work nothing is
 * marked until the first Check, which is the one that counts (three items:
 * mass number, atomic number, symbol). The symbol counts as right when it is
 * the element of the atomic number typed, so one slip is never charged twice.
 * A Check with a box left empty is not an answer. Show me after three misses.
 * A finished equation plays its decay.
 *
 * Problem: { parent: 'U-238', mode: 'a' or 'b', unknown: 'd' daughter, 'p' parent
 *            or 'x' particle, follow: null, 'n' or 'e', given: ['A'], worked: bool }
 * Work (saved): { v: {A,Z,S}, g: {A,Z,S}, m: misses, r: 1 when right,
 *                 fv, fg, fm, fr (the follow-up count question) }
 */
var Builder = (function () {
  'use strict';
  var h = UI.h;
  var NAMES = { A: 'mass number', Z: 'atomic number', S: 'symbol', f: 'count' };

  function parts(prob) {
    var P = Nuc.get(prob.parent);
    var par = { A: P.A, Z: P.Z, sym: P.sym };
    var x = Nuc.PARTICLE[prob.mode];
    var d = Nuc.daughter(P);
    var want = prob.unknown === 'd' ? d : prob.unknown === 'p' ? par : { A: x.A, Z: x.Z, sym: x.sym };
    return { P: par, X: { A: x.A, Z: x.Z, sym: x.sym }, D: { A: d.A, Z: d.Z, sym: d.sym }, want: want, nuclide: P };
  }

  /* the nuclide the follow-up asks about: the one that was built (the parent or the daughter) */
  function followTarget(prob) { var q = parts(prob); return prob.unknown === 'p' ? q.P : q.D; }
  function followText(prob) {
    var t = followTarget(prob), nm = Nuc.el(t.Z).name + '-' + t.A;
    return prob.follow === 'n' ? 'How many neutrons are in one ' + nm + ' nucleus?'
         : 'How many electrons are in one neutral atom of ' + nm + '?';
  }
  function followRule(prob) {
    var t = followTarget(prob);
    return prob.follow === 'n' ? 'Neutrons = mass number − atomic number = ' + t.A + ' − ' + t.Z + '.'
         : 'A neutral atom has as many electrons as protons, and the atomic number is ' + t.Z + '.';
  }
  function followWant(prob) { var t = followTarget(prob); return prob.follow === 'n' ? t.A - t.Z : t.Z; }
  function followSlip(prob, v) {
    var t = followTarget(prob), N = t.A - t.Z;
    if (prob.follow === 'n') {
      if (v === t.A) return 'That is the mass number: protons and neutrons together. Neutrons = mass number − atomic number.';
      if (v === t.Z) return 'That is the atomic number, the number of protons. Neutrons = mass number − atomic number.';
      if (v === t.A + t.Z) return 'Subtract, do not add: neutrons = mass number − atomic number.';
      return 'Neutrons = mass number − atomic number. Read both off the symbol you built.';
    }
    if (v === N) return 'That is the number of neutrons. In a neutral atom the electrons equal the protons.';
    if (v === t.A) return 'That is the mass number. In a neutral atom the electrons equal the protons, the atomic number.';
    return 'A neutral atom has as many electrons as protons: the atomic number.';
  }

  function intOf(s) {
    s = String(s == null ? '' : s).trim().replace(/[−–]/g, '-').replace(/^\+/, '');
    if (!/^-?\d+$/.test(s)) return null;
    return parseInt(s, 10);
  }

  /* Judge the three boxes. Returns { ok: {A,Z,S}, msg } */
  function judge(prob, raw) {
    var q = parts(prob), w = q.want;
    var a = intOf(raw.A), z = intOf(raw.Z), s = raw.S;
    /* the alpha particle may be written ⁴₂α as well as ⁴₂He */
    if (s === 'α' && prob.unknown === 'x') s = 'He';
    var ok = { A: a === w.A ? 1 : 0, Z: z === w.Z ? 1 : 0, S: 0 };
    var zs = z != null ? Nuc.symOf(z) : null;
    ok.S = (s === w.sym || (zs && z !== w.Z && s === zs && !(prob.unknown === 'x' && z !== 2 && z !== -1))) ? 1 : 0;
    var all = ok.A && ok.Z && ok.S;
    return { ok: ok, all: !!all, msg: all ? '' : slip(prob, q, raw, a, z, s, ok) };
  }

  function n(v) { return v < 0 ? '(' + Nuc.num(v) + ')' : String(v); }

  function slip(prob, q, raw, a, z, s, ok) {
    var P = q.P, D = q.D, X = q.X, u = prob.unknown;
    if (a == null && /\d+\.\d+/.test(String(raw.A))) return 'Mass numbers are whole numbers: protons plus neutrons. The decimal mass on a periodic table is an average for the element; it is not used here.';
    /* the numbers first */
    if (!ok.A || !ok.Z) {
      if (u === 'd') {
        if (prob.mode === 'a') {
          if (a === P.A - 2 && z === P.Z - 4) return 'The two numbers are swapped. ⁴₂He has mass number 4 (top) and atomic number 2 (bottom): take 4 from the mass number and 2 from the atomic number.';
          if (a === P.A - 4 && z === P.Z - 4) return 'The mass number is right. The bottom number of ⁴₂He is 2, so the atomic numbers add up as ' + P.Z + ' = ? + 2.';
          if (a === P.A - 2 && z === P.Z - 2) return 'The atomic number is right. The top number of ⁴₂He is 4, so the mass numbers add up as ' + P.A + ' = ? + 4.';
        } else {
          if (z === P.Z - 1) return 'The bottom number of ⁰₋₁β is −1: ' + P.Z + ' = ? + (−1). Taking away −1 means adding 1, so the atomic number goes UP by one.';
          if (ok.Z && a !== P.A) return 'The atomic number is right. The top number of ⁰₋₁β is 0, so the mass number does not change.';
          if (z === P.Z && a === P.A) return 'Those are the parent\'s numbers. In beta decay a neutron becomes a proton: one more proton, so the atomic number changes.';
        }
        if (a === P.A && z === P.Z) return 'Those are the parent\'s numbers. The particle carried some away: parent = daughter + particle.';
        if (a === P.A + X.A || (z === P.Z + X.Z && X.Z !== 0)) return 'Subtract, do not add: parent = daughter + particle, so the daughter is the parent minus the particle.';
      }
      if (u === 'p') {
        if (a === D.A - X.A || (z === D.Z - X.Z && X.Z !== 0)) return 'Working backwards, add: the parent\'s numbers are the daughter\'s plus the particle\'s.';
        if (a === D.A && z === D.Z) return 'Those are the daughter\'s numbers. The parent also had the particle in it: add the particle\'s numbers.';
      }
      if (u === 'x') {
        if (prob.mode === 'b' && a === 4 && z === 2) return 'The mass numbers already match: ' + P.A + ' = ' + D.A + ' + ?, so the particle\'s mass number is 0. Which particle has mass number 0?';
        if (prob.mode === 'a' && a === 0 && z === -1) return 'The mass number went down by 4: ' + P.A + ' = ' + D.A + ' + ?, so the particle has mass number 4.';
        return 'The particle is what is left over: its numbers are the parent\'s minus the daughter\'s.';
      }
      var top = [u === 'p' ? a : P.A, u === 'd' ? a : D.A, u === 'x' ? a : X.A];
      var bot = [u === 'p' ? z : P.Z, u === 'd' ? z : D.Z, u === 'x' ? z : X.Z];
      if (!ok.A) return 'Mass numbers: ' + top[0] + ' must equal ' + n(top[1]) + ' + ' + n(top[2]) + '. Fix the mass number so the top row adds up.';
      return 'Atomic numbers: ' + bot[0] + ' must equal ' + n(bot[1]) + ' + ' + n(bot[2]) + '. Fix the atomic number so the bottom row adds up.';
    }
    /* the numbers are right: the symbol */
    var sz = Nuc.zOf(s);
    if (u === 'x') return z === 2 ? 'Atomic number 2 is helium: the alpha particle is ⁴₂He (also written ⁴₂α).' : 'Mass number 0 and atomic number −1 is the beta particle, β.';
    if (!sz) return '"' + s + '" is not an element symbol. Find atomic number ' + z + ' on the periodic table.';
    if (s === P.sym && u === 'd') return 'That is the parent\'s symbol. The atomic number decides the element, and it changed: find ' + z + ' on the periodic table.';
    return s + ' is element ' + sz + '. The atomic number decides the element: find ' + z + ' on the periodic table.';
  }

  /* ------------------------------------------------------------------ view */

  function create(host, prob, work, opts) {
    opts = opts || {};
    var q = parts(prob);
    work.v = work.v || {};
    var graded = !!opts.graded, worked = !!prob.worked;
    var given = prob.given || [];
    if (worked) { work.v = { A: String(q.want.A), Z: String(q.want.Z), S: q.want.sym }; work.r = 1; }
    given.forEach(function (k) { work.v[k] = k === 'S' ? q.want.sym : String(q.want[k === 'A' ? 'A' : 'Z']); });
    var root = h('div', { class: 'builder' + (opts.compact ? ' compact' : '') });
    root.__prob = prob;
    host.appendChild(root);

    /* ---- the equation */
    var inA, inZ, inS;
    function box(isParticle) {
      inA = h('input', { class: 'in-a', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'mass number', value: work.v.A || '' });
      inZ = h('input', { class: 'in-z', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'atomic number', value: work.v.Z || '' });
      inS = h('input', { class: 'in-s', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'symbol', value: work.v.S || '' });
      [['A', inA], ['Z', inZ], ['S', inS]].forEach(function (p) {
        if (given.indexOf(p[0]) >= 0 || worked) { p[1].readOnly = true; p[1].classList.add('given'); }
        p[1].addEventListener('input', function () { read(); paint(); if (opts.onSave) opts.onSave(); });
        p[1].addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); check(); } });
      });
      var b = h('span', { class: 'nbox', role: 'group', 'aria-label': isParticle ? 'The particle' : prob.unknown === 'p' ? 'The parent' : 'The daughter' },
        [h('span', { class: 'nbox-az' }, [inA, inZ]), inS]);
      if (!isParticle) return b;
      var tiles = h('span', { class: 'ptiles', role: 'group', 'aria-label': 'Particle symbol' }, ['He', 'α', 'β'].map(function (t) {
        return h('button', { type: 'button', class: 'tile ptile', text: t, onclick: function () { if (!inS.readOnly) { inS.value = t; read(); paint(); if (opts.onSave) opts.onSave(); } } });
      }));
      return h('span', { class: 'nbox-wrap' }, [b, tiles]);
    }
    function known(o, cls) { return Nuc.html(o.A, o.Z, o.sym, cls); }
    var slots = {
      p: prob.unknown === 'p' ? box(false) : known(q.P, 'parent'),
      d: prob.unknown === 'd' ? box(false) : known(q.D),
      x: prob.unknown === 'x' ? box(true) : known(q.X, 'particle')
    };
    var eq = h('div', { class: 'eqline' }, [slots.p, h('span', { class: 'op', text: '→' }), slots.d, h('span', { class: 'op', text: '+' }), slots.x]);
    var labels = h('div', { class: 'eqlabels', 'aria-hidden': 'true' }, [h('span', { text: 'parent' }), h('span', { text: 'daughter' }), h('span', { text: prob.unknown === 'x' ? 'particle' : Nuc.PARTICLE[prob.mode].name })]);
    root.appendChild(h('div', { class: 'eqwrap' }, [eq, labels]));

    /* ---- the work column: method, tally, Check */
    var tally = h('table', { class: 'tally', 'aria-label': 'The tally: both rows must add up' });
    var method = h('ol', { class: 'method' }, [
      h('li', { text: 'Mass numbers add up (top row).' }),
      h('li', { text: 'Atomic numbers add up (bottom row).' }),
      h('li', { text: 'The atomic number decides the element: find it on the periodic table.' })
    ]);
    var fb = h('p', { class: 'fb', role: 'status' });
    var checkBtn = h('button', { type: 'button', class: 'primary b-check' + (graded ? ' submit-answer' : ''), text: graded ? 'Submit answer' : 'Check', onclick: function () { check(); } });
    var showBtn = h('button', { type: 'button', class: 'ghostbtn b-show', hidden: true, text: 'Show me', onclick: function () { showMe(); } });
    var follow = h('div', { class: 'follow', hidden: true });
    var nextBtn = opts.next ? h('button', { type: 'button', class: 'primary b-next', hidden: true, text: opts.next.label, onclick: opts.next.onClick }) : null;
    var col = h('div', { class: 'bcol' }, [method, tally, h('div', { class: 'btnrow' }, [checkBtn, showBtn]), fb, follow, nextBtn ? h('div', { class: 'btnrow' }, [nextBtn]) : null]);
    var work2 = h('div', { class: 'bwork' }, [col]);
    root.appendChild(work2);

    var sc = null;
    if (opts.scene !== false) {
      var sHost = h('div', { class: 'bscene' });
      work2.appendChild(sHost);
      var startEnd = prob.unknown === 'p';
      sc = Nucleus.scene(sHost, Nuc.get(prob.parent), prob.mode, { locked: !work.r || !followDone(), end: startEnd && !(work.r && followDone()),
        caption: worked ? 'Press Play to watch it happen.' : 'Plays when your equation is right.',
        /* a worked example is finished by watching it */
        onDone: function () { if (worked && !work.seen) { work.seen = 1; if (opts.onSave) opts.onSave(); if (opts.onDone) opts.onDone(); } } });
    }
    if (opts.table !== false) {
      work2.appendChild(Ptable.create({ onPick: function (sym) {
        if (inS.readOnly) return;
        inS.value = sym; read(); paint(); if (opts.onSave) opts.onSave();
        inS.focus();
      } }));
    }

    function read() {
      work.v.A = inA.value.trim(); work.v.Z = inZ.value.trim();
      work.v.S = Nuc.normSym(inS.value, prob.unknown === 'x');
    }

    /* the tally: both rows, live; marked in the lesson, or once a graded Check has been made */
    function paint() {
      var a = intOf(work.v.A), z = intOf(work.v.Z);
      var rows = [['Mass numbers', 'A', a], ['Atomic numbers', 'Z', z]];
      tally.innerHTML = '';
      var marked = !graded || work.g || work.r;
      rows.forEach(function (r) {
        var k = r[1], mine = r[2];
        var vals = { p: q.P[k], d: q.D[k], x: q.X[k] };
        var cell = function (slot) {
          if (slot !== prob.unknown) return h('span', { class: 'tv', text: n(vals[slot]) });
          return h('span', { class: 'tv mine' + (mine == null ? ' empty' : ''), text: mine == null ? '?' : n(mine) });
        };
        var full = mine != null;
        var left = prob.unknown === 'p' ? mine : vals.p;
        var right = (prob.unknown === 'd' ? mine : vals.d) + (prob.unknown === 'x' ? mine : vals.x);
        var holds = full && left === right;
        var mark = !full || !marked ? '' : holds ? '✓' : '✗';
        tally.appendChild(h('tr', { class: !full || !marked ? '' : holds ? 'ok' : 'no' }, [
          h('th', { scope: 'row', text: r[0] + ':' }),
          h('td', null, [cell('p')]), h('td', { class: 'eqs', text: '=' }), h('td', null, [cell('d')]), h('td', { class: 'eqs', text: '+' }), h('td', null, [cell('x')]),
          h('td', { class: 'tmark', 'aria-label': mark === '✓' ? 'adds up' : mark === '✗' ? 'does not add up' : null, text: mark })
        ]));
      });
    }

    function say(text, kind) { Nuc.setRich(fb, text); fb.className = 'fb show ' + kind; }
    function lock() { [inA, inZ, inS].forEach(function (i) { i.readOnly = true; }); checkBtn.hidden = true; showBtn.hidden = true; root.classList.add('done'); }
    function followDone() { return !prob.follow || !!work.fr; }

    function check() {
      if (work.r) return;
      read();
      if (!work.v.A || !work.v.Z || !work.v.S) { say('Fill in the mass number, the atomic number and the symbol, then ' + (graded ? 'submit' : 'check') + '. An empty box is not an answer.', 'tip'); return; }
      var j = judge(prob, work.v);
      var first = !work.g;
      if (first) {
        work.g = { A: j.ok.A, Z: j.ok.Z, S: j.ok.S };
        if (opts.onItem) ['A', 'Z', 'S'].forEach(function (k) {
          opts.onItem(k, !!j.ok[k], k === 'S' ? work.v.S : work.v[k], k === 'S' ? q.want.sym : String(q.want[k]));
        });
      }
      paint();
      if (j.all) {
        work.r = 1;
        say(first ? 'Right: both rows add up and ' + (q.want.sym === 'β' ? 'the particle is ⁰₋₁β.' : q.want.sym === 'He' && prob.unknown === 'x' ? 'the particle is ⁴₂He (or ⁴₂α).' : 'element ' + q.want.Z + ' is ' + Nuc.el(q.want.Z).name + ', ' + q.want.sym + '.') : 'Now it is right.', 'good');
        lock();
        afterRight();
      } else {
        work.m = (work.m || 0) + 1;
        say((first && graded ? 'Not this time (that first answer counts). ' : '') + j.msg + ' Fix it and ' + (graded ? 'submit' : 'check') + ' again.', 'bad');
        checkBtn.textContent = 'Check';
        if (work.m >= 3) showBtn.hidden = false;
      }
      if (opts.onSave) opts.onSave();
    }

    function showMe() {
      inA.value = String(q.want.A); inZ.value = String(q.want.Z); inS.value = q.want.sym;
      read();
      if (!work.g) work.g = { A: 0, Z: 0, S: 0 };
      work.r = 1; work.shown = 1;
      paint();
      say('Here it is. ' + explain(prob) + ' Read it through.', 'tip');
      lock();
      afterRight();
      if (opts.onSave) opts.onSave();
    }

    /* the follow-up count question, after the equation */
    var fin = null, fBtn = null, fShow = null, ffb = null;
    function buildFollow() {
      follow.hidden = false;
      follow.innerHTML = '';
      fin = h('input', { class: 'in-f', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Your count', value: work.fv || '' });
      fin.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); fcheck(); } });
      fin.addEventListener('input', function () { work.fv = fin.value.trim(); if (opts.onSave) opts.onSave(); });
      fBtn = h('button', { type: 'button', class: 'primary f-check' + (graded ? ' submit-answer' : ''), text: graded ? 'Submit answer' : 'Check', onclick: fcheck });
      fShow = h('button', { type: 'button', class: 'ghostbtn f-show', hidden: true, text: 'Show me', onclick: function () {
        fin.value = String(followWant(prob)); work.fv = fin.value; if (work.fg == null) work.fg = 0; work.fr = 1;
        ffb.textContent = 'Here it is: ' + followWant(prob) + '. ' + followRule(prob); ffb.className = 'fb show tip';
        fDone(); if (opts.onSave) opts.onSave();
      } });
      ffb = h('p', { class: 'fb', role: 'status' });
      follow.appendChild(h('p', { class: 'prompt', text: 'One more: ' + followText(prob) }));
      follow.appendChild(h('div', { class: 'btnrow' }, [fin, fBtn, fShow]));
      follow.appendChild(ffb);
      if (work.fr) { fin.value = String(followWant(prob)); fDone(); ffb.textContent = work.fg ? 'Right.' : 'Done.'; ffb.className = 'fb show good'; }
      else if (!work.fm) fin.focus({ preventScroll: true });
    }
    function fcheck() {
      if (work.fr) return;
      var v = intOf(fin.value);
      if (v == null) { ffb.textContent = 'Type a whole number, then ' + (graded ? 'submit' : 'check') + '.'; ffb.className = 'fb show tip'; return; }
      var want = followWant(prob), ok = v === want;
      if (work.fg == null) { work.fg = ok ? 1 : 0; if (opts.onItem) opts.onItem('f', ok, String(v), String(want)); }
      if (ok) { work.fr = 1; ffb.textContent = 'Right: ' + want + '.'; ffb.className = 'fb show good'; fDone(); }
      else {
        work.fm = (work.fm || 0) + 1;
        ffb.textContent = (work.fm === 1 && graded ? 'Not this time (that first answer counts). ' : '') + followSlip(prob, v) + ' Try again.';
        ffb.className = 'fb show bad';
        fBtn.textContent = 'Check';
        if (work.fm >= 3) fShow.hidden = false;
      }
      if (opts.onSave) opts.onSave();
    }
    function fDone() { fin.readOnly = true; fBtn.hidden = true; fShow.hidden = true; finishAll(); }

    function afterRight() {
      if (prob.follow) buildFollow(); else finishAll();
    }
    var finished = false;
    function finishAll() {
      if (finished) return;
      finished = true;
      if (sc) { sc.unlock(); if (!worked) sc.play(); }
      if (nextBtn) nextBtn.hidden = false;
      if (opts.onDone && !(worked && sc && !work.seen)) opts.onDone();
    }

    paint();
    if (work.r) {
      lock();
      if (worked) {
        Nuc.setRich(fb, 'Worked for you. ' + explain(prob));
        fb.className = 'fb show tip';
      } else say(work.shown ? 'Shown. ' + explain(prob) : 'Right.', work.shown ? 'tip' : 'good');
      afterRight();
    } else if (work.g) {
      say('Your first answer has been counted. Fix it and check again.', 'bad');
      checkBtn.textContent = 'Check';
      if (work.m >= 3) showBtn.hidden = false;
    }

    return {
      root: root, problem: prob, scene: sc,
      fill: function (A, Z, S) { inA.value = A; inZ.value = Z; inS.value = S; read(); paint(); },
      check: check,
      destroy: function () { if (sc) sc.destroy(); }
    };
  }

  /* The three moves for this equation, in words. */
  function explain(prob) {
    var q = parts(prob), P = q.P, D = q.D, X = q.X, w = q.want;
    var u = prob.unknown;
    var top = u === 'p' ? 'Mass numbers: ? = ' + D.A + ' + ' + X.A + ', so ? = ' + w.A + '.'
            : u === 'd' ? 'Mass numbers: ' + P.A + ' = ? + ' + X.A + ', so ? = ' + w.A + '.'
            : 'Mass numbers: ' + P.A + ' = ' + D.A + ' + ?, so ? = ' + w.A + '.';
    var bot = u === 'p' ? 'Atomic numbers: ? = ' + D.Z + ' + ' + n(X.Z) + ', so ? = ' + w.Z + '.'
            : u === 'd' ? 'Atomic numbers: ' + P.Z + ' = ? + ' + n(X.Z) + ', so ? = ' + w.Z + '.'
            : 'Atomic numbers: ' + P.Z + ' = ' + D.Z + ' + ?, so ? = ' + Nuc.num(w.Z) + '.';
    var sym = u === 'x' ? (w.sym === 'He' ? 'Mass number 4 and atomic number 2 is the alpha particle, ⁴₂He.' : 'Mass number 0 and atomic number −1 is the beta particle, ⁰₋₁β.')
            : 'Atomic number ' + w.Z + ' is ' + Nuc.el(w.Z).name + ', ' + w.sym + '.';
    return top + ' ' + bot + ' ' + sym;
  }

  /* the equation as plain text, for the answer key and the results */
  function text(prob) {
    var q = parts(prob);
    return Nuc.text(q.P.A, q.P.Z, q.P.sym) + ' → ' + Nuc.text(q.D.A, q.D.Z, q.D.sym) + ' + ' + Nuc.text(q.X.A, q.X.Z, q.X.sym);
  }
  function given(prob) {
    var q = parts(prob), u = prob.unknown;
    var t = function (o, slot) { return slot === u ? '?' : Nuc.text(o.A, o.Z, o.sym); };
    return t(q.P, 'p') + ' → ' + t(q.D, 'd') + ' + ' + t(q.X, 'x');
  }

  return { create: create, judge: judge, parts: parts, explain: explain, text: text, given: given,
           followText: followText, followWant: followWant, NAMES: NAMES, intOf: intOf };
})();
