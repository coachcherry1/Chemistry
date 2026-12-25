/* node tools/validate.js: checks the activity without a browser, in a few seconds. Must pass before every commit.
 *
 * - house rules: no em dashes, relative paths, a manifest that lists every file, SCORM identifiers and a save key of its own
 * - the questions: data.js is what the bank builds; 100 toss-up and bonus pairs in each of the six categories, 2018 to 2022;
 *   the wording is the Department of Energy's, letter for letter, apart from the repairs in question-bank/build/fixes.js
 * - the feedback: a line for every wrong choice and for every item of a list, a clue that does not give the answer away, a
 *   reason, a buzz phrase, a picture that exists with a caption; nothing read aloud holds markup or a sign that a voice drops
 * - the judge: every accepted form is right, every expected wrong answer gets its own line, the official answers pass, real
 *   words that look like an answer do not, 1,200 answers typed by hand get the verdict they should, and typing errors pass
 * - the sets: 300 simulated students: no question twice before a category is used up, no neighbours of one topic, missed
 *   questions back in the set, in the next one and after three more, at most half a set of reviews, the save under 4000
 *   characters and the same after it is read back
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
  if (q.id !== q.set + '.' + q.round + '.' + q.number + (q.type === 'toss-up' ? 'T' : 'B')) fail(q.id + ' has the wrong set, round or number in questions.json');
  if (q.figure && !fs.existsSync(path.join(BANK, 'images', q.figure + '.png'))) fail(q.id + ' has no picture file: run node build/images.js in question-bank/');
});
if (read(path.join(BANK, 'build', 'serials.json')) !== built.serials) fail('serials.json is not what the bank builds');

/* ------------------------------------------------------------------------------------------------- questions */
const strip = (h) => (typeof h === 'string' ? h : h[0]).replace(/<sup>/g, '^').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/’/g, "'").replace(/[“”]/g, '"');
const bare = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\[[^\]]*\](?=[ ,.;:?!)-]|$)/g, (m) => (/^\[(?:[A-Z][a-z]?|[A-Z][a-z])\]$|[A-Z][a-z]?\(/.test(m) ? m : '')).replace(/[^A-Za-z0-9+=√π×½<>%°]/g, '').toLowerCase();
const seen = {};
DATA.items.forEach((it) => {
  if (seen[it.id]) fail(it.id + ' is there twice'); seen[it.id] = it;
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
DATA.cats.forEach(([c, name]) => { const l = DATA.items.filter((i) => i.cat === c), T = l.filter((i) => /T$/.test(i.id)); if (l.length !== 200 || T.length !== 100 || T.some((t) => !seen[t.id.replace(/T$/, 'B')])) fail(name + ': not 100 pairs (' + l.length + ' questions)'); });

/* -------------------------------------------------------------------------------------------------- feedback */
const BANNED = [/spontaneous/i, /Graham/, /van der Waals/i, /diagonal rule/i, /6\.022/, /\bobviously\b|\bsimply\b|\bof course\b|\bjust remember\b/i, /[\u2014]/, /  /, /\?\?|!!/, /\bincorrect\b/i];
/* the official choices may use words that the feedback may not */
const every = DATA.items.concat(DATA.demo);
let figs = 0;
/* "not" in these questions belongs to the setting, not to what is asked for */
const PLAIN = ['15.16.23B', '16.2.12T', '16.7.18T', '17.12.11T'];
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
/* a number that is computed is accepted in the form in which it is printed, with every unit that the question allows */
sa.forEach((it) => {
  const j = it.j;
  [].concat(j.ok || [], j.also || [], j.w || [], strip(it.ans)).forEach((x) => verdict(it, x, ['right']));
  if (j.t === 'n') { verdict(it, j.l, ['right']); (j.u || []).forEach((u) => verdict(it, j.l.replace(/e(-?\d+)$/, ' x 10^$1') + ' ' + u, ['right'])); }
  (j.no || []).forEach((e) => (e.x || (e.w || []).concat(e.l || [])).forEach((x) => verdict(it, x, ['wrong'], e.fb)));
  (j.near || []).forEach((e) => e.w.forEach((x) => verdict(it, x, ['close'], e.fb)));
  (j.ask || []).forEach((e) => e.w.forEach((x) => verdict(it, x, ['form'], e.fb)));
  if (j.t === 'w' && j.ok[0].split(' ').length === 1) (j.nt || []).forEach((w) => { checks++; const r = Judge.check(it, w); if (r.v === 'right') fail(it.id + ': the real word "' + w + '" passes for ' + j.ok[0]); });
  /* the official answer as it is printed */
  const off = B.RAW[it.id].a.replace(/’/g, "'").replace(/\s*\[(?:[^\]]*[a-z]-[^\]]*|must [^\]]*|two)\]/gi, ''), main = off.replace(/\}\(/, '} (').replace(/ \(I\) /, '(I) ').replace(/(?:^|\s+)\((?!II\)|[–-]?\d+, ).*$/, '');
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
let longest = 0, sets = 0, close = 0, pairsBroken = 0;
for (let s = 1; s <= 300; s++) {
  const rand = UI.rng(s), S = Sched.blank(), skill = 0.2 + 0.7 * rand(), all = Sched.CATS;
  const cats = s % 3 === 0 ? all.slice() : UI.shuffle(all, rand).slice(0, 1 + Math.floor(rand() * 3)), opt = { cats, clock: s % 2 ? 'learn' : 'regional', hear: 'both', len: s % 4 ? 10 : 20 };
  S.opt = Object.assign(S.opt, opt);
  const asked = {}, missedAt = {};
  for (let k = 0; k < 14; k++) {
    S.cur = Sched.build(S, opt, rand); const C = S.cur, again = C.again; delete C.again; sets++;
    const at = 's' + s + ' set ' + (k + 1) + ': ', first = C.seq.slice(), counted = first.length;
    if (counted !== opt.len) fail(at + counted + ' questions');
    if (new Set(first.map((q) => q[0])).size !== counted) fail(at + 'a question twice');
    if (first.filter((q) => q[1] === 1).length > opt.len / 2) fail(at + 'more than half is review');
    first.forEach((q, i) => {
      const it = Sched.BY[q[0]];
      if (!cats.includes(it.cat)) fail(at + 'a question of another category');
      if (q[1] === 0 && asked[q[0]] && !again.includes(it.cat)) fail(at + it.id + ' came back as new although the category is not used up');
      if (q[1] === 1 && !(missedAt[q[0]] < k)) fail(at + it.id + ' is reviewed but was never missed');
      const last = i && Sched.BY[first[i - 1][0]];
      /* a toss-up and its own bonus stay together, whatever they are about */
      if (last && it.t === last.t && last.id.slice(0, -1) !== it.id.slice(0, -1)) close++;
      if (/T$/.test(it.id) && q[1] === 0 && (!first[i + 1] || Sched.BY[first[i + 1][0]].id !== it.id.replace(/T$/, 'B'))) pairsBroken++;
    });
    again.forEach((c) => Object.keys(asked).forEach((x) => { if (Sched.BY[x].cat === c) delete asked[x]; }));
    let guard = 0;
    while (C.i < C.seq.length && guard++ < 99) {
      const q = C.seq[C.i], right = rand() < skill, v = right ? 'right' : ['wrong', 'wrong', 'time', 'pass'][Math.floor(rand() * 4)];
      Sched.record(S, { v, own: 0, b: opt.clock === 'learn' ? null : rand() < 0.3 ? -1 : Math.round(rand() * 50) / 10 });
      if (q[1] === 0) asked[q[0]] = 1;
      if (!right && q[1] !== 2) {
        missedAt[q[0]] = k; const here = C.i;
        if (Sched.comeBack(C)) { const back = C.seq.findIndex((x, i) => i > here && x[0] === q[0]); if (C.seq[back][1] !== 2 || back - here < 3) fail(at + 'a missed question comes back after ' + (back - here)); }
        if (S.rev[q[0]][1] !== S.sets + 2) fail(at + 'a missed question is not due in the next set');
      }
      const text = JSON.stringify(Sched.pack(S)); longest = Math.max(longest, text.length);
      if (JSON.stringify(Sched.pack(Sched.unpack(JSON.parse(text)))) !== text) fail(at + 'the save changes when it is read back');
      C.i++;
    }
    if (C.seq.filter((q) => q[1] !== 2).length !== counted) fail(at + 'the number of counted questions changed');
    const right = C.seq.filter((q, i) => q[1] !== 2 && C.res[i].v === 'right').length, f = Sched.finish(S);
    if (!f.full || f.pct !== Math.round(100 * right / counted) || S.best < f.pct) fail(at + 'the score ' + f.pct);
  }
}
if (longest > 4000) fail('the save is up to ' + longest + ' characters');
if (close > sets * 0.005) fail(close + ' neighbours of one topic in ' + sets + ' sets');
if (pairsBroken) fail(pairsBroken + ' new toss-ups without their bonus next');
/* the worst save: every question seen and waiting, a long voice name, a set in progress */
const W = Sched.blank(); DATA.items.forEach((i) => { W.seen[i.n] = 1; W.rev[i.n] = [1, 99]; }); W.sets = 98; W.opt.voice = 'x'.repeat(60); W.opt.cats = Sched.CATS.slice(); W.cur = Sched.build(W, Object.assign({}, W.opt, { len: 20 }), UI.rng(1)); W.cur.seq.forEach((q, i) => { W.cur.res[i] = { v: 'wrong', own: 1, b: 19.9 }; }); W.cur.seq = W.cur.seq.concat(W.cur.seq); W.cur.res = W.cur.res.concat(W.cur.res); W.hist = Array(8).fill([63, 2, 20, 20]); Sched.CATS.forEach((c) => { W.tot[c] = [999, 999, 999, 999, 99, 999, 9999.9]; });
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
  if (O.best !== 70 || O.done !== 1 || O.sets !== 3 || O.opt.len !== 20 || O.tot[Sched.CATS[0]][6] !== 12.3 || !Object.keys(O.seen).length) fail('save: an old save is not read right');
  same(Sched.unpack(JSON.parse(JSON.stringify(Sched.pack(O)))), O, 'an old save changes when it is saved again');
}

console.log(DATA.items.length + ' questions, ' + figs + ' with a picture, ' + checks + ' judged answers, typing errors ' + JSON.stringify(sum) + ', ' + sets + ' sets, longest save ' + longest + ' (at worst ' + worst + ') characters');
if (errors.length) { console.log(errors.slice(0, 60).join('\n')); console.log('VALIDATE: ' + errors.length + ' PROBLEMS'); process.exit(1); }
console.log('VALIDATE: OK');
