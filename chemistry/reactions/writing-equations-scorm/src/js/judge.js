/* judge.js: reads the formulas a student typed and says what is wrong.
 *
 *   Judge.formula(f, typed, ctx)   one formula against the one that is wanted
 *   Judge.side / Judge.equation(s, L, R, tries)   all the boxes of an equation
 *   Judge.numbers(rx, coefs, tries)   the numbers in front
 *
 * kind: right | wrong | back (not an answer yet: sent back, never counted).
 * line: the slip and the next move, never the answer. tries: misses so far; a
 * second miss on the same step gets a more direct line (the charges, say).
 * code: the slip, kept for the results (see WHAT).
 */
var Judge = (function () {
  'use strict';

  var WHAT = { pair: 'an element that comes in pairs', single: 'an element that does not come in pairs', carry: 'the pair carried into a compound', charge: 'charges that do not cancel', roman: 'the Roman numeral',
    lowest: 'a formula not in lowest whole numbers', paren: 'parentheses', ion: 'a polyatomic ion', prefix: 'a prefix', given: 'a formula given in the sentence', symbol: 'a wrong symbol', side: 'the side of the arrow',
    oxygen: 'the oxygen that burning uses', missing: 'a missing substance', extra: 'an extra substance', off: 'the atoms did not match', multiple: 'not the lowest whole numbers', shown: 'shown' };
  var PAIRS = ['H', 'N', 'O', 'F', 'Cl', 'Br', 'I'];
  var IDE = { O: ['oxide', -2], S: ['sulfide', -2], N: ['nitride', -3], F: ['fluoride', -1], Cl: ['chloride', -1], Br: ['bromide', -1], I: ['iodide', -1] };
  var ROMAN = { I: 1, II: 2, III: 3, IV: 4 };
  var METAL = { Li: 'lithium', Na: 'sodium', K: 'potassium', Mg: 'magnesium', Ca: 'calcium', Ba: 'barium', Al: 'aluminum', Zn: 'zinc', Ag: 'silver', Cr: 'chromium', Cu: 'copper', Fe: 'iron', Pb: 'lead', H: 'hydrogen' };

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function back(code, line) { return { kind: 'back', code: code, line: line }; }
  function wrong(code, line) { return { kind: 'wrong', code: code, line: line }; }
  function same(a, b) { var k = Object.keys(a); return k.length === Object.keys(b).length && k.every(function (e) { return a[e] === b[e]; }); }
  function pretty(f) { return Chem.pretty(f); }
  function charge(q) { return Math.abs(q) + (q > 0 ? '+' : '−'); }

  /* 'Mg(NO₃)₂ (aq)' -> 'Mg(NO3)2' */
  function clean(s) {
    return String(s || '').replace(/[₀-₉]/g, function (d) { return String(d.charCodeAt(0) - 0x2080); }).replace(/\s+/g, '').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\((s|l|g|aq)\)$/, '');
  }
  /* why it cannot be read as a formula, or null */
  function unreadable(s) {
    if (/^[1-9]/.test(s)) return back('number', 'Formulas first. The numbers in front come in step 2.');
    if (/[+\-−⁺⁻^]/.test(s)) return back('sign', 'Leave the charges out. A formula shows only atoms.');
    if (/(^|[^\d])0/.test(s)) return back('zero', 'That is a zero. Oxygen is the letter O.');
    if (/[^A-Za-z0-9()]/.test(s)) return back('form', 'Use only letters, numbers and parentheses.');
    var ok; try { ok = Chem.parse(s); } catch (e) { ok = null; }
    if (!ok && (s.split('(').length !== s.split(')').length)) return back('form', 'One of the parentheses is missing.');
    if (!ok || !Object.keys(ok).every(Rx.known)) return back('caps', 'Check your capitals. Every symbol starts with a capital letter, and a second letter is small.');
    return null;
  }
  /* the same formula written another way that a teacher would accept */
  function normal(s) { return s.replace(/^HOH$|^H\(OH\)$/, 'H2O').replace(/([A-Za-z\d)]|^)1(?!\d)/g, '$1').replace(/\(([A-Za-z\d]+)\)(?!\d)/g, function (m, x) { return x; }); }

  /* two ions and how many of each: Mg(NO3)2 -> { a, na, b, nb, qa, qb }; null when it is not that */
  function salt(f) {
    var u = Units.split(f);
    if (!u || u.length !== 2) return null;
    var A = u[0], B = u[1], qb = B.ion ? B.ion.q : IDE[B.f] ? IDE[B.f][1] : null;
    if (!(A.ion ? A.f === 'NH4' : METAL[A.f]) || qb == null || (A.f === 'H' && !B.ion && !/^(F|Cl|Br|I)$/.test(B.f))) return null;
    return { a: A.f, na: A.n, b: B.f, nb: B.n, qb: qb, qa: -qb * B.n / A.n, ion: B.ion, bn: B.ion ? B.ion.n : IDE[B.f][0], an: A.ion ? A.ion.n : METAL[A.f] };
  }

  /* typed is a clean, readable formula that is not the one wanted */
  function slip(f, t, ctx) {
    var name = ctx.name, tries = ctx.tries || 0, want = Chem.parse(f), got = Chem.parse(t), els = Object.keys(want), had = Object.keys(got), look = 'Look at ' + name + '. ';
    if (same(want, got)) return ctx.given ? back('given', 'Write ' + name + ' the way the sentence does.')
      : /\(/.test(f) ? back('form', look + 'The atoms are right. Keep each polyatomic ion together, in parentheses.') : back('order', look + 'Those are the right atoms. Write them in the usual order.');
    if (ctx.given) return wrong('given', look + 'Its formula is in the sentence.');

    /* an element on its own */
    if (els.length === 1) {
      if (had.length !== 1 || had[0] !== els[0]) return wrong('symbol', look + 'It is an element on its own, so its formula has one symbol. Check which one.');
      if (PAIRS.indexOf(els[0]) >= 0) return wrong('pair', look + 'It is one of the seven elements that come in pairs. On its own, its atoms are joined two at a time.');
      if (t === 'S8') return back('s8', 'Sulfur does come in rings of eight. In this class, write just S.');
      return wrong('single', look + 'It is not one of the seven elements that come in pairs, so on its own it is just the symbol.');
    }

    var W = salt(f), T = salt(t);
    if (!W) {
      /* molecules: prefixes, and water */
      if (f === 'H2O') return wrong('prefix', look + 'It has two kinds of atoms, hydrogen and oxygen. How many of each?');
      if (same(only(want), only(got))) return wrong('prefix', look + (/^di| di|dioxide/.test(name) ? 'The prefix di- tells you how many O.' : 'The prefix mono- tells you how many O.'));
      return wrong('symbol', look + 'The name has a prefix, so read it one word at a time: which element, then how many of the next.');
    }

    var stripped = f.replace(/[()]/g, '');
    if (/\(/.test(f) && !/\(/.test(t) && (t === stripped || missingParen(W, t))) {
      return wrong('paren', look + 'Without parentheses, the last number counts only the last atom. Put the whole ion in parentheses, then the number.');
    }
    if (T && T.a === W.a && T.b === W.b) {
      if (T.na * W.nb === W.na * T.nb) return wrong('lowest', look + 'The charges cancel, but use the lowest whole numbers.');
      var num = /\((I{1,3}|IV)\)/.exec(name);
      if (num && ROMAN[num[1]]) return wrong('roman', look + 'The Roman numeral is the charge of the metal: ' + W.an + '(' + num[1] + ') is ' + ROMAN[num[1]] + '+.' + (tries ? ' ' + cap(W.bn) + ' is ' + charge(W.qb) + '. How many of each make zero?' : ' Do the charges add up to zero?'));
      if (W.nb === 1 && T.nb === 2 && !W.ion && PAIRS.indexOf(W.b) >= 0 && T.na === W.na) return wrong('carry', look + cap(Particles.EL[W.b][0]) + ' is a pair only on its own. In a compound, the charges decide the numbers.' + (tries ? ' ' + cap(W.an) + ' is ' + charge(W.qa) + ' and ' + W.bn + ' is ' + charge(W.qb) + '.' : ''));
      if (W.an === 'hydrogen') return wrong('charge', look + 'Hydrogen is 1+ in an acid. Check the charge of ' + W.bn + '.');
      return wrong('charge', look + 'The charges do not add up to zero. ' + (tries ? cap(W.an) + ' is ' + charge(W.qa) + ' and ' + W.bn + ' is ' + charge(W.qb) + '. How many of each?' : 'Check the charge of each ion, then how many of each you need.'));
    }
    if (T && T.a === W.a && W.ion) return wrong('ion', look + (W.an === 'hydrogen' ? 'It is built on the ' + W.bn + ' ion. Find it on the ion list.' : cap(W.bn) + ' is a polyatomic ion. Find it on the ion list' + (T.ion && T.ion.fam === W.ion.fam ? ', and count its O' : '') + '.'));
    if (T && T.a === W.a) return wrong('ion', look + 'The ending -ide means one element, not a polyatomic ion.');
    if (T && T.b === W.b) return wrong('symbol', look + 'Check the ' + (W.a === 'NH4' ? 'positive ion, ' + W.an + ', on the ion list.' : 'symbol of ' + W.an + '.'));
    if (had.length === 1) return wrong('symbol', look + 'It is a compound, so it has more than one kind of atom.');
    if (els.some(function (e) { return !got[e]; }) || had.some(function (e) { return !want[e]; })) return wrong('symbol', look + 'It is made of ' + W.an + ' and ' + W.bn + '. Check the symbol or the ion for each.');
    return wrong('charge', look + 'Work out ' + W.an + ' and ' + W.bn + ' one at a time, then make the charges add up to zero.');
  }
  function only(c) { var o = {}; Object.keys(c).forEach(function (e) { o[e] = 1; }); return o; }
  /* NO32 for (NO3)2, OH3 for (OH)3, NH42 for (NH4)2, whatever the numbers after them */
  function missingParen(W, t) {
    var B = W.b.replace(/\d+$/, ''), A = W.a.replace(/\d+$/, '');
    var tail = new RegExp('^' + A + '\\d*' + W.b + '\\d$'), head = new RegExp('^' + W.a + '\\d');
    return (W.ion && W.nb > 1 && (tail.test(t) || (B === 'OH' && new RegExp('^' + A + 'OH\\d$').test(t)))) || (W.a === 'NH4' && W.na > 1 && head.test(t));
  }

  function formula(f, typed, ctx) {
    var t = clean(typed);
    if (!t) return back('empty', 'Type a formula first.');
    var bad = unreadable(t);
    if (bad) return bad;
    if (normal(t) === normal(f)) return { kind: 'right', f: f };
    return slip(f, t, ctx || { name: f });
  }

  /* how alike two formulas are, to know which one the student meant */
  function alike(f, t) {
    var a = Object.keys(Chem.parse(f)), b = Object.keys(Chem.parse(t)), both = a.filter(function (e) { return b.indexOf(e) >= 0; }).length;
    return both / (a.length + b.length - both) + (a[0] === b[0] ? 0.3 : 0);
  }

  /* L and R: what was typed in each box (blank ones are ignored). Returns
       { kind, code, lines, L, R (what each box is: '' blank, ok, bad), l, r (formulas in the student's order), miss: formula looked at } */
  function equation(s, L, R, tries) {
    var sides = [{ want: s.l, box: L, word: 'left' }, { want: s.r, box: R, word: 'right' }], marks = [], slips = [], sent = null, order = [];
    var given = function (f) { return !!Say.read(s.say).filter(function (p) { return p.f === f && /, /.test(p.t); }).length; };
    sides.forEach(function (sd, n) {
      sd.typed = sd.box.map(clean);
      sd.typed.forEach(function (t, i) { if (t && !sent) { var b = unreadable(t); if (b) sent = { kind: 'back', code: b.code, lines: [b.line], at: [n, i] }; } });
    });
    if (sent) return sent;
    for (var n = 0; n < 2; n++) if (!sides[n].typed.some(Boolean)) return { kind: 'back', code: 'empty', lines: ['Write what is on the ' + sides[n].word + ' of the arrow too.'], at: [n, 0] };
    sides.forEach(function (sd, n) {
      var left = sd.want.slice(), m = sd.typed.map(function (t) {
        if (!t) return '';
        var k = -1; left.some(function (f, j) { if (normal(f) === normal(t)) { k = j; return true; } return false; });
        if (k < 0) return 'bad';
        left.splice(k, 1); return 'ok';
      });
      sd.left = left; sd.m = m; marks.push(m);
      order.push(sd.typed.filter(Boolean).map(function (t) { return sd.want.filter(function (f) { return normal(f) === normal(t); })[0]; }));
    });
    if (sides.every(function (sd) { return !sd.left.length && sd.m.indexOf('bad') < 0; })) return { kind: 'right', L: marks[0], R: marks[1], l: order[0], r: order[1] };
    /* on the wrong side */
    sides.forEach(function (sd, n) {
      var other = sides[1 - n];
      sd.typed.forEach(function (t, i) {
        if (sd.m[i] !== 'bad' || sd.want.some(function (f) { return normal(f) === normal(t); })) return;
        var f = other.want.filter(function (x) { return normal(x) === normal(t); })[0];
        /* PbO2 where PbO belongs is a wrong formula, not a wrong side */
        if (!f || sd.left.some(function (x) { return alike(x, f) >= 1; })) return;
        sd.m[i] = 'side';
        slips.push({ code: 'side', f: f, kind: 'wrong', line: 'Look at ' + s.name[f] + '. Does the sentence say it reacts, or that it forms?' });
        var k = other.left.indexOf(f); if (k >= 0) other.left.splice(k, 1);
      });
    });
    sides.forEach(function (sd, n) {
      sd.typed.forEach(function (t, i) {
        if (sd.m[i] !== 'bad') return;
        if (sd.want.some(function (f) { return normal(f) === normal(t); })) { slips.push({ code: 'extra', kind: 'wrong', line: 'Write each substance once. How many of it comes in step 2.' }); return; }
        var best = sd.left.map(function (f) { return [alike(f, t), f]; }).sort(function (a, b) { return b[0] - a[0]; })[0];
        if (!best) { slips.push({ code: 'extra', kind: 'wrong', line: 'There is one substance too many on the ' + sd.word + ': ' + pretty(t) + '.' }); return; }
        sd.left.splice(sd.left.indexOf(best[1]), 1);
        var r = slip(best[1], t, { name: s.name[best[1]], tries: tries, given: given(best[1]) });
        r.f = best[1]; r.at = [n, i]; slips.push(r);
      });
      sd.left.forEach(function (f) {
        if (s.k === 'burn' && f === 'O2') slips.push({ code: 'oxygen', kind: 'wrong', f: null, line: tries ? 'To burn is to react with oxygen gas, so oxygen gas is on the left too.' : 'Something is missing on the left. What does the word “burns” tell you?' });
        else slips.push({ code: 'missing', kind: 'wrong', f: tries ? f : null, line: 'Something is missing on the ' + sd.word + '. ' + (tries ? 'Where is ' + s.name[f] + '?' : 'Read the sentence again and count what ' + (n ? 'forms.' : 'reacts.')) });
      });
    });
    marks.forEach(function (m) { m.forEach(function (x, i) { if (x === 'side') m[i] = 'bad'; }); });
    /* a formula that is only written another way is sent back, but not when something else is wrong too */
    var real = slips.filter(function (x) { return x.kind === 'wrong'; });
    if (!real.length) return { kind: 'back', code: slips[0].code, lines: [slips[0].line], at: slips[0].at, f: slips[0].f };
    return { kind: 'wrong', code: real[0].code, lines: real.slice(0, 2).map(function (x) { return x.line; }), more: Math.max(0, real.length - 2), f: real[0].f, L: marks[0], R: marks[1] };
  }

  /* coefs: numbers; a blank box is 1 */
  function numbers(rx, coefs, tries) {
    var j = Chem.judge(rx, coefs);
    if (j.kind === 'right') return { kind: 'right' };
    if (j.kind === 'empty') return { kind: 'back', code: 'empty', at: j.at, line: 'Use whole numbers. A blank box means 1.' };
    if (j.kind === 'multiple') return wrong('multiple', 'The atoms match, but every number can be divided by ' + j.k + '. Use the lowest whole numbers.');
    var r = j.rows[0];
    return wrong('off', 'Not balanced yet. ' + r.label + ': ' + r.left + ' on the left, ' + r.right + ' on the right.' + (tries ? ' ' + Chem.nextMove(rx, coefs) : ''));
  }

  return { WHAT: WHAT, PAIRS: PAIRS, clean: clean, normal: normal, unreadable: unreadable, salt: salt, formula: formula, equation: equation, numbers: numbers };
})();
