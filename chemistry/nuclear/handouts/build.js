/* build.js: the two practice handouts for the nuclear unit, each one sheet of
 * paper printed on both sides, and a teacher key for each (the same two pages
 * with the answers filled in, then a page of teacher notes).
 *
 *   node build.js   ->  Alpha and Beta Decay - Practice Handout.pdf
 *                       Alpha and Beta Decay - Practice Handout - KEY.pdf
 *                       Half-Life - Practice Handout.pdf
 *                       Half-Life - Practice Handout - KEY.pdf
 *
 * Paper only: nothing here goes into either SCORM package.
 *
 * Every isotope is real and new to the students: none is in the packages'
 * isotope list (lesson, checkpoints or graded sets), the teacher's half-life
 * worksheet or the 2025 test. The daughters are computed by the packages' own
 * model (nuclides.js) and every answer is computed here, never typed. The
 * student PDFs hold no answers at all (not even hidden text).
 *
 * Needs Playwright (Chromium prints the pages).
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }

/* ------------------------------------------------------------ the model (the packages' own files) */
const JS = path.join(__dirname, '..', 'half-life-scorm', 'src', 'js');
const ctx = { console, Math };
vm.createContext(ctx);
vm.runInContext(['nuclides.js', 'halflife.js'].map((f) => fs.readFileSync(path.join(JS, f), 'utf8')).join('\n;') + '\nthis.Nuc = Nuc; this.HL = HL;', ctx);
const { Nuc, HL } = ctx;
const Tex = require('./tex.js');

/* Isotopes used on the handouts: [mode, half-life (NNDC NuDat 3, ENSDF), unit, use]. A half-life is
 * printed to 3 significant figures, and only where a problem needs it (null: not printed). */
const ISO = {
  /* handout 1 */
  'B-12': ['b', null, 'ms'], 'Pu-240': ['a', null, 'y'],
  'Th-229': ['a', null, 'y'], 'Cf-249': ['a', null, 'y'], 'Cm-245': ['a', null, 'y'],
  'Lu-177': ['b', null, 'd', 'used to treat some cancers'], 'Ir-192': ['b', null, 'd', 'used to X-ray welds'],
  'Sm-153': ['b', null, 'h', 'used to ease bone cancer pain'],
  'Pa-233': ['b', null, 'd'], 'Es-253': ['a', null, 'd'], 'Ac-227': ['b', null, 'y'], 'Po-213': ['a', null, 'us'],
  'Th-231': ['b', null, 'h'], 'Po-211': ['a', null, 's'], 'Ba-140': ['b', null, 'd'], 'Fr-221': ['a', null, 'min'],
  'K-42': ['b', null, 'h'], 'Rn-219': ['a', null, 's'],
  'U-233': ['a', null, 'y'], 'Hg-203': ['b', 46.594, 'd'], 'Br-82': ['b', null, 'h'], 'Pa-231': ['a', null, 'y'],
  /* handout 2 */
  'Sc-46': ['b', 83.79, 'd', 'used to trace the flow of oil in refineries'], 'Th-227': ['a', 18.68, 'd'],
  'Au-199': ['b', 3.139, 'd'], 'Tb-160': ['b', 72.3, 'd'], 'Sb-125': ['b', 2.7586, 'y'],
  'Mn-56': ['b', 2.5789, 'h'], 'Cu-66': ['b', 5.120, 'min'], 'Cl-36': ['b', 3.01e5, 'y', 'used to date very old groundwater'],
  'Re-188': ['b', 17.004, 'h', 'used to treat some cancers'], 'Mg-28': ['b', 20.915, 'h'], 'Ho-166': ['b', 26.824, 'h'],
  'Ru-106': ['b', 371.8, 'd']
};
/* isotopes students have already met: the teacher's worksheet and the 2025 test */
const SEEN = ['Cf-252', 'I-125', 'Na-24', 'P-32', 'Po-214', 'C-14', 'Tc-99', 'Th-234', 'F-18', 'Cs-137', 'Kr-85', 'Th-232', 'Cr-48',
  'Og-294', 'Sg-270', 'Se-72', 'Rn-222', 'Fr-224', 'U-235', 'C-12', 'Be-10', 'S-32'];
/* the end of a series and the stable daughters may be met before */
const STABLE_OK = ['Pb-207', 'C-12'];

const FAIL = [];
const check = (ok, msg) => { if (!ok) FAIL.push(msg); };
function iso(key) {
  const r = ISO[key];
  if (!r) throw new Error('not in ISO: ' + key);
  const [s, a] = key.split('-');
  const Z = Nuc.zOf(s), A = +a;
  check(!Nuc.get(key), key + ' is in the packages\' isotope list');
  check(SEEN.indexOf(key) < 0, key + ' was on the worksheet or the test');
  const o = { key, sym: s, A, Z, mode: r[0], hlv: r[1], unit: r[2], use: r[3], name: Nuc.el(Z).name + '-' + A };
  if (r[1] != null) {
    o.hs = HL.sig(r[1], 3);
    o.hv = +o.hs;
  }
  return o;
}
function daughter(o) {
  const d = Nuc.daughter(o);
  const k = d.sym + '-' + d.A;
  check(!Nuc.get(k) || STABLE_OK.indexOf(k) >= 0, o.key + ' gives ' + k + ', which is in the packages\' list');
  check(SEEN.indexOf(k) < 0 || STABLE_OK.indexOf(k) >= 0, o.key + ' gives ' + k + ', which was on the worksheet or the test');
  return d;
}
const elName = (Z) => Nuc.el(Z).name;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const UNIT = { us: 'microseconds', ms: 'milliseconds', s: 'seconds', min: 'minutes', h: 'hours', d: 'days', y: 'years' };
const commas = (s) => { const [i, d] = String(s).split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : ''); };
const hlText = (o) => commas(o.hs) + ' ' + UNIT[o.unit];
/* n half-lives of time, written with the half-life's decimals */
const times = (o, n) => commas((n * o.hv).toFixed(HL.decimals(o.hs)));
const g = (x) => HL.mass(x);
/* ------------------------------------------------------------ math, written as LaTeX and typeset as MathML */
class Tx { constructor(t) { this.tex = String(t); } toString() { return '<span class="m">' + Tex.toMathML(this.tex) + '</span>'; } }
const T = (t) => new Tx(t);
/* math with blanks in it: Tx pieces are joined into one equation, HTML (a blank) sits between them */
function mix(...parts) {
  const out = []; let run = [];
  const flush = () => { if (run.length) out.push(String(T(run.join(' ')))); run = []; };
  parts.forEach((x) => { if (x instanceof Tx) run.push(x.tex); else { flush(); out.push(String(x)); } });
  flush();
  return out.join(' ');
}
const sciT = (x) => { const [c, e] = HL.sci(x); return c + ' \\times 10^{' + e + '}'; };
const sci = (x) => T(sciT(x));
const un = (w) => '\\ \\text{' + w + '}';             /* a unit after a number */
const frac = (a, b) => '\\frac{' + a + '}{' + b + '}';
const halvesT = (n) => Array(n).fill(frac(1, 2)).join(' \\times ') + ' = ' + frac(1, Math.pow(2, n));
const AV = HL.AVOGADRO;

/* ------------------------------------------------------------ HTML pieces */
let KEY = false;                                       /* set per build: student copy or key */
const MINUS = '−';
const num = (n) => String(n).replace(/-/g, MINUS);
const GR = { 'α': '\\alpha', 'β': '\\beta' };
/* a nuclear symbol: {}^{A}_{Z}X, the element upright */
const sym = (A, Z, s) => T('{}^{' + A + '}_{' + Z + '}\\mathrm{' + (GR[s] || s) + '}');
const nsym = (o) => sym(o.A, o.Z, o.sym || Nuc.symOf(o.Z));
const ALPHA = sym(4, 2, 'He'), BETA = sym(0, -1, 'β');
const part = (m) => (m === 'a' ? ALPHA : BETA);
const side = (xs) => xs.reduce((a, x, i) => a.concat(i ? [T('+'), x] : [x]), []);
const eq = (l, r) => '<span class="eq">' + mix(...side(l), T('\\rightarrow'), ...side(r)) + '</span>';
/* a blank: a line in the student copy, the answer in red in the key */
const bl = (ans, w) => '<span class="bl" style="min-width:' + (w || 4) + 'em">' + (KEY ? '<span class="a">' + ans + '</span>' : '&#8203;') + '</span>';
/* a box for a missing nuclear symbol */
const sq = (ans) => '<span class="sq">' + (KEY ? '<span class="a">' + ans + '</span>' : '') + '</span>';
/* writing space of a fixed height (inches); the key writes in it */
const work = (h, ans, cls) => '<div class="work' + (cls ? ' ' + cls : '') + '" style="height:' + h + 'in">' + (KEY && ans ? '<div class="a">' + ans + '</div>' : '') + '</div>';
let QN = 0;
const qn = () => '<span class="qn">' + (++QN) + '.</span> ';
const sure = '<span class="sure">How sure are you? (circle) &nbsp;1 &nbsp; 2 &nbsp; 3</span>';
const partHead = (t, sub) => '<h2><span>' + t + (sub ? ' <span class="sub">(' + sub + ')</span>' : '') + '</span>' + sure + '</h2>';
const keyOnly = (s) => (KEY ? s : '');

/* ------------------------------------------------------------ pictures (SVG, drawn from the model) */
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
/* a nucleus: + is a proton, grey is a neutron (as in the packages) */
function nucleus(p, n, opt) {
  opt = opt || {};
  const r = opt.r || 9, N = p + n, R = rng(opt.seed || 7);
  const kinds = []; for (let i = 0; i < N; i++) kinds.push(i < p ? 'p' : 'n');
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
  const pts = [];
  for (let i = 0; i < N; i++) { const rr = 1.08 * r * Math.sqrt(i + 0.5) * 1.0, t = i * 2.39996; pts.push([rr * Math.cos(t), rr * Math.sin(t)]); }
  const ext = Math.max(...pts.map(([x, y]) => Math.hypot(x, y))) + r + 2;
  const col = opt.col || '#000';
  let s = '<svg class="nuc" viewBox="' + (-ext) + ' ' + (-ext) + ' ' + 2 * ext + ' ' + 2 * ext + '" width="' + (opt.w || 2 * ext) + '" height="' + (opt.w || 2 * ext) + '">';
  pts.slice().reverse().forEach(([x, y], k) => {
    const i = N - 1 - k;
    if (kinds[i] === 'p') s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="#fff" stroke="' + col + '" stroke-width="1.3"/><path d="M' + (x - r * 0.55).toFixed(1) + ' ' + y.toFixed(1) + 'h' + (r * 1.1).toFixed(1) + 'M' + x.toFixed(1) + ' ' + (y - r * 0.55).toFixed(1) + 'v' + (r * 1.1).toFixed(1) + '" stroke="' + col + '" stroke-width="1.6"/>';
    else s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + (opt.ncol || '#9a9a9a') + '" stroke="' + col + '" stroke-width="1.3"/>';
  });
  return s + '</svg>';
}
const legend = '<span class="legend">' + nucleus(1, 0, { r: 6, w: 14 }) + ' proton &nbsp; ' + nucleus(0, 1, { r: 6, w: 14 }) + ' neutron</span>';

/* a graph of amount against time: exact decay curves (the picture only; no equation is shown) */
function graph(o) {
  const W = o.W, H = o.H, L = 46, B = 34, T = o.title ? 24 : 10, Rm = 16, pw = W - L - Rm, ph = H - T - B;
  const X = (t) => L + t / o.xmax * pw, Y = (v) => T + ph - v / o.ymax * ph;
  let s = '<svg class="graph" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">';
  for (let t = 0; t <= o.xmax + 1e-9; t += o.xminor) s += '<line x1="' + X(t) + '" y1="' + T + '" x2="' + X(t) + '" y2="' + (T + ph) + '" stroke="' + (Math.abs(t / o.xstep - Math.round(t / o.xstep)) < 1e-6 ? '#5b84c4' : '#a9c1e6') + '" stroke-width="0.7"/>';
  for (let v = 0; v <= o.ymax + 1e-9; v += o.yminor) s += '<line x1="' + L + '" y1="' + Y(v) + '" x2="' + (L + pw) + '" y2="' + Y(v) + '" stroke="' + (Math.abs(v / o.ystep - Math.round(v / o.ystep)) < 1e-6 ? '#5b84c4' : '#a9c1e6') + '" stroke-width="0.7"/>';
  s += '<rect x="' + L + '" y="' + T + '" width="' + pw + '" height="' + ph + '" fill="none" stroke="#000" stroke-width="1.2"/>';
  for (let t = 0; t <= o.xmax + 1e-9; t += o.xstep) s += '<text x="' + X(t) + '" y="' + (T + ph + 13) + '" text-anchor="middle">' + +t.toFixed(3) + '</text>';
  for (let v = 0; v <= o.ymax + 1e-9; v += o.ystep) s += '<text x="' + (L - 5) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + +v.toFixed(3) + '</text>';
  if (o.title) s += '<text x="' + (L + pw / 2) + '" y="15" text-anchor="middle" class="title">' + o.title + '</text>';
  s += '<text x="' + (L + pw / 2) + '" y="' + (H - 4) + '" text-anchor="middle" class="ax">' + o.xlabel + '</text>';
  s += '<text transform="translate(12 ' + (T + ph / 2) + ') rotate(-90)" text-anchor="middle" class="ax">' + o.ylabel + '</text>';
  (o.curves || []).forEach((c, ci) => {
    let d = '';
    for (let i = 0; i <= 240; i++) { const t = o.xmax * i / 240; d += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(c.m0 * Math.pow(0.5, t / c.hl)).toFixed(1); }
    s += '<path d="' + d + '" fill="none" stroke="' + ['#2f5597', '#c55a11'][ci] + '" stroke-width="2.2"' + (c.dash ? ' stroke-dasharray="7 4"' : '') + '/>';
    const lt = c.at, lv = c.m0 * Math.pow(0.5, lt / c.hl);
    s += '<text x="' + (X(lt) + (c.dx || 6)) + '" y="' + (Y(lv) + (c.dy || -6)) + '" class="lab" fill="' + ['#2f5597', '#c55a11'][ci] + '">' + c.label + '</text>';
  });
  (o.marks || []).forEach((m) => { s += m(X, Y); });
  return s + '</svg>';
}
const red = '#c00';
const readLine = (t, v) => (X, Y) => '<path d="M' + X(0) + ' ' + Y(v) + 'H' + X(t) + 'V' + Y(0) + '" fill="none" stroke="' + red + '" stroke-width="1.4" stroke-dasharray="4 3"/>' +
  '<circle cx="' + X(t) + '" cy="' + Y(v) + '" r="3" fill="' + red + '"/>';
const dot = (t, v) => (X, Y) => '<circle cx="' + X(t) + '" cy="' + Y(v) + '" r="3.4" fill="' + red + '"/>';
const curveMark = (m0, hl, xmax) => (X, Y) => { let d = ''; for (let i = 0; i <= 200; i++) { const t = xmax * i / 200; d += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(m0 * Math.pow(0.5, t / hl)).toFixed(1); } return '<path d="' + d + '" fill="none" stroke="' + red + '" stroke-width="1.6"/>'; };

/* the arrows: one box per amount, one arrow per half-life (the teacher's method) */
function arrows(vals, label, given, back) {
  /* vals: the amounts in time order; given: indices printed on the student copy */
  const box = (v, i) => '<span class="abox">' + (given.indexOf(i) >= 0 ? v : KEY ? '<span class="a">' + v + '</span>' : '') + '</span>';
  const cells = vals.map(box);
  let s = '<div class="arrows">';
  cells.forEach((c, i) => { s += c; if (i < cells.length - 1) s += '<span class="arw">' + (back ? '←' : '→') + (label ? '<small>' + label + '</small>' : '') + '</span>'; });
  return s + '</div>';
}

/* ------------------------------------------------------------ handout 1: alpha and beta decay */
function handout1() {
  QN = 0;
  const items = {};                                     /* items per part, for the check-yourself table */
  const P1 = [], P2 = [];

  /* Part A: from memory */
  const ions = [
    { A: 32, sym: 'S', q: -2, show: 'sym' }, { A: 27, sym: 'Al', q: 3, show: 'sym' },
    { A: 127, sym: 'I', q: 0, show: 'name' }, { A: 207, sym: 'Pb', q: 2, show: 'name' }
  ].map((c) => {
    const Z = Nuc.zOf(c.sym);
    const ch = c.q ? (Math.abs(c.q) > 1 ? Math.abs(c.q) : '') + (c.q > 0 ? '+' : MINUS) : '';
    const label = c.show === 'sym' ? String(T('{}^{' + c.A + '}\\mathrm{' + c.sym + '}' + (c.q ? '^{' + ch.replace(MINUS, '-') + '}' : ''))) :
      elName(Z) + '-' + c.A + (c.q ? ' ion, ' + ch + ' charge' : ' atom (neutral)');
    return { label, p: Z, n: c.A - Z, e: Z - c.q };
  });
  items.A = 2 + 3;
  P1.push(partHead('Part A. From memory', 'no notes and no periodic table'));
  P1.push('<div class="q">' + qn() + 'Fill in the table.</div>' +
    '<table class="grid"><tr><th></th><th>Nuclear symbol</th><th>Mass number</th><th>Atomic number</th><th>What it is</th></tr>' +
    '<tr><th>Alpha particle</th><td>' + (KEY ? '<span class="a">' + ALPHA + ' (or ' + sym(4, 2, 'α') + ')</span>' : '') + '</td><td>' + keyOnly('<span class="a">4</span>') + '</td><td>' + keyOnly('<span class="a">2</span>') +
    '</td><td class="wide">' + keyOnly('<span class="a">2 protons and 2 neutrons (a helium nucleus)</span>') + '</td></tr>' +
    '<tr><th>Beta particle</th><td>' + keyOnly('<span class="a">' + BETA + '</span>') + '</td><td>' + keyOnly('<span class="a">0</span>') + '</td><td>' + keyOnly('<span class="a">' + T('-1') + '</span>') +
    '</td><td class="wide">' + keyOnly('<span class="a">an electron (a neutron became a proton)</span>') + '</td></tr></table>');
  P1.push('<div class="q">' + qn() + 'In every nuclear equation, the ' + bl('mass numbers', 8) + ' add up and the ' + bl('atomic numbers', 8) +
    ' add up. The ' + bl('atomic number', 8) + ' decides which element it is.</div>');
  /* Part B: pictures and words */
  const b12 = iso('B-12'), c12 = daughter(b12), pu = iso('Pu-240'), u = daughter(pu);
  items.B = 6;
  P1.push(partHead('Part B. Pictures and words', 'you may use a periodic table from here on'));
  P1.push('<div class="row b">' +
    '<div class="col"><div class="q">' + qn() + 'This is the nucleus of one atom. ' + legend + '</div>' +
    '<div class="pic">' + nucleus(b12.Z, b12.A - b12.Z, { r: 9, seed: 12 }) +
    '<div class="picq">(a) Its nuclear symbol: ' + sq(nsym(b12)) + '<br>(b) It gives off a beta particle. Write the nuclear equation.' +
    work(0.36, eq([nsym(b12)], [nsym(c12), BETA])) + '</div></div>' +
    '<div class="q">(c) Draw the daughter\'s nucleus in the box.</div>' +
    '<div class="drawbox">' + (KEY ? nucleus(c12.Z, c12.A - c12.Z, { r: 8, seed: 5, col: red, ncol: '#e9a3a3' }) + '<span class="a small"> 6 protons, 6 neutrons</span>' : '') + '</div></div>' +
    '<div class="col"><div class="q">' + qn() + 'The picture shows a nucleus decaying.</div>' +
    '<svg class="decay" viewBox="0 0 330 112" width="330" height="112">' +
    '<circle cx="52" cy="54" r="46" fill="#eee" stroke="#000" stroke-width="1.3"/><text x="52" y="50" text-anchor="middle">' + pu.Z + ' protons</text><text x="52" y="66" text-anchor="middle">' + (pu.A - pu.Z) + ' neutrons</text>' +
    '<path d="M104 54h40" stroke="#000" stroke-width="1.6" marker-end="url(#ah)"/><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>' +
    '<circle cx="200" cy="56" r="45" fill="#eee" stroke="#000" stroke-width="1.3"/><text x="200" y="52" text-anchor="middle">' + (KEY ? '<tspan fill="' + red + '" font-weight="bold">' + u.Z + '</tspan>' : '____') + ' protons</text><text x="200" y="68" text-anchor="middle">' + (KEY ? '<tspan fill="' + red + '" font-weight="bold">' + (u.A - u.Z) + '</tspan>' : '____') + ' neutrons</text>' +
    '<g transform="translate(290 34)">' + nucleus(2, 2, { r: 8, seed: 3 }).replace('<svg', '<svg x="-22" y="-22" width="44" height="44"') + '</g><path d="M250 46l16 -6" stroke="#000" stroke-width="1.2" stroke-dasharray="3 2"/>' +
    '<text x="290" y="80" text-anchor="middle" class="small">leaves</text></svg>' +
    '<div class="q">(a) Alpha or beta decay? How does the picture show it?' + work(0.42, 'Alpha: the particle that leaves is 2 protons and 2 neutrons, ' + ALPHA + '.') + '</div>' +
    '<div class="q">(b) Write the daughter\'s protons and neutrons on the picture.</div>' +
    '<div class="q">(c) Write the nuclear equation (use a periodic table).' + work(0.36, eq([nsym(pu)], [nsym(u), ALPHA])) + '</div></div></div>');

  /* Part C: worked, finish one, on your own (fading) */
  const tally = (o, d, m, blanks) => {
    const pa = Nuc.PARTICLE[m];
    const A = blanks ? bl(d.A, 2.6) : T(d.A), Z = blanks ? bl(d.Z, 2.6) : T(d.Z);
    const zp = pa.Z < 0 ? '(-1)' : pa.Z;
    return '<div class="tally">Mass numbers: ' + mix(T(o.A + ' ='), A, T('+ ' + pa.A)) + '<br>Atomic numbers: ' + mix(T(o.Z + ' ='), Z, T('+ ' + zp)) +
      '<br>Atomic number ' + (blanks ? bl(d.Z, 2.6) + ' is ' + bl(elName(d.Z) + ' (' + d.sym + ')', 7) : d.Z + ' is ' + elName(d.Z) + ' (' + d.sym + ')') + '.</div>';
  };
  const col = (m, w, f, o) => {
    const W = iso(w), dW = daughter(W), F = iso(f), dF = daughter(F), O = iso(o), dO = daughter(O);
    const word = m === 'a' ? 'an alpha' : 'a beta';
    const use = (x) => (x.use ? ' (' + x.use + ')' : '');
    return '<div class="col"><h3>' + (m === 'a' ? 'Alpha decay' : 'Beta decay') + '</h3>' +
      '<div class="q"><i>Example (worked for you):</i> ' + cap(W.name) + use(W) + ' gives off ' + word + ' particle.</div>' +
      '<div class="center">' + eq([nsym(W)], [nsym(dW), part(m)]) + '</div>' + tally(W, dW, m, false) +
      '<div class="q explain">' + (m === 'a' ? 'Why is the daughter ' + elName(dW.Z) + ' and not ' + elName(W.Z) + '?' : 'Why does the atomic number go <i>up</i> when a particle leaves?') +
      work(0.34, m === 'a' ? 'It has 2 fewer protons (atomic number ' + dW.Z + '), and the atomic number decides the element.' :
        'The β counts as ' + T('-1') + ', so the daughter needs one more: a neutron became a proton.') + '</div>' +
      '<div class="q">' + qn() + cap(F.name) + use(F) + ' gives off ' + word + ' particle. Finish the equation.</div>' +
      '<div class="center">' + eq([nsym(F)], [sq(nsym(dF)), part(m)]) + '</div>' + tally(F, dF, m, true) +
      '<div class="q">' + qn() + cap(O.name) + use(O) + ' gives off ' + word + ' particle. Write the nuclear equation. How many neutrons does the daughter have?' +
      work(0.5, eq([nsym(O)], [nsym(dO), part(m)]) + ' &nbsp; ' + (dO.A - dO.Z) + ' neutrons') + '</div></div>';
  };
  items.C = 6;
  P1.push(partHead('Part C. Write the equation', 'an example, then you finish one, then on your own'));
  P1.push('<div class="row">' + col('a', 'Th-229', 'Cf-249', 'Cm-245') + col('b', 'Lu-177', 'Ir-192', 'Sm-153') + '</div>');

  /* ---- page 2 */
  /* D1: alpha or beta (the changes are the evidence) */
  const pairs = ['Pa-233', 'Es-253', 'Ac-227', 'Po-213'].map((k) => { const o = iso(k); return { o, d: daughter(o) }; });
  const ch = (x) => T(x > 0 ? '+' + x : String(x));
  P2.push(partHead('Part D. Mixed practice', 'the kinds are mixed on purpose: decide what is missing before you start'));
  P2.push('<div class="q">' + qn() + 'Alpha or beta? Fill in how each number changed, then decide.</div>' +
    '<table class="grid d1"><tr><th>Parent → daughter</th><th>Change in mass number</th><th>Change in atomic number</th><th>Alpha or beta?</th></tr>' +
    pairs.map(({ o, d }) => '<tr><th>' + eq([nsym(o)], [nsym(d)]) + '</th><td>' + keyOnly('<span class="a">' + ch(d.A - o.A) + '</span>') + '</td><td>' + keyOnly('<span class="a">' + ch(d.Z - o.Z) + '</span>') +
      '</td><td>' + keyOnly('<span class="a">' + (o.mode === 'a' ? 'alpha' : 'beta') + '</span>') + '</td></tr>').join('') + '</table>');
  /* D2: a box in each: particle, parent or daughter, both kinds, mixed */
  const miss = [['Th-231', 'x'], ['Ba-140', 'p'], ['Po-211', 'x'], ['K-42', 'd'], ['Fr-221', 'p'], ['Rn-219', 'd']].map(([k, u]) => {
    const o = iso(k), d = daughter(o);
    const L = u === 'p' ? sq(nsym(o)) : nsym(o), D = u === 'd' ? sq(nsym(d)) : nsym(d), X = u === 'x' ? sq(part(o.mode)) : part(o.mode);
    return eq([L], [D, X]);
  });
  items.D = pairs.length + miss.length;
  P2.push('<div class="q">' + qn() + 'Fill in each blank.</div><div class="miss">' + miss.map((m, i) => '<div>(' + 'abcdef'[i] + ') ' + m + '</div>').join('') + '</div>');
  /* D3: find the mistake (each student's answer is computed from a named slip) */
  const u233 = iso('U-233'), th229 = daughter(u233), hg = iso('Hg-203'), tl = daughter(hg), br = iso('Br-82'), kr = daughter(br);
  const slips = [
    { who: 'Student 1', what: cap(u233.name) + ' gives off an alpha particle.', wrong: eq([nsym(u233)], [sym(u233.A - 2, u233.Z - 4, Nuc.symOf(u233.Z - 4)), ALPHA]),
      ans: 'Took 2 from the mass number and 4 from the atomic number (swapped). Right: ' + eq([nsym(u233)], [nsym(th229), ALPHA]) },
    { who: 'Student 2', what: cap(hg.name) + ' gives off a beta particle.', wrong: eq([nsym(hg)], [sym(hg.A, hg.Z - 1, Nuc.symOf(hg.Z - 1)), BETA]),
      ans: 'Atomic numbers do not add up: ' + T((hg.Z - 1) + ' + (-1) = ' + (hg.Z - 2)) + ', not ' + hg.Z + '. It goes up one. Right: ' + eq([nsym(hg)], [nsym(tl), BETA]) },
    { who: 'Student 3', what: cap(br.name) + ' gives off a beta particle.', wrong: eq([nsym(br)], [sym(kr.A, kr.Z, br.sym), BETA]),
      ans: 'Kept the parent\'s symbol; atomic number ' + kr.Z + ' is ' + elName(kr.Z) + '. Right: ' + eq([nsym(br)], [nsym(kr), BETA]) }
  ];
  check(th229.Z === 90 && tl.Z === 81 && kr.Z === 36, 'D3 daughters');
  items.D += slips.length;
  P2.push('<div class="q">' + qn() + 'Find the mistake. Each student made one. Circle it, say which rule it breaks, and write the right equation.</div>' +
    slips.map((s) => '<div class="slip"><div><b>' + s.who + ':</b> ' + s.what + ' &nbsp; ' + s.wrong + '</div>' + work(0.34, s.ans) + '</div>').join(''));
  /* D4: count the decays in a series */
  const pa = iso('Pa-231'), pb = { A: 207, Z: 82, sym: 'Pb' };
  const nA = (pa.A - pb.A) / 4, zAfter = pa.Z - 2 * nA, nB = pb.Z - zAfter;
  check(Number.isInteger(nA) && nA === 6 && nB === 3, 'Pa-231 series: ' + nA + ' alpha, ' + nB + ' beta');
  /* the real series, walked with the model: Pa-231 a, Ac-227 b, Th-227 a, Ra-223 a, Rn-219 a, Po-215 a, Pb-211 b, Bi-211 a, Tl-207 b */
  { let o = { A: pa.A, Z: pa.Z }; 'abaaaabab'.split('').forEach((m) => { o = Nuc.daughter({ A: o.A, Z: o.Z, mode: m }); }); check(o.A === 207 && o.Z === 82, 'Pa-231 series ends at Pb-207'); }
  items.D += 1;
  P2.push('<div class="q">' + qn() + '' + cap(pa.name) + ' decays step by step, by alpha and beta decays, until it is stable lead-207 (' + nsym(pb) + '). How many alpha decays and how many beta decays?</div>' +
    '<div class="tally wide">The mass number goes down ' + bl(pa.A - pb.A, 3) + '. Only alpha decay changes it, by 4: ' + mix(bl(pa.A - pb.A, 3), T('\\div 4 ='), bl(nA, 2.6)) + ' alpha decays.<br>' +
    'Those alpha decays alone would take the atomic number from ' + pa.Z + ' to ' + bl(zAfter, 3) + '. Lead is ' + bl(pb.Z, 3) + ', so there are ' + bl(nB, 2.6) + ' beta decays.</div>');
  /* D5: why and how */
  items.D += 2;
  P2.push('<div class="q">' + qn() + 'Explain.</div>' +
    '<div class="q">(a) In beta decay, the mass number stays the same. Explain why, using what happens in the nucleus.' +
    work(0.44, 'A neutron becomes a proton and an electron (mass number 0) leaves: one more proton, one fewer neutron, so protons + neutrons is the same.') + '</div>' +
    '<div class="q">(b) A student says, "After alpha decay it is the same element, only lighter." Do you agree? Explain.' +
    work(0.44, 'No. The nucleus loses 2 protons, so its atomic number is 2 less, and the atomic number decides the element: a different element, two places back.') + '</div>');
  /* Part E: spacing, the atomic structure review */
  items.E = ions.length;
  P2.push(partHead('Part E. Review: protons, neutrons and electrons', 'from earlier in the year'));
  P2.push('<div class="q">' + qn() + 'How many protons, neutrons and electrons? Use a periodic table.</div><table class="grid ions"><tr><th></th>' + ions.map((c) => '<th>' + c.label + '</th>').join('') + '</tr>' +
    [['Protons', 'p'], ['Neutrons', 'n'], ['Electrons', 'e']].map(([t, f]) => '<tr><th>' + t + '</th>' + ions.map((c) => '<td>' + keyOnly('<span class="a">' + c[f] + '</span>') + '</td>').join('') + '</tr>').join('') + '</table>');
  P2.push(checkYourself(items));
  return { pages: [P1.join('\n'), P2.join('\n')], title: 'Alpha and Beta Decay Practice', n: 1, notes: notes1() };
}

/* the calibration table at the end of each handout */
function checkYourself(items) {
  return '<h2><span>Check yourself <span class="sub">(after you check your answers)</span></span></h2>' +
    '<table class="grid check"><tr><th>Part</th>' + Object.keys(items).map((k) => '<th>' + k + '</th>').join('') + '</tr>' +
    '<tr><th>How sure I was (1 to 3)</th>' + Object.keys(items).map(() => '<td></td>').join('') + '</tr>' +
    '<tr><th>Number right</th>' + Object.keys(items).map((k) => '<td>___ / ' + items[k] + '</td>').join('') + '</tr></table>' +
    '<div class="q small">Where were you sure but wrong? That is what to study first. Redo those problems tomorrow without looking at this page.</div>';
}

/* ------------------------------------------------------------ handout 2: half-life */
function handout2() {
  QN = 0;
  const items = {}, P1 = [], P2 = [];
  /* Part A: from memory */
  const sc = iso('Sc-46'), ti = daughter(sc);
  items.A = 5;
  P1.push(partHead('Part A. From memory', 'no notes'));
  P1.push('<div class="q">' + qn() + 'A half-life is ' + bl('the time it takes for half of the radioactive atoms in a sample to decay', 32) + '.</div>');
  const a2 = [160, 80, 40, 20, 10].map((v) => v.toFixed(v < 100 ? 1 : 0).replace(/\.0$/, '.0') + ' g');
  P1.push('<div class="q">' + qn() + 'A sample starts with 160 g. Fill in the arrows for 4 half-lives. Then: what fraction of the sample is left? ' + bl(T(frac(1, 16)), 3) + '</div>' +
    arrows(['160 g', '80.0 g', '40.0 g', '20.0 g', '10.0 g'], '1 half-life', [0]));
  P1.push('<div class="q">' + qn() + 'True or false: after two half-lives, the sample is all gone. Explain.' +
    work(0.25, 'False: each half-life halves what is left. After two, ' + T(frac(1, 4)) + ' is left.') + '</div>');
  P1.push('<div class="q">' + qn() + '' + cap(sc.name) + ' (' + sc.use + ') gives off a beta particle. Write the nuclear equation.' +
    work(0.36, eq([nsym(sc)], [nsym(ti), BETA])) + '</div>');

  /* Part B: graphs (two curves on one graph; then words to picture) */
  const hg = iso('Hg-203'), th = iso('Th-227'), au = iso('Au-199');
  items.B = 4 + 2;
  const gB1 = graph({ W: 370, H: 234, title: 'Radioactive Decay of ' + cap(elName(hg.Z)) + '-' + hg.A + ' and ' + cap(elName(th.Z)) + '-' + th.A + '', xmax: 150, xstep: 25, xminor: 5, ymax: 100, ystep: 25, yminor: 5, xlabel: 'Time (days)', ylabel: 'Percent left (%)',
    curves: [{ hl: hg.hlv, m0: 100, label: elName(hg.Z) + '-' + hg.A, at: 95, dx: 4, dy: -8 }, { hl: th.hlv, m0: 100, label: elName(th.Z) + '-' + th.A, at: 30, dx: 4, dy: -6 }],
    marks: KEY ? [readLine(hg.hlv, 50), readLine(th.hlv, 50), dot(4 * th.hlv, 6.25)] : [] });
  const nTh = 4;
  P1.push(partHead('Part B. Graphs', ''));
  P1.push('<div class="row"><div class="gcol">' + gB1 + '</div><div class="col">' +
    '<div class="q">' + qn() + 'Two isotopes are on one graph. Draw your readings on the graph.</div>' +
    '<div class="q">(a) The half-life of ' + elName(hg.Z) + '-' + hg.A + ': ' + bl('about ' + hg.hs + ' days', 7) + '</div>' +
    '<div class="q">(b) The half-life of ' + elName(th.Z) + '-' + th.A + ': ' + bl('about ' + th.hs + ' days', 7) + '</div>' +
    '<div class="q">(c) Which one decays faster? How does the graph show it?' + work(0.42, cap(elName(th.Z)) + '-' + th.A + ': its curve falls faster and reaches 50% sooner (shorter half-life).') + '</div>' +
    '<div class="q">(d) What percent of the ' + elName(th.Z) + '-' + th.A + ' is left after ' + times(th, nTh) + ' days? Use the arrows, then mark the point on its curve.' +
    work(0.36, T(times(th, nTh) + ' \\div ' + th.hs + ' = ' + nTh) + ' half-lives: ' + T('100\\% \\rightarrow 50\\% \\rightarrow 25\\% \\rightarrow 12.5\\% \\rightarrow \\mathbf{6.25\\%}')) + '</div></div></div>');
  const auN = 3, au0 = 80;
  const gB2 = graph({ W: 330, H: 188, title: 'Decay of ' + cap(au.name), xmax: 14, xstep: 2, xminor: 0.5, ymax: 80, ystep: 20, yminor: 5, xlabel: 'Time (days)', ylabel: 'Mass left (g)',
    marks: KEY ? [curveMark(au0, au.hlv, 14)].concat([0, 1, 2, 3, 4].map((k) => dot(k * au.hlv, au0 / Math.pow(2, k)))) : [] });
  P1.push('<div class="row"><div class="gcol">' + gB2 + '</div><div class="col">' +
    '<div class="q">' + qn() + '' + cap(au.name) + ' has a half-life of ' + hlText(au) + '. A sample starts with ' + au0.toFixed(1) + ' g.</div>' +
    '<div class="q">(a) On the grid, plot the mass at the start and after each of 4 half-lives. Join the points with a smooth curve.</div>' +
    '<div class="q">(b) How long until ' + g(au0 / Math.pow(2, auN)) + ' g is left? ' + bl(auN + ' half-lives = ' + times(au, auN) + ' days', 11) + '</div></div></div>');

  /* Part C: worked example and finish one */
  const tb = iso('Tb-160'), nTb = 4, tb0 = 96;
  const sb = iso('Sb-125'), nSb = 3, sbEnd = 5;
  items.C = 2;
  const tbChain = []; for (let k = 0; k <= nTb; k++) tbChain.push(g(tb0 / Math.pow(2, k)) + ' g');
  const sbChain = []; for (let k = nSb; k >= 0; k--) sbChain.push(g(sbEnd * Math.pow(2, k)) + ' g');
  P1.push(partHead('Part C. The arrows', 'a worked example, then finish one'));
  P1.push('<div class="row"><div class="col"><div class="q"><i>Example (worked for you):</i> ' + cap(tb.name) + ' has a half-life of ' + hlText(tb) + '. How much of a ' + g(tb0) + ' g sample is left after ' + times(tb, nTb) + ' days?</div>' +
    '<div class="tally">1. How many half-lives? ' + T(times(tb, nTb) + un('days') + ' \\div ' + tb.hs + un('days') + ' = ' + nTb) + ' half-lives<br>2. One arrow per half-life, halving:</div>' +
    '<div class="arrows small">' + tbChain.map((v) => '<span class="abox">' + v + '</span>').join('<span class="arw">→</span>') + '</div>' +
    '<div class="tally">3. ' + tbChain[nTb] + ' of ' + elName(tb.Z) + '-' + tb.A + ' is left.</div>' +
    '<div class="q explain">Why is the answer not ' + T(g(tb0) + un('g') + ' \\div ' + nTb + ' = ' + g(tb0 / nTb) + un('g')) + '?' + work(0.3, nTb + ' half-lives means halving ' + nTb + ' times, not dividing by ' + nTb + '.') + '</div></div>' +
    '<div class="col"><div class="q">' + qn() + cap(sb.name) + ' has a half-life of ' + hlText(sb) + '. After ' + times(sb, nSb) + ' years, ' + g(sbEnd) + ' g is left. How much was there at the start? (Started for you.)</div>' +
    '<div class="tally">1. ' + mix(T(times(sb, nSb) + un('years') + ' \\div ' + sb.hs + un('years') + ' ='), bl(nSb, 2.6)) + ' half-lives<br>2. Going back in time, each arrow doubles:</div>' +
    arrows(sbChain, '', [nSb, nSb - 1], true) +
    '<div class="tally">3. At the start there were ' + bl(sbChain[0], 4) + ' of ' + elName(sb.Z) + '-' + sb.A + '.</div></div></div>');

  /* ---- page 2: mixed practice */
  const mn = iso('Mn-56'), cu = iso('Cu-66'), cl = iso('Cl-36'), re = iso('Re-188'), mg = iso('Mg-28'), ho = iso('Ho-166'), er = daughter(ho);
  const prob = (n, text, finding, ans, h) => '<div class="prob"><div class="q">' + qn() + text + '</div>' +
    '<div class="finding">Finding: ' + bl(finding, 9) + '</div>' + work(h || 0.76, ans) + '</div>';
  const P = [];
  /* D1 time elapsed */
  { const n = 4, m0 = 64, m1 = m0 / 16;
    P.push(prob(1, 'A ' + g(m0) + ' mg sample of ' + mn.name + ' (half-life ' + hlText(mn) + ') decays until ' + g(m1) + ' mg is left. How much time has passed?', 'time elapsed',
      T([m0, m0 / 2, m0 / 4, m0 / 8, m1].map(g).join(' \\rightarrow ') + un('mg')) + ': ' + n + ' half-lives<br>' + T(n + ' \\times ' + mn.hs + un('h') + ' = \\mathbf{' + times(mn, n) + un('hours') + '}'))); }
  /* D2 a half-life from atoms, in a smaller unit */
  { const n = 4, a0 = 2048, a1 = a0 / 16, sec = HL.sig(cu.hv * 60, 3);
    check(Math.abs(cu.hv * 60 - 307.2) < 1e-9, 'Cu-66 in seconds');
    P.push(prob(2, 'A detector counts ' + commas(a0) + ' atoms of ' + cu.name + '. After ' + times(cu, n) + ' minutes, ' + a1 + ' atoms are left. What is the half-life of ' + cu.name + ' in <b>seconds</b>?', 'half-life',
      T([a0, a0 / 2, a0 / 4, a0 / 8, a1].map(commas).join(' \\rightarrow ') + un('atoms')) + ': ' + n + ' half-lives<br>' +
      T(times(cu, n) + un('min') + ' \\div ' + n + ' = ' + cu.hs + un('min') + ' \\times ' + frac('60' + un('s'), '1' + un('min')) + ' = \\mathbf{' + (cu.hv * 60).toFixed(1) + un('s') + '}') + ' (about ' + sec + ' s)')); }
  /* D3 age from a percent */
  { const n = 3, pct = 100 / 8;
    P.push(prob(3, 'Water deep under a desert holds ' + pct + '% of the ' + cl.name + ' (half-life ' + hlText(cl) + ', ' + cl.use + ') it had when it fell as rain. How old is the water?', 'time elapsed (age)',
      T('100\\% \\rightarrow 50\\% \\rightarrow 25\\% \\rightarrow 12.5\\%') + ': ' + n + ' half-lives<br>' + T(n + ' \\times ' + commas(cl.hs) + un('years') + ' = \\mathbf{' + times(cl, n) + un('years') + '}'))); }
  /* D4 atoms left to grams at the start */
  { const n = 3, ac = 3.01e22, a0 = ac * 8, mol = a0 / AV, mass = mol * re.A;
    check(Math.abs(mass - 75.2) < 0.05, 'Re-188 mass ' + mass);
    P.push(prob(4, 'A sample of ' + re.name + ' (half-life ' + hlText(re) + ', ' + re.use + ') has ' + sci(ac) + ' atoms left after ' + times(re, n) + ' hours. What mass of ' + re.name + ' was there at the start? (The molar mass of one isotope is its mass number: ' + re.A + ' g/mol.)', 'mass at the start',
      T(times(re, n) + ' \\div ' + re.hs + ' = ' + n) + ' half-lives; going back: ' + T(sciT(ac) + ' \\times 2 \\times 2 \\times 2 = ' + sciT(a0)) + ' atoms<br>' +
      T(sciT(a0) + un('atoms') + ' \\times ' + frac('1' + un('mol'), '6.02 \\times 10^{23}' + un('atoms')) + ' \\times ' + frac(re.A + un('g'), '1' + un('mol')) + ' = \\mathbf{' + g(mass) + un('g') + '}'), 0.85)); }
  /* D5 grams to atoms left */
  { const n = 3, m0 = 112, m1 = m0 / 8, mol = m1 / mg.A, at = mol * AV;
    P.push(prob(5, 'A ' + g(m0) + ' g sample of ' + mg.name + ' has a half-life of ' + hlText(mg) + '. How many atoms of ' + mg.name + ' are left after ' + times(mg, n) + ' hours?', 'atoms left',
      T([m0, m0 / 2, m0 / 4, m1].map(g).join(' \\rightarrow ') + un('g')) + ' (' + n + ' half-lives)<br>' +
      T(g(m1) + un('g') + ' \\times ' + frac('1' + un('mol'), mg.A + un('g')) + ' \\times ' + frac('6.02 \\times 10^{23}' + un('atoms'), '1' + un('mol')) + ' = \\mathbf{' + sciT(at) + un('atoms') + '}'), 0.85)); }
  /* D6 the daughter formed */
  { const n = 2, m0 = 3, left = m0 / 4, formed = m0 - left, gr = formed * er.A;
    P.push(prob(6, cap(ho.name) + ' (half-life ' + hlText(ho) + ') gives off a beta particle. (a) Write the nuclear equation. (b) A sample starts with ' + m0.toFixed(2) + ' mol of ' + ho.name + '. How many grams of the daughter have formed after ' + times(ho, n) + ' hours?', 'grams of daughter',
      eq([nsym(ho)], [nsym(er), BETA]) + '<br>' + n + ' half-lives: ' + T([m0.toFixed(2), (m0 / 2).toFixed(2), left.toFixed(3)].join(' \\rightarrow ') + un('mol')) + ' left, so ' + T(m0.toFixed(2) + ' - ' + left.toFixed(3) + ' = ' + formed.toFixed(2) + un('mol')) + ' of ' + elName(er.Z) + '-' + er.A + ' formed<br>' +
      T(formed.toFixed(2) + un('mol') + ' \\times ' + frac(er.A + un('g'), '1' + un('mol')) + ' = \\mathbf{' + gr.toFixed(1) + un('g') + '}') + ' (about ' + HL.sig(gr, 3) + ' g)', 0.85)); }
  items.D = 6 * 2;
  P2.push(partHead('Part D. Mixed practice', 'the kinds are mixed on purpose: first write what you are finding'));
  P2.push('<div class="probs">' + P.join('') + '</div>');

  /* Part E: find the mistake */
  const ru = iso('Ru-106');
  items.E = 2;
  P2.push(partHead('Part E. Find the mistake', 'circle the mistake, say what is wrong, and give the right answer'));
  P2.push('<div class="row"><div class="col"><div class="q">' + qn() + '' + cap(ru.name) + ' has a half-life of ' + hlText(ru) + '. How much of an 80.0 g sample is left after ' + times(ru, 3) + ' days?</div>' +
    '<div class="student">Student\'s work: ' + T(times(ru, 3) + ' \\div ' + ru.hs + ' = 3') + ' half-lives. &nbsp; ' + T('80.0' + un('g') + ' \\div 3 = 26.7' + un('g')) + ' left.</div>' +
    work(0.45, 'Divided by 3 instead of halving 3 times: ' + T('80.0 \\rightarrow 40.0 \\rightarrow 20.0 \\rightarrow \\mathbf{10.0' + un('g') + '}')) + '</div>' +
    '<div class="col"><div class="q">' + qn() + '' + cap(sc.name) + ' has a half-life of ' + hlText(sc) + '. What fraction of a sample has <i>decayed</i> after ' + times(sc, 4) + ' days?</div>' +
    '<div class="student">Student\'s work: ' + T(times(sc, 4) + ' \\div ' + sc.hs + ' = 4') + ' half-lives. &nbsp; ' + T(halvesT(4)) + ' has decayed.</div>' +
    work(0.45, T(frac(1, 16)) + ' is what is <i>left</i>. Decayed: ' + T('1 - ' + frac(1, 16) + ' = \\mathbf{' + frac(15, 16) + '}')) + '</div></div>');

  /* Part F: why and how */
  items.F = 2;
  P2.push(partHead('Part F. Explain', ''));
  P2.push('<div class="row"><div class="col"><div class="q">' + qn() + 'Two samples of the same isotope: one is 10.0 g, the other 100. g. Which one takes longer to lose half of its mass? Explain.' +
    work(0.45, 'Neither: the same isotope has the same half-life, whatever the amount. Each loses half in one half-life.') + '</div></div>' +
    '<div class="col"><div class="q">' + qn() + 'Why is a sample never all gone after a whole number of half-lives?' +
    work(0.45, 'Each half-life halves what is left; half of an amount is never zero (' + T(frac(1, 2) + ', ' + frac(1, 4) + ', ' + frac(1, 8)) + ' ... of the start is still there).') + '</div></div></div>');
  P2.push(checkYourself(items));
  return { pages: [P1.join('\n'), P2.join('\n')], title: 'Half-Life Practice Problems', n: 2, notes: notes2() };
}

/* ------------------------------------------------------------ teacher notes (page 3 of each key) */
function notes1() {
  return `<h2>Teacher notes: how this sheet is built</h2>
<ul class="notes">
<li><b>New to the students.</b> Every isotope is real and is not in either SCORM package (lesson, checkpoints or graded sets), the half-life worksheet or the 2025 test. Daughters are computed by the packages' own model.</li>
<li><b>Retrieval first (Part A).</b> From memory, before any rule appears on the page.</li>
<li><b>Spacing (Part E).</b> The atomic structure review comes back at the end (atoms and ions, from a symbol or a name).</li>
<li><b>Calibration.</b> Students circle how sure they are for each part before checking; the Check yourself table sets that against the number right ("sure but wrong" is what to study).</li>
<li><b>Dual coding (Part B).</b> Picture to words (count the drawn nucleus, write its symbol) and words to picture (draw the daughter; write the daughter's counts on the decay picture). The legend sits beside the picture.</li>
<li><b>Worked example, then fading (Part C).</b> Each kind goes worked (with a self-explanation question), finish it (the tally given with blanks), then on your own; alpha and beta side by side so they can be compared.</li>
<li><b>Interleaving (Part D).</b> The first two questions mix alpha with beta and the three unknowns (particle, parent, daughter), so the student must choose the method. The alpha-or-beta table asks for the changes as the evidence (elaboration).</li>
<li><b>Plan for error.</b> The find-the-mistake question's three slips are the common misconceptions: alpha's 4 and 2 swapped, beta taking the atomic number down, the parent's symbol kept.</li>
<li><b>Desirable difficulty.</b> Counting the decays (protactinium-231 to lead-207) is a faded scaffold for a harder problem; the last questions ask why and how.</li>
<li><b>Notation</b> as in the packages: ⁴₂He (⁴₂α also accepted), ⁰₋₁β, parent and daughter.</li>
</ul>
<h3>Isotopes (decay mode at least 90%, NNDC NuDat 3)</h3>
<p class="small">${['B-12', 'Pu-240', 'Th-229', 'Cf-249', 'Cm-245', 'Lu-177', 'Ir-192', 'Sm-153', 'Pa-233', 'Es-253', 'Ac-227', 'Po-213', 'Th-231', 'Po-211', 'Ba-140', 'Fr-221', 'K-42', 'Rn-219', 'U-233', 'Hg-203', 'Br-82', 'Pa-231']
    .map((k) => { const o = iso(k), d = daughter(o); return o.name + ' (' + (o.mode === 'a' ? 'alpha' : 'beta') + ') → ' + elName(d.Z) + '-' + d.A; }).join('; ')}.
Protactinium-231's series: alpha, beta, alpha, alpha, alpha, alpha, beta, alpha, beta (6 alpha, 3 beta) to lead-207.</p>`;
}
function notes2() {
  return `<h2>Teacher notes: how this sheet is built</h2>
<ul class="notes">
<li><b>New to the students.</b> Every isotope is real and is not in either SCORM package, the half-life worksheet or the 2025 test. Half-lives are NNDC NuDat 3 values to 3 significant figures.</li>
<li><b>Whole half-lives only, no equations,</b> worked with the arrows as in the package. Sig figs are not judged in the package; the key gives the exact value and a 3-significant-figure rounding.</li>
<li><b>Retrieval and spacing (Part A).</b> The definition, the arrows and the "all gone after two half-lives" misconception from memory; the last question brings back the first handout (a beta decay equation).</li>
<li><b>Calibration.</b> How sure for each part, then the Check yourself table.</li>
<li><b>Dual coding (Part B).</b> Picture to words (two curves on one graph, read and compared) and words to picture (plot the curve from a half-life). Graphs in the style of the class worksheet; curve names are written on the curves, not in a legend.</li>
<li><b>Worked example, then fading (Part C).</b> Forward (mass left) worked with a self-explanation question; backward (mass at the start) with the half-lives and two boxes given.</li>
<li><b>Interleaving (Part D).</b> Six kinds in mixed order: time elapsed, a half-life in a smaller unit from atoms, an age from a percent, atoms to grams at the start, grams to atoms left, grams of daughter formed (with its equation). Each starts with "Finding:", so the student names the kind before working.</li>
<li><b>Plan for error (Part E).</b> Dividing by the number of half-lives instead of halving, and giving the fraction left as the fraction decayed.</li>
<li><b>Elaboration (Part F).</b> Why the half-life does not depend on the amount; why a sample is never all gone.</li>
<li><b>Moles</b> as in the package: the molar mass of one isotope is its mass number; Avogadro's number 6.02 × 10²³.</li>
</ul>
<h3>Isotopes and half-lives</h3>
<p class="small">${['Sc-46', 'Hg-203', 'Th-227', 'Au-199', 'Tb-160', 'Sb-125', 'Mn-56', 'Cu-66', 'Cl-36', 'Re-188', 'Mg-28', 'Ho-166', 'Ru-106']
    .map((k) => { const o = iso(k); return o.name + ' ' + hlText(o) + ' (' + (o.mode === 'a' ? 'alpha' : 'beta') + ')'; }).join('; ')}.</p>
<p class="small">Graph readings: accept within about 2.5 days (half a small square). Gold-199 curve: 80.0, 40.0, 20.0, 10.0, 5.00 g at 0, ${[1, 2, 3, 4].map((k) => (k * 3.14).toFixed(2)).join(', ')} days.</p>`;
}

/* ------------------------------------------------------------ the page */
const CSS = `
@page { size: Letter; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: "Times New Roman", "Liberation Serif", Tinos, Times, serif; font-size: 10.5pt; color: #000; line-height: 1.2; }
.page { width: 8.5in; height: 11in; padding: 0.4in 0.6in 0.3in; overflow: hidden; position: relative; page-break-after: always; }
.page:last-child { page-break-after: auto; }
header { display: flex; justify-content: space-between; font-size: 12pt; margin-bottom: 6px; }
header .line { display: inline-block; border-bottom: 1px solid #000; width: 2.3in; margin-left: 2px; margin-right: 8px; }
header .line.short { width: 0.6in; margin-right: 0; }
h1 { font-size: 13pt; text-align: center; margin: 2px 0 3px; letter-spacing: 0.02em; }
.keyband { color: ${red}; }
.directions { font-style: italic; margin: 0 0 2px; }
h2 { font-size: 11pt; margin: 6px 0 1px; display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
h2 .sub { font-weight: normal; font-style: italic; }
h2 .sure { font-weight: normal; font-size: 10pt; white-space: nowrap; }
h3 { font-size: 11pt; margin: 2px 0 2px; text-decoration: underline; font-weight: normal; }
.q { margin: 3px 0 2px; }
.qn { margin-right: 3px; }
.row { display: flex; gap: 0.25in; }
.row > .col { flex: 1 1 0; min-width: 0; }
.gcol { flex: 0 0 auto; }
.center { text-align: center; margin: 2px 0; }
.small { font-size: 9.5pt; }
math { font-family: "Times New Roman", "Liberation Serif", Tinos, Times, serif; font-size: 1.05em; }
.m { white-space: nowrap; }
.eq { white-space: nowrap; }
.bl { display: inline-block; border-bottom: 1px solid #000; text-align: center; min-height: 1.2em; vertical-align: bottom; padding: 0 2px; }
.sq { display: inline-flex; align-items: flex-end; justify-content: center; min-width: 3.4em; height: 2.1em; border-bottom: 1px solid #000; vertical-align: middle; padding: 0 2px; }
.work { position: relative; margin: 1px 0 2px; }
.work > .a { position: absolute; left: 14px; top: 2px; right: 2px; }
.a { color: ${red}; font-family: "Liberation Sans", Arial, sans-serif; font-size: 0.92em; }
table.grid { border-collapse: collapse; margin: 3px 0 3px 14px; }
table.grid th, table.grid td { border: 1px solid #000; padding: 1px 6px; height: 0.25in; text-align: center; font-weight: normal; }
table.grid tr:first-child th { font-weight: bold; white-space: nowrap; }
table.grid th { white-space: nowrap; }
table.grid td { min-width: 0.75in; }
table.grid td.wide { min-width: 2.9in; }
table.ions th { min-width: 1.3in; }
table.ions th:first-child { text-align: left; min-width: 0.9in; }
table.d1 th:first-child { min-width: 2.1in; }
table.d1 td { min-width: 1.3in; }
table.check td { min-width: 0.7in; }
table.check th, table.check td { height: 0.22in; padding: 1px 6px; }
table.check th:first-child { text-align: left; }
.pic { display: flex; gap: 8px; align-items: flex-start; margin-left: 14px; }
.picq { flex: 1; }
.drawbox { height: 0.85in; width: 2.7in; border: 1px solid #000; display: flex; align-items: center; gap: 8px; padding-left: 8px; margin-left: 14px; }
.legend { white-space: nowrap; font-size: 9.5pt; }
.legend svg { vertical-align: middle; }
svg text { font-family: "Liberation Sans", Arial, sans-serif; font-size: 10px; }
svg text.ax { font-size: 10.5px; font-weight: bold; }
svg text.title { font-size: 12px; font-weight: bold; fill: #1f3864; }
svg text.lab { font-size: 10.5px; font-weight: bold; }
svg text.small { font-size: 9px; }
.tally { padding: 0 0 0 14px; margin: 2px 0; }
.tally.wide { line-height: 1.9; }
.explain { font-style: italic; }
.miss { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px 12px; margin: 2px 0 4px 14px; }
.slip { margin: 2px 0 2px 14px; }
.arrows { display: flex; align-items: center; flex-wrap: nowrap; margin: 3px 0 3px 14px; }
.abox { display: inline-flex; align-items: flex-end; justify-content: center; min-width: 0.78in; height: 0.3in; border-bottom: 1px solid #000; padding: 0 3px; }
.col .abox { min-width: 0.56in; }
.col .arw { margin: 0 2px; }
.arw { display: inline-flex; flex-direction: column; align-items: center; margin: 0 5px; font-size: 13pt; line-height: 1; }
.arw small { font-size: 7.5pt; }
.probs { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 0.25in; }
.prob { padding: 2px 0; }
.finding { padding-left: 14px; }
.student { font-style: italic; margin: 2px 0 2px 14px; }
ul.notes { padding-left: 18px; margin: 4px 0; }
ul.notes li { margin: 3px 0; }
`;

function html(h) {
  const head = (k) => '<header><span>Honors Chemistry: Nuclear Chemistry</span><span>Name<span class="line"></span> Period<span class="line short"></span></span></header>' +
    '<h1>' + h.title.toUpperCase() + (KEY ? ' <span class="keyband">ANSWER KEY</span>' : '') + '</h1>';
  const dir = h.n === 1 ?
    'Do Part A from memory first. Before you check a part, circle how sure you were: 1 = guessing, 2 = fairly sure, 3 = sure.' :
    'Every problem is a whole number of half-lives: use the arrows (600 g → 300 g → 150 g), one arrow per half-life. Do Part A from memory first. Before you check a part, circle how sure you were: 1 = guessing, 2 = fairly sure, 3 = sure.';
  const pages = h.pages.map((p, i) => '<div class="page">' + (i === 0 ? head() + '<div class="directions">' + dir + '</div>' : '') + p + '</div>');
  if (KEY) pages.push('<div class="page">' + h.notes + '</div>');
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>' + h.title + (KEY ? ' (key)' : '') + '</title><style>' + CSS + '</style></head><body' + (KEY ? ' class="key"' : '') + '>' + pages.join('\n') + '</body></html>';
}

/* ------------------------------------------------------------ build and check */
(async () => {
  const OUT = [
    ['Alpha and Beta Decay - Practice Handout', handout1],
    ['Half-Life - Practice Handout', handout2]
  ];
  const docs = [];
  OUT.forEach(([name, make]) => {
    KEY = false; const s = html(make());
    KEY = true; const k = html(make());
    docs.push([name + '.pdf', s, 2], [name + ' - KEY.pdf', k, 3]);
    if (process.env.HTML) { fs.writeFileSync(path.join(process.env.HTML, name + '.html'), s); fs.writeFileSync(path.join(process.env.HTML, name + ' - KEY.html'), k); }
  });
  const EM = String.fromCharCode(0x2014);
  docs.forEach(([f, s]) => {
    check(s.indexOf(EM) < 0, f + ': an em dash');
    if (!/KEY/.test(f)) check(s.indexOf('class="a"') < 0, f + ': an answer in the student copy');
  });
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 3 });
  const walk = require('./walk.js');
  const os = require('os');
  const { execFileSync } = require('child_process');
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'handouts-'));
  /* LibreOffice (with libreoffice-math: without it the Word equations are not drawn at all and the page count is
   * too kind) counts the Word pages. Its own profile sets imported equations at 10 pt, about the text size as in Word;
   * its default, 12 pt, overstates every equation line. */
  const LO = path.join(TMP, 'lo');
  check(['/usr/lib/libreoffice/program/libsmlo.so', '/opt/libreoffice/program/libsmlo.so'].some((f) => fs.existsSync(f)),
    'libreoffice-math is not installed: the Word page counts would not see the equations (apt-get install libreoffice-math)');
  fs.mkdirSync(path.join(LO, 'user'), { recursive: true });
  fs.writeFileSync(path.join(LO, 'user', 'registrymodifications.xcu'), '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<oor:items xmlns:oor="http://openoffice.org/2001/registry" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">\n' +
    '<item oor:path="/org.openoffice.Office.Math/StandardFormat"><prop oor:name="BaseSize" oor:op="fuse"><value>10</value></prop></item>\n</oor:items>\n');
  for (const [f, s, want] of docs) {
    await page.setContent(s, { waitUntil: 'load' });
    const over = await page.evaluate(() => {
      const bad = [];
      document.querySelectorAll('.page').forEach((p, i) => { if (p.scrollHeight > p.clientHeight + 1) bad.push('page ' + (i + 1) + ' overflows by ' + (p.scrollHeight - p.clientHeight) + ' px'); });
      document.querySelectorAll('.work').forEach((w) => { const a = w.querySelector('.a'); if (a && a.offsetHeight > w.clientHeight + 2) bad.push('answer too tall for its space: ' + a.textContent.slice(0, 50)); });
      document.querySelectorAll('.page').forEach((p, i) => { if (p.scrollWidth > p.clientWidth + 1) bad.push('page ' + (i + 1) + ' too wide'); });
      return bad;
    });
    over.forEach((m) => FAIL.push(f + ': ' + m));
    const pages = await page.evaluate(() => document.querySelectorAll('.page').length);
    check(pages === want, f + ': ' + pages + ' pages, want ' + want);
    await page.pdf({ path: path.join(__dirname, f), format: 'Letter', printBackground: true, preferCSSPageSize: true });
    /* the Word version, from the same page */
    {
      const d = await page.evaluate(walk);
      const dir = path.join(TMP, f.replace(/\W+/g, '_'));
      fs.mkdirSync(dir);
      for (const im of d.imgs) await (await page.$('svg[data-img="' + im.k + '"]')).screenshot({ path: path.join(dir, im.k + '.png'), omitBackground: false });
      fs.writeFileSync(path.join(dir, 'page.json'), JSON.stringify(d));
      const docx = f.replace(/\.pdf$/, '.docx');
      execFileSync('python3', [path.join(__dirname, 'build_docx.py'), path.join(dir, 'page.json'), dir, path.join(__dirname, docx)], { stdio: 'inherit' });
      /* Word must keep the same number of pages: LibreOffice prints it to count them (Liberation Serif has Times' widths) */
      try {
        execFileSync('soffice', ['-env:UserInstallation=file://' + LO, '--headless', '--convert-to', 'pdf', '--outdir', dir, path.join(__dirname, docx)], { stdio: 'ignore', timeout: 120000 });
        const info = execFileSync('pdfinfo', [path.join(dir, docx.replace(/\.docx$/, '.pdf'))]).toString();
        const n = +info.match(/Pages:\s+(\d+)/)[1];
        check(n === want, docx + ': ' + n + ' pages in Word, want ' + want);
        if (process.env.SHOTS) execFileSync('pdftoppm', ['-r', '60', '-png', path.join(dir, docx.replace(/\.docx$/, '.pdf')), path.join(process.env.SHOTS, 'docx-' + docx.replace(/\.docx$/, ''))]);
      } catch (e) { console.warn('Could not count the Word pages (needs LibreOffice and pdfinfo): ' + e.message.split('\n')[0]); }
    }
    if (process.env.SHOTS) {
      await page.setViewportSize({ width: 816, height: 1056 });
      const els = await page.$$('.page');
      for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(process.env.SHOTS, f.replace(/\.pdf$/, '') + '-p' + (i + 1) + '.png') });
    }
  }
  await browser.close();
  if (FAIL.length) { console.error('FAILED:\n  ' + FAIL.join('\n  ')); process.exit(1); }
  console.log('Wrote ' + docs.map((d) => d[0] + ' (and .docx)').join(', ') + '. All checks passed.');
})();
