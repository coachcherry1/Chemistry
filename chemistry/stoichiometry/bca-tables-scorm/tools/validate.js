/* tools/validate.js: checks the package without a browser. Exit code 1 on any failure.
 *
 * The chemistry is worked a second way here, from numbers typed again: every
 * reaction in the pool is balanced against a list of its own, and every table
 * is recomputed by running the reaction in tiny steps until a reactant runs
 * out. Then: the masses before and after agree, the draw keeps its promises
 * for many students, the judge accepts every right answer however it is
 * rounded and names every slip, knowing the limiting reactant is never enough
 * to answer a graded question, and the wording rules hold.
 */
const fs = require('fs');
const path = require('path');
const { load, scripts, SRC } = require('./load.js');
const o = load();
const { Chem, Rx, Bca, Gen, Table, Steps, App } = o;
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
ok(/BCATABLE_MANIFEST/.test(man) && !/BALPART|masteryscore=/.test(man), 'manifest identifiers');
ok(o.CONFIG.store === 'bca-tables-state', 'its own save key');
const shared = path.join(ROOT, '../../reactions/balancing-particles-scorm/src/js');
['util.js', 'scorm.js', 'chem.js', 'reactions.js', 'particles.js'].forEach((f) => ok(fs.readFileSync(path.join(SRC, 'js', f), 'utf8') === fs.readFileSync(path.join(shared, f), 'utf8'), f + ' differs from the balancing package: a fix goes into both'));

/* ---- wording */
const all = scripts().concat(['index.html', 'css/styles.css']).map((f) => [f, fs.readFileSync(path.join(SRC, f), 'utf8')])
  .concat(['tools/validate.js', 'tools/walkthrough.js', 'tools/layout.js', 'tools/answer-key.js', 'README.md', 'LEARNING_REVIEW.md', 'ANSWER_KEY.md'].filter((f) => fs.existsSync(path.join(ROOT, f))).map((f) => [f, fs.readFileSync(path.join(ROOT, f), 'utf8')]));
all.forEach(([f, t]) => ok(!t.includes(String.fromCharCode(0x2014)), 'em dash in ' + f));
all.filter(([f]) => /^(js|index|css)/.test(f)).forEach(([f, t]) => {
  ok(!/https?:\/\/(?!www\.w3\.org)/.test(t), 'a web address in ' + f);
  ok(!/\b(Klein|textbook)\b/i.test(t), 'the textbook is named in ' + f);
});
const own = all.filter(([f]) => /js\/(bca|problems|table|steps|app)\.js/.test(f)).map((x) => x[1]).join('\n');
ok(!/limiting reagent|excess reagent/i.test(own), 'the class says reactant, not reagent');
ok(/moles of reaction/i.test(own), 'the class says moles of reaction');
/* the teacher: no table where a reactant is only said to be in excess, and no "each particle is 0.250 mol" */
ok(!/\bxs\b|plenty|with excess/i.test(own), 'a reactant given as xs or plenty');
ok(!/stands? for [^.\n]{0,30}\bmol\b|(particle|circle)[^.\n]{0,20} (is|represents|equals) [0-9.]+ mol/i.test(own.replace(/\/\*[\s\S]*?\*\//g, '')), 'a legend in moles per particle');

/* ---- every reaction, balanced again by hand */
const BY_HAND = { water: [2, 1, 2], ammonia: [1, 3, 2], al2o3: [4, 3, 2], co2: [2, 1, 2], cao: [2, 1, 2], cuo: [2, 1, 2], mgo: [2, 1, 2], nacl: [2, 1, 2], kbr: [2, 1, 2], no2: [2, 1, 2],
  so3: [2, 1, 2], znhcl: [1, 2, 1, 1], mghcl: [1, 2, 1, 1], methane: [1, 2, 1, 2], cl2ki: [1, 2, 2, 1], rust: [4, 3, 2], mg3n2: [3, 1, 1], li3n: [6, 1, 2], p4o10: [1, 5, 1], ethene: [1, 3, 2, 2],
  fe2o3co: [1, 3, 2, 3], alcucl2: [2, 3, 2, 3] };
const MASS = { H: 1.008, C: 12.011, N: 14.007, O: 15.999, Cl: 35.45, Br: 79.904, I: 126.904, S: 32.06, P: 30.974, Li: 6.94, Na: 22.99, K: 39.098, Mg: 24.305, Ca: 40.078, Al: 26.982, Fe: 55.845, Cu: 63.546, Zn: 65.38 };
const mm = (f) => { const e = Chem.parse(f); return Object.keys(e).reduce((a, x) => a + e[x] * MASS[x], 0); };
const pool = [].concat(...Object.values(Gen.POOL));
const L = Gen.LESSON;
const lessons = [L.react, L.worked, L.second, L.moles, L.limit, L.alone, ...L.twins, ...L.mistakes];
const lessonIds = new Set(lessons.map((x) => x.rx));
pool.concat([...lessonIds]).forEach((id) => ok(BY_HAND[id] && JSON.stringify(Chem.balance(Rx.get(id))) === JSON.stringify(BY_HAND[id]), 'coefficients of ' + id));
pool.forEach((id) => { ok(!lessonIds.has(id), id + ' is in the lesson and in the graded pool'); ok(!Gen.KEEP_OUT.includes(id), id + ' belongs to the entrance exam sample'); ok(BY_HAND[id][0] !== BY_HAND[id][1], id + ' is 1 to 1: fewer moles would do'); });

/* ---- a table, worked again by running the reaction in small steps */
const num = (t) => parseFloat(t.replace('−', '-'));
function again(P, name) {
  const co = BY_HAND[P.id], b = P.t.B.map(num);
  const step = 0.0005, amt = b.slice();
  let runs = 0;
  while (amt[0] - co[0] * step > -1e-7 && amt[1] - co[1] * step > -1e-7) { co.forEach((c, i) => { amt[i] += (i < 2 ? -1 : 1) * c * step; }); runs += step; }
  const near = (x, y) => Math.abs(x - y) < 0.006;
  ok(near(runs, P.k), name + ': moles of reaction ' + runs + ' and ' + P.k);
  const out = [0, 1].map((i) => amt[i] < 1e-4);
  ok(P.lim === 'both' ? out[0] && out[1] : out[P.lim] && !out[1 - P.lim], name + ': the limiting reactant');
  P.sp.forEach((f, i) => {
    const c = num(P.t.C[i]);
    ok(near(c, (i < 2 ? -1 : 1) * co[i] * runs), name + ': change of ' + f);
    ok(/^[−+]/.test(P.t.C[i]) && (P.t.C[i][0] === '−') === (i < 2), name + ': sign of ' + f);
    ok(near(num(P.t.A[i]), amt[i]) && num(P.t.A[i]) >= 0, name + ': after of ' + f);
    ok(Math.abs(num(P.t.B[i]) + c - num(P.t.A[i])) < 1e-9, name + ': Before + Change = After, as printed, for ' + f);
    if (!P.part && num(P.t.A[i]) && i < 2) ok(Bca.decimals(P.t.A[i]) === Math.min(Bca.decimals(P.t.B[i]), Bca.decimals(P.t.C[i])), name + ': decimal places of ' + P.t.A[i]);
    if (!P.part) [P.t.B[i], P.t.C[i].slice(1)].forEach((t) => ok(t === '0' || Bca.figures(t) === 3, name + ': 3 figures in ' + t));
  });
  /* mass is conserved, and the pictures hold what the table says */
  const mass = (l) => l.reduce((a, x) => a + x.n * mm(x.f), 0);
  ok(Math.abs(mass(P.before) - mass(P.after)) < 0.02 * mass(P.before), name + ': mass');
  P.after.forEach((x, i) => { ok(x.n >= 0, name + ': a count below 0'); ok(Math.abs(x.n * P.u - P.v.A[i]) < 1e-9, name + ': the After picture of ' + x.f); });
  P.before.forEach((x, i) => { ok(Math.abs(x.n * P.u - P.v.B[i]) < 1e-9, name + ': the Before picture of ' + x.f); });
}

/* ---- the judge: every right answer, however it is rounded, and the slips */
function judged(P, name) {
  Bca.STAGES.forEach((s) => P.sp.forEach((f, i) => {
    if (s === 'R' && i >= 2) return;
    const v = P.v[s][i], t = P.t[s][i];
    if (v == null) return;
    const sign = s === 'C' ? (i < 2 ? '-' : '+') : '';
    const plain = t.replace(/^[−+]/, ''), a = Math.abs(v);
    [plain, String(a), a.toFixed(4), a.toPrecision(3), String(parseFloat(a.toPrecision(3))), plain.replace(/^0\./, '.')].forEach((x) => {
      const j = Bca.judge(P, s, i, x, sign);
      ok(j.kind === 'right', name + ' ' + s + i + ': ' + x + ' for ' + t + ' should count, got ' + j.kind);
      const same = Bca.figures(x) === Bca.figures(plain) && Bca.decimals(x) === Bca.decimals(plain);
      if (!P.part && same) ok(!j.note, name + ': a needless note on ' + x + ': ' + j.note);
      if (j.note) ok(j.note.length <= 78 && /^Sig figs: /.test(j.note) && j.note.includes(plain), name + ': the note: ' + j.note);
      if (!P.part && a > 0 && !same && s !== 'A' && Bca.figures(x) !== 3) ok(j.note, name + ': no note on ' + x + ' for ' + plain);
    });
    if (s === 'C') ok(Bca.judge(P, s, i, plain, i < 2 ? '+' : '-').kind === 'wrong' && Bca.judge(P, s, i, plain, '').kind === 'sign', name + ': signs');
    ok(Bca.judge(P, s, i, '', sign).kind === 'blank' && Bca.judge(P, s, i, 'abc', sign).kind === 'blank', name + ': blanks');
    const wrong = [a * 1.3 + 0.07, a + 2, P.coefs[i], P.v.B[i], P.k, 0, a * P.coefs[i], a / P.coefs[i], -a - 1].filter((x) => x != null && !isNaN(x) && Math.abs(x - a) > 0.06 * Math.max(a, 0.05));
    wrong.forEach((x) => { const y = String(Number(x.toPrecision(3))); const j = Bca.judge(P, s, i, y, sign); ok(j.kind === 'wrong' || j.kind === 'round', name + ' ' + s + i + ': ' + y + ' should not count for ' + t);
      if (j.kind === 'wrong') ok(j.msg && !/undefined|null|NaN|Infinity/.test(j.msg) && j.msg.length < 150, name + ': feedback: ' + j.msg); });
  }));
  [0, 1, 'both'].forEach((k) => { const j = Bca.judgeLimit(P, k); ok(j.ok === (k === P.lim), name + ': limiting ' + k); if (!j.ok) ok(j.msg && !/undefined|null/.test(j.msg), name + ': ' + j.msg); });
}
lessons.forEach((x, i) => { const P = Bca.make(x); again(P, 'lesson ' + i + ' ' + x.rx); judged(P, 'lesson ' + i + ' ' + x.rx); });
L.mistakes.forEach((m, k) => {
  const P = Bca.make(m), rows = Bca.STAGES.filter((s) => m.bad[s] && m.bad[s].some((t, i) => t !== P.t[s][i]));
  const first = m.row === 'R' ? 'C' : m.row;
  ok(rows[0] === first, 'mistake ' + k + ': the first wrong row is ' + rows[0]);
  if (m.row === 'R') ok(m.L !== P.lim, 'mistake ' + k + ': the limiting reactant should be wrong');
  /* the rest of the table follows from the one mistake */
  const B = (m.bad.B || P.t.B).map(num), C = (m.bad.C || P.t.C).map(num), A = (m.bad.A || P.t.A).map(num);
  B.forEach((b, i) => ok(Math.abs(b + C[i] - A[i]) < 1e-9, 'mistake ' + k + ': only one mistake (column ' + i + ')'));
  ok(m.c.length === 3 && m.fbs.length === 3 && !m.fbs[0], 'mistake ' + k + ': choices');
});

/* ---- choices: the right one is never the longest, every wrong one has its own reason */
const fixed = Steps.WARM.concat([Steps.TWINQ, Steps.BOTHQ, Steps.RECALLQ]).map((q) => ({ id: q.id, c: q.c, f: q.f, why: q.why })).concat(L.mistakes.map((m, k) => ({ id: 'mistake-' + k, c: m.c, f: m.fbs, why: m.why })));
function choices(q) {
  ok(new Set(q.c).size === q.c.length, q.id + ': two choices the same: ' + q.c.join(' | '));
  if (q.c[0].split(' ').length > 5) ok(q.c.slice(1).some((c) => c.length >= q.c[0].length), q.id + ': the right answer is the longest: ' + q.c[0]);
  q.f.slice(1).forEach((f) => ok(f && !/undefined|null|NaN/.test(f), q.id + ': a reason is missing'));
  ok(new Set(q.f.slice(1)).size === q.f.length - 1 && q.why && !/undefined|null|NaN/.test(q.why), q.id + ': reasons');
}
fixed.forEach(choices);

/* ---- the graded questions (the teacher: once the limiting reactant is known there must be reasoning left).
   Read back from the choices themselves, not from the code that wrote them. */
const amounts = (P, q, k) => {
  if (q.draw) return P.sp.map((f) => (q.draw[k].find((x) => x.f === f) || { n: 0 }).n);
  if (q.id === 'q-change') return q.c[k].split(',  ').map((t, i) => { ok(t.startsWith(Chem.pretty(P.sp[i]) + ' '), 'q-change: the order of ' + q.c[k]); return Math.abs(num(t.split(' ').pop())); });
  return null;
};
function reasoning(q, at) {
  const P = q.P, L = P.lim, E = 1 - L, l = Chem.pretty(P.sp[L]), e = Chem.pretty(P.sp[E]), co = BY_HAND[P.id], name = at + ' ' + q.id;
  const near = (x, y) => Math.abs(x - y) < 1e-6 + 0.004 * Math.abs(y), b = P.t.B.map(num), k = b[L] / co[L];
  ok(k < b[E] / co[E], name + ': the limiting reactant');
  const all = q.c.map((c, i) => amounts(P, q, i));
  if (all[0]) {
    /* a whole box or row: the limiting reactant is right in three; the other reactant and the product are each right in two */
    const same = (j) => all.filter((a) => near(a[j], all[0][j])).length;
    ok(same(L) === 3, name + ': the limiting reactant should rule out one choice, not ' + (4 - same(L)));
    ok(same(E) === 2 && same(2) === 2, name + ': one number gives it away');
    const vals = (j) => new Set(all.map((a) => all.findIndex((x) => near(x[j], a[j])))).size;
    ok(vals(E) === 2 && vals(2) === 2, name + ': the right number must not be the only one repeated');
    const used = q.draw ? [0, 1].map((i) => P.before[i].n - all[0][i]) : all[0], runs = q.draw ? P.before[L].n / co[L] : k;
    ok(near(used[L], co[L] * runs) && near(used[E], co[E] * runs) && near(all[0][2], co[2] * runs), name + ': the right answer');
    if (q.draw) {
      ok(runs >= 2, name + ': run once, the coefficients would do');
      all.forEach((a) => ok(a.every((x, i) => Number.isInteger(x) && x >= 0 && (i > 1 || x <= P.before[i].n)) && a.reduce((s, x) => s + x, 0) <= 15, name + ': an impossible box ' + a));
    }
    return;
  }
  const what = q.c.map((c) => c.split(' mol of ')), n = what.map((w) => parseFloat(w[0]));
  if (q.id === 'q-left') {
    ok(what.filter((w) => w[1] === e).length === 3 && /^Nothing/.test(q.c[3]), name + ': three choices name the reactant left over');
    ok(near(n[0], b[E] - co[E] * k) && near(n[1], co[E] * k) && near(n[2], b[E] - b[L]), name + ': the numbers');
    ok(n.slice(0, 3).every((x) => x > 0 && x < b[E]), name + ': an impossible amount');
  } else {
    ok(q.id === 'q-add' && what.slice(0, 3).every((w) => w[1] === l) && what[3][1] === e, name + ': three choices add the limiting reactant');
    ok(near((b[L] + n[0]) / co[L], b[E] / co[E]), name + ': adding ' + q.c[0] + ' should use up both');
    q.c.slice(1).forEach((c, i) => { const x = b.slice(); x[what[i + 1][1] === l ? L : E] += n[i + 1]; ok(!near(x[0] / co[0], x[1] / co[1]), name + ': ' + c + ' would do as well'); });
  }
  const d = what.filter((w) => w[1]).map((w) => Bca.decimals(w[0]));
  ok(d.every((x) => x === d[0]), name + ': the decimal places give it away: ' + q.c.join(' | '));
}
{ const T = L.twins.map(Bca.make), x = parseFloat(Steps.BOTHQ.c[0]); ok(x / BY_HAND.co2[0] === T[0].v.B[1] / BY_HAND.co2[1] && T[0].v.B[1] === T[1].v.B[1], 'the amount that uses up both'); }

/* ---- the draw, for many students */
const mixes = new Set();
for (let s = 0; s < SEEDS; s++) {
  const set = Gen.set(s), qs = Gen.quiz(s), at = 'seed ' + s;
  ok(set.length === 4, at + ': 4 tables');
  const kinds = set.map((p) => p.kind), one = set.filter((p) => p.lim !== 'both');
  ok(kinds.filter((k) => k === 'both').length === 1 && one.length === 3, at + ': the mix');
  ok(one.filter((p) => parseFloat(p.t.B[p.lim]) > parseFloat(p.t.B[1 - p.lim])).length >= 2, at + ': the reactant with more moles limits in at least 2 of 3');
  ok(new Set(one.map((p) => p.lim)).size === 2, at + ': not always the reactant written first');
  ok(new Set(set.map((p) => p.id)).size === 4, at + ': 4 reactions');
  ok(kinds[0] !== 'both' && set[0].sp.length === 3, at + ': an easier start');
  ok(set.concat(qs.map((q) => q.P)).every((p) => pool.includes(p.id)), at + ': only pool reactions');
  ok(qs.every((q) => !set.some((p) => p.id === q.P.id)) && new Set(qs.map((q) => q.P.id)).size === 4, at + ': a question uses a reaction of its own');
  ok(qs.length === 4 && qs.every((q) => q.c.length === 4 && q.choices[q.right] === q.c[0] && q.fbs[q.right] === ''), at + ': the questions');
  qs.forEach(choices);
  qs.forEach((q) => reasoning(q, at));
  ok(qs.map((q) => q.id).join() === 'q-after,q-change,q-left,q-add' && Gen.trap(qs[0].P) && Gen.trap(qs[3].P), at + ': fewer moles is wrong in two of the questions');
  set.forEach((p) => mixes.add(JSON.stringify(p.o)));
  if (s < 250) set.concat(qs.map((q) => q.P)).forEach((p, i) => { again(p, at + ' #' + i + ' ' + p.id); judged(p, at + ' #' + i + ' ' + p.id); });
}
ok(mixes.size > 300, 'only ' + mixes.size + ' different tables');
ok(App.ITEMS === 16, 'items: ' + App.ITEMS);

console.log(bad ? bad + ' of ' + n + ' checks FAILED' : 'All ' + n + ' checks passed (' + mixes.size + ' different graded tables over ' + SEEDS + ' students).');
process.exit(bad ? 1 : 0);
