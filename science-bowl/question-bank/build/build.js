#!/usr/bin/env node
/* build.js: turns the feedback files into the data of the practice package and into questions.json.
 *
 *   node build.js            writes ../questions.json and the package's src/js/data.js
 *   node build.js --say      prints every word whose spoken form differs from what is shown, to read through
 *
 * raw/doe-2018-2022.json   every question of DOE Sample Sets 12 to 17, as extracted from the PDF files
 * questions/<category>.txt the questions that are used, with the feedback written for them (the format is in the README)
 * questions/families/       the families: which questions share an idea, and the variations that a missed one comes back as.
 *                          A variation is a question of the DOE that is not asked otherwise, or one written here
 * questions/first-try.txt  one more, for the guided first question of the package: never counted and not in questions.json
 * build/serials.json       a number for each question that never changes, because students' saves use it
 *
 * The wording of a question, its choices and its official answer always come from the raw file by its key, so nothing is
 * typed twice. Every number in an answer or an expected wrong answer is computed from the calculation beside it.
 */
'use strict';
const fs = require('fs'), path = require('path');
const { toMathML } = require('./tex.js');
const T = require('./text.js');
const FIXES = require('./fixes.js');
const J = require('../../high-school/science-bowl-practice-scorm/src/js/judge.js');
const LOOK = fs.existsSync(path.join(__dirname, 'lookalikes.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'lookalikes.json'), 'utf8')) : {};

const BANK = path.join(__dirname, '..');
const PKG = path.join(BANK, '..', 'high-school', 'science-bowl-practice-scorm');
const CATS = [['bio', 'Biology', 'biology'], ['chem', 'Chemistry', 'chemistry'], ['phys', 'Physics', 'physics'],
  ['math', 'Mathematics', 'mathematics'], ['es', 'Earth and Space Science', 'earth-and-space'], ['en', 'Energy', 'energy']];

const RAW = {};
JSON.parse(fs.readFileSync(path.join(BANK, 'raw', 'doe-2018-2022.json'), 'utf8')).forEach((r) => { RAW[r.set + '.' + r.round + '.' + r.n + r.tb] = r; });

const fail = (m) => { throw new Error(m); };

/* ---------------------------------------------------------------- the DOE's wording */

/* the repairs that every question gets; `log` collects them for the README */
function clean(s, key, log) {
  const note = (a, b) => { if (log) log.push([key, a.trim(), b.trim()]); };
  s = s.replace(/’|‘/g, "'").replace(/“|”/g, '"').replace(/\s+/g, ' ').trim();
  s = s.replace(/([A-Za-z])- (?!(?:and|or|to)\b)([a-z])/g, (m, a, b) => { note(m, a + '-' + b); return a + '-' + b; });
  s = s.replace(/\}(?=[a-z=])/g, (m) => { note('}', '} '); return '} '; }).replace(/(\w) \^\{/g, (m, a) => { note(m, a + '^{'); return a + '^{'; });
  return s;
}

/* [guides] come out of the text and are kept as [word, how to say it] */
function guides(s) {
  const say = [];
  const out = s.replace(/\s*\[([^\]]+)\]/g, (m, g, at, all) => {
    if (/_\{/.test(g)) return m; /* a complex ion, [Cu(CN)_{4}], not a guide */
    if (/^(He|Ne|Ar|Kr|Xe|Rn)$/.test(g)) return m; /* a noble gas core, [Ar] 3d^{6}, not a guide */
    if (/short pause/.test(g)) return ''; /* a whole configuration spelled out: text.js reads those */
    const before = all.slice(0, at).replace(/\[[^\]]+\]/g, '');
    let w = /(\S+)$/.exec(before)[1].replace(/^["(]+|[,.;:?!)"]+$/g, '');
    if (w === 'I') w = /(\S+ \S+)$/.exec(before)[1];
    say.push([w, g.replace(/- /g, '-').replace(/ – /g, ' ').trim()]);
    return '';
  });
  return [out, say];
}

/* "1) ...; 2) ...": the list of an identify-all or ranking question */
function splitList(q) {
  const at = q.search(/ 1\) /);
  if (at < 0) return null;
  const items = q.slice(at).split(/[;:,.]?\s*\b\d\) /).slice(1).map((s) => s.trim().replace(/[.;:]$/, ''));
  return [q.slice(0, at).trim(), items];
}

/* ---------------------------------------------------------------- the feedback files */

function parse(file, cat) {
  const out = [];
  let cur = null;
  fs.readFileSync(path.join(BANK, 'questions', file + '.txt'), 'utf8').split('\n').forEach((ln, i) => {
    if (!ln.trim()) return;
    const m = /^@ (\d+)\.(\d+)\.(\d+)([TB]) (.+)$/.exec(ln);
    if (m) { cur = { key: m[1] + '.' + m[2] + '.' + m[3] + m[4], topic: m[5].trim(), cat, lines: [], at: file + ':' + (i + 1) }; out.push(cur); return; }
    const c = /^(\S+) (.*\S)\s*$/.exec(ln);
    if (!cur || !c) fail(file + ':' + (i + 1) + ' cannot be read: ' + ln);
    cur.lines.push([c[1], c[2], file + ':' + (i + 1)]);
  });
  return out;
}

/* questions/families/<category>.txt. A family: "= id Name :: its questions", then its variations, each like a question of the
 * bank. One that was written here has an id of its own, "@ id.1T Topic", its wording on a Q line, choices on a P line
 * ("a | b | c | d") and, for choices and lists, the key on a K line */
function families(file, cat) {
  const out = [], vars = [];
  let fam = null, cur = null;
  const f = path.join(BANK, 'questions', 'families', file + '.txt');
  if (!fs.existsSync(f)) return { out, vars };
  fs.readFileSync(f, 'utf8').split('\n').forEach((ln, i) => {
    const at = 'families/' + file + ':' + (i + 1);
    if (!ln.trim()) return;
    let m = /^= ([a-z][a-z-]*) (.+?) :: (.+)$/.exec(ln);
    if (m) { fam = { id: m[1], name: m[2], cat, main: m[3].trim().split(/\s+/), vars: [], at }; out.push(fam); cur = null; return; }
    m = /^@ (\S+) (.+)$/.exec(ln);
    if (m) {
      if (!fam) fail(at + ' has no family');
      const own = /^([a-z][a-z-]*)\.[1-9][TB]$/.exec(m[1]);
      if (own ? own[1] !== fam.id : !RAW[m[1]]) fail(at + ' ' + m[1] + ' does not belong here');
      cur = { key: m[1], topic: m[2].trim(), cat, lines: [], at, fam: fam.id, va: own ? 2 : 1 };
      fam.vars.push(m[1]); vars.push(cur); return;
    }
    const c = /^(\S+) (.*\S)\s*$/.exec(ln);
    if (!cur || !c) fail(at + ' cannot be read: ' + ln);
    if (cur.va === 2 && /^[QPK]$/.test(c[1])) { cur[c[1]] = c[2]; return; }
    cur.lines.push([c[1], c[2], at]);
  });
  vars.filter((e) => e.va === 2).forEach((e) => {
    if (!e.Q) fail(e.at + ' ' + e.key + ' has no Q line');
    const o = e.P && e.P.split(' | ');
    if (o && o.length !== 4) fail(e.at + ' ' + e.key + ' has ' + o.length + ' choices');
    e.raw = { cat, tb: e.key.slice(-1), fmt: o ? 'MC' : 'SA', q: e.Q, o: o && { W: o[0], X: o[1], Y: o[2], Z: o[3] }, a: e.K || '' };
  });
  return { out, vars };
}

/* Wording changed on the index page (content/overrides.json): the clue, the explanation and any feedback line. The index
 * page shows CO₂ and 10⁻³ where these files have CO_2 and 10^{-3}, so the edited text is turned back first. */
let EDITS = (() => {
  const f = path.join(BANK, '..', '..', 'content', 'overrides.json');
  if (!fs.existsSync(f)) return {};
  const d = JSON.parse(fs.readFileSync(f, 'utf8'));
  return d.edits || d;
})();
const SUB = '₀₁₂₃₄₅₆₇₈₉₊₋', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻';
function unplain(s) {
  const back = (from) => (m) => [...m].map((c) => '0123456789+-'[from.indexOf(c)]).join('');
  return s.trim().replace(/\s+/g, ' ').replace(/ᵗʰ/g, '^{th}')
    .replace(new RegExp('[' + SUB + ']+', 'g'), (m) => '_{' + back(SUB)(m) + '}')
    .replace(new RegExp('[' + SUP + ']+', 'g'), (m) => '^{' + back(SUP)(m) + '}')
    .replace(/_([a-z]{2,})/g, '_{$1}').replace(/([_^])\(([^()]+)\)/g, '$1{$2}');
}
function edit(e) {
  const ch = EDITS[e.key];
  if (!ch) return e;
  Object.keys(ch).forEach((f) => {
    const m = /^(no|near|ask)(\d+)$/.exec(f), one = { clue: 'C', explanation: 'Y', why: 'Y' }[f] || (/^fb([WXYZ1-9])$/.exec(f) || [])[1];
    const txt = unplain(ch[f]);
    if (f === 'fit') {
      const line = e.lines.find((l) => l[0] === 'O') || fail(e.at + ' ' + e.key + ': the edit "fit" has no line');
      line[1] = line[1].replace(/ :: .+$/, () => ' :: ' + txt);
    } else if (m) {
      const line = e.lines.filter((l) => l[0] === { no: '-', near: '~', ask: '?' }[m[1]])[m[2] - 1] || fail(e.at + ' ' + e.key + ': the edit "' + f + '" has no line');
      line[1] = line[1].replace(/ :: .+$/, () => ' :: ' + txt);
      /* in a multiple choice question a Y line before the clue is about choice Y, and one after it is the explanation */
    } else if (one) ((one === 'Y' && f !== 'fbY' ? e.lines.slice().reverse() : e.lines).find((l) => l[0] === one) || fail(e.at + ' ' + e.key + ': the edit "' + f + '" has no line'))[1] = txt;
    else fail(e.key + ': "' + f + '" cannot be edited here; change it in question-bank/questions/');
  });
  return e;
}

const calc = (src) => Function('"use strict"; return (' + src + ')')();
const forms = (s) => s.split(' = ').map((x) => x.trim()).filter(Boolean);

/* "label {calc} round tol 0.02 u: m = meters w: unity also: 0.5 = 1/2 alt: -9" */
function number(src, at) {
  const m = /^(\S+)(?: (\{.*?\})(?= |$))?(.*)$/.exec(src);
  const o = { t: 'n', l: m[1] };
  let c = m[2], rest = m[3] || '';
  /* the braces may hold braces: match them by counting */
  const open = src.indexOf('{');
  if (open >= 0) {
    let d = 0, j = open;
    for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}' && !--d) break; }
    c = src.slice(open + 1, j); rest = src.slice(j + 1);
  } else fail(at + ' has no {calculation}: ' + src);
  o.calc = c;
  o.v = calc(c);
  if (typeof o.v !== 'number' || !isFinite(o.v)) fail(at + ' does not give a number: ' + c);
  rest.split(/ (?=(?:round|sci|tol|u:|w:|also:|alt:|vars:)(?: |$))/).forEach((p) => {
    p = p.trim();
    if (!p) return;
    const k = /^(round|sci|tol|u:|w:|also:|alt:|vars:) ?(.*)$/.exec(p);
    if (!k) fail(at + ' cannot be read: ' + p);
    if (k[1] === 'round') o.rnd = 1;
    else if (k[1] === 'sci') o.sci = 1;
    else if (k[1] === 'tol') o.tol = +k[2];
    else o[k[1][0] === 'a' ? (k[1] === 'also:' ? 'also' : 'alt') : k[1][0]] = forms(k[2]);
  });
  return o;
}

function compile(e) {
  const r = e.raw || RAW[e.key] || fail(e.at + ' no such question: ' + e.key);
  if (r.cat !== e.cat) fail(e.at + ' is a ' + r.cat + ' question');
  const it = { id: e.key, cat: e.cat, t: e.topic, tb: r.tb, yr: r.year, set: r.set, rd: r.round, num: r.n };
  if (e.va) { it.va = e.va; it.g = e.fam; }
  const src = { q: r.q, o: r.o, a: r.a };
  const log = [];
  let q = r.q;
  const opts = r.fmt === 'MC' ? ['W', 'X', 'Y', 'Z'].map((k) => r.o[k]) : [];
  (FIXES[e.key] || []).forEach(([a, b]) => {
    let used = false;
    if (q.includes(a)) { q = q.replace(a, b); used = true; }
    opts.forEach((o, i) => { if (o.includes(a)) { opts[i] = o.replace(a, b); used = true; } });
    if (!used) fail(e.at + ' fixes.js: "' + a + '" is not in the question');
    log.push([e.key, a, b]);
  });
  let say = [];
  [q, say] = guides(q);
  q = clean(q, e.key, log);
  const list = r.fmt === 'SA' ? splitList(q) : null;
  let choices = opts.map((o) => { const g = guides(o); say = say.concat(g[1]); return clean(g[0], e.key, log); });
  let stem = q;
  if (list) { stem = list[0]; choices = list[1]; }
  it.w = T.tokens(stem);
  it.stem = stem;
  if (say.length) it.say = say;
  if (choices.length) it.o = choices.map((c) => T.tokens(c));
  it.choices = choices;

  /* -------------------------------------------- the lines */
  const L = {};
  let clue = false;
  const no = [], near = [], ask = [], reasons = [], steps = [];
  const isMC = r.fmt === 'MC';
  e.lines.forEach(([k, v, at]) => {
    if (isMC && !clue && /^[WXYZ]$/.test(k)) { no['WXYZ'.indexOf(k)] = v; return; }
    if (/^[1-9]$/.test(k)) { reasons[+k - 1] = v; return; }
    if (k === 'S') { steps.push(v); return; }
    if (k === '-') { no.push([v, at]); return; }
    if (k === '~') { near.push([v, at]); return; }
    if (k === '?') { ask.push([v, at]); return; }
    if (k === 'C') clue = true;
    if (L[k]) fail(at + ' second ' + k + ' line');
    if (!/^(A|N|M|MO|E|O|C|Y|Z|F)$/.test(k)) fail(at + ' unknown line ' + k);
    L[k] = v;
  });
  ['C', 'Y', 'Z'].forEach((k) => { if (!L[k]) fail(e.at + ' ' + e.key + ' has no ' + k + ' line'); });
  if (L.O && !isMC) fail(e.at + ' ' + e.key + ': an O line is for multiple choice only');
  const pair = ([v, at]) => {
    const m = /^(.*?) :: (.+)$/.exec(v) || fail(at + ' has no " :: feedback"');
    return [m[1].trim(), m[2].trim(), at];
  };

  if (isMC) {
    it.k = 'mc';
    it.a = 'WXYZ'.indexOf(r.a.trim()[0]);
    if (it.a < 0) fail(e.at + ' the official answer is not a letter: ' + r.a);
    [0, 1, 2, 3].forEach((i) => { if ((i === it.a) === !!no[i]) fail(e.at + ' ' + e.key + ': feedback belongs to the three wrong choices only (' + 'WXYZ'[i] + ')'); });
    it.no = no.map((x) => (x ? T.html(x) : 0));
    it.noSrc = no.slice();
    /* the question asks for the odd one out: what is asked for, and why the right choice is it */
    if (L.O) { it.oddSrc = pair([L.O, e.at]).slice(0, 2); it.odd = it.oddSrc.map(T.html); }
    /* can it be answered before the choices are shown? */
    if (/which of the following|\bfollowing\b/i.test(stem)) it.open = 1;
    it.ans = T.html(choices[it.a]);
    it.ansSay = T.say(choices[it.a]);
  } else if (list) {
    const rank = /\b(rank|place|order)\b/i.test(stem) && !/identify all/i.test(stem);
    it.k = rank ? 'rank' : 'all';
    const digits = (r.a.replace(/\(.*$/, '').match(/\d/g) || []).map(Number);
    if (/^ALL/i.test(r.a)) it.a = choices.map((x, i) => i + 1);
    else if (/^NONE/i.test(r.a)) it.a = [];
    else it.a = digits;
    if (rank && it.a.length !== choices.length) fail(e.at + ' the ranking is not complete: ' + r.a);
    if (reasons.filter(Boolean).length !== choices.length) fail(e.at + ' ' + e.key + ' needs a reason for each of the ' + choices.length + ' items');
    it.why = reasons.map(T.html);
    it.whySrc = reasons;
    it.ans = rank ? it.a.join(', ') : it.a.length === choices.length ? 'All' : it.a.length ? it.a.join(' and ').replace(/ and (?=.* and )/g, ', ') : 'None of them';
    it.ansSay = it.ans;
  } else {
    it.k = 'sa';
    const j = {};
    if (L.A) { j.t = 'w'; j.ok = forms(L.A); it.ans = T.html(j.ok[0]); it.ansSay = T.say(j.ok[0]); }
    else if (L.N) Object.assign(j, number(L.N, e.at));
    else if (L.M || L.MO) {
      j.t = 'm';
      if (L.MO) j.ord = 1;
      let body = L.M || L.MO;
      const vars = / vars: (.+)$/.exec(body);
      if (vars) { j.vars = vars[1].split(' '); body = body.slice(0, vars.index); }
      j.parts = body.split(' ; ').map((p) => (/\{/.test(p) ? number(p, e.at) : { t: 'w', ok: forms(p) }));
    } else if (L.E) { j.t = 'e'; if (/ bare$/.test(L.E)) { j.bare = 1; L.E = L.E.replace(/ bare$/, ''); } const m = /^(?:(\w) = )?(.+)$/.exec(L.E); if (m[1]) j.pre = m[1]; j.x = m[2]; it.ans = T.html(L.E); it.ansSay = T.say(L.E.replace(/([+-])/g, ' $1 ').replace(/^ - /, '-')); }
    else fail(e.at + ' ' + e.key + ' has no answer line');

    const unit = (n) => (n.u && !/^(ohm|percent|times)$/.test(n.u[0]) ? ' ' + n.u[0] : n.u && n.u[0] === 'ohm' ? (n.v === 1 ? ' ohm' : ' ohms') : '');
    const label = (n) => (n.sci ? (() => { const m = /^(.+)e(-?\d+)$/.exec(n.l); return m[1] + ' × 10^{' + m[2] + '}'; })() : n.l);
    if (j.t === 'n') { const s = label(j) + unit(j); it.ans = T.html(s); it.ansSay = T.say(label(j)) + (j.u && j.u[0] !== 'times' ? ' ' + unitSay(j.u, j.v) : ''); }
    if (j.t === 'm') {
      const parts = j.parts.map((p, i) => (j.vars ? j.vars[i] + ' = ' : '') + (p.t === 'n' ? label(p) + unit(p) : p.ok[0].replace(/^([a-z])=/, '$1 = ')));
      /* "carbon, hydrogen and oxygen", but "x = 4, y = −9": a list whose order counts, or whose parts are named, has commas only */
      const join = (a) => (j.ord ? a.join(', ') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
      it.ans = join(parts.map(T.html));
      it.ansSay = join(parts.map(T.say));
    }
    it.fb = [];
    const push = (txt) => { it.fb.push(T.html(txt)); (it.fbSrc = it.fbSrc || []).push(txt); return it.fb.length - 1; };
    j.no = no.map(pair).map(([lhs, txt, at]) => {
      const i = push(txt);
      if (/\{/.test(lhs)) { const n = number(lhs, at); const e = { n: n.v, l: n.l, calc: n.calc, fb: i }; if (n.w) e.w = n.w; return e; }
      if (j.t === 'e') return { x: forms(lhs), fb: i };
      return { w: forms(lhs), fb: i };
    });
    j.near = near.map(pair).map(([lhs, txt]) => ({ w: forms(lhs), fb: push(txt) }));
    j.ask = ask.map(pair).map(([lhs, txt]) => ({ w: forms(lhs), fb: push(txt) }));
    ['no', 'near', 'ask'].forEach((k) => { if (!j[k].length) delete j[k]; });
    /* real words that look like the answer: never taken for a misspelling of it */
    const own = new Set([].concat(j.ok || [], ...(j.parts || []).map((p) => p.ok || [])).flatMap((o) => J.words(o)));
    const nt = [...new Set([...own].flatMap((w) => LOOK[w] || []))].filter((w) => !own.has(w) && !J.words(w).every((x) => own.has(x))).sort();
    if (nt.length) j.nt = nt;
    it.j = j;
  }

  it.c = T.html(L.C); it.cSrc = L.C;
  it.y = T.html(L.Y); it.ySrc = L.Y;
  if (steps.length) {
    it.sSrc = steps;
    it.s = steps.map((s) => s.split('$').map((p, i) => (i % 2 ? toMathML(p, false) : p ? T.html(p) : '')).join(''));
  }
  if (L.F) {
    const m = /^(\S+)(?: (\S+))? :: (.+)$/.exec(L.F) || fail(e.at + ' the F line has no caption');
    it.f = m[2] ? [m[1], m[2]] : [m[1]];
    it.fc = T.html(m[3]); it.fcSrc = m[3];
  }
  /* the buzz phrase, as a range of words */
  const plain = T.norm(stem), ph = T.norm(L.Z);
  const at = plain.indexOf(ph);
  if (at < 0) fail(e.at + ' ' + e.key + ' the buzz phrase is not in the question: ' + L.Z + '\n   ' + plain);
  const from = plain.slice(0, at).split(' ').length - 1;
  it.z = [from, from + ph.split(' ').length - 1];
  it.zSrc = L.Z;
  it.src = src;
  it.log = log;
  it.at = e.at;
  return it;
}

/* how a voice says a unit; the ones that are not here are said by their longest name of one word */
const UNIT = { 'km/s^2': 'kilometers per second squared', 'm/s': 'meters per second', 'm/s^2': 'meters per second squared', 'W/m^2': 'watts per square meter', 'kJ/mol': 'kilojoules per mole', 'kg m/s': 'kilogram meters per second', 'kg m^2': 'kilogram meters squared',
  mpg: 'miles per gallon', AU: 'astronomical units', microfarads: 'microfarads', ohm: 'ohms', percent: 'percent' };
function unitSay(u, v) {
  if (u[0] === 'ohm' && v <= 1) return 'ohm';
  return UNIT[u[0]] || u.slice().sort((a, b) => (/^[a-z]+$/i.test(b) ? b.length : 0) - (/^[a-z]+$/i.test(a) ? a.length : 0))[0];
}

/* the guided first question */
function demo() {
  const e = parse('first-try', '')[0];
  e.cat = RAW[e.key].cat;
  return Object.assign(compile(e), { n: -1 });
}

function all() {
  const items = [];
  CATS.forEach(([k, , file]) => parse(file, k).forEach((e) => items.push(compile(edit(e)))));
  const by = {}, fams = [];
  items.forEach((it) => { by[it.id] = it; });
  CATS.forEach(([k, , file]) => {
    const F = families(file, k);
    F.out.forEach((f) => {
      f.main.forEach((id) => {
        if (!by[id] || by[id].cat !== k) fail(f.at + ' ' + id + ' is not a ' + k + ' question of the bank');
        if (by[id].g) fail(f.at + ' ' + id + ' has a family already: ' + by[id].g);
        by[id].g = f.id;
      });
      if (fams.some((x) => x.id === f.id)) fail(f.at + ' second family ' + f.id);
      fams.push(f);
    });
    F.vars.forEach((e) => { if (by[e.key]) fail(e.at + ' ' + e.key + ' is in the bank already'); const it = compile(edit(e)); by[e.key] = it; items.push(it); });
  });
  const sf = path.join(__dirname, 'serials.json');
  const ser = fs.existsSync(sf) ? JSON.parse(fs.readFileSync(sf, 'utf8')) : [];
  items.forEach((it) => { if (!ser.includes(it.id)) ser.push(it.id); });
  items.forEach((it) => { it.n = ser.indexOf(it.id); });
  return { items, serials: ser, fams, like: twins(items) };
}

/* the guided question that opens a student's first set: one of ten of the category, short, with one answer, and nothing that a first
   try would trip over. They are toss-ups of the bank without a family or a near twin, and one counts as seen once it was the guided
   question. The tenth of earth and space is demo(), which is never asked in a set */
const FIRST = {
  bio: '13.6.16T 17.5.3T 13.1.7T 15.9.5T 12.13.10T 12.7.1T 15.6.6T 15.3.2T 17.10.6T 12.12.12T',
  chem: '17.1.2T 13.1.4T 17.6.9T 15.13.1T 17.10.13T 13.3.4T 16.8.5T 15.15.3T 15.10.11T 17.2.4T',
  phys: '13.1.12T 14.10.7T 16.4.2T 12.1.6T 14.9.6T 15.8.8T 15.6.15T 12.3.9T 16.10.13T 12.4.12T',
  math: '17.10.4T 15.8.5T 16.9.13T 14.12.16T 17.9.2T 13.6.17T 17.15.17T 13.1.20T 17.5.7T 17.2.1T',
  es: '12.3.10T 12.8.8T 13.1.19T 15.8.6T 17.10.2T 13.17.18T 12.5.15T 12.2.11T 17.7.13T',
  en: '17.5.12T 17.1.10T 15.13.11T 12.6.13T 16.4.12T 14.8.3T 17.14.11T 15.1.4T 15.8.15T 17.4.13T'
};
function first(items) {
  const o = {};
  Object.keys(FIRST).forEach((c) => {
    o[c] = FIRST[c].split(' ').map((id) => {
      const it = items.find((i) => i.id === id);
      if (!it || it.cat !== c || it.k !== 'sa' || it.tb !== 'T' || it.g || it.tw) fail(id + ' cannot be a guided question of ' + c);
      return it.n;
    });
  });
  o.es.push(-1);
  return o;
}

/* near twins: two questions that share at least 45 % of the words that carry their meaning, and four of them at least. Most are one
   question of mathematics with other numbers. Not inside a family, where that is the point. Each gets the numbers of its twins (tw),
   and the package does not ask one as new after the other while its category has anything else */
const SMALL = new Set('the a an of in is are what which following to and by for that with on from its it as be or at this these given if has have how many most not name identify all true statements type term your answer three four than when do does was were'.split(' '));
function twins(items) {
  const L = items.map((it) => [it, new Set(it.w.map((t) => t[0]).join(' ').replace(/<[^>]+>/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/ +/).filter((w) => w && !SMALL.has(w)))]), out = [];
  L.forEach(([a, A], i) => L.slice(i + 1).forEach(([b, B]) => {
    if (a.g && a.g === b.g) return;
    let both = 0; A.forEach((w) => { if (B.has(w)) both++; });
    const like = both / (A.size + B.size - both);
    if (both >= 4 && like >= 0.45) out.push([a, b, like]);
  }));
  out.forEach(([a, b]) => { (a.tw = a.tw || []).push(b.n); (b.tw = b.tw || []).push(a.n); });
  return out;
}

/* what the package needs, and nothing else: [html] alone where the spoken form is the same as the text */
function slim(it) {
  const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/’/g, "'").replace(/[“”]/g, '"');
  const tok = (ts) => ts.map(([h, s]) => (strip(h) === s ? h : [h, s]));
  const spoken = (h, src) => { const s = T.say(src); return strip(h) === s ? h : [h, s]; };
  const o = { id: it.id, n: it.n, cat: it.cat, t: it.t, yr: it.yr, k: it.k, w: tok(it.w) };
  if (it.g) o.g = it.g;
  if (it.va) o.va = it.va;
  if (it.tw) o.tw = it.tw;
  if (it.o) o.o = it.o.map(tok);
  if (it.open) o.open = 1;
  if (it.a !== undefined) o.a = it.a;
  o.ans = strip(it.ans) === it.ansSay ? it.ans : [it.ans, it.ansSay];
  if (it.no && it.k === 'mc') o.no = it.no.map((h, i) => (h ? spoken(h, it.noSrc[i]) : 0));
  if (it.odd) o.x = it.odd.map((h, i) => spoken(h, it.oddSrc[i]));
  if (it.why) o.why = it.why.map((h, i) => spoken(h, it.whySrc[i]));
  if (it.fb && it.fb.length) o.fb = it.fb.map((h, i) => spoken(h, it.fbSrc[i]));
  if (it.j) {
    o.j = JSON.parse(JSON.stringify(it.j));
    const drop = (x) => { if (x && typeof x === 'object') { delete x.calc; Object.values(x).forEach(drop); } };
    drop(o.j);
  }
  o.c = spoken(it.c, it.cSrc);
  o.y = spoken(it.y, it.ySrc);
  if (it.s) o.s = it.s;
  if (it.f) { o.f = it.f; o.fc = spoken(it.fc, it.fcSrc); }
  o.z = it.z;
  if (it.say) o.say = it.say;
  return o;
}

/* [the answers a line is for, the line] */
function pairs(it, kind) {
  return it.j && it.j[kind] ? it.j[kind].map((x) => [(x.w || x.x || [x.l]).map(T.html).join(', '), it.fb[x.fb]]) : undefined;
}

/* the text of every file that this script writes */
function files() {
  const { items, serials, fams } = all();
  const slimmed = items.slice().sort((a, b) => a.n - b.n).map(slim);
  const head = '/* data.js: written by science-bowl/question-bank/build/build.js. Do not edit: change the files in\n' +
    ' * science-bowl/question-bank/questions/ and build again. Questions: U.S. Department of Energy, National Science Bowl\n' +
    ' * sample questions, 2018 to 2022 (public domain). The feedback, and the questions with va: 2, are written for this activity. */\n';
  const js = head + 'var DATA = {\n  cats: ' + JSON.stringify(CATS.map(([k, n]) => [k, n])) + ',\n  demo: ' + JSON.stringify(slim(demo())) + ',\n  first: ' + JSON.stringify(first(items)) + ',\n  items: [\n' + slimmed.map((o) => JSON.stringify(o)).join(',\n') + '\n  ]\n};\n';
  const bank = items.map((it) => ({ id: it.id, category: CATS.find((c) => c[0] === it.cat)[1], topic: it.t, type: it.tb === 'T' ? 'toss-up' : 'bonus',
    format: it.k === 'mc' ? 'Multiple choice' : 'Short answer', year: it.yr, set: it.set, round: it.rd, number: it.num, kind: it.k,
    family: it.g && fams.find((f) => f.id === it.g).name, variation: it.va ? (it.va === 2 ? 'written' : 'DOE') : undefined,
    stem: it.w.map((t) => t[0]).join(' '), options: it.o ? it.o.map((o) => o.map((t) => t[0]).join(' ')) : undefined,
    key: it.k === 'mc' ? 'WXYZ'[it.a] : it.a, answer: it.ans, official: it.va === 2 ? undefined : it.src.a.replace(/ Before we leave,.*$/, ''),
    accepted: it.j && it.j.ok ? shown(it.j.ok.slice(1)) : it.j && it.j.also ? it.j.also : undefined,
    asks: it.odd && it.odd[0], fits: it.odd && it.odd[1],
    wrong: it.k === 'mc' ? it.no : pairs(it, 'no'),
    near: pairs(it, 'near'), ask: pairs(it, 'ask'), reasons: it.why, clue: it.c, why: it.y, steps: it.s, buzz: T.html(it.zSrc), figure: it.f ? it.f.join('-') : undefined, caption: it.fc }));
  return { items, fams, js, bank: '[\n' + bank.map((b) => JSON.stringify(b)).join(',\n') + '\n]\n', serials: '[\n' + serials.map((s) => JSON.stringify(s)).join(',\n') + '\n]\n' };
}

/* the accepted forms as a person reads them: H2O with its subscript, and not a second time without it */
function shown(ok) {
  const bare = (s) => s.replace(/[_^]\{([^}]*)\}/g, '$1'), marked = ok.filter((s) => bare(s) !== s);
  return ok.filter((s) => !marked.some((m) => m !== s && bare(m) === s)).map((s) => (marked.includes(s) ? T.html(s) : s));
}

module.exports = { all, demo, files, CATS, BANK, PKG, RAW, FIXES, slim, number, forms, unplain, T, withEdits: (x) => { EDITS = x; } };

if (require.main === module) {
  const { items, js, bank, serials } = files();
  if (process.argv.includes('--say')) {
    const seen = {};
    const strip = (h) => h.replace(/<sup>/g, '^').replace(/<sub>/g, '_').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/’/g, "'").replace(/[“”]/g, '"');
    const add = (ts, id) => ts.forEach(([h, s]) => { const k = strip(h); if (k.replace(/[()]/g, '') !== s) (seen[k + '  =>  ' + s] = seen[k + '  =>  ' + s] || []).push(id); });
    items.forEach((it) => {
      add(it.w, it.id); (it.o || []).forEach((o) => add(o, it.id));
      [it.cSrc, it.ySrc].concat(it.fbSrc || [], it.whySrc || [], (it.noSrc || []).filter(Boolean), it.oddSrc || []).forEach((s) => add(T.tokens(s), it.id));
    });
    Object.keys(seen).sort().forEach((k) => console.log(k + '   [' + seen[k][0] + (seen[k].length > 1 ? ' and ' + (seen[k].length - 1) + ' more' : '') + ']'));
    process.exit(0);
  }
  fs.writeFileSync(path.join(__dirname, 'serials.json'), serials);
  fs.mkdirSync(path.join(PKG, 'src', 'js'), { recursive: true });
  fs.writeFileSync(path.join(PKG, 'src', 'js', 'data.js'), js);
  fs.writeFileSync(path.join(BANK, 'questions.json'), bank);
  const by = {};
  items.filter((it) => !it.va).forEach((it) => { by[it.cat] = by[it.cat] || { mc: 0, sa: 0, all: 0, rank: 0, fig: 0 }; by[it.cat][it.k]++; if (it.f) by[it.cat].fig++; });
  const va = items.filter((it) => it.va);
  console.log((items.length - va.length) + ' questions and ' + va.length + ' variations (' + va.filter((it) => it.va === 2).length + ' written here), data.js ' + Math.round(js.length / 1024) + ' KB');
  console.log(by);
  const fixed = [].concat(...items.map((it) => it.log));
  console.log('repairs to the wording: ' + fixed.length);
  if (process.argv.includes('--log')) fixed.forEach((f) => console.log('  ' + f.join(' | ')));
}
