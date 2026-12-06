/* tools/validate.js: checks the activity without a browser. Must pass before
 * every commit.
 *
 *   node tools/validate.js
 *
 * - house rules: no em dashes, relative paths, the manifest lists every file,
 *   its own SCORM identifiers and save key, Submit answer on graded choices
 * - shared code: nuclides.js, nucleus.js, ptable.js, builder.js, util.js and
 *   scorm.js are identical in alpha-beta-decay-scorm
 * - scope (the teacher's): no equations (no exponents, logarithms, N0, decay
 *   constant), whole half-lives only; the beta particle written 0 over -1
 *   beta; Avogadro's number 6.02 x 10^23; no gamma, positron, electron capture
 * - the data: every half-life shown is within 1% of the NNDC value typed again
 *   here, in seconds
 * - the model: every problem of 400 seeds is a whole number of half-lives,
 *   its numbers agree (time = half-lives x half-life, end = start halved), its
 *   given masses are readable (exact to 3 significant figures), its answer is
 *   worked again here and accepted, and the usual slips each get their own
 *   message; any sensible rounding counts and sig figs are never required
 * - the sets: 12 problems of the planned kinds, the three-part problem last,
 *   no lesson isotope, no repeated isotope; checkpoint 1 with its core,
 *   distinct choices, a message for every wrong choice, a picture for every
 *   question
 */
const fs = require('fs');
const path = require('path');
const { load, scripts, SRC } = require('./load');

const ROOT = path.join(__dirname, '..');
const errors = [];
const fail = (m) => errors.push(m);
const A = load();
const { Nuc, HL, Gen, Calc, Graph, App, Steps } = A;

/* ------------------------------------------------------------ house rules */
function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) return e.name === 'dist' || e.name === 'node_modules' ? [] : walk(p);
    return [p];
  });
}
walk(ROOT).filter((f) => /\.(js|html|css|xml|md|sh)$/.test(f)).forEach((f) => {
  if (fs.readFileSync(f, 'utf8').indexOf(String.fromCharCode(0x2014)) >= 0) fail('em dash in ' + path.relative(ROOT, f));
});
const srcFiles = walk(SRC).filter((f) => /\.(js|html|css)$/.test(f));
const srcText = srcFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
[/strong force/i, /weak force/i, /band of stability/i, /gamma/i, /positron/i, /electron capture/i, /spontaneous/i, /⁰₋₁e/,
 /N₀|N0\b/, /\(1\/2\)\s*\^/, /½\s*\^/, /\bln\s*\(/, /\blog\b/i, /decay constant/i, /λ/, /e\^/, /6\.022/].forEach((re) => {
  srcFiles.forEach((f) => {
    fs.readFileSync(f, 'utf8').split('\n').forEach((ln, i) => {
      if (re.test(ln) && !/^\s*(\/\*|\*|\/\/)/.test(ln)) fail('banned word, notation or equation ' + re + ' in ' + path.relative(ROOT, f) + ':' + (i + 1));
    });
  });
});
(srcText.match(/⁰₋₁./g) || []).forEach((m) => { if (m !== '⁰₋₁β') fail('the beta particle must be written ⁰₋₁β, found ' + m); });
const html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
if (/(src|href)="\//.test(html)) fail('index.html has an absolute path');
const manifest = fs.readFileSync(path.join(SRC, 'imsmanifest.xml'), 'utf8');
scripts().forEach((f) => { if (manifest.indexOf('href="' + f + '"') < 0) fail('manifest is missing ' + f); });
if (manifest.indexOf('href="css/styles.css"') < 0) fail('manifest is missing css/styles.css');
(manifest.match(/file href="([^"]+)"/g) || []).forEach((m) => { const f = m.slice(11, -1); if (!fs.existsSync(path.join(SRC, f))) fail('manifest lists a missing file ' + f); });
if (!/identifier="HALFLIFE_MANIFEST"/.test(manifest) || /masteryscore/.test(manifest.replace(/<!--[\s\S]*?-->/g, ''))) fail('manifest: own identifiers, no masteryscore');
const REPO = path.join(ROOT, '..', '..', '..');
function allFiles(d, name) {
  let out = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules') continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) out = out.concat(allFiles(p, name)); else if (e.name === name) out.push(p);
  }
  return out;
}
allFiles(REPO, 'config.js').forEach((f) => {
  if (path.resolve(f) === path.resolve(path.join(SRC, 'js', 'config.js'))) return;
  if (fs.readFileSync(f, 'utf8').indexOf("'" + A.CONFIG.store + "'") >= 0) fail('save key ' + A.CONFIG.store + ' is also used by ' + path.relative(REPO, f));
});
allFiles(REPO, 'imsmanifest.xml').forEach((f) => {
  if (path.resolve(f) === path.resolve(path.join(SRC, 'imsmanifest.xml'))) return;
  if (fs.readFileSync(f, 'utf8').indexOf('HALFLIFE_') >= 0) fail('SCORM identifiers HALFLIFE_ are also used by ' + path.relative(REPO, f));
});
const stepsSrc = fs.readFileSync(path.join(SRC, 'js', 'steps.js'), 'utf8');
if (!/class: 'primary submit-answer'/.test(stepsSrc) || !/'aria-pressed'/.test(stepsSrc)) fail('graded questions need Submit answer and aria-pressed choices');

/* ----------------------------------------------------------- shared code */
const SIB = path.join(ROOT, '..', 'alpha-beta-decay-scorm', 'src', 'js');
['nuclides.js', 'nucleus.js', 'ptable.js', 'builder.js', 'util.js', 'scorm.js'].forEach((f) => {
  const b = path.join(SIB, f);
  if (!fs.existsSync(b) || fs.readFileSync(b, 'utf8') !== fs.readFileSync(path.join(SRC, 'js', f), 'utf8')) fail('shared file ' + f + ' differs from alpha-beta-decay-scorm');
});

/* -------------------------------------------------------------- the data */
/* NNDC NuDat 3 half-lives, typed again, in seconds (carbon-14: the textbook 5730 years) */
const Y = 31556952, D = 86400, H = 3600, M = 60;
const NNDC = {
  'H-3': 12.32 * Y, 'C-14': 5730 * Y, 'Na-24': 14.997 * H, 'P-32': 14.268 * D, 'S-35': 87.37 * D, 'Ca-45': 162.61 * D, 'Fe-59': 44.495 * D,
  'Co-60': 5.2714 * Y, 'Ni-63': 101.2 * Y, 'Kr-85': 10.739 * Y, 'Sr-89': 50.563 * D, 'Sr-90': 28.79 * Y, 'Y-90': 64.05 * H, 'Tc-99': 2.111e5 * Y,
  'I-131': 8.0252 * D, 'Xe-133': 5.2475 * D, 'Cs-137': 30.08 * Y, 'Pm-147': 2.6234 * Y, 'Au-198': 2.6941 * D, 'Tl-208': 3.053 * M,
  'Pb-210': 22.2 * Y, 'Pb-212': 10.64 * H, 'Pb-214': 27.06 * M, 'Bi-210': 5.012 * D, 'Bi-214': 19.9 * M, 'Ra-228': 5.75 * Y, 'Ac-228': 6.15 * H,
  'Th-234': 24.1 * D, 'U-239': 23.45 * M, 'Np-239': 2.356 * D, 'Po-210': 138.376 * D, 'Po-212': 0.299e-6, 'Po-214': 164.3e-6, 'Po-216': 0.145,
  'Po-218': 3.098 * M, 'Rn-220': 55.6, 'Rn-222': 3.8235 * D, 'Ra-223': 11.43 * D, 'Ra-224': 3.6319 * D, 'Ra-226': 1600 * Y, 'Th-228': 1.9116 * Y,
  'Th-230': 7.54e4 * Y, 'Th-232': 1.40e10 * Y, 'U-234': 2.455e5 * Y, 'U-235': 7.04e8 * Y, 'U-238': 4.468e9 * Y, 'Np-237': 2.144e6 * Y,
  'Pu-238': 87.7 * Y, 'Pu-239': 24110 * Y, 'Am-241': 432.6 * Y, 'Cm-242': 162.8 * D, 'Cm-244': 18.11 * Y, 'Cf-252': 2.645 * Y
};
const SEC = { us: 1e-6, s: 1, min: M, h: H, d: D, y: Y };
Nuc.LIST.forEach((n) => {
  if (n.hl == null) return;
  const h = HL.hl(n.key);
  if (!NNDC[n.key]) { fail(n.key + ': no NNDC half-life in the validator'); return; }
  const s = h.v * SEC[h.unit];
  if (Math.abs(s - NNDC[n.key]) > 0.01 * NNDC[n.key]) fail(n.key + ': half-life ' + h.s + ' ' + h.unit + ' is not within 1% of NNDC');
});

/* ---------------------------------------------------------- rounding */
[['1.1', 1.125], ['1.13', 1.125], ['1.125', 1.125], ['5', 5], ['12.5', 12.5], ['13', 12.5], ['262', 262.2], ['0.0625', 1 / 16]].forEach(([s, x]) => {
  if (!HL.near(HL.num(s), x)) fail('a sensible rounding is refused: ' + s + ' for ' + x);
});
[['1.2', 1.125], ['14', 12.5], ['250', 262.2]].forEach(([s, x]) => { if (HL.near(HL.num(s), x)) fail('a wrong answer is accepted: ' + s + ' for ' + x); });
if (HL.num('15/16') !== 15 / 16 || HL.num('6.25%') !== 6.25 || Math.abs(HL.num('1.93 x 10^22') - 1.93e22) > 1e18) fail('typed numbers are not read');

/* ------------------------------------------------------------ problems */
function checkProblem(p, where) {
  const h = HL.hl(p.key);
  if (!h) { fail(where + ': ' + p.key + ' has no half-life'); return; }
  if (p.kind === 'fromAtoms') {
    /* atoms ÷ 6.02 × 10²³ × the mass number, then the arrows on those grams */
    const g = +p.ac * Math.pow(10, p.ae) / 6.02e23 * Nuc.get(p.key).A;
    if (Math.abs(p.g - g) > 0.005 * g) fail(where + ': atoms to grams gives ' + p.g + ', not ' + g);
    if (g < 0.001 || g > 1000) fail(where + ': ' + g + ' g is an odd amount');
    if (p.inner.kind !== p.sub || p.inner.key !== p.key || p.inner.n !== p.n) fail(where + ': the problem inside does not match');
    p.inner.inside = true;
    checkProblem(p.inner, where + ' (arrows)');
    if (Calc.items(p).length !== 4) fail(where + ': atoms to grams is 4 items');
    return;
  }
  if (p.kind === 'graph') {
    const ax = Graph.forDecay(+p.m0, h, p.pct), per = ax.x.max / ax.x.minor;
    if (per < 10 || per > 40 || ax.x.max < 4 * h.v) fail(where + ': the graph of ' + p.key + ' is hard to read (' + per + ' minor steps)');
    /* half a minor gridline: loose enough for a careful reading, tight enough that two half-lives is refused */
    if (Graph.tol(h) > 0.15 * h.v || Graph.tol(h) < 0.04 * h.v) fail(where + ': the reading tolerance for ' + p.key + ' is ' + Math.round(100 * Graph.tol(h) / h.v) + '% of the half-life');
    return;
  }
  if (!(p.n >= 1 && p.n <= 7 && Number.isInteger(p.n))) fail(where + ': not a whole number of half-lives');
  if (Math.abs(+p.time - p.n * h.v) > 1e-6 * p.n * h.v) fail(where + ': time is not half-lives × half-life');
  /* (an end amount is written to at most 6 significant figures) */
  if (Math.abs(+p.end - +p.m0 / Math.pow(2, p.n)) > 1e-5 * +p.m0) fail(where + ': the end mass is not the start halved n times');
  if (p.q === 'atoms' && (!Number.isInteger(+p.m0) || !Number.isInteger(+p.end) || +p.end < 1)) fail(where + ': atoms must be whole numbers');
  if (p.conv && (!/^(ms|s|min|h)$/.test(p.conv.u) || Gen.CONV[h.unit] !== p.conv)) fail(where + ': a unit conversion that does not fit ' + h.unit);
  const given = p.kind === 'orig' ? [p.end] : p.kind === 'time' || p.kind === 'hl' || p.sub === 'fracDecayed' || p.kind === 'daughter' ? [p.m0, p.end] : [p.m0];
  if (!p.inside && p.q !== 'atoms') given.forEach((g) => { if (!Gen.clean(+g, 0)) fail(where + ': a given mass ' + g + ' is not exact to 3 significant figures'); });
  /* the answer, worked again */
  const w = Gen.want(p), left = 100 / Math.pow(2, p.n);
  const f = p.conv ? p.conv.f : 1;
  const again = { left: +p.m0 / Math.pow(2, p.n), atoms: +p.m0 / Math.pow(2, p.n), orig: +p.end * Math.pow(2, p.n), time: p.n * h.v * f, hl: h.v * f,
    daughter: +p.m0 - +p.m0 / Math.pow(2, p.n),
    pct: { pctLeft: left, fracLeft: left / 100, pctDecayed: 100 - left, pctAge: p.n * h.v, fracDecayed: 1 - left / 100 }[p.sub] }[p.kind];
  if (Math.abs(w.v - again) > 1e-9 * Math.abs(again)) fail(where + ': the answer ' + w.v + ' should be ' + again);
  if (!HL.near(HL.num(w.text), w.v)) fail(where + ': the shown answer ' + w.text + ' is not accepted');
  /* the slips each get their own message */
  const slips = {
    left: [[+p.m0 / p.n, /divided by the number/], [+p.m0 - again, /DECAYED/]],
    atoms: [[+p.m0 / p.n, /divided by the number/]],
    orig: [[+p.end / Math.pow(2, p.n), /BIGGER/]],
    time: [[(p.n + 1) * h.v * f, /Count the arrows/], [p.n, /number of half-lives/]],
    hl: [[+p.time * p.n * f, /Divide/], [+p.time * f, /whole time/]],
    daughter: [[+p.m0 / Math.pow(2, p.n), /LEFT/]],
    pct: { pctLeft: [[100 - left, /decayed/]], pctDecayed: [[left, /LEFT/]], fracDecayed: [[left / 100, /LEFT/]], fracLeft: [[1 - left / 100, /DECAYED/]], pctAge: [[p.n, /number of half-lives/]] }[p.sub]
  }[p.kind];
  if (p.conv) slips.push([again / f, /The question asks for/]);
  slips.forEach(([a, re]) => {
    if (HL.near(a, w.v)) return;
    const m = Calc.slipA(p, a, p.n);
    if (!re.test(m)) fail(where + ': slip ' + a + ' gets "' + m + '", expected ' + re);
  });
  if (p.kind === 'time' || p.kind === 'hl') { const m = Calc.slipN(p, p.n + 1); if (!/Count the arrows/.test(m)) fail(where + ': counting the masses is not named'); }
  if (p.kind === 'daughter') {
    const D = Gen.daughterOf(p), d = Nuc.daughter(Nuc.get(p.key));
    if (D.A !== d.A || Math.abs(D.g - again * d.A) > 1e-9 * D.g) fail(where + ': the daughter formed should be ' + again * d.A + ' g');
  }
  if (p.kind === 'atoms') {
    const N = Nuc.get(p.key);
    if (!N.mode) fail(where + ': the atoms problem needs a decay mode');
    const at = HL.atoms(again, N.A), sc = HL.sci(at);
    if (!HL.near(+sc[0] * Math.pow(10, sc[1]), at)) fail(where + ': atoms ' + sc + ' for ' + at);
  }
}
const L = Gen.LESSON;
['graphs', 'left', 'orig', 'count', 'frac', 'atoms', 'mistake'].forEach((g) => L[g].forEach((p, i) => checkProblem(p, 'lesson ' + g + ' ' + (i + 1))));
checkProblem(L.draw, 'lesson draw');
checkProblem(L.draw2, 'lesson draw 2');
if (!(L.draw2.h.v < L.draw.h.v)) fail('the second curve must have the shorter half-life');
/* the old exam's numbers, worked again: Kr-85 atoms to grams, the P-32 bonus, Po-216 in milliseconds, carbon-14 dating */
{
  const [, po, kr, ph] = L.atoms;
  if (po.kind !== 'hl' || Gen.want(po).text !== '145' || po.conv.u !== 'ms') fail('polonium-216: 145 ms');
  if (kr.kind !== 'fromAtoms' || HL.sig(kr.g, 3) !== '0.0706' || !HL.near(Gen.want(kr).v, 0.0706 / 8)) fail('krypton-85: 0.0706 g, then 0.00883 g after 3 half-lives');
  if (ph.kind !== 'daughter' || HL.mass(Gen.daughterOf(ph).g) !== '60.0') fail('the phosphorus-32 bonus: 60.0 g of sulfur-32');
  const age = L.frac.find((p) => p.sub === 'pctAge');
  if (!age || Gen.want(age).text !== '22920' || age.end !== '6.25') fail('carbon-14 with 6.25% left is 22920 years old');
  if (!L.frac.some((p) => p.sub === 'fracDecayed') || !L.frac.some((p) => p.sub === 'pctLeft')) fail('a percent-left and a fraction-decayed card are needed');
}
/* shortened (v3): worked, faded, alone for mass left; worked then alone for the rest; one new idea per card */
if (!L.left[0].worked || !L.left[1].pre || L.left[2].worked || L.left[2].pre) fail('lesson left: worked, then faded, then alone');
if (!L.orig[0].worked || L.orig[1].worked || L.orig[1].pre) fail('lesson orig: worked, then alone');
if (!L.count[0].worked || L.count[0].kind !== 'time' || L.count[1].kind !== 'time' || L.count[1].worked || L.count[2].kind !== 'hl' || L.count[2].worked) fail('lesson count: time worked, time alone, then a half-life');
if (L.atoms[0].kind !== 'atoms' || !L.atoms[0].worked) fail('lesson atoms: the worksheet example first, worked');
/* every graded kind is taught in the lesson first */
{
  const taught = {};
  ['graphs', 'left', 'orig', 'count', 'frac', 'atoms'].forEach((g) => L[g].forEach((p) => { taught[p.kind] = 1; if (p.conv) taught.conv = 1; }));
  ['graph', 'left', 'orig', 'time', 'hl', 'pct', 'fromAtoms', 'daughter', 'atoms', 'conv'].forEach((k) => { if (!taught[k]) fail('graded kind ' + k + ' is not taught in the lesson'); });
}
if (Nuc.get(L.decay).mode !== 'b' || Nuc.daughter(Nuc.get(L.decay)).key !== 'Xe-131') fail('the decay step builds iodine-131 to xenon-131');
Steps.mistakeCards().forEach((c, i) => {
  if (c.reasons.filter((r) => r[1]).length !== 1) fail('mistake card ' + (i + 1) + ': one right reason');
  if (c.reasons[0][0].indexOf(c.p.kind === 'left' ? HL.mass(+c.p.m0 / Math.pow(2, c.p.n)) : HL.times(c.p.n, c.p.h)) < 0) fail('mistake card ' + (i + 1) + ': the right reason does not give the right answer');
});
/* the worksheet's thorium-234 example, worked: 60.0 g, 72.3 days -> 7.50 g -> 1.93 x 10^22 atoms */
{
  const t = L.atoms[0];
  if (t.key !== 'Th-234' || t.time !== '72.3' || Gen.want(t).text !== '7.50' || HL.sci(HL.atoms(7.5, 234)).join('e') !== '1.93e22') fail('the thorium-234 example should give 7.50 g and 1.93 × 10²² atoms');
}

if (Gen.COUNT !== 10 || App.STEPS.length !== 13) fail('v3 (the teacher: shorter): 13 steps and 10 graded problems');
const no = Gen.lessonKeys();
const PLAN = { graph: 1, left: 1, orig: 1, time: 1, hl: 2, pct: 1, fromAtoms: 1, daughter: 1, atoms: 1 };
for (let seed = 1; seed <= 400; seed++) {
  const set = Gen.set(seed);
  if (set.length !== Gen.COUNT) { fail('seed ' + seed + ': ' + set.length + ' problems'); continue; }
  const count = {};
  set.forEach((p, i) => { count[p.kind] = (count[p.kind] || 0) + 1; checkProblem(p, 'seed ' + seed + ' problem ' + (i + 1)); });
  Object.keys(PLAN).forEach((k) => { if (count[k] !== PLAN[k]) fail('seed ' + seed + ': ' + (count[k] || 0) + ' of kind ' + k); });
  if (set[set.length - 1].kind !== 'atoms') fail('seed ' + seed + ': the three-part problem must be last');
  if (set.filter((p) => p.conv).length !== 1) fail('seed ' + seed + ': one answer in a smaller unit');
  if (set.filter((p) => (p.kind === 'left' || p.kind === 'time') && p.q !== 'g').length !== 1) fail('seed ' + seed + ': the amount left or the time in atoms or moles');
  if (set[0].kind !== 'left' && set[0].kind !== 'graph') fail('seed ' + seed + ': must start with a graph or a mass left');
  const keys = set.map((p) => p.key);
  if (new Set(keys).size !== keys.length) fail('seed ' + seed + ': an isotope repeats');
  keys.forEach((k) => { if (no[k]) fail('seed ' + seed + ': ' + k + ' is used in the lesson'); });
  const qs = Gen.quiz(seed);
  if (qs.length !== Gen.QUIZ) fail('seed ' + seed + ': ' + qs.length + ' questions');
  Gen.poolA().core.forEach((c) => { if (!qs.some((q) => q.id === c.id)) fail('seed ' + seed + ': core ' + c.id + ' missing'); });
}
const pa = Gen.poolA();
pa.core.concat(pa.more).forEach((q) => {
  if (q.choices.length !== 4 || new Set(q.choices).size !== 4) fail(q.id + ': needs 4 distinct choices');
  q.wrong.forEach((m, i) => { if ((i === q.right) !== (m == null)) fail(q.id + ': every wrong choice needs its own message'); });
  if (!q.fig) fail(q.id + ': every question draws what it names');
  if (/[0-9]\s*%?$/.test(q.stem)) fail(q.id + ': odd stem');
});
{
  const byId = {}; pa.core.concat(pa.more).forEach((q) => { byId[q.id] = q; });
  const chk = (id, ans) => { if (byId[id].choices[byId[id].right] !== ans) fail(id + ': the right choice should be ' + ans); };
  chk('c-two', '1/4'); chk('c-zero', '1.00 g'); chk('c-pct', '25%');
  chk('c-graph', HL.hl('Rn-220').s + ' seconds');
}
const ids = App.STEPS.map((s) => s.id);
if (new Set(ids).size !== ids.length) fail('step ids repeat');

if (errors.length) {
  console.log(errors.length + ' problem(s):\n  ' + errors.slice(0, 60).join('\n  '));
  process.exit(1);
}
console.log('OK: ' + Object.keys(NNDC).length + ' half-lives against NNDC, ' + Gen.pool().length + ' isotopes for the graded set, 400 seeds × ' + Gen.COUNT + ' problems, ' +
  (pa.core.length + pa.more.length) + ' checkpoint questions, SCHEMA ' + App.SCHEMA + '.');
