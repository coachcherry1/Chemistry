/* tools/validate.js: the sentences, the judge, the pictures and the draw.
 *
 *   node tools/validate.js
 *
 * Nothing is trusted because the model says so: every equation is balanced
 * again by trying numbers, every name is typed a second time here, and the
 * judge is given right answers, listed slips and thousands of made-up ones.
 */
const fs = require('fs');
const path = require('path');
const { load, scripts, SRC } = require('./load.js');
const ROOT = path.join(__dirname, '..'), REPO = path.join(ROOT, '..', '..', '..');
const M = load(), { Chem, Ions, Say, Judge, Rx, Units, Particles, UI, Write, Steps, App } = M;
const bad = [];
let checks = 0;
const ok = (c, m) => { checks++; if (!c) bad.push(m); };
const read = (f) => fs.readFileSync(f, 'utf8');
const ALL = Say.POOL.concat(Say.LESSON);

/* ------------------------------------------------------------ the files */

const files = fs.readdirSync(path.join(SRC, 'js')).map((f) => 'js/' + f), listed = scripts(), man = read(path.join(SRC, 'imsmanifest.xml'));
files.forEach((f) => { ok(listed.includes(f), f + ' is not loaded by index.html'); ok(man.includes('href="' + f + '"'), f + ' is not in the manifest'); });
listed.forEach((f) => ok(files.includes(f), 'index.html loads ' + f + ', which does not exist'));
[['util.js', 'chemistry/reactions/balancing-particles-scorm'], ['chem.js', 'chemistry/reactions/balancing-particles-scorm'], ['particles.js', 'chemistry/reactions/predicting-products-scorm'],
  ['ions.js', 'chemistry/nomenclature/polyatomic-ions-scorm'], ['ptable.js', 'ap-chemistry-prep/naming-prep-scorm']].forEach(([f, from]) =>
  ok(read(path.join(SRC, 'js', f)) === read(path.join(REPO, from, 'src', 'js', f)), f + ' is not the same as in ' + from));
const texts = ['src/index.html', 'src/imsmanifest.xml', 'src/css/styles.css', 'README.md', 'LEARNING_REVIEW.md', 'ANSWER_KEY.md', 'build.sh'].concat(files.map((f) => 'src/' + f), fs.readdirSync(__dirname).map((f) => 'tools/' + f)).filter((f) => fs.existsSync(path.join(ROOT, f)));
texts.forEach((f) => ok(!read(path.join(ROOT, f)).includes(String.fromCharCode(0x2014)), 'em dash in ' + f));
/* what students read: strings of this package's own files, comments off */
const own = ['sentences', 'judge', 'write', 'steps', 'app', 'ref'].map((f) => read(path.join(SRC, 'js', f + '.js')).replace(/\/\*[\s\S]*?\*\//g, '')).join('\n') + read(path.join(SRC, 'index.html'));
[/synthesis/i, /decomposition/i, /combustion/i, /replacement/i, /neutralization/i, /precipitat/i, /redox/i, /\((aq|g)\)/, /spontaneous/i, /textbook/i, /coefficient/i, /reactant|\bproducts?\b(?! first)/i].forEach((r) => ok(!r.test(own.replace(/\\\(\(s\|l\|g\|aq\)\\\)/g, '')), 'not used in this activity: ' + (own.match(r) || [''])[0]));
ok(/WRITEEQ_/.test(man) && !/POLYIONS/.test(man), 'the manifest has its own identifiers');
require(path.join(REPO, 'tools', 'save_check.js')).check(SRC).forEach((m) => bad.push(m));

/* -------------------------------------------------------- the sentences */

/* every name, typed again */
const NAMES = { Cr: 'chromium', Cl2: 'chlorine', CrCl3: 'chromium(III) chloride', Ca: 'calcium', Br2: 'bromine', CaBr2: 'calcium bromide', Al: 'aluminum', S: 'sulfur', Al2S3: 'aluminum sulfide', K: 'potassium', I2: 'iodine', KI: 'potassium iodide',
  C: 'carbon', O2: 'oxygen', CO: 'carbon monoxide', Cu: 'copper', Cu2S: 'copper(I) sulfide', NaClO3: 'sodium chlorate', NaCl: 'sodium chloride', NaNO3: 'sodium nitrate', NaNO2: 'sodium nitrite', Ag2O: 'silver oxide', Ag: 'silver',
  CuCO3: 'copper(II) carbonate', CuO: 'copper(II) oxide', CO2: 'carbon dioxide', PbO2: 'lead(IV) oxide', PbO: 'lead(II) oxide', 'Fe(OH)3': 'iron(III) hydroxide', Fe2O3: 'iron(III) oxide', H2O: 'water', C7H16: 'heptane', C3H6O: 'acetone',
  C6H12O6: 'glucose', C3H6: 'propene', C3H8O: 'isopropyl alcohol', NH3: 'ammonia', N2: 'nitrogen', MgCl2: 'magnesium chloride', AgNO3: 'silver nitrate', AgCl: 'silver chloride', 'Mg(NO3)2': 'magnesium nitrate', 'Pb(NO3)2': 'lead(II) nitrate',
  PbCl2: 'lead(II) chloride', 'Al(NO3)3': 'aluminum nitrate', NaOH: 'sodium hydroxide', 'Al(OH)3': 'aluminum hydroxide', 'Mg(OH)2': 'magnesium hydroxide', HNO3: 'nitric acid', '(NH4)2SO4': 'ammonium sulfate', BaCl2: 'barium chloride',
  BaSO4: 'barium sulfate', NH4Cl: 'ammonium chloride', 'Cu(NO3)2': 'copper(II) nitrate', KOH: 'potassium hydroxide', 'Cu(OH)2': 'copper(II) hydroxide', KNO3: 'potassium nitrate', Na: 'sodium', AlI3: 'aluminum iodide', H2: 'hydrogen', HBr: 'hydrogen bromide',
  C4H10: 'butane', Zn: 'zinc', ZnI2: 'zinc iodide' };
/* smallest whole numbers by trying them */
function brute(s) {
  const sp = s.l.concat(s.r), P = sp.map((f) => Chem.parse(f)), els = Object.keys(Object.assign({}, ...P)), n = sp.length;
  for (let top = 1; top <= 13; top++) {
    const c = new Array(n).fill(1);
    for (;;) {
      if (Math.max(...c) === top && els.every((e) => P.reduce((t, p, i) => t + (i < s.l.length ? 1 : -1) * c[i] * (p[e] || 0), 0) === 0)) return c;
      let i = 0; while (i < n && ++c[i] > top) c[i++] = 1;
      if (i === n) break;
    }
  }
  return null;
}
const key = (l, r) => l.slice().sort().join('+') + '>' + r.slice().sort().join('+');
const balancing = new Set(require(path.join(REPO, 'chemistry/reactions/balancing-particles-scorm/tools/load.js')).load().Rx.REACTIONS.map((x) => key(x.l, x.r)));
const PUBLIC = ['C3H8+O2>CO2+H2O', 'KClO3>KCl+O2', 'Cl2+H2>HCl', 'Al+Cl2>AlCl3'];   /* samples printed in the prep course's exam plan */
const lesson = new Set(Say.LESSON.map((s) => key(s.l, s.r))), seen = new Set();
Say.KINDS.forEach((k) => ok(Say.POOL.filter((s) => s.k === k).length === 6, 'six sentences of each kind: ' + k));
ALL.forEach((s) => {
  const c = brute(s), id = s.id;
  ok(c && c.join() === s.coefs.join(), id + ': balanced as ' + s.coefs + ', by trying: ' + c);
  ok(!seen.has(key(s.l, s.r)), id + ': the same reaction twice'); seen.add(key(s.l, s.r));
  if (Say.POOL.includes(s)) {
    ok(!balancing.has(key(s.l, s.r)), id + ' is in the balancing activity');
    ok(!lesson.has(key(s.l, s.r)), id + ' is in the lesson');
    ok(!PUBLIC.includes(key(s.l, s.r)), id + ' is printed in the exam plan');
  }
  [s.say, s.back].filter(Boolean).forEach((t) => {
    const said = Say.read(t).filter((p) => p.f), want = s.l.concat(s.r).filter((f) => !(s.k === 'burn' && f === 'O2'));
    ok(said.map((p) => p.f).sort().join() === want.slice().sort().join(), id + ': the sentence names ' + said.map((p) => p.f) + ', the equation has ' + want);
    const text = Say.plain(t);
    ok(/^[A-Z].*[a-z)]\.$/.test(text) && !/ {2}|[[\]|]/.test(text), id + ': ' + text);
    said.forEach((p) => {
      const base = p.t.replace(/, .*$/, '').toLowerCase().replace(/ (metal|gas)$/, '');
      ok(base === NAMES[p.f].toLowerCase(), id + ': ' + p.f + ' is called ' + p.t);
      /* gases and metals are named so; an organic compound comes with its formula */
      if (/^(H2|N2|O2|Cl2)$/.test(p.f)) ok(/ gas$/.test(p.t), id + ': ' + p.t + ' should say gas');
      if (/^(Cr|Ca|Al|K|Cu|Ag|Na|Zn)$/.test(p.f)) ok(/ metal$/.test(p.t), id + ': ' + p.t + ' should say metal');
      ok((s.k === 'burn' && s.l.includes(p.f)) === /, .*,$/.test(p.t), id + ': a formula is given for the fuel only');
      if (/,$/.test(p.t)) ok(p.t.includes(', ' + Chem.pretty(p.f) + ','), id + ': the formula given is not ' + p.f);
    });
  });
  if (s.k === 'burn') ok(!/oxygen/i.test(Say.plain(s.say)), id + ': the sentence names oxygen');
  s.l.concat(s.r).forEach((f) => ok(s.name[f] === NAMES[f], id + ': ' + f + ' has the name ' + s.name[f]));
});
/* ionic formulas: the charges cancel, in lowest whole numbers, and match the Roman numeral */
const FIX = { Na: 1, K: 1, Ag: 1, H: 1, Mg: 2, Ca: 2, Ba: 2, Zn: 2, Al: 3, NH4: 1 }, ROM = { I: 1, II: 2, III: 3, IV: 4 }, gcd = (a, b) => (b ? gcd(b, a % b) : a);
Object.keys(NAMES).forEach((f) => {
  const W = Judge.salt(f);
  if (!W) { ok(!/ide$|ate$|ite$/.test(NAMES[f]) || /^(CO|CO2)$/.test(f), f + ' should be read as two ions'); return; }
  const m = /\((I+V?|IV)\)/.exec(NAMES[f]);
  ok(W.qa === (m ? ROM[m[1]] : FIX[W.a]), f + ': the positive ion comes out as ' + W.qa);
  ok(gcd(W.na, W.nb) === 1, f + ': lowest whole numbers');
});

/* ---------------------------------------------------------- the pictures */

function sameAtoms(f) {
  const t = Rx.tree(f), c = {};
  (t.match(/[A-Z][a-z]?/g) || []).forEach((e) => { c[e] = (c[e] || 0) + 1; });
  const w = Chem.parse(f);
  return Object.keys(w).length === Object.keys(c).length && Object.keys(w).every((e) => w[e] === c[e]);
}
const TYPED = ['NaCl2', 'MgNO3', 'MgNO32', 'AlOH3', 'NH42SO4', 'Cr', 'Cr2', 'S8', 'Ca2Br4', 'CH3OH', 'NaHCO3', 'K2Cr2O7', 'KMnO4', 'Al2(SO4)3', 'Ca(C2H3O2)2', '(NH4)3PO4', 'N2O5', 'H2SO4', 'H3PO4', 'NH4NO3', 'Fe', 'O', 'NaO', 'C2H6O', 'Br3', 'PbO4'];
Object.keys(NAMES).concat(TYPED).forEach((f) => { ok(sameAtoms(f), 'the picture of ' + f + ' has other atoms'); ok(Particles.layout(f).atoms.length === Rx.size(f), 'layout of ' + f); });

/* ------------------------------------------------------------- the judge */

const split = (list) => { const a = list.split(' > ').map((x) => (x ? x.split(' + ') : [''])); return a; };
/* right answers, in any order, with blanks, spaces, subscripts and HOH */
ALL.forEach((s) => {
  const dec = (f) => Chem.pretty(f);
  [[s.l, s.r], [s.l.slice().reverse(), s.r.slice().reverse()], [s.l.concat(''), [''].concat(s.r)], [s.l.map(dec), s.r.map((f) => ' ' + dec(f) + ' ')], [s.l, s.r.map((f) => (f === 'H2O' ? 'HOH' : f))]].forEach(([l, r]) => {
    const j = Judge.equation(s, l, r, 0);
    ok(j.kind === 'right', s.id + ': refused ' + l + ' > ' + r + ' (' + j.code + ')');
    ok(j.l && j.l.concat(j.r).every((f) => s.l.concat(s.r).includes(f)), s.id + ': the order is kept in the model’s formulas');
  });
  const n = Write.numbers(s, s.l.slice().reverse(), s.r.slice().reverse()), rx = Write.rxOf(s, s.l.slice().reverse(), s.r.slice().reverse());
  ok(Judge.numbers(rx, n, 0).kind === 'right', s.id + ': the right numbers were refused');
  ok(Judge.numbers(rx, n.map((x) => 2 * x), 0).code === 'multiple', s.id + ': doubled numbers');
  if (!Say.ones(s)) ok(Judge.numbers(rx, n.map(() => 1), 1).code === 'off', s.id + ': all ones');
});
/* slips students make, and the name each should get */
[['crcl3', 'Cr + Cl > CrCl3', 'pair'], ['crcl3', 'Cr2 + Cl2 > CrCl3', 'single'], ['crcl3', 'Cr + Cl2 > CrCl2', 'roman'], ['crcl3', 'Cr + Cl2 > Cr3Cl', 'roman'], ['crcl3', 'Cr > CrCl3', 'missing'], ['crcl3', 'CrCl3 > Cr + Cl2', 'side'],
  ['crcl3', 'C + Cl2 > CrCl3', 'symbol'], ['crcl3', 'cr + cl2 > CrCl3', 'back caps'], ['crcl3', 'CR + CL2 > CrCl3', 'back caps'], ['crcl3', 'Cr + Cl2 > Cl3Cr', 'back order'], ['crcl3', '2Cr + 3Cl2 > 2CrCl3', 'back number'], ['crcl3', 'Cr + Cl2 > ', 'back empty'], ['crcl3', ' > CrCl3', 'back empty'],
  ['ki', 'K + I2 > KI2', 'carry'], ['ki', 'K + I2 > K2I', 'charge'], ['ki', 'K + I > KI2', 'pair'], ['cabr2', 'Ca + Br2 > CaBr', 'charge'], ['cabr2', 'Ca + Br2 > Ca2Br4', 'lowest'], ['al2s3', 'Al + S2 > Al2S3', 'single'], ['al2s3', 'Al + S8 > Al2S3', 'back s8'], ['al2s3', 'Al + S > AlS', 'charge'], ['al2s3', 'Al + S > Al2(SO4)3', 'ion'],
  ['cu2s', 'Cu + S > CuS', 'roman'], ['cu2s', 'Co + S > Cu2S', 'symbol'], ['co', 'C + O2 > CO2', 'prefix'], ['co', 'C + O > CO', 'pair'],
  ['naclo3', 'NaClO2 > NaCl + O2', 'ion'], ['naclo3', 'NaClO3 > NaCl + O', 'pair'], ['naclo3', 'NaClO3 > NaCl + O3', 'pair'], ['nano3', 'NaNO3 > NaNO3 + O2', 'ion'], ['nano3', 'NaNO3 > NaN + O2', 'ion'], ['nano3', 'Na(NO3) > NaNO2 + O2', 'right'], ['ag2o', 'AgO > Ag + O2', 'charge'], ['ag2o', 'Ag2O > Ag2 + O2', 'single'],
  ['ag2o', 'Ag2O > Ag + Ag + O2', 'extra'], ['pbo2', 'PbO4 > PbO + O2', 'roman'], ['pbo2', 'Pb2O4 > PbO + O2', 'lowest'], ['pbo2', 'PbO2 > PbO2 + O2', 'roman'], ['pbo2', 'PbO > PbO2 + O2', 'roman'], ['feoh3', 'FeOH3 > Fe2O3 + H2O', 'paren'], ['feoh3', 'Fe(OH)3 > FeO + H2O', 'roman'], ['cuco3', 'CuCO3 > CuO + CO', 'prefix'],
  ['heptane', 'C7H16 > CO2 + H2O', 'oxygen'], ['heptane', 'C7H16 + O > CO2 + H2O', 'pair'], ['heptane', 'C7H14 + O2 > CO2 + H2O', 'given'], ['heptane', 'C7H16 > CO2 + H2O + O2', 'side'], ['heptane', 'C7H16 + O2 > CO2 + HO', 'prefix'], ['heptane', 'C7H16 + 02 > CO2 + H2O', 'back zero'], ['heptane', 'C7H16 + O2 > C02 + H2O', 'back zero'],
  ['ammonia', 'NH3 + O2 > N + H2O', 'pair'], ['ammonia', 'NH4 + O2 > N2 + H2O', 'given'],
  ['mgcl2', 'MgCl2 + AgNO3 > AgCl + MgNO32', 'paren'], ['mgcl2', 'MgCl2 + AgNO3 > AgCl + MgNO3', 'charge'], ['mgcl2', 'MgCl2 + AgNO3 > AgCl + MgN2O6', 'back form'], ['mgcl2', 'MgCl2 + AgNO3 > AgCl2 + Mg(NO3)2', 'carry'], ['mgcl2', 'MgCl2 + AgNO3 > AgCl', 'missing'], ['mgcl2', 'MgCl2 + AgNO3 > AgCl + Mg(NO3)2 + O2', 'extra'],
  ['mgcl2', 'Mg2+ + AgNO3 > AgCl + Mg(NO3)2', 'back sign'], ['mgcl2', 'MgCl2 + AgNO3 > AgCl + Mg(NO3)2-', 'back sign'], ['mgcl2', 'MgCl2 + AgNO3 > AgCl + Mg(NO32', 'back form'], ['alno33', 'Al(NO3)3 + NaOH > AlOH3 + NaNO3', 'paren'], ['alno33', 'Al(NO3)3 + Na(OH) > Al(OH)3 + NaNO3', 'right'],
  ['nh42so4', 'NH42SO4 + BaCl2 > BaSO4 + NH4Cl', 'paren'], ['nh42so4', 'NH4SO4 + BaCl2 > BaSO4 + NH4Cl', 'charge'], ['nh42so4', '(NH4)2SO3 + BaCl2 > BaSO4 + NH4Cl', 'ion'], ['mgoh2', 'Mg(OH)2 + HNO2 > Mg(NO3)2 + H2O', 'ion'], ['mgoh2', 'Mg(OH)2 + HNO3 > Mg(NO3)2 + H(OH)', 'right'], ['zni2', 'Zn + I > ZnI2', 'pair']
].forEach(([id, t, want]) => {
  const a = split(t), j = Judge.equation(Say.byId[id], a[0], a[1], 0), got = (j.kind === 'back' ? 'back ' : '') + (j.kind === 'right' ? 'right' : j.code);
  ok(got === want, id + ': ' + t + ' is called ' + got + ', wanted ' + want);
});
/* made-up answers: one formula changed at a time. Never right by accident, never a line that gives the answer */
let made = 0;
ALL.forEach((s) => ['l', 'r'].forEach((sd) => s[sd].forEach((f, i) => {
  const all = Object.keys(NAMES).concat(TYPED, [f.replace(/\d+/, ''), f + '2', f.replace(/[()]/g, ''), f.replace(/(\d)/, (m) => +m + 1), f.replace(/\d+$/, ''), f.replace(/^([A-Z][a-z]?)/, '$12'), 'X', 'Qq', '()', 'Na(', f.toLowerCase(), f + '+']);
  new Set(all).forEach((t) => [0, 1, 2].forEach((tries) => {
    if (!t || Judge.normal(Judge.clean(t)) === Judge.normal(f)) return;
    const L = s.l.slice(), R = s.r.slice(); (sd === 'l' ? L : R)[i] = t;
    const j = Judge.equation(s, L, R, tries); made++;
    if (j.kind === 'right') { bad.push(s.id + ': counted ' + t + ' as ' + f); return; }
    if (!j.lines || !j.lines.length || j.lines.some((x) => !x || /undefined|NaN|null|\[object/.test(x) || !/[.?!]$/.test(x))) bad.push(s.id + ': ' + t + ': line ' + JSON.stringify(j.lines));
    if (j.kind === 'wrong' && !Judge.WHAT[j.code]) bad.push('no words for ' + j.code);
    const said = (j.lines || []).join(' '), shows = new RegExp('(^|[^A-Za-z₀-₉)(])' + Chem.pretty(f).replace(/[()]/g, '\\$&') + '($|[^A-Za-z₀-₉)(])');
    if (/[₀-₉]/.test(Chem.pretty(f)) && shows.test(said)) bad.push(s.id + ': the line for ' + t + ' gives ' + f + ': ' + said);
  }));
}))); checks += made;

/* -------------------------------------------------------------- the draw */

const first = {}, places = {};
for (let seed = 1; seed <= 3000; seed++) {
  let used = [];
  for (let att = 1; att <= 6; att++) {
    const o = Say.plan(UI.rng(UI.hash(seed + '|set|' + att)), used), four = o && o.map((x) => Say.byId[x[0]]);
    if (!o) { bad.push('no draw for seed ' + seed + ', try ' + att); break; }
    checks++;
    if (new Set(four.map((s) => s.k)).size !== 4) bad.push('not one of each kind: ' + o);
    if (/burn|swap/.test(four[0].k)) bad.push('starts with a hard one: ' + o);
    if (o.filter((x) => x[1]).length !== 1 || o[0][1] || o.some((x) => x[1] && !Say.byId[x[0]].back)) bad.push('one sentence, not the first, names what forms first: ' + o);
    if (four.filter(Say.ones).length > 1) bad.push('two equations with nothing to balance: ' + o);
    if (four.some((a, i) => four.some((b, j) => j > i && Say.share(a, b)))) bad.push('two equations share a compound: ' + o);
    if (att <= 3 && o.some((x) => used.includes(x[0]))) bad.push('an old sentence on try ' + att + ', seed ' + seed);
    o.forEach((x, i) => { if (att === 1) { first[x[0]] = (first[x[0]] || 0) + 1; places[four[i].k + i] = 1; } if (!used.includes(x[0])) used.push(x[0]); });
  }
}
Say.POOL.forEach((s) => ok(first[s.id] > 150, s.id + ' is hardly ever drawn: ' + first[s.id]));

/* ------------------------------------------------------- the lesson text */

[Steps.CONTRAST, Steps.ELSE].concat(Steps.WATCH).forEach((q) => {
  ok(q.c.length >= 2 && q.c[0][1] === '' && q.c.slice(1).every((c) => /\.$/.test(c[1])), 'every wrong choice has its reason: ' + q.stem);
  ok(q.c.length < 3 || q.c.some((c, k) => k && c[0].length >= q.c[0][0].length) , 'the right choice is the longest: ' + q.stem);
});
ok(Steps.ELEMENTS.every((e) => Judge.PAIRS.includes(e[0].replace(/\d/, '')) === /2$/.test(e[0])), 'elements on their own');
ok(App.TOTAL === 8 && App.STEPS.length === 7, 'the size of the activity (the teacher asked for 10 minutes)');

if (bad.length) { console.error(bad.length + ' problem(s):\n  ' + Array.from(new Set(bad)).slice(0, 40).join('\n  ')); process.exit(1); }
console.log('All good: ' + ALL.length + ' sentences, ' + made + ' made-up answers judged, 18000 draws, ' + checks + ' checks.');
