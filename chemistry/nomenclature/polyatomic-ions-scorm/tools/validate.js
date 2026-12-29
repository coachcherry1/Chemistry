/* tools/validate.js: checks the package without a browser. Exit code 1 on any failure.
 *
 * The 20 ions are typed again here and compared with the list and with the
 * naming activities' own list. Then: the -ate and -ite rule holds, every
 * picture has the atoms of its formula, every right way to write an answer is
 * accepted, every wrong one gets its own line and never the answer, the graded
 * quiz never gives away another question, and 1,000 students are played
 * through the piles, the quiz and a retake.
 */
const fs = require('fs');
const path = require('path');
const { load, scripts, SRC } = require('./load.js');
const { CONFIG, UI, Ions, Judge, Sched, Draw, Steps, App } = load();
const ROOT = path.join(__dirname, '..');
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; if (bad < 40) console.log('FAIL ' + m); } };
const L = Ions.LIST;

/* ---- the package */
const man = fs.readFileSync(path.join(SRC, 'imsmanifest.xml'), 'utf8'), files = [];
(function walk(d) { fs.readdirSync(d).forEach((f) => { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else files.push(path.relative(SRC, p)); }); })(SRC);
files.filter((f) => f !== 'imsmanifest.xml').forEach((f) => ok(man.includes('href="' + f + '"'), 'manifest lacks ' + f));
(man.match(/<file href="([^"]+)"/g) || []).forEach((m) => ok(files.includes(m.slice(12, -1)), 'manifest names a missing file: ' + m));
ok(/POLYIONS_MANIFEST/.test(man) && !/BCATABLE|masteryscore=/.test(man), 'manifest identifiers');
ok(CONFIG.store === 'polyatomic-ions-state', 'its own save key');
const other = path.join(ROOT, '../../reactions/balancing-particles-scorm/src/js/util.js');
ok(fs.readFileSync(path.join(SRC, 'js/util.js'), 'utf8') === fs.readFileSync(other, 'utf8'), 'util.js differs from the balancing packages');
ok(/cmi\.core\.exit', 'suspend'/.test(fs.readFileSync(path.join(SRC, 'js/scorm.js'), 'utf8')), 'every exit must be a suspend exit: the work goes on for three days');

/* ---- wording */
const all = scripts().concat(['index.html', 'css/styles.css']).map((f) => [f, fs.readFileSync(path.join(SRC, f), 'utf8')])
  .concat(['tools/validate.js', 'tools/walkthrough.js', 'tools/layout.js', 'tools/answer-key.js', 'README.md', 'LEARNING_REVIEW.md', 'ANSWER_KEY.md'].filter((f) => fs.existsSync(path.join(ROOT, f))).map((f) => [f, fs.readFileSync(path.join(ROOT, f), 'utf8')]));
all.forEach(([f, t]) => ok(!t.includes(String.fromCharCode(0x2014)), 'em dash in ' + f));
all.filter(([f]) => /^(js|index|css)/.test(f)).forEach(([f, t]) => {
  ok(!/https?:\/\/(?!www\.w3\.org)/.test(t), 'a web address in ' + f);
  ok(!/\b(Klein|textbook)\b/i.test(t), 'the textbook is named in ' + f);
});
const student = all.filter(([f]) => /^js\/(ions|judge|steps|app|ask)\.js/.test(f)).map((x) => x[1].replace(/\/\*[\s\S]*?\*\//g, '')).join('\n');
ok(!/Nick the|mnemonic/i.test(student), 'no memory sentence: the class does not use one');
ok(!/half credit/i.test(student), 'no half credit');

/* ---- the list, typed again */
const AGAIN = 'NH4 1+ ammonium|CN 1- cyanide|OH 1- hydroxide|ClO 1- hypochlorite|ClO2 1- chlorite|ClO3 1- chlorate|ClO4 1- perchlorate|C2H3O2 1- acetate|MnO4 1- permanganate|NO2 1- nitrite|NO3 1- nitrate|BrO3 1- bromate|CO3 2- carbonate|CrO4 2- chromate|Cr2O7 2- dichromate|O2 2- peroxide|SO3 2- sulfite|SO4 2- sulfate|PO4 3- phosphate|PO3 3- phosphite'.split('|');
ok(L.length === 20 && AGAIN.length === 20, '20 ions');
const mine = L.map((x) => x.f + ' ' + Ions.charge(x.q).replace('−', '-') + ' ' + x.n);
AGAIN.forEach((a) => ok(mine.includes(a), 'the list lacks ' + a));
const naming = fs.readFileSync(path.join(ROOT, '../ionic-naming-scorm/src/js/data.js'), 'utf8').split('\n').filter((l) => /poly: true/.test(l));
ok(naming.length === 20, 'the naming activity has ' + naming.length + ' polyatomic ions');
naming.forEach((l) => {
  const t = /t: '(\w+)'/.exec(l)[1], name = /name: '(\w+)'/.exec(l)[1], q = +(/charges?: \[?(\d)/.exec(l)[1]) * (t === 'NH4' ? 1 : -1);
  ok(L.some((x) => x.f === t && x.n === name && x.q === q), 'differs from the naming activity: ' + l.trim());
});
ok([1, 2, 3].map((s) => Ions.inSet(s).length).join() === '6,6,8', 'sets of 6, 6 and 8');
/* the rule */
const by = Ions.byName;
L.filter((x) => x.from).forEach((x) => { const a = by[x.from]; ok(a.set === 1 && a.q === x.q && a.count.O === x.count.O + 1 && a.n.replace(/ate$/, 'ite') === x.n, 'the -ite rule fails for ' + x.n); });
ok(by.hypochlorite.count.O === by.chlorite.count.O - 1 && by.perchlorate.count.O === by.chlorate.count.O + 1, 'hypo- and per-');
ok(new Set(L.filter((x) => x.fam === 'Cl').map((x) => x.q)).size === 1, 'chlorine’s four have one charge');
/* what the hints and card lines claim */
const O = (a) => by[a].count.O, Q = (a) => by[a].q;
ok(['nitrate', 'chlorate', 'bromate', 'carbonate'].every((a) => O(a) === 3) && ['sulfate', 'phosphate'].every((a) => O(a) === 4), 'hints: number of O');
ok(Q('nitrate') === Q('chlorate') && Q('chlorate') === Q('bromate') && Q('carbonate') === Q('sulfate') && Q('hydroxide') === Q('cyanide') && Q('acetate') === Q('nitrate') && Q('permanganate') === Q('perchlorate') && Q('chromate') === Q('dichromate') && Q('chromate') === Q('sulfate') && Q('peroxide') === -2, 'hints: charges');
ok(L.filter((x) => x.q === -3).map((x) => x.n).join() === 'phosphate,phosphite' && L.filter((x) => x.q > 0).length === 1, 'hints: the largest and the only positive charge');
ok(O('permanganate') === O('chromate') && O('chromate') === O('sulfate') && O('dichromate') === 2 * O('chromate') - 1 && by.acetate.count.C === by.acetate.count.O, 'hints: chromate and acetate');
L.forEach((x) => { const w = (x.note.match(/(Two|Three|Four|seven) O\b/) || [])[1]; if (w && !/not|share/.test(x.note)) ok({ Two: 2, Three: 3, Four: 4 }[w] === x.count.O, 'card of ' + x.n + ': ' + x.note); });
/* no hint gives its own answer */
L.forEach((x) => {
  const F = [x.f, Ions.sub(x.f), Ions.pretty(x)].concat(x.also || []);
  if (x.n !== 'peroxide') F.forEach((f) => ok(!(x.ah + ' ' + x.qh).split(/[\s.,]+/).includes(f), 'hint gives the formula of ' + x.n));
  ok(!x.qh.includes(Ions.charge(x.q)), 'hint gives the charge of ' + x.n);
  ok(!new RegExp('\\b' + x.n + '\\b', 'i').test(x.nh), 'hint gives the name ' + x.n);
});

/* ---- the pictures */
L.forEach((x) => {
  const a = Draw.atoms(x.f), c = {};
  a.forEach((p) => { c[p.el] = (c[p.el] || 0) + 1; });
  ok(JSON.stringify(Object.keys(c).sort().map((e) => [e, c[e]])) === JSON.stringify(Object.keys(x.count).sort().map((e) => [e, x.count[e]])), 'picture of ' + x.n + ' has the wrong atoms');
  const links = a.map(() => 0);
  a.forEach((p, i) => a.forEach((q, j) => {
    if (j <= i) return;
    const d = Math.hypot(p.x - q.x, p.y - q.y), r = Draw.EL[p.el][0] + Draw.EL[q.el][0];
    if (d < r) { links[i]++; links[j]++; }
    ok(d > 0.78 * r, 'picture of ' + x.n + ': ' + p.el + ' and ' + q.el + ' overlap too much');
  }));
  ok(links.every((k) => k > 0), 'picture of ' + x.n + ': an atom touches nothing');
});

/* ---- right answers, however they are written */
const right = (T, s, q) => Judge.formula(T, s, q).kind === 'right' && Judge.formula(T, s, q, true).kind === 'right';
L.forEach((x) => {
  [x.f, Ions.sub(x.f), ' ' + x.f + ' ', '(' + x.f + ')', '[' + x.f + ']', x.f.split('').join(' ')].concat(x.also || []).forEach((s) => ok(right(x, s, x.q), 'refused ' + s + ' for ' + x.n));
  [x.n, x.n.toUpperCase(), x.n + ' ion', ' ' + x.n + ' ', x.n.charAt(0).toUpperCase() + x.n.slice(1), x.n.replace('sulf', 'sulph')].forEach((s) => ok(Judge.name(x, s).kind === 'right' && Judge.name(x, s, true).kind === 'right', 'refused ' + s));
});

/* ---- sent back, never counted */
const back = (r, code, what) => ok(r.kind === 'back' && r.code === code, what + ' gave ' + r.kind + ' ' + r.code + ': ' + r.line);
L.forEach((x) => {
  back(Judge.formula(x, '', x.q), 'empty', x.n + ' blank'); back(Judge.formula(x, x.f, null), 'charge', x.n + ' with no charge');
  back(Judge.formula(x, x.f + '2-', x.q), 'sign', x.f + ' with a typed charge'); back(Judge.formula(x, x.f.toLowerCase(), x.q), 'caps', x.f.toLowerCase());
  if (/O/.test(x.f)) back(Judge.formula(x, x.f.replace('O', '0'), x.q), 'zero', x.f + ' with a zero');
  back(Judge.name(x, ''), 'empty', x.n + ' blank name');
});
[['Co3', 'carbonate'], ['CLO3', 'chlorate'], ['Po4', 'phosphate'], ['No3', 'nitrate'], ['Cn', 'cyanide'], ['CRO4', 'chromate'], ['MNO4', 'permanganate'], ['BRO3', 'bromate'], ['Nh4', 'ammonium'], ['CR2O7', 'dichromate'], ['Oh', 'hydroxide']].forEach(([s, t]) => back(Judge.formula(by[t], s, by[t].q), 'caps', s));
[['HO', 'hydroxide'], ['NC', 'cyanide'], ['O4S', 'sulfate'], ['C2O2H3', 'acetate'], ['O3N', 'nitrate']].forEach(([s, t]) => back(Judge.formula(by[t], s, by[t].q), 'order', s));
['sulfat>sulfate', 'phospate>phosphate', 'phosphat>phosphate', 'permangante>permanganate', 'permanganat>permanganate', 'dicromate>dichromate', 'cromate>chromate', 'amonium>ammonium', 'hydroxyde>hydroxide', 'hidroxide>hydroxide', 'cynide>cyanide', 'acetat>acetate',
  'carbonat>carbonate', 'carbanate>carbonate', 'hypoclorite>hypochlorite', 'percholrate>perchlorate', 'perclorate>perchlorate', 'nitrat>nitrate', 'clorate>chlorate', 'chlorte>chlorate', 'chlorte>chlorite', 'peroxid>peroxide', 'bromat>bromate', 'phosfite>phosphite', 'sulfit>sulfite'].forEach((p) => { const [s, t] = p.split('>'); back(Judge.name(by[t], s), 'spell', s); });

/* ---- wrong answers: one line each, the slip named, the answer never shown */
let lines = 0;
const words = new Set();
function wrong(T, r, dir, what, codes, plain) {
  lines++;
  ok(r.kind === 'wrong' && Judge.WHAT[r.code] && (!codes || codes.includes(r.code)), what + ' gave ' + r.kind + ' ' + r.code + (codes ? ', wanted ' + codes : ''));
  if (!r.line) return;
  words.add(r.line);
  ok(!/undefined|null|NaN/.test(r.line) && r.line.length < 190 && r.line.split(/[.?] /).length <= 5, what + ', line: ' + r.line);
  if (dir === 0) ok(!r.line.split(/[\s.,]+/).some((w) => w === T.f || w === Ions.sub(T.f) && T.f !== 'O2' || w === Ions.pretty(T) && T.f !== 'O2'), what + ' gives the formula: ' + r.line);
  else ok(!new RegExp('(^|[^a-z])' + T.n + '([^a-z]|$)', 'i').test(r.line), what + ' gives the name: ' + r.line);
  if (plain) L.forEach((x) => { if (x !== T) ok(!new RegExp('\\b' + x.n + '\\b', 'i').test(r.line) && !r.line.includes(Ions.sub(x.f) + ' ') && !r.line.includes(Ions.pretty(x)), 'the quiz names ' + x.n + ' in a line about ' + T.n + ': ' + r.line); });
}
const DOES = ['SO', 'S', 'N', 'C', 'P', 'Cl', 'Br', 'O', 'H', 'NH3', 'H2O', 'CO2', 'NO4', 'SO2', 'SO5', 'CO4', 'CO', 'PO2', 'PO5', 'BrO4', 'BrO2', 'ClO5', 'Cr2O4', 'CrO7', 'CrO3', 'MnO2', 'Cr2O8', 'CH3', 'CHO2', 'C2O4', 'HCO3', 'HSO4', 'OH2', 'O3', 'N2', 'CN2', 'NaCl', 'Mn', 'Cr'];
[false, true].forEach((plain) => L.forEach((T) => {
  [1, -1, -2, -3].forEach((q) => {
    if (q !== T.q) wrong(T, Judge.formula(T, T.f, q, plain), 0, T.n + ' with ' + q, ['q'], plain);
    L.forEach((U) => { if (U !== T) wrong(T, Judge.formula(T, U.f, q, plain), 0, U.f + ' ' + q + ' for ' + T.n, U.fam === T.fam ? (q === T.q ? ['o'] : ['b']) : (q === T.q ? ['a'] : ['c']), plain); });
    DOES.forEach((s) => wrong(T, Judge.formula(T, s, q, plain), 0, s + ' ' + q + ' for ' + T.n, null, plain));
  });
  L.forEach((U) => { if (U !== T) { const r = Judge.name(T, U.n, plain); wrong(T, r, 1, U.n + ' for ' + T.f, [U.fam === T.fam ? 'e' : 'n'], plain); } });
  Object.keys(Ions.IDES).concat(Object.values(Ions.ELEMENT), ['ammonia', 'manganate', 'bicarbonate', 'cat', 'ox', 'oxygenate']).forEach((s) => wrong(T, Judge.name(T, s, plain), 1, s + ' for ' + T.f, null, plain));
}));
[['perchlorite', 'perchlorate'], ['hypochlorate', 'hypochlorite'], ['bromite', 'bromate'], ['carbonite', 'carbonate'], ['permanganite', 'permanganate'], ['dichromite', 'dichromate'], ['acetite', 'acetate'], ['cyanate', 'cyanide']].forEach(([s, t]) => wrong(by[t], Judge.name(by[t], s), 1, s, ['e']));
ok(/is sulfate/.test(Judge.formula(by.sulfite, 'SO4', -2).line) && /charge is right/.test(Judge.formula(by.sulfite, 'SO4', -2).line), 'the example in the plan');
ok(/oxide/.test(Judge.formula(by.peroxide, 'O', -2).line) && /ammonia/.test(Judge.formula(by.ammonium, 'NH3', 1).line) && /sulfide/.test(Judge.formula(by.sulfite, 'S', -2).line), 'the look-alikes of the plan');

/* ---- lesson questions: every wrong choice has its reason, the right one is not the longest */
const T = Steps.TEXT;
[T.PIECE, T.ALIKE, T.ALWAYS].forEach((q) => {
  ok(q.c.slice(1).every((c) => c[1] && c[1].length > 15) && !q.c[0][1] && q.why, 'reasons in: ' + q.stem);
  ok(q.c.slice(1).some((c) => c[0].length > q.c[0][0].length), 'the right choice is the longest in: ' + q.stem);
});
T.REAL.forEach((r) => {
  const x = by[r.n], f = r.f.replace(/[()]/g, '');
  ok(x && f.includes(x.f), r.t + ': ' + r.f + ' does not hold ' + r.n);
  ok(r.after.includes(Ions.pretty(x)) && r.after.startsWith(r.f.replace(/\d/g, (d) => Ions.sub(d))), r.t + ': ' + r.after);
  /* the charges of the compound cancel */
  const CAT = { Na: 1, Ca: 2, Mg: 2 }, m = /^(Na|Ca|Mg)\(?([A-Z][A-Za-z0-9]*?)\)?(\d?)$/.exec(r.f);
  if (r.f === 'NH4NO3') ok(by.ammonium.q + by.nitrate.q === 0, 'NH4NO3');
  else { const many = /\)/.test(r.f) ? +m[3] : 1; ok(CAT[m[1]] + x.q * many === 0, r.f + ' is not neutral'); }
});

/* ---- 1,000 students */
let longest = 0, shortGap = 99, setGap = 99, save = 0, most = 0;
const ion = Sched.ion, dir = Sched.dir, SET = L.map((x) => x.set);
function play(pile, rand, p, both, first, extra) {
  const known = [], missed = [], seen = {}, last = {};
  let k = 0, prev = null;
  while (pile.length && k < 900) {
    const c = pile[0], real = c < Sched.FILL;
    if (last[c % 40] != null && real && seen[c] === 'missed') shortGap = Math.min(shortGap, k - last[c]);
    if (prev != null) ok(ion(prev) !== ion(c), 'two questions in a row on ' + L[ion(c)].n);
    const good = rand() < p;
    pile.shift();
    if (good) { if (real) { known.push(c); seen[c] = 'right'; } } else { if (real) missed.push(ion(c)); Sched.miss(pile, c, rand, { known, both, extra, missed }); if (real) { seen[c] = 'missed'; ok(pile.includes(c), 'a miss did not come back'); if (both) ok(pile.includes(2 * ion(c) + 1 - dir(c)) || known.includes(2 * ion(c) + 1 - dir(c)), 'Day 2: not asked both ways'); } }
    last[c % 40] = k; prev = c; k++;
    if (first) first(c, good);
  }
  ok(!pile.length, 'a pile that never ends');
  longest = Math.max(longest, k);
  return known;
}
for (let s = 1; s <= 1000; s++) {
  const rand = UI.rng(s), p = [0.35, 0.6, 0.8, 0.95][s % 4];
  let m = new Array(40).fill(0);
  const all40 = L.reduce((a, x) => a.concat([2 * x.i, 2 * x.i + 1]), []);
  const pile = Sched.order(all40, rand);
  ok(new Set(pile).size === 40, 'Day 1: 40 different questions');
  for (let i = 1; i < 40; i++) ok(!Ions.near(ion(pile[i]), ion(pile[i - 1])), 'Day 1: look-alikes side by side');
  let k = play(pile.slice(), rand, p, false, (c, good) => { if (!good && c < 40) m[c] = Math.min(9, m[c] + 1); });
  ok(new Set(k).size === 40, 'Day 1: every ion right once each way');
  const two = Sched.harder(m.join(''), rand);
  ok(new Set(two.map(ion)).size === 20, 'Day 2: all 20');
  two.forEach((c) => ok(m[c] >= m[2 * ion(c) + 1 - dir(c)], 'Day 2: not the harder way'));
  k = play(two.slice(), rand, p, true);
  ok(new Set(k.map(ion)).size === 20, 'Day 2: every ion back');
  const q = Sched.quiz(rand), again = Sched.quiz(rand, q);
  [q, again].forEach((z) => {
    ok(new Set(z.map(ion)).size === 20 && z.filter((c) => dir(c) === 0).length === 10, 'quiz: 20 ions, 10 each way');
    [1, 2, 3].forEach((t) => ok(z.filter((c) => SET[ion(c)] === t && dir(c) === 0).length === [0, 3, 3, 4][t], 'quiz: half and half in set ' + t));
    for (let i = 1; i < 20; i++) ok(!Ions.near(ion(z[i]), ion(z[i - 1])), 'quiz: look-alikes side by side');
  });
  again.forEach((c) => ok(q.includes(2 * ion(c) + 1 - dir(c)), 'a retake asks the other way'));
  ok(Sched.worst(m.join(''), 10, rand).length === 10, 'refresher');
  /* the smallest piles still keep a missed ion apart */
  Object.keys(Steps.PILES).forEach((z) => { const g = shortGap; shortGap = 99; play(Sched.order(Steps.PILES[z].map((a) => 2 * by[a].i), rand), rand, p, false, null, Steps.EARLIER[z].map((a) => 2 * by[a].i)); setGap = Math.min(setGap, shortGap); shortGap = g; });
}
/* a big save: everything missed, all work open */
{
  const st = App.newState(), many = Array.from({ length: 48 }, (_, i) => 30 + i % 50);
  st.m = '9'.repeat(40); st.days = { 1: '2027-02-08', 2: '2027-02-09', 3: '2027-02-10' }; st.g1 = st.g2 = 1;
  App.STEPS.forEach((s) => { st.done[s.id] = 1; });
  const w = { f: 0, t: 1, a: 'hypochlorite and so on x', c: -2 }, d = { q: many, n: 40, w, k: many.slice(0, 40), m: many.slice(0, 20) }, e = { q: [], n: 8, w: {}, k: [], m: [1, 2, 3, 4, 5, 6, 7, 8] };
  st.d = { piece: { x: [1, 2, 3, 0] }, ates: { s: 2, c: { x: [2, 1, 0] }, d: { a: e } }, count: { s: 6, t: 1, w0: w, w1: w, w2: w, f: 4, d: { s: e } }, four: { x: [1, 2, 3, 0] }, eight: { s: 4, d: { e, f: e } }, mix: d, cold: d, real: { s: 5, w0: w, w1: w, w2: w, w3: w, w4: w }, more: Object.assign({ t: 999.9, c: 9 }, d) };
  st.q = { o: Sched.quiz(UI.rng(1)), r: 'x'.repeat(20), w, b: Sched.quiz(UI.rng(1)), bi: 12 };
  save = JSON.stringify(st).length;
  ok(save < 3600, 'the largest save is ' + save + ' characters');
}
ok(shortGap >= 3 && setGap >= 3, 'a missed question came back after ' + (shortGap - 1) + ' others, in a set after ' + (setGap - 1));

console.log((bad ? bad + ' of ' : '') + n.toLocaleString('en-US') + ' checks ' + (bad ? 'FAILED' : 'passed') + '. ' + lines.toLocaleString('en-US') + ' wrong answers judged (' + words.size + ' different lines); longest pile ' + longest + ' questions; a miss comes back after ' + (shortGap - 1) + ' others or more, in a set ' + (setGap - 1) + '; largest save ' + save + ' characters.');
process.exit(bad ? 1 : 0);
