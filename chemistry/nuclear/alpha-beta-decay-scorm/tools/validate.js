/* tools/validate.js: checks the activity without a browser. Must pass before
 * every commit.
 *
 *   node tools/validate.js
 *
 * - house rules: no em dashes, relative paths, the manifest lists every file,
 *   its own SCORM identifiers and save key, Submit answer on graded choices
 * - shared code: nuclides.js, nucleus.js, ptable.js, builder.js, util.js and
 *   scorm.js are identical in half-life-scorm (when it is there)
 * - scope (the teacher's): alpha and beta decay only, the beta particle written
 *   0 over -1 beta and the alpha particle 4 over 2 He; no gamma, positron,
 *   electron capture, strong or weak force, band of stability, binding energy
 * - the model: every element symbol and name agrees with the mole packages'
 *   table; every isotope's daughter agrees with a list of known decays typed
 *   again here; the lesson's chain runs from uranium-238 to lead-206
 * - the judge: the right answer to every equation the generator can make is
 *   right, and the usual slips each get their own message
 * - the sets: 400 seeds give 10 equations of the planned kinds, never a lesson
 *   or question isotope, never a repeated parent, starting with a daughter;
 *   3 counts; 4 questions per checkpoint with the core ones, distinct choices,
 *   a message for every wrong choice and a picture for every question
 */
const fs = require('fs');
const path = require('path');
const { load, scripts, SRC } = require('./load');

const ROOT = path.join(__dirname, '..');
const errors = [];
const fail = (m) => errors.push(m);
const A = load();
const { Nuc, Gen, Builder, App } = A;

/* ------------------------------------------------------------ house rules */
function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) return e.name === 'dist' || e.name === 'node_modules' ? [] : walk(p);
    return [p];
  });
}
const textFiles = walk(ROOT).filter((f) => /\.(js|html|css|xml|md|sh)$/.test(f));
textFiles.forEach((f) => { if (fs.readFileSync(f, 'utf8').indexOf(String.fromCharCode(0x2014)) >= 0) fail('em dash in ' + path.relative(ROOT, f)); });
const srcFiles = walk(SRC).filter((f) => /\.(js|html|css)$/.test(f));
const srcText = srcFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
[/strong force/i, /weak force/i, /band of stability/i, /binding energy/i, /gamma/i, /positron/i, /electron capture/i, /spontaneous/i,
 /⁰₋₁e/, /neutron[- ]to[- ]proton ratio/i].forEach((re) => {
  srcFiles.forEach((f) => {
    const lines = fs.readFileSync(f, 'utf8').split('\n');
    lines.forEach((ln, i) => {
      /* comments may name what is left out; student text may not */
      if (re.test(ln) && !/^\s*(\/\*|\*|\/\/)/.test(ln)) fail('banned word or notation ' + re + ' in ' + path.relative(ROOT, f) + ':' + (i + 1));
    });
  });
});
(srcText.match(/⁰₋₁./g) || []).forEach((m) => { if (m !== '⁰₋₁β') fail('the beta particle must be written ⁰₋₁β, found ' + m); });
(srcText.match(/⁴₂./g) || []).forEach((m) => { if (m !== '⁴₂H' && m !== '⁴₂α') fail('the alpha particle must be written ⁴₂He or ⁴₂α, found ' + m); });
const html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
if (/(src|href)="\//.test(html)) fail('index.html has an absolute path');
const manifest = fs.readFileSync(path.join(SRC, 'imsmanifest.xml'), 'utf8');
scripts().forEach((f) => { if (manifest.indexOf('href="' + f + '"') < 0) fail('manifest is missing ' + f); });
if (manifest.indexOf('href="css/styles.css"') < 0) fail('manifest is missing css/styles.css');
(manifest.match(/file href="([^"]+)"/g) || []).forEach((m) => {
  const f = m.slice(11, -1);
  if (!fs.existsSync(path.join(SRC, f))) fail('manifest lists a missing file ' + f);
});
if (!/identifier="NUCDECAY_MANIFEST"/.test(manifest) || /masteryscore/.test(manifest.replace(/<!--[\s\S]*?-->/g, ''))) fail('manifest: own identifiers, no masteryscore');
/* the save key and the SCORM ids are this package's alone */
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
const myStore = A.CONFIG.store;
allFiles(REPO, 'config.js').forEach((f) => {
  if (path.resolve(f) === path.resolve(path.join(SRC, 'js', 'config.js'))) return;
  if (fs.readFileSync(f, 'utf8').indexOf("'" + myStore + "'") >= 0) fail('save key ' + myStore + ' is also used by ' + path.relative(REPO, f));
});
allFiles(REPO, 'imsmanifest.xml').forEach((f) => {
  if (path.resolve(f) === path.resolve(path.join(SRC, 'imsmanifest.xml'))) return;
  if (fs.readFileSync(f, 'utf8').indexOf('NUCDECAY_') >= 0) fail('SCORM identifiers NUCDECAY_ are also used by ' + path.relative(REPO, f));
});
/* graded choices are selected, then submitted */
const stepsSrc = fs.readFileSync(path.join(SRC, 'js', 'steps.js'), 'utf8');
if (!/class: 'primary submit-answer'/.test(stepsSrc) || !/'aria-pressed'/.test(stepsSrc)) fail('graded questions need Submit answer and aria-pressed choices');

/* ----------------------------------------------------------- shared code */
const SHARED = ['nuclides.js', 'nucleus.js', 'ptable.js', 'builder.js', 'util.js', 'scorm.js'];
const SIB = path.join(ROOT, '..', 'half-life-scorm', 'src', 'js');
if (fs.existsSync(SIB)) {
  SHARED.forEach((f) => {
    const a = fs.readFileSync(path.join(SRC, 'js', f), 'utf8'), b = path.join(SIB, f);
    if (!fs.existsSync(b) || fs.readFileSync(b, 'utf8') !== a) fail('shared file ' + f + ' differs from half-life-scorm');
  });
}

/* -------------------------------------------------------------- the model */
/* elements: the same symbols and names as the mole packages' table */
const molesEl = path.join(REPO, 'chemistry', 'moles', 'mole-conversions-scorm', 'src', 'js', 'elements.js');
if (fs.existsSync(molesEl)) {
  const rows = fs.readFileSync(molesEl, 'utf8').match(/\['([A-Z][a-z]?)', (\d+), '([a-z]+)'/g) || [];
  if (rows.length < 50) fail('could not read the mole packages\' element table');
  rows.forEach((r) => {
    const m = r.match(/\['([A-Z][a-z]?)', (\d+), '([a-z]+)'/);
    const e = Nuc.el(+m[2]);
    if (!e || e.sym !== m[1] || e.name !== m[3]) fail('element ' + m[2] + ' is ' + m[1] + ' ' + m[3] + ' in the mole packages, ' + (e ? e.sym + ' ' + e.name : 'missing') + ' here');
  });
}
if (Nuc.EL.length !== 119) fail('the periodic table should hold elements 1 to 118');
const places = {};
for (let z = 1; z <= 118; z++) {
  const p = Nuc.place(z), k = p.row + ':' + p.col;
  if (places[k]) fail('elements ' + places[k] + ' and ' + z + ' share a place in the table');
  places[k] = z;
  if (p.col < 1 || p.col > 18 || p.row < 1 || p.row > 10 || p.row === 8) fail('element ' + z + ' is off the table');
}
[[26, 4, 8], [57, 6, 3], [58, 9, 4], [71, 9, 17], [72, 6, 4], [89, 7, 3], [92, 10, 6], [118, 7, 18]].forEach(([z, r, c]) => {
  const p = Nuc.place(z);
  if (p.row !== r || p.col !== c) fail('element ' + z + ' should sit at row ' + r + ', column ' + c);
});

/* every decay, typed again from the chart of the nuclides */
const KNOWN = {
  'H-3': 'He-3', 'C-14': 'N-14', 'Na-24': 'Mg-24', 'P-32': 'S-32', 'S-35': 'Cl-35', 'Ca-45': 'Sc-45', 'Fe-59': 'Co-59', 'Co-60': 'Ni-60',
  'Ni-63': 'Cu-63', 'Kr-85': 'Rb-85', 'Rb-87': 'Sr-87', 'Sr-89': 'Y-89', 'Sr-90': 'Y-90', 'Y-90': 'Zr-90', 'Tc-99': 'Ru-99', 'I-131': 'Xe-131',
  'Xe-133': 'Cs-133', 'Cs-137': 'Ba-137', 'Pm-147': 'Sm-147', 'Au-198': 'Hg-198', 'Tl-208': 'Pb-208', 'Pb-210': 'Bi-210', 'Pb-212': 'Bi-212',
  'Pb-214': 'Bi-214', 'Bi-210': 'Po-210', 'Bi-214': 'Po-214', 'Ra-228': 'Ac-228', 'Ac-228': 'Th-228', 'Th-234': 'Pa-234', 'Pa-234': 'U-234',
  'U-239': 'Np-239', 'Np-239': 'Pu-239', 'Sm-147': 'Nd-143', 'Nd-144': 'Ce-140', 'Gd-152': 'Sm-148', 'Bi-209': 'Tl-205', 'Po-210': 'Pb-206',
  'Po-212': 'Pb-208', 'Po-214': 'Pb-210', 'Po-216': 'Pb-212', 'Po-218': 'Pb-214', 'Rn-220': 'Po-216', 'Rn-222': 'Po-218', 'Ra-223': 'Rn-219',
  'Ra-224': 'Rn-220', 'Ra-226': 'Rn-222', 'Th-228': 'Ra-224', 'Th-230': 'Ra-226', 'Th-232': 'Ra-228', 'U-234': 'Th-230', 'U-235': 'Th-231',
  'U-238': 'Th-234', 'Np-237': 'Pa-233', 'Pu-238': 'U-234', 'Pu-239': 'U-235', 'Am-241': 'Np-237', 'Cm-242': 'Pu-238', 'Cm-244': 'Pu-240',
  'Cf-252': 'Cm-248'
};
const UNITS = { us: 1e-6, s: 1, min: 60, h: 3600, d: 86400, y: 31557600 };
Nuc.LIST.forEach((n) => {
  if (!KNOWN[n.key]) fail(n.key + ' is not in the validator\'s list of known decays');
  else if (Nuc.daughter(n).key !== KNOWN[n.key]) fail(n.key + ' gives ' + Nuc.daughter(n).key + ', but it decays to ' + KNOWN[n.key]);
  if (n.mode !== 'a' && n.mode !== 'b') fail(n.key + ' has an unknown mode');
  if (n.Z !== Nuc.zOf(n.sym) || n.N !== n.A - n.Z || n.N < 0) fail(n.key + ': bad counts');
  if (n.hl != null && (!(+n.hl > 0) || !UNITS[n.unit])) fail(n.key + ': half-life ' + n.hl + ' ' + n.unit + ' is not a number with a unit');
  if (n.use && /[A-Z]/.test(n.use.charAt(0))) fail(n.key + ': a use is written as a phrase in lower case');
});
if (Object.keys(KNOWN).length !== Nuc.LIST.length) fail('the validator lists decays that the model does not have');
const pa = Nuc.PARTICLE;
if (pa.a.A !== 4 || pa.a.Z !== 2 || pa.a.sym !== 'He' || pa.b.A !== 0 || pa.b.Z !== -1 || pa.b.sym !== 'β') fail('the particles must be 4 over 2 He and 0 over -1 beta');
if (Nuc.text(4, 2, 'He') !== '⁴₂He' || Nuc.ptext('b') !== '⁰₋₁β') fail('plain-text symbols are wrong');

/* -------------------------------------------------------------- the lesson */
const L = Gen.LESSON;
const lessonKeys = [L.alphaWatch, L.betaWatch].concat(L.alphaBuild, L.betaBuild, L.which, L.chain, L.chainRest, L.backwards.map((b) => b.parent));
lessonKeys.forEach((k) => { if (!Nuc.get(k)) fail('lesson isotope ' + k + ' is not in the model'); });
if (Nuc.get(L.alphaWatch).mode !== 'a' || Nuc.get(L.betaWatch).mode !== 'b') fail('the watch steps need an alpha and a beta emitter');
L.alphaBuild.forEach((k) => { if (Nuc.get(k).mode !== 'a') fail(k + ' in the alpha builds is not an alpha emitter'); });
L.betaBuild.forEach((k) => { if (Nuc.get(k).mode !== 'b') fail(k + ' in the beta builds is not a beta emitter'); });
L.backwards.forEach((b) => { if (Nuc.get(b.parent).mode !== b.mode) fail('backwards card ' + b.parent + ' has the wrong mode'); });
const ch = L.chain.concat(L.chainRest);
if (ch[0] !== 'U-238') fail('the chain starts at uranium-238');
for (let i = 1; i < ch.length; i++) if (Nuc.daughter(Nuc.get(ch[i - 1])).key !== ch[i]) fail('the chain breaks between ' + ch[i - 1] + ' and ' + ch[i]);
if (Nuc.daughter(Nuc.get(ch[ch.length - 1])).key !== 'Pb-206') fail('the chain must end at lead-206');
const modes = ch.map((k) => Nuc.get(k).mode);
if (modes.filter((m) => m === 'a').length !== 8 || modes.filter((m) => m === 'b').length !== 6) fail('uranium-238 to lead-206 is 8 alpha and 6 beta decays');
if (Nuc.daughter(Nuc.get(L.chain[L.chain.length - 1])).key !== 'Rn-222') fail('the student\'s six links end at radon-222');
if (!['a', 'b'].every((m) => L.which.some((k) => Nuc.get(k).mode === m))) fail('Alpha or beta? needs both kinds');
L.review.forEach((c) => { if (c.A - c.Z < 0 || c.Z - c.q < 0) fail('review card with impossible counts'); });
L.identity.forEach((c) => { if (!Nuc.symOf(c.p)) fail('identity card with no element'); });
App.BUILD_A.concat(App.BUILD_B, App.BACK).forEach((p) => {
  const q = Builder.parts(p), w = q.want;
  if (!Builder.judge(p, { A: String(w.A), Z: String(w.Z), S: w.sym }).all) fail('lesson equation ' + Builder.text(p) + ': the right answer is not judged right');
});
if (!App.BUILD_A[0].worked || !App.BUILD_B[0].worked || !(App.BUILD_A[1].given || []).length) fail('the builds must start worked, then faded');

/* ------------------------------------------------------------- the judge */
function slipsFor(p) {
  const q = Builder.parts(p), P = q.P, w = q.want;
  const out = [];
  if (p.unknown === 'd' && p.mode === 'a') {
    out.push([{ A: P.A - 2, Z: P.Z - 4, S: Nuc.symOf(P.Z - 4) }, /swapped/]);
    out.push([{ A: P.A - 4, Z: P.Z - 4, S: Nuc.symOf(P.Z - 4) }, /bottom number of ⁴₂He is 2/]);
  }
  if (p.unknown === 'd' && p.mode === 'b') {
    out.push([{ A: P.A, Z: P.Z - 1, S: Nuc.symOf(P.Z - 1) }, /UP by one/]);
    out.push([{ A: P.A - 1, Z: P.Z + 1, S: w.sym }, /does not change/]);
  }
  if (p.unknown === 'd') out.push([{ A: w.A, Z: w.Z, S: P.sym }, /parent's symbol/]);
  if (p.unknown === 'p') out.push([{ A: q.D.A - q.X.A, Z: q.D.Z - q.X.Z, S: Nuc.symOf(q.D.Z - q.X.Z) || 'H' }, /backwards, add/]);
  if (p.unknown === 'x' && p.mode === 'b') out.push([{ A: 4, Z: 2, S: 'He' }, /already match/]);
  if (p.unknown === 'x' && p.mode === 'a') out.push([{ A: 0, Z: -1, S: 'β' }, /went down by 4/]);
  return out;
}
['a', 'b'].forEach((m) => Gen.pool(m).forEach((key) => ['d', 'p', 'x'].forEach((u) => {
  const p = { parent: key, mode: m, unknown: u };
  const w = Builder.parts(p).want;
  const j = Builder.judge(p, { A: String(w.A), Z: String(w.Z), S: w.sym });
  if (!j.all) fail(key + ' ' + u + ': the right answer is not judged right');
  if (u !== 'x' && (w.Z < 1 || w.Z > 118 || !w.sym)) fail(key + ': the answer is not an element');
  slipsFor(p).forEach(([raw, re]) => {
    const r = Builder.judge(p, { A: String(raw.A), Z: String(raw.Z), S: raw.S });
    if (r.all) fail(key + ' ' + u + ': a slip was judged right');
    else if (!re.test(r.msg)) fail(key + ' ' + u + ': slip ' + JSON.stringify(raw) + ' gets "' + r.msg + '", expected ' + re);
  });
  /* the symbol counts when it is the element of the atomic number typed */
  if (u === 'd') {
    const r = Builder.judge(p, { A: String(w.A), Z: String(w.Z + 1), S: Nuc.symOf(w.Z + 1) });
    if (!r.ok.A || r.ok.Z || !r.ok.S) fail(key + ': a wrong atomic number should cost only the atomic number');
  }
})));
/* an empty box is not an answer; a decimal mass number is a named slip */
{
  const p = { parent: Gen.pool('a')[0], mode: 'a', unknown: 'd' };
  const r = Builder.judge(p, { A: '238.03', Z: '90', S: 'Th' });
  if (r.all || !/whole numbers/.test(r.msg)) fail('a decimal mass number should be named');
}

/* ----------------------------------------------------------------- the sets */
const no = Gen.lessonKeys();
Gen.QUIZ_USES.forEach((k) => { no[k] = 1; if (!Nuc.get(k)) fail('question isotope ' + k + ' is not in the model'); });
const want = { 'd:a': 2, 'd:b': 2, 'p:a': 1, 'p:b': 1 };
for (let seed = 1; seed <= 400; seed++) {
  const set = Gen.set(seed);
  if (set.length !== Gen.COUNT) { fail('seed ' + seed + ': ' + set.length + ' equations'); continue; }
  const count = {};
  set.forEach((p) => { const k = p.unknown + ':' + p.mode; count[k] = (count[k] || 0) + 1; });
  Object.keys(want).forEach((k) => { if (count[k] !== want[k]) fail('seed ' + seed + ': ' + (count[k] || 0) + ' of kind ' + k); });
  if ((count['x:a'] || 0) + (count['x:b'] || 0) !== 1) fail('seed ' + seed + ': one missing particle');
  if (set[0].unknown !== 'd') fail('seed ' + seed + ': starts with a backwards or missing-particle equation');
  const parents = set.map((p) => p.parent);
  if (new Set(parents).size !== parents.length) fail('seed ' + seed + ': a parent is repeated');
  parents.forEach((k) => { if (no[k]) fail('seed ' + seed + ': ' + k + ' is used in the lesson or the questions'); });
  set.forEach((p) => { if (Nuc.get(p.parent).mode !== p.mode) fail('seed ' + seed + ': ' + p.parent + ' does not decay by ' + p.mode); });
  const f = set.filter((p) => p.follow);
  if (f.length) fail('seed ' + seed + ': no count questions after the equations (the teacher cut the graded part to 15 questions)');
  if (new Set(set.map((p) => p.id)).size !== set.length) fail('seed ' + seed + ': ids repeat');
  ['A', 'F'].forEach((w) => {
    const qs = Gen.quiz(seed, w);
    if (qs.length !== Gen.QUIZ) fail('seed ' + seed + ' quiz ' + w + ': ' + qs.length + ' questions');
    const pool = w === 'A' ? Gen.poolA() : Gen.poolF();
    pool.core.forEach((c) => { if (!qs.some((q) => q.id === c.id)) fail('seed ' + seed + ' quiz ' + w + ': core ' + c.id + ' missing'); });
    if (new Set(qs.map((q) => q.id)).size !== qs.length) fail('seed ' + seed + ' quiz ' + w + ': a question repeats');
  });
}
/* every question: distinct choices, a message for each wrong one, a picture */
[Gen.poolA(), Gen.poolF()].forEach((pool) => pool.core.concat(pool.more).forEach((q) => {
  if (q.choices.length !== 4 || new Set(q.choices).size !== 4) fail(q.id + ': needs 4 distinct choices');
  q.wrong.forEach((m, i) => { if ((i === q.right) !== (m == null)) fail(q.id + ': every wrong choice needs its own message'); });
  if (!q.fig) fail(q.id + ': every question draws what it names');
  if (q.pics && q.fig.sym && !q.fig.bare) fail(q.id + ': the question picture must not draw the answer picture');
  if (!q.why) fail(q.id + ': no explanation');
}));
/* the right answers, worked again */
{
  const F = Gen.poolF(), A2 = Gen.poolA();
  const byId = {};
  A2.core.concat(A2.more, F.core, F.more).forEach((q) => { byId[q.id] = q; });
  const t = (o) => Nuc.text(o.A, o.Z, o.sym || Nuc.symOf(o.Z));
  const chk = (id, ans) => { if (byId[id] && byId[id].choices[byId[id].right] !== ans) fail(id + ': the right choice should be ' + ans); };
  chk('a-alpha', t({ A: 223 - 4, Z: 88 - 2 }));
  chk('a-beta', t({ A: 210, Z: 82 + 1 }));
  chk('f-chain', t({ A: 228, Z: 90 }));
  chk('f-neutrons', String(235 - 92));
  chk('f-ion', '18');
  chk('f-picture-symbol', t({ A: 11, Z: 5 }));
  chk('f-backwards', t({ A: 212, Z: 84 }));
  chk('f-series', '6 alpha and 4 beta');
}
/* the decay count: U-238 to Rn-222 is 4 alpha and 2 beta, and the formula agrees with the chain itself */
{
  const c = A.Steps.seriesCount(Nuc.get('U-238'), Nuc.daughter(Nuc.get(L.chain[L.chain.length - 1])));
  const modes = L.chain.map((k) => Nuc.get(k).mode);
  if (c.a !== modes.filter((m) => m === 'a').length || c.b !== modes.filter((m) => m === 'b').length) fail('the decay count does not match the chain');
  if (!Gen.poolF().core.some((q) => q.id === 'f-series')) fail('the decay-series question must be core');
}
/* the alpha particle may be written ⁴₂α */
{
  const p = { parent: Gen.pool('a')[0], mode: 'a', unknown: 'x' };
  if (!Builder.judge(p, { A: '4', Z: '2', S: Nuc.normSym('α', true) }).all || !Builder.judge(p, { A: '4', Z: '2', S: 'He' }).all) fail('⁴₂α and ⁴₂He must both count');
}

/* a missing particle is never named on screen before it is answered */
if (!/prob\.unknown === 'x' \? 'particle'/.test(fs.readFileSync(path.join(SRC, 'js', 'builder.js'), 'utf8'))) fail('the label under a missing particle must not name it');

/* ------------------------------------------------------------------ steps */
const ids = App.STEPS.map((s) => s.id);
if (ids.indexOf('chain') >= 0) fail('the uranium chain step was removed at the teacher\'s request');
if (Gen.COUNT + 2 * Gen.QUIZ !== 15) fail('15 graded questions in all: checkpoint 1, the graded questions and the equations');
if (new Set(ids).size !== ids.length) fail('step ids repeat');
if (App.STEPS[App.STEPS.length - 1].kind !== 'results') fail('the last step is the results');

if (errors.length) {
  console.log(errors.length + ' problem(s):\n  ' + errors.slice(0, 60).join('\n  '));
  process.exit(1);
}
console.log('OK: ' + Nuc.LIST.length + ' isotopes, ' + Gen.pool('a').length + ' alpha and ' + Gen.pool('b').length + ' beta parents for the graded set, 400 seeds, ' +
  (Gen.poolA().core.length + Gen.poolA().more.length) + ' + ' + (Gen.poolF().core.length + Gen.poolF().more.length) + ' questions, SCHEMA ' + App.SCHEMA + '.');
