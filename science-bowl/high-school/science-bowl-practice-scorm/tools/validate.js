/* node tools/validate.js: checks the activity without a browser, in a few seconds. Must pass before every commit.
 *
 * - house rules: no em dashes, relative paths, a manifest that lists every file, SCORM identifiers and a save key of its own
 * - the questions: data.js is what the bank builds; 125 toss-up and bonus pairs in each of the six categories, 2018 to 2022;
 *   the wording is the Department of Energy's, letter for letter, apart from the repairs in question-bank/build/fixes.js
 * - the families: 10 in each category with 3 variations each; a variation written here is marked as such and is not the wording
 *   of any question of the Department of Energy
 * - the feedback: a line for every wrong choice and for every item of a list, a clue that does not give the answer away, a
 *   reason, a buzz phrase, a picture that exists with a caption; nothing read aloud holds markup or a sign that a voice drops
 * - the judge: every accepted form is right, every expected wrong answer gets its own line, the official answers pass, real
 *   words that look like an answer do not, 3,327 answers typed by hand get the verdict they should, and typing errors pass
 * - a choice given in words: every choice of every multiple-choice question, typed in ten ways, is taken for that choice
 * - the sets: 300 simulated students: no question twice before a category is used up, no neighbours of one topic, missed
 *   questions back in the set, in the next one and after three more, at most half a set of reviews, the save under 4000
 *   characters and the same after it is read back; no variation twice while a family has one that was not asked
 * - the draw: 300 new students in each category: every pair of a category can open a first set and none is met by more than a
 *   few of them, 2 of 5 new pairs have a family, two fresh starts seldom share a question. Students who leave set after set:
 *   nothing answered comes again as new, and a category starts again only when all of it was asked. No question while its near
 *   twin was met and the category has anything else. The guided questions: ten in each category, of the bank, never asked again
 * - the returns: each of a family's three variations comes first for about a third of the students who miss it
 * - the promise of the results screen: from 1 to 10 missed questions, sets of 10 and 20, one category and all six: every one
 *   comes back in the set that was named for it. And a question that was remembered, not worked out, stays on the list
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src'), BANK = path.join(ROOT, '..', '..', 'question-bank'), REPO = path.join(ROOT, '..', '..', '..');
const errors = [], fail = (m) => errors.push(m), read = (f) => fs.readFileSync(f, 'utf8');
const B = require(path.join(BANK, 'build', 'build.js'));

/* ------------------------------------------------------------------------------------------------ house rules */
function walk(d) { return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => { const p = path.join(d, e.name); return e.isDirectory() ? (['dist', 'node_modules', 'raw'].includes(e.name) ? [] : walk(p)) : [p]; }); }
const rel = (f) => path.relative(REPO, f);
walk(path.join(ROOT, '..', '..')).filter((f) => /\.(js|html|css|xml|md|sh|txt|json|py)$/.test(f)).forEach((f) => { if (read(f).includes(String.fromCharCode(0x2014))) fail('em dash in ' + rel(f)); });
const html = read(path.join(SRC, 'index.html')), manifest = read(path.join(SRC, 'imsmanifest.xml'));
const inPage = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]).filter((x) => !/^data:/.test(x));
inPage.forEach((f) => { if (/^\/|^https?:|\.\./.test(f)) fail('index.html has a path that is not relative: ' + f); if (!fs.existsSync(path.join(SRC, f))) fail('index.html names a missing file: ' + f); if (!manifest.includes('href="' + f + '"')) fail('the manifest is missing ' + f); });
walk(SRC).map((f) => path.relative(SRC, f)).filter((f) => f !== 'imsmanifest.xml').forEach((f) => { if (!manifest.includes('<file href="' + f + '"/>')) fail('the manifest does not list ' + f); if (f !== 'index.html' && !inPage.includes(f)) fail(f + ' is not used by the page'); });
walk(SRC).filter((f) => /\.(js|css|html)$/.test(f)).forEach((f) => { if (/https?:\/\/(?!www\.w3\.org)/.test(read(f))) fail('a web address in ' + rel(f)); });
/* its own identifiers and save key: compare with every other package in the repository */
const ids = [...manifest.matchAll(/identifier="([^"]+)"/g)].map((m) => m[1]), store = /store: '([^']+)'/.exec(read(path.join(SRC, 'js', 'config.js')))[1];
(function others(d, deep) { fs.readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = path.join(d, e.name); if (!e.isDirectory() || /^\.|node_modules/.test(e.name) || p === ROOT) return; const m = path.join(p, 'src', 'imsmanifest.xml'); if (fs.existsSync(m)) { const t = read(m); ids.forEach((i) => { if (t.includes('"' + i + '"')) fail('the identifier ' + i + ' is also in ' + rel(m)); }); const js = path.join(p, 'src', 'js'); if (fs.existsSync(js)) fs.readdirSync(js).filter((f) => /\.js$/.test(f)).forEach((f) => { if (read(path.join(js, f)).includes("'" + store + "'")) fail('the save key is also in ' + rel(path.join(js, f))); }); } else if (deep) others(p, deep - 1); }); })(REPO, 3);

/* ---------------------------------------------------------------------------------------------------- loading */
const ctx = { console, Math, Date, JSON }; vm.createContext(ctx);
[...html.matchAll(/src="(js\/[^"]+)"/g)].map((m) => m[1]).filter((f) => !/voice|scorm|app/.test(f)).forEach((f) => vm.runInContext(read(path.join(SRC, f)).replace(/^if \(typeof module.*$/m, ''), ctx, { filename: f }));
const { DATA, Judge, Figs, Sched, UI, CONFIG } = vm.runInContext('({ DATA: DATA, Judge: Judge, Figs: Figs, Sched: Sched, UI: UI, CONFIG: CONFIG })', ctx);
const built = B.files();
if (read(path.join(SRC, 'js', 'data.js')) !== built.js) fail('data.js is not what the bank builds: run node build/build.js in question-bank/');
if (read(path.join(BANK, 'questions.json')) !== built.bank) fail('questions.json is not what the bank builds');
JSON.parse(built.bank).forEach((q) => {
  if (q.variation !== 'written' && q.id !== q.set + '.' + q.round + '.' + q.number + (q.type === 'toss-up' ? 'T' : 'B')) fail(q.id + ' has the wrong set, round or number in questions.json');
  if (q.figure && !fs.existsSync(path.join(BANK, 'images', q.figure + '.png'))) fail(q.id + ' has no picture file: run node build/images.js in question-bank/');
});
if (read(path.join(BANK, 'build', 'serials.json')) !== built.serials) fail('serials.json is not what the bank builds');

/* ------------------------------------------------------------------------------------------------- questions */
const strip = (h) => (typeof h === 'string' ? h : h[0]).replace(/<sup>/g, '^').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/’/g, "'").replace(/[“”]/g, '"');
const bare = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\[[^\]]*\](?=[ ,.;:?!)-]|$)/g, (m) => (/^\[(?:[A-Z][a-z]?|[A-Z][a-z])\]$|[A-Z][a-z]?\(/.test(m) ? m : '')).replace(/[^A-Za-z0-9+=√π×½<>%°]/g, '').toLowerCase();
const seen = {}, DOE = new Map(Object.keys(B.RAW).map((k) => [bare(B.RAW[k].q), k]));
DATA.items.forEach((it) => {
  if (seen[it.id]) fail(it.id + ' is there twice'); seen[it.id] = it;
  if (it.va === 2) { const k = DOE.get(bare(it.w.map(strip).join(' '))); if (k) fail(it.id + ' is said to be written here, but it is the question ' + k); return; }
  const r = B.RAW[it.id];
  if (!r) { fail(it.id + ' is not a question of the Department of Energy sets'); return; }
  if (it.yr < 2018 || it.yr > 2022 || it.yr !== r.year) fail(it.id + ': year ' + it.yr);
  if (it.cat !== r.cat) fail(it.id + ': category');
  let want = [r.q].concat(r.fmt === 'MC' ? ['W', 'X', 'Y', 'Z'].map((k) => r.o[k]) : []).join(' ');
  (B.FIXES[it.id] || []).forEach(([a, b]) => { want = want.replace(a, b); });
  if (r.fmt === 'SA' && it.o) want = want.replace(/ \d\) /g, ' ');
  const got = it.w.map(strip).join(' ') + ' ' + (it.o || []).map((o) => o.map(strip).join(' ')).join(' ');
  if (bare(want) !== bare(got)) fail(it.id + ': the wording differs from the official one\n    ' + bare(want) + '\n    ' + bare(got));
});
DATA.cats.forEach(([c, name]) => { const l = DATA.items.filter((i) => i.cat === c && !i.va), T = l.filter((i) => /T$/.test(i.id)); if (l.length !== 250 || T.length !== 125 || T.some((t) => !seen[t.id.replace(/T$/, 'B')])) fail(name + ': not 125 pairs (' + l.length + ' questions)'); });

/* ------------------------------------------------------------------------------------------------- families */
built.fams.forEach((f) => {
  const all = DATA.items.filter((i) => i.g === f.id), va = all.filter((i) => i.va), of = all.filter((i) => !i.va);
  if (va.length !== 3) fail('family ' + f.id + ': ' + va.length + ' variations'); if (!of.length) fail('family ' + f.id + ': no question of its own');
  if (new Set(all.map((i) => i.cat)).size !== 1) fail('family ' + f.id + ': two categories');
  if (new Set(all.map((i) => i.w.map(strip).join(' '))).size !== all.length) fail('family ' + f.id + ': two questions with the same words');
  if (va.some((i) => i.id !== (i.va === 2 ? f.id + i.id.slice(f.id.length) : i.id) || !/[TB]$/.test(i.id))) fail('family ' + f.id + ': a name');
  if (va.some((i) => i.va === 1 && DATA.items.some((x) => !x.va && x.id === i.id))) fail('family ' + f.id + ': a variation is also in the sets');
});
DATA.cats.forEach(([c, name]) => { const n = built.fams.filter((f) => DATA.items.some((i) => i.g === f.id && i.cat === c)).length; if (n !== 10) fail(name + ': ' + n + ' families'); });

/* -------------------------------------------------------------------------------------------------- feedback */
const BANNED = [/spontaneous/i, /Graham/, /van der Waals/i, /diagonal rule/i, /6\.022/, /\bobviously\b|\bsimply\b|\bof course\b|\bjust remember\b/i, /[\u2014]/, /  /, /\?\?|!!/, /\bincorrect\b/i];
/* the official choices may use words that the feedback may not */
const every = DATA.items.concat(DATA.demo);
let figs = 0;
/* "not" in these questions belongs to the setting, not to what is asked for */
const PLAIN = ['15.16.23B', '16.2.12T', '16.7.18T', '17.12.11T', '16.10.17B', '15.11.1B'];
every.forEach((it) => {
  const lines = [['clue', it.c], ['why', it.y]].concat((it.no || []).filter(Boolean).map((x) => ['choice', x]), (it.why || []).map((x) => ['item', x]), (it.fb || []).map((x) => ['answer', x]), it.fc ? [['caption', it.fc]] : []);
  if (it.x) lines.push(['odd one', it.x[1]]);
  lines.forEach(([k, x]) => {
    const t = strip(x);
    BANNED.forEach((re) => { if (re.test(t) && !(re.source === 'spontaneous' && it.w.concat(...(it.o || [])).some((w) => re.test(strip(w))))) fail(it.id + ' ' + k + ': ' + re + ' in "' + t + '"'); });
    if (t.length > 290) fail(it.id + ' ' + k + ' is ' + t.length + ' characters long');
    if (k !== 'caption' && !/[.?!)"]$/.test(t)) fail(it.id + ' ' + k + ' does not end as a sentence: ' + t);
  });
  if (it.k === 'mc') { it.no.forEach((x, i) => { if ((i === it.a) !== !x) fail(it.id + ': choice ' + 'WXYZ'[i] + ' has no line, or the right one has'); }); if (it.o.length !== 4) fail(it.id + ': ' + it.o.length + ' choices'); }
  /* a question that asks for the odd one out says so again beside the marks: else a check sits on a false statement with no word about it */
  if (it.k === 'mc') {
    const odd = /\bNOT\b|\bLEAST likely\b|\bEXCEPT\b|\bfalse\?|\b(is|does|do|are|would) not\b|\bcannot\b|\black\?/.test(it.w.map(strip).join(' ')) && !PLAIN.includes(it.id);
    if (odd !== !!it.x) fail(it.id + (odd ? ' asks for the odd one out and has no O line' : ' has an O line and does not ask for the odd one out'));
    if (it.x && it.no.some((x) => x && /^That is true/.test(strip(x)))) fail(it.id + ': "That is true" beside a cross');
    if (it.x && /[.?!]$/.test(strip(it.x[0]))) fail(it.id + ': what is asked for is no sentence');
  }
  if (it.k === 'all' || it.k === 'rank') { if (it.why.length !== it.o.length) fail(it.id + ': a line for every item'); if (it.a.some((n) => n < 1 || n > it.o.length) || new Set(it.a).size !== it.a.length || (it.k === 'rank' && it.a.length !== it.o.length)) fail(it.id + ': the key'); }
  if (it.z[0] < 0 || it.z[1] >= it.w.length || it.z[0] > it.z[1] || it.z[1] - it.z[0] > 17) fail(it.id + ': the buzz phrase ' + it.z);
  if (it.k === 'sa' && it.j.t === 'w') it.j.ok.forEach((o) => { if (o.length > 4 && strip(it.c).toLowerCase().includes(o.toLowerCase()) && !it.w.map(strip).join(' ').toLowerCase().includes(o.toLowerCase())) fail(it.id + ': the clue holds the answer "' + o + '"'); });
  if (it.f) {
    figs++;
    if (!it.fc) fail(it.id + ': no caption');
    if (!Figs.has(it.f[0])) { fail(it.id + ': no picture ' + it.f[0]); return; }
    const svg = Figs.draw(it.f[0], it.f[1], 'x');
    if (/NaN|undefined|Infinity/.test(svg)) fail(it.id + ': the picture ' + it.f[0] + ' has a bad number');
    if (!/viewBox/.test(svg)) fail(it.id + ': the picture has no size');
  }
  /* what is read aloud */
  const aloud = it.w.concat(...(it.o || []), [it.ans], lines.map((l) => l[1])).map((x) => (typeof x === 'string' ? x.replace(/<[^>]+>/g, '').replace(/&amp;|&lt;|&gt;/g, '&') : x[1]));
  aloud.forEach((s) => { const m = /[<>&=^_√π×½²³°→⇌−·|{}[\]′λΔθμΩαβγε]|\d[a-z]{2,}(?!\b)|NaN|undefined/.exec(s); if (m && !/\d(st|nd|rd|th)\b/.test(m[0] + s.slice(m.index + m[0].length, m.index + 6))) fail(it.id + ': "' + m[0] + '" is read aloud in "' + s + '"'); });
});
Object.keys(Figs.F).forEach((f) => { if (!every.some((it) => it.f && it.f[0] === f)) fail('the picture ' + f + ' is not used'); });

/* ----------------------------------------------------------------------------------------------------- judge */
let checks = 0;
const verdict = (it, typed, want, fb) => { checks++; const r = Judge.check(it, typed); if (!want.includes(r.v) || (fb !== undefined && r.fb !== fb)) fail(it.id + ' "' + typed + '" is judged ' + JSON.stringify(r) + ', not ' + want + (fb !== undefined ? ' with line ' + fb : '') + ' (answer: ' + strip(it.ans) + ')'); };
const sa = DATA.items.filter((i) => i.k === 'sa');
/* a multiple-choice question answered in words, after a buzz that came before the choices: every choice of every question, as it is printed, as it is
   read, with a plain keyboard, in small letters and with its letter, is taken for that choice and no other */
DATA.items.filter((i) => i.k === 'mc').forEach((it) => it.o.forEach((o, k) => {
  const text = o.map(strip).join(' '), said = o.map((t) => (typeof t === 'string' ? strip(t) : t[1])).join(' '), keys = text.replace(/−/g, '-');
  [text, said, keys, keys.replace(/\^/g, ''), keys.replace(/ ([-+=]) /g, '$1'), text.toLowerCase(), 'the ' + text, 'It is ' + text + '.', 'WXYZ'[k], 'wxyz'[k] + ') ' + text].forEach((x) => { checks++; const r = Judge.choice(it, x); if (r.k !== k || (r.v === 'right') !== (k === it.a)) fail(it.id + ' "' + x + '" is taken for ' + JSON.stringify(r) + ', not choice ' + 'WXYZ'[k]); });
}));
[['12.12.5T', '5x plus 4y equals 40', 'right', 3], ['12.12.5T', '4y + 5x = 40', 'close', -1], ['12.12.5T', 'potato', 'wrong', -1], ['12.9.7T', 'root 2', 'right', 0], ['12.9.7T', '2', 'wrong', 1], ['17.1.8T', 'CO32-', 'right', 2], ['14.14.10T', 'negative five', 'right', 0], ['14.14.10T', 'five', 'wrong', 3],
  ['17.15.12B', '1.5', 'right', 3], ['17.7.8B', '1000000', 'right', 2], ['15.10.9T', 'faraday', 'right', 2], ['15.10.9T', 'Gauss law', 'wrong', 0], ['15.3.14T', 'temperature', 'close', -1], ['12.10.8T', '-2x^4', 'wrong', 2], ['16.4.4B', 'Ar 4s2 3d9', 'wrong', 0], ['16.7.16T', 'x-ray', 'wrong', 3], ['17.2.18T', 'x', 'right', 1], ['13.2.5T', '28', 'wrong', -1], ['13.2.5T', '?', 'empty', -1]]
  .forEach(([id, x, v, k]) => { checks++; const r = Judge.choice(seen[id], x); if (r.v !== v || r.k !== k) fail(id + ' "' + x + '" is judged ' + JSON.stringify(r) + ', not ' + v + ' ' + k); });
/* no advice on when to buzz is made from wrong answers of all kinds (the teacher, zip v13): the buzzer report says it, toss-ups and bonuses apart */
if (/one more second|more second/.test(read(path.join(SRC, 'js', 'app.js')))) fail('app.js advises to wait before buzzing');
/* a number that is computed is accepted in the form in which it is printed, with every unit that the question allows */
sa.forEach((it) => {
  const j = it.j;
  [].concat(j.ok || [], j.also || [], j.w || [], strip(it.ans)).forEach((x) => verdict(it, x, ['right']));
  if (j.t === 'n') { verdict(it, j.l, ['right']); (j.u || []).forEach((u) => verdict(it, j.l.replace(/e(-?\d+)$/, ' x 10^$1') + ' ' + u, ['right'])); }
  (j.no || []).forEach((e) => (e.x || (e.w || []).concat(e.l || [])).forEach((x) => verdict(it, x, ['wrong'], e.fb)));
  (j.near || []).forEach((e) => e.w.forEach((x) => verdict(it, x, ['close'], e.fb)));
  (j.ask || []).forEach((e) => e.w.forEach((x) => verdict(it, x, ['form'], e.fb)));
  if (j.t === 'w' && j.ok[0].split(' ').length === 1) (j.nt || []).forEach((w) => { checks++; const r = Judge.check(it, w); if (r.v === 'right') fail(it.id + ': the real word "' + w + '" passes for ' + j.ok[0]); });
  if (it.va === 2) return;
  /* the official answer as it is printed */
  const off = B.RAW[it.id].a.replace(/’/g, "'").replace(/\s*\[(?:[^\]]*[a-z]-[^\]]*|must [^\]]*|two)\]/gi, ''), main = off.replace(/\}\(/, '} (').replace(/ \(I\) /, '(I) ').replace(/(?:^|\s+)\((?!II\)|[–-]?\d+, |\d+\/\d+\)i).*$/, '');
  if (!/IN ANY ORDER|RADIUS|SINE/.test(off)) verdict(it, main, ['right']);
  const dn = /do not accept: (.*?)\)$/i.exec(off);
  if (dn) dn[1].split(', ').forEach((a) => verdict(it, a, ['wrong', 'close', 'form']));
});
require('./judge-cases.js').forEach(([id, typed, want]) => { const it = seen[id]; if (it && it.k === 'sa') verdict(it, typed, [want]); });
/* typing errors: one letter wrong, missing, added or swapped */
const R = UI.rng(7), n = (k) => Math.floor(R() * k), typo = (w) => { const i = 1 + n(w.length - 1), c = 'abcdefghijklmnopqrstuvwxyz'[n(26)]; return [w.slice(0, i) + w.slice(i + 1), w.slice(0, i) + c + w.slice(i), w.slice(0, i) + c + w.slice(i + 1), w.slice(0, i - 1) + w[i] + w[i - 1] + w.slice(i + 1)][n(4)]; };
const sum = { right: 0, close: 0, wrong: 0, form: 0 };
sa.filter((i) => i.j.t === 'w' && i.j.ok[0].length > 6).forEach((it) => { for (let k = 0; k < 40; k++) sum[Judge.check(it, typo(it.j.ok[0].replace(/[_{}^]/g, ''))).v]++; });
const typed = sum.right + sum.close + sum.wrong + sum.form;
if ((sum.right + sum.close) / typed < 0.98 || sum.right / typed < 0.85) fail('typing errors in a long answer: ' + JSON.stringify(sum));

/* ------------------------------------------------------------------------------------------------------ sets */
let draw = '', longest = 0, sets = 0, close = 0, pairsBroken = 0, reviews = 0, sameWords = 0;
for (let s = 1; s <= 300; s++) {
  const rand = UI.rng(s), S = Sched.blank(), skill = 0.2 + 0.7 * rand(), all = Sched.CATS;
  const cats = s % 3 === 0 ? all.slice() : UI.shuffle(all, rand).slice(0, 1 + Math.floor(rand() * 3)), opt = { cats, clock: s % 2 ? 'learn' : 'regional', hear: 'both', len: s % 4 ? 10 : 20 };
  S.opt = Object.assign(S.opt, opt);
  const asked = {}, missedAt = {}, met = {}; let promise = null;
  /* a missed question with a family comes as a variation, and as one that was not asked yet while there is one */
  const variant = (at, q) => { const p = Sched.BY[q[2]], it = Sched.BY[q[0]]; if (!p.g) { if (q[0] !== q[2]) fail(at + it.id + ' stands for ' + p.id); return; } /* four of one family in one set: there are only three variations */
    if (q[0] === q[2] && DATA.items.every((x) => x.g !== p.g || !x.va || S.cur.seq.some((y) => y[0] === x.n))) return;
    if (it.g !== p.g || !it.va) fail(at + it.id + ' is no variation of ' + p.id); if (met[q[0]] && DATA.items.some((x) => x.g === p.g && x.va && !met[x.n] && !S.cur.seq.some((y) => y[0] === x.n))) fail(at + it.id + ' was asked before, and its family has one that was not'); };
  for (let k = 0; k < 14; k++) {
    S.cur = Sched.build(S, opt, rand); const C = S.cur, again = C.again; delete C.again; sets++;
    const at = 's' + s + ' set ' + (k + 1) + ': ', first = C.seq.slice(), counted = first.length;
    const odd = first.filter((q) => q[1] === 1).length % 2;
    /* with an odd number of reviews: one more, or none more where a half pair fits */
    if (counted !== opt.len && counted !== opt.len + 1 || !odd && counted !== opt.len && !first.some((q) => q[1] === 0 && !first.some((x) => x !== q && x[1] === 0 && Sched.BY[x[0]].id.slice(0, -1) === Sched.BY[q[0]].id.slice(0, -1)))) fail(at + counted + ' questions');
    if (new Set(first.map((q) => q[0])).size !== counted) fail(at + 'a question twice');
    if (first.filter((q) => q[1] === 1).length > opt.len / 2) fail(at + 'more than half is review');
    if (first.some((q) => q[1] === 0 && (q[2] !== q[0] || Sched.BY[q[0]].va))) fail(at + 'a variation is asked as a new question');
    const told = promise; if (told && first.filter((q) => q[1] === 1).length !== told.now) fail(at + first.filter((q) => q[1] === 1).length + ' reviews, and ' + told.now + ' were announced');
    first.forEach((q, i) => {
      const it = Sched.BY[q[0]];
      if (!cats.includes(it.cat)) fail(at + 'a question of another category');
      if (q[1] === 0 && asked[q[0]] && !again.includes(it.cat)) fail(at + it.id + ' came back as new although the category is not used up');
      if (q[1] === 1 && !(missedAt[q[2]] < k)) fail(at + Sched.BY[q[2]].id + ' is reviewed but was never missed');
      if (q[1] === 1) { variant(at, q); reviews++; if (met[q[0]]) sameWords++; }
      const last = i && Sched.BY[first[i - 1][0]];
      /* a toss-up and its own bonus stay together, whatever they are about */
      if (last && it.t === last.t && !(q[1] === 0 && last.id.slice(0, -1) === it.id.slice(0, -1))) close++;
      if (/T$/.test(it.id) && q[1] === 0 && (!first[i + 1] || Sched.BY[first[i + 1][0]].id !== it.id.replace(/T$/, 'B'))) pairsBroken++;
    });
    again.forEach((c) => Object.keys(asked).forEach((x) => { if (Sched.BY[x].cat === c) delete asked[x]; }));
    let guard = 0;
    while (C.i < C.seq.length && guard++ < 99) {
      const q = C.seq[C.i], right = rand() < skill, v = right ? 'right' : ['wrong', 'wrong', 'time', 'pass'][Math.floor(rand() * 4)];
      Sched.record(S, { v, own: 0, b: opt.clock === 'learn' ? null : rand() < 0.3 ? -1 - Math.floor(rand() * 3) : Math.round(rand() * 50) / 10, stall: v === 'wrong' && rand() < 0.2 ? 1 : 0 });
      met[q[0]] = 1;
      if (q[1] === 0) asked[q[0]] = 1;
      if (!right && q[1] !== 2) {
        missedAt[q[2]] = k; const here = C.i;
        if (Sched.comeBack(S, rand)) { const back = C.seq.findIndex((x, i) => i > here && x[2] === q[2]); if (C.seq[back][1] !== 2 || back - here < 3) fail(at + 'a missed question comes back after ' + (back - here)); variant(at, C.seq[back]); }
        if (S.rev[q[2]][1] !== S.sets + 2) fail(at + 'a missed question is not due in the next set');
      }
      const text = JSON.stringify(Sched.pack(S)); longest = Math.max(longest, text.length);
      if (JSON.stringify(Sched.pack(Sched.unpack(JSON.parse(text)))) !== text) fail(at + 'the save changes when it is read back');
      C.i++;
    }
    if (C.seq.filter((q) => q[1] !== 2).length !== counted) fail(at + 'the number of counted questions changed');
    const right = C.seq.filter((q, i) => q[1] !== 2 && C.res[i].v === 'right').length, f = Sched.finish(S);
    if (!f.full || f.pct !== Math.round(100 * right / counted) || S.best < f.pct) fail(at + 'the score ' + f.pct);
    promise = Sched.coming(S, cats, opt.len);
  }
}
if (longest > 4000) fail('the save is up to ' + longest + ' characters');
if (close > sets * 0.005) fail(close + ' neighbours of one topic in ' + sets + ' sets');
if (pairsBroken) fail(pairsBroken + ' new toss-ups without their bonus next');
{ /* the draw: a first set comes from the whole category, and two fresh starts are seldom alike */
  const root = (n) => Sched.BY[n].id.slice(0, -1), N = 300; let shared = 0, some = 0, top = 0;
  for (const c of Sched.CATS) {
    const met = {}, guide = {}; let last = null;
    for (let i = 0; i < N; i++) {
      const rand = UI.rng(9000 + i), S = Sched.blank(), opt = Object.assign(S.opt, { cats: [c], clock: 'learn', hear: 'both', len: 10 }), g = Sched.guided(S, [c], rand); guide[g.id] = (guide[g.id] || 0) + 1;
      if (g.n >= 0) S.seen[g.n] = 1;
      const seq = Sched.build(S, opt, rand).seq, P = [...new Set(seq.map((q) => root(q[0])))];
      if (seq.length !== 10 || P.length !== 5) fail('a first set of ' + c + ' has ' + seq.length + ' questions in ' + P.length + ' pairs');
      if (P.includes(g.id.slice(0, -1))) fail('the guided question ' + g.id + ' is in the first set as well');
      const kin = P.filter((r) => Sched.PAIR[r].T.g || Sched.PAIR[r].B.g).length; if (kin !== 2) fail('a first set of ' + c + ' has ' + kin + ' pairs with a family, not 2');
      P.forEach((r) => { met[r] = (met[r] || 0) + 1; }); if (last) { const n = P.filter((r) => last.includes(r)).length; shared += n; if (n) some++; } last = P;
    }
    /* near twins can keep a pair out of no first set: only a met one holds the other back */
    const n = Object.keys(met).length, most = Math.max(...Object.values(met)) / N; top = Math.max(top, most);
    if (n < 125) fail('only ' + n + ' of the 125 pairs of ' + c + ' can come in a first set'); if (most > 0.17) fail('one pair of ' + c + ' is in ' + Math.round(100 * most) + ' % of the first sets');
    if (Object.keys(guide).length !== 10 || Math.max(...Object.values(guide)) > N * 0.17) fail('the guided questions of ' + c + ' are not drawn evenly: ' + JSON.stringify(guide));
  }
  const pct = 100 * some / (6 * (N - 1)); if (pct > 35) fail('two fresh starts share a question ' + Math.round(pct) + ' % of the time');
  draw = Math.round(pct) + ' % of fresh starts share a pair with the one before, the most common pair is in ' + Math.round(100 * top) + ' % of first sets';
}
{ /* a student who leaves sets: nothing that was answered is new again until the category is used up, and near twins stay apart */
  const like = (it, met) => (it.tw || []).some((n) => met[n]), tw = DATA.items.filter((i) => i.tw); if (tw.length < 40 || tw.some((i) => i.tw.some((n) => !Sched.BY[n].tw.includes(i.n)))) fail('near twins: ' + tw.length);
  for (let s = 0; s < 24; s++) {
    const c = Sched.CATS[s % 6], rand = UI.rng(400 + s), S = Sched.blank(), opt = Object.assign(S.opt, { cats: [c], clock: 'learn', hear: 'both', len: 10 }), g = Sched.guided(S, [c], rand), all = DATA.items.filter((i) => i.cat === c && !i.va);
    let done = {}, round = 0; if (g.n >= 0) done[g.n] = S.seen[g.n] = 1;
    for (let k = 0; k < 400 && !round; k++) {
      const before = Object.assign({}, S.seen); S.cur = Sched.build(S, opt, rand); const C = S.cur, again = C.again.length; delete C.again;
      if (again) { round = 1; const left = all.filter((i) => !before[i.n] && !C.seq.some((q) => q[0] === i.n)); if (left.length) fail(c + ' starts again with ' + left.length + ' questions not asked: ' + left.map((i) => i.id)); break; }
      const now = {}; C.seq.forEach((q) => { now[q[0]] = 1; });
      C.seq.forEach((q) => { const it = Sched.BY[q[0]]; if (done[q[0]]) fail(it.id + ' was answered in a set that was left, and is new again');
        const mates = (i) => all.filter((x) => x.id.slice(0, -1) === i.id.slice(0, -1)); if (like(it, before)) { const other = Object.values(Sched.PAIR).filter((p) => p.T.cat === c && !before[p.T.n] && !before[p.B.n] && !now[p.T.n] && !like(p.T, Object.assign({}, before, now)) && !like(p.B, Object.assign({}, before, now))); if (other.length && mates(it).every((x) => !before[x.n])) fail(it.id + ' comes although its near twin was met and ' + other.length + ' pairs are left'); } });
      const stop = 1 + Math.floor(rand() * 9); for (; C.i < stop; C.i++) { done[C.seq[C.i][0]] = 1; Sched.record(S, { v: 'right', own: 0, b: null }); } Sched.finish(S);
    }
    if (!round) fail(c + ' is never used up');
  }
  /* a bonus without its toss-up can earn no points in a round, so none are counted as possible */
  const P = Object.values(Sched.PAIR)[0], S = Sched.blank(); S.cur = { cats: [P.T.cat], clock: 'learn', hear: 'both', seq: [[P.B.n, 0, P.B.n]], i: 0, res: [] }; Sched.record(S, { v: 'right', own: 0, b: null }); if (Sched.tally(S.cur).possible) fail('points for a bonus without a toss-up');
}
{ /* the variations come in no fixed order: each one is the first return about as often, and no student meets one twice */
  const N = 150, first = [0, 0, 0]; let low = 1;
  for (const [f, g] of Object.keys(Sched.FAM).entries()) {
    const m = DATA.items.find((i) => i.g === g && !i.va), rest = DATA.items.filter((i) => i.cat === m.cat && !i.va && i.g !== g).slice(0, 9).map((i) => [i.n, 0, i.n]), had = [0, 0, 0];
    for (let s = 0; s < N; s++) {
      const S = Sched.blank(), rand = UI.rng(7000 + N * f + s); S.cur = { cats: [m.cat], clock: 'learn', hear: 'both', seq: [[m.n, 0, m.n]].concat(rest), i: 0, res: [] };
      Sched.record(S, { v: 'wrong', own: 0, b: null }); Sched.comeBack(S, rand); const b = S.cur.seq.find((q) => q[1] === 2); had[Sched.FAM[g].indexOf(b[0])]++;
    }
    first.forEach((x, k) => { first[k] += had[k]; }); low = Math.min(low, ...had.map((x) => x / N));
  }
  if (low < 0.2) fail('a variation comes first for only ' + Math.round(100 * low) + ' % of the students who miss its question');
  draw += ', the three variations come first ' + first.map((x) => Math.round(100 * x / N / Object.keys(Sched.FAM).length)).join(', ') + ' % of the time';
}
/* every missed question comes back, and in the set that the results screen names */
let returned = 0;
for (const len of CONFIG.lengths) for (const cats of [['chem'], Sched.CATS]) for (let miss = 1; miss <= len; miss++) {
  const rand = UI.rng(100 * len + miss), S = Sched.blank(), opt = Object.assign(S.opt, { cats: cats.slice(), clock: 'regional', hear: 'both', len });
  const at = miss + ' missed of ' + len + ' (' + cats.length + '): ', set = (right) => { S.cur = Sched.build(S, opt, rand); delete S.cur.again; const C = S.cur, had = C.seq.filter((q) => q[1] === 1).map((q) => q[2]); let n = 0; for (; C.i < C.seq.length; C.i++) { const q = C.seq[C.i], ok = q[1] === 2 || right(n++); Sched.record(S, { v: ok ? 'right' : 'wrong', own: 0, b: 1 }); if (!ok) Sched.comeBack(S, rand); } Sched.finish(S); return had; };
  set((n) => n >= miss);
  const want = Object.keys(S.rev).map(Number), told = Sched.coming(S, cats, len);
  if (want.length !== miss || told.now + told.later !== miss) fail(at + want.length + ' wait and ' + (told.now + told.later) + ' are announced');
  if (Object.values(told.by).reduce((a, b) => a + b, 0) !== miss) fail(at + 'the categories do not add up');
  const one = set(() => true); if (one.length !== told.now) fail(at + one.length + ' came back in the next set, and ' + told.now + ' were announced');
  const two = told.later ? set(() => true) : []; if (two.length !== told.later) fail(at + two.length + ' came back in the set after, and ' + told.later + ' were announced');
  want.forEach((n) => { if (!one.includes(n) && !two.includes(n)) fail(at + Sched.BY[n].id + ' did not come back'); }); returned += one.length + two.length;
}
{ /* learned only when it was worked out: right ahead of the deciding words, on a question met before, keeps it for the next set */
  const lone = DATA.items.find((i) => !i.g && !i.va && i.cat === 'chem'), kin = DATA.items.find((i) => i.g && !i.va && i.cat === 'chem');
  for (const it of [lone, kin]) {
    const S = Sched.blank(), put = (q) => { S.cur = { cats: ['chem'], clock: 'regional', hear: 'both', seq: [q], i: 0, res: [] }; return q; };
    put([it.n, 0, it.n]); if (Sched.known(S, S.cur.seq[0])) fail(it.id + ': a new question is said to be known'); Sched.record(S, { v: 'wrong', own: 0, b: 0 }); Sched.finish(S);
    const due = S.rev[it.n].slice(); S.opt.cats = ['chem']; const C = Sched.build(S, S.opt, UI.rng(5)), q = C.seq.find((x) => x[1] === 1);
    if (!q || q[2] !== it.n) fail(it.id + ' is not due'); if (Sched.known(S, q) !== !it.g) fail(it.id + ': known is ' + Sched.known(S, q));
    put(q); Sched.record(S, { v: 'right', own: 0, b: -3, memory: true }); if (S.rev[it.n][0] !== due[0] || S.rev[it.n][1] !== S.sets + 2) fail(it.id + ': remembered, but it counts as learned'); if (Sched.tally(S.cur).right !== 1) fail(it.id + ': remembered, but not right'); Sched.finish(S);
    put(q); if (!Sched.known(S, q)) fail(it.id + ': asked twice and not known'); Sched.record(S, { v: 'right', own: 0, b: 1 }); if (S.rev[it.n][0] !== 1 || S.rev[it.n][1] !== S.sets + 1 + CONFIG.wait[1]) fail(it.id + ': worked out, but not learned'); if (Object.keys(Sched.tally(S.cur).buz).length) fail(it.id + ': known words are in the buzzer report'); Sched.finish(S);
    put(q); Sched.record(S, { v: 'right', own: 0, b: 1 }); if (S.rev[it.n]) fail(it.id + ' never retires');
  }
}
{ /* the buzzer report: a toss-up and a bonus are never added together, and nothing is lost in the save */
  const S = Sched.blank(), P = Object.values(Sched.PAIR).filter((p) => p.T.cat === 'bio').slice(0, 4), seq = P.flatMap((p) => [[p.T.n, 0, p.T.n], [p.B.n, 0, p.B.n]]);
  S.cur = { cats: ['bio'], clock: 'regional', hear: 'both', seq, i: 0, res: [] };
  [['right', -1], ['right', 6.5], ['wrong', -3], ['right', 3], ['wrong', 1.5, 1], ['time', null], ['time', null], ['wrong', 12.2]].forEach(([v, b, stall]) => { Sched.record(S, { v, own: 0, b, stall: stall || 0 }); S.cur.i++; });
  const t = Sched.tally(S.cur), want = [4, 1, 1, 1, 1, 1, 1.5, 1, 1, 4, 2, 1, 3, 21.7, 1]; if (JSON.stringify(Sched.sum(t.buz).map((x) => Math.round(10 * x) / 10)) !== JSON.stringify(want)) fail('the buzzer report counts ' + Sched.sum(t.buz) + ', not ' + want);
  Sched.finish(S); if (JSON.stringify(Sched.unpack(JSON.parse(JSON.stringify(Sched.pack(S)))).buz) !== JSON.stringify(S.buz)) fail('the buzzer report changes in the save');
}
/* the worst save: every question seen and waiting, a long voice name, a set in progress */
const W = Sched.blank(); DATA.items.forEach((i) => { W.seen[i.n] = 1; W.rev[i.n] = [1, 99]; }); W.sets = 98; W.opt.voice = 'x'.repeat(60); W.opt.cats = Sched.CATS.slice(); W.cur = Sched.build(W, Object.assign({}, W.opt, { len: 20 }), UI.rng(1)); W.cur.seq.forEach((q, i) => { W.cur.res[i] = { v: 'wrong', own: 1, stall: 1, known: 1, b: 19.9 }; q[2] = DATA.items[1190].n; }); W.cur.seq = W.cur.seq.concat(W.cur.seq); W.cur.res = W.cur.res.concat(W.cur.res); W.hist = Array(8).fill([63, 2, 20, 20]); Sched.CATS.forEach((c) => { W.tot[c] = [999, 999, 999, 999, 99]; ['extra', 'regional'].forEach((k) => { (W.buz[k] = W.buz[k] || {})[c] = [499, 399, 99, 99, 99, 399, 1999.9, 99, 99, 499, 399, 399, 399, 7999.9, 99]; }); });
const worst = JSON.stringify(Sched.pack(W)).length; if (worst > 4000) fail('the longest possible save is ' + worst + ' characters');
{ /* saves: the whole bank waiting comes back as it was; one question or many; and a save of zips v1 and v2 still opens */
  const same = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) fail('save: ' + what); }, ns = DATA.items.map((i) => i.n).sort((a, b) => a - b);
  same(Sched.unpack(JSON.parse(JSON.stringify(Sched.pack(W)))).rev, W.rev, 'the full bank of reviews changes');
  for (const take of [1, 2, 150, 199, 200, 201, 400]) {
    const A = Sched.blank(); A.sets = 7; ns.filter((n, i) => i % Math.ceil(ns.length / take) === 0).forEach((n, i) => { A.rev[n] = [i % 2, 7 + [1, 2, 4, 0, -3][i % 5]]; });
    same(Sched.unpack(JSON.parse(JSON.stringify(Sched.pack(A)))).rev, A.rev, take + ' reviews change');
  }
  const old = { v: 1, n: 3, s: '_-A', b: 70, d: 1, m: 0, r: ns.slice(0, 3).map((n, i) => n.toString(36) + '.' + (i % 2) + '.' + (4 + i).toString(36)).join(','), t: Sched.CATS.map(() => '10.7.2.1.0.5.123'), h: [[1, 0, 7, 10]], o: [3, 1, 0, 20, 1, 'x'] };
  const O = Sched.unpack(old); same(O.rev, { [ns[0]]: [0, 4], [ns[1]]: [1, 5], [ns[2]]: [0, 6] }, 'an old save loses its reviews');
  if (O.best !== 70 || O.done !== 1 || O.sets !== 3 || O.opt.len !== 20 || O.tot[Sched.CATS[0]].join() !== '10,7,2,1,0' || Object.keys(O.buz).length || !Object.keys(O.seen).length) fail('save: an old save is not read right');
  same(Sched.unpack(JSON.parse(JSON.stringify(Sched.pack(O)))), O, 'an old save changes when it is saved again');
  /* a set left open in zip v6 goes on: its questions stand for themselves */
  const six = Object.assign({}, old, { r: undefined, q: '', c: [1, 2, 0, 1, ns.slice(0, 4).map((n) => n.toString(36) + '.0').join(','), 'w-1'] }), X = Sched.unpack(six);
  if (!X.cur || X.cur.seq.length !== 4 || X.cur.seq.some((q) => q[2] !== q[0]) || X.cur.res[0].v !== 'wrong' || X.cur.res[0].b !== -1 || X.cur.res[0].stall) fail('save: a set left open in zip v6 is lost');
}

const extra = DATA.items.filter((i) => i.va).length;
console.log((DATA.items.length - extra) + ' questions and ' + extra + ' variations, ' + figs + ' with a picture, ' + checks + ' judged answers, typing errors ' + JSON.stringify(sum) + ', ' + sets + ' sets with ' + reviews + ' reviews (' + Math.round(100 * sameWords / reviews) + '% in words met before), ' + returned + ' announced returns, longest save ' + longest + ' (at worst ' + worst + ') characters; ' + draw);
if (errors.length) { console.log(errors.slice(0, 90).join('\n')); console.log('VALIDATE: ' + errors.length + ' PROBLEMS'); process.exit(1); }
console.log('VALIDATE: OK');
