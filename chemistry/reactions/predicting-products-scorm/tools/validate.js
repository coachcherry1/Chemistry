/* tools/validate.js: checks the activity without a browser. Must pass before
 * every commit.
 *
 *   node tools/validate.js
 *
 * It checks the house rules (no em dash, offline, relative paths, the
 * manifest lists every file), the reference typed a second time here (the
 * activity series from the standard potentials, what replaces hydrogen from
 * cold water, the halogens, the solubility of every pair of ions that can
 * appear), every compound (formula from the charges, name, particle
 * drawing), every problem in the pools (reacts or not, products, states and
 * coefficients, each worked out again here), and the graded work of 400
 * students.
 */
const fs = require('fs');
const path = require('path');
const { load, scripts, SRC } = require('./load.js');
const A = load();
const { Chem, Ions, Rx, Particles, Gen, Bench, Steps, App, CONFIG } = A;

let bad = 0, checks = 0;
function ok(cond, msg) { checks++; if (!cond) { bad++; console.error('FAIL: ' + msg); } }

/* ------------------------------------------------------------ house rules */
const ROOT = path.join(__dirname, '..');
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);
}
const textFiles = walk(SRC).concat(walk(path.join(ROOT, 'tools')), [path.join(ROOT, 'README.md'), path.join(ROOT, 'ANSWER_KEY.md')])
  .filter((f) => fs.existsSync(f) && /\.(js|css|html|xml|md)$/.test(f));
const EM = String.fromCharCode(0x2014);
textFiles.forEach((f) => {
  const t = fs.readFileSync(f, 'utf8');
  ok(t.indexOf(EM) < 0, 'em dash in ' + path.relative(ROOT, f));
  if (f.startsWith(SRC)) {
    ok(!/https?:\/\/(?!www\.(imsproject|adlnet|imsglobal|w3)\.org)/.test(t), 'a web address in ' + path.relative(ROOT, f) + ' (offline only)');
    ok(!/(src|href)="\//.test(t), 'a path starting with / in ' + path.relative(ROOT, f));
    ok(!/webgl|@import|font-face/i.test(t), 'WebGL or a web font in ' + path.relative(ROOT, f));
  }
});
const manifest = fs.readFileSync(path.join(SRC, 'imsmanifest.xml'), 'utf8');
const listed = [];
manifest.replace(/<file href="([^"]+)"\/>/g, (m, f) => { listed.push(f); return m; });
const actual = walk(SRC).map((f) => path.relative(SRC, f)).filter((f) => f !== 'imsmanifest.xml').sort();
ok(JSON.stringify(listed.slice().sort()) === JSON.stringify(actual), 'the manifest does not list exactly the files of src/');
ok(JSON.stringify(scripts().slice().sort()) === JSON.stringify(actual.filter((f) => /\.js$/.test(f))), 'index.html does not load exactly the scripts of src/js');
ok(/identifier="PREDPROD_MANIFEST"/.test(manifest) && !/masteryscore/i.test(manifest.replace(/<!--[\s\S]*?-->/g, '')), 'manifest identifiers, or a masteryscore');
ok(CONFIG.store === 'predicting-products-state' && typeof App.SCHEMA === 'number', 'the save key or SCHEMA');
['ladder.js', 'steps.js'].forEach((f) => {
  const t = fs.readFileSync(path.join(SRC, 'js', f), 'utf8');
  ok(/submit-answer/.test(t) && /aria-pressed/.test(t) && /selected/.test(t), f + ': graded choices need select, then Submit answer');
});
/* the workbench and the model are the balancing packages': a fix goes into all */
const SHARED = path.join(ROOT, '..', 'balancing-particles-scorm', 'src', 'js');
if (fs.existsSync(SHARED)) {
  ['util.js', 'scorm.js', 'chem.js', 'bench.js'].forEach((f) => {
    ok(fs.readFileSync(path.join(SHARED, f), 'utf8') === fs.readFileSync(path.join(SRC, 'js', f), 'utf8'), f + ' differs from the copy in balancing-particles-scorm');
  });
}

/* --------------------------------------------------- the handout, typed again */
/* in the order of the standard reduction potentials (volts), typed here from a table of them */
const E0 = { Li: -3.04, Cs: -3.03, Rb: -2.98, K: -2.93, Ba: -2.91, Sr: -2.90, Ca: -2.87, Na: -2.71, Mg: -2.37, Al: -1.66, Mn: -1.18, Zn: -0.76, Cr: -0.74, Fe: -0.44,
  Cd: -0.40, Co: -0.28, Ni: -0.26, Sn: -0.14, Pb: -0.13, H: 0, Cu: 0.34, Ag: 0.80, Hg: 0.85, Pt: 1.20, Au: 1.50 };
const SERIES = Object.keys(E0).sort((a, b) => E0[a] - E0[b]);
ok(SERIES.join(' ') === 'Li Cs Rb K Ba Sr Ca Na Mg Al Mn Zn Cr Fe Cd Co Ni Sn Pb H Cu Ag Hg Pt Au', 'the order by potential');
ok(Ions.tier('Na') === 'water' && Ions.tier('Li') === 'water' && Ions.tier('Mg') === 'steam' && Ions.tier('Cd') === 'steam' && Ions.tier('Co') === 'acid' &&
   Ions.tier('Pb') === 'acid' && Ions.tier('Cu') === 'none' && Ions.tier('Au') === 'none', 'what each metal replaces hydrogen from');
const CHARGE = { Li: 1, Rb: 1, K: 1, Cs: 1, Ba: 2, Sr: 2, Ca: 2, Na: 1, Mg: 2, Al: 3, Mn: 2, Zn: 2, Cr: 3, Fe: 2, Cd: 2, Co: 2, Ni: 2, Sn: 2, Pb: 2, H: 1, Cu: 2, Ag: 1, Hg: 2, Pt: 2, Au: 3 };
ok(Ions.SERIES.map((x) => x[0]).join(' ') === SERIES.join(' '), 'the activity series is not in the order of the potentials');
Ions.SERIES.forEach((x) => ok(x[2] === CHARGE[x[0]], 'the ion of ' + x[0] + ' on the series'));
Object.keys(Ions.CATIONS).forEach((c) => { if (CHARGE[c]) ok(Ions.CATIONS[c][1] === CHARGE[c], c + ': the charge does not match the series'); });
ok(Ions.HALOGENS.map((x) => x[0]).join(' ') === 'F Cl Br I', 'the halogens: F, Cl, Br, I');
const above = (a, b) => SERIES.indexOf(a) < SERIES.indexOf(b);
/* S soluble, I insoluble, - never used. Columns: Cl Br I NO3 SO4 CO3 PO4 OH C2H3O2 S */
const COLS = ['Cl', 'Br', 'I', 'NO3', 'SO4', 'CO3', 'PO4', 'OH', 'C2H3O2', 'S'];
const REAL = {
  Na: 'SSSSSSSSSS', K: 'SSSSSSSSSS', NH4: 'SSSSSSS-SS', Mg: 'SSSSSIII--', Ca: 'SSSSIIIIS-', Ba: 'SSSSIIISS-', Sr: 'SSSSIIII--',
  Al: 'SSSSS-II--', Zn: 'SSSSSIII-I', Fe: 'SSSSSIII-I', Pb: 'IIISIIIISI', Cu: 'SS-SSIII-I', Ag: 'IIISIII--I'
};
ok(Gen.DR_CATS.join() === Object.keys(REAL).join() && Gen.DR_ANS.join() === COLS.join(), 'the ions of the double replacements');
const real = (cat, an) => REAL[cat][COLS.indexOf(an)];
Object.keys(REAL).forEach((cat) => COLS.forEach((an) => {
  const r = real(cat, an);
  ok((r === '-') === !Ions.usable(cat, an), cat + ' ' + an + ': avoided or not?');
  if (r !== '-') ok((r === 'S') === Ions.soluble(cat, an), cat + ' ' + an + ': the table says ' + (Ions.soluble(cat, an) ? 'soluble' : 'insoluble') + ', it is ' + r);
}));
/* the table has two answers only: no slightly soluble category anywhere */
Ions.TABLE.soluble.concat(Ions.TABLE.insoluble).forEach((r) => {
  ok(!('slight' in r), r.an + ': a slightly soluble category is not allowed');
  (r.not || r.but).forEach((c) => ok(Ions.CATIONS[c] || Ions.SHEET_IONS[c], r.an + ': unknown ion ' + c));
  ok(Ions.ANIONS[r.an] ? !r.sheet : r.sheet && Ions.SHEET_IONS[r.an], r.an + ': a rule for an ion the problems use must be on screen, others only on the sheet');
});
ok(!Ions.soluble('Ca', 'OH') && !Ions.soluble('Ca', 'SO4') && !Ions.soluble('Pb', 'Cl') && !Ions.soluble('Ag', 'SO4') && !Ions.soluble('Sr', 'OH') && !Ions.soluble('Pb', 'Br'),
   'what a novice sees as a solid: Ca(OH)2, CaSO4, PbCl2, PbBr2, Ag2SO4, Sr(OH)2 are insoluble');
ok(Ions.usable('Ca', 'OH') && Ions.usable('Pb', 'Cl') && Ions.BY['Ca(OH)2'] && Ions.BY['PbCl2'], 'those compounds are used in the problems now');
ok(Ions.TABLE.always.join() === 'Li,Na,K,Rb,Cs,NH4', 'always soluble: group 1 and ammonium');
/* the handout's own rows, and the agreed additions */
ok(Ions.soluble('Ag', 'Cl') === false && Ions.soluble('Pb', 'I') === false && Ions.soluble('Ba', 'SO4') === false && Ions.soluble('Sr', 'SO4') === false, 'insoluble exceptions');
ok(Ions.soluble('Ba', 'OH') && Ions.soluble('Na', 'CO3') && Ions.soluble('NH4', 'PO4') && Ions.soluble('K', 'S') && Ions.soluble('Li', 'CO3'), 'soluble exceptions');
ok(!Ions.soluble('Ag', 'Br') && !Ions.soluble('Ag', 'I') && Ions.soluble('Li', 'PO4'), 'bromide and iodide follow chloride; lithium is always soluble');

/* -------------------------------------------------------------- compounds */
const names = {};
Object.keys(Ions.BY).forEach((f) => {
  const p = Ions.BY[f], want = Chem.parse(f), got = {};
  Particles.readTree(Ions.tree(f)).forEach((a) => { got[a.el] = (got[a.el] || 0) + 1; });
  const key = (o) => Object.keys(o).sort().map((k) => k + o[k]).join(' ');
  ok(key(want) === key(got), f + ': the particle tree has ' + key(got) + ', the formula ' + key(want));
  const r = Ions.ratio(p.cat, p.an);
  ok(r[0] * Ions.CATIONS[p.cat][1] === r[1] * Ions.ANIONS[p.an][1] && Chem.gcd(r[0], r[1]) === 1, f + ': the charges do not cancel in lowest terms');
  ok(Object.keys(want).every((el) => Particles.EL[el]), f + ': an element with no colour');
  const n = Ions.name(f);
  ok(n && !names[n], f + ': name missing or used twice: ' + n); names[n] = 1;
  const lay = Particles.layout(f);
  ok(lay.atoms.every((a) => isFinite(a.x) && isFinite(a.y)) && lay.R > 0 && lay.R < 90, f + ': drawing out of range');
});
ok(Ions.formula('Al', 'SO4') === 'Al2(SO4)3' && Ions.formula('NH4', 'PO4') === '(NH4)3PO4' && Ions.formula('Ca', 'OH') === 'Ca(OH)2' && Ions.formula('H', 'SO4') === 'H2SO4' &&
   Ions.formula('Fe', 'Cl') === 'FeCl2' && Ions.formula('Ba', 'SO4') === 'BaSO4', 'formulas from charges');
ok(Ions.name('FeCl2') === 'iron(II) chloride' && Ions.name('HCl') === 'hydrochloric acid' && Ions.name('Br2') === 'bromine' && Ions.name('Zn') === 'zinc', 'names');
ok(Ions.state('AgCl') === 's' && Ions.state('NaNO3') === 'aq' && Ions.name('HOH') === 'water' && Ions.formula('H', 'OH') === 'HOH', 'states, and water as HOH');

/* --------------------------------------------------------------- problems */
const P = Gen.pools();
const sizes = Object.keys(P).map((k) => k + ' ' + P[k].length).join(', ');
Object.keys(P).forEach((k) => ok(P[k].length >= 2, 'pool ' + k + ' has only ' + P[k].length));
function checkProblem(p, where) {
  const tag = where + ' ' + p.id + ': ';
  ok(p.coefs && Chem.conserved(p.rx, p.coefs) && Chem.judge(p.rx, p.coefs).kind === 'right', tag + 'not balanced');
  ok(Chem.inventory(p.rx, p.coefs).every((x) => x.ok), tag + 'the inventory does not match at the answer');
  const all = p.l.concat(p.products);
  all.forEach((f) => { const pr = Ions.parts(f); if (pr && pr.cat !== 'H') ok(Ions.usable(pr.cat, pr.an) && REAL[pr.cat] && real(pr.cat, pr.an) !== '-', tag + f + ' should never be used'); });
  if (p.kind === 'sr') {
    const comp = Ions.parts(p.l[1]), lone = Ions.symOf(p.l[0]);
    ok(Ions.isElement(p.l[0]) && comp, tag + 'a lone element and a compound');
    if (p.sub === 'halogen') {
      ok('F Cl Br I'.split(' ').indexOf(lone) < 'F Cl Br I'.split(' ').indexOf(comp.an) === p.reacts, tag + 'halogen order');
      ok(p.products[0] === Ions.formula(comp.cat, lone) && p.products[1] === comp.an + '2', tag + 'halogen products');
    } else if (p.sub === 'water') {
      /* cold water: only the metals down to sodium */
      ok(p.l[1] === 'HOH' && (E0[lone] <= E0.Na) === p.reacts, tag + 'cold water');
      ok(p.products[0] === Ions.formula(lone, 'OH') && p.products[1] === 'H2', tag + 'a hydroxide and hydrogen');
      /* a hydroxide that stays as a solid (calcium) is fine: a single replacement has no states */
      if (!p.reacts) ok(Gen.WATER_NO.indexOf(lone) >= 0, tag + 'only the listed metals are asked about with water');
    } else {
      ok(above(lone, comp.cat) === p.reacts, tag + 'the series says ' + above(lone, comp.cat));
      ok(p.products[0] === Ions.formula(lone, comp.an) && p.products[1] === (comp.cat === 'H' ? 'H2' : comp.cat), tag + 'products');
      ok((p.sub === 'acid') === (comp.cat === 'H'), tag + 'acid or salt');
      ok(real(lone, comp.an) === 'S', tag + 'the new salt must be soluble, or the metal would be coated');
    }
    /* no state symbols in a single replacement (the teacher writes them only where they matter) */
    ok(!/\((s|l|g|aq)\)/.test(Gen.equation(p, true)), tag + 'a state symbol in a single replacement');
    ok(p.rungs.join() === (p.reacts ? 'react,products,balance' : 'react'), tag + 'rungs');
  } else {
    const a = Ions.parts(p.l[0]), b = Ions.parts(p.l[1]);
    ok(real(a.cat, a.an) === 'S' && real(b.cat, b.an) === 'S' && a.cat !== b.cat && a.an !== b.an, tag + 'two different soluble compounds');
    ok(p.products.join() === [Ions.formula(a.cat, b.an), Ions.formula(b.cat, a.an)].join(), tag + 'the partners trade');
    const solid = [real(a.cat, b.an), real(b.cat, a.an)].map((x) => x === 'I');
    ok((solid[0] || solid[1]) === p.reacts, tag + 'reacts only if a product is insoluble');
    p.products.forEach((f, k) => ok(p.states[f] === (solid[k] ? 's' : 'aq'), tag + 'state of ' + f));
    ok(p.rungs.join() === (p.reacts ? 'products,states,react,balance' : 'products,states,react'), tag + 'rungs');
  }
  ok(/\.$/.test(p.prompt) && p.why.length > 20, tag + 'prompt or reason');
  /* the outlines of the kept ions, and a readable picture */
  if (p.reacts) {
    const info = Chem.rows(p.rx), sp = Chem.species(p.rx);
    info.kept.forEach((ion) => {
      const per = info.rows.filter((x) => x.key === ion)[0].per;
      sp.forEach((f, j) => ok(Particles.groups(f, ion, false).length === per[j], tag + f + ' should show ' + per[j] + ' ' + ion + ' outlined'));
    });
    const sc = Math.min(
      Particles.fill(null, p.l.map((f, j) => ({ f, n: p.coefs[j] })), { w: Bench.BOXW, h: Bench.BOXH, measure: true }),
      Particles.fill(null, p.products.map((f, j) => ({ f, n: p.coefs[2 + j] })), { w: Bench.BOXW, h: Bench.BOXH, measure: true }));
    ok(sc >= 0.5, tag + 'particles drawn too small at the answer (' + sc.toFixed(2) + ')');
  }
}
Object.keys(P).forEach((k) => P[k].forEach((p) => {
  checkProblem(p, k);
  ok(p.reacts === /Yes$/.test(k), k + ' ' + p.id + ': in the wrong pool');
}));
ok(Gen.equation(Gen.make('Al', 'CuCl2'), true) === '2 Al + 3 CuCl₂ → 2 AlCl₃ + 3 Cu', 'Al + CuCl2: ' + Gen.equation(Gen.make('Al', 'CuCl2'), true));
ok(Gen.equation(Gen.make('Na', 'HOH'), true) === '2 Na + 2 HOH → 2 NaOH + H₂' && Gen.equation(Gen.make('Zn', 'HOH'), true) === 'Zn + HOH → no reaction', 'sodium and zinc in cold water');
ok(Gen.equation(Gen.make('Ba(OH)2', 'CuSO4'), true) === 'Ba(OH)₂(aq) + CuSO₄(aq) → BaSO₄(s) + Cu(OH)₂(s)', 'two solids at once');
ok(Gen.equation(Gen.make('Cu', 'HCl'), true) === 'Cu + HCl → no reaction', 'Cu + HCl');
ok(Gen.equation(Gen.make('Cl2', 'KBr'), true) === 'Cl₂ + 2 KBr → 2 KCl + Br₂', 'Cl2 + KBr');
ok(Gen.equation(Gen.make('Pb(NO3)2', 'KI'), true) === 'Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s) + 2 KNO₃(aq)', 'Pb(NO3)2 + KI');

/* ----------------------------------------------------------------- lesson */
/* the lesson's reactions are listed once, and none of them is in a graded pool */
const lessonPairs = Gen.LESSON.willit.concat(Gen.LESSON.plate, Gen.LESSON.mix, [Gen.LESSON.sr1, Gen.LESSON.sr2, Gen.LESSON.dr1, Gen.LESSON.dr2], ...Gen.LESSON.pairs);
lessonPairs.forEach((l) => ok(Gen.SEEN[Gen.key(l)], l.join(' + ') + ' is in the lesson but not marked as seen'));
Object.keys(P).forEach((k) => P[k].forEach((p) => ok(!Gen.SEEN[Gen.key(p.l)], k + ' ' + p.id + ': a lesson reaction in a graded pool')));
ok(App.STEPS.filter((s) => s.l).every((s) => lessonPairs.indexOf(s.l) >= 0), 'every worked problem comes from Gen.LESSON');
const ladderSrc = fs.readFileSync(path.join(SRC, 'js', 'ladder.js'), 'utf8');
ok(/SHOWN\.forEach/.test(ladderSrc) && !/p\.rungs\.forEach\(function \(r, k\) \{\s*var st/.test(ladderSrc), 'the strip of steps must be the same whether or not there is a reaction');
ok(/Scene\.show\(area, p/.test(ladderSrc), 'a finished problem shows its reaction as particles');
const ids = {};
App.STEPS.forEach((s, i) => {
  ok(!ids[s.id], 'step id twice: ' + s.id); ids[s.id] = 1;
  ok(i === 0 || s.part >= App.STEPS[i - 1].part, 'parts out of order at ' + s.id);
  if (s.l) checkProblem(Gen.make(s.l[0], s.l[1]), 'lesson');
});
const lesson = (id) => { const s = App.STEPS.filter((x) => x.id === id)[0]; return Gen.make(s.l[0], s.l[1]); };
ok(lesson('sr1').reacts && lesson('sr2').sub === 'acid' && lesson('sr2').reacts && lesson('dr1').reacts && !lesson('dr2').reacts, 'the four lesson problems');
ok(Steps.WILLIT.filter((w) => Gen.make(w[0], w[1]).reacts).length === 4 && Steps.WILLIT.length === 8, 'will it react: four of each');
ok(Steps.SOL.filter((f) => Ions.state(f) === 's').length === 4 && Steps.SOL.length === 8 && Steps.SOL.every((f) => Ions.BY[f]), 'soluble or not: four of each');
ok(App.STEPS[App.STEPS.length - 1].kind === 'results' && App.PARTS.length === 5, 'results last');

/* the series is in two columns on screen, so a place on it is never "above" or "below" */
const words = ['app.js', 'steps.js', 'problems.js', 'ladder.js', 'ref.js'].map((f) => fs.readFileSync(path.join(SRC, 'js', f), 'utf8')).join('').replace(/\/\*[\s\S]*?\*\//g, '');
ok(!/\b(is|are|metal|one) (above|below)\b|'(above|below) '/.test(words), 'say before or after on the series, not above or below');
Gen.LESSON.willit.forEach((w) => { const q = Gen.make(w[0], w[1]); ok(q.sub === 'water' || (q.why.indexOf(' comes before ') > 0) === q.reacts, q.id + ': the reason'); });
/* nearly the same: the teacher's three pairs, one of each reacting, two series and one solubility */
ok(JSON.stringify(Gen.LESSON.pairs) === JSON.stringify([[['Zn', 'CuSO4'], ['Cu', 'ZnSO4']], [['BaCl2', 'Na2SO4'], ['MgCl2', 'Na2SO4']], [['Cl2', 'KBr'], ['Br2', 'KCl']]]), 'the teacher\'s three pairs');
Gen.LESSON.pairs.forEach((q, i) => {
  const [a, b] = q.map((l) => Gen.make(l[0], l[1])), P = Steps.PAIRS[i];
  ok(a.reacts && !b.reacts && a.kind === b.kind && Gen.twins(a, b), 'pair ' + i + ': one reacts and its twin does not');
  ok(P.c.length === 3 && P.c[0].ok && !P.c[1].ok && !P.c[2].ok && P.c.every((c) => c.fb.length > 30) && P.c.slice(1).some((c) => c.t.length > P.c[0].t.length), 'pair ' + i + ': its question');
});
ok(App.STEPS.filter((s) => s.choose).map((s) => s.id).join() === 'sr2,dr2' && /graded: true, choose: true/.test(fs.readFileSync(path.join(SRC, 'js', 'app.js'), 'utf8')), 'the student chooses the table in sr2, dr2 and every graded problem');
/* the rules from memory: one right choice, feedback for each */
ok(Steps.RULES.length === 6 && Steps.RULES.every((r) => r.c.length === 3 && r.c.filter((c) => c.ok).length === 1 && r.c.every((c) => c.fb && c.t)), 'the rules from memory');
ok(App.STEPS.map((s) => s.id).indexOf('rules') === App.STEPS.map((s) => s.id).indexOf('quiz') - 1, 'the rules come just before the graded part');

for (let seed = 1; seed <= 400; seed++) {
  Gen.quiz(seed * 7919 + 13).forEach((q) => ok(q.fbs && q.fbs.length === q.choices.length && q.fbs.every((t, k) => (k === q.right) === (t === null) && (k === q.right || (typeof t === 'string' && t.length > 15 && !/undefined|\bNaN\b/.test(t)))), 'seed ' + seed + ' ' + q.id + ': every wrong choice needs its own reason'));
}
for (let seed = 1; seed <= 400; seed++) {
  const q = Gen.quiz(seed * 31 + 5).filter((x) => x.kind === 'noreaction')[0];
  ok(q.pairs && q.pairs.length === 4 && q.pairs.every((l, k) => Gen.make(l[0], l[1]).reacts === (k !== q.right)), 'seed ' + seed + ': only the right beaker has no reaction');
}
ok(!Gen.LESSON.mix.some((l) => Gen.key(l) === Gen.key(Gen.LESSON.dr2)), 'the last lesson problem must not have been watched already');
/* ----------------------------------------------------------- graded work */
const seen = {};
for (let seed = 1; seed <= 400; seed++) {
  const set = Gen.set(seed * 7919 + 13), tag = 'seed ' + seed + ': ';
  ok(set.length === 10 && new Set(set.map((p) => p.id)).size === 10, tag + '10 different problems');
  const sr = set.filter((p) => p.kind === 'sr'), dr = set.filter((p) => p.kind === 'dr');
  ok(sr.length === 5 && sr.filter((p) => !p.reacts).length === 2 && dr.length === 5 && dr.filter((p) => !p.reacts).length === 1, tag + 'five of each kind, three with no reaction');
  ok(sr.filter((p) => p.sub === 'metal').length === 3 && sr.filter((p) => p.sub === 'acid' || p.sub === 'water').length === 1 && sr.filter((p) => p.sub === 'halogen').length === 1, tag + 'three metals with a salt, one with an acid or water, and a halogen');
  set.forEach((p) => { if (p.sub === 'water') seen.water = (seen.water || 0) + 1; if (p.kind === 'dr' && p.solids.length === 2) seen.two = (seen.two || 0) + 1; });
  ok(set[0].kind === 'sr' && set[0].sub === 'metal' && set[0].reacts, tag + 'a metal that reacts first');
  /* the problem with no reaction has a near twin that reacts, in each kind, and not right beside it */
  ['sr', 'dr'].forEach((k) => {
    const no = set.filter((p) => p.kind === k && !p.reacts && (k === 'dr' || p.sub === 'metal'))[0], tw = set.filter((p) => p.reacts && Gen.twins(no, p));
    ok(tw.length >= 1 && tw.some((p) => Math.abs(set.indexOf(p) - set.indexOf(no)) >= 3), tag + k + ': a near twin of ' + no.id + ', at least two problems away');
  });
  ok(set.reduce((t, p) => t + p.rungs.length, 0) === 30, tag + '30 steps in all');
  set.forEach((p) => { seen[p.kind + (p.reacts ? 'Y' : 'N')] = (seen[p.kind + (p.reacts ? 'Y' : 'N')] || new Set()).add(p.id); });
  const qs = Gen.quiz(seed * 7919 + 13);
  ok(qs.length === 4 && qs.map((q) => q.kind).join() === 'series,acid,insoluble,noreaction', tag + 'the four questions');
  const sym = (name) => Ions.SERIES.filter((x) => x[1] === name.toLowerCase())[0][0];
  const plain = (t) => t.replace(/[₀-₉]/g, (d) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(d));
  qs.forEach((q) => {
    ok(q.choices.length === 4 && new Set(q.choices).size === 4 && q.right >= 0 && q.why && q.stem, tag + q.id + ' choices');
    let truth;
    if (q.kind === 'series') truth = q.choices.map((c) => above(sym(c), q.target));
    else if (q.kind === 'acid') truth = q.choices.map((c) => !above(sym(c), 'H'));
    else if (q.kind === 'insoluble') truth = q.choices.map((c) => { const pr = Ions.parts(plain(c)); return real(pr.cat, pr.an) === 'I'; });
    else truth = q.choices.map((c) => {
      const pr = plain(c).split(' and ').map((f) => Ions.parts(f));
      return real(pr[0].cat, pr[1].an) === 'S' && real(pr[1].cat, pr[0].an) === 'S';
    });
    ok(truth.filter(Boolean).length === 1 && truth[q.right], tag + q.id + ': exactly one choice must be right: ' + q.choices.join(' / '));
  });
}
ok(seen.srY.size >= 30 && seen.srN.size >= 25 && seen.drY.size >= 200 && seen.drN.size >= 100, 'too little variety across 400 students');
ok(seen.water >= 100 && seen.two >= 5, 'metal + water and two-solid problems should both come up: ' + seen.water + ', ' + seen.two);
/* the printed sheet is built from this data: it must be there and newer than the data */
const SHEETS = path.join(ROOT, '..', 'reference-sheet');
if (fs.existsSync(SHEETS)) {
  const read = (n) => (fs.existsSync(path.join(SHEETS, n + '.html')) ? fs.readFileSync(path.join(SHEETS, n + '.html'), 'utf8') : '');
  const full = read('Activity_Series_and_Solubility_Rules'), test = read('Activity_Series_and_Solubility_Rules_Assessment');
  [[full, 'Activity_Series_and_Solubility_Rules', 'the reference sheet'], [test, 'Activity_Series_and_Solubility_Rules_Assessment', 'the assessment sheet']].forEach(([sh, name, nm]) => {
    ok(/Cesium[\s\S]*Rubidium[\s\S]*Potassium/.test(sh) && /chromate/.test(sh), nm + ' is missing or out of date: run node build.js in reference-sheet/');
    ok(!/slightly/i.test(sh), nm + ' mentions slightly soluble');
    ok(fs.existsSync(path.join(SHEETS, name + '.pdf')), nm + ': the pdf is missing');
  });
  ok(/Using the series/.test(full) && /Using the rules/.test(full), 'the full sheet keeps its rules for using the tables');
  ok(!/Using the|replaces a halide|below it|no reaction/i.test(test), 'the assessment sheet must not say how to use the tables');
}
ok(App.totalItems.length === 0, 'App.totalItems');

console.log(bad ? bad + ' of ' + checks + ' checks FAILED' : 'All ' + checks + ' checks passed: ' + Object.keys(Ions.BY).length + ' compounds; pools: ' + sizes + '; 400 students.');
process.exit(bad ? 1 : 0);
