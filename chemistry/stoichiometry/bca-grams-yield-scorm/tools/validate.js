/* tools/validate.js: checks the package without a browser. Exit code 1 on any failure.
 *
 * The chemistry is worked a second way here, from numbers typed again: every
 * reaction is balanced against a list of its own, every molar mass added up
 * from a second list of atomic masses, every gas in liters checked against a
 * list of boiling points, and every problem worked from the grams and liters on
 * screen to the answer. Then: the masses before and after agree, the draw
 * keeps its promises for many students, the judge accepts every right answer
 * whatever its figures and whichever periodic table it came from, and names
 * every slip, and the wording rules hold.
 */
const fs = require('fs');
const path = require('path');
const { load, scripts, SRC } = require('./load.js');
const o = load();
const { Chem, Rx, Mass, Tex, Bca, Gram, Gen, Steps, App, Work } = o;
const ROOT = path.join(__dirname, '..');
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; if (bad < 40) console.log('FAIL ' + m); } };
const SEEDS = 1500;

/* ---- the package */
const man = fs.readFileSync(path.join(SRC, 'imsmanifest.xml'), 'utf8');
const files = [];
(function walk(d) { fs.readdirSync(d).forEach((f) => { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else files.push(path.relative(SRC, p)); }); })(SRC);
files.filter((f) => f !== 'imsmanifest.xml').forEach((f) => ok(man.includes('href="' + f + '"'), 'manifest lacks ' + f));
(man.match(/<file href="([^"]+)"/g) || []).forEach((m) => ok(files.includes(m.slice(12, -1)), 'manifest names a missing file: ' + m));
ok(/BCAYIELD_MANIFEST/.test(man) && !/BCATABLE|masteryscore=/.test(man), 'manifest identifiers');
ok(o.CONFIG.store === 'bca-grams-yield-state', 'its own save key');
const same = (f, dir, why) => ok(fs.readFileSync(path.join(SRC, f), 'utf8') === fs.readFileSync(path.join(ROOT, dir, 'src', f), 'utf8'), f + ' differs from ' + why + ': a fix goes into both');
['util', 'scorm', 'chem', 'reactions', 'particles', 'bca', 'table'].forEach((f) => same('js/' + f + '.js', '../bca-tables-scorm', 'package 1'));
same('css/styles.css', '../bca-tables-scorm', 'package 1');
['elements', 'ptable', 'tex'].forEach((f) => same('js/' + f + '.js', '../../moles/combustion-analysis-scorm', 'the formula packages'));

/* ---- wording */
const all = scripts().concat(['index.html', 'css/styles.css', 'css/grams.css']).map((f) => [f, fs.readFileSync(path.join(SRC, f), 'utf8')])
  .concat(['tools/validate.js', 'tools/walkthrough.js', 'tools/layout.js', 'tools/load.js', 'tools/answer-key.js', 'README.md', 'LEARNING_REVIEW.md', 'ANSWER_KEY.md'].filter((f) => fs.existsSync(path.join(ROOT, f))).map((f) => [f, fs.readFileSync(path.join(ROOT, f), 'utf8')]));
all.forEach(([f, t]) => ok(!t.includes(String.fromCharCode(0x2014)), 'em dash in ' + f));
all.filter(([f]) => /^(js|index|css)/.test(f)).forEach(([f, t]) => {
  ok(!/https?:\/\/(?!www\.w3\.org)/.test(t), 'a web address in ' + f);
  ok(!/\b(Klein|textbook)\b/i.test(t), 'the textbook is named in ' + f);
});
const own = all.filter(([f]) => /js\/(mass|grams|problems|figs|work|steps|app)\.js/.test(f)).map((x) => x[1].replace(/\/\*[\s\S]*?\*\//g, '')).join('\n');
ok(!/limiting reagent|excess reagent/i.test(own), 'the class says reactant, not reagent');
ok(!/\bxs\b|plenty|with excess/i.test(own), 'a reactant given as xs or plenty');
ok(!/stands? for [^.\n]{0,30}\bmol\b|(particle|circle)[^.\n]{0,20} (is|represents|equals) [0-9.]+ mol/i.test(own), 'a legend in moles per particle');

/* ---- typed again: coefficients, and atomic masses to more places than the screen shows */
const BY_HAND = { ammonia: [1, 3, 2], al2o3: [4, 3, 2], co2: [2, 1, 2], cao: [2, 1, 2], cuo: [2, 1, 2], mgo: [2, 1, 2], nacl: [2, 1, 2], kbr: [2, 1, 2], no2: [2, 1, 2],
  so3: [2, 1, 2], znhcl: [1, 2, 1, 1], mghcl: [1, 2, 1, 1], methane: [1, 2, 1, 2], cl2ki: [1, 2, 2, 1], rust: [4, 3, 2], mg3n2: [3, 1, 1], li3n: [6, 1, 2], p4o10: [1, 5, 1], ethene: [1, 3, 2, 2],
  fe2o3co: [1, 3, 2, 3], alcucl2: [2, 3, 2, 3] };
const AW = { H: 1.008, C: 12.011, N: 14.007, O: 15.999, Cl: 35.453, Br: 79.904, I: 126.904, S: 32.065, P: 30.974, Li: 6.94, Na: 22.990, K: 39.098, Mg: 24.305, Ca: 40.078, Al: 26.982, Fe: 55.845, Cu: 63.546, Zn: 65.38 };
const mm = (f, t) => { const e = Chem.parse(f); return Object.keys(e).reduce((a, x) => a + e[x] * t(x), 0); };
/* normal boiling points in °C (CRC Handbook), typed again: a gas at STP boils below 0 °C */
const BOILS = { H2: -253, O2: -183, N2: -196, Cl2: -34, CO: -192, CO2: -78, CH4: -161, C2H4: -104, NO: -152, SO2: -10, NH3: -33, NO2: 21, SO3: 45, Br2: 59, H2O: 100, I2: 184 };
const near = (x, y, tol) => Math.abs(x - y) <= tol * Math.abs(y) + 1e-9;
const TABLES = {
  'two decimals': (x) => Math.round(AW[x] * 100) / 100, 'full masses': (x) => AW[x], 'hydrogen 1.01': (x) => (x === 'H' ? 1.01 : Math.round(AW[x] * 10) / 10),
  'whole numbers, Cl 35.5': (x) => (x === 'Cl' ? 35.5 : Math.round(AW[x]))
};
const pool = Object.keys(Gen.TARGET);
const L = Gen.LESSON;
const lesson = [L.worked, L.faded, L.alone, L.yield, L.faded2, ...L.mistakes].map((x) => Gram.make(x));
const lessonIds = new Set([L.warm.rx, ...lesson.map((p) => p.id)]);
pool.concat([...lessonIds]).forEach((id) => {
  const co = Chem.balance(Rx.get(id)), sp = Chem.species(Rx.get(id));
  ok(BY_HAND[id] && JSON.stringify(co) === JSON.stringify(BY_HAND[id]), 'coefficients of ' + id);
  sp.forEach((f) => ok(Math.abs(Mass.of(f) - mm(f, (x) => Math.round(AW[x] * 10 + 1e-6) / 10)) < 1e-6 && near(Mass.of(f), mm(f, (x) => AW[x]), 0.009), 'molar mass of ' + f + ': ' + Mass.text(f)));
  ok(Math.abs(co.reduce((a, c, i) => a + (i < 2 ? -1 : 1) * c * Mass.of(sp[i]), 0)) < 1e-6, 'the molar masses of ' + id + ' do not balance');
});
pool.forEach((id) => {
  ok(!lessonIds.has(id) && !Gen.KEEP_OUT.includes(id), id + ' is in the lesson, or belongs to the entrance exam sample');
  ok(BY_HAND[id][0] !== BY_HAND[id][1], id + ' is 1 to 1: the smaller number of moles would do');
  ok(Gen.TARGET[id] >= 2 && Gen.TARGET[id] < BY_HAND[id].length, 'the product asked about in ' + id);
});
ok(Mass.text('H2') === '2.0' && Mass.text('Cl2') === '71.0' && Mass.text('Cu') === '63.5' && Mass.text('Fe2O3') === '159.6', 'molar masses to the tenths');

/* ---- one problem, worked again from the grams on screen */
const num = (t) => parseFloat(t.replace('−', '-'));
/* half a unit in the last figure of a rounded number */
const slack = (t) => 0.5 * Math.pow(10, -(t.includes('.') ? t.split('.')[1].length : 0)) + 1e-9;
function again(P, name) {
  const co = BY_HAND[P.id], M = P.sp.map((f) => mm(f, (x) => Math.round(AW[x] * 10 + 1e-6) / 10)), text = Gram.prompt(P);
  const read = [...text.matchAll(/([\d.]+) (g|L) of ([a-zA-Z() ,]+?)( gas)?, (\S+?),( at STP)?/g)].map((m) => ({ v: +m[1], u: m[2], gas: !!m[4], f: m[5], stp: !!m[6] }));
  ok(read.length === (P.ask === 'yield' ? 3 : 2), name + ': the amounts in the question: ' + text);
  read.forEach((r, i) => {
    ok(r.f === Chem.pretty(P.sp[i < 2 ? i : P.T]), name + ': the formula in the question');
    ok((r.u === 'L') === r.gas && (r.u === 'L') === r.stp, name + ': liters are of a gas at STP, and only liters: ' + text);
  });
  const litersOut = /How many liters of [^?]+ gas, \S+, at STP, can form\?$/.test(text);
  ok(litersOut === (P.uo === 'L') && !(litersOut && P.ask !== 'product'), name + ': the unit of the answer');
  ok(P.ask !== 'left' || /How many grams of the excess reactant are left over\?$/.test(text), name + ': what is left is asked in grams');
  read.map((r, i) => (r.u === 'L' ? P.sp[i] : null)).concat(litersOut ? P.sp[P.want] : null).filter(Boolean).forEach((f) => ok(BOILS[f] < 0 && Gram.GASES.includes(f), name + ': ' + f + ' is not a gas at STP'));
  const mol = [0, 1].map((i) => read[i].v / (read[i].u === 'L' ? 22.4 : M[i])), given = [mol[0] * M[0], mol[1] * M[1], read[2] ? read[2].v : 0];
  ok(read.slice(0, 2).every((r, i) => r.u === 'L' || r.v === num(P.g[i])), name + ': the grams in the question');
  const run = [mol[0] / co[0], mol[1] / co[1]], k = Math.min(...run), lim = run[0] < run[1] ? 0 : 1;
  ok(P.lim === lim, name + ': the limiting reactant');
  mol.forEach((x, i) => ok(near(x, num(P.t.B[i]), 0.006), name + ': moles of ' + P.sp[i]));
  P.sp.forEach((f, i) => {
    const left = i < 2 ? mol[i] - co[i] * k : co[i] * k, g = left * M[i];
    if (i === lim) { ok(P.t.A[i] === '0' && P.ga[i] === '0', name + ': the limiting reactant ends at 0'); return; }
    ok(Math.abs(left - num(P.t.A[i])) <= slack(P.t.A[i]) + 0.006 * (i < 2 ? mol[i] : left), name + ': moles left of ' + f + ', ' + left + ' and ' + P.t.A[i]);
    ok(Math.abs(g - num(P.ga[i])) <= slack(P.ga[i]) + 0.006 * (i < 2 ? given[i] : g), name + ': grams of ' + f + ', ' + g + ' and ' + P.ga[i]);
  });
  const before = given[0] + given[1], after = P.ga.reduce((a, t) => a + num(t), 0);
  ok(Math.abs(before - after) <= P.ga.reduce((a, t) => a + (t === '0' ? 0 : slack(t)), 0) + 0.006 * before, name + ': mass before ' + before + ', after ' + after);
  { const x = co[P.want] * k, a = P.want < 2 ? mol[P.want] - x : x, v = a * (litersOut ? 22.4 : M[P.want]); ok(Math.abs(v - num(P.gt)) <= slack(P.gt) + 0.006 * (P.want < 2 ? mol[P.want] * M[P.want] : v), name + ': the answer, ' + v + ' and ' + P.gt); }
  if (P.ask === 'yield') {
    const th = co[P.T] * k * M[P.T];
    ok(P.uo === 'g' && near(100 * given[2] / th, num(P.pt), 0.008) && num(P.pt) < 100, name + ': percent yield ' + P.pt);
    ok(P.want === P.T, name + ': the yield is of a product');
  } else if (P.ask === 'left') ok(P.want === 1 - lim, name + ': what is left is the other reactant');
  ok(!/undefined|NaN/.test(text + JSON.stringify(P.t) + P.ga.join()), name + ': undefined');
  ok(!/\bmol|limiting|coefficient|\btable\b|theoretical/i.test(text), name + ': the question names the method: ' + text);
  ok((text.match(/\?/g) || []).length === 1, name + ': one question only');
  [0, 1].forEach((i) => Tex.toMathML(Gram.texLine(Gram.lineG(P, i)), true));
  Tex.toMathML(Gram.texLine(Gram.lineM(P, 'A', P.want)), true);
  if (P.ask === 'yield') Tex.toMathML(Gram.texYield(P), true);
}

/* ---- a line in liters of a gas at STP */
function judgeL(l, name) {
  const a = num(l.from), to = l.dir === 'Lm', f = to ? (m) => a / m : (m) => a * m, at = name + ' ' + l.dir + ' ' + l.f + ': ', says = (m, x) => Gram.judgeLine(l, m, x), M = Mass.of(l.f);
  ok(BOILS[l.f] < 0, at + 'not a gas at STP');
  let r = says('22.4', l.to); ok(r.kind === 'right' && !r.note, at + 'its own answer, ' + l.to + ': ' + JSON.stringify(r));
  r = says('22.4', strip(f(22.4))); ok(r.kind === 'right', at + 'the unrounded answer');
  if (Bca.figures(strip(f(22.4))) > 4) ok(/^Sig figs: /.test(r.note) && r.note.includes(l.to), at + 'a note on figures');
  r = says('22.4', strip(to ? a * 22.4 : a / 22.4)); ok(r.kind === 'wrong' && (to ? /multiplied\. Liters/ : /divided/).test(r.msg), at + 'turned round: ' + JSON.stringify(r));
  r = says(Mass.text(l.f), strip(f(M))); ok(r.kind === 'wrong' && /That is the molar mass of .* This is in liters/.test(r.msg) && r.bad.join() === 'mm', at + 'the molar mass for liters: ' + JSON.stringify(r));
  if (l.co > 1) { r = says(strip(l.co * 22.4), strip(f(l.co * 22.4))); ok(r.kind === 'wrong' && (new RegExp('That is ' + l.co + ' × 22')).test(r.msg), at + '22.4 × coefficient: ' + JSON.stringify(r)); }
  ok(says('', l.to).kind === 'blank' && says('22.4', 'abc').kind === 'blank', at + 'a blank is not counted');
  [['7.7', '777'], ['22.4', '777'], ['999', l.to]].forEach((x) => { r = says(x[0], x[1]); ok(r.kind === 'wrong' && r.msg && !/undefined|NaN|gram/.test(r.msg) && r.bad.length, at + 'no reason for ' + x + ': ' + r.msg); });
}

/* ---- the judge */
const strip = (x) => String(+x.toPrecision(10));
function judge(P, name) {
  const lines = [Gram.lineG(P, 0), Gram.lineG(P, 1), Gram.lineM(P, 'A', P.want)];
  lines.forEach((l) => {
    if (l.dir === 'Lm' || l.dir === 'mL') { judgeL(l, name); return; }
    const M = Mass.of(l.f), a = num(l.from), f = l.dir === 'gm' ? (m) => a / m : (m) => a * m, at = name + ' ' + l.dir + ' ' + l.f + ': ';
    const says = (m, x) => Gram.judgeLine(l, m, x);
    let r = says(Mass.text(l.f), l.to);
    ok(r.kind === 'right' && !r.note, at + 'its own answer, ' + l.to + ': ' + JSON.stringify(r));
    r = says(strip(M), strip(f(M))); ok(r.kind === 'right', at + 'the unrounded answer');
    if (Bca.figures(strip(f(M))) > 4) ok(/^Sig figs: /.test(r.note) && r.note.includes(l.to), at + 'a note on figures');
    Object.keys(TABLES).forEach((t) => { const m = mm(l.f, TABLES[t]); [strip(f(m)), Gram.sf(f(m), 3)].forEach((x) => ok(says(strip(m), x).kind === 'right', at + t + ' refused: ' + strip(m) + ', ' + x)); });
    r = says(Mass.text(l.f), strip(l.dir === 'gm' ? a * M : a / M));
    if (!near(M * M, 1, 0.04)) ok(r.kind === 'wrong' && (l.dir === 'gm' ? /multiplied|Upside/ : /divided/).test(r.msg), at + 'turned round: ' + JSON.stringify(r));
    if (l.co > 1) { r = says(strip(l.co * M), strip(f(l.co * M))); ok(r.kind === 'wrong' && /A molar mass is for 1 mol/.test(r.msg) && r.bad.join() === 'mm', at + 'molar mass × coefficient: ' + JSON.stringify(r)); }
    if (/^[A-Z][a-z]?\d$/.test(l.f)) { r = says(strip(M / +l.f.slice(-1)), strip(f(M / +l.f.slice(-1)))); ok(r.kind === 'wrong' && /atoms, so its molar mass/.test(r.msg), at + 'one atom of a diatomic'); }
    r = says('22.4', strip(f(22.4))); if (!near(M, 22.4, 0.02) && !near(l.co * M, 22.4, 0.02)) ok(r.kind === 'wrong' && /liters of a gas at STP\. This is in grams/.test(r.msg) && r.bad.join() === 'mm', at + '22.4 for grams: ' + JSON.stringify(r));
    ok(says('', l.to).kind === 'blank' && says(Mass.text(l.f), 'abc').kind === 'blank', at + 'a blank is not counted');
    [['7.7', '777'], [Mass.text(l.f), '777'], ['999', l.to]].forEach((x) => { r = says(x[0], x[1]); ok(r.kind === 'wrong' && r.msg && !/undefined|NaN/.test(r.msg) && r.bad.length, at + 'no reason for ' + x); });
  });
  /* the amount picked in the table: only the right one, or the same number in the Change row */
  ['B', 'C', 'A'].forEach((s) => P.sp.forEach((f, i) => {
    if (P.t[s][i] === '0') return;
    const m = Gram.judgePick(P, s, i), right = i === P.want && (s === 'A' || (s === 'C' && P.ask !== 'left'));
    ok(right ? m === '' : m.length > 20 && !/undefined/.test(m), name + ': picking ' + s + i + ' says "' + m + '"');
  }));
  if (P.ask !== 'yield') return;
  const Y = (a, b, c) => Gram.judgeYield(P, a, b, c), act = num(P.act), th = num(P.gt);
  let r = Y(P.act, P.gt, P.pt); ok(r.kind === 'right' && !r.note, name + ': its own percent yield');
  ok(Y(P.act, P.gt, strip(100 * act / th)).kind === 'right' && Y(P.act, P.gt, P.pt + '%').kind === 'right' && Y(P.act, P.gt, String(Math.round(100 * act / th))).kind === 'right', name + ': other ways of writing it');
  Object.keys(TABLES).forEach((t) => { const x = num(P.mol) * mm(P.sp[P.T], TABLES[t]); ok(Y(P.act, strip(x), strip(100 * act / x)).kind === 'right', name + ': percent yield with ' + t); });
  r = Y(P.gt, P.act, strip(100 * th / act)); ok(r.kind === 'wrong' && /Upside down/.test(r.msg), name + ': upside down');
  P.g.forEach((g) => { r = Y(P.act, g, strip(100 * act / num(g))); ok(r.kind === 'wrong' && /starting mass/.test(r.msg), name + ': over a starting mass, ' + g + ': ' + JSON.stringify(r)); });
  if (P.o.inL != null) { r = Y(P.act, P.q[P.o.inL], '50'); ok(r.kind === 'wrong' && /starting volume|starting mass|moles/.test(r.msg), name + ': over a starting volume: ' + JSON.stringify(r)); }
  r = Y(P.act, strip(num(P.g[0]) + num(P.g[1])), '50'); ok(r.kind === 'wrong' && /all the starting material/.test(r.msg), name + ': over both starting masses');
  r = Y(P.act, P.gt, strip(act / th)); ok(r.kind === 'wrong' && /Multiply by 100/.test(r.msg), name + ': × 100 left out');
  ok(Y(P.act, P.gt, '').kind === 'blank', name + ': a blank percent');
}

/* ---- the lesson */
lesson.forEach((P, k) => { ok(Gram.fair(P), 'lesson ' + k + ': the grams do not change back'); again(P, 'lesson ' + k + ' ' + P.id); judge(P, 'lesson ' + k + ' ' + P.id); });
L.convert.forEach((l) => { const M = l.dir[0] === 'L' ? 22.4 : Mass.of(l.f); ok(Gram.sf(l.dir[1] === 'm' ? +l.from / M : l.from * M, 3) === l.to && (l.dir[0] !== 'L' || BOILS[l.f] < 0), 'warm-up line ' + l.f); });
ok(L.convert.map((l) => l.dir).join() === 'gm,mg,Lm', 'the warm-up has a line in liters');
ok(Gram.make(L.faded).uo === 'L' && Gram.make(L.faded).u.includes('L') && Gram.make(L.alone).u.includes('L'), 'liters in and out are practised before the graded part');
[L.worked, L.yield, L.faded2, ...L.mistakes].forEach((x) => ok(x.inL == null && !x.outL, 'the lesson on ' + x.rx + ' stays in grams'));
ok(num(Gram.make(L.worked).g[Gram.make(L.worked).lim]) > num(Gram.make(L.worked).g[1 - Gram.make(L.worked).lim]), 'the reactant with more grams runs out in the worked example');
L.mistakes.forEach((m, k) => {
  const P = Gram.make(m), M = Mass.of(P.sp[P.want]);
  if (m.line === 'B') {
    ok(m.bad.B[0] === P.g[0] && m.bad.B[1] === P.g[1], 'mistake 1 holds the grams');
    const run = [num(m.bad.B[0]) / P.coefs[0], num(m.bad.B[1]) / P.coefs[1]], x = Math.min(...run);
    ok(near(run[0], num(m.bad.R[0]), 0.002) && near(run[1], num(m.bad.R[1]), 0.002) && P.sp.every((f, i) => near(P.coefs[i] * x, Math.abs(num(m.bad.C[i])), 0.002)), 'mistake 1 follows from its own Before row');
    ok(near(x * P.coefs[2] * M, 450, 0.002) && num(m.bad.A[1]).toFixed(2) === (num(m.bad.B[1]) - x).toFixed(2), 'mistake 1: its last line');
    ok((num(P.g[0]) + num(P.g[1])).toFixed(1) === '14.4', 'mistake 1: the starting mass');
  }
  if (m.line === 'M') ok(near(num(P.mol) * M * P.coefs[P.want], 26.4, 0.001) && (M * P.coefs[P.want]).toFixed(1) === '88.0' && P.gt === '13.2', 'mistake 2: its last line');
  if (m.line === 'Y') ok(P.act === '27.0' && (num(P.g[0]) + num(P.g[1])).toFixed(1) === '35.0', 'mistake 3: its numbers');
  ok(['G', 'M', 'Y'].includes(m.fix) && m.c.length === 3 && m.fbs.length === 3 && m.why, 'mistake ' + (k + 1) + ' is complete');
});
{ const P = Gram.make(L.worked), s = (r) => P.t[r].reduce((a, t) => a + num(t), 0); ok(s('B') === 2.5 && s('A') === 1.5, 'the mass check question: 2.50 mol and 1.50 mol'); }
const Q = Steps.CHECKQ.concat([Steps.RECALLQ], L.mistakes.map((m) => ({ c: m.c, f: m.fbs, why: m.why, id: 'mistake' })));
Q.forEach((q) => { ok(q.c.length === q.f.length && q.f.slice(1).every((x) => x.length > 15) && q.f[0] === '', q.id + ': feedback for each wrong choice'); ok(q.c.slice(1).some((x) => x.length >= q.c[0].length), q.id + ': the right choice is the longest'); });
Steps.CAUSES.forEach((c) => ok(c.a === 0 ? c.x < 90 : c.a === 2 ? c.x > 100 : c.x === 90, 'the bar for ' + c.id));

/* ---- every student's four problems */
const seen = new Set(), used = {}, asks = {}, inLiters = {};
for (let seed = 1; seed <= SEEDS; seed++) {
  const S = Gen.set(seed), at = 'seed ' + seed;
  ok(S.length === 4 && new Set(S.map((p) => p.id)).size === 4, at + ': four different reactions');
  const ask = S.map((p) => p.ask).join();
  ok(ask.split(',').sort().join() === 'left,product,yield,yield' && !/yield,yield/.test(ask), at + ': the kinds, ' + ask);
  asks[ask] = (asks[ask] || 0) + 1;
  ok(S.filter((p) => p.uo === 'L').length === 1 && S.find((p) => p.uo === 'L').ask === 'product', at + ': liters asked for once');
  ok(S.filter((p) => p.u.includes('L')).length === 1 && S.find((p) => p.u.includes('L')).ask !== 'product', at + ': a gas given in liters once, in another problem');
  { const g = S.find((p) => p.u.includes('L')); inLiters[g.ask + (g.lim === g.o.inL ? ' runs out' : ' in excess')] = 1; }
  ok(S.reduce((a, p) => a + Gen.items(p).length, 0) === App.ITEMS && App.ITEMS === 22, at + ': 22 items');
  ok(S.filter((p) => num(p.q[p.lim]) > num(p.q[1 - p.lim])).length >= 2, at + ': the one with the larger number runs out in at least two');
  ok(S.filter((p) => num(p.t.B[p.lim]) > num(p.t.B[1 - p.lim])).length >= 2, at + ': the one with more moles runs out in at least two');
  ok(new Set(S.map((p) => p.lim)).size === 2, at + ': always the reactant written ' + (S[0].lim ? 'second' : 'first'));
  ok(S[0].sp.length === 3, at + ': starts with one product');
  S.forEach((P, i) => {
    const name = at + ' problem ' + (i + 1) + ' ' + P.id;
    used[P.id] = (used[P.id] || 0) + 1;
    ok(pool.includes(P.id), name + ': not from the pool');
    if (P.ask === 'yield') ok(num(P.pt) > 60 && num(P.pt) < 96, name + ': a realistic yield, ' + P.pt);
    ok(P.q.concat(P.act || []).every((g) => Bca.figures(g) === 3), name + ': three figures in the question');
    ok(!P.g.concat(P.q, P.ga, P.gt, P.act || []).some((t) => /^\d+0$/.test(t)), name + ': a number whose figures cannot be told');
    const key = JSON.stringify(P.o);
    if (seen.has(key)) return;
    seen.add(key);
    again(P, name); judge(P, name);
  });
}
ok(Object.keys(asks).length === 3 && Object.values(asks).every((x) => x > 0.2 * SEEDS), 'the orders are not evenly drawn: ' + JSON.stringify(asks));
ok(Object.keys(inLiters).length === 4, 'the gas in liters is always limiting or always in excess: ' + Object.keys(inLiters));
pool.forEach((id) => ok(used[id] > 0.02 * 4 * SEEDS, id + ' is hardly ever drawn'));

console.log(bad ? bad + ' of ' + n + ' checks FAILED' : 'All ' + n + ' checks passed (' + seen.size + ' different graded problems over ' + SEEDS + ' students).');
process.exit(bad ? 1 : 0);
