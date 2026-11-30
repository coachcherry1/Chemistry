/* problems.js: the lesson's problems, the graded set and the checkpoint
 * questions. Every answer comes from halflife.js and nuclides.js; nothing is
 * typed twice.
 *
 * A problem: { kind: 'graph', 'left' (amount left), 'orig' (amount at the start), 'time' (time elapsed),
 *   'hl' (length of a half-life), 'pct' (sub 'pctLeft', 'fracLeft', 'fracDecayed', 'pctDecayed', 'pctAge'),
 *   'fromAtoms' (atoms to grams, then the arrows; sub 'left' or 'orig'), 'daughter' (moles decayed, then
 *   grams of the daughter formed) or 'atoms' (mass left, then atoms, then the decay equation), key: 'I-131',
 *   n: half-lives, m0: start amount, end: amount at the end (strings), q: 'g', 'atoms' or 'mol',
 *   conv: the answer asked in a smaller unit (seconds to milliseconds ...), pct: a percent graph }
 *
 *   Gen.set(seed)   13 graded problems: 2 graphs (grams, percent), 2 amounts left (one in atoms or moles),
 *                   1 amount at the start, 2 times elapsed (one in atoms or moles), 2 half-lives (one asked in a
 *                   smaller unit), 1 percent, fraction or age, atoms to grams, the daughter formed, and last the
 *                   worksheet's three-part problem (mass left, atoms, the nuclear equation); no lesson isotope
 *   Gen.quiz(seed)  checkpoint 1: the core and two more
 */
var Gen = (function () {
  'use strict';

  function P(kind, key, o) { var p = { kind: kind, key: key }; Object.keys(o || {}).forEach(function (k) { p[k] = o[k]; }); return fill(p); }
  /* a quantity as the class writes it: 64.0 g, 1024 atoms, 2.50 mol */
  function qty(x, q) {
    if (q === 'atoms') return Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : HL.mass(x);
    return HL.mass(x);
  }
  /* derived numbers, all from the model */
  function fill(p) {
    p.h = HL.hl(p.key);
    p.q = p.q || 'g';
    if (p.kind === 'fromAtoms') {
      /* atoms given: grams = atoms ÷ 6.02 × 10²³ × the mass number; then the arrows in grams */
      p.g = +HL.sig(+p.ac * Math.pow(10, p.ae) / HL.AVOGADRO * Nuc.get(p.key).A, 3);
      p.inner = P(p.sub, p.key, p.sub === 'left' ? { m0: HL.sig(p.g, 3), n: p.n } : { end: HL.sig(p.g, 3), n: p.n });
      p.time = p.inner.time;
      return p;
    }
    if (p.m0 == null && p.end != null) p.m0 = qty(+p.end * Math.pow(2, p.n), p.q);
    if (p.end == null && p.m0 != null && p.n != null) p.end = qty(+p.m0 / Math.pow(2, p.n), p.q);
    if (p.n != null) p.time = HL.times(p.n, p.h);
    return p;
  }
  /* answers asked in a smaller unit than the half-life is given in (the exam's seconds to milliseconds) */
  var CONV = { s: { u: 'ms', f: 1000, word: 'milliseconds' }, min: { u: 's', f: 60, word: 'seconds' }, h: { u: 'min', f: 60, word: 'minutes' }, d: { u: 'h', f: 24, word: 'hours' } };

  var LESSON = {
    decay: 'I-131',
    watch: { key: 'I-131', m0: 64, n: 5 },
    graphs: [P('graph', 'Po-210', { m0: '600', guided: true }), P('graph', 'Cf-252', { m0: '100', pct: true })],
    draw: P('left', 'Na-24', { m0: '80.0', n: 4 }),
    /* the second curve on the same graph: a shorter half-life */
    draw2: P('left', 'Ac-228', { m0: '80.0', n: 4 }),
    left: [P('left', 'Co-60', { m0: '40.0', n: 3, worked: true }), P('left', 'Au-198', { m0: '96.0', n: 5, pre: 1 }), P('left', 'Pu-238', { m0: '50.0', n: 2 })],
    orig: [P('orig', 'Rn-222', { end: '2.50', n: 3, worked: true }), P('orig', 'Xe-133', { end: '1.50', n: 4, pre: 1 }), P('orig', 'H-3', { end: '0.750', n: 2 })],
    time: [P('time', 'Fe-59', { m0: '64.0', n: 3, worked: true }), P('time', 'Ra-224', { m0: '48.0', n: 4, pre: 1 }), P('time', 'Cs-137', { m0: '10.0', n: 3 })],
    hl: [P('hl', 'P-32', { m0: '2.00', n: 3, worked: true }), P('hl', 'Bi-210', { m0: '80.0', n: 3, pre: 1 }), P('hl', 'Pb-212', { m0: '160', n: 4 })],
    frac: [P('pct', 'Sr-90', { sub: 'pctLeft', m0: '100', n: 3 }), P('pct', 'Am-241', { sub: 'fracLeft', m0: '100', n: 6 }),
           P('pct', 'Po-210', { sub: 'fracDecayed', m0: '600', n: 4 }), P('pct', 'Am-241', { sub: 'pctDecayed', m0: '100', n: 2 }),
           P('pct', 'C-14', { sub: 'pctAge', m0: '100', n: 4 })],
    atoms: [P('atoms', 'Th-234', { m0: '60.0', n: 3, worked: true }), P('atoms', 'I-131', { m0: '32.0', n: 3 })],
    /* atoms and moles as the amount, other units, atoms to grams, the daughter formed */
    more: [P('hl', 'Po-216', { q: 'atoms', m0: '1024', n: 5, conv: CONV.s, worked: true }),
           P('fromAtoms', 'Kr-85', { sub: 'left', ac: '5.00', ae: 20, n: 3 }),
           P('fromAtoms', 'Sr-89', { sub: 'orig', ac: '5.00', ae: 21, n: 2 }),
           P('daughter', 'P-32', { q: 'mol', m0: '2.50', n: 2 })],
    mistake: [P('left', 'Ra-226', { m0: '600', n: 3 }), P('time', 'Y-90', { m0: '80.0', n: 3 })]
  };
  function lessonKeys() {
    var k = {};
    k[LESSON.decay] = 1; k[LESSON.watch.key] = 1; k[LESSON.draw.key] = 1; k[LESSON.draw2.key] = 1;
    ['graphs', 'left', 'orig', 'time', 'hl', 'frac', 'atoms', 'more', 'mistake'].forEach(function (g) { LESSON[g].forEach(function (p) { k[p.key] = 1; }); });
    QUIZ_USES.forEach(function (x) { k[x] = 1; });
    return k;
  }
  var QUIZ_USES = ['Rn-220', 'Sr-89', 'Kr-85'];

  /* isotopes for the graded set: a half-life in seconds to years, under 100 000 years */
  function pool() {
    var no = lessonKeys();
    return Nuc.LIST.filter(function (n) { return n.hl != null && !no[n.key] && n.unit !== 'us' && +HL.hl(n.key).v < 1e5; }).map(function (n) { return n.key; });
  }
  var MASSES = ['10.0', '12.0', '16.0', '20.0', '24.0', '32.0', '40.0', '48.0', '60.0', '64.0', '80.0', '96.0', '120', '160', '200', '240', '400', '600', '800'];
  var ATOMS = ['256', '512', '1024', '2048', '4096'];
  var MOLES = ['1.00', '2.00', '2.50', '4.00', '5.00', '8.00', '10.0', '12.0', '16.0'];
  var COEF = ['1.00', '2.00', '2.50', '3.00', '4.00', '5.00', '6.00', '8.00'];
  /* an end amount students can read: exact to 3 significant figures */
  function clean(m0, n) { var e = +m0 / Math.pow(2, n); return Math.abs(+HL.sig(e, 3) - e) < 1e-9 * e; }

  var COUNT = 13;
  var PLAN = ['graph', 'graphPct', 'left', 'leftQ', 'orig', 'time', 'timeQ', 'hl', 'hlConv', 'pct', 'fromAtoms', 'daughter'];
  function set(seed) {
    var rand = UI.rng(UI.hash('hl-set:' + seed));
    var keys = UI.shuffle(pool(), rand);
    var pick = function (a) { return a[Math.floor(rand() * a.length)]; };
    function amountFor(n, needClean, q) {
      var list = q === 'atoms' ? ATOMS : q === 'mol' ? MOLES : MASSES;
      return pick(list.filter(function (m) { return !needClean || clean(m, n); }));
    }
    function take(test) { for (var i = 0; i < keys.length; i++) if (!test || test(keys[i])) return keys.splice(i, 1)[0]; return keys.shift(); }
    var out = PLAN.map(function (kind) {
      var n = 2 + Math.floor(rand() * 4), q = rand() < 0.5 ? 'atoms' : 'mol';
      if (kind === 'hlConv') {
        var key = take(function (k) { return !!CONV[Nuc.get(k).unit]; });
        return P('hl', key, { m0: amountFor(n, true), n: n, conv: CONV[Nuc.get(key).unit] });
      }
      var key2 = take();
      if (kind === 'graph') return P('graph', key2, { m0: pick(['40.0', '60.0', '80.0', '100', '120', '200', '400', '600', '800']) });
      if (kind === 'graphPct') return P('graph', key2, { m0: '100', pct: true });
      if (kind === 'left') return P('left', key2, { m0: amountFor(n, false), n: n });
      if (kind === 'leftQ') return P('left', key2, { q: q, m0: amountFor(n, q === 'atoms', q), n: n });
      if (kind === 'orig') { var m = amountFor(n, true); return P('orig', key2, { end: HL.mass(+m / Math.pow(2, n)), n: n }); }
      if (kind === 'time') { if (rand() < 0.3) n = 6; return P('time', key2, { m0: amountFor(n, true), n: n }); }
      if (kind === 'timeQ') return P('time', key2, { q: q, m0: amountFor(n, true, q), n: n });
      if (kind === 'hl') return P('hl', key2, { m0: amountFor(n, true), n: n });
      if (kind === 'fromAtoms') {
        /* atoms chosen so the grams come out between about 0.05 g and 50 g */
        var A = Nuc.get(key2).A, target = Math.pow(10, -1.3 + 3 * rand()), e = Math.round(Math.log10(target / A * HL.AVOGADRO));
        return P('fromAtoms', key2, { sub: rand() < 0.5 ? 'left' : 'orig', ac: pick(COEF), ae: e, n: n });
      }
      if (kind === 'daughter') return P('daughter', key2, { q: 'mol', m0: amountFor(n, true, 'mol'), n: n });
      var sub = pick(['pctLeft', 'fracLeft', 'fracDecayed', 'pctDecayed', 'pctAge']);
      return P('pct', key2, { sub: sub, m0: sub === 'fracDecayed' ? amountFor(n, true) : '100', n: n });
    });
    var order;
    do { order = UI.shuffle(out, rand); } while (order[0].kind !== 'left' && order[0].kind !== 'graph');
    var a = keys.shift(), an = 2 + Math.floor(rand() * 3);
    order.push(P('atoms', a, { m0: amountFor(an, false), n: an }));
    order.forEach(function (p, i) { p.id = 'p' + (i + 1); });
    return order;
  }

  /* ------------------------------------------------------------- words */
  function nm(p) { return Nuc.get(p.key).name; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function hlText(p) { return p.h.s + ' ' + HL.unitWord(p.h.unit, p.h.v); }
  function timeText(p) { return p.time + ' ' + HL.unitWord(p.h.unit, +p.time); }
  var UNIT = { g: 'g', atoms: 'atoms', mol: 'mol' }, WORD = { g: 'grams', atoms: 'atoms', mol: 'moles' };
  function amt(p, x) { return x + ' ' + UNIT[p.q || 'g']; }
  function isAre(p) { return p.q === 'atoms' ? ' are' : ' is'; }
  function sciText(c, e) { return c + ' × 10' + Nuc.sup(e); }
  function convAsk(p) { return p.conv ? ', in ' + p.conv.word : ''; }
  function prompt(p) {
    var n = nm(p), H = hlText(p), W = WORD[p.q || 'g'];
    switch (p.kind) {
      case 'graph': return 'The graph shows a sample of ' + n + ' decaying. What is the half-life of ' + n + '?';
      case 'left': return cap(n) + ' has a half-life of ' + H + '. A sample holds ' + amt(p, p.m0) + '. How many ' + W + ' are left after ' + timeText(p) + '?';
      case 'orig': return cap(n) + ' has a half-life of ' + H + '. After ' + timeText(p) + ', ' + amt(p, p.end) + ' of it' + isAre(p) + ' left. How many ' + W + ' were there at the start?';
      case 'time': return cap(n) + ' has a half-life of ' + H + '. How long does it take ' + amt(p, p.m0) + ' of it to decay until ' + amt(p, p.end) + isAre(p) + ' left' + convAsk(p) + '?';
      case 'hl': return 'A sample of ' + amt(p, p.m0) + ' of ' + n + ' decays until ' + amt(p, p.end) + isAre(p) + ' left, in ' + timeText(p) + '. What is the half-life of ' + n + convAsk(p) + '?';
      case 'atoms': return cap(n) + ' has a half-life of ' + H + '. A sample starts with ' + p.m0 + ' g. How many grams are left after ' + timeText(p) + '?';
      case 'fromAtoms': return p.sub === 'left'
        ? cap(n) + ' has a half-life of ' + H + '. A container holds ' + sciText(p.ac, p.ae) + ' atoms of ' + n + '. How many grams of it are left after ' + timeText(p) + '?'
        : cap(n) + ' has a half-life of ' + H + '. A lab needs ' + sciText(p.ac, p.ae) + ' atoms of ' + n + ' when it arrives, and shipping takes ' + timeText(p) + '. How many grams must be shipped?';
      case 'daughter': var d = Nuc.daughter(Nuc.get(p.key));
        return cap(n) + ' (half-life ' + H + ') gives off ' + (Nuc.get(p.key).mode === 'a' ? 'an alpha' : 'a beta') + ' particle and becomes ' + Nuc.el(d.Z).name + '-' + d.A + '. A sample starts with ' + amt(p, p.m0) + ' of ' + n + '. How many grams of ' + Nuc.el(d.Z).name + '-' + d.A + ' have formed after ' + timeText(p) + '?';
    }
    if (p.sub === 'pctLeft') return cap(n) + ' has a half-life of ' + H + '. What percent of a sample is left after ' + timeText(p) + '?';
    if (p.sub === 'fracLeft') return cap(n) + ' has a half-life of ' + H + '. What fraction of a sample is left after ' + timeText(p) + '?';
    if (p.sub === 'pctDecayed') return cap(n) + ' has a half-life of ' + H + '. What percent of a sample has decayed after ' + timeText(p) + '?';
    if (p.sub === 'pctAge') return 'A sample has ' + p.end + '% of its original ' + n + ' left. ' + cap(n) + ' has a half-life of ' + H + '. How old is the sample?';
    return 'A ' + p.m0 + ' g sample of ' + n + ' decays until ' + p.end + ' g is left. What fraction of the sample has decayed?';
  }

  /* what the answer box asks, and the right answer */
  function nice(v) { return String(+v.toPrecision(6)); }
  function want(p) {
    var n = p.n, U = UNIT[p.q || 'g'], f = p.conv ? p.conv.f : 1, tu = p.conv ? p.conv.u : HL.unitShort(p.h.unit);
    var what = { g: 'Mass', atoms: 'Atoms', mol: 'Moles' }[p.q || 'g'];
    switch (p.kind) {
      case 'graph': return { label: 'Half-life', unit: HL.unitShort(p.h.unit), v: p.h.v, text: p.h.s };
      case 'left': case 'atoms': return { label: what + ' left', unit: U, v: +p.m0 / Math.pow(2, n), text: qty(+p.m0 / Math.pow(2, n), p.q) };
      case 'orig': return { label: what + ' at the start', unit: U, v: +p.m0, text: p.m0 };
      case 'time': return { label: 'Time', unit: tu, v: +p.time * f, text: f === 1 ? p.time : nice(+p.time * f) };
      case 'hl': return { label: 'Half-life', unit: tu, v: p.h.v * f, text: f === 1 ? p.h.s : nice(p.h.v * f) };
      case 'fromAtoms': return want(p.inner);
      case 'daughter': var dec = +p.m0 - +p.m0 / Math.pow(2, n); return { label: 'Moles decayed', unit: 'mol', v: dec, text: HL.mass(dec) };
    }
    var left = 100 / Math.pow(2, n), den = Math.pow(2, n);
    if (p.sub === 'pctLeft') return { label: 'Percent left', unit: '%', v: left, text: HL.mass(left) };
    if (p.sub === 'fracLeft') return { label: 'Fraction left', unit: '', v: 1 / den, text: '1/' + den, frac: true };
    if (p.sub === 'pctDecayed') return { label: 'Percent decayed', unit: '%', v: 100 - left, text: HL.mass(100 - left) };
    if (p.sub === 'pctAge') return { label: 'Age', unit: HL.unitShort(p.h.unit), v: +p.time, text: p.time };
    return { label: 'Fraction decayed', unit: '', v: (den - 1) / den, text: (den - 1) + '/' + den, frac: true };
  }
  /* the answer a student's own count of half-lives would give (so a wrong count is not charged twice) */
  function wantFor(p, n) {
    var f = p.conv ? p.conv.f : 1;
    switch (p.kind) {
      case 'left': case 'atoms': return +p.m0 / Math.pow(2, n);
      case 'orig': return +p.end * Math.pow(2, n);
      case 'time': return n * p.h.v * f;
      case 'hl': return +p.time / n * f;
      case 'daughter': return +p.m0 - +p.m0 / Math.pow(2, n);
    }
    if (p.kind === 'pct') {
      var left = 100 / Math.pow(2, n);
      return { pctLeft: left, fracLeft: left / 100, pctDecayed: 100 - left, pctAge: n * p.h.v }[p.sub] || 1 - 1 / Math.pow(2, n);
    }
    return null;
  }
  /* the daughter formed: moles decayed × the daughter's mass number (g/mol) */
  function daughterOf(p) { var d = Nuc.daughter(Nuc.get(p.key)); return { d: d, A: d.A, g: want(p).v * d.A }; }

  function chainText(p) {
    var pct = p.kind === 'pct' && p.sub !== 'fracDecayed', out = [];
    for (var i = 0; i <= p.n; i++) out.push(pct ? HL.mass(+p.m0 / Math.pow(2, i)) + '%' : amt(p, qty(+p.m0 / Math.pow(2, i), p.q)));
    return out.join(' → ');
  }
  function explain(p) {
    var w = want(p), H = hlText(p), u = ' ' + HL.unitWord(p.h.unit, 2);
    var halves = p.n + ' half-li' + (p.n === 1 ? 'fe' : 'ves');
    var conv = p.conv ? ' In ' + p.conv.word + ': × ' + p.conv.f + ' = ' + w.text + ' ' + p.conv.u + '.' : '';
    switch (p.kind) {
      case 'graph': return 'Start at ' + p.m0 + (p.pct ? '%' : ' g') + '; half of it is ' + HL.mass(+p.m0 / 2) + (p.pct ? '%' : ' g') + '. Across to the curve, then down to the time axis: about ' + p.h.s + u + '.';
      case 'left': case 'atoms': return p.time + ' ÷ ' + p.h.s + ' = ' + halves + ', so ' + p.n + ' arrows: ' + chainText(p) + '. ' + amt(p, w.text) + isAre(p) + ' left.';
      case 'orig': return p.time + ' ÷ ' + p.h.s + ' = ' + halves + '. Going back in time, double for each arrow: ' + chainText(p).split(' → ').reverse().join(' ← ') + '. The sample started with ' + amt(p, p.m0) + '.';
      case 'time': return 'Halve until ' + amt(p, p.end) + isAre(p) + ' left: ' + chainText(p) + '. That is ' + p.n + ' arrows, ' + halves + ': ' + p.n + ' × ' + H + ' = ' + p.time + u + '.' + conv;
      case 'hl': return 'Halve until ' + amt(p, p.end) + isAre(p) + ' left: ' + chainText(p) + '. That is ' + p.n + ' arrows, ' + halves + ': ' + p.time + ' ÷ ' + p.n + ' = ' + p.h.s + u + '.' + conv;
      case 'fromAtoms': return sciText(p.ac, p.ae) + ' atoms ÷ 6.02 × 10²³ atoms/mol × ' + Nuc.get(p.key).A + ' g/mol = ' + HL.sig(p.g, 3) + ' g. Then the arrows: ' + explain(p.inner);
      case 'daughter': var D = daughterOf(p);
        return chainText(p) + ': ' + halves + '. Decayed: ' + p.m0 + ' − ' + HL.mass(+p.m0 / Math.pow(2, p.n)) + ' = ' + w.text + ' mol, and every atom that decayed became ' + Nuc.el(D.d.Z).name + '-' + D.A +
          ': ' + w.text + ' mol × ' + D.A + ' g/mol = ' + HL.mass(D.g) + ' g.';
    }
    var left = 100 / Math.pow(2, p.n);
    if (p.sub === 'fracDecayed') return chainText(p) + ': ' + halves + '. ' + HL.halves(p.n) + ' is left, so ' + w.text + ' has decayed.';
    if (p.sub === 'fracLeft') return p.time + ' ÷ ' + p.h.s + ' = ' + halves + ': ' + HL.halves(p.n) + ' is left.';
    if (p.sub === 'pctAge') return 'Halve 100% until ' + p.end + '% is left: ' + chainText(p) + '. That is ' + halves + ': ' + p.n + ' × ' + H + ' = ' + p.time + u + '.';
    return p.time + ' ÷ ' + p.h.s + ' = ' + halves + ': ' + chainText(p) + '. ' + HL.mass(left) + '% is left' + (p.sub === 'pctDecayed' ? ', so 100% − ' + HL.mass(left) + '% = ' + w.text + '% has decayed.' : '.');
  }

  /* --------------------------------------------------------- checkpoint 1 */
  function Q(id, stem, fig, rows, why) {
    return { id: id, stem: stem, fig: fig, choices: rows.map(function (r) { return r[0]; }), wrong: rows.map(function (r) { return r[1]; }), right: 0, why: why };
  }
  function poolA() {
    var rn = P('graph', 'Rn-220', { m0: '80.0' }), sr = HL.hl('Sr-89'), kr = P('graph', 'Kr-85', { m0: '100', pct: true });
    return {
      core: [
        Q('c-two', 'A radioactive sample goes through two half-lives. What fraction of it is left?', { dots: 2 }, [
          ['1/4', null],
          ['None of it', 'Half and then half again is not the whole: the second half-life halves what is LEFT. 1/2 × 1/2 = 1/4.'],
          ['1/2', 'That is after one half-life. Two arrows: halve twice.'],
          ['1/3', 'Each half-life halves what is left: 1/2 × 1/2, not one part in three.']
        ], 'One arrow halves it, the next halves it again: 1/2 × 1/2 = 1/4 is left.'),
        Q('c-graph', 'What is the half-life of radon-220, from this graph?', { graph: rn }, [
          [rn.h.s + ' seconds', null],
          [HL.mass(2 * rn.h.v) + ' seconds', 'That is where a quarter is left: two half-lives. Read where HALF of ' + rn.m0 + ' g is left.'],
          [HL.mass(rn.h.v / 2) + ' seconds', 'At that time more than half is still left. Read where the curve reaches ' + HL.mass(+rn.m0 / 2) + ' g.'],
          [HL.mass(rn.h.v * 3) + ' seconds', 'That is three half-lives. Start at ' + rn.m0 + ' g, halve it once, across to the curve and down.']
        ], 'Half of ' + rn.m0 + ' g is ' + HL.mass(+rn.m0 / 2) + ' g. Across to the curve and down: about ' + rn.h.s + ' seconds.')
      ],
      more: [
        Q('c-same', 'The first half-life of a strontium-89 sample takes ' + sr.s + ' days. How long does the second half-life take?', { graph: P('graph', 'Sr-89', { m0: '40.0' }), brackets: 1 }, [
          [sr.s + ' days', null],
          [HL.mass(sr.v * 2) + ' days', 'That is how long two half-lives take in all. Each one is the same length.'],
          [HL.mass(sr.v / 2) + ' days', 'Less is left, but it still takes the same time to halve: every half-life is the same length.'],
          ['Longer than ' + sr.s + ' days, because less is left', 'Every half-life is the same length, however much is left.']
        ], 'Every half-life is the same length: ' + sr.s + ' days again.'),
        Q('c-zero', 'You start with 64.0 g. How much is left after 6 half-lives?', { chain: ['64.0', '32.0', '?', '?', '?', '?', '?'] }, [
          ['1.00 g', null],
          ['0 g', 'Halving never reaches zero: there is always half of what was there.'],
          ['10.7 g', 'That is 64.0 ÷ 6. Halve 6 times instead: one halving per arrow.'],
          ['2.00 g', 'Count the arrows: 6 halvings. 64 → 32 → 16 → 8 → 4 → 2 → 1.']
        ], '64.0 → 32.0 → 16.0 → 8.00 → 4.00 → 2.00 → 1.00 g: six arrows.'),
        Q('c-pct', 'From this graph of krypton-85, what percent is left after two half-lives?', { graph: kr }, [
          ['25%', null],
          ['0%', 'Halving twice leaves a quarter: 100% → 50% → 25%.'],
          ['50%', 'That is after one half-life.'],
          ['75%', 'That is the part that has decayed after two half-lives. What is LEFT is 25%.']
        ], '100% → 50% → 25%: a quarter is left after two half-lives.'),
        Q('c-random', 'A sample is drawn as 64 dots, each 1.00 g of radioactive atoms. After one half-life, which dots have decayed?', { dots: 1 }, [
          ['32 of them, but which ones is random', null],
          ['The 32 that were made first', 'Atoms do not decay in order. Which ones decay is random; how many is not.'],
          ['All of them, a little each', 'An atom either decays or it does not: 32 of the 64 dots have changed.'],
          ['None yet: they all decay at the end', 'Half of them have decayed after one half-life.']
        ], 'Half of them decay in one half-life. Which ones is random; how many is not.')
      ]
    };
  }
  function quiz(seed) {
    var rand = UI.rng(UI.hash('hl-quiz:' + seed));
    var p = poolA();
    var list = UI.shuffle(p.core.concat(UI.shuffle(p.more, rand).slice(0, 2)), rand);
    return list.map(function (q) {
      var order = UI.shuffle(q.choices.map(function (c, i) { return i; }), rand);
      var o = {};
      Object.keys(q).forEach(function (k) { o[k] = q[k]; });
      o.choices = order.map(function (i) { return q.choices[i]; });
      o.wrong = order.map(function (i) { return q.wrong[i]; });
      o.right = order.indexOf(0);
      return o;
    });
  }

  return { LESSON: LESSON, QUIZ_USES: QUIZ_USES, COUNT: COUNT, QUIZ: 4, P: P, set: set, quiz: quiz, poolA: poolA, pool: pool, lessonKeys: lessonKeys,
           CONV: CONV, qty: qty, amt: amt, sciText: sciText, daughterOf: daughterOf, prompt: prompt, want: want, wantFor: wantFor, explain: explain, chainText: chainText, hlText: hlText, timeText: timeText, clean: clean };
})();
