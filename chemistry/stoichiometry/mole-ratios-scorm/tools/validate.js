/* tools/validate.js: the problems, the judge, the lines a student reads and the draw.
 *
 *   node tools/validate.js
 *
 * Nothing is trusted because the model says so: every equation is balanced
 * again by trying numbers, every name and molar mass is typed a second time
 * here, every answer is worked again from them, and every chain a student
 * could build is given to the judge, whose advice is then followed to the end.
 */
const fs = require('fs');
const path = require('path');
const { load, scripts, SRC } = require('./load.js');
const ROOT = path.join(__dirname, '..'), REPO = path.join(ROOT, '..', '..', '..');
const M = load(), { Chem, Ratio, Gen, Mass, Steps, UI, App } = M;
const bad = [];
let checks = 0;
const ok = (c, m) => { checks++; if (!c) bad.push(m); };
const read = (f) => fs.readFileSync(f, 'utf8');

/* ------------------------------------------------------------ the files */

const files = fs.readdirSync(path.join(SRC, 'js')).map((f) => 'js/' + f), listed = scripts(), man = read(path.join(SRC, 'imsmanifest.xml'));
files.forEach((f) => { ok(listed.includes(f), f + ' is not loaded by index.html'); ok(man.includes('href="' + f + '"'), f + ' is not in the manifest'); });
listed.forEach((f) => ok(files.includes(f), 'index.html loads ' + f + ', which does not exist'));
const SHARED = ['util.js', 'chem.js', 'reactions.js', 'particles.js', 'elements.js', 'mass.js', 'tex.js'];
SHARED.forEach((f) => ok(read(path.join(SRC, 'js', f)) === read(path.join(ROOT, '..', 'bca-grams-yield-scorm', 'src', 'js', f)), f + ' is not the same as in bca-grams-yield-scorm'));
['src/index.html', 'src/imsmanifest.xml', 'src/css/styles.css', 'README.md', 'LEARNING_REVIEW.md', 'ANSWER_KEY.md', 'build.sh'].concat(files.map((f) => 'src/' + f), fs.readdirSync(__dirname).map((f) => 'tools/' + f))
  .filter((f) => fs.existsSync(path.join(ROOT, f))).forEach((f) => ok(!read(path.join(ROOT, f)).includes(String.fromCharCode(0x2014)), 'em dash in ' + f));
/* what students read: this package's own files, comments off */
const own = files.map((f) => f.slice(3)).filter((f) => !SHARED.includes(f)).map((f) => read(path.join(SRC, 'js', f)).replace(/\/\*[\s\S]*?\*\//g, '')).join('\n') + read(path.join(SRC, 'index.html')).replace(/<!--[\s\S]*?-->/g, '');
[/textbook|klein/i, /spontaneous/i, /HOH/, /excess|limiting/i, /reagent/i, /stoichiometr/i, /colour|litre/i, /molarity/i, /22\.41|6\.022/, /formula unit/i, /easy|simply/i].forEach((r) => ok(!r.test(own), 'not used in this activity: ' + (own.match(r) || [''])[0]));
ok(/MOLERATIO_/.test(man) && !/WRITEEQ/.test(man), 'the manifest has its own identifiers');
ok(/mole-ratios-v\d/.test(read(path.join(ROOT, 'build.sh'))), 'the zip has its own name');
require(path.join(REPO, 'tools', 'save_check.js')).check(SRC).forEach((m) => bad.push(m));

/* ---------------------------------------------------------- the problems */

/* names and molar masses (to tenths, from H 1.0, C 12.0, N 14.0, O 16.0, Na 23.0, Mg 24.3, Al 27.0, P 31.0, S 32.1, Cl 35.5, K 39.1, Ca 40.1, Fe 55.8, Cu 63.5, Zn 65.4, Br 79.9, Ag 107.9), typed again */
const FACT = { H2: ['hydrogen', 2.0], N2: ['nitrogen', 28.0], NH3: ['ammonia', 17.0], Fe: ['iron', 55.8], Fe2O3: ['iron(III) oxide', 159.6], C4H10: ['butane', 58.0], O2: ['oxygen', 32.0], NaOH: ['sodium hydroxide', 40.0], Na3PO4: ['sodium phosphate', 164.0],
  Al: ['aluminum', 27.0], Cu: ['copper', 63.5], Mg: ['magnesium', 24.3], Ag: ['silver', 107.9], Na: ['sodium', 23.0], Al2O3: ['aluminum oxide', 102.0], Br2: ['bromine', 159.8], NaBr: ['sodium bromide', 102.9], 'Cu(OH)2': ['copper(II) hydroxide', 97.5],
  CO: ['carbon monoxide', 28.0], C7H16: ['heptane', 100.0], CO2: ['carbon dioxide', 44.0], KClO3: ['potassium chlorate', 122.6], HCl: ['hydrogen chloride', 36.5], Cl2: ['chlorine', 71.0], KCl: ['potassium chloride', 74.6], MgO: ['magnesium oxide', 40.3],
  C6H12O6: ['glucose', 180.0], Mg3N2: ['magnesium nitride', 100.9], ZnCl2: ['zinc chloride', 136.4], AgCl: ['silver chloride', 143.4], CaCl2: ['calcium chloride', 111.1], CuO: ['copper(II) oxide', 79.5], AlBr3: ['aluminum bromide', 266.7], C2H5OH: ['ethanol', 46.0],
  H3PO4: [0, 98.0], CuSO4: [0, 159.6], AgNO3: [0, 169.9], CuCl2: [0, 134.5], CaCO3: [0, 100.1], K: [0, 39.1], Zn: [0, 65.4], H2O: [0, 18.0], Na2O: [0, 62.0], 'Al2(SO4)3': [0, 342.3], 'Mg(NO3)2': [0, 148.3] };
const REALGAS = ['H2', 'O2', 'N2', 'Cl2', 'CO', 'CO2', 'CH4', 'NO', 'NH3', 'C4H10'];   /* butane boils at -0.5 °C */
/* smallest whole numbers by trying them */
function brute(l, r) {
  const P = l.concat(r).map((f) => Chem.parse(f)), els = Object.keys(Object.assign({}, ...P)), n = P.length;
  for (let top = 1; top <= 13; top++) {
    const c = new Array(n).fill(1);
    for (;;) {
      if (Math.max(...c) === top && els.every((e) => P.reduce((t, p, i) => t + (i < l.length ? 1 : -1) * c[i] * (p[e] || 0), 0) === 0)) return c;
      let i = 0; while (i < n && ++c[i] > top) c[i++] = 1;
      if (i === n) break;
    }
  }
  return null;
}
const key = (l, r) => l.slice().sort().join('+') + '>' + r.slice().sort().join('+');
/* reactions with amounts in the public samples of the prep course's exam plan, and those two activities teach with */
const KEEP_OUT = ['C3H8+O2>CO2+H2O', 'Cl2+H2>HCl', 'Al+Cl2>AlCl3', 'H2+O2>H2O', 'H2+N2>NH3'];
const near = (a, b) => Math.abs(a - b) <= 0.04 * b;
const LESSON = [Gen.LESSON.watch, Gen.LESSON.fix], ALL = Gen.POOL.concat(LESSON), seen = new Set();
Gen.KINDS.forEach((k) => ok(Gen.POOL.filter((p) => p.k === k).length === 6, 'six reactions of each kind: ' + k));
ok(Gen.POOL.filter((p) => p.k === 'V' && p.from === 'L').length === 3 && Gen.POOL.filter((p) => p.k === 'V' && p.to === 'L').length === 3, 'liters given in three, asked for in three');
ALL.forEach((p) => {
  const s = p.eq.split(' -> '), l = s[0].split(' + '), r = s[1].split(' + '), c = brute(l, r), all = l.concat(r), graded = Gen.POOL.includes(p);
  p.amts.forEach((amt, i) => {
    const P = Gen.problem(p, i), id = p.id + ' ' + amt, ca = c[all.indexOf(p.A)], cb = c[all.indexOf(p.B)];
    ok(c.join() === P.coefs.join() && P.c[0] === ca && P.c[1] === cb, id + ': balanced as ' + P.coefs + ', by trying: ' + c);
    const per = (u, f) => (u === 'mol' ? 1 : u === 'g' ? FACT[f][1] : 22.4), v = parseFloat(amt) / per(p.from, p.A) * cb / ca * per(p.to, p.B);
    ok(Math.abs(v - P.v) < 1e-9 * v, id + ': worked again: ' + v + ', the model: ' + P.v);
    const n = p.from === 'mol' ? 2 : 3;
    ok(Ratio.figures(amt) === n && Ratio.figures(P.ans) === n, id + ': ' + n + ' figures given and answered: ' + P.ans);
    ok(Math.abs(parseFloat(P.ans) - v) <= 0.5 * Math.pow(10, -(P.ans.split('.')[1] || '').length) + 1e-9, id + ' rounds to ' + P.ans);
    const tail = v / Math.pow(10, Math.floor(Math.log10(v)) - n + 1) % 1; ok(Math.abs(tail - 0.5) > 0.02, id + ': too close to a rounding tie: ' + v);
    [amt, P.ans].forEach((t) => ok(!/^\d+0$/.test(t), id + ': the figures of ' + t + ' cannot be told'));
    if (graded) {
      /* the usual wrong answers are not the right one */
      ok(ca !== cb, id + ': one to one');
      [ca / cb, (ca / cb) * (ca / cb), 1 / cb, 1 / ca, ca, cb].forEach((f) => ok(Math.abs(f - 1) < 1e-9 || !near(v * f, v), id + ': a slip lands on the answer (' + f + ')'));
      ok(!near(parseFloat(amt), v), id + ': the answer is about the number given');
    }
    ['from', 'to'].forEach((u, k) => { if (p[u] === 'L') ok(REALGAS.includes(k ? p.B : p.A), id + ': liters of something that is not a gas'); });
    Object.keys(P.cards).forEach((cid) => { const k = +cid.slice(1); if (cid[0] === 'm') ok(parseFloat(P.cards[cid][0][0]) === FACT[P.sp[k]][1] && /\.\d$/.test(P.cards[cid][0][0]), id + ': molar mass of ' + P.sp[k] + ' is ' + P.cards[cid][0][0]); if (cid[0] === 's') ok(REALGAS.includes(P.sp[k]), id + ': a 22.4 L card for ' + P.sp[k]); });
    ok(P.tray.length === P.path.length + 1 && new Set(P.tray).size === P.tray.length && P.spare && !P.path.some((t) => t[0] === P.spare), id + ': one card that is not needed: ' + P.tray);
    /* the question: the amount, both names and formulas, that all of it reacts */
    const q = Gen.prompt(P);
    [[p.A, p.from], [p.B, p.to]].forEach(([f, u]) => ok(q.includes(FACT[f][0] + (u === 'L' ? ' gas, ' + Chem.pretty(f) + ', at STP' : ', ' + Chem.pretty(f))), id + ': ' + f + ' in: ' + q));
    ok(q.includes(amt + ' ' + p.from + ' of ') && /completely|is needed to make/.test(q) && /\?$/.test(q) && !/ {2}|,\?|undefined/.test(q), id + ': ' + q);
    ok(p.k !== 'B' || (r.includes(p.A) && l.includes(p.B)), id + ': backward goes from a product to a reactant'); if (p.ask === 'forms') ok(l.includes(p.A) && r.includes(p.B), id + ': forward');
    if (p.ask === 'with') ok(l.includes(p.A) && l.includes(p.B), id + ': two reactants'); ok((p.verb === 'breaks down') === (l.length === 1 && p.k !== 'B'), id + ': one reactant breaks down');
    /* the worked line: two units struck in each conversion, and its numbers give the answer */
    const t = Ratio.tex(P), num = (x) => parseFloat(x.replace(/\\cancel|\\text|[{}]/g, '')), fr = t.match(/\\frac\{([\d.]+).*?\}\{([\d.]+)\\ /g) || [];
    ok((t.match(/\\cancel/g) || []).length === 2 * P.path.length, id + ': struck units in ' + t);
    ok(fr.length === P.path.length && Math.abs(fr.reduce((x, f) => { const m = f.match(/\\frac\{([\d.]+).*?\}\{([\d.]+)\\ /); return x * num(m[1]) / num(m[2]); }, parseFloat(amt)) - v) < 1e-9 * v, id + ': the worked line');
    ok(Math.abs(Ratio.keys(P).replace(/ /g, '').split(/(?=[×÷])/).reduce((x, k) => (k[0] === '×' ? x * parseFloat(k.slice(1)) : k[0] === '÷' ? x / parseFloat(k.slice(1)) : parseFloat(k)), 0) - v) < 1e-9 * v, id + ': the calculator line ' + Ratio.keys(P));
  });
  const kk = key(l, r);
  if (graded) { ok(!seen.has(kk), p.id + ': the same reaction twice'); seen.add(kk); ok(!KEEP_OUT.includes(kk), p.id + ' is kept out'); }
});

/* ------------------------------------------------------------ the chains */

/* every chain of up to four cards; the advice, followed, always arrives */
let chains = 0;
const said = new Set();
ALL.forEach((p) => {
  const P = Gen.problem(p, 0), opts = [].concat(...P.tray.map((id) => [[id, 0], [id, 1]]));
  const walk = (tiles) => {
    chains++;
    if (Ratio.reaches(P, tiles)) {
      ok(Math.abs(Ratio.value(P, tiles, P.right) - P.v) < 1e-9 * P.v, p.id + ': these cards reach the unit with another number: ' + JSON.stringify(tiles));
      ok(Ratio.judge(P, { c: tiles, n: P.right, a: P.ans }).done === true, p.id + ': refused: ' + JSON.stringify(tiles));
    } else {
      let t = tiles.map((x) => x.slice()), n = 0, line;
      while (!Ratio.reaches(P, t) && n++ < 12) {
        line = Ratio.route(P, t); said.add(line.replace(/\d+\.\d+/g, '#'));
        const f = line.match(/Flip conversion (\d)/);
        if (f) t[f[1] - 1][1] ^= 1;
        else if (/Take that card off|Take the molar mass card off/.test(line)) t.splice(t.findIndex((x) => x[0] === P.spare), 1);
        else if (/is there twice/.test(line)) t.splice(t.findIndex((x, i) => t.findIndex((y) => y[0] === x[0]) !== i), 1);
        else if (/^Choose a card|to moles first/.test(line)) t.push([P.path[0][0], 1]);
        else if (/Which card goes from/.test(line)) t.push(['r', 0]);
        else if (/^You have reached/.test(line)) t.push([P.path[P.path.length - 1][0], 0]);
        else { ok(false, p.id + ': a line with no next move: ' + line); return; }
      }
      ok(Ratio.reaches(P, t), p.id + ': the advice does not arrive from ' + JSON.stringify(tiles) + ' (' + line + ')');
      ok(/^[A-Z2Y].*[.?]$/.test(line) && !/undefined|NaN/.test(line), p.id + ': ' + line);
      ok(Ratio.judge(P, { c: tiles, n: P.right, a: P.ans }).at === 'route', p.id + ': a chain that does not arrive is sent back');
    }
    if (tiles.length < 4) opts.forEach((o) => walk(tiles.concat([o])));
  };
  walk([]);
});

/* ------------------------------------------------------------- the judge */

const code = (P, n, a, again) => { const j = Ratio.judge(P, { c: P.path, n, a: String(a) }, again); return j.back ? 'back ' + j.at : (j.ratio.ok ? 'ok' : j.ratio.code) + ' ' + (j.ans.ok ? 'ok' : j.ans.code); };
Gen.POOL.forEach((p) => p.amts.forEach((amt, i) => {
  const P = Gen.problem(p, i), R = P.right, [a, b] = P.c, id = p.id + ' ' + amt, per = P.path.map((t) => (t[0] === 'r' ? 1 : t[0][0] === 's' ? 22.4 : FACT[P.sp[+t[0][1]]][1]));
  const K0 = p.from === 'mol' ? 1 : per[0], K1 = p.to === 'mol' ? 1 : per[per.length - 1], num = (x) => String(Number(x.toPrecision(5)));
  /* right: written in usual ways, and with every step rounded to three figures on the way */
  [P.ans, ' ' + P.ans + ' ', P.ans + ' ' + p.to, num(P.v), P.v.toFixed(4), P.ans.replace(/^0/, '')].forEach((t) => ok(code(P, R, t) === 'ok ok', id + ': refused ' + t + ': ' + code(P, R, t)));
  const r3 = (x) => Number(x.toPrecision(3)); ok(code(P, R, r3(r3(r3(parseFloat(amt) / K0) * b / a) * K1)) === 'ok ok', id + ': rounding on the way is refused');
  /* any pair in the same ratio */
  ok(code(P, [String(2 * a), String(2 * b)], P.ans) === 'ok ok', id + ': the ratio doubled'); { const g = [6, 5, 4, 3, 2, 1].find((d) => a % d === 0 && b % d === 0); ok(code(P, [String(a / g), String(b / g)], P.ans) === 'ok ok', id + ': the ratio reduced'); }
  /* one slip is not charged twice */
  const up = P.v * a * a / b / b, one = P.v * a / b;
  ok(code(P, [String(b), String(a)], num(up)) === 'up ok', id + ': upside down, followed: ' + code(P, [String(b), String(a)], num(up))); ok(code(P, ['1', '1'], num(one)) === 'one ok', id + ': 1 to 1, followed'); ok(code(P, [String(b), String(a)], P.ans) === 'up ok', id + ': swapped numbers, right answer');
  /* sent back, not counted */
  [[['', ''], P.ans, 'back ratio'], [[R[0], ''], P.ans, 'back ratio'], [['0', '1'], P.ans, 'back ratio'], [['x', R[1]], P.ans, 'back ratio'], [R, '', 'back ans'], [R, '0', 'back ans'], [R, 'ten', 'back ans']].forEach(([n, x, want]) => ok(code(P, n, x) === want, id + ': ' + n + ' / ' + x + ' is ' + code(P, n, x)));
  const r1 = Number(P.v.toPrecision(1)); if (Math.abs(r1 - P.v) > 0.015 * P.v) ok(code(P, R, r1) === (r1 >= 10 && Math.abs(r1 - P.v) <= 0.5 ? 'ok ok' : 'back ans'), id + ': ' + r1 + ' is ' + code(P, R, r1));
  /* named slips in the arithmetic */
  const want = [[one, 'one'], [up, 'up'], [P.v * 10, 'ten'], [P.v / 100, 'ten']];
  if (K1 > 1) want.push([parseFloat(amt) / K0 * b / a, 'mol']); if (K0 > 1) want.push([P.v * K0 * K0, 'inv']); if (K1 > 1) want.push([P.v / K1 / K1, 'inv']); if (a > 1 && b === 1) want.push([P.v / a, 'twice']); if (a > 1 && b > 1) want.push([P.v * a, 'twice'], [P.v / b, 'twice']); if (b > 1 && a === 1) want.push([P.v * b, 'twice']);
  want.forEach(([x, c]) => { const got = code(P, R, num(x)); ok(got === 'ok ' + c || (c !== 'one' && c !== 'up' && /^ok (one|up|mol|twice|inv)$/.test(got) && want.some(([y, d]) => 'ok ' + d === got && Math.abs(x - y) < 0.031 * x)), id + ': ' + num(x) + ' is ' + got + ', wanted ' + c); });
  /* the lines: short, a next move, and never the answer */
  const lines = [];
  for (let x = 1; x <= 13; x++) for (let y = 1; y <= 13; y++) [false, true].forEach((again) => { if (x * b !== y * a) { const s = Ratio.ratioSlip(P, x, y, again); lines.push(s.msg); ok(Ratio.WHAT[s.code], 'no words for ' + s.code); ok(!s.msg.includes(a + ' mol') && !new RegExp('\\b' + a + ' : ' + b).test(s.msg), id + ': gives the ratio: ' + s.msg); } });
  want.concat([[P.v * 1.37, 'calc']]).forEach(([x]) => [false, true].forEach((again) => { const s = Ratio.answerSlip(P, x, again); lines.push(s.msg); ok(Ratio.WHAT[s.code], 'no words for ' + s.code); ok(!new RegExp('(^|[^\\d.])' + P.ans.replace('.', '\\.') + '(?!\\d)').test(s.msg), id + ': gives the answer: ' + s.msg); }));
  new Set(lines).forEach((t) => ok(t.length <= 230 && /^[A-Z].*\.$/.test(t) && !/undefined|NaN/.test(t), id + ': ' + t));
  /* significant figures: a note, never a miss */
  const j = Ratio.judge(P, { c: P.path, n: R, a: P.v.toFixed(5) }); ok(j.done && j.ans.note.startsWith('Sig figs: ' + P.ans + ', not '), id + ': the note: ' + j.ans.note); ok(Ratio.judge(P, { c: P.path, n: R, a: P.ans }).ans.note === '', id + ': no note when the figures are right');
}));
/* the slips by name, one reaction */
{ const P = Gen.problem(Gen.byId.al2o3); [[['4', '3'], 'other'], [['3', '2'], 'other'], [['2', '4'], 'up'], [['2', '2'], 'one'], [['2', '3'], 'sub'], [['4', '5'], 'num']].forEach(([n, c]) => ok(Ratio.ratioSlip(P, +n[0], +n[1]).code === c, 'Al : Al2O3 as ' + n + ' is ' + Ratio.ratioSlip(P, +n[0], +n[1]).code + ', wanted ' + c)); }

/* ------------------------------------------------------------ the lesson */

[Steps.PREDICT, Steps.CARD].concat(Steps.WATCH).forEach((q) => { ok(q.c.length === 3 && q.c[0][1] === '' && q.c.slice(1).every((c) => c[1].length > 20 && /\.$/.test(c[1])), 'a reason for every wrong choice: ' + q.stem); ok(new Set(q.c.map((c) => String(c[0]))).size === 3, 'three different choices: ' + q.stem); });
{ const P = Gen.problem(Gen.LESSON.watch), face = (t) => [Ratio.top(P, t), Ratio.bottom(P, t)].map((s) => (s[0] == null ? P.right[+s[1].slice(-1)] : s[0]) + ' ' + Ratio.unit(P, s[1])).join('/');
  P.path.forEach((t, i) => ok(Steps.WATCH[i].c[0][0].join('/') === face(t), 'watch ' + i + ': the choice is ' + Steps.WATCH[i].c[0][0] + ', the chain gets ' + face(t)));
  ok(Steps.PREDICT.c[0][0] === 6 * P.c[1] / P.c[0] + ' mol', 'the prediction'); ok(P.ans === '68.0', 'the worked answer');
  const F = Gen.problem(Gen.LESSON.fix); ok(Steps.CARD.c[0][0] === F.c[0] + ' mol N₂ = ' + F.c[1] + ' mol NH₃' && F.ans === '17.0', 'the second ratio');
  ok(!Ratio.reaches(F, Steps.MIS.tiles) && Ratio.reaches(F, [Steps.MIS.tiles[0], [Steps.MIS.tiles[1][0], 1], ['m1', 0]]) && /Flip conversion 2/.test(Ratio.route(F, Steps.MIS.tiles)), 'the mistake is the second card, upside down'); }
ok(App.STEPS.length === 5 && App.TOTAL === 8, 'five steps, eight items');

/* the mole map says "not a gas" of the rest: solids and liquids at 0 °C, and HCl is in water */
{ const NOT = ['Fe', 'Fe2O3', 'NaOH', 'Na3PO4', 'Al', 'Cu', 'Mg', 'Ag', 'Na', 'Al2O3', 'Br2', 'NaBr', 'Cu(OH)2', 'C7H16', 'KClO3', 'HCl', 'KCl', 'MgO', 'C6H12O6', 'Mg3N2', 'ZnCl2', 'AgCl', 'CaCl2', 'CuO', 'AlBr3', 'C2H5OH'];
  ALL.forEach((p) => [p.A, p.B].forEach((f) => ok(Ratio.GASES.includes(f) !== NOT.includes(f), f + ': gas or not?'))); }

/* -------------------------------------------------------------- the draw */

const spread = {};
for (let seed = 1; seed <= 1500; seed++) {
  const rand = UI.rng(seed), used = [];
  for (let t = 0; t < 8; t++) {
    const four = Gen.plan(rand, used), ps = four.map((x) => Gen.byId[x[0]]);
    ok(four.length === 4 && ps.map((p) => p.k).sort().join('') === 'BGMV' && ps[0].k === 'M', 'seed ' + seed + ': one of each kind, moles to moles first');
    if (t < 6) ok(four.every((x) => !used.includes(x[0]) && x[1] === 0), 'seed ' + seed + ': a reaction came back before its kind ran out');
    else ok(four.every((x) => x[1] === used.filter((u) => u === x[0]).length % 3), 'seed ' + seed + ': an old reaction has a new amount');
    if (t < 1) { ok(ps.filter((p) => Gen.shape(p) === '1:2').length <= 2, 'seed ' + seed + ': too many 1 to 2 ratios'); const o = ps.map((p) => p.k).join(''); spread[o] = (spread[o] || 0) + 1; }
    four.forEach((x) => used.push(x[0]));
  }
}
ok(Object.keys(spread).length === 6 && Math.min(...Object.values(spread)) > 150, 'the last three come in any order: ' + JSON.stringify(spread));

if (bad.length) { console.error(bad.length + ' problem(s) in ' + checks + ' checks:\n  ' + bad.slice(0, 40).join('\n  ')); process.exit(1); }
console.log('All good: ' + checks + ' checks; ' + Gen.POOL.length + ' reactions, ' + chains + ' chains followed to the end, ' + said.size + ' different lines of advice.');
if (process.argv.includes('--say')) console.log([...said].sort().join('\n'));
