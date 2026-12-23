/* model.js: the one model of an electron configuration.
 *
 * A species is { Z, q }. Its electrons are a map { '1s': 2, ... } worked out
 * from the periodic table's subshell sequence (the aufbau order); a cation
 * loses electrons from its highest shell first. Everything shown or judged
 * (diagram, answers, accepted forms, the named slips) comes from here.
 *
 * Teacher's rules: 4s is written before 3d (the order of the periodic table);
 * the exceptions to the aufbau order and the f subshells are never used; the
 * words are shell and subshell.
 */
var EC = (function () {
  'use strict';
  var CAP = { s: 2, p: 6, d: 10 };
  var ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s'];
  var EXCEPTIONS = [24, 29, 41, 42, 44, 45, 46, 47];
  var NOBLE = [2, 10, 18, 36, 54];
  var DIG = '⁰¹²³⁴⁵⁶⁷⁸⁹';

  function sup(n) { return String(n).split('').map(function (c) { return DIG[+c]; }).join(''); }
  function charge(q) { return !q ? '' : (Math.abs(q) > 1 ? sup(Math.abs(q)) : '') + (q > 0 ? '⁺' : '⁻'); }
  function label(sp) { return El.get(sp.Z).sym + charge(sp.q); }
  function shellOf(s) { return +s[0]; }
  function cap(s) { return CAP[s[1]]; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

  /* fill n electrons in the periodic table's order */
  function fill(n) {
    var c = {};
    for (var i = 0; n > 0; i++) { var s = ORDER[i], k = Math.min(n, cap(s)); c[s] = k; n -= k; }
    return c;
  }
  /* the filled subshell with the electrons that leave first: highest shell, then d, p, s inside it */
  function outermost(c) {
    var keys = Object.keys(c).filter(function (s) { return c[s] > 0; });
    keys.sort(function (a, b) { return shellOf(b) - shellOf(a) || 'spd'.indexOf(b[1]) - 'spd'.indexOf(a[1]); });
    return keys[0];
  }
  function counts(sp) {
    var q = sp.q || 0;
    if (q <= 0) return fill(sp.Z - q);
    var c = fill(sp.Z);
    for (var i = 0; i < q; i++) { var s = outermost(c); c[s]--; if (!c[s]) delete c[s]; }
    return c;
  }
  function total(c) { return Object.keys(c).reduce(function (t, s) { return t + c[s]; }, 0); }
  function same(a, b) { return ORDER.every(function (s) { return (a[s] || 0) === (b[s] || 0); }) && total(a) === total(b); }
  function inOrder(c) { return ORDER.filter(function (s) { return c[s] > 0; }); }
  function text(c) { return inOrder(c).map(function (s) { return s + sup(c[s]); }).join(' '); }
  /* the biggest noble gas whose electrons are all there, with something left to write */
  function coreOf(c) {
    for (var i = NOBLE.length - 1; i >= 0; i--) {
      var g = fill(NOBLE[i]);
      if (inOrder(g).every(function (s) { return c[s] === g[s]; }) && total(c) > NOBLE[i]) return NOBLE[i];
    }
    return 0;
  }
  function noble(c) {
    var g = coreOf(c);
    if (!g) return text(c);
    var core = fill(g), rest = {};
    inOrder(c).forEach(function (s) { if (!core[s]) rest[s] = c[s]; });
    return '[' + El.get(g).sym + '] ' + text(rest);
  }
  function top(c) { return Math.max.apply(null, inOrder(c).map(shellOf)); }
  function valence(c) { var n = top(c); return inOrder(c).reduce(function (t, s) { return t + (shellOf(s) === n ? c[s] : 0); }, 0); }
  function valenceText(c) { var n = top(c), v = {}; inOrder(c).forEach(function (s) { if (shellOf(s) === n) v[s] = c[s]; }); return text(v); }

  /* ------------------------------------------------------------ reading what was typed
   * parse('1s22s22p4') -> { core, list: [['1s',2],...], counts, rest, over, dup }
   * 'rest' is anything left over that is not a finished subshell. */
  function parse(raw) {
    var s = String(raw || '').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (d) { return DIG.indexOf(d); }).replace(/[\^,]/g, ' ').trim();
    var out = { core: 0, list: [], counts: {}, rest: '', dup: '', open: '' };
    var m = /^\[?\s*(he|ne|ar|kr|xe)\s*\]?\s*/i.exec(s);
    if (m) {
      out.core = El.Z(m[1][0].toUpperCase() + m[1][1].toLowerCase());
      s = s.slice(m[0].length);
      var g = fill(out.core);
      Object.keys(g).forEach(function (k) { out.counts[k] = g[k]; });
    }
    while (s) {
      var t = /^(\d)\s*([spdf])\s*(\d{1,2})(?=\s*(?:\d\s*[spdf]|$)|\s+)\s*/i.exec(s);
      if (!t) break;
      var sub = t[1] + t[2].toLowerCase(), n = +t[3], used = t[0].length;
      /* '1s22' while typing 1s22s2: the last digit starts the next subshell */
      if (t[3].length === 2 && s.length === t[0].length && n > (cap(sub) || 14) && t[3][1] !== '0') { n = +t[3][0]; used = t[0].lastIndexOf(t[3]) + 1; }
      if (out.counts[sub] != null && !out.dup) out.dup = sub;
      out.list.push([sub, n]);
      out.counts[sub] = n;
      s = s.slice(used).trim();
    }
    out.rest = s;
    var o = /^(\d)\s*([spd])$/i.exec(s);
    if (o) out.open = o[1] + o[2].toLowerCase();
    return out;
  }
  function exists(s) { return s[1] !== 'f' && ORDER.concat(['5d', '6p', '6d']).indexOf(s) >= 0; }

  /* ------------------------------------------------------------ judging
   * judge(species, typed, form) -> { ok } or { ok: false, note: true, msg } (not an answer yet: not counted)
   * or { ok: false, msg } (a miss). form: 'full', 'noble' or 'any'. */
  function judge(sp, raw, form) {
    var want = counts(sp), p = parse(raw), name = label(sp), n = total(want), row = El.place(sp.Z).row;
    function note(m) { return { ok: false, note: true, msg: m }; }
    function miss(m) { return { ok: false, msg: m }; }
    if (!p.list.length && !p.core) return note('Type a configuration first, like 1s2 2s2 2p4.');
    if (p.rest) return note('This part is not finished: “' + p.rest + '”. Each subshell needs its shell number, its letter and its number of electrons.');
    if (!p.list.length) {
      if (same(p.counts, want)) return note('[' + El.get(p.core).sym + '] is the right set of electrons. Now write them out, subshell by subshell.');
      return miss('[' + El.get(p.core).sym + '] is ' + p.core + ' electrons. ' + name + ' has ' + n + '.');
    }
    var i, s, k;
    for (i = 0; i < p.list.length; i++) {
      s = p.list[i][0]; k = p.list[i][1];
      if (!exists(s)) return miss('There is no ' + s + ' subshell to fill here. Shell 1 has only s; shell 2 has s and p; d begins in shell 3.');
      if (k > cap(s)) return miss(s + sup(k) + ' is too many: ' + (s[1] === 's' ? 'an s subshell has 1 orbital, so it holds 2.' : s[1] === 'p' ? 'a p subshell has 3 orbitals, so it holds 6.' : 'a d subshell has 5 orbitals, so it holds 10.'));
      if (k < 1) return note('Leave out a subshell that has no electrons.');
    }
    if (p.dup) return miss(p.core && fill(p.core)[p.dup] ? '[' + El.get(p.core).sym + '] already includes ' + p.dup + '. Use the last noble gas that has fewer electrons than ' + name + '.' : p.dup + ' is written twice.');
    if (same(p.counts, want)) {
      for (i = 1; i < p.list.length; i++) {
        if (ORDER.indexOf(p.list[i][0]) < ORDER.indexOf(p.list[i - 1][0])) {
          return note('The electrons are right. Write them in the order of the periodic table: ' + p.list[i][0] + ' comes before ' + p.list[i - 1][0] + '.');
        }
      }
      if (form === 'noble' && !p.core) return note('The electrons are right. Now write the noble gas form: start with the last noble gas in brackets.');
      if (form === 'noble' && p.core !== coreOf(want)) return note('The electrons are right. Use the closest noble gas before ' + name + ', so there is less to write.');
      return { ok: true };
    }
    /* the named slips */
    var got = p.counts, t = total(got), q = sp.q;
    if (q && same(got, fill(sp.Z))) return miss('That is the neutral atom, ' + El.get(sp.Z).sym + '. ' + name + ' has ' + (q > 0 ? 'lost ' : 'gained ') + plural(Math.abs(q), 'electron') + '.');
    if (q && (same(got, counts({ Z: sp.Z, q: -q })) || t === sp.Z + q)) return miss('The charge went the wrong way. ' + (q > 0 ? 'A positive ion has lost' : 'A negative ion has gained') + ' electrons, so ' + name + ' has ' + n + '.');
    if (q > 0 && t === n && same(got, fill(n))) return miss('Right number of electrons, wrong ones removed. Start from the neutral atom and take electrons from the highest shell first: ' + outermost(fill(sp.Z)) + ' before ' + (shellOf(outermost(fill(sp.Z))) - 1) + 'd.');
    var up = {}; Object.keys(want).forEach(function (x) { up[x[1] === 'd' ? (shellOf(x) + 1) + 'd' : x] = want[x]; });
    if (Object.keys(got).length === Object.keys(up).length && Object.keys(up).every(function (x) { return got[x] === up[x]; })) {
      return miss('Check the d subshell. In the d block the shell number is one less than the row: row ' + row + ' is ' + (row - 1) + 'd.');
    }
    /* the first subshell that is missing or not full; for a missing d subshell, say where it is on the table */
    var gap = inOrder(want).filter(function (x) { return (got[x] || 0) < want[x]; })[0];
    var d = gap && gap[1] === 'd' && !got[gap] ? gap : '';
    if (d) {
      if (got[(shellOf(d) + 1) + 'd']) return miss('Check the d subshell. In the d block the shell number is one less than the row: row ' + (shellOf(d) + 1) + ' is ' + d + '.');
      return miss(d + ' is missing. ' + (q > 0 ? 'The atom has ' + d + ' electrons, and they are still there in ' + name + '.' : 'After ' + (shellOf(d) + 1) + 's the periodic table crosses the d block before the p block.'));
    }
    var ord = inOrder(want), last = q > 0 ? null : ord[ord.length - 1];
    for (i = 0; i < ord.length; i++) {
      s = ord[i];
      if (!got[s] && s !== last) return miss(p.core && ORDER.indexOf(s) < ORDER.indexOf(p.list[0][0]) ? s + ' is missing: it is not in [' + El.get(p.core).sym + ']. Use the closest noble gas before ' + name + '.' : s + ' is missing. Read across the periodic table again from H.');
      if ((got[s] || 0) < want[s] && s !== last && !(q > 0 && s[1] === 'd')) return miss(s + ' is not full yet. It holds ' + want[s] + ' before the next subshell starts.');
    }
    if (t !== n) return miss('You have placed ' + plural(t, 'electron') + '. ' + name + ' has ' + n + (q ? ' (' + sp.Z + (q > 0 ? ' − ' : ' + ') + Math.abs(q) + ')' : ', the same as its atomic number') + '.');
    return miss('The total is right, but not the subshells. Read across the periodic table again from H.');
  }

  /* one line that explains a species */
  function explain(sp) {
    var c = counts(sp), a = fill(sp.Z), sym = El.get(sp.Z).sym, nm = label(sp);
    if (!sp.q) return nm + ' has ' + sp.Z + ' electrons: ' + text(c) + (coreOf(c) ? ', or ' + noble(c) : '') + '.';
    if (sp.q < 0) return sym + ' gains ' + plural(-sp.q, 'electron') + ' and keeps filling: ' + text(c) + ', the same as ' + El.get(total(c)).sym + '.';
    var gone = inOrder(a).filter(function (s) { return (c[s] || 0) < a[s]; })
      .sort(function (x, y) { return shellOf(y) - shellOf(x) || 'spd'.indexOf(y[1]) - 'spd'.indexOf(x[1]); })
      .map(function (s) { return plural(a[s] - (c[s] || 0), 'electron') + ' from ' + s; });
    return sym + ' is ' + noble(a) + '. The highest shell loses first: ' + gone.join(', then ') + '. That leaves ' + (NOBLE.indexOf(total(c)) >= 0 && same(c, fill(total(c))) ? text(c) + ', the same as ' + El.get(total(c)).sym : noble(c)) + '.';
  }

  return { ORDER: ORDER, EXCEPTIONS: EXCEPTIONS, NOBLE: NOBLE, CAP: CAP, sup: sup, charge: charge, label: label, fill: fill, counts: counts, total: total,
           same: same, text: text, noble: noble, coreOf: coreOf, inOrder: inOrder, outermost: outermost, top: top, valence: valence, valenceText: valenceText,
           parse: parse, judge: judge, explain: explain, shellOf: shellOf, cap: cap, plural: plural };
})();
