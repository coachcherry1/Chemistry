/* tools/validate.js: chemistry, teaching and item-bank checks for one package
 * of the addition-reactions unit. Run after ANY edit.
 *
 *   node tools/validate.js
 *
 * Exits non-zero if the package would teach something that disagrees with
 * its own model or with the textbook, or breaks a house rule:
 *   - an alkene whose computed name differs from the textbook's;
 *   - an addition product that differs from Klein's own examples (typed
 *     again below), a played mechanism whose arrows make something other
 *     than the model's product, a reaction with an ambiguous regiochemistry
 *     or (through a carbocation) more than one new chirality centre;
 *   - a prediction key or a quiz answer the model does not support, a wrong
 *     choice without its own feedback line, a right answer that is the
 *     longest sentence, a question naming a molecule without a picture, a
 *     lesson reaction asked in a checkpoint;
 *   - a module word without its card in the steps, a picture, or four more uses;
 *   - an em dash anywhere, or a banned word (spontaneous, hyperconjugation,
 *     Lewis acid or base, antiperiplanar, backside, Saytzeff, non-Markovnikov,
 *     Hammond, chiral center outside its one Vocabulary mention);
 *   - a shared file that differs from the same file in another package of the unit.
 */
/* students do not have the textbook: its author, tables and figures are never named in student text */
var NAMED = require('../../../../tools/no_author.js').check(require('path').join(__dirname, '..', 'src'));
if (NAMED.length) { console.error(NAMED.join('\n')); process.exit(1); }

const fs = require('fs');
const path = require('path');

global.window = { addEventListener() {}, matchMedia() { return { matches: false }; } };
global.document = { addEventListener() {} };
global.localStorage = { getItem() { return null; }, setItem() {}, removeItem() {} };
const root = path.join(__dirname, '..');
const src = path.join(root, 'src', 'js');
const ORDER = ['geom.js', 'mol.js', 'name.js', 'layout.js', 'draw.js', 'react.js', 'build3d.js', 'viewer3d.js', 'mech.js', 'arrows.js', 'play.js',
               'alkenes.js', 'add.js', 'amech.js', 'words.js', 'chart.js', 'viz.js', 'picker.js', 'config.js', 'scorm.js', 'quiz.js', 'pkg.js', 'app.js', 'builder.js', 'steps.js'];
for (const f of ORDER) (0, eval)(fs.readFileSync(path.join(src, f), 'utf8'));

const problems = [];
const fail = (msg) => problems.push(msg);
const name = (m) => Name.name(m);

/* ------------------------------------------------------- shared files */

const OWN = ['config.js', 'pkg.js', 'steps.js', 'quiz.js'];
const unit = path.join(root, '..');
for (const sib of fs.readdirSync(unit)) {
  const other = path.join(unit, sib, 'src', 'js');
  if (sib === path.basename(root) || !fs.existsSync(other)) continue;
  for (const f of fs.readdirSync(src)) {
    if (OWN.includes(f) || !fs.existsSync(path.join(other, f))) continue;
    if (fs.readFileSync(path.join(src, f), 'utf8') !== fs.readFileSync(path.join(other, f), 'utf8')) fail(`shared file ${f} differs from ${sib}'s copy`);
  }
  for (const f of ['validate.js', 'answer-key.js', 'walkthrough.js', 'layout.js']) {
    const a = path.join(root, 'tools', f), b = path.join(unit, sib, 'tools', f);
    if (fs.existsSync(b) && fs.readFileSync(a, 'utf8') !== fs.readFileSync(b, 'utf8')) fail(`tools/${f} differs from ${sib}'s copy`);
  }
}
for (const f of ORDER) if (!fs.existsSync(path.join(src, f))) fail('missing ' + f);

/* ------------------------------------------------------------- names */

for (const id of Object.keys(ALKENES)) {
  const n = name(alk(id));
  if (n !== ALKENES[id].name) fail(`${id}: computed name "${n}", textbook "${ALKENES[id].name}"`);
}

/* ------------------------------------------- the model against Klein */

/* Klein, chapter 8: the products of his own examples, typed again. */
const KLEIN = [
  ['C=C(C)C', 'HBr', '2-bromo-2-methylpropane', 'one'],
  ['C=CC', 'HBr', '2-bromopropane', 'one'],
  ['C=C(C)C', 'HBrROOR', '1-bromo-2-methylpropane', 'one'],
  ['C=CCC', 'HCl', '2-chlorobutane', 'racemic'],
  ['C=CC(C)C', 'HCl', '2-chloro-2-methylbutane', 'one'],
  ['C=CC(C)(C)C', 'HCl', '2-chloro-2,3-dimethylbutane', 'one'],
  ['CC1=CCCCC1', 'HCl', '1-chloro-1-methylcyclohexane', 'one'],
  ['CC=C(C)C', 'H3O', '2-methylbutan-2-ol', 'one'],
  ['C=CC(C)(C)C', 'H3O', '2,3-dimethylbutan-2-ol', 'one'],
  ['C=C1CCCCC1', 'H3O', '1-methylcyclohexanol', 'one'],
  ['CC1=CCCCC1', 'H3O', '1-methylcyclohexanol', 'one'],
  ['C1=CCCCC1', 'H3O', 'cyclohexanol', 'one'],
  ['CC/C=C/CC', 'HCl', '3-chlorohexane', 'racemic'],
  /* through a bridge: anti addition, the nucleophile at the more substituted carbon, no shift */
  ['C1=CCCCC1', 'Br2', '1,2-dibromocyclohexane', 'racemic'],
  ['C/C=C\\C', 'Br2', '2,3-dibromobutane', 'racemic'],
  ['C/C=C/C', 'Br2', '2,3-dibromobutane', 'meso'],
  ['C=CC', 'Br2H2O', '1-bromopropan-2-ol', 'racemic'],
  ['CC1=CCCCC1', 'Br2H2O', '2-bromo-1-methylcyclohexanol', 'racemic'],
  ['C=CC(C)(C)C', 'HgOAc', '3,3-dimethylbutan-2-ol', 'racemic'],
  ['C1=CCCCC1', 'RCO3H', 'cyclohexane-1,2-diol', 'racemic'],
  ['C/C=C/C', 'RCO3H', 'butane-2,3-diol', 'meso'],
  /* in one step, syn: hydroboration-oxidation (anti-Markovnikov, no shift), H₂, OsO₄ */
  ['CC1=CCCCC1', 'BH3', '2-methylcyclohexanol', 'racemic'],
  ['CC=C(C)C', 'BH3', '3-methylbutan-2-ol', 'racemic'],
  ['C=CC(C)(C)C', 'BH3', '3,3-dimethylbutan-1-ol', 'one'],
  ['C=CCCCC', 'BH3', 'hexan-1-ol', 'one'],
  ['CC=C(C)C', 'H2', '2-methylbutane', 'one'],
  ['C1=CCCCC1', 'OsO4', 'cyclohexane-1,2-diol', 'meso'],
  ['C/C=C/C', 'OsO4', 'butane-2,3-diol', 'racemic'],
  ['C/C=C\\C', 'KMnO4', 'butane-2,3-diol', 'meso']
];
/* ozonolysis: Klein's pieces, by name */
[['CC=C(C)C', 'ethanal and propan-2-one'], ['C1=CCCCC1', 'hexanedial'], ['CC1=CCCCC1', '6-oxoheptanal'], ['C=C1CCCCC1', 'methanal and cyclohexanone']]
  .forEach(([s, want]) => { const got = Add.analyse(Mol.parse(s), 'O3').name; if (got !== want) fail(`Klein: ${s} + O3 gave ${got}, Klein ${want}`); });
/* syn, by name and against anti */
if (!Add.analyse(alk('mch'), 'BH3').isomers.every((x) => name(x) === 'trans-2-methylcyclohexanol')) fail('1-methylcyclohexene + BH3, then H2O2, NaOH should give trans-2-methylcyclohexanol');
if (!Add.analyse(alk('chx'), 'OsO4').isomers.every((x) => name(x) === 'cis-cyclohexane-1,2-diol')) fail('cyclohexene + OsO4 should give cis-cyclohexane-1,2-diol');
if (Add.sameSet(Add.analyse(alk('mch'), 'OsO4').isomers, Add.analyse(alk('mch'), 'RCO3H').isomers)) fail('syn and anti dihydroxylation of 1-methylcyclohexene should differ');
for (const [s, k, want, outcome] of KLEIN) {
  const a = Add.analyse(Mol.parse(s), k);
  const got = name(Add.plain(a.product));
  if (got !== want) fail(`Klein: ${s} + ${k} gave ${got}, Klein ${want}`);
  if (a.outcome !== outcome) fail(`Klein: ${s} + ${k} outcome ${a.outcome}, Klein ${outcome}`);
}
/* Klein's two shifts, by kind */
if ((Add.analyse(Mol.parse('C=CC(C)C'), 'HCl').shift || {}).kind !== 'H') fail('3-methylbut-1-ene + HCl should shift a hydride');
if ((Add.analyse(Mol.parse('C=CC(C)(C)C'), 'HBr').shift || {}).kind !== 'CH3') fail('3,3-dimethylbut-1-ene + HBr should shift a methyl');
/* anti, by name: cyclohexene gives the trans dibromide, never cis */
if (!Add.analyse(alk('chx'), 'Br2').isomers.every((x) => name(x) === 'trans-1,2-dibromocyclohexane')) fail('cyclohexene + Br2 should give trans-1,2-dibromocyclohexane');
if (!Add.analyse(alk('chx'), 'RCO3H').isomers.every((x) => name(x) === 'trans-cyclohexane-1,2-diol')) fail('cyclohexene + RCO3H, H3O+ should give trans-cyclohexane-1,2-diol');
/* a real tie is caught */
if (!Add.analyse(Mol.parse('CC=CCC'), 'HBr').tie) fail('pent-2-ene + HBr should be flagged as a regiochemistry tie');
/* same(): a meso pair, enantiomers, and the same compound drawn two ways */
const rr = Mol.parse('C[C@@H](Br)[C@H](Br)C'), ss = Mol.parse('C[C@H](Br)[C@@H](Br)C'), rs = Mol.parse('C[C@@H](Br)[C@@H](Br)C'), sr = Mol.parse('C[C@H](Br)[C@H](Br)C');
if (Add.same(rr, ss)) fail('same(): (R,R) and (S,S) are not the same compound');
if (!Add.same(rs, sr)) fail('same(): the two drawings of meso-2,3-dibromobutane are one compound');
if (!Add.same(Mol.parse('BrC(C)CC'), Mol.parse('CCC(C)Br'))) fail('same(): 2-bromobutane drawn two ways');

/* ------------------------------------------------ every reaction used */

const used = [];          /* [alk, key, where] */
PKG.LESSON.forEach((r) => used.push([r[0], r[1], 'lesson']));
const quizRx = [];
const quizRoutes = [];   /* [start, keys, where]: syntheses a question draws or asks */
const acrossUsed = [];   /* [alk, gLess, gMore, where]: additions drawn by what adds */
function figRx(f, where) {
  if (!f || typeof f !== 'object') return;
  if (f.pair) f.pair.forEach((x) => figRx(x, where));
  if (f.across) acrossUsed.push([...f.across, where]);
  if (f.eqx) acrossUsed.push([...f.eqx, where]);
  if (f.rxn) quizRx.push([f.rxn[0], f.rxn[1], where]);
  if (f.products) quizRx.push([f.products[0], f.products[1], where]);
  if (f.iso) quizRx.push([f.iso[0], f.iso[1], where]);
  if (f.mech) quizRx.push([f.mech[0], f.mech[1], where]);
  if (f.cation && f.cation[1]) quizRx.push([f.cation[0], f.cation[1], where]);
  const rt = f.route || f.retro;
  if (rt) { quizRoutes.push([rt[0], rt[1], where]); if (ALKENES[rt[0]] && rt[1].length === 1) quizRx.push([rt[0], rt[1][0], where]); }
}
for (const k of Object.keys(QUIZZES)) {
  for (const q of QUIZZES[k].pool) {
    figRx(q.fig, q.id);
    if (Array.isArray(q.choices)) q.choices.forEach((c) => figRx(c, q.id));
    if (q.type === 'build') quizRx.push([q.alk, q.reagent, q.id]);
    /* a graded drawing's reaction, read from its scene */
    if (q.type === 'arrows') { const r = String(q.scene).match(/alk\('(\w+)'\)\s*,\s*'(\w+)'/); if (r) quizRx.push([r[1], r[2], q.id]); }
    if (q.check && q.check.product) quizRx.push([q.check.product[0], q.check.product[1], q.id]);
  }
}
/* a graded build's product is never drawn by another question of its checkpoint (it would give the answer away) */
for (const k of Object.keys(QUIZZES)) {
  const shows = (q) => {
    const out = [];
    const walk = (f) => {
      if (!f || typeof f !== 'object') return;
      if (f.pair) f.pair.forEach(walk);
      if (f.products) out.push(f.products[0] + '+' + f.products[1]);
      if (f.iso) out.push(f.iso[0] + '+' + f.iso[1]);
      if (f.rxn && f.product) out.push(f.rxn[0] + '+' + f.rxn[1]);
    };
    walk(q.fig);
    (Array.isArray(q.choices) ? q.choices : []).forEach(walk);
    if (q.check && q.check.product) out.push(q.check.product.join('+'));
    return out;
  };
  for (const b of QUIZZES[k].pool.filter((q) => q.type === 'build')) {
    for (const q of QUIZZES[k].pool) if (q !== b && shows(q).includes(b.alk + '+' + b.reagent)) fail(`${q.id} draws the product that ${b.id} asks for`);
  }
}
const lessonKey = new Set(PKG.LESSON.map((r) => r[0] + '+' + r[1]));
/* reactions a figure only shows as a word-card example are fine; questions must be new */
for (const [a, k, where] of quizRx) {
  if (lessonKey.has(a + '+' + k)) fail(`${where}: ${a} + ${k} is a lesson reaction asked in a checkpoint`);
}
/* module 5: every synthesis works, none the lesson worked is asked, and none ends in a meso compound */
const routeKey = (st, keys) => st + ':' + keys.join('+');
const lessonRoutes = new Set((PKG.ROUTES || []).map((r) => routeKey(r[0], r[1])));
const startOf = (x) => (ALKENES[x] ? alk(x) : Mol.parse(x));
const mesoSet = (iso) => iso.length === 1 && iso[0].atoms.some((a, i) => Mol.isCentre(iso[0], i));
for (const k of Object.keys(QUIZZES)) for (const q of QUIZZES[k].pool) if (q.check && q.check.route) quizRoutes.push([q.check.route[0], q.check.route[1][0], q.id]);
for (const [st, keys, where] of quizRoutes) {
  if (lessonRoutes.has(routeKey(st, keys))) fail(`${where}: the route ${routeKey(st, keys)} is one the lesson works`);
}
const allRoutes = (PKG.ROUTES || []).map((r) => [r[0], r[1], 'lesson']).concat(quizRoutes);
for (const [st, keys, where] of allRoutes) {
  const r = Add.route(startOf(st), keys);
  if (!r.ok) { fail(`${where}: the route ${routeKey(st, keys)} does not work: ${r.why}`); continue; }
  r.steps.forEach((x) => { if (!Add.describe(x.isomers)) fail(`${where}: the route ${routeKey(st, keys)} makes a compound name.js cannot name`); });
  if (CONFIG.meso === false && mesoSet(r.isomers)) fail(`${where}: the route ${routeKey(st, keys)} ends in a meso compound`);
}
/* every reaction and route a module 5 step uses is listed in LESSON or ROUTES */
const lessonSet = new Set(PKG.LESSON.map((r) => r[0] + '+' + r[1]));
PKG.STEPS.forEach((s) => {
  if (['kleinq', 'onestepsyn', 'predict'].includes(s.kind)) s.problems.forEach((p) => { if (!lessonSet.has(p[0] + '+' + p[1])) fail(`${s.id}: ${p[0]} + ${p[1]} is not in LESSON`); });
  if (s.kind === 'reagentsort') s.cards.forEach((key) => { if (key !== 'O3' && !lessonSet.has(s.alk + '+' + key)) fail(`${s.id}: ${s.alk} + ${key} is not in LESSON`); });
  if (s.kind === 'twostep') s.problems.forEach((p) => {
    if (!lessonRoutes.has(routeKey(p[0], p[1]))) fail(`${s.id}: the route ${routeKey(p[0], p[1])} is not in ROUTES`);
    if (p[1].some((key) => !s.offer.includes(key))) fail(`${s.id}: a reagent of ${routeKey(p[0], p[1])} is not offered`);
  });
});

for (const [a, k, where] of used.concat(quizRx)) {
  if (!ALKENES[a]) { fail(`${where}: unknown alkene ${a}`); continue; }
  const an = Add.analyse(alk(a), k);
  if (!an.name) fail(`${where}: ${a} + ${k} makes a compound name.js cannot name`);
  if (an.tie) fail(`${where}: ${a} + ${k} has no clear regiochemistry`);
  if (an.path === 'cation' && an.outcome === 'mixture') fail(`${where}: ${a} + ${k} makes more than one new chirality centre through a carbocation`);
  /* the mechanism, played, makes the model's product */
  if (an.path === 'cation') {
    const chain = AMech.chain(alk(a), k);
    const outs = chain.map((sc) => Play.outcome(sc));
    const last = outs[outs.length - 1].products[0];
    if (!Add.sameSkeleton(last, an.product)) fail(`${where}: the played mechanism of ${a} + ${k} makes ${name(Add.plain(last))}, the model ${name(Add.plain(an.product))}`);
    /* step 1 makes the model's carbocation */
    const c1 = outs[0].products[0];
    if (!Add.sameSkeleton(c1, an.cation)) fail(`${where}: step 1 of ${a} + ${k} makes the wrong carbocation`);
  }
  /* hydroboration played, then oxidized: the model's product, syn included */
  if (an.path === 'onestep' && k === 'BH3') {
    const sc = AMech.chain(alk(a), k)[0];
    const last = AMech.oxidize(Play.outcome(sc).products[0]);
    if (!an.isomers.some((x) => Add.same(last, x))) fail(`${where}: the played hydroboration of ${a} is not the model's syn product`);
  }
  /* through a bridge: the played steps make the model's product, anti included */
  if (an.path === 'bridge') {
    const chain = AMech.bridgeChain(alk(a), k);
    const outs = chain.map((sc) => Play.outcome(sc));
    let last = outs[outs.length - 1].products[0];
    if (an.reagent.bridge === 'Hg') {
      /* NaBH₄ (shown, not played): the Hg and its acetate become an H */
      const hg = last.atoms.findIndex((x) => x.el === 'Hg');
      const c = last.nb(hg).find((x) => last.atoms[x.j].el === 'C').j;
      const gone = Mol.side(last, hg, c);
      last = last.clone(); last.atoms[c].h++;
      last = last.without(gone);
    }
    if (!Add.sameSkeleton(last, an.product)) fail(`${where}: the played mechanism of ${a} + ${k} makes ${name(Add.plain(last))}, the model ${name(Add.plain(an.product))}`);
    if (an.reagent.anti && !an.isomers.some((x) => Add.same(last, x))) fail(`${where}: the played opening of ${a} + ${k} is not anti`);
  }
}

/* ------------------------------------------------------ no flipping */

/* the teacher: a molecule that flips on the page between steps hides what
   happened. Every carbocation and product is drawn pinned to its alkene's
   frame (layout.js pinTo): the alkene's atoms stay put and only new atoms are
   placed. */
for (const [a, k, where] of used.concat(quizRx)) {
  if (!ALKENES[a]) continue;
  const m = alk(a), an = Add.analyse(m, k), frame = Layout.layout(m).pos;
  if (an.pieces) {
    /* ozonolysis: each piece in the alkene's frame, through its map back to the alkene */
    an.pieces.forEach((q) => {
      const ref = {};
      Object.keys(q.back).forEach((i) => { if (q.back[i] != null && frame[q.back[i]]) ref[i] = frame[q.back[i]]; });
      if (Object.keys(ref).length >= 2 && !Layout.layout(q, { ref, mech: true }).pinned) fail(`${where}: a piece of ${a} + ${k} cannot keep the alkene's frame`);
    });
    continue;
  }
  const list = an.isomers.slice();
  if (an.path === 'cation') {
    const cat = Add.protonate(m, an.proto, { drawH: true });
    list.push(cat);
    if (an.shift) list.push(React.doShift(cat, an.plus, an.shift));
  }
  if (an.path === 'bridge') { list.push(an.bridged); if (an.epoxide) list.push(an.epoxide); }
  list.forEach((x) => { if (!Layout.layout(x, { ref: frame, mech: true }).pinned) fail(`${where}: a drawing of ${a} + ${k} cannot keep the alkene's frame`); });
}

/* ------------------------------------------ what adds, drawn */

/* the lesson's own pictures of what adds, and every word card's */
PKG.STEPS.forEach((s) => {
  if (s.kind === 'names' || s.kind === 'namepics') Add.ADDS.forEach((a) => acrossUsed.push([s.alk, a.groups[0], a.groups[1], s.id]));
  (s.items || []).forEach((it, i) => { figRx(it.fig, s.id + ' card ' + (i + 1)); (it.choices || []).forEach((c) => figRx(c, s.id)); });
});
Object.keys(PKG.PREDICT).forEach((k) => figRx(PKG.PREDICT[k].fig, 'prediction ' + k));
Object.keys(Words.W).forEach((k) => { if (Words.W[k].mod <= CONFIG.mod) { figRx(Words.W[k].ex, 'word ' + k); figRx(Words.W[k].non, 'word ' + k); } });
/* a picture of what adds shows no configuration, so it must make no chirality centre, and it must have a name */
for (const [a, g1, g2, where] of acrossUsed) {
  if (!ALKENES[a]) { fail(`${where}: unknown alkene ${a}`); continue; }
  const p = Add.across(alk(a), g1, g2);
  if (!name(p)) fail(`${where}: ${a} + ${g1}, ${g2} makes a compound name.js cannot name`);
  if (p.atoms.some((x, i) => Mol.isCentre(p, i))) fail(`${where}: ${a} + ${g1}, ${g2} makes a chirality centre, but the picture shows no configuration`);
  if (!Add.addsOf(g1, g2)) fail(`${where}: ${g1} and ${g2} are not one of the six additions`);
}
/* module 1's own lesson data */
const NAME_RE = /^(?:\(([EZ])\)-)?(.*?)(eth|prop|but|pent|hex|hept|oct)(?:-(\d+)-)?ene$/;
const STEMLEN = { eth: 2, prop: 3, but: 4, pent: 5, hex: 6, hept: 7, oct: 8 };
PKG.STEPS.forEach((s) => {
  if (s.kind === 'naming') s.problems.forEach(([a]) => {
    const n = name(alk(a)), r = NAME_RE.exec(n);
    if (!r) { fail(`${s.id}: the naming steps cannot read "${n}"`); return; }
    if (Object.keys(Name.numbers(alk(a))).length !== STEMLEN[r[3]]) fail(`${s.id}: ${n}: the numbered chain is not the parent chain`);
  });
  if (s.kind === 'subst') {
    const deg = s.sort.map((a) => Add.substitution(alk(a)));
    [1, 2, 3, 4].forEach((d) => { if (!deg.includes(d)) fail(`${s.id}: no ${Add.SUBST[d]} alkene to sort`); });
  }
  if (s.kind === 'nature') s.cards.forEach((c) => {
    const m = Mol.parse(c.smiles);
    if (!m.bonds.some((b) => b.order === 2 && m.atoms[b.a].el === 'C' && m.atoms[b.b].el === 'C')) fail(`${s.id}: ${c.name} has no C=C`);
  });
  /* module 4: each alkene to find from its pieces is the only one of its card that gives them */
  if (s.kind === 'backwards') s.cards.forEach((c, n) => {
    const want = Add.analyse(alk(c[0]), 'O3').pieces;
    c.slice(1).forEach((x) => { if (Add.sameSet(Add.analyse(alk(x), 'O3').pieces, want)) fail(`${s.id} card ${n + 1}: ${x} gives the same pieces as ${c[0]}`); });
  });
  /* module 4: an alcohol wanted is made by its reagents only; a product asked has a different picture from the others */
  if (s.kind === 'water3') s.cards.forEach((c, n) => {
    const W = ['BH3', 'HgOAc', 'H3O'], mine = Add.analyse(alk(c[0]), c[1]).isomers;
    const same = W.filter((k) => Add.sameSet(Add.analyse(alk(c[0]), k).isomers, mine));
    if (c[2] === 'r' && same.length !== 1) fail(`${s.id} card ${n + 1}: ${same.join(' and ')} make the same alcohol`);
    if (c[2] === 'p' && same.length === W.length) fail(`${s.id} card ${n + 1}: every reagent makes the same alcohol`);
  });
  if (s.kind === 'names' && s.order.slice().sort().join() !== Add.ADDS.map((a) => a.id).sort().join()) fail(`${s.id}: the six names, each once`);
});

/* --------------------------------------------------- figure sets */

/* the compounds a choice figure stands for */
function setOf(f) {
  if (f.react) return [App.U.reactPick(f)];
  if (f.route) return Add.route(ALKENES[f.route[0]] ? alk(f.route[0]) : Mol.parse(f.route[0]), f.route[1]).isomers;
  if (f.products) return Add.analyse(alk(f.products[0]), f.products[1]).isomers;
  if (f.iso) return [Add.analyse(alk(f.iso[0]), f.iso[1]).isomers[f.iso[2] || 0]];
  if (f.syn) return Add.syn(Add.analyse(alk(f.syn[0]), f.syn[1]));
  if (f.twice) { const m = Mol.parse(f.twice); const out = [m, Add.mirror(m)]; out.claimPair = true; return out; }
  if (f.smiles) return [Mol.parse(f.smiles)];
  if (f.alk) return [alk(f.alk)];
  return null;
}
function checkProduct(id, choices, answer, target) {
  const want = Add.analyse(alk(target[0]), target[1]).isomers;
  choices.forEach((c, i) => {
    const s = setOf(c);
    if (!s) { fail(`${id}: choice ${i} is not a compound`); return; }
    const same = s.claimPair ? want.length === 2 && Add.sameSet(s, want) : Add.sameSet(s, want);
    if (i === answer && !same) fail(`${id}: the keyed choice is not the model's product of ${target.join(' + ')}`);
    if (i !== answer && same) fail(`${id}: choice ${i} is also the model's product`);
  });
}

/* ---------------------------------------------------- predictions */

for (const k of Object.keys(PKG.PREDICT)) {
  const p = PKG.PREDICT[k];
  if (p.answer == null || p.answer < 0 || p.answer >= p.choices.length) fail(`prediction ${k}: bad answer index`);
  if (p.check && p.check.product) checkProduct('prediction ' + k, p.choices, p.answer, p.check.product);
}

/* ------------------------------------------------------- quizzes */

const ids = new Set();
let graded = 0;
for (const k of Object.keys(QUIZZES)) {
  const Q = QUIZZES[k];
  graded += Q.draw;
  const pool = new Set(Q.pool.map((q) => q.id));
  if (Q.pool.length < Q.draw) fail(`quiz ${k}: pool smaller than draw`);
  if (Q.quota) {
    /* a review: quotas add to the draw, every strand labelled, and a strand holds more than its quota (a retake gets a new draw) */
    const sum = Object.keys(Q.quota).reduce((a, st) => a + Q.quota[st], 0);
    if (sum !== Q.draw) fail(`quiz ${k}: quotas add to ${sum}, draw ${Q.draw}`);
    Q.pool.forEach((q) => { if (!(q.strand in Q.quota)) fail(`${q.id}: strand ${q.strand} has no quota`); });
    Object.keys(Q.quota).forEach((st) => {
      const n = Q.pool.filter((q) => q.strand === st).length;
      if (n <= Q.quota[st]) fail(`quiz ${k}: strand ${st} has ${n} questions for a quota of ${Q.quota[st]}`);
      if (!Q.strands || !Q.strands[st] || !Q.strands[st].label || !Q.strands[st].revisit) fail(`quiz ${k}: strand ${st} has no label or place to go back to`);
    });
    Q.core.forEach((c) => { const st = new Set((Array.isArray(c) ? c : [c]).map((id) => (Q.pool.find((q) => q.id === id) || {}).strand)); if (st.size !== 1) fail(`quiz ${k}: a core group spans strands`); });
  }
  if (Q.core.length > Q.draw) fail(`quiz ${k}: more core groups than questions drawn`);
  Q.core.forEach((c) => (Array.isArray(c) ? c : [c]).forEach((id) => { if (!pool.has(id)) fail(`quiz ${k}: core ${id} not in pool`); }));
  for (const q of Q.pool) {
    if (ids.has(q.id)) fail('duplicate question id ' + q.id);
    ids.add(q.id);
    if (!q.why) fail(`${q.id}: no why`);
    if (!q.words || !q.words.length) fail(`${q.id}: no words to review`);
    (q.words || []).forEach((w) => { if (!Words.W[w]) fail(`${q.id}: unknown word ${w}`); });
    if (q.type === 'arrows') {
      const sc = q.scene();
      if (!sc.arrows.length) fail(`${q.id}: no arrows`);
      continue;
    }
    if (q.type === 'build') { if (!ALKENES[q.alk] || !Add.REAGENTS[q.reagent]) fail(`${q.id}: bad build`); continue; }
    if (!Array.isArray(q.choices) || q.choices.length < 3) { fail(`${q.id}: fewer than three choices`); continue; }
    if (!q.wrong || q.wrong.length !== q.choices.length - 1) fail(`${q.id}: every wrong choice needs its own feedback line`);
    if (typeof q.choices[0] === 'string') {
      const L = q.choices.map((c) => c.length);
      if (q.choices[0].split(' ').length > 3 && L[0] >= Math.max(...L.slice(1))) fail(`${q.id}: the right answer is the longest choice`);
    }
    /* the teacher (Dec 2026): a choice is drawn the way its question draws the molecule, never
       turned over; every one-molecule choice lies in the stem's frame (Layout.overlay), unless one of
       the two has a ring the other has not, or the frame would draw a C=C cis that is trans */
    const stem = q.fig && !q.fig.pair && (q.fig.smiles || q.fig.alk);
    if (stem && typeof q.choices[0] !== 'string') q.choices.forEach((c, i) => {
      if (!(c.react || c.smiles || c.alk)) return;
      const m = setOf(c)[0], st = startOf(stem);
      if (Add.same(Add.plain(m), Add.plain(st)) || !Mol.ringOf(m) !== !Mol.ringOf(st)) return;
      const ov = Layout.overlay(m, st);
      if (!ov) { fail(`${q.id}: choice ${i} shares too little with the question's molecule to be drawn in its frame`); return; }
      const L = Layout.layout(m, { ref: ov.ref, wedgeTo: ov.wedgeTo });
      if (!L.pinned && !m.bonds.some((b, k) => Mol.isStereoAlkene(m, k))) fail(`${q.id}: choice ${i} cannot be pinned in the question's frame`);
    });
    if (q.check && q.check.product) checkProduct(q.id, q.choices, 0, q.check.product);
    if (q.check && q.check.react) {
      /* choice 0 is the one major product of a substitution or elimination (the SN1/SN2 activity's model), no other choice is */
      const [smi, key] = q.check.react;
      const major = React.predict(Mol.parse(smi), key).products.filter((p) => p.role === 'major');
      if (major.length !== 1) fail(`${q.id}: ${smi} + ${key} has ${major.length} major products`);
      else q.choices.forEach((c, i) => { const set = setOf(c); const same = !!set && Add.sameSet(set, [major[0].mol]); if ((i === 0) !== same) fail(`${q.id}: choice ${i} ${same ? 'is also' : 'is not'} the major product`); });
    }
    if (q.check && q.check.path) {
      const want = { cation: 'Through a carbocation', bridge: 'Through a bridge', onestep: 'In one step', radical: 'No carbocation (HBr with peroxides)' }[Add.analyse(alk(q.check.path[0]), q.check.path[1]).path];
      if (q.choices[0] !== want) fail(`${q.id}: keyed "${q.choices[0]}", the path is "${want}"`);
    }
    if (q.check && q.check.route) {
      /* one route per choice: choice 0 makes its target, no other choice makes it */
      const [st, opts] = q.check.route;
      if (opts.length !== q.choices.length) fail(`${q.id}: one route per choice`);
      const want = Add.route(startOf(st), opts[0]);
      if (!want.ok) fail(`${q.id}: the keyed route does not work`);
      opts.slice(1).forEach((o, i) => { const r = Add.route(startOf(st), o); if (r.ok && want.ok && Add.sameSet(r.isomers, want.isomers)) fail(`${q.id}: choice ${i + 1} makes the target too`); });
      if (q.fig && q.fig.route && routeKey(q.fig.route[0], q.fig.route[1]) !== routeKey(st, opts[0])) fail(`${q.id}: the picture is not the keyed route`);
    }
    if (q.check && q.check.outcomeOf) {
      /* choice 0 names what this reaction gives: one product, or a racemic mixture */
      const [a, k, want] = q.check.outcomeOf, o = Add.analyse(alk(a), k).outcome;
      if (o !== want) fail(`${q.id}: ${a} + ${k} gives ${o}, keyed ${want}`);
    }
    if (q.check && q.check.backwards) {
      /* choice 0 (an alkene) is the one ozonolysis cuts into the pieces drawn, no other is */
      const want = Add.analyse(alk(q.check.backwards), 'O3').pieces;
      q.choices.forEach((c, i) => {
        const got = Add.analyse(alk(c.alk), 'O3').pieces;
        if ((i === 0) !== Add.sameSet(got, want)) fail(`${q.id}: choice ${i} ${i === 0 ? 'is not' : 'is also'} the alkene cut into those pieces`);
      });
    }
    if (q.check && q.check.pairOf) {
      q.choices.forEach((c, i) => {
        const n = Add.analyse(alk(c.rxn[0]), c.rxn[1]).isomers.length;
        if ((i === 0) !== (n === 2)) fail(`${q.id}: choice ${i} ${n === 2 ? 'gives' : 'does not give'} a pair of enantiomers`);
      });
    }
    if (q.check && q.check.outcome) {
      /* choice 0 (a reaction) gives this outcome (one, racemic, meso), no other does */
      q.choices.forEach((c, i) => {
        const o = Add.analyse(alk(c.rxn[0]), c.rxn[1]).outcome;
        if ((i === 0) !== (o === q.check.outcome)) fail(`${q.id}: choice ${i} ${o === q.check.outcome ? 'gives' : 'does not give'} ${q.check.outcome}`);
      });
    }
    if (q.check && q.check.name) {
      const want = name(alk(q.check.name));
      if (q.choices[0] !== want) fail(`${q.id}: keyed "${q.choices[0]}", the name is "${want}"`);
      if (q.choices.slice(1).includes(want)) fail(`${q.id}: a wrong choice is the right name`);
    }
    if (q.check && q.check.degree) {
      const want = Add.SUBST[Add.substitution(alk(q.check.degree))];
      if (q.choices[0].toLowerCase() !== want) fail(`${q.id}: keyed ${q.choices[0]}, the alkene is ${want}`);
      if (q.choices.slice(1).some((c) => c.toLowerCase() === want)) fail(`${q.id}: a wrong choice is right`);
    }
    if (q.check && q.check.most) {
      const deg = q.choices.map((c) => Add.substitution(alk(c.alk)));
      if (deg.slice(1).some((d) => d >= deg[0])) fail(`${q.id}: choice 0 is not the most substituted`);
    }
    if (q.check && q.check.adds) {
      const A = Add.ADDS.find((a) => a.id === q.check.adds);
      if (!A) fail(`${q.id}: unknown addition ${q.check.adds}`);
      else if (typeof q.choices[0] === 'string') {
        const f = q.fig && q.fig.across, got = f && Add.addsOf(f[1], f[2]);
        if (!got || got.id !== A.id || q.choices[0] !== A.name) fail(`${q.id}: the picture does not show ${A.name}`);
        if (q.choices.slice(1).includes(A.name)) fail(`${q.id}: a wrong choice is the right name`);
      } else q.choices.forEach((c, i) => {
        const got = Add.addsOf(c.across[1], c.across[2]);
        if ((i === 0) !== (got && got.id === A.id)) fail(`${q.id}: choice ${i} ${i === 0 ? 'does not add' : 'also adds'} what ${A.name} adds`);
      });
    }
    if (q.check && q.check.fastest) {
      const deg = q.choices.map((c) => Add.analyse(alk(c.alk), 'H3O').cationDeg);
      if (deg.slice(1).some((d) => d >= deg[0])) fail(`${q.id}: choice 0 does not make the most substituted carbocation`);
    }
    /* a question that names an alkene draws something */
    const named = Object.keys(ALKENES).some((id) => q.q.includes(name(alk(id))));
    if (named && !q.fig && typeof q.choices[0] === 'string') fail(`${q.id}: names a molecule but draws nothing`);
  }
}
if (graded !== App.GRADED) fail('graded count mismatch');

/* ------------------------------------------------- no meso compounds */

/* config.js meso: false (the teacher did not teach meso compounds this
   year): no reaction the package shows or asks makes one, no wrong choice
   draws one, and no student text names one. */
if (CONFIG.meso === false) {
  const rx = used.concat(quizRx);
  PKG.STEPS.forEach((s) => (s.problems || []).concat(s.sort || []).forEach((r) => { if (typeof r[1] === 'string') rx.push([r[0], r[1], s.id]); }));
  for (const [a, k, where] of rx) {
    if (ALKENES[a] && Add.analyse(alk(a), k).outcome === 'meso') fail(`${where}: ${a} + ${k} makes a meso compound (config.js meso: false)`);
  }
  const synOf = (f, where) => {
    if (!f || typeof f !== 'object') return;
    if (f.pair) f.pair.forEach((x) => synOf(x, where));
    if (!f.syn) return;
    const set = Add.syn(Add.analyse(alk(f.syn[0]), f.syn[1]));
    /* a ring's cis product (cis-cyclohexane-1,2-diol) is named and seen as cis, and stays */
    if (set.length === 1 && set[0].atoms.some((x, i) => Mol.isCentre(set[0], i)) && !/^cis-/.test(name(set[0])))
      fail(`${where}: the syn product of ${f.syn.join(' + ')} drawn here is a meso compound`);
  };
  for (const k of Object.keys(QUIZZES)) for (const q of QUIZZES[k].pool) { synOf(q.fig, q.id); (Array.isArray(q.choices) ? q.choices : []).forEach((c) => synOf(c, q.id)); }
  for (const k of Object.keys(PKG.PREDICT)) PKG.PREDICT[k].choices.forEach((c) => synOf(c, 'prediction ' + k));
  for (const f of ['pkg.js', 'steps.js', 'quiz.js', 'words.js', 'chart.js']) {
    const code = fs.readFileSync(path.join(src, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    if (/meso/i.test((code.match(/'(?:[^'\\\n]|\\.)*'/g) || []).join(' '))) fail(`${f}: student text names a meso compound (config.js meso: false)`);
  }
}

/* ------------------------------------------------------ vocabulary */

const own = ['pkg.js', 'steps.js', 'quiz.js'].map((f) => fs.readFileSync(path.join(src, f), 'utf8')).join('\n');
const stepsTxt = fs.readFileSync(path.join(src, 'steps.js'), 'utf8');
for (const w of PKG.WORDS) {
  const W = Words.W[w];
  if (!W) { fail('unknown module word ' + w); continue; }
  if (W.mod !== CONFIG.mod) fail(`word ${w} is taught in module ${W.mod}, not this one`);
  if (!stepsTxt.includes(`wordCard('${w}'`)) fail(`word ${w} has no card in the steps`);
  if (!W.ex) fail(`word ${w} has no picture`);
  const term = W.t.replace(/ \(.*\)$/, '').replace(/ (addition|reaction)$/, '').toLowerCase();
  const n = own.toLowerCase().split(term).length - 1;
  if (n < 4) fail(`word ${w} ("${term}") is used only ${n} times in the module's own files (needs 4 or more after its card)`);
}
for (const id of Object.keys(Words.W)) {
  const W = Words.W[id];
  if (!W.t || !W.d) fail(`word ${id}: missing its word or meaning`);
  if (W.mod <= CONFIG.mod && !W.ex) fail(`word ${id}: no example picture`);
}

/* ------------------------------------- a picture beside every name */

/* every compound the package names: its alkenes and the products of every reaction it uses */
const NAMES = new Set();
Object.keys(ALKENES).forEach((id) => { NAMES.add(name(alk(id))); NAMES.add(molName(alk(id))); });
used.concat(quizRx).forEach(([a, k]) => { if (ALKENES[a]) NAMES.add(name(Add.plain(Add.analyse(alk(a), k).product))); });
acrossUsed.forEach(([a, g1, g2]) => { if (ALKENES[a]) NAMES.add(name(Add.across(alk(a), g1, g2))); });
const namesIn = (t) => [...NAMES].filter((n) => n && t.includes(n));
function needsFig(where, text, fig) {
  const found = namesIn(text || '');
  if (found.length && !fig) fail(`${where}: names ${found[0]} in words only; draw it (a fig beside the text)`);
}
for (const k of Object.keys(PKG.PREDICT)) needsFig('prediction ' + k, PKG.PREDICT[k].q, PKG.PREDICT[k].fig);
PKG.STEPS.filter((s) => s.items).forEach((s) => s.items.forEach((it, i) => needsFig(`${s.id} card ${i + 1}`, it.q, it.fig)));
for (const k of Object.keys(QUIZZES)) for (const q of QUIZZES[k].pool) {
  if (q.type === 'arrows' || q.type === 'build') continue;
  needsFig(q.id, q.q, q.fig);
}

/* ------------------------------- no chapter or section numbers on screen */

/* the teacher: telling students which chapter is not helpful. Student text
   (string literals, comments stripped) never names a chapter, a section or a
   numbered mechanism or figure. */
const STUDENT = ['pkg.js', 'steps.js', 'quiz.js', 'words.js', 'chart.js', 'builder.js', 'viz.js', 'app.js', 'amech.js'];
for (const f of STUDENT) {
  const code = fs.readFileSync(path.join(src, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  const strs = code.match(/'(?:[^'\\\n]|\\.)*'/g) || [];
  for (const s of strs) {
    if (/\bchapters?\b/i.test(s) || /Klein(’s)? (\d|Mechanism \d|Figure|Table \d|section)/i.test(s) || /\bMechanism \d/.test(s) || /\bsections? \d/i.test(s))
      fail(`${f}: student text names a chapter or section: ${s.slice(0, 90)}`);
  }
}

/* --------------------------------------------------------- wording */

const BANNED = [/spontane/i, /hyperconjugation/i, /Lewis (acid|base)/i, /antiperiplanar/i, /backside/i, /Saytzeff/i, /non-Markovnikov/i, /Hammond/i];
function scan(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) { scan(p); continue; }
    if (!/\.(js|html|css|md|xml)$/.test(f)) continue;
    const t = fs.readFileSync(p, 'utf8');
    if (t.includes('—')) fail(`em dash in ${path.relative(root, p)}`);
    if (/\.(js|html)$/.test(f) && dir.includes(path.join('src'))) {
      for (const b of BANNED) if (b.test(t)) fail(`banned wording ${b} in ${f}`);
      const cc = (t.match(/chiral center/gi) || []).length;
      if (cc && !(f === 'words.js' && cc === 1)) fail(`"chiral center" in ${f}: the activity says chirality centre (Klein's term only once, in Vocabulary)`);
    }
  }
}
scan(path.join(root, 'src'));
['README.md'].forEach((f) => { const p = path.join(root, f); if (fs.existsSync(p) && fs.readFileSync(p, 'utf8').includes('—')) fail('em dash in ' + f); });

/* ------------------------------------------------------- the shell */

if (!CONFIG.schema || !CONFIG.store || !CONFIG.mod) fail('config needs schema, store and mod');
const manifest = fs.readFileSync(path.join(root, 'src', 'imsmanifest.xml'), 'utf8');
for (const f of ORDER) if (!manifest.includes('js/' + f)) fail('imsmanifest.xml does not list js/' + f);
const html = fs.readFileSync(path.join(root, 'src', 'index.html'), 'utf8');
for (const f of ORDER) if (!html.includes('js/' + f)) fail('index.html does not load js/' + f);
PKG.STEPS.forEach((s) => { if (!App.RENDER[s.kind]) fail(`step ${s.id}: no renderer for ${s.kind}`); });

if (problems.length) {
  console.error(problems.length + ' problem(s):\n' + problems.map((p) => '  - ' + p).join('\n'));
  process.exit(1);
}
console.log(`Validation passed: ${Object.keys(ALKENES).length} alkenes, ${KLEIN.length} of Klein's examples, ${used.length + quizRx.length} reactions checked, ` +
  `${Object.keys(QUIZZES).reduce((s, k) => s + QUIZZES[k].pool.length, 0)} questions, ${App.GRADED} graded, ${PKG.WORDS.length} module words.`);
