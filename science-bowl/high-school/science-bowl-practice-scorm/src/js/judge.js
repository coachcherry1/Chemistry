/* judge.js: reads a typed answer the way a Science Bowl moderator hears a spoken one.
 *
 *   Judge.check(item, typed)  ->  { v, fb, msg, arg }
 *   Judge.choice(item, typed)  ->  { v, k }, for a multiple-choice question that is answered in words
 *
 *   v    'right'
 *        'wrong'   fb is the line written for this wrong answer (an index into item.fb), or msg names a general slip
 *        'close'   near, but the computer is not sure: the student compares the two answers ("own call")
 *        'form'    the right idea in the wrong form (0.111 for 1/9, 24 of 30 minutes in hours ...): ask again, not counted
 *        'empty'
 *   msg  a key of Judge.SAY; arg fills its {}.
 *
 * The rules come from the 2027 National Science Bowl rules, appendix A-2: exact and simplest form, units optional but right
 * if they are given, a last name is enough, spelling never counts (the answer is spoken in a round). A misspelling that is
 * another real word never passes: item.j.nt lists the real words that look like the answer (question-bank/build/lookalikes.js).
 *
 * No page and no other file is needed, so the same code runs in the validator under node.
 */
var Judge = (function () {
  'use strict';

  /* ------------------------------------------------------------------ words */

  var FILL = set('the a an of is are it its was be i think answer my to in on by for that this these those they what which called named known as');
  /* words that name the kind of thing, and change nothing when they are added to a right answer or left out of it */
  var KIND = set('law principle effect process phase stage type kind group region zone layer reaction ion atom particle decay ' +
    'radiation cell force gene valve state form element gas compound molecule bond planet era period epoch belt wave ray organ ' +
    'current wind star galaxy angle number value constant method enzyme protein hormone order structure shape geometry material rock mineral ' +
    'species isotope speciation limit term step unit units rule theorem stage tissue tube muscle bone sea ocean eclipse equation');

  function set(s) { var o = {}; s.split(' ').forEach(function (w) { o[w] = 1; }); return o; }

  var GREEK = { 'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'Δ': 'delta', 'λ': 'lambda', 'Λ': 'lambda', 'π': 'pi', 'σ': 'sigma', 'Ω': 'ohm', 'ω': 'omega', 'µ': 'mu', 'μ': 'mu' };
  /* British spellings, and a few letters that change nothing */
  var SPELL = [[/sulph/g, 'sulf'], [/([a-z]{2})our\b/g, '$1or'], [/grey/g, 'gray'], [/centre/g, 'center'], [/metre/g, 'meter'], [/litre/g, 'liter'],
    [/aluminium/g, 'aluminum'], [/haem/g, 'hem'], [/oestr/g, 'estr'], [/oeso/g, 'eso'], [/foet/g, 'fet'], [/isation/g, 'ization'],
    [/yse\b/g, 'yze'], [/mould/g, 'mold'], [/\bdisc/g, 'disk'], [/defence/g, 'defense'], [/palaeo/g, 'paleo'], [/archaea/g, 'archea'],
    [/anaem/g, 'anem'], [/leuco/g, 'leuko'], [/oe(?=d|c)/g, 'e'], [/programme/g, 'program']];
  var PLURAL = { nuclei: 'nucleus', fungi: 'fungus', stimuli: 'stimulus', radii: 'radius', loci: 'locus', bacteria: 'bacterium',
    mitochondria: 'mitochondrion', quanta: 'quantum', ova: 'ovum', phenomena: 'phenomenon', axes: 'axis', hypotheses: 'hypothesis', data: 'data',
    moose: 'moose', lens: 'lens', lenses: 'lens', species: 'species', gas: 'gas', gases: 'gas', series: 'series', does: 'does' };

  function fold(s) {
    /* a minus sign in front of a number is part of the answer: -5k is not 5k */
    return String(s).replace(/(^|[\s(<,=])[-−–]\s*(?=\d)/g, '$1 negative ').replace(/[αβγδΔλΛπσΩωµμ]/g, function (c) { return ' ' + GREEK[c] + ' '; })
      .replace(/[ªº]/g, '').normalize('NFKD').replace(/[̀-ͯ]/g, '')
      .replace(/[_^{}]/g, '').replace(/['’‘`]/g, '').toLowerCase()
      /* the W plus and the W minus boson are two answers */
      .replace(/\bw\s?\+/g, 'w plus ').replace(/\bw\s?[-−–](?=\s|$)/g, 'w minus ');
  }

  function one(w) {
    if (PLURAL[w]) return PLURAL[w];
    if (w.length < 4 || /(ss|us|is)$/.test(w)) return w;
    if (/ae$/.test(w)) return w.slice(0, -1);
    if (/ies$/.test(w) && w.length > 4) return w.slice(0, -3) + 'y';
    if (/(s|x|z|ch|sh)es$/.test(w)) return w.slice(0, -2);
    if (/s$/.test(w)) return w.slice(0, -1);
    return w;
  }

  function words(s) {
    s = fold(s);
    SPELL.forEach(function (r) { s = s.replace(r[0], r[1]); });
    return s.replace(/&/g, ' and ').replace(/[^a-z0-9+]+/g, ' ').replace(/\+/g, ' ').trim().split(' ').filter(Boolean).map(one);
  }

  /* the letters of the answer with nothing between them: "crossing-over", "Crossing over" and "the crossovers" agree */
  function key(ws) {
    var i = 0;
    while (i < ws.length - 1 && FILL[ws[i]]) i++;
    return ws.slice(i).join('');
  }

  function dist(a, b) {
    var n = a.length, m = b.length, d = [], i, j;
    if (Math.abs(n - m) > 5) return 9;
    for (i = 0; i <= n; i++) { d[i] = [i]; }
    for (j = 0; j <= m; j++) d[0][j] = j;
    for (i = 1; i <= n; i++) {
      for (j = 1; j <= m; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[n][m];
  }

  /* how many letters may be wrong in a word of this length */
  function slack(n) { return n < 5 ? 0 : n < 9 ? 1 : n < 14 ? 2 : 3; }
  /* and how many before it is not even close */
  function reach(n) { return slack(n) + (n > 9 && n < 14 ? 2 : 1); }

  /* roughly how a word sounds: "tolemy" and "ptolemy", "kyper" and "kuiper" */
  function sound(s) {
    return s.replace(/^pt/, 't').replace(/^ps/, 's').replace(/^pn/, 'n').replace(/^[kg]n/, 'n').replace(/^wr/, 'r').replace(/^x/, 's')
      .replace(/sch/g, 'sk').replace(/ph/g, 'f').replace(/ch(?=[rlm])/g, 'k').replace(/tch/g, 'C').replace(/ch/g, 'C').replace(/sh/g, 'C').replace(/[ts]ion/g, 'Cn')
      .replace(/th/g, 'T').replace(/ck/g, 'k').replace(/dg/g, 'j').replace(/gh/g, '').replace(/c(?=[eiy])/g, 's').replace(/[cq]/g, 'k')
      .replace(/g(?=[eiy])/g, 'j').replace(/x/g, 'ks').replace(/z/g, 's').replace(/^[aeiouy]+/, 'A').replace(/[aeiouywh]/g, '').replace(/(.)\1+/g, '$1');
  }

  function digits(s) { return s.replace(/[^0-9]/g, ''); }

  /* does the typed word list spell this form? 0 exact, 1 within the slack, 2 nearly, 9 no */
  function spelled(ws, form, nt) {
    var a = key(ws), fw = words(form), b = key(fw);
    if (a === b) return 0;
    if (digits(a) !== digits(b) || a.length < 3) return 9;
    var i, da = 0, ok = true, near = true;
    var x = ws.filter(function (w) { return !FILL[w]; }), y = fw.filter(function (w) { return !FILL[w]; });
    if (x.length === y.length) {
      for (i = 0; i < x.length; i++) {
        if (x[i] === y[i]) continue;
        if (nt && nt[x[i]]) return 9;
        var d = dist(x[i], y[i]), s = y[i].length > 4 && x[i].length > 3 && sound(x[i]) === sound(y[i]) && sound(y[i]).length > 1;
        if (d > slack(y[i].length)) ok = ok && s && d <= slack(y[i].length) + 2;
        if (d > reach(y[i].length)) near = near && s;
        da += d;
      }
      return ok ? 1 : near ? 2 : 9;
    }
    if (nt && nt[a]) return 9;
    da = dist(a, b);
    if (da <= slack(b.length)) return 1;
    return da <= slack(b.length) + 1 || (b.length > 4 && sound(a) === sound(b) && sound(b).length > 2) ? 2 : 9;
  }

  /* the words that carry the answer: not "the", not the kind of thing, not what the question has already said */
  function core(ws, q) { return ws.filter(function (w) { return !FILL[w] && w !== 'and' && !KIND[w] && !(q && asked(q, w)); }); }

  /* the place of a form inside a longer answer, or -1 */
  function inside(ws, fw) {
    for (var i = 0; i + fw.length <= ws.length; i++) {
      for (var j = 0; j < fw.length && ws[i + j] === fw[j]; j++);
      if (j === fw.length) return i;
    }
    return -1;
  }

  /* is this a word of the question, or built on one (hybridized, hybridization)? */
  function asked(q, w) {
    if (q[w]) return true;
    if (w.length > 6) for (var k in q) if (k.length > 6 && k.slice(0, 7) === w.slice(0, 7)) return true;
    return false;
  }

  function questionWords(item) {
    if (item._q) return item._q;
    var o = {};
    (item.w || []).forEach(function (t) { words((typeof t === 'string' ? t : t[0]).replace(/<[^>]+>/g, '').replace(/&\w+;/g, ' ')).forEach(function (w) { o[w] = 1; }); });
    Object.defineProperty(item, '_q', { value: o });
    return o;
  }

  function list(entries, ws, how) {
    for (var i = 0; entries && i < entries.length; i++) {
      var w = entries[i].w;
      for (var k = 0; w && k < w.length; k++) if (how(ws, w[k])) return entries[i];
    }
    return null;
  }

  function term(ok, j, typed, q, nt) {
    var ws = words(typed), i, f, e;
    if (!ws.length) return { v: 'empty' };
    var exact = function (a, b) { return key(a) === key(words(b)); };
    for (i = 0; i < ok.length; i++) if (exact(ws, ok[i])) return { v: 'right' };
    if ((e = list(j.no, ws, exact))) return { v: 'wrong', fb: e.fb };
    if ((e = list(j.near, ws, exact))) return { v: 'close', fb: e.fb };
    if ((e = list(j.ask, ws, exact))) return { v: 'form', fb: e.fb };

    /* two answers at once: only the first one given counts */
    if (/\bor\b/i.test(typed) && ws.indexOf('or') > 0) {
      var r = term(ok, j, typed.split(/\bor\b/i)[0], q, nt);
      if (r.v !== 'empty') { r.first = 1; return r; }
    }

    /* only words of the question */
    var mine = ws.filter(function (w) { return !FILL[w]; });
    if (mine.length && mine.every(function (w) { return asked(q, w); })) return { v: 'form', msg: 'repeat' };

    /* the answer with more around it, or with less of it */
    var deny = ws.some(function (w) { return /^(not|no|non|never|without)$/.test(w); });
    var best = null;
    for (i = 0; i < ok.length; i++) {
      f = words(ok[i]).filter(function (w, n) { return n || !FILL[w]; });
      var at = inside(ws, f);
      if (at >= 0 && (f.join('').length > 2 || /^\d+$/.test(f.join('')))) {
        var rest = core(ws.slice(0, at).concat(ws.slice(at + f.length)), q);
        if (!rest.length && !deny) return { v: 'right' };
        if ((e = list(j.no, rest, exact))) return { v: 'wrong', fb: e.fb };
        if (!rest.some(function (w) { return /\d/.test(w); })) best = { v: 'close' };
      }
      var a = core(ws, q).join(''), b = core(f, q).join('');
      if (b.length > 2 && a === b && !deny) return { v: 'right' };
    }
    if ((e = list(j.no, ws, function (x, y) { var c = core(words(y), q).join(''); return c.length > 2 && core(x, q).join('') === c; }))) return { v: 'wrong', fb: e.fb };

    /* misspelled: the nearest form decides */
    var g = 9, n = 9;
    for (i = 0; i < ok.length; i++) g = Math.min(g, spelled(ws, ok[i], nt));
    e = list(j.no, ws, function (x, y) { return spelled(x, y, nt) === 1; });
    if (e) n = 1;
    if (g === 1 && n === 1) {
      /* near both a right and a wrong answer: the closer one, or the student's call */
      var dg = Math.min.apply(null, ok.map(function (o) { return dist(key(ws), key(words(o))); }));
      var dn = Math.min.apply(null, e.w.map(function (o) { return dist(key(ws), key(words(o))); }));
      return dg < dn ? { v: 'right', spell: 1 } : dn < dg ? { v: 'wrong', fb: e.fb } : { v: 'close' };
    }
    if (g === 1) return { v: 'right', spell: 1 };
    if (n === 1) return { v: 'wrong', fb: e.fb };
    if ((e = list(j.near, ws, function (x, y) { return spelled(x, y, nt) === 1; }))) return { v: 'close', fb: e.fb };
    if (g === 2 || best) return best || { v: 'close' };

    /* a part of the answer: "horizontal transfer" for "horizontal gene transfer" */
    for (i = 0; i < ok.length; i++) {
      var c = core(words(ok[i]), q), t = core(ws, q);
      var hit = t.filter(function (w) { return c.indexOf(w) >= 0; }).length;
      if (c.length > 1 && t.length && hit === t.length && hit * 2 >= c.length && /[a-z]{3}/.test(t.join(' '))) return { v: 'close' };
    }
    return { v: 'wrong' };
  }

  /* ---------------------------------------------------------------- numbers */

  var NUM = {}, ORD = {};
  'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ')
    .forEach(function (w, i) { NUM[w] = i; });
  'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ').forEach(function (w, i) { NUM[w] = 20 + 10 * i; });
  NUM.fourty = 40;
  'half third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth'
    .split(' ').forEach(function (w, i) { ORD[w] = i + 2; ORD[w + 's'] = i + 2; });
  ORD.halves = 2; ORD.quarter = 4; ORD.quarters = 4; ORD.hundredths = 100; ORD.hundredth = 100;

  /* number words become digits: "negative two thirds", "one hundred and one", "eight and a third" */
  function spellNumbers(s) {
    var t = s.replace(/([a-z])-(?=[a-z])/gi, '$1 ').split(/([a-z]+)/i), out = '', n = null, i;
    var flush = function () { if (n !== null) { out += n; n = null; } };
    for (i = 0; i < t.length; i++) {
      var w = t[i].toLowerCase();
      if (NUM[w] !== undefined) {
        if (n !== null && ((n % 100 === 0 && n > 0) || (n % 10 === 0 && n % 100 >= 20 && NUM[w] < 10))) n += NUM[w];
        else { if (n !== null) { flush(); out += ' '; } n = NUM[w]; }
      } else if (w === 'hundred' && n !== null) n *= 100;
      else if (w === 'thousand' && n !== null) { flush(); out += '000'; if (/^\s+$/.test(t[i + 1] || '') && NUM[(t[i + 2] || '').toLowerCase()] !== undefined) { n = +/(\d+)$/.exec(out)[1]; out = out.replace(/\d+$/, ''); n += 0; var m = NUM[t[i + 2].toLowerCase()]; if (/^hundred$/i.test(t[i + 4] || '')) { m *= 100; i += 2; } n += m; i += 2; } }
      else if (w === 'million' && n !== null) { flush(); out += '000000'; }
      else if (w === 'and' && n !== null && n % 100 === 0 && NUM[(t[i + 2] || '').toLowerCase()] !== undefined) { i++; }
      else if (w === 'and' && (n !== null || /\d\s*$/.test(out)) && (/^a?$/i.test(t[i + 2] || '') || ORD[(t[i + 4] || '').toLowerCase()] || /^\s*\d+\s*\/\s*\d/.test(t[i + 1] || ''))) { flush(); out += ' '; }
      else if (ORD[w] && (n !== null || /\d\s*$/.test(out))) {
        /* "five twenty sixths": the ordinal belongs to the second number */
        if (n !== null && n % 10 === 0 && n >= 20 && ORD[w] < 10 && /\d\s*$/.test(out)) { out = out.replace(/\s*$/, '') + '/' + (n + ORD[w]); n = null; }
        else { flush(); out = out.replace(/\s*$/, '') + '/' + ORD[w]; }
      } else if (w === 'half' && n === null) out += '1/2';
      else if ((w === 'a' || w === 'an') && ORD[(t[i + 2] || '').toLowerCase()]) { flush(); out += '1'; }
      else if (w === 'point' && (n !== null || out.trim() === '' || /-\s*$/.test(out))) {
        flush(); out = out.replace(/\s*$/, '') + '.';
        for (i++; i < t.length; i++) {
          var p = t[i].toLowerCase();
          if (NUM[p] !== undefined && NUM[p] < 10) out += NUM[p]; else if (/^[\s-]*$/.test(p)) continue; else if (/^\s*\d+\s*$/.test(p)) out += p.trim(); else { i--; break; }
        }
        if (i < t.length) { continue; }
      } else if (n !== null && /^[\s-]+$/.test(t[i]) && NUM[(t[i + 1] || '').toLowerCase()] === undefined && !/^(hundred|thousand|million|and)$/i.test(t[i + 1] || '') && !ORD[(t[i + 1] || '').toLowerCase()]) { flush(); out += t[i]; }
      else if (n !== null && /^[\s-]*$/.test(t[i])) continue;
      else { flush(); out += t[i]; }
    }
    flush();
    return out;
  }

  var SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁻': '-', '⁺': '+' };

  function plain(s, isNumber) {
    s = String(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, function (m) { return '^(' + m.split('').map(function (c) { return SUP[c]; }).join('') + ')'; });
    s = s.replace(/½/g, ' 1/2').replace(/⅓/g, ' 1/3').replace(/⅔/g, ' 2/3').replace(/¼/g, ' 1/4').replace(/¾/g, ' 3/4').replace(/⅕/g, ' 1/5')
      .replace(/[−–\u2014]/g, '-').replace(/[×·∙⋅]/g, '*').replace(/÷/g, '/').replace(/\u2044/g, '/').replace(/π/g, ' pi ')
      .replace(/√/g, ' sqrt ').replace(/≈|~/g, '').replace(/[{[]/g, '(').replace(/[}\]]/g, ')').replace(/\u00a0/g, ' ');
    s = s.replace(/(\d)\s+out\s+of\s+(?=\d)/gi, '$1/').replace(/\bthe\s+(?=(square\s*)?root|answer)/gi, '').replace(/\b(square\s*root|root|radical)(\s+of)?\b/gi, ' sqrt ')
      .replace(/\b(negative|minus)\s+/gi, '-').replace(/\b(divided by|over)\b/gi, '/');
    if (isNumber) {
      s = spellNumbers(s);
      s = s.replace(/\btimes\s+(?=10\b|sqrt|pi)/gi, '*').replace(/(\d)\s*x\s*(?=10\s*(\^|to\b|\*|-|e|$|\())/gi, '$1*')
        .replace(/\*\s*10\s*to the( power of| power)?\s*(-?\s*\d+)( power)?/gi, '*10^($2)').replace(/\*\s*10\s*(-\s*\d+)/g, '*10^($1)');
      s = s.replace(/^\s*(about|approximately|around|roughly|exactly|it is|its|it's|is|the answer is|answer|equals|=|:)\s*/i, '');
    }
    return s;
  }

  /* a small calculator: numbers, fractions, mixed numbers, roots, pi, powers, i and letters. Returns the tree and what is left over. */
  function parse(s, names, add) {
    var i = 0, start;
    function sp() { while (s[i] === ' ' || s[i] === '\t' || s[i] === '\n') i++; }
    function num() {
      var m = /^(\d{1,3}(?:,\d{3})+(?![\d,])(?:\.\d+)?|\d+(?:\.\d*)?|\.\d+)(e[-+]?\d+)?(?![a-df-z]{0}\.\d)/i.exec(s.slice(i));
      if (!m) return null;
      i += m[0].length;
      return { t: 'num', s: m[1].replace(/,/g, ''), e: m[2] ? +m[2].slice(1) : null, v: +(m[0].replace(/,/g, '')) };
    }
    function name() {
      var m = /^(sqrt|pi|[a-z])(?![a-z])/i.exec(s.slice(i)) || /^(sqrt|pi)(?=\d|[a-z]\b)/i.exec(s.slice(i));
      if (!m) {
        /* xy, 2ix: letters in a row when every one of them is a name */
        m = /^([a-z])/i.exec(s.slice(i));
        if (!m || !names[m[1].toLowerCase()] || !/^[a-z]+/i.exec(s.slice(i))[0].toLowerCase().split('').every(function (c) { return names[c]; })) return null;
      }
      var n = m[1].toLowerCase();
      if (n !== 'sqrt' && n !== 'pi' && !names[n]) return null;
      i += m[1].length;
      if (n === 'pi') return { t: 'pi' };
      if (n === 'sqrt') { sp(); var a = s[i] === '(' ? par() : num() || name(); return a ? { t: 'sqrt', a: a } : null; }
      return { t: 'var', n: n };
    }
    function par() {
      var j = i; i++;
      var a = sum(true);
      sp();
      if (!a || s[i] !== ')') { i = j; return null; }
      i++;
      return { t: 'par', a: a };
    }
    function atom() {
      sp();
      var a = s[i] === '(' ? par() : num() || name();
      if (!a) return null;
      var j = i; sp();
      if (s[i] === '^') {
        i++; sp();
        var neg = false;
        if (s[i] === '-') { neg = true; i++; } else if (s[i] === '+') i++;
        var b = s[i] === '(' ? par() : num() || name();
        if (!b) { i = j; return a; }
        return { t: 'pow', a: a, b: neg ? { t: 'neg', a: b } : b };
      }
      i = j;
      return a;
    }
    function signed() {
      sp();
      if (s[i] === '-') { i++; var a = signed(); return a ? { t: 'neg', a: a } : null; }
      if (s[i] === '+') { i++; return signed(); }
      return atom();
    }
    function product() {
      var a = signed(), j, b;
      if (!a) return null;
      for (;;) {
        j = i; sp();
        var neg = a.t === 'neg' ? a.a : a;
        /* 8 1/3 */
        var mix = neg.t === 'num' && /^\d+$/.test(neg.s) && /^(\d+)\s*\/\s*(\d+)(?!\d)/.exec(s.slice(i));
        if (mix && i > j) {
          i += mix[0].length;
          var x = { t: 'mix', w: +neg.s, n: +mix[1], d: +mix[2] };
          a = a.t === 'neg' ? { t: 'neg', a: x } : x;
          continue;
        }
        if (s[i] === '*') { i++; b = signed(); if (!b) { i = j; break; } a = { t: 'mul', a: a, b: b }; continue; }
        if (s[i] === '/') { i++; b = signed(); if (!b) { i = j; break; } a = { t: 'div', a: a, b: b }; continue; }
        if (s[i] === '(' || /^(sqrt|pi)/i.test(s.slice(i)) || (/[a-z]/i.test(s[i] || '') && names[s[i].toLowerCase()])) {
          b = atom();
          if (!b) { i = j; break; }
          a = { t: 'mul', a: a, b: b, im: 1 };
          continue;
        }
        i = j; break;
      }
      return a;
    }
    function sum(inner) {
      var a = product();
      while (a && (add || inner)) {
        var j = i; sp();
        var c = s[i];
        if (c !== '+' && c !== '-') { i = j; break; }
        i++;
        var b = product();
        if (!b) { i = j; break; }
        a = { t: c === '+' ? 'add' : 'sub', a: a, b: b };
      }
      return a;
    }
    sp(); start = i;
    var tree = sum(false);
    return tree ? { tree: tree, rest: s.slice(i).trim(), used: s.slice(start, i).trim() } : null;
  }

  /* values are complex numbers [re, im], so that one routine serves -2 + 2i and 2x - 6 */
  function val(a, env) {
    var x, y, d;
    switch (a.t) {
      case 'num': return [a.v, 0];
      case 'mix': return [a.w + a.n / a.d, 0];
      case 'pi': return [Math.PI, 0];
      case 'var': return a.n === 'i' ? [0, 1] : [env && env[a.n] !== undefined ? env[a.n] : NaN, 0];
      case 'par': return val(a.a, env);
      case 'neg': x = val(a.a, env); return [-x[0], -x[1]];
      case 'sqrt': x = val(a.a, env); return x[0] >= 0 ? [Math.sqrt(x[0]), 0] : [0, Math.sqrt(-x[0])];
      case 'add': x = val(a.a, env); y = val(a.b, env); return [x[0] + y[0], x[1] + y[1]];
      case 'sub': x = val(a.a, env); y = val(a.b, env); return [x[0] - y[0], x[1] - y[1]];
      case 'mul': x = val(a.a, env); y = val(a.b, env); return [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
      case 'div': x = val(a.a, env); y = val(a.b, env); d = y[0] * y[0] + y[1] * y[1]; return [(x[0] * y[0] + x[1] * y[1]) / d, (x[1] * y[0] - x[0] * y[1]) / d];
      case 'pow':
        x = val(a.a, env); y = val(a.b, env);
        if (!x[1]) return [Math.pow(x[0], y[0]), 0];
        d = [1, 0];
        for (var k = 0; k < Math.abs(y[0]) && k < 12; k++) d = [d[0] * x[0] - d[1] * x[1], d[0] * x[1] + d[1] * x[0]];
        return d;
    }
    return [NaN, 0];
  }

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function whole(a) { return a.t === 'num' && /^\d+$/.test(a.s) && a.e === null; }
  function strip(a) { while (a.t === 'par') a = a.a; return a; }
  function same(a, b, r) { return Math.abs(a - b) <= (r || 1e-9) * Math.max(Math.abs(a), Math.abs(b), 1e-300); }

  /* what kind of number was written: int, dec, sci, frac, mix, exact (a simplified root or multiple of pi) or messy (not simplified) */
  function shape(a) {
    a = strip(a);
    if (a.t === 'neg') return shape(a.a);
    if (a.t === 'num') return a.e !== null ? (/^[1-9](\.\d*)?$/.test(a.s) ? 'sci' : 'messy') : whole(a) ? 'int' : 'dec';
    if (a.t === 'mix') return a.n < a.d && gcd(a.n, a.d) === 1 ? 'mix' : 'messy';
    if (a.t === 'div') {
      var n = strip(a.a), d = strip(a.b);
      if (n.t === 'neg') n = strip(n.a);
      if (d.t === 'neg') d = strip(d.a);
      if (whole(n) && whole(d)) return d.v !== 1 && gcd(n.v, d.v) === 1 ? 'frac' : 'messy';
      if (whole(d) && tidy(n) && gcd(coef(n), d.v) === 1) return 'exact';
      return 'messy';
    }
    if (a.t === 'mul') {
      var p = strip(a.b);
      if (p.t === 'pow' && strip(p.a).t === 'num' && strip(p.a).v === 10) return strip(a.a).t === 'num' && Math.abs(strip(a.a).v) >= 1 && Math.abs(strip(a.a).v) < 10 ? 'sci' : 'messy';
    }
    /* (8/21)π, 1/3 √2: a fraction in lowest terms in front */
    if (a.t === 'mul') {
      var u = strip(a.a), w = strip(a.b);
      if (u.t === 'neg') u = strip(u.a);
      if (u.t === 'div') return shape(u) === 'frac' && w.t !== 'mul' && !whole(w) && tidy(w) ? 'exact' : 'messy';
    }
    return tidy(a) ? 'exact' : 'messy';
  }
  /* 4√2, 432π, √31, π, π²: at most one plain number in front, and nothing square left under the root */
  function tidy(a) {
    a = strip(a);
    if (a.t === 'pi' || (a.t === 'pow' && strip(a.a).t === 'pi' && whole(strip(a.b)))) return true;
    if (a.t === 'sqrt') { var n = strip(a.a); if (!whole(n)) return false; for (var k = 2; k * k <= n.v; k++) if (n.v % (k * k) === 0) return false; return true; }
    if (a.t === 'mul') {
      var x = strip(a.a), y = strip(a.b);
      if (whole(y) && !whole(x)) { var t = x; x = y; y = t; }
      return whole(x) && x.v > 1 && !whole(y) && y.t !== 'mul' && tidy(y);
    }
    return false;
  }
  function coef(a) { a = strip(a); return a.t === 'mul' ? (whole(strip(a.a)) ? strip(a.a).v : whole(strip(a.b)) ? strip(a.b).v : 1) : 1; }

  /* ------------------------------------------------------------------ units */

  /* [factor to SI, m, kg, s, A, K, mol, angle] */
  var UNIT = {
    m: [1, 1], km: [1e3, 1], cm: [1e-2, 1], mm: [1e-3, 1], um: [1e-6, 1], nm: [1e-9, 1], pm: [1e-12, 1], ft: [0.3048, 1], mi: [1609.34, 1], in: [0.0254, 1],
    AU: [1.496e11, 1], ly: [9.46e15, 1], pc: [3.086e16, 1], L: [1e-3, 3], mL: [1e-6, 3],
    kg: [1, 0, 1], g: [1e-3, 0, 1], mg: [1e-6, 0, 1],
    s: [1, 0, 0, 1], ms: [1e-3, 0, 0, 1], min: [60, 0, 0, 1], h: [3600, 0, 0, 1], d: [86400, 0, 0, 1], yr: [31557600, 0, 0, 1],
    N: [1, 1, 1, -2], J: [1, 2, 1, -2], kJ: [1e3, 2, 1, -2], MJ: [1e6, 2, 1, -2], eV: [1.6e-19, 2, 1, -2], MeV: [1.6e-13, 2, 1, -2], GeV: [1.6e-10, 2, 1, -2], cal: [4.184, 2, 1, -2],
    W: [1, 2, 1, -3], kW: [1e3, 2, 1, -3], MW: [1e6, 2, 1, -3], Pa: [1, -1, 1, -2], kPa: [1e3, -1, 1, -2], atm: [101325, -1, 1, -2],
    A: [1, 0, 0, 0, 1], C: [1, 0, 0, 1, 1], V: [1, 2, 1, -3, -1], ohm: [1, 2, 1, -3, -2], F: [1, -2, -1, 4, 2], uF: [1e-6, -2, -1, 4, 2], nF: [1e-9, -2, -1, 4, 2],
    T: [1, 0, 1, -2, -1], H: [1, 2, 1, -2, -2], Hz: [1, 0, 0, -1], K: [1, 0, 0, 0, 0, 1], degC: [1, 0, 0, 0, 0, 1.5], mol: [1, 0, 0, 0, 0, 0, 1], M: [1e3, -3, 0, 0, 0, 0, 1],
    deg: [1, 0, 0, 0, 0, 0, 0, 1], rad: [57.29577951, 0, 0, 0, 0, 0, 0, 1], pct: [1, 0, 0, 0, 0, 0, 0, 0, 1]
  };
  var CALLED = {};
  [['m', 'meter'], ['km', 'kilometer'], ['cm', 'centimeter'], ['mm', 'millimeter'], ['um', 'µm micrometer micron'], ['nm', 'nanometer'], ['pm', 'picometer'], ['ft', 'foot feet'], ['mi', 'mile'], ['in', 'inch inches'],
    ['AU', 'au'], ['ly', 'lightyear'], ['pc', 'parsec'], ['L', 'l liter'], ['mL', 'ml milliliter'], ['kg', 'kilogram kilo'], ['g', 'gram'], ['mg', 'milligram'],
    ['s', 'sec second'], ['ms', 'millisecond'], ['min', 'minute'], ['h', 'hr hour'], ['d', 'day'], ['yr', 'year y'],
    ['N', 'newton'], ['J', 'joule j'], ['kJ', 'kilojoule kj'], ['MJ', 'megajoule'], ['eV', 'ev electronvolt'], ['MeV', 'mev'], ['GeV', 'gev'], ['cal', 'calorie'], ['W', 'watt w'], ['kW', 'kilowatt kw'], ['MW', 'megawatt'],
    ['Pa', 'pascal pa'], ['kPa', 'kilopascal kpa'], ['atm', 'atmosphere'], ['A', 'amp ampere'], ['C', 'coulomb'], ['V', 'volt v'], ['ohm', 'Ω'], ['F', 'farad f'], ['uF', 'µF μF uf microfarad'], ['nF', 'nanofarad'],
    ['T', 'tesla'], ['H', 'henry'], ['Hz', 'hertz hz'], ['K', 'kelvin k'], ['degC', '°C celsius degreecelsius degreec'], ['mol', 'mole'], ['M', 'molar'],
    ['deg', '° degree'], ['rad', 'radian'], ['pct', '% percent']].forEach(function (u) {
    CALLED[u[0]] = u[0];
    u[1].split(' ').forEach(function (w) { CALLED[w] = u[0]; });
  });

  function unitWord(w) {
    if (CALLED[w]) return CALLED[w];
    var l = w.toLowerCase().replace(/metre/, 'meter').replace(/litre/, 'liter');
    return CALLED[l] || (l.length > 3 && CALLED[l.replace(/s$/, '')]) || (/^(secs|mins|hrs|amps)$/.test(l) && CALLED[l.replace(/s$/, '')]) || null;
  }

  /* "m/s^2", "meters per second squared", "kg m/s", "W m^-2" -> [factor, dimensions], or null when it is not a unit */
  function unit(text) {
    var s = text.replace(/[−–]/g, '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, function (m) { return '^' + m.split('').map(function (c) { return SUP[c]; }).join(''); })
      .replace(/astronomical units?/gi, 'AU').replace(/light[- ]?years?/gi, 'ly').replace(/degrees? (celsius|c)\b/gi, '°C').replace(/per ?cent/gi, 'percent').replace(/kilo(watt|meter)[- ]hours?/gi, '')
      .replace(/(square|sq\.?) (\w+)/gi, '$2^2').replace(/(\w+) squared/gi, '$1^2').replace(/(cubic) (\w+)/gi, '$2^3').replace(/(\w+) cubed/gi, '$1^3')
      .replace(/\^\((-?\d+)\)/g, '^$1').replace(/\bper\b|\ba\b(?= second)/gi, '/').replace(/([a-zA-Z])(\d)/g, '$1^$2').replace(/[()]/g, ' ').replace(/[.,;!]+$/, '');
    var out = [1, 0, 0, 0, 0, 0, 0, 0, 0], sign = 1, any = false;
    var bits = s.match(/\/|[a-zA-Zµμ°Ω%]+(?:\^-?\d+)?|\S/g) || [];
    for (var i = 0; i < bits.length; i++) {
      var b = bits[i];
      if (b === '/') { sign = -1; continue; }
      if (/^[-*·.]$/.test(b)) continue;
      var m = /^([a-zA-Zµμ°Ω%]+)(?:\^(-?\d+))?$/.exec(b), u = m && unitWord(m[1]);
      if (!u) return null;
      var p = sign * (m[2] ? +m[2] : 1), d = UNIT[u];
      out[0] *= Math.pow(d[0], p);
      for (var k = 1; k < 9; k++) out[k] += p * (d[k] || 0);
      any = true;
    }
    return any ? out : null;
  }

  /* 'ok', { times: k } to change into the unit asked for, 'wrong', 'words' when it is not a unit at all, 'junk' when it is more mathematics */
  function units(rest, spec, q) {
    rest = rest.replace(/^[\s,;:-]+|[\s.;!]+$/g, '');
    if (!rest) return 'ok';
    var tight = function (x) { x = x.replace(/[−–]/g, '-').replace(/\^\((-?\d+)\)/g, '^$1').replace(/\s+/g, ' ').trim(); return x.length < 5 ? x.replace(/ /g, '') : x.toLowerCase().replace(/[ -]/g, '').replace(/metre/g, 'meter'); };
    var u = (spec.u || []).concat(spec.w || []);
    for (var i = 0; i < u.length; i++) if (tight(u[i]) === tight(rest)) return 'ok';
    var ws = words(rest);
    if (ws.every(function (w) { return FILL[w] || KIND[w] || /^(only|total|square|squared|exactly|all|per)$/.test(w); })) return 'ok';
    var a = unit(rest);
    if (a) {
      for (i = 0; i < u.length; i++) {
        var b = unit(u[i]);
        if (!b) continue;
        for (var k = 1; k < 9 && Math.abs(a[k] - b[k]) < 1e-9; k++);
        if (k === 9) return same(a[0], b[0], 1e-6) ? 'ok' : { times: a[0] / b[0] };
      }
      return 'wrong';
    }
    if (/[\d=+*/^]/.test(rest) || /^[a-z]$/i.test(rest)) return 'junk';
    if (ws.every(function (w) { return FILL[w] || KIND[w] || asked(q, w); })) return 'ok';
    for (i = 0; i < u.length; i++) if (inside(ws, words(u[i])) >= 0 && u[i].length > 2) return 'ok';
    return 'words';
  }

  /* "0.56" and "1.6e-9" as numbers; "1/9", "4√2" too */
  function labelValue(l) { var p = parse(plain(l, true), {}, false); return p ? val(p.tree)[0] : NaN; }
  function figures(s) { return s.replace(/^-/, '').replace(/e.*$/i, '').replace(/^0?\.0*/, '').replace('.', '').replace(/^0+/, '').length; }

  function readNumber(typed) {
    var s = plain(typed, true).replace(/^\s*\$\s*(?=[\d.])/, '').replace(/^\s*(?:[a-z]|f\(x\)|sine|sin|cosine|cos|tangent|tan|radius)\s*=\s*/i, '');
    /* a ratio: "1 to 9", "1:9" */
    var r = /^\s*(-?[\d.,]+)\s*(?:to|:)\s*(-?[\d.,]+)\s*$/i.exec(s);
    if (r) { var x = +r[1].replace(/,/g, ''), y = +r[2].replace(/,/g, ''); if (y) return { v: x / y, k: gcd(x, y) === 1 ? 'ratio' : 'messy', rest: '', s: r[0].trim() }; }
    var p = parse(s, {}, false);
    if (!p) return null;
    return { v: val(p.tree)[0], k: shape(p.tree), rest: p.rest, s: p.used };
  }

  function number(spec, j, typed, q) {
    var ws = words(typed), i, e;
    if (!ws.length && !/\d|½|π|√/.test(typed)) return { v: 'empty' };
    var exact = function (a, b) { return key(a) === key(words(b)); };
    var tight = function (x) { return x.replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/(^|[^\d])\.(?=\d)/g, function (m, a) { return a + '0.'; }).toLowerCase(); };
    for (i = 0; spec.w && i < spec.w.length; i++) if (exact(ws, spec.w[i])) return { v: 'right' };
    /* "ln 2 seconds": the unit after it is optional */
    var alone = spec.also && spec.u ? typed.replace(new RegExp('\\s+(?:' + spec.u.map(function (u) { return u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')\\s*$', 'i'), '') : typed;
    for (i = 0; spec.also && i < spec.also.length; i++) if (tight(spec.also[i]) === tight(typed) || tight(spec.also[i]) === tight(alone)) return { v: 'right' };
    if ((e = list(j.ask, ws, exact))) return { v: 'form', fb: e.fb };
    if ((e = list(j.no, ws, function (a, b) { return !/^[-\d./]+$/.test(b) && exact(a, b); }))) return { v: 'wrong', fb: e.fb };
    if ((e = list(j.near, ws, exact))) return { v: 'close', fb: e.fb };
    /* a chance said out loud: 1 in 64 */
    if (/^\d+\/\d+$/.test(spec.l)) typed = typed.replace(/^\s*(\w+)\s+(?:in|of)\s+(?:every\s+)?([\w -]+?)\s*$/i, function (m, a, b) { a = spellNumbers(a); b = spellNumbers(b); return /^\d+$/.test(a) && /^\d+$/.test(b) ? a + '/' + b : m; });
    var t = readNumber(typed);
    if (!t || isNaN(t.v)) return { v: 'form', msg: 'number' };
    var L = labelValue(spec.l), un = t.rest, v = t.v, pct = false;
    /* 60% for 3/5 */
    if (/^\s*(%|per ?cent)/i.test(un) && !(spec.u && spec.u.indexOf('percent') >= 0)) { if (Math.abs(spec.v) <= 1) { v = v / 100; pct = true; } un = un.replace(/^\s*(%|per ?cent)/i, ''); }
    var U = units(un, spec, q);
    if (U && U.times) {
      if (same(v * U.times, spec.v, 0.02)) return { v: 'form', msg: 'unit', arg: spec.u[0] };
      return miss(v, j, 0.006) || { v: 'wrong' };
    }
    if (U === 'junk') return { v: 'wrong' };
    var right = same(v, L);
    for (i = 0; spec.alt && i < spec.alt.length; i++) right = right || same(v, labelValue(spec.alt[i]));
    if (!right && spec.tol && same(v, spec.v, spec.tol)) right = true;
    if (right) {
      if (U === 'wrong') return { v: 'wrong', msg: spec.u ? 'badunit' : 'nounit' };
      if (U === 'words') return { v: 'close' };
      if (spec.sci && t.k !== 'sci') return { v: 'form', msg: 'sci' };
      if (t.k === 'messy') return { v: 'form', msg: 'simple' };
      if (!spec.sci && t.k === 'sci') return { v: 'form', msg: 'nosci' };
      if (pct || t.k !== 'dec' || !/[√π]/.test(spec.l)) return { v: 'right' };
    }
    if ((e = miss(v, j, 1e-9))) return e;
    /* the working is right, the form is not */
    var dec = (t.s.split('.')[1] || '').length, plainNum = t.k === 'dec' || t.k === 'int';
    /* the exact value rounded to as many places as were typed */
    var rounded = plainNum && Math.abs(v - spec.v) <= 0.5001 * Math.pow(10, -dec) && figures(t.s) > (spec.rnd ? 0 : 1);
    if (spec.rnd && rounded) return { v: 'form', msg: 'round' };
    if (spec.rnd && !same(v, L) && same(v, spec.v, 0.02)) {
      var f = figures(spec.l), m = t.k === 'dec' || t.k === 'int' || t.k === 'sci' ? figures(t.s.replace(/[*x].*$/, '')) : 99;
      if (m > f) return same(v, spec.v, 0.004) ? { v: 'form', msg: 'round' } : { v: 'wrong' };
      if (m < f) return { v: 'form', msg: 'round' };
      return Math.abs(v) < Math.abs(spec.v) && same(v, spec.v, Math.pow(10, 1 - f)) ? { v: 'wrong', msg: 'cut' } : { v: 'wrong' };
    }
    if (spec.sci && same(v, spec.v, 0.02)) return { v: 'form', msg: 'round' };
    if (/[√π/]/.test(spec.l) && plainNum && (rounded || (t.k === 'dec' && (Math.abs(v - spec.v) <= Math.pow(10, -dec) * 1.001 || same(v, spec.v, 0.01))))) {
      return { v: 'form', msg: /√/.test(spec.l) ? 'root' : /π/.test(spec.l) ? 'pi' : 'exact' };
    }
    if (!spec.rnd && t.k === 'dec' && !miss(v, j, 0.006) && same(v, spec.v, 0.006)) return { v: 'form', msg: 'near' };
    return miss(v, j, 0.006) || hint(v, spec, L);
  }

  /* an expected wrong number, with its own line: the exact one first, then one that differs only by its rounding */
  function miss(v, j, tol) {
    for (var r = 1e-9; ; r = tol) {
      for (var i = 0; j.no && i < j.no.length; i++) {
        var e = j.no[i];
        if (e.n !== undefined && (same(v, e.n, r) || same(v, labelValue(e.l), r))) return { v: 'wrong', fb: e.fb };
        for (var k = 0; e.w && k < e.w.length; k++) if (/^-?[\d.,/√π]+$/.test(e.w[k]) && same(v, labelValue(e.w[k]), r)) return { v: 'wrong', fb: e.fb };
      }
      if (r === tol) return null;
    }
  }

  function hint(v, spec, L) {
    if (v && same(v, -L, 0.006)) return { v: 'wrong', msg: 'sign' };
    if (v && !spec.u && !/[√π]/.test(spec.l) && L !== 1 && same(v, 1 / L, 0.006)) return { v: 'wrong', msg: 'flip' };
    var p = v && L && v / L > 0 ? Math.log(v / L) / Math.LN10 : 0.5;
    if (Math.abs(p) > 0.9 && Math.abs(p - Math.round(p)) < 0.003 && (figures(spec.l) > 1 || spec.sci)) return { v: 'wrong', msg: 'power' };
    return { v: 'wrong' };
  }

  /* ---------------------------------------------------------- several parts */

  function pieces(typed, n, isNum) {
    var s = typed.replace(/(\d),(?=\d{3}\b(?!\d))/g, isNum ? '$1' : '$1,');
    /* brackets that hold a pair, not the argument of a root */
    if (isNum) s = s.replace(/(^|[^t√\s])?\s*\(([^()]*,[^()]*)\)/g, '$1, $2, ');
    var p = s.split(/[,;\n&]+|\band\b|\bthen\b|\bor\b/i).map(function (x) { return x.trim(); }).filter(function (x) { return /[a-z0-9½π√]/i.test(x); });
    if (p.length < n && isNum) {
      var q = [];
      p.forEach(function (x) { q = q.concat(/^-?\S+(\s+-?[\d√.]\S*)+$/.test(x) && !/^-?\d+\s+\d+\/\d+$/.test(x) ? x.split(/\s+/) : [x]); });
      p = q;
    }
    return p;
  }

  function multi(j, typed, q, nt) {
    typed = typed.replace(/[αβγδ]/g, function (c) { return GREEK[c]; })
      .replace(/((?:\b[a-z]\s*(?:=|equals\b|is\b)\s*)?)(?:±|\+\/?-|plus or minus|plus and minus)\s*([\d./√]+)/gi, '$1$2, $1-$2');
    /* a y-intercept given as a point: (0, -11/3) */
    if (j.vars && j.vars[0] === 'slope') typed = typed.replace(/\(\s*0\s*,([^()]*)\)/g, '$1');
    if (!/[a-z0-9]/i.test(typed)) return { v: 'empty' };
    var n = j.parts.length, isNum = j.parts.some(function (p) { return p.t === 'n'; }), allNum = j.parts.every(function (p) { return p.t === 'n'; });
    /* the parts are equations, x = 4/3 and y = 4/3: the letter belongs to the answer, and "x = 4/3, -4/3" are two of them */
    var isEq = j.parts[0].t === 'w' && /^[a-z]=/.test(j.parts[0].ok[0]);
    /* "one of each", "6 at 92 degrees" */
    if (allNum) typed = typed.replace(/^\s*(\S+)\s+(?:of\s+)?each\s*$/i, '$1, $1').replace(/(\S)\s+at\s+(?=[-\d])/gi, '$1, ');
    if (isEq) { typed = spellNumbers(typed.replace(/\b(equals|is)\b/gi, '=')).replace(/\s+(?=[a-z]\s*=)/gi, ', '); isNum = allNum = true; }
    var seg = pieces(typed, n, isNum), used = {}, i, k, got = 0, form = null, wrongOrder = 0;
    var none = { };
    var LABEL = { r: 'radius', radius: 'radius', h: 'x', k: 'y', x: 'x', y: 'y', z: 'z', sine: 'sine', sin: 'sine', tangent: 'tangent', tan: 'tangent', center: '', centre: '', slope: 'slope', m: 'slope', b: 'y', 'y-intercept': 'y', 'y intercept': 'y', smallest: '', largest: '', smaller: '', larger: '', least: '', greatest: '', value: 'value', 'absolute value': 'value', modulus: 'value', magnitude: 'value', length: 'value', angle: 'angle', argument: 'angle', horizontal: 'horizontal', vertical: 'vertical' };
    var at = seg.map(function (s) {
      var m = /^(?:the\s+)?(radius|centre|center|sine|sin|tangent|tan|slope|y[- ]intercept|smallest|largest|smaller|larger|least|greatest|absolute value|value|modulus|magnitude|length|angle|argument|(?:horizontal|vertical)(?=(?:\s+asymptotes?)?\s*(?:=|is|:|\d))|[rhkxyzmb])\b\s*(?:asymptotes?\s*)?(?:of\s+(?=[-\d(√]))?(?:theta\s*)?(?:=|is|:)?\s*/i.exec(s);
      return m && (m[1].length > 1 || /=|is|:/.test(m[0])) ? [LABEL[m[1].toLowerCase()], s.slice(m[0].length)] : ['', s];
    }).filter(function (a) { return /[a-z0-9½π√]/i.test(a[1]); });
    if (isEq) {
      if (!at.some(function (a) { return a[0]; })) return { v: 'form', msg: 'line' };
      at.forEach(function (a, x) { a[0] = a[0] || at[x ? x - 1 : 0][0]; });
      at = at.map(function (a) { return ['', a[0] + '=' + a[1].trim()]; });
    }
    var check = function (p, s) {
      if (isEq) { var l = p.ok[0].slice(2); return s.charAt(0) === p.ok[0].charAt(0) ? number({ l: l, v: labelValue(l) }, none, s.slice(2), q) : { v: 'wrong' }; }
      return p.t === 'n' ? number(p, none, s, q) : term(p.ok, none, s, q, nt);
    };
    /* a piece that is word for word an expected wrong answer is never taken for a misspelled right one */
    var known = at.map(function (a) {
      var ws = words(a[1]);
      return !!list([].concat(j.no || [], j.near || [], j.ask || []), ws, function (x, y) { return /[a-z]/i.test(y) && key(x) === key(words(y)); });
    });
    var res = [];
    if (j.ord) {
      var named = j.vars && at.some(function (a) { return a[0]; });
      /* the pieces without a name fill the parts that nobody named, in order */
      var free = at.map(function (a, x) { return a[0] ? -1 : x; }).filter(function (x) { return x >= 0; });
      for (i = 0; i < n; i++) {
        var idx = i;
        if (named) { idx = -1; at.forEach(function (a, x) { if (a[0] === j.vars[i]) idx = x; }); if (idx < 0 && free.length) idx = free.shift(); }
        res[i] = idx >= 0 && at[idx] ? check(j.parts[i], at[idx][1]) : { v: 'empty' };
        if (idx >= 0 && res[i].v !== 'empty') used[idx] = res[i].v === 'right' || res[i].v === 'form' ? 1 : 0;
      }
      if (res.some(function (r) { return r.v !== 'right'; })) {
        wrongOrder = j.parts.every(function (p) { return at.some(function (a) { return check(p, a[1]).v === 'right'; }); });
      }
    } else {
      for (i = 0; i < n; i++) {
        res[i] = { v: 'empty' };
        for (k = 0; k < at.length; k++) {
          if (used[k] || known[k]) continue;
          var r = check(j.parts[i], at[k][1]);
          if (r.v === 'right' || r.v === 'form' || r.v === 'close') { if (res[i].v !== 'right') { res[i] = r; res[i].k = k; } if (r.v === 'right') break; }
        }
        if (res[i].k !== undefined) used[res[i].k] = 1;
      }
      /* words with nothing between them: "deuterium tritium" */
      if (!allNum && res.some(function (r) { return r.v === 'empty'; })) {
        var ws = words(typed), left = ws.slice();
        var all = j.parts.map(function (p) {
          if (p.t === 'n') return res[j.parts.indexOf(p)].v === 'right';
          return p.ok.some(function (o) { var f = words(o), x = inside(left, f); if (x < 0) return false; left.splice(x, f.length, '|'); return true; });
        });
        if (all.every(Boolean) && !core(left.filter(function (w) { return w !== '|' && w !== 'and'; }), q).length) return { v: 'right' };
      }
    }
    res.forEach(function (r) { if (r.v === 'right') got++; if (r.v === 'form') form = r; });
    var extra = at.filter(function (a, x) { return !used[x]; });
    /* a wrong pair of numbers with a line of its own */
    var row = function (x) { var d = (x.replace(/[−–]/g, '-').match(/-?\s*[\d./]+/g) || []).map(function (d) { return d.replace(/\s/g, ''); }); return (j.ord ? d : d.sort()).join(' '); };
    var all = got === n && !(extra.length && at.length > n);
    if (all) return { v: 'right' };
    if (allNum) for (i = 0; j.no && i < j.no.length; i++) for (k = 0; j.no[i].w && k < j.no[i].w.length; k++) if (/ and |,/.test(j.no[i].w[k]) && row(j.no[i].w[k]) === row(typed)) return { v: 'wrong', fb: j.no[i].fb };
    if (got === n) return { v: 'wrong', msg: 'extra', arg: n };
    /* the line for the part that is wrong */
    for (k = 0; k < extra.length; k++) {
      var e = !isEq && isNum && readNumber(extra[k][1]) ? miss(readNumber(extra[k][1]).v, j, 0.006) : null;
      if (!e) { var t = term(['\u0001'], { no: j.no, near: j.near, ask: j.ask }, extra[k][1], {}, nt); if (t.fb !== undefined) e = t; }
      if (e) return e;
    }
    if (wrongOrder) return { v: 'wrong', msg: 'order' };
    if (got + res.filter(function (r) { return r.v === 'form'; }).length === n) return form;
    if (got + res.filter(function (r) { return r.v === 'close'; }).length === n) return { v: 'close' };
    if (seg.length < n && got === seg.length) return { v: 'wrong', msg: 'more', arg: n };
    if (got) return { v: 'wrong', msg: 'part', arg: at.filter(function (a, x) { return used[x] === 1; }).map(function (a) { return a[1]; }).join(' and ') };
    if (allNum && !seg.some(function (s) { return readNumber(s); })) return { v: 'form', msg: 'number' };
    return { v: 'wrong' };
  }

  /* ------------------------------------------------------------ expressions */

  var POINTS = [0.7, 1.9, -2.3, 3.1];

  /* an expression as a list of its terms, written one way: "9 * sqrt(3)" and "9 sqrt 3", "x²" and "x^2"; 0i is left out, 1i is i */
  function terms(x) {
    return x.toLowerCase().replace(/[\s*]/g, '').replace(/\^\((-?\d+)\)/g, '^$1').replace(/sqrt\((\d+)\)/g, 'sqrt$1').replace(/(^|[^^(])([-+])/g, '$1 $2').trim().split(' ')
      .map(function (t) { return t.replace(/^\+/, '').replace(/^(-?)1(?=[a-z])/, '$1')
        /* 3y^2x^2 is 3x^2y^2 */
        .replace(/^(-?[\d.]*)((?:[xy](?:\^\d+)?){2,})$/, function (m, n, v) { return n + v.match(/[xy](?:\^\d+)?/g).sort().join(''); }); }).filter(function (t) { return t && !/^-?0(?![.\d])/.test(t); });
  }

  /* a part of a + bi with a fraction in it, written one way: (13/10)i, 13i/10 and 1.3i */
  function plainPart(t) {
    var f = /^(-?)(\d+)(i?)\/(\d+)(i?)$/.exec(t = t.replace(/[()]/g, '')), d = /^(-?)(\d*\.\d{1,4})(i?)$/.exec(t);
    if (f) return f[1] + f[2] + '/' + f[4] + (f[3] || f[5]);
    if (!d) return t;
    var n = Math.round(+d[2] * 1e4), a = n, b = 1e4, c;
    while (b) { c = a % b; a = b; b = c; }
    return d[1] + n / a + (a === 1e4 ? '' : '/' + 1e4 / a) + d[3];
  }

  function mathWords(s) {
    return plain(s).replace(/\bsquared\b|\bto the (second|2nd)( power)?\b/gi, '^2').replace(/\bcubed\b|\bto the (third|3rd)( power)?\b/gi, '^3').replace(/\bto the (fourth|4th)( power)?\b/gi, '^4').replace(/\bto the (fifth|5th)( power)?\b/gi, '^5').replace(/\bto the (sixth|6th)( power)?\b/gi, '^6').replace(/\bplus\b/gi, '+').replace(/\bminus\b/gi, '-').replace(/\btimes\b/gi, '*').replace(/\s+/g, ' ').trim();
  }

  /* an equation in x and y that is not solved for y, such as x^2 + y^2 = 256: the same curve, and written that way */
  function equation(j, typed) {
    var names = { x: 1, y: 1 }, AT = [[0.7, 1.9], [2.3, -1.1], [-3.1, 0.4], [5.2, 6.7]];
    var read = function (s) {
      var side = s.split('=');
      if (side.length !== 2) return null;
      var a = parse(side[0], names, true), b = parse(side[1], names, true);
      return a && b && !a.rest && !b.rest ? { a: side[0], b: side[1], f: AT.map(function (p) { var e = { x: p[0], y: p[1] }; return val(a.tree, e)[0] - val(b.tree, e)[0]; }) } : null;
    };
    var like = function (g, h) { var k = g.f[0] / h.f[0]; return isFinite(k) && k !== 0 && g.f.every(function (v, i) { return Math.abs(v - k * h.f[i]) < 1e-7 * (1 + Math.abs(v)); }); };
    var got = read(spellNumbers(mathWords(typed).replace(/\b(equals|is equal to|is)\b/gi, '='))), want = read(plain(j.x));
    if (!got) return { v: 'form', msg: 'eq' };
    if (like(got, want)) {
      var side = function (x) { return terms(x).sort().join(' '); }, a = side(got.a), b = side(got.b), c = side(want.a), d = side(want.b);
      return (a === c && b === d) || (a === d && b === c) ? { v: 'right' } : { v: 'form', msg: 'eqform' };
    }
    for (var i = 0; j.no && i < j.no.length; i++) for (var k = 0; k < j.no[i].x.length; k++) { var w = read(plain(j.no[i].x[k])); if (w && like(got, w)) return { v: 'wrong', fb: j.no[i].fb }; }
    return { v: 'wrong' };
  }

  function expression(j, typed) {
    if (!/[a-z0-9]/i.test(typed)) return { v: 'empty' };
    if (/=/.test(j.x)) return equation(j, typed);
    /* a number of one letter of the question, such as 16k: the letter is read as x, and a typed x is a times sign */
    var one1 = /^-?\d*([a-z])$/i.exec(j.x), L = one1 && !/[ijxye]/i.test(one1[1]) ? one1[1] : '';
    /* what may stand in it: a + bi, a vector ai + bj + ck (read with u, v, w), exact numbers with π, √ or e, or x and y */
    var isV = !L && /[jk]/.test(j.x), isC = !isV && /i/.test(j.x), isK = /[√π]|\de/.test(j.x);
    var names = isV ? { u: 1, v: 1, w: 1 } : isC ? { i: 1 } : isK ? { e: 1 } : { x: 1, y: 1 }, shape = isV ? 'ijk' : isC ? 'abi' : isK ? 'simple' : 'poly';
    var turn = function (s) {
      if (L) return s.replace(/(^|[^a-z])x(?![a-z])/gi, '$1*').replace(new RegExp('(^|[^a-z])' + L + '(?![a-z])', 'gi'), '$1x');
      if (isK) return s.replace(/(\d)\s*e(?![a-z])/gi, '$1*e ');
      return isV ? s.replace(/\b(i|j|k)(?:[- ]?hat)?\b|(\d)(i|j|k)(?:[- ]?hat)?\b/gi, function (m, a, d, b) { return (d || '') + { i: 'u', j: 'v', k: 'w' }[(a || b).toLowerCase()]; }) : s;
    };
    var tidyUp = function (s) { return turn(mathWords(s)); };
    var s = tidyUp(typed).replace(/\bequals\b/gi, '=');
    if (isC) s = s.replace(/j/gi, 'i');
    /* a minus between single letters is not a hyphen, as it is in twenty-one */
    s = spellNumbers(s.replace(/(^|[^a-z])([a-z])\s*-\s*(?=[a-z](?![a-z]))/gi, '$1$2 - '));
    /* a vector as a triple */
    var tr = isV && /^\s*[(<]?\s*([-\d./]+)\s*,\s*([-\d./]+)\s*,\s*([-\d./]+)\s*[)>]?\s*$/.exec(s);
    if (tr) s = (tr[1] + 'u+' + tr[2] + 'v+' + tr[3] + 'w').replace(/\+-/g, '-');
    var want = parse(turn(plain(j.x)), names, true).tree;
    var eq = function (a, b) {
      return POINTS.every(function (x) { x = isC || isV ? x : Math.abs(x); var at = { x: x, y: x + 0.37, u: x, v: x * x, w: 1 / x, e: Math.E }, p = val(a, at), r = val(b, at); return Math.abs(p[0] - r[0]) < 1e-7 && Math.abs(p[1] - r[1]) < 1e-7; });
    };
    var side = s.split('='), body = side[side.length - 1];
    if (L) {
      body = body.trim();
      if (/^\(?-?\d+\)?$/.test(body)) { if (j.bare) body += '*x'; else if (eq(parse(body + '*x', names, true).tree, want)) return { v: 'form', msg: 'letter' }; }
      /* k times 16 */
      body = body.replace(/^\(?x\)?\s*\*\s*\(?(-?\d+)\)?$/, '$1x');
    }
    if (!L && side.length === 2 && !/^\s*(y|f\s*\(\s*x\s*\)|z)\s*$/i.test(side[0])) {
      /* an equation that is not solved for y: the same line, written another way? */
      var l = parse(side[0], names, true), r = parse(side[1], names, true);
      if (l && r && !l.rest && !r.rest) {
        var ok = POINTS.every(function (x) { var y = val(want, { x: x })[0], a = val(l.tree, { x: x, y: y })[0] - val(r.tree, { x: x, y: y })[0], b = val(l.tree, { x: x, y: y + 1 })[0] - val(r.tree, { x: x, y: y + 1 })[0]; return Math.abs(a) < 1e-7 && Math.abs(b) > 1e-7; });
        if (ok) return { v: 'form', msg: 'solve' };
      }
      /* a line that stands upright, x = -2, where the slanted one is asked for */
      var up = function (x) { var m = /^\s*([a-z])\s*=\s*(.+)$/i.exec(x), p = m && parse(m[2], names, true); return p && !p.rest ? m[1].toLowerCase() + val(p.tree, { x: 1.7, y: 0.6 })[0].toFixed(6) : null; }, mine = up(s);
      for (var u = 0; mine && j.no && u < j.no.length; u++) if (j.no[u].x.some(function (x) { return up(turn(plain(x))) === mine; })) return { v: 'wrong', fb: j.no[u].fb };
      return { v: 'wrong' };
    }
    var t = parse(body, names, true);
    if (!t || t.rest) return { v: 'form', msg: L ? 'letter' : isK ? 'number' : shape };
    if (eq(t.tree, want)) {
      var got = terms(body), ask = terms(turn(plain(j.x)));
      if (isV || isK) { got.sort(); ask.sort(); }
      if (isC) { got = got.map(plainPart); ask = ask.map(plainPart); }
      return got.join(' ') === ask.join(' ') ? { v: 'right' } : { v: 'form', msg: shape };
    }
    for (var i = 0; j.no && i < j.no.length; i++) {
      for (var k = 0; k < j.no[i].x.length; k++) {
        var e = parse(turn(plain(j.no[i].x[k])).replace(/^y\s*=/, ''), names, true);
        if (e && eq(t.tree, e.tree)) return { v: 'wrong', fb: j.no[i].fb };
      }
    }
    if (isK && same(val(t.tree, { e: Math.E })[0], val(want, { e: Math.E })[0], 0.01)) return { v: 'form', msg: /√/.test(j.x) ? 'root' : /π/.test(j.x) ? 'pi' : 'e' };
    return { v: 'wrong' };
  }

  /* ---------------------------------------------------------------- lists */

  /* identify all: a set; rank: an order. typed is a list of item numbers */
  function pick(item, picked) {
    var a = item.a, p = picked.slice();
    if (item.k === 'rank') {
      if (p.length < item.o.length) return { v: 'empty' };
      if (p.join() === a.join()) return { v: 'right' };
      return { v: 'wrong', msg: p.join() === a.slice().reverse().join() ? 'backwards' : 'rank' };
    }
    p.sort();
    if (p.join() === a.slice().sort().join()) return { v: 'right' };
    var out = p.filter(function (x) { return a.indexOf(x) < 0; }), missed = a.filter(function (x) { return p.indexOf(x) < 0; });
    return { v: 'wrong', msg: out.length && missed.length ? 'both' : out.length ? 'toomany' : 'toofew', out: out, missed: missed };
  }

  /* ------------------------------------------------- a choice given in words */

  /* rule 3-3: a multiple-choice question is answered with the letter or with the words of the choice, exactly as they are in the
     question or as they are read; a value may be written in any usual way. Used after a buzz that came before all the choices were read.
     k is the choice that was meant, or -1. 'close': some of its words, and the student compares */
  function shown(t) { return (typeof t === 'string' ? t : t[0]).replace(/<sup>(.*?)<\/sup>/g, '^($1)').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); }
  function spoken(t) { return typeof t === 'string' ? shown(t) : t[1]; }
  /* the same signs in the same order, whatever the spaces and brackets */
  function signs(s) { return mathWords(s).normalize('NFKD').toLowerCase().replace(/\bequals\b/g, '=').replace(/\bover\b|\bdivided by\b/g, '/').replace(/[\s^(){}*]/g, ''); }
  function value(s) {
    s = s.replace(/^(a|one|\d+)\s+(hundred|thousand|million|billion)$/i, function (m, a, b) { return (+a || 1) * { hundred: 1e2, thousand: 1e3, million: 1e6, billion: 1e9 }[b.toLowerCase()]; });
    var p = parse(plain(s, true), {}, false);
    return p && !p.rest ? val(p.tree)[0] : null;
  }

  function choice(item, typed) {
    typed = String(typed).replace(/\s+/g, ' ').trim();
    if (!/[a-z0-9π√]/i.test(typed)) return { v: 'empty', k: -1 };
    var opt = item.o.map(function (o) { return o.map(shown).join(' '); }), said = item.o.map(function (o) { return o.map(spoken).join(' '); }), a = item.a, k, r;
    var core = typed.replace(/^(?:the answer is|it is|it's|its|is|the)\s+/i, '').replace(/\s*\.$/, ''), t = signs(core), n = value(core);
    var take = function (k) { return k === a ? { v: 'right', k: k } : { v: 'wrong', k: k }; };
    var letter = /^\(?([wxyz])\s*(?:[).:,].*)?$/i.exec(core);
    if (letter) return take('wxyz'.indexOf(letter[1].toLowerCase()));
    for (k = 0; k < 4; k++) if (signs(opt[k]) === t || signs(said[k]) === t) return take(k);
    if (n !== null) for (k = 0; k < 4; k++) if (value(opt[k]) !== null && same(value(opt[k]), n)) return take(k);
    /* in a formula with a plus or a minus the words alone do not tell the choices apart */
    if (opt.some(function (o) { return /[\w)] [+−] [\w(]/.test(o); })) {
      var all = function (s) { return s.replace(/[^a-z0-9]/g, '').split('').sort().join(''); };
      return { v: all(t) === all(signs(opt[a])) ? 'close' : 'wrong', k: -1 };
    }
    r = term([opt[a], said[a]], { no: item.o.map(function (o, k) { return { w: k === a ? [] : [opt[k], said[k]], fb: k }; }) }, core, {}, {});
    return r.v === 'right' ? { v: 'right', k: a, spell: r.spell } : r.v === 'wrong' && r.fb !== undefined ? take(r.fb) : { v: r.v === 'close' ? 'close' : 'wrong', k: -1 };
  }

  /* --------------------------------------------------------------- the lot */

  var SAY = {
    repeat: 'Those words are already in the question. What is it asking for?',
    number: 'The answer is a number.',
    simple: 'The value is right. Science Bowl wants it in simplest form.',
    exact: 'That is a rounded value. Give the exact answer, as a fraction.',
    root: 'That is a rounded value. Give the exact answer, with the square root in it.',
    pi: 'That is a rounded value. Give the exact answer, with π in it.',
    e: 'That is a rounded value. Give the exact answer, with e in it.',
    round: 'The working is right. Round it the way the question asks.',
    near: 'Very close. Check the last step of the arithmetic, or the rounding.',
    sci: 'The value is right. The question asks for scientific notation, such as 3.2 × 10⁵.',
    nosci: 'The value is right. Science Bowl wants an ordinary number unless the question asks for scientific notation.',
    unit: 'That is the right amount, but the question asks for another unit ({}).',
    poly: 'Write it in standard form: the highest power first, with like terms put together.',
    line: 'Give an equation for each line, such as x = 2.',
    letter: 'Write it as a number times the letter in the question.',
    eq: 'Write it as an equation in x and y.',
    eqform: 'That is the right curve. Write it in standard form, with a single number on the right.',
    solve: 'That is the right line. Solve it for y.',
    ijk: 'Write it with the unit vectors: a number of i, a number of j and a number of k.',
    abi: 'Write it as a + bi: the plain number first, then the part with i.',
    badunit: 'The number is right, but the unit is not. A unit is optional, and it has to be right if you give one.',
    nounit: 'The number is right, but this answer has no unit.',
    cut: 'That number was cut off, not rounded. Look at the next digit.',
    sign: 'The size is right. Check the sign.',
    flip: 'That is the ratio upside down.',
    power: 'The digits are right, but the decimal point is in the wrong place. Check the powers of ten and the units.',
    order: 'Those are the right values, in the wrong order. Give them in the order the question asks.',
    more: 'The question asks for {} answers.',
    extra: 'The question asks for {} answers only.',
    part: '{} is right. The rest is not.',
    backwards: 'That is the right order, backwards. Read again which end comes first.',
    rank: 'Not in that order yet.',
    toomany: 'Everything true is there, but so is something that is not.',
    toofew: 'What you chose is right, but something is missing.',
    both: 'One you chose does not belong, and one that belongs is missing.',
    first: 'In a round only your first answer counts, so that is the one judged here.'
  };

  function check(item, typed) {
    var j = item.j, q = questionWords(item), nt = item._nt;
    if (!nt) { nt = {}; (j.nt || []).forEach(function (w) { nt[one(w)] = 1; }); Object.defineProperty(item, '_nt', { value: nt }); }
    typed = String(typed).replace(/\s+/g, ' ').trim();
    if (!typed) return { v: 'empty' };
    /* signs asked for: "+, +" and "-y" are read as they would be said */
    if (j.t === 'w' && /positive|negative/.test(j.ok[0])) typed = typed.replace(/(^|[\s,(])\+(?=$|[\s,)])/g, '$1positive').replace(/(^|[\s,(])[-−–](?=$|[\s,)])/g, '$1negative').replace(/(^|[\s,(])\+\s*(?=[xyz](?![a-z]))/gi, '$1positive ').replace(/(^|[\s,(])[-−–]\s*(?=[xyz](?![a-z]))/gi, '$1negative ');
    var r = j.t === 'w' ? term(j.ok, j, typed, q, nt) : j.t === 'n' ? number(j, j, typed, q) : j.t === 'm' ? multi(j, typed, q, nt) : expression(j, typed);
    return r;
  }

  function say(r) { return r.msg ? SAY[r.msg].replace('{}', r.arg === undefined ? '' : String(r.arg)) : ''; }

  return { check: check, pick: pick, choice: choice, say: say, SAY: SAY, words: words, one: one, dist: dist, slack: slack, reach: reach, readNumber: readNumber, sound: sound, unit: unit };
})();
if (typeof module !== 'undefined') module.exports = Judge;
