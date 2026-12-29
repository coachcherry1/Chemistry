/* judge.js: reads what a student typed and says what is wrong with it.
 *
 *   Judge.formula(ion, typed, charge, plain)   the atoms, and the charge tapped
 *   Judge.name(ion, typed, plain)
 * Both return { kind, code, line }:
 *   kind  right | wrong | back (not an answer yet: sent back, never counted)
 *   code  what went wrong, kept for the results (see WHAT)
 *   line  what the student reads: the slip and the next move, never the answer
 * plain is the graded quiz: no other ion is named and no formula is shown,
 * since that would answer another question of the same quiz.
 */
var Judge = (function () {
  'use strict';

  var WHAT = { o: 'number of O', q: 'charge', b: 'number of O and charge', a: 'atoms', c: 'atoms and charge', e: 'ending of the name', n: 'name', x: 'did not know' };
  var SYMBOLS = ' H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og ';
  var MINE = { H: 1, C: 1, N: 1, O: 1, S: 1, P: 1, Cl: 1, Br: 1, Mn: 1, Cr: 1 };
  var CHLORINE = { hypochlorite: 'hypo- means under: the fewest O of chlorine’s four.', chlorite: '-ite is one O fewer than -ate.', chlorate: '-ate is one O more than -ite.', perchlorate: 'per- goes with the most O of chlorine’s four.' };

  function back(code, line) { return { kind: 'back', code: code, line: line }; }
  function wrong(code, line) { return { kind: 'wrong', code: code, line: line }; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* SO₄ or ' SO4 ' or (SO4) -> SO4 */
  function clean(s) {
    s = String(s || '').replace(/[₀-₉]/g, function (d) { return String(d.charCodeAt(0) - 0x2080); }).replace(/\s+/g, '');
    return s.replace(/^[(\[](.*)[)\]]$/, '$1');
  }
  function parse(s) {
    var out = [], re = /([A-Z][a-z]?)(\d*)/y, m;
    re.lastIndex = 0;
    while (re.lastIndex < s.length) {
      var at = re.lastIndex;
      m = re.exec(s);
      if (!m) return null;
      if (SYMBOLS.indexOf(' ' + m[1] + ' ') < 0) return null;
      out.push(m[1]);
      if (re.lastIndex === at) return null;
    }
    return out.length ? out : null;
  }
  function same(a, b) { var k = Object.keys(a); return k.length === Object.keys(b).length && k.every(function (e) { return a[e] === b[e]; }); }
  /* the same atoms apart from the number of O */
  function sameButO(a, b) {
    var x = {}, y = {};
    Object.keys(a).forEach(function (e) { if (e !== 'O') x[e] = a[e]; });
    Object.keys(b).forEach(function (e) { if (e !== 'O') y[e] = b[e]; });
    return Object.keys(x).length > 0 && same(x, y) && !!a.O && !!b.O;
  }

  function formula(T, typed, q, plain) {
    var s = clean(typed);
    if (!s) return back('empty', 'Type the atoms first.');
    if (/[+\-−⁺⁻^]/.test(s)) return back('sign', 'Type only the atoms in the box. Choose the charge with the buttons.');
    if (/[^A-Za-z0-9]/.test(s)) return back('form', 'Type only letters and numbers, like NaCl.');
    if (/0/.test(s)) return back('zero', 'That is a zero. Oxygen is the letter O.');
    var els = parse(s);
    if (!els || els.some(function (e) { return !MINE[e] && e.length === 2 && MINE[e.charAt(0)] && MINE[e.charAt(1).toUpperCase()]; })) {
      return back('caps', 'Check your capitals. Every element symbol starts with a capital letter, and a second letter is small.');
    }
    if (q == null) return back('charge', 'Now choose the charge.');
    var c = Ions.count(s), U = Ions.byAtoms[s] || null, qOk = q === T.q;
    if (U === T) return qOk ? { kind: 'right' } : wrong('q', 'The atoms are right. The charge is not.' + (plain ? '' : ' ' + T.qh));
    if (same(c, T.count)) return back('order', 'Those are the right atoms. Write them in the usual order.');

    var tail = qOk ? 'The charge is right.' : 'The charge is not right either.';
    if (sameButO(c, T.count)) {
      var code = qOk ? 'o' : 'b';
      if (plain) return wrong(code, (T.set === 3 ? 'The number of O is not right. ' : 'The number of O is not right. What do the start and the ending of the name tell you? ') + tail);
      if (U) return wrong(code, Ions.sub(s) + ' is ' + U.n + '. ' + (T.fam === 'Cl' ? CHLORINE[T.n] : T.set === 2 ? '-ite is one O fewer than -ate.' : '-ate is one O more than -ite.') + ' ' + tail);
      return wrong(code, (T.fam === 'Cr2' || T.set === 3 ? 'The number of O is not right. ' : 'No ion on the list is ' + Ions.sub(s) + '. ') + T.ah + ' ' + tail);
    }
    var ca = qOk ? 'a' : 'c';
    if (plain) return wrong(ca, 'Those are not the atoms in ' + T.n + '. ' + tail);
    /* one element alone: sulfide for sulfite */
    if (els.length === 1 && s === els[0]) {
      var ide = Object.keys(Ions.IDES).filter(function (n) { return Ions.IDES[n][0] === els[0]; })[0];
      if (T.n === 'peroxide' && els[0] === 'O') return wrong(ca, 'One O is oxide. ' + T.ah);
      return wrong(ca, cap(Ions.ELEMENT[els[0]]) + ' alone' + (ide ? ' is ' + ide : '') + '. ' + T.ah);
    }
    if (T.n === 'ammonium' && s === 'NH3') return wrong(ca, 'NH₃ is ammonia, a molecule. ' + T.ah);
    if (U) return wrong(ca, Ions.sub(s) + ' is ' + U.n + '. ' + T.ah);
    if (T.el && T.set < 3 && !c[T.el]) return wrong(ca, cap(T.n) + ' has ' + Ions.ELEMENT[T.el] + ', ' + T.el + ', in it. ' + T.ah);
    return wrong(ca, 'Those are not the atoms in ' + T.n + '. ' + T.ah);
  }

  /* how many letters must change (a swap of two neighbours is one) */
  function dist(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) d[i][j] = i ? 0 : j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function word(s) {
    s = String(s || '').toLowerCase().replace(/[^a-z]+/g, ' ').trim().replace(/ ions?$/, '').replace(/ /g, '');
    return s.replace(/sulph/g, 'sulf').replace(/aluminium/, 'aluminum');
  }
  function ending(w) { var m = /(ate|ite|ide)$/.exec(w); return m ? m[1] : null; }
  function prefix(w) { var m = /^(hypo|per|di|bi)/.exec(w); return m ? m[1] : ''; }

  function name(T, typed, plain) {
    var w = word(typed);
    if (!w) return back('empty', 'Type the name first.');
    if (w === T.n) return { kind: 'right' };
    var U = Ions.byName[w] || null;
    var e = ending(w), te = ending(T.n), body = function (x) { return x.replace(/(ate|ite|ide)$/, ''); };
    var close = dist(w, T.n) <= (T.n.length > 7 ? 2 : 1);

    if (U && sameButO(U.count, T.count)) {
      if (plain) return wrong('e', 'The element is right. The name does not fit the number of O.');
      var k = U.count.O - T.count.O, many = Math.abs(k) === 1 ? 'one' : Math.abs(k) === 2 ? 'two' : 'three';
      return wrong('e', cap(U.n) + ' has ' + many + ' O ' + (k > 0 ? 'more' : 'fewer') + ' than this one.');
    }
    if (!U && !Ions.IDES[w] && e && te && e !== te && dist(body(w), body(T.n)) <= 1) {
      return wrong('e', 'The start is right. The ending -' + e + ' is not.' + (plain ? '' : ' ' + (T.set < 3 && T.fam !== 'C' && T.fam !== 'Br' ? '-ite is one O fewer than -ate.' : T.nh)));
    }
    var el = Object.keys(Ions.ELEMENT).filter(function (x) { return Ions.ELEMENT[x] === w; })[0];
    if (!U && !el && w !== 'ammonia' && !Ions.IDES[w] && close && prefix(w) === prefix(T.n) && (!e || e === te)) return back('spell', 'Very close. Check your spelling' + (e ? '' : ', the ending most of all') + '.');

    if (plain) return wrong('n', 'That name does not fit these atoms. Read the formula again.');
    var ide = Ions.IDES[w];
    if (ide) return wrong('n', cap(w) + ' is ' + Ions.sub(ide[0]) + Ions.sup(ide[1]) + ', one atom. This ion has more. ' + T.nh);
    if (el) return wrong('n', cap(w) + ' is the element. An ion made of several atoms has its own name. ' + T.nh);
    if (w === 'ammonia') return wrong('n', 'Ammonia is NH₃, a molecule with no charge. This is the ion. Change the ending.');
    if (U && U.el && T.el && U.el !== T.el) return wrong('n', cap(U.n) + ' has ' + Ions.ELEMENT[U.el] + ', ' + U.el + '. This one has ' + T.el + '. ' + T.nh);
    if (U) return wrong('n', cap(U.n) + ' is ' + Ions.pretty(U) + '. ' + T.nh);
    if (T.el && prefix(w) !== prefix(T.n) && dist(body(w).replace(/^(hypo|per|di|bi)/, ''), body(T.n).replace(/^(hypo|per|di)/, '')) <= 1) return wrong('n', 'Part of that is right. ' + (T.fam === 'Cl' ? CHLORINE[T.n] : T.nh));
    return wrong('n', 'That is not its name. ' + T.nh);
  }

  return { formula: formula, name: name, WHAT: WHAT, dist: dist, clean: clean, word: word };
})();
