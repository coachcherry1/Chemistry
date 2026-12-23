/* node tools/validate.js: content, tile and draw checks for both parts. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = path.join(__dirname, '..', 'src', 'js');
for (const f of ['data.js', 'chem.js', 'content.js', 'plan.js']) vm.runInThisContext(fs.readFileSync(path.join(src, f), 'utf8'), { filename: f });
const bad = new Set(), fail = (m) => bad.add(m);

/* house rule: no em dashes anywhere */
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
  const f = path.join(d, e.name);
  if (e.isDirectory()) { if (e.name !== 'dist') walk(f); } else if (fs.readFileSync(f, 'utf8').includes('\u2014')) fail('em dash in ' + e.name);
} })(path.join(__dirname, '..'));

/* every formula written in the lessons and mistakes means what it says */
const deU = (s) => s.replace(/[₀-₉]/g, (d) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(d));
const byF = {}, byN = {};
for (const c of Chem.all()) { byN[Chem.name(c)] = c; for (const f of Chem.accepted(c)) byF[f] = c; }
for (const [id, L] of Object.entries(CONTENT.LESSONS)) {
  L.steps.forEach((s, i) => { if (s.a.length < 2 || new Set(s.a).size !== s.a.length || !s.why) fail(id + ' step ' + (i + 1)); });
  if (L.show.split(/,\s+|\s+and\s+/).every((x) => Chem.EL[x])) continue;   /* a lesson about elements */
  for (const f of deU(L.show).split(/\s{2,}and\s{2,}/)) if (!byF[f] && !byN[f]) fail(id + ' shows unknown ' + f);
}
for (const p of [1, 2]) for (const m of CONTENT.MISTAKES[p]) {
  const c = byF[deU(m.f)];
  if (!c) { fail(m.id + ' unknown ' + m.f); continue; }
  if (Chem.rule(c) !== m.cat) fail(m.id + ' cat should be ' + Chem.rule(c));
  if (m.from ? Chem.name(c) !== m.from || m.fix !== m.f : Chem.name(c) !== m.fix) fail(m.id + ' fix is wrong');
  if ((m.from ? Chem.checkFormula(c, deU(m.said)) : Chem.checkName(c, m.said)).ok) fail(m.id + ' mistake is actually right');
  if (new Set(m.a).size !== 4) fail(m.id + ' needs four options');
}

/* main group charges must be the ones the table position gives */
const fromGroup = { 1: 1, 2: 2, 13: 3, 15: 3, 16: 2, 17: 1 };
for (const p of [1, 2]) {
  for (const t of CONTENT.PARTS[p].cats) { const c = Chem.CAT[t]; if (fromGroup[c.group] && !c.tm && c.charges.join() !== String(fromGroup[c.group])) fail(t + ' charge is not its group charge'); }
  for (const t of CONTENT.PARTS[p].anions) { const a = Chem.AN[t]; if (!a.poly && a.charge !== fromGroup[a.group]) fail(t + ' charge is not its group charge'); }
}

/* the builders can always reach the right answer */
function reach(part, c, dir, rand) {
  const w = part + ' ' + dir + ' ' + Chem.formula(c);
  if (dir === 'n') {
    const r = Plan.nameRows(part, c, rand);
    const need = c.kind === 'acid' ? { pre: c.type === 'bin' ? 'hydro' : 'none', root: c.root, end: c.type === 'ous' ? 'ous' : 'ic' }
      : c.kind === 'cov' ? { p1: c.x > 1 ? Chem.PREFIXES[c.x] : 'none', first: Chem.EL[c.e1], p2: Chem.PREFIXES[c.y], second: Chem.AN[c.e2].name }
      : { first: c.c.name, num: c.c.tm ? Chem.ROMAN[c.q] : 'none', second: c.a.name };
    for (const k in need) {
      if (!r[k].includes(need[k])) fail(w + ': no ' + need[k] + ' tile');
      if (new Set(r[k]).size !== r[k].length) fail(w + ': duplicate tiles in ' + k);
    }
  } else {
    const r = Plan.formulaRows(part, c, rand);
    const a = c.kind === 'cov' ? c.e1 : c.kind === 'acid' ? 'H' : c.c.t, b = c.kind === 'cov' ? c.e2 : c.a.t;
    if (!r.cat.includes(a) || !r.an.includes(b)) fail(w + ': missing tile');
    if (Math.max(c.m || c.x || c.n, c.n || c.y) > 10) fail(w + ': count past 10');
  }
}
for (const part of [1, 2]) for (const x of Plan.pool(part)) for (let i = 0; i < 5; i++) for (const d of 'nf') reach(part, x.c, d, Plan.rng(i * 991 + 7));

/* `node tools/validate.js 2` simulates only that part's runs */
const RUNS = 1000, only = +process.argv[2];
for (const part of only ? [only] : [1, 2]) {
  let len = 0, size = 0;
  for (let r = 0; r < RUNS; r++) {
    const seed = (r * 2654435761) >>> 0, plan = Plan.newPlan(part, seed), seen = new Set();
    len = plan.length;
    if (new Set(plan).size !== plan.length) fail('part ' + part + ' repeats an item');
    let block = [];
    for (const raw of plan) {
      if (!Plan.valid(raw)) fail('part ' + part + ' invalid ' + raw);
      const [sec, code] = raw.split('|');
      if (!/^[rnf]:/.test(code)) { block = []; continue; }
      const c = Chem.fromCode(code.slice(2));
      if (seen.has(c.code)) fail('part ' + part + ' uses ' + c.code + ' twice');
      seen.add(c.code);
      if (code[0] !== 'r') reach(part, c, code[0], Plan.rng(seed ^ 5));
      block.push(sec === 'A' ? c.type : Chem.rule(c));
      if (sec !== 'S' && block.length > 2 && new Set(block.slice(-3)).size === 1) fail('part ' + part + ' three ' + block.at(-1) + ' in a row');
    }
    const exit = plan.filter((x) => x[0] === 'X').map((x) => Chem.rule(Chem.fromCode(x.slice(4))));
    if (exit.length !== 4 || new Set(exit).size !== 3) fail('part ' + part + ' exit check misses a type: ' + exit);
    for (const w of CONTENT.PARTS[part].rules) for (const b of Plan.bonus(part, seed, plan, w)) {
      if (!Plan.valid(b)) fail('bonus ' + b);
      else reach(part, Chem.fromCode(b.slice(4)), b[2], Plan.rng(seed ^ 9));
    }
    size = Math.max(size, JSON.stringify({ v: 1, s: seed, i: 99, p: plan, f: 1, k: { 'n.ion': 9, 'n.tm': 9, 'n.cov': 9, 'n.acid': 9, 'f.ion': 9, 'f.tm': 9, 'f.cov': 9, 'f.acid': 9 }, c: { ion: [99, 99], tm: [99, 99], cov: [99, 99], acid: [99, 99] }, x: [4, 4], g: [23.5, 24], b: 100 }).length);
  }
  if (size > 4000) fail('state too big');
  console.log('part ' + part + ': ' + len + ' screens, pool ' + Plan.pool(part).length + ' compounds, largest save ' + size + '/4000');
}
if (bad.size) { console.error(bad.size + ' problems'); [...bad].slice(0, 30).forEach((m) => console.error(' - ' + m)); process.exit(1); }
console.log('OK');
