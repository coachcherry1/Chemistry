/* tools/validate.js: checks the activity without a browser. Must pass before
 * every commit.
 *
 * - house rules: no em dashes, relative paths, manifest, own ids and save key
 * - scope (the teacher's): shell and subshell are the words (energy level and
 *   sublevel named only where they are defined), 4s before 3d, no exceptions,
 *   no f subshells, no photoelectron spectra, no diagonal-arrow diagram
 * - the model: every configuration against a list typed again here, and every
 *   atom of periods 1 to 5 against its place on the periodic table
 * - the judge: every right form is right, 3d before 4s is sent back uncounted,
 *   every named slip gets its own message
 * - the sets: 1000 seeds of 10, one of each type, no neighbours alike, no atom
 *   twice, nothing from the lesson; four distinct parallel choices, one right,
 *   feedback for each wrong one; a picture in every question
 */
const fs = require('fs');
const path = require('path');
const { load, scripts, SRC } = require('./load');
const ROOT = path.join(__dirname, '..');
const errors = [];
const fail = (m) => errors.push(m);
const { El, EC, Gen, Ask, Ptable, Steps, App, Diagram, Clouds, CONFIG, UI } = load();

/* ---- house rules */
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'dist' ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]));
walk(ROOT).filter((f) => /\.(js|html|css|xml|md|sh)$/.test(f)).forEach((f) => { if (fs.readFileSync(f, 'utf8').includes(String.fromCharCode(0x2014))) fail('em dash in ' + path.relative(ROOT, f)); });
const html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
if (/(src|href)="\//.test(html)) fail('absolute path in index.html');
const manifest = fs.readFileSync(path.join(SRC, 'imsmanifest.xml'), 'utf8');
scripts().concat('css/styles.css').forEach((f) => { if (!manifest.includes('href="' + f + '"')) fail('manifest is missing ' + f); });
(manifest.match(/file href="([^"]+)"/g) || []).forEach((m) => { if (!fs.existsSync(path.join(SRC, m.slice(11, -1)))) fail('manifest lists a missing file: ' + m); });
if (!/identifier="ECONFIG_MANIFEST"/.test(manifest) || /<adlcp:masteryscore/.test(manifest)) fail('manifest ids or masteryscore');
const REPO = path.join(ROOT, '..', '..', '..');
const others = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.name === 'node_modules' || e.name === '.git' ? [] : e.isDirectory() ? others(path.join(d, e.name)) : /^(config\.js|scorm\.js|imsmanifest\.xml)$/.test(e.name) ? [path.join(d, e.name)] : []));
['chemistry', 'ap-chemistry', 'organic-chemistry'].forEach((c) => others(path.join(REPO, c)).forEach((f) => {
  if (f.startsWith(ROOT)) return;
  const t = fs.readFileSync(f, 'utf8');
  if (t.includes(CONFIG.store) || t.includes('ECONFIG_')) fail('save key or SCORM id also used in ' + f);
}));
['util.js', 'scorm.js'].forEach((f) => {
  const o = path.join(REPO, 'chemistry/nuclear/alpha-beta-decay-scorm/src/js', f);
  if (fs.existsSync(o) && fs.readFileSync(o, 'utf8') !== fs.readFileSync(path.join(SRC, 'js', f), 'utf8')) fail(f + ' differs from the nuclear packages');
});

/* ---- words */
const noComments = walk(SRC).filter((f) => /\.(js|html)$/.test(f)).map((f) => [f, fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')]);
[/spontaneous/i, /photoelectron/i, /quantum number/i, /diagonal/i, /\bexceptions?\b/, /\b4f\b/, /aufbau/i, /energy subshell/i].forEach((re) => noComments.forEach(([f, t]) => { if (re.test(t)) fail('banned wording ' + re + ' in ' + path.basename(f)); }));
noComments.forEach(([f, t]) => (t.match(/.{0,20}(energy level|sublevel).{0,10}/gi) || []).forEach((m) => { if (!/also called/i.test(m)) fail('say shell or subshell: "' + m + '" in ' + path.basename(f)); }));

/* ---- the model: typed again */
const KNOWN = {
  C: '1s2 2s2 2p2', N: '1s2 2s2 2p3', O: '1s2 2s2 2p4', F: '1s2 2s2 2p5', Mg: '1s2 2s2 2p6 3s2', Al: '1s2 2s2 2p6 3s2 3p1', Si: '1s2 2s2 2p6 3s2 3p2',
  P: '1s2 2s2 2p6 3s2 3p3', S: '1s2 2s2 2p6 3s2 3p4', Cl: '1s2 2s2 2p6 3s2 3p5', K: '1s2 2s2 2p6 3s2 3p6 4s1', Ca: '1s2 2s2 2p6 3s2 3p6 4s2',
  Ti: '[Ar] 4s2 3d2', V: '[Ar] 4s2 3d3', Mn: '[Ar] 4s2 3d5', Fe: '[Ar] 4s2 3d6', Co: '[Ar] 4s2 3d7', Ni: '[Ar] 4s2 3d8', Zn: '[Ar] 4s2 3d10',
  Ga: '[Ar] 4s2 3d10 4p1', Ge: '[Ar] 4s2 3d10 4p2', As: '[Ar] 4s2 3d10 4p3', Se: '[Ar] 4s2 3d10 4p4', Br: '[Ar] 4s2 3d10 4p5', Kr: '[Ar] 4s2 3d10 4p6',
  Sr: '[Kr] 5s2', Zr: '[Kr] 5s2 4d2', Tc: '[Kr] 5s2 4d5', Cd: '[Kr] 5s2 4d10', In: '[Kr] 5s2 4d10 5p1', Sn: '[Kr] 5s2 4d10 5p2', Sb: '[Kr] 5s2 4d10 5p3', Te: '[Kr] 5s2 4d10 5p4', I: '[Kr] 5s2 4d10 5p5',
  'Ti+2': '[Ar] 3d2', 'V+2': '[Ar] 3d3', 'V+3': '[Ar] 3d2', 'Mn+2': '[Ar] 3d5', 'Fe+2': '[Ar] 3d6', 'Fe+3': '[Ar] 3d5', 'Co+2': '[Ar] 3d7', 'Co+3': '[Ar] 3d6', 'Ni+2': '[Ar] 3d8', 'Zn+2': '[Ar] 3d10', 'Cd+2': '[Kr] 4d10',
  'Ga+3': '[Ar] 3d10', 'In+3': '[Kr] 4d10',
  'Na+1': '1s2 2s2 2p6', 'Mg+2': '1s2 2s2 2p6', 'Al+3': '1s2 2s2 2p6', 'N-3': '1s2 2s2 2p6', 'O-2': '1s2 2s2 2p6', 'F-1': '1s2 2s2 2p6',
  'K+1': '1s2 2s2 2p6 3s2 3p6', 'Ca+2': '1s2 2s2 2p6 3s2 3p6', 'Cl-1': '1s2 2s2 2p6 3s2 3p6', 'S-2': '1s2 2s2 2p6 3s2 3p6',
  'Rb+1': '[Ar] 4s2 3d10 4p6', 'Se-2': '[Ar] 4s2 3d10 4p6', 'Br-1': '[Ar] 4s2 3d10 4p6', 'Te-2': '[Kr] 5s2 4d10 5p6', 'I-1': '[Kr] 5s2 4d10 5p6'
};
const key = (sp) => El.get(sp.Z).sym + (sp.q ? (sp.q > 0 ? '+' : '') + sp.q : '');
Object.keys(KNOWN).forEach((k) => {
  const m = /^([A-Za-z]+)([+-]\d)?$/.exec(k), sp = { Z: El.Z(m[1]), q: +(m[2] || 0) }, p = EC.parse(KNOWN[k]);
  if (p.rest || !EC.same(p.counts, EC.counts(sp))) fail(k + ': the model gives ' + EC.text(EC.counts(sp)));
  if (EC.total(EC.counts(sp)) !== sp.Z - sp.q) fail(k + ': electron total');
});
const poolSp = Object.values(Gen.POOL).flat().map((x) => (typeof x === 'number' ? { Z: x, q: 0 } : x)).concat(Gen.LESSON.ions, [Gen.LESSON.words, ...Gen.LESSON.read].map((Z) => ({ Z, q: 0 })));
poolSp.forEach((sp) => {
  if (!KNOWN[key(sp)]) fail(key(sp) + ' is used but not in the list typed again');
  if (EC.EXCEPTIONS.includes(sp.Z)) fail(key(sp) + ' is an exception');
});
/* the last subshell filled is the one of the atom's place on the table */
for (let Z = 1; Z <= 54; Z++) {
  const pl = El.place(Z), b = El.block(Z), c = EC.fill(Z), last = EC.inOrder(c).pop();
  if (last !== (b === 'd' ? pl.row - 1 : pl.row) + b) fail('Z ' + Z + ': ends in ' + last);
  const run = Ptable.run(last);
  if (run[c[last] - 1] !== Z || run.length !== EC.cap(last)) fail('Z ' + Z + ': not at place ' + c[last] + ' of the ' + last + ' run');
}
if (EC.text(EC.fill(26)).indexOf('4s² 3d⁶') < 0) fail('4s must be written before 3d');
/* Hund: electrons spread out before they pair */
[[4, [2, 1, 1]], [3, [1, 1, 1]], [2, [1, 1, 0]], [6, [2, 2, 2]]].forEach(([k, w]) => { if (w.some((v, i) => Diagram.inBox('p', k, i) !== v)) fail('p' + k + ' boxes'); });

/* ---- the clouds: average distance from the nucleus against the exact hydrogen values (3n2 - l(l+1))/2 */
Object.keys(Clouds.R).forEach((s) => {
  const n = +s[0], l = 'spd'.indexOf(s[1]), exact = (3 * n * n - l * (l + 1)) / 2;
  for (let i = 0; i < Diagram.N[s[1]]; i++) {
    const a = Clouds.sample(s, i, 20000); let t = 0, c = [0, 0, 0], inside = 0;
    for (let k = 0; k < a.length; k += 3) { const d = Math.hypot(a[k], a[k + 1], a[k + 2]); t += d; if (d < Clouds.REACH) inside++; for (let j = 0; j < 3; j++) c[j] += a[k + j] / 20000; }
    if (Math.abs(t / 20000 / exact - 1) > 0.02) fail(s + ' cloud: average distance ' + (t / 20000).toFixed(2) + ', should be ' + exact);
    if (c.some((x) => Math.abs(x) > 0.25)) fail(s + ' cloud is off centre');
    let in90 = 0; for (let k = 0; k < a.length; k += 3) if (Clouds.inside(s, i, a[k], a[k + 1], a[k + 2])) in90++;
    if (Math.abs(in90 / 20000 - 0.9) > 0.012) fail(s + ' boundary holds ' + in90 / 200 + '% of the dots, not 90%');
    if (i === 0 && s === '1s') { const L = Array.from({ length: 21 }, (_, k) => Clouds.light((k - 10) / 12, 0.3)); if (!L.every((x) => x > 0.5 && x < 1.6)) fail('the light map is broken'); }
    if (inside / 20000 < 0.94) fail(s + ' cloud leaves its picture: ' + inside / 200 + '% inside');
  }
});

/* ---- the judge */
const sp = (k) => { const m = /^([A-Za-z]+)([+-]\d)?$/.exec(k); return { Z: El.Z(m[1]), q: +(m[2] || 0) }; };
poolSp.forEach((s) => {
  const c = EC.counts(s), full = EC.text(c), nob = EC.noble(c);
  const plain = (t) => t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d));
  [full, plain(full), plain(full).replace(/ /g, ''), plain(full).toUpperCase()].forEach((t) => { if (!EC.judge(s, t, 'full').ok) fail(key(s) + ' refused: ' + t + ' (' + EC.judge(s, t, 'full').msg + ')'); });
  [nob, plain(nob), plain(nob).replace(/ /g, '').toLowerCase()].forEach((t) => ['full', 'noble', 'any'].forEach((f) => { if (EC.coreOf(c) && !EC.judge(s, t, f).ok) fail(key(s) + ' refused: ' + t + ' as ' + f); }));
});
const J = (k, t, form, note, re) => { const r = EC.judge(sp(k), t, form); if (r.ok || !!r.note !== note || !re.test(r.msg)) fail('judge ' + k + ' "' + t + '": ' + JSON.stringify(r)); };
J('Mn', '[Ar] 3d5 4s2', 'any', true, /4s comes before 3d/);
J('Br', '[Ar] 3d10 4s2 4p5', 'noble', true, /4s comes before 3d/);
J('Br', '1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p5', 'noble', true, /noble gas form/);
J('Br', '[Ne] 3s2 3p6 4s2 3d10 4p5', 'noble', true, /closest noble gas/);
J('K+1', '[Ar]', 'full', true, /write them out/);
J('C', '', 'full', true, /Type a configuration/);
J('C', '1s2 2s2 2p', 'full', true, /not finished/);
J('C', '1s2 2s2 2px', 'full', true, /not finished/);
J('Br', '[Ar] 4s2 4d10 4p5', 'noble', false, /one less than the row: row 4 is 3d/);
J('I', '[Kr] 5s2 5d10 5p5', 'noble', false, /row 5 is 4d/);
J('Br', '[Ar] 4s2 4p5', 'noble', false, /3d is missing/);
J('Ga', '1s2 2s1', 'noble', false, /2s is not full/);
J('Br', '[Kr] 4s2 3d10 4p5', 'noble', false, /already includes 4s/);
J('Co+2', '[Ar] 4s2 3d5', 'any', false, /4s before 3d/);
J('Co+2', '[Ar] 4s2 3d7', 'any', false, /neutral atom/);
J('Co+2', '[Ar] 4s2 3d9', 'any', false, /wrong way/);
J('O-2', '1s2 2s2 2p2', 'full', false, /wrong way/);
J('Ca+2', '1s2 2s2 2p6 3s2 3p6 4s2', 'full', false, /neutral atom/);
J('Cl', '1s2 2s2 2p6 3s2 3p4', 'full', false, /placed 16 electrons/);
J('Cl', '1s2 2s2 2p8 3s2 3p3', 'full', false, /holds 6/);
J('Cl', '1s2 2s2 2p6 2d7', 'full', false, /no 2d/);
J('Cl', '1s2 2s2 2p6 3p7', 'full', false, /too many/);
J('Cl', '1s2 2s2 2p5 3s2 3p6', 'full', false, /2p is not full/);
J('Cl', '1s2 2p6 3s2 3p5', 'full', false, /2s is missing/);
/* what is typed is read as it grows, without spaces */
[['1s22s22p6', 10], ['1s22s22p63s23p64s23d104p5', 35], ['[Ar]4s23d10', 30], ['1s22', 2], ['1s22s', 2]].forEach(([t, n]) => { if (EC.total(EC.parse(t).counts) !== n) fail('parse ' + t); });

/* ---- the sets */
const taught = new Set(Gen.TAUGHT);
[Gen.LESSON.words, ...Gen.LESSON.read, ...Gen.LESSON.ions.map((x) => x.Z)].forEach((Z) => { if (!taught.has(Z)) fail('lesson element not in TAUGHT: ' + Z); });
const seen = {}, wordCount = (t) => t.length;
function checkQ(q, where) {
  if (!q.prompt || !q.why) fail(where + ': no prompt or explanation');
  if ((q.prompt.match(/\?/g) || []).length > 1) fail(where + ': more than one question');
  if (q.kind !== 'write' && !q.fig) fail(where + ': no picture');
  if (/undefined|NaN/.test(JSON.stringify(q) + Ask.answerText(q))) fail(where + ': undefined in the text');
  if (q.kind === 'choice') {
    const right = q.choices.filter((c) => c.ok);
    if (q.choices.length !== 4 || right.length !== 1 || new Set(q.choices.map((c) => c.t)).size !== 4) fail(where + ': choices ' + q.choices.map((c) => c.t));
    q.choices.forEach((c) => { if (!c.ok && !c.why) fail(where + ': no feedback for ' + c.t); });
    if (right[0] && q.choices.every((c) => c.ok || wordCount(c.t) < wordCount(right[0].t) - 6)) fail(where + ': the right answer stands out by length');
  }
  if (q.type === 'same') q.choices.forEach((c) => { const m = El.LIST.filter((e) => new RegExp('^' + e.sym + '[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]$').test(c.t))[0]; if (!m) fail(where + ': ' + c.t); });
  if (q.kind === 'table') for (let z = 1; z <= 86; z++) { if (z !== q.want && El.place(z) && !q.slip(z)) fail(where + ': no message'); }
  if (q.kind === 'number') for (let x = 0; x <= 60; x++) { if (x !== q.want && !q.slip(x)) fail(where + ': no message for ' + x); }
}
for (let seed = 1; seed <= 1000; seed++) {
  const s = Gen.set(seed), at = 'seed ' + seed;
  if (s.length !== 10 || new Set(s.map((q) => q.type)).size !== 10) fail(at + ': types');
  if (new Set(s.map((q) => q.spec.Z)).size !== 10) fail(at + ': an element twice');
  s.forEach((q, i) => { seen[q.id] = 1; checkQ(q, at + ' ' + q.id); if (taught.has(q.spec.Z)) fail(at + ': lesson element ' + q.id); if (i && q.group === s[i - 1].group) fail(at + ': neighbours alike'); });
  { const q = s.filter((x) => x.type === 'lose')[0], d = Object.keys(q.given.atom).filter((x) => x[1] === 'd').pop(), all = EC.inOrder(q.given.atom);
    if (all[all.length - 1] !== d || !q.choices.some((c) => c.t === d && !c.ok)) fail(at + ': the graded ion question does not have the d electrons last'); }
  if (s.some((q) => (q.type === 'lose' || q.type === 'valence') && !q.given)) fail(at + ': asked from the diagram, not the configuration');
  if (s.filter((q) => q.type === 'part')[0].partType === s.filter((q) => q.type === 'tap')[0].partType) fail(at + ': the same part twice');
  if (JSON.stringify(s.map((q) => q.id)) !== JSON.stringify(Gen.set(seed).map((q) => q.id))) fail(at + ': not repeatable');
  Gen.TYPES.forEach((t) => checkQ(Gen.practice(seed, [t.id], 0), 'practice ' + t.id + ' ' + seed));
}
Steps.READ_S.stages.concat(Steps.ION_S.stages).forEach((s) => { if (!s.text || !s.counts) fail('a worked stage has no words or picture'); });
Steps.READ().forEach((c) => { if (!c.name) fail('read card'); });

if (errors.length) { console.error(errors.slice(0, 40).join('\n') + '\n' + errors.length + ' problem(s)'); process.exit(1); }
console.log('OK: ' + poolSp.length + ' pool entries, 1000 sets, ' + Object.keys(seen).length + ' different graded questions.');
