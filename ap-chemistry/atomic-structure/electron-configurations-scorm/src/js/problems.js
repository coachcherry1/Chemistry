/* problems.js: the graded set of 10 and the endless practice, from a seed.
 *
 * Every question has a type, a kind (how it is answered) and a group (no two
 * neighbours share one). Answers, wrong choices and feedback are worked out
 * from the model. No atom or ion from the lesson is ever graded.
 */
var Gen = (function () {
  'use strict';
  var COUNT = 10;
  var LESSON = { words: 15, read: [16, 33], ions: [{ Z: 16, q: -2 }, { Z: 26, q: 2 }, { Z: 30, q: 2 }] };
  var TAUGHT = [15, 16, 33, 26, 30];
  function Z(list) { return list.split(' ').map(El.Z); }
  function ions(list) { return list.split(' ').map(function (x) { var m = /^([A-Za-z]+)([+-]\d)$/.exec(x); return { Z: El.Z(m[1]), q: +m[2] }; }); }
  var POOL = {
    full: Z('C N O F Mg Al Si Cl K Ca'),
    noble: Z('Ti V Mn Co Ni Ga Ge Se Br Zr Tc Cd In Sn Sb Te I'),
    mainIon: ions('Na+1 Mg+2 Al+3 K+1 Ca+2 Rb+1 N-3 O-2 F-1 Cl-1 Se-2 Br-1'),
    dIon: ions('Ti+2 V+2 V+3 Mn+2 Co+2 Co+3 Ni+2 Cd+2'),
    /* graded: always a transition metal, where the electrons written last (3d) are not the ones that leave;
       the extra practice adds atoms where they are, so that 'never the last' does not become a shortcut */
    lose: ions('Ti+2 V+2 Mn+2 Co+2 Ni+2 Cd+2'),
    loseMain: ions('Al+3 Ga+3 In+3'),
    find: ions('Na+1 Mg+2 Al+3 K+1 Ca+2 Rb+1 N-3 O-2 F-1 Cl-1 Se-2 Br-1 I-1 Te-2 Ti+2 V+2 Mn+2 Co+2 Ni+2'),
    draw: Z('Ti V Mn Co Ni Ga Ge Se Br Kr Zr Tc Cd In Sn Sb Te I'),
    valence: Z('N O F Al Si Cl Ga Ge Se Br In Sn Sb Te I'),
    core: Z('Mg Al Si Cl K Ca'),
    same: ions('Na+1 Mg+2 Al+3 N-3 O-2 F-1 K+1 Ca+2 Cl-1 Rb+1 Se-2 Br-1')
  };
  var TYPES = [
    { id: 'full', name: 'Atom, complete configuration', group: 'write' },
    { id: 'noble', name: 'Atom, noble gas form', group: 'write' },
    { id: 'mainIon', name: 'Main-group ion', group: 'write' },
    { id: 'dIon', name: 'Transition metal ion', group: 'write' },
    { id: 'lose', name: 'Which electrons leave first', group: 'ion' },
    { id: 'find', name: 'From the configuration to the element', group: 'ion' },
    { id: 'part', name: 'Name the part of the diagram', group: 'part' },
    { id: 'tap', name: 'Find the part on the diagram', group: 'part' },
    { id: 'valence', name: 'Valence and core electrons', group: 'count' },
    { id: 'same', name: 'Same configuration as a noble gas', group: 'same' }
  ];
  function type(id) { return TYPES.filter(function (t) { return t.id === id; })[0]; }
  function pick(a, rand) { return a[Math.floor(rand() * a.length)]; }
  /* "a Br atom", "an Mn atom": by the sound of the first letter's name */
  function article(sym) { return 'AEFHILMNORSX'.indexOf(sym[0]) >= 0 ? 'an' : 'a'; }
  function atom(z) { var s = El.get(z).sym; return article(s) + ' ' + s + ' atom'; }

  var MAKE = {
    full: function (sp) { return write(sp, 'full', 'Write the complete electron configuration of ' + atom(sp.Z) + '.'); },
    noble: function (sp) { return write(sp, 'noble', 'Write the electron configuration of ' + atom(sp.Z) + ' in noble gas form.'); },
    mainIon: function (sp) { return write(sp, 'full', 'Write the complete electron configuration of the ' + EC.label(sp) + ' ion.'); },
    dIon: function (sp) { return write(sp, 'any', 'Write the electron configuration of the ' + EC.label(sp) + ' ion.'); },

    lose: function (sp, rand) {
      var a = EC.fill(sp.Z), first = EC.outermost(a), n = EC.shellOf(first), sym = El.get(sp.Z).sym, mid = first[1] === 's';
      /* every choice is in the configuration on screen; the d subshell, written after 4s, is the trap */
      var d = a[(n - 1) + 'd'] ? (n - 1) + 'd' : '', ion = EC.counts(sp);
      var opts = mid ? [first, d, (n - 1) + 'p', (n - 1) + 's'] : [first, n + 's', d || (n - 1) + 's', (n - 1) + 'p'];
      return {
        kind: 'choice', prompt: 'From which subshell are electrons lost first when ' + sym + ' forms ' + EC.label(sp) + '?',
        /* the written configuration is the question; the diagram, which gives it away, waits for the first answer */
        given: { sp: sp, atom: a, ion: ion }, fig: { counts: a, Z: sp.Z },
        why: mid ? 'Written last is not farthest out: ' + d + ' is in shell ' + (n - 1) + ', and ' + first + ' is in shell ' + n + ', the highest. ' + EC.plural(a[first], 'electron') + ' leave ' + first + ', so ' + EC.label(sp) + ' is ' + EC.noble(ion) + '.' : EC.explain(sp),
        choices: UI.shuffle(opts.map(function (s, i) {
          return { t: s, ok: i === 0, why: i === 0 ? '' : s[1] === 'd' ? (mid ? s + ' is written last, but that is the order of filling. ' : '') + 'The number is the shell: ' + s + ' is in shell ' + (n - 1) + '. Find the highest shell in the configuration.'
            : +s[0] === n ? s + ' is in the highest shell too, but its electrons are held more tightly than the ' + first + ' electrons.'
            : s + ' is an inner subshell. The highest shell loses electrons first.' };
        }), rand)
      };
    },

    find: function (sp) {
      var c = EC.counts(sp), t = EC.total(c), up = sp.q > 0, d = c['3d'] && !c['4s'];
      return {
        kind: 'table', want: sp.Z, sp: sp,
        prompt: 'Which element forms a ' + Math.abs(sp.q) + (up ? '+' : '−') + ' ion with the configuration ' + (d ? EC.noble(c) : EC.text(c)) + '?',
        fig: { counts: c },
        why: 'The configuration has ' + t + ' electrons. The ion has ' + (up ? 'lost ' : 'gained ') + Math.abs(sp.q) + ', so the atom had ' + sp.Z + ': ' + El.get(sp.Z).name + '.',
        slip: function (z) {
          var e = El.get(z).sym;
          if (z === t) return e + ' has ' + t + ' electrons as a neutral atom. This is an ion that has ' + (up ? 'lost' : 'gained') + ' electrons, so count back to the atom.';
          if (z === t - sp.q) return 'The charge went the wrong way. ' + (up ? 'A positive ion has lost electrons, so the atom had more than ' : 'A negative ion has gained electrons, so the atom had fewer than ') + t + '.';
          return e + ' has ' + z + ' protons. Count the electrons in the configuration, then use the charge to find the number of protons.';
        }
      };
    },

    part: function (sp, rand, o) {
      var c = EC.fill(sp.Z), s = o.s, n = EC.shellOf(s);
      var hl = o.t === 'shell' ? { t: 'shell', n: n } : o.t === 'sub' ? { t: 'sub', s: s } : { t: 'orb', s: s, i: Math.floor(rand() * Diagram.N[s[1]]) };
      var names = { shell: 'Shell ' + n, sub: 'The ' + s + ' subshell', orb: 'One ' + s + ' orbital', el: 'One ' + s + ' electron' };
      var is = { shell: 'A shell is a whole row.', sub: 'A subshell is a whole group of boxes.', orb: 'An orbital is one box.', el: 'An electron is one arrow.' };
      return {
        kind: 'choice', prompt: 'The diagram shows ' + atom(sp.Z) + '. What is outlined?', fig: { counts: c, Z: sp.Z, hl: hl },
        why: is[o.t] + ' The outline is around ' + (o.t === 'shell' ? 'all of shell ' + n : o.t === 'sub' ? 'all ' + Diagram.N[s[1]] + ' orbitals of ' + s : 'one of the ' + Diagram.N[s[1]] + ' orbitals of ' + s) + '.',
        choices: UI.shuffle(['shell', 'sub', 'orb', 'el'].map(function (k) { return { t: names[k], ok: k === o.t, why: k === o.t ? '' : is[k] + ' Look at how much the outline goes around.' }; }), rand)
      };
    },

    tap: function (sp, rand, o) {
      var s = o.s, n = EC.shellOf(s), N = Diagram.N[s[1]];
      var what = o.t === 'shell' ? 'shell ' + n : o.t === 'sub' ? 'the ' + s + ' subshell' : 'one ' + s + ' orbital';
      return {
        kind: 'part', want: { t: o.t, n: n, s: s }, prompt: 'The diagram shows ' + atom(sp.Z) + '. Select ' + what + ' on the diagram.', fig: { counts: EC.fill(sp.Z), Z: sp.Z },
        why: o.t === 'shell' ? 'Shell ' + n + ' is the whole row: every subshell that starts with ' + n + '.' : o.t === 'sub' ? 'The ' + s + ' subshell is the whole group of ' + N + ' boxes.' : 'One ' + s + ' orbital is one box. The ' + s + ' subshell has ' + N + ' of them, and each holds up to 2 electrons.',
        slip: function (p) { return partSlip(o.t, n, s, p); }
      };
    },

    valence: function (sp, rand, o) {
      var c = EC.fill(sp.Z), core = o && o.core, v = EC.valence(c), n = EC.top(c), want = core ? sp.Z - v : v, sym = El.get(sp.Z).sym;
      var d = (c[(n - 1) + 'd'] || 0);
      return {
        kind: 'number', want: want, prompt: 'How many ' + (core ? 'core' : 'valence') + ' electrons does ' + atom(sp.Z) + ' have?',
        /* counted from the written configuration; the diagram's rows would do the sorting, so it waits too */
        given: { sp: sp, atom: c, shell: n }, fig: { counts: c, Z: sp.Z, hl: { t: 'shell', n: n } },
        why: 'The highest shell is shell ' + n + ': ' + EC.valenceText(c) + ', ' + EC.plural(v, 'valence electron') + '. The other ' + (sp.Z - v) + ' are core electrons.',
        slip: function (x) {
          if (x === (core ? v : sp.Z - v)) return 'That is the number of ' + (core ? 'valence' : 'core') + ' electrons. ' + (core ? 'Core electrons are all the ones below the highest shell.' : 'Valence electrons are the ones in the highest shell.');
          if (x === sp.Z) return 'That is all of the electrons in ' + sym + '. ' + (core ? 'Leave out the ones in the highest shell.' : 'Count only the highest shell.');
          if (!core && d && x === v + d) return (n - 1) + 'd is in shell ' + (n - 1) + ', not in the highest shell, so its electrons are core electrons here.';
          if (!core && (x === c[n + 'p'] || x === c[n + 's'])) return 'That is one subshell. Shell ' + n + ' includes every subshell that starts with ' + n + '.';
          return core ? 'Core electrons are all the ones below the highest shell. The highest shell here is shell ' + n + '.' : 'Find the highest shell with electrons, shell ' + n + ', and count every electron in that row.';
        }
      };
    },

    same: function (sp, rand, o) {
      var c = EC.counts(sp), t = EC.total(c), g = El.get(t).sym;
      return {
        kind: 'choice', prompt: 'Which of these has the same electron configuration as ' + article(g) + ' ' + g + ' atom?', fig: { counts: c, Z: t },
        why: EC.label(sp) + ' has ' + t + ' electrons, ' + EC.text(c) + ', the same as ' + g + '. Species with the same electron configuration are isoelectronic.',
        choices: UI.shuffle([sp].concat(o.others).map(function (x, i) {
          var tx = EC.total(EC.counts(x)), like = EC.same(EC.counts(x), EC.fill(tx)) && EC.NOBLE.indexOf(tx) >= 0;
          return { t: EC.label(x), ok: i === 0, why: i === 0 ? '' : EC.label(x) + ' has ' + tx + ' electrons (' + x.Z + (x.q > 0 ? ' − ' : ' + ') + Math.abs(x.q) + ')' + (like ? ', the same as ' + El.get(tx).sym : '') + '. ' + g + ' has ' + t + '.' };
        }), rand)
      };
    }
  };
  function write(sp, form, prompt) { return { kind: 'write', sp: sp, form: form, prompt: prompt, why: EC.explain(sp) }; }

  /* what the student selected instead of the part asked for */
  function partSlip(t, n, s, p) {
    var row = p.t === 'shell' ? p.n : +p.s[0];
    if (p.t !== t) {
      var did = p.t === 'shell' ? 'That is a whole row: a shell.' : p.t === 'sub' ? 'That is a whole group of boxes: a subshell.' : 'That is one box: an orbital.';
      return did + ' ' + (t === 'shell' ? 'A shell is the whole row. Select its label.' : t === 'sub' ? 'A subshell is the whole group of boxes. Select its label.' : 'An orbital is just one box.');
    }
    if (row !== n) return 'That is in shell ' + row + '. The number in front is the shell.';
    return 'That is ' + p.s + '. The letter tells you which group of boxes.';
  }

  /* a question of one type about a species not in 'used' (element numbers) */
  function make(id, rand, used, avoid, wide) {
    var ok = function (x) { return used.indexOf(x) < 0; };
    var sp, o = {}, core = false, q;
    if (id === 'valence') { core = rand() < 0.35; sp = { Z: pick(POOL[core ? 'core' : 'valence'].filter(ok), rand), q: 0 }; o.core = core; }
    else if (id === 'part' || id === 'tap') {
      sp = { Z: pick(POOL.draw.filter(ok), rand), q: 0 };
      var kinds = ['shell', 'sub', 'orb'].filter(function (t) { return t !== avoid; });
      o.t = pick(kinds, rand);
      var c = EC.fill(sp.Z);
      o.s = pick(EC.inOrder(c).filter(function (s) { return s[1] !== 's' && EC.shellOf(s) >= 2; }), rand);
    } else if (id === 'same') {
      sp = pick(POOL.same.filter(function (x) { return ok(x.Z); }), rand);
      var t = EC.total(EC.counts(sp));
      var oth = UI.shuffle(POOL.same.concat(POOL.dIon).filter(function (x) { return x.Z !== sp.Z && EC.total(EC.counts(x)) !== t; }), rand), seen = {};
      /* one ion like each of the other noble gases, then a transition metal ion */
      o.others = oth.filter(function (x) { var k = POOL.dIon.indexOf(x) >= 0 ? 'd' : EC.total(EC.counts(x)); if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, 3);
    } else {
      sp = pick((wide && id === 'lose' ? POOL.lose.concat(POOL.loseMain) : POOL[id]).filter(function (x) { return ok(x.Z || x); }), rand);
      if (typeof sp === 'number') sp = { Z: sp, q: 0 };
    }
    q = MAKE[id](sp, rand, o);
    q.type = id; q.group = type(id).group; q.spec = sp; q.partType = o.t;
    q.id = id + '-' + El.get(sp.Z).sym + (sp.q ? (sp.q > 0 ? 'p' : 'm') + Math.abs(sp.q) : '');
    return q;
  }

  function set(seed) {
    var rand = UI.rng(seed), used = TAUGHT.slice(), qs = {}, order;
    /* the smallest pools choose first */
    ['dIon', 'full', 'same', 'mainIon', 'lose', 'find', 'valence', 'noble', 'part', 'tap'].forEach(function (id) {
      var q = make(id, rand, used, id === 'tap' ? qs.part.partType : null);
      used.push(q.spec.Z);
      qs[id] = q;
    });
    var ids = TYPES.map(function (t) { return t.id; });
    for (var k = 0; k < 5000; k++) {
      order = UI.shuffle(ids, rand);
      if (['full', 'part', 'tap'].indexOf(order[0]) < 0) continue;
      if (order.every(function (id, i) { return !i || type(id).group !== type(order[i - 1]).group; })) break;
    }
    return order.map(function (id) { return qs[id]; });
  }
  /* practice: any type that is switched on, lesson atoms allowed, never the last element again */
  function practice(seed, types, last) {
    var rand = UI.rng(seed);
    return make(pick(types, rand), rand, last ? [last] : [], null, true);
  }

  return { COUNT: COUNT, LESSON: LESSON, TAUGHT: TAUGHT, POOL: POOL, TYPES: TYPES, type: type, set: set, make: make, practice: practice, partSlip: partSlip, atom: atom };
})();
