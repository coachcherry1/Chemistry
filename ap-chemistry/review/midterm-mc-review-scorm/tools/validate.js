/* validate.js: checks the AP midterm review before every commit. Run from the package folder: node tools/validate.js
 *
 * 1. data.js and the manifest are current (build/build.py --check), and the zip in dist/ holds the same files.
 * 2. The set: 60 items in the midterm's topic mix, one right answer and feedback on every wrong choice, a picture for
 *    every item; the spacing rules can be met (the player draws a random order for every run).
 * 3. Wording: no em dashes, "spontaneous", "no calculator", leftover markup or LaTeX; all math typeset (no "=", "×" or
 *    "Δ" outside MathML); AP units (kJ/mol_rxn); the class's spellings (colour, centre, favoured; the AP term "favorable"
 *    stays); the right answer is never the longest sentence choice.
 * 3b. The teacher's methods: an ICE table in every equilibrium explanation that needs one (rows that add up, signs that
 *    follow the equation), a BCA table for every reaction that goes to completion (A = B + C, changes in the ratio of the
 *    coefficients, one reactant used up), a PVnT table with particle collisions in every gas-law explanation, steps on t05.
 * 4. Every numeric or reasoned key is worked again here from numbers typed again (not read from items.py): the stem
 *    must hold those numbers, and the right choice must hold the answer.
 * 5. No run of the College Board practice exams' wording (in the repository). The teacher's midterm is checked too,
 *    but only when EXAM_TXT names a plain-text copy kept OUTSIDE the repository (the repository is public).
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const cp = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
let failures = 0;
const fail = (m) => { failures++; console.log("FAIL " + m); };
const ok = (m) => console.log("ok   " + m);

// ---------------------------------------------------------------- 1. build is current
try {
  cp.execFileSync("python3", [path.join(ROOT, "build", "build.py"), "--check"], { stdio: "pipe" });
  ok("data.js and imsmanifest.xml match build/items.py");
} catch (e) { fail("build/build.py --check: " + String(e.stdout || e.message).trim()); }

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(SRC, "data.js"), "utf8"), ctx);
const DATA = ctx.window.DATA;
const ITEMS = {};
DATA.items.forEach((it) => { ITEMS[it.id] = it; });

const zip = path.join(ROOT, "dist", "midterm-mc-review-v7.zip");
if (!fs.existsSync(zip)) fail("dist/midterm-mc-review-v7.zip is missing (run ./build.sh)");
else {
  for (const f of ["data.js", "player.js", "player.css", "index.html", "imsmanifest.xml"]) {
    const inZip = cp.execFileSync("unzip", ["-p", zip, f]);
    if (!inZip.equals(fs.readFileSync(path.join(SRC, f)))) fail("the zip's " + f + " differs from src/ (run ./build.sh)");
  }
  const list = cp.execFileSync("unzip", ["-Z1", zip]).toString().split("\n").filter((x) => x && !x.endsWith("/"));
  const srcFiles = [];
  (function walk(d, rel) {
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) walk(p, rel + f + "/"); else srcFiles.push(rel + f);
    }
  })(SRC, "");
  if (list.sort().join() !== srcFiles.sort().join()) fail("the zip and src/ hold different files");
  else ok("dist zip matches src/ (" + list.length + " files)");
}

// ---------------------------------------------------------------- helpers
/* The text of an HTML field with its MathML read out in one line: sub- and superscripts glued on ("NO<sub>2</sub>" and
   "NO_2" in MathML both read "NO2"), a fraction as "(a)/(b)", a root as "√(x)"; block elements and line breaks become
   spaces. The MathML comes from build/tex.js, so a small tag parser is enough. */
const VOID = /^(br|img|hr|input|meta|link)$/i;
const BLOCK = /^(br|div|p|li|ol|ul|td|th|tr|table|caption|figure)$/i;
function tree(html) {
  const root = { name: "#root", kids: [] }, stack = [root];
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*?)(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(String(html || "")))) {
    if (m[5] != null) { stack[stack.length - 1].kids.push(m[5]); continue; }
    if (m[1]) {
      if (stack[stack.length - 1].name.toLowerCase() !== m[2].toLowerCase()) throw new Error("tag mismatch at </" + m[2] + ">");
      stack.pop(); continue;
    }
    const node = { name: m[2], attrs: m[3], kids: [] };
    stack[stack.length - 1].kids.push(node);
    if (!m[4] && !VOID.test(m[2])) stack.push(node);
  }
  if (stack.length !== 1) throw new Error("unclosed <" + stack[stack.length - 1].name + ">");
  return root;
}
function said(n) {
  if (typeof n === "string") return n;
  const k = n.kids.map(said);
  if (n.name === "mfrac") return "(" + k[0] + ")/(" + k[1] + ")";
  if (n.name === "msqrt") return "√(" + k.join("") + ")";
  if (n.name === "mspace") return " ";
  if (BLOCK.test(n.name)) return " " + k.join("") + " ";
  return k.join("");
}
function plain(html) {
  return said(tree(html)).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
}
const tight = plain;
/* the HTML of a field with every <math> element taken out: what is left must hold no math */
const unmath = (html) => String(html || "").replace(/<math[\s\S]*?<\/math>/g, " ").replace(/<[^>]+>/g, " ");
const stemOf = (id) => tight(ITEMS[id].stem + " " + (ITEMS[id].table || []).map((r) => r.join(" ")).join(" "));
const rightOf = (id) => tight(ITEMS[id].choices.find((c) => c.ok).t);
const wrongsOf = (id) => ITEMS[id].choices.filter((c) => !c.ok).map((c) => tight(c.t));
function sig(x, n) { return Number(x.toPrecision(n)); }

// ---------------------------------------------------------------- 2. the set
/* v7: the first 45 in the midterm's mix (EQ 13, AB 8, KI 7, GA 6, TH 6, ST 5) and 15 more in about the same ratio */
const WANT = { EQ: 17, AB: 11, KI: 9, GA: 8, TH: 8, ST: 7 }, TOTAL = 60;
const counts = {};
DATA.items.forEach((it) => { counts[it.s] = (counts[it.s] || 0) + 1; });
if (DATA.items.length !== TOTAL) fail("expected " + TOTAL + " items, found " + DATA.items.length);
for (const k of Object.keys(WANT)) if (counts[k] !== WANT[k]) fail(`strand ${k}: ${counts[k]} items, want ${WANT[k]}`);
if (Object.keys(counts).some((k) => !WANT[k])) fail("unknown strand in " + JSON.stringify(counts));
if (new Set(DATA.items.map((i) => i.id)).size !== DATA.items.length) fail("duplicate item ids");
ok(TOTAL + " items: " + Object.keys(WANT).map((k) => k + " " + counts[k]).join(", "));

const usedImgs = new Set();
function checkImg(spec, where) {
  if (!spec) return;
  const p = path.join(SRC, spec.src);
  if (!fs.existsSync(p)) { fail(where + ": missing " + spec.src); return; }
  usedImgs.add(spec.src);
  const head = fs.readFileSync(p).subarray(0, 24);
  const w = head.readUInt32BE(16), h = head.readUInt32BE(20);
  if (Math.floor(w / 2) !== spec.w || Math.floor(h / 2) !== spec.h) fail(where + ": " + spec.src + " size does not match data.js");
  if (!spec.alt || spec.alt.length < 12) fail(where + ": " + spec.src + " needs alt text");
  if (/[_^{}]/.test(spec.alt)) fail(where + ": alt text has markup: " + spec.alt);
}
for (const it of DATA.items) {
  const w = it.id;
  if (!it.stem || !it.explain) fail(w + ": stem or explanation missing");
  if (it.choices.length !== 4) fail(w + ": " + it.choices.length + " choices");
  if (it.choices.filter((c) => c.ok).length !== 1) fail(w + ": must have exactly one right answer");
  const texts = it.choices.map((c) => tight(c.t));
  if (new Set(texts).size !== texts.length) fail(w + ": two choices read the same");
  for (const c of it.choices) {
    if (c.ok) continue;
    const fb = plain(c.fb);
    if (fb.length < 40) fail(w + ": feedback too short on '" + plain(c.t) + "'");
    if (/^(incorrect|wrong|no)[.,!:]/i.test(fb)) fail(w + ": feedback must name the slip, not only say it is wrong");
  }
  const pic = it.img || it.eimg || it.choices.every((c) => c.img);
  if (!pic) fail(w + ": no picture in the stem, the explanation or the choices");
  if (it.grid && !it.choices.every((c) => c.img)) fail(w + ": grid item without a picture on every choice");
  if (!it.grid && it.choices.some((c) => c.img)) fail(w + ": picture choices need grid");
  checkImg(it.img, w); checkImg(it.eimg, w);
  it.choices.forEach((c, k) => checkImg(c.img, w + " choice " + k));
}
for (const f of fs.readdirSync(path.join(SRC, "img"))) if (!usedImgs.has("img/" + f)) fail("img/" + f + " is not used");
ok("every item: 4 choices, 1 key, feedback on each wrong choice, a picture; every image used, sized and described");

if ("order" in DATA) fail("data.js holds a fixed order: every run draws its own (makeOrder in src/player.js)");
{
  /* the rules makeOrder keeps can be met: no strand over half the set, APART groups of known ids */
  const per = {};
  DATA.items.forEach((it) => { per[it.s] = (per[it.s] || 0) + 1; });
  const most = Math.max(...Object.values(per));
  if (most > Math.ceil(DATA.items.length / 2)) fail("a strand holds " + most + " of " + DATA.items.length + ": neighbours would share it");
  for (const g of DATA.apart) {
    if (g.length < 2 || !g.every((id) => ITEMS[id])) fail("APART names an unknown id: " + g.join(", "));
  }
  if (!(DATA.minGap >= 2 && DATA.minGap < DATA.items.length / 2)) fail("MIN_GAP " + DATA.minGap + " cannot be met");
  if (!/function makeOrder/.test(fs.readFileSync(path.join(SRC, "player.js"), "utf8"))) fail("player.js has no makeOrder");
}
ok("no fixed order: each run is drawn at random; the largest strand fits, " + DATA.apart.map((g) => g.join("/")).join(", ") +
  " at least " + DATA.minGap + " apart (orders checked by the walkthrough)");

// ---------------------------------------------------------------- 3. wording
const textFiles = ["build/items.py", "build/build.py", "build/figures.py", "src/player.js", "src/player.css", "src/index.html",
  "src/data.js", "tools/validate.js", "README.md", "LEARNING_REVIEW.md", "ANSWER_KEY.md"]
  .concat(fs.readdirSync(path.join(ROOT, "tools")).map((f) => "tools/" + f));
for (const f of new Set(textFiles)) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) continue;
  const t = fs.readFileSync(p, "utf8");
  if (t.includes("\u2014")) fail(f + ": em dash");
  if (/spontaneous/i.test(t) && f !== "tools/validate.js") fail(f + ": 'spontaneous' (say thermodynamically favorable)");
}
const studentText = [];
for (const it of DATA.items) {
  studentText.push([it.id + " stem", it.stem], [it.id + " explanation", it.explain]);
  (it.table || []).forEach((r) => studentText.push([it.id + " table", r.join(" ")]));
  (it.steps || []).forEach((x) => studentText.push([it.id + " step", x]));
  it.choices.forEach((c) => { studentText.push([it.id + " choice", c.t]); if (c.fb) studentText.push([it.id + " feedback", c.fb]); });
}
studentText.push(["reference", DATA.reference], ["intro", DATA.allowed + " " + DATA.subject]);
for (const [where, html] of studentText) {
  let t;
  try { t = plain(html); } catch (e) { fail(where + ": " + e.message); continue; }
  if (/[_^{}$\\]/.test(t)) fail(where + ": markup or LaTeX left over: " + t.slice(0, 80));
  /* the teacher: LaTeX on all math, so every equation, product, comparison or K expression is typeset */
  const bare = unmath(html).replace(/&nbsp;/g, " ");
  const loose = bare.match(/[=×≈÷√±]|&lt;|&gt;|Δ|\b[KQ](?:P|c|a|b|w|sp)\b|\^/);
  if (loose) fail(where + ": math outside LaTeX ('" + loose[0] + "'): " + bare.replace(/\s+/g, " ").trim().slice(0, 80));
  if (/no calculator|without a calculator|calculator is not/i.test(t)) fail(where + ": calculators are allowed");
  if (/\b(color|colors|center|centered|neighbor|vapor|favored|favors|favoring)\b/i.test(t)) fail(where + ": American spelling: " + t.slice(0, 80));
  if (/kJ\s*\/\s*mol(?!rxn)|\(kJ\)\/\(mol(?!rxn)/.test(t)) fail(where + ": write kJ/mol_rxn: " + t.slice(0, 80));
  if (/\bspontaneous/i.test(t)) fail(where + ": 'spontaneous'");
  /* the teacher: Graham's law is outside the AP course; effusion is explained by KMT and speed, never a square-root ratio */
  if (/graham/i.test(t)) fail(where + ": Graham's law is not in the AP course");
}
for (const it of DATA.items) if (it.s === "GA" && /<msqrt/.test(it.explain + it.choices.map((c) => c.t + (c.fb || "")).join(" "))) {
  fail(it.id + ": a square root in a gas explanation (Graham's law is not in the AP course)");
}
ok("no em dashes, 'spontaneous', calculator bans, leftover markup or untypeset math; kJ/mol_rxn; the class's spellings; no Graham's law");

// ---------------------------------------------------------------- 3b. the teacher's methods
/* ICE tables for the equilibrium calculations, worked again here: the C row follows the coefficients with one sign for the
   reactants and the other for the products, E = I + C in every column, and a numeric E row is the E row at its x. */
function findAll(n, pred, out = []) { if (typeof n !== "string") { if (pred(n)) out.push(n); n.kids.forEach((k) => findAll(k, pred, out)); } return out; }
const classOf = (n) => ((/class="([^"]*)"/.exec(n.attrs || "") || [])[1] || "").split(" ");
const cellText = (n) => said(n).replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
function workTables(it, kind) {
  return findAll(tree(it.explain), (n) => n.name === "table" && classOf(n).includes(kind)).map((t) =>
    findAll(t, (n) => n.name === "tr").map((tr) => tr.kids.filter((c) => typeof c !== "string")
      .map((c) => ({ op: classOf(c).includes("op"), t: cellText(c) }))));
}
const norm = (x) => x.replace(/\s+/g, "").replace(/−/g, "-");
const ICE = ["e01", "e06", "e10", "e12", "e13", "e17", "a09"], PVNT = ["e09", "g01", "g03", "g06", "g10"], BCA = ["a10", "s08"];
let iceChecked = 0;
for (const id of ICE) {
  const ts = workTables(ITEMS[id], "ice");
  if (ts.length !== 1) { fail(id + ": wants one ICE table, has " + ts.length); continue; }
  const [head, ...rows] = ts[0];
  const cols = [], arrow = head.findIndex((c) => c.op && c.t === "⇌");
  head.forEach((c, k) => { if (k > 0 && !c.op) cols.push({ k, coef: Number((/^(\d+)\s/.exec(c.t) || [0, 1])[1]), side: k < arrow ? "r" : "p" }); });
  const row = (label) => rows.find((r) => r[0].t === label);
  const [I, Cr, E] = ["I", "C", "E"].map(row);
  if (!I || !Cr || !E) { fail(id + ": ICE rows I, C and E"); continue; }
  const signs = { r: new Set(), p: new Set() };
  for (const c of cols) {
    const i = norm(I[c.k].t), ch = norm(Cr[c.k].t), e = norm(E[c.k].t);
    const m = /^([+-])(\d*)x$/.exec(ch);
    if (!m || Number(m[2] || 1) !== c.coef) { fail(`${id}: C cell "${Cr[c.k].t}" does not follow the coefficient ${c.coef}`); continue; }
    signs[c.side].add(m[1]);
    const want = i === "0" ? (m[1] === "+" ? ch.slice(1) : ch) : i + ch;
    if (e !== want) fail(`${id}: E cell "${E[c.k].t}" is not I + C ("${want}")`);
  }
  if (signs.r.size !== 1 || signs.p.size !== 1 || [...signs.r][0] === [...signs.p][0]) fail(id + ": the C row's signs do not follow the reaction's direction");
  for (const r of rows.filter((r) => /^E,/.test(r[0].t))) {
    const x = Number((/x[=≈]([\d.]+)/.exec(norm(r[0].t)) || [])[1]);
    if (!(x > 0)) { fail(id + ": numeric E row without x"); continue; }
    for (const c of cols) {
      const expr = norm(E[c.k].t).replace(/(\d)x/g, "$1*x");
      const v = Function("x", "return " + expr)(x);
      const shown = Number(norm(r[c.k].t).replace(/^≈/, ""));
      if (Math.abs(v - shown) > 0.005 + 0.01 * Math.abs(v)) fail(`${id}: at x = ${x} the E cell ${E[c.k].t} is ${v}, the table shows ${r[c.k].t}`);
    }
  }
  iceChecked++;
}
for (const id of ["e06", "e17"]) if (!workTables(ITEMS[id], "ice")[0] || !workTables(ITEMS[id], "ice")[0].some((r) => /^E,/.test(r[0].t))) fail(id + ": the ICE table needs its numeric E row");
/* BCA tables (Before, Change, After) for reactions that go to completion: A = B + C in every column, the changes in the
   ratio of the coefficients (reactants down, products up), and at least one reactant used up (the limiting reactant). */
const num = (t) => Number(norm(t));
for (const id of BCA) {
  const ts = workTables(ITEMS[id], "bca");
  if (ts.length !== 1) { fail(id + ": wants one BCA table, has " + ts.length); continue; }
  const [head, ...rows] = ts[0];
  const arrow = head.findIndex((c) => c.op && c.t === "→");
  const row = (label) => rows.find((r) => r[0].t === label);
  const [B, Cr, A] = ["B", "C", "A"].map(row);
  if (arrow < 0 || !B || !Cr || !A) { fail(id + ": BCA table needs →, and rows B, C and A"); continue; }
  const per = new Set(), used = [];
  head.forEach((c, k) => {
    if (k === 0 || c.op || B[k].t === "") return;
    const coef = Number((/^(\d+)\s/.exec(c.t) || [0, 1])[1]), side = k < arrow ? -1 : 1;
    const b = num(B[k].t), ch = num(Cr[k].t), a = num(A[k].t);
    if (Math.abs(b + ch - a) > 0.005) fail(`${id}: ${c.t} B ${B[k].t} + C ${Cr[k].t} is not A ${A[k].t}`);
    if (Math.sign(ch) !== side) fail(`${id}: ${c.t} changes the wrong way (${Cr[k].t})`);
    per.add((Math.abs(ch) / coef).toFixed(3));
    if (side < 0) used.push(a);
  });
  if (per.size !== 1) fail(id + ": the C row is not in the ratio of the coefficients");
  if (!used.some((a) => Math.abs(a) < 1e-9)) fail(id + ": no reactant is used up in the BCA table");
  if (used.some((a) => a < -1e-9)) fail(id + ": a reactant goes below zero");
}
for (const id of PVNT) {
  const ts = workTables(ITEMS[id], "pvnt");
  if (ts.length < 1 || ts.length > 2) { fail(id + ": wants one PVnT table (two for two gases), has " + ts.length); continue; }
  for (const t of ts) {
    if (t.map((r) => r[0].t).join("|") !== "|Initial (1)|Final (2)|Change" || t[0].slice(1).map((c) => c.t).join("") !== "PVnT") fail(id + ": PVnT table layout");
  }
  if (!/\b(hit|hits|collid\w*|collision\w*)\b/.test(plain(ITEMS[id].explain))) fail(id + ": explain the gas law with particles hitting the walls (KMT)");
}
for (const it of DATA.items) {
  if (it.s === "GA" && /\bPVnT\b/.test(plain(it.explain)) && !PVNT.includes(it.id)) fail(it.id + ": a PVnT table not in the PVNT list");
  if (/ICE table/.test(plain(it.explain)) && !ICE.includes(it.id)) fail(it.id + ": an ICE table not in the ICE list");
  if (/BCA table/.test(plain(it.explain)) && !BCA.includes(it.id)) fail(it.id + ": a BCA table not in the BCA list");
}
const t05 = ITEMS.t05;
if (!t05.steps || t05.steps.length < 3) fail("t05: the scaffold steps are missing");
else if (!t05.steps.every((x, k) => plain(t05.explain).includes("Step " + (k + 1)))) fail("t05: the explanation should answer each step");
if (DATA.items.filter((it) => it.steps).some((it) => it.id !== "t05")) fail("steps on an item other than t05: add it to this check");
ok(iceChecked + " ICE tables worked again (C from the coefficients, E = I + C, e06's and e17's numbers at x); " + BCA.length +
   " BCA tables (A = B + C, the ratio, one reactant used up); " + PVNT.length +
   " PVnT tables with collisions; t05 steps answered in its explanation");

/* The right answer must not give itself away by being the one long, careful sentence. */
for (const it of DATA.items) {
  if (it.grid) continue;
  const lens = it.choices.map((c) => plain(c.t).length);
  const r = it.choices.findIndex((c) => c.ok);
  const others = lens.filter((_, k) => k !== r);
  if (lens[r] >= 25 && lens[r] > Math.max(...others)) fail(it.id + ": the right answer is the longest choice");
  const words = it.choices.map((c) => plain(c.t).split(/[ ,:]/)[0]);
  const lead = {};
  words.forEach((w) => { lead[w] = (lead[w] || 0) + 1; });
  if (/^(Yes|No)$/.test(words[r]) && lead[words[r]] === 1 && Object.keys(lead).length === 2) fail(it.id + ": the key is the only '" + words[r] + "'");
}
ok("the right answer is never the longest sentence choice, nor the odd one out of Yes/No");

// ---------------------------------------------------------------- 4. keys worked again
/* Each check: the numbers typed again here must appear in the stem, and the answer worked from them must be in the
   right choice (and in no wrong one). Figure readings (a pressure plateau, an equivalence volume) are typed again from
   the drawing's model and named as such. */
const KEYS = {
  e01: () => { const Q = 0.20 ** 2 * 1.0 / 0.40 ** 2; return { needs: ["0.40", "0.20", "1.0"], want: Q < 0.40 ? "QP < KP" : "QP > KP" }; },
  e02: () => ({ needs: ["N2(g) + O2(g)", "2 NO(g)", "+181"], want: "Adding more O2(g)" }),   // equal gas moles: volume does nothing
  e15: () => {
    // molecules counted again from the drawing's model: N2O4 at t0 to t3; each N2O4 that breaks apart makes 2 NO2
    const N = [9, 6, 4, 4], D = N.map((n) => 2 * (9 - n));
    const trap = N[1] === D[1];   // equal numbers at t1, still changing: not equilibrium
    const first = N.findIndex((n, i) => i < 3 && n === N[i + 1] && D[i] === D[i + 1]);   // the counts stop changing
    return { needs: ["N2O4(g) ⇌ 2 NO2(g)", "four times", "first reached equilibrium"], want: trap && first === 2 ? "At t2, because the numbers of N2O4 and NO2 molecules do not change from t2 to t3." : "?" };
  },
  e04: () => ({ needs: ["more Cl2(g) is injected", "temperature is held constant"], want: "The concentration of PCl5 will increase." }),   // Q > K: the reverse reaction makes PCl5
  e05: () => ({ needs: ["C2H5OH(l)"], want: String(sig(0.078, 1)), note: "plateau 0.078 atm (figure)" }),
  e06: () => { const x = 3.5 - 3.0; const K = (2 * x) ** 2 * x / (3.0 - 2 * x) ** 2; return { needs: ["3.0 atm", "3.5 atm"], want: K.toFixed(2) }; },
  e07: () => ({ needs: ["49", "0.20 atm"], want: sig(Math.sqrt(49 * 0.2 * 0.2), 2) + " atm" }),
  e08: () => ({ needs: ["hot-water", "blue", "pink"], want: "The forward reaction is endothermic." }),
  e09: () => ({ needs: ["He(g)", "volume and the temperature are held constant"], want: "None of the three partial pressures changes." }),
  e10: () => { const Q = 2.0 ** 2 / (1.0 * 0.50 ** 3); return { needs: ["0.50", "1.0 M", "0.50 M", "2.0 M"], want: "decrease, because Q " + (Q > 0.50 ? ">" : "<") }; },
  e11: () => ({ needs: ["AgCl(s) + 2 NH3(aq)"], want: "K = (Ksp)/(K1)" }),
  e12: () => ({ needs: ["4.6 × 109", "1.0 mol", "1.0 mol"], want: "[COCl2] > [Cl2]" }),
  e13: () => { const Q = 0.10 ** 2 * 0.10 / 0.10 ** 2; return { needs: ["2.0 × 10−3", "0.10 mol"], want: Q > 2.0e-3 ? "NOBr(g)" : "NO(g)" }; },
  a01: () => {
    const Ka1 = 5.9e-2, Ka2 = 6.4e-5, c = 0.50;   // each ion 0.50 M after mixing equal volumes of 1 M
    const conc = { "Na+": 1.5, "HC2O4−": c, "C2O4 2−": c, H2C2O4: Ka2 * c / Ka1 };
    const low = Object.keys(conc).reduce((a, b) => (conc[a] < conc[b] ? a : b));
    return { needs: ["5.9 × 10−2", "6.4 × 10−5", "1 M NaHC2O4", "1 M Na2C2O4"], want: low };
  },
  a02: () => {
    const pKa = -Math.log10(5.6e-10);   // NH4+: 10 mmol with 5 mmol OH- gives a 1 : 1 buffer, pH = pKa
    return { needs: ["5.6 × 10−10", "4.0 × 10−4"], want: Math.round(pKa) === 9 ? "100. mL of 0.10 M NH4Cl and 50. mL of 0.10 M NaOH" : "?" };
  },
  a03: () => ({ needs: ["25.0 mL", "0.100 M NaOH"], want: String(Math.round(5.2)), note: "pKa 5.2 at 12.5 mL (figure)" }),
  a04: () => ({ needs: ["0.100 M HCl"], want: "A weak base was titrated with a strong acid, as shown by the equivalence point below pH 7.", note: "equivalence near pH 5 (figure)" }),
  a05: () => {
    const nAcid = 25.0 * 0.10, nOH = 40.0 * 0.10, V = 50.0 + 40.0;   // Veq 25.0 mL and S at 40.0 mL (figure)
    const ions = { "K+": nOH / V, "NO3−": nAcid / V, "OH−": (nOH - nAcid) / V };
    ions["H+"] = 1e-14 / ions["OH−"];
    const big = Object.keys(ions).filter((k) => ions[k] > 0.01);
    return { needs: ["50.0 mL", "0.10 M KOH"], want: big.length === 3 && !big.includes("H+") ? "K+ , NO3− and OH− only" : "?", note: "S at 40.0 mL (figure)" };
  },
  a06: () => { const nAcid = 25.0 * 0.10; return { needs: ["0.20 M KOH", "50.0 mL"], want: (nAcid / 0.20).toFixed(1) + " mL instead of 25.0 mL" }; },
  a07: () => ({ needs: ["3.2 × 10−3"], want: "HB(aq)" }),
  a08: () => ({ needs: ["HF(aq)", "NaF(aq)", "NaOH"], want: "HF + OH− → F− + H2O" }),
  k01: () => ({ needs: ["HCl is in excess"], want: "more concentrated" }),
  k02: () => { const f = 0.5 ** 2 * 3; return { needs: ["k[NO]2[H2]", "halved", "tripled"], want: f === 0.75 ? "(3)/(4)" : "?" }; },
  k03: () => ({ needs: ["NO2(g) + CO(g)"], want: "The C end of CO strikes an O atom of NO2." }),
  k04: () => ({ needs: ["NO2Cl(g) → NO2(g) + Cl(g) (slow)"], want: "Rate = k[NO2Cl]" }),
  k05: () => ({ needs: ["(fast)", "(slow)", "−47"], want: "Two peaks, the second higher above the valley; products below reactants" }),
  k06: () => ({ needs: ["20 °C"], want: "Warming the HCl(aq) to 40 °C" }),
  k08: () => {
    // orders from the initial rates typed again, then the mechanism whose slow step has those reactants
    const t = [[0.10, 0.10, 1.0e-3], [0.20, 0.10, 2.0e-3], [0.10, 0.20, 1.0e-3]];
    const m = Math.round(Math.log(t[1][2] / t[0][2]) / Math.log(t[1][0] / t[0][0]));
    const n = Math.round(Math.log(t[2][2] / t[0][2]) / Math.log(t[2][1] / t[0][1]));
    const slow = { "Mechanism 1": [1, 1], "Mechanism 2": [1, 0] };   // orders in (CH3)3CBr and OH- of each rate-setting step
    const fit = Object.keys(slow).filter((k) => slow[k][0] === m && slow[k][1] === n);
    return { needs: ["0.20", "2.0 × 10−3", "(slow)", "(fast)"], want: fit.length === 1 ? fit[0] + ", because its slow step" : "?" };
  },
  g01: () => { const f = (1.0 / 3.0) * (600 / 300); return { needs: ["300 K to 600 K", "1.0 atm to 3.0 atm"], want: f < 1 ? "The volume decreases" : "?" }; },
  g07: () => {
    // thermal equilibrium: the final temperature typed again from q lost = q gained; equal temperatures, equal average KE
    const Tf = (100.0 * 0.385 * 95.0 + 50.0 * 4.18 * 23.0) / (100.0 * 0.385 + 50.0 * 4.18);
    return { needs: ["100.0 g", "95.0 °C", "50.0 g", "23.0 °C", "0.385", "4.18", Tf.toFixed(1) + " °C"], want: "the same average kinetic energy" };
  },
  g03: () => { const f = (1.00 / 0.250) * (240 / 300); return { needs: ["1.00 atm", "300. K", "0.250 atm", "240. K"], want: "increase by a factor of " + f.toFixed(2) }; },
  g04: () => ({ needs: ["CH4(g)", "SO2(g)", "25 °C"], want: 16.04 < 64.06 ? "CH4, because" : "?" }),   // same KE, lighter is faster
  g05: () => ({ needs: ["He(g) and Ar(g)"], want: "Curve X is He" }),
  g06: () => { const ratio = (1 + 3) / 2; return { needs: ["2 NH3(g) → N2(g) + 3 H2(g)", "800 K"], want: ratio === 2 ? "2P1" : "?" }; },
  t01: () => ({ needs: ["50.0 mL", "100.0 mL"], want: "Y = 2X" }),
  t02: () => {
    const nAl = 2.7 / 27.0, need = nAl / 2;
    const lim1 = 16.0 / 160 >= need ? "Al" : "Fe2O3", lim2 = 32.0 / 160 >= need ? "Al" : "Fe2O3";
    const q = (nAl / 2) * 852;
    return { needs: ["−852", "2.7 g", "16.0 g", "32.0 g", "27.0 g/mol", "160. g/mol"], want: lim1 === lim2 ? "Limiting reactant: " + lim1 + "; q = " + Math.round(q) + " kJ" : "?" };
  },
  t03: () => { const dG = 178 - 298 * 0.161; return { needs: ["+178", "+161"], want: dG > 0 ? "No, because ΔH° is greater than TΔS°" : "?" }; },
  t04: () => ({ needs: ["+57", "+176"], want: "Products higher than reactants by 57 kJ" }),
  t05: () => ({ needs: ["steam is cooled"], want: "ΔH negative, ΔS negative", note: "segment X is the freezing plateau (figure)" }),
  t06: () => ({ needs: ["+25.7", "thermodynamically favorable"], want: "It must be positive, since ΔG° is negative and ΔH° is positive." }),
  s01: () => ({ needs: ["KNO3(aq)"], want: "K2SO4 with half the molarity", note: "vessel 1: 4 K+ and 4 NO3−; vessel 2: 4 K+ and 2 SO4 2− (figure)" }),
  s02: () => {
    const N2 = 3, H2 = 6, used = H2 / 3, NH3 = 2 * used;   // H2 limits
    return { needs: ["N2(g) + 3 H2(g) → 2 NH3(g)"], want: `${NH3} NH3 molecules and ${N2 - used} N2 molecule`, note: "3 N2 and 6 H2 (figure)" };
  },
  s06: () => {
    const nAgCl = 0.736 / 143.32, gNaCl = nAgCl * 58.44, pct = (gNaCl / 0.500) * 100;   // 1 Cl- per NaCl, 1 AgCl per Cl-
    return { needs: ["0.500 g", "0.736 g", "NaCl 58.44", "AgCl 143.32", "NaCl(s) and KNO3(s)"], want: pct.toFixed(1) + "%" };
  },
  s04: () => ({ needs: ["CuSO4(aq)", "zinc"], want: "Zn(s) + Cu2+(aq) → Zn2+(aq) + Cu(s)" }),
  s05: () => {
    const n = [4.8 / 12.01, 1.0 / 1.008, 2.8 / 14.01], small = Math.min(...n);
    const r = n.map((x) => Math.round(x / small));
    return { needs: ["4.8 g of C", "1.0 g of H", "2.8 g of N"], want: `C${r[0]}H${r[1]}${r[2] === 1 ? "N" : "N" + r[2]}` };
  },
  // ---- v7
  e16: () => {
    const K = [0.025, 1.3, 18];   // KP at 800, 1000 and 1200 K read again from the graph's model
    const rising = K[1] > K[0] && K[2] > K[1];
    return { needs: ["C(s) + H2O(g) ⇌ CO(g) + H2(g)", "three temperatures"], want: rising ? "It is endothermic, because KP rises as the temperature rises" : "?", note: "KP 0.025, 1.3, 18 (figure)" };
  },
  e17: () => {
    const x = 1.00 - 0.60;   // A2 falls from 1.00 to its plateau 0.60 atm (figure); B2 starts at 0.60 atm
    const a2 = 1.00 - x, b2 = 0.60 - x, ab = 2 * x, f = (v) => v.toFixed(2);
    return { needs: ["A2(g) + B2(g) ⇌ 2 AB(g)", "evacuated"], want: `KP=((${f(ab)})2)/((${f(a2)})(${f(b2)}))`, note: "plateaus from the graph" };
  },
  e18: () => {
    const dn = (1 + 3) - (1 + 1), factor = 2 ** dn;   // every partial pressure doubles
    return { needs: ["CH4(g) + H2O(g) ⇌ CO(g) + 3 H2(g)", "half of what it was"], want: (factor > 1 ? "It increases" : "?") + ", because halving the volume makes QP=" + factor + "KP" };
  },
  e19: () => {
    // K = kf/kr = 2 with [Fe3+] = [SCN-] = [FeSCN2+] = 0.5; 1.0 of SCN- added: (0.5 + y)/((0.5 - y)(1.5 - y)) = 2
    const y = (5 - Math.sqrt(25 - 8)) / 4, before = 0.5 * 0.5, after = 0.5 * (0.5 + y);
    return { needs: ["Fe3+(aq) + SCN−(aq) ⇌ FeSCN2+(aq)", "KSCN(s)"], want: after > before ? "Forward jumps, then falls; reverse rises; equal at a higher rate" : "?" };
  },
  a09: () => {
    // diluted tenfold: [H+] falls (the pH rises) although a larger fraction of the acid ionizes (the shift toward the ions)
    const Ka = 1.3e-5, H = (c) => (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * c)) / 2;
    const pH = H(0.010) < H(0.10) ? "increases" : "decreases", pct = H(0.010) / 0.010 > H(0.10) / 0.10 ? "increases" : "decreases";
    return { needs: ["10.0 mL", "0.10 M", "Ka=1.3×10−5", "100.0 mL", "0.010 M"], want: `The pH ${pH}, and the percent ionization ${pct}` };
  },
  a10: () => {
    const nH = 30.0 * 0.300, nOH = 60.0 * 0.120, pH = -Math.log10((nH - nOH) / (30.0 + 60.0));
    return { needs: ["30.0 mL of 0.300 M HBr(aq)", "60.0 mL of 0.120 M KOH(aq)"], want: pH.toFixed(2) };
  },
  a11: () => {
    const same = 25.0 * 0.10 === 25.0 * 0.10;   // equal moles of acid need equal moles of OH-; CHO2- makes the pH > 7
    return { needs: ["25.0 mL", "0.10 M HCl(aq)", "0.10 M formic acid", "Ka=1.8×10−4", "0.10 M NaOH(aq)"], want: same ? "Same volume of NaOH; the pH is higher for HCHO2" : "?" };
  },
  k09: () => {
    const c = [0.080, 0.040, 0.020, 0.010, 0.005];   // every 40 min (the graph's model)
    const halves = c.slice(1).every((v, i) => Math.abs(v / c[i] - 0.5) < 1e-9);
    return { needs: ["SO2Cl2(g) → SO2(g) + Cl2(g)"], want: halves ? "First order, because every half-life is the same length, 40 min" : "?", note: "0.080 M halving every 40 min (figure)" };
  },
  k10: () => ({ needs: ["C2H4(g) + H2(g) → C2H6(g)", "at the same temperature"], want: "Platinum provides a path with a lower Ea, so more of the collisions have enough energy" }),
  g08: () => {
    const n = { N2: 6, Ar: 3, CO2: 3 };   // the particle diagram
    return { needs: ["2.40 atm", "CO2(g)"], want: (n.CO2 / (n.N2 + n.Ar + n.CO2) * 2.40).toFixed(2) + " atm", note: "6 N2, 3 Ar, 3 CO2 (figure)" };
  },
  g10: () => {
    const he = 4.00 * 1.00 / (1.00 + 3.00), ar = 0.800 * 3.00 / (1.00 + 3.00);   // each gas spreads into 4.00 L (Boyle)
    return { needs: ["1.00 L flask holds He(g) at 4.00 atm", "3.00 L flask holds Ar(g) at 0.800 atm", "temperature held constant"],
      want: (he + ar).toFixed(2) + " atm" };
  },
  t07: () => {
    const q = (50.0 + 2.00) * 4.18 * (31.2 - 21.0), dH = -q / 1000 / (2.00 / 40.00);   // the solution warms: exothermic
    return { needs: ["2.00 g of NaOH(s)", "40.00 g/mol", "50.0 g of water", "21.0 °C to 31.2 °C", "4.18"], want: "−" + Math.round(-dH) + " kJ/molrxn" };
  },
  t10: () => {
    // the student's value from the table; then each choice played on an ideal run (every kJ the burn releases goes into
    // the water) as a change to the q or the n the student would use. Exactly one may leave the value less negative.
    const n = (186.512 - 185.771) / 74.12, q = 200.0 * 4.18 * (40.2 - 21.0) / 1000;
    const Q = 2676 * n;                                                    // kJ released at the accepted value
    const played = {
      "Some of the heat from the flame warmed the air and the can instead of the water": -(Q - 5.0) / n,         // q lower
      "The can stood in bright sunlight, which also warmed the water while the 1-butanol burned": -(Q + 2.0) / n,   // q higher
      "The burner was weighed with its cap off at the start and with its cap on at the end": -Q / (n - 0.150 / 74.12), // n lower
      "The final temperature was read with the thermometer touching the hot bottom of the can": -(Q + 200.0 * 4.18 * 1.5 / 1000) / n, // ΔT higher
    };
    const less = Object.keys(played).filter((k) => played[k] > -2676);
    const ok = Math.round(-q / n / 10) * 10 === -1610 && less.length === 1;
    return { needs: ["C4H9OH(l) + 6 O2(g) → 4 CO2(g) + 5 H2O(l)", "−2676", "74.12 g/mol", "200. g", "21.0 °C", "40.2 °C",
      "186.512 g", "185.771 g", "4.18", "−1610"], want: ok ? less[0] : "?" };
  },
  s07: () => {
    const g = 0.2500 * 0.120 * 249.7;
    return { needs: ["250.0 mL of 0.120 M CuSO4(aq)", "249.7 g/mol", "volumetric flask"], want: `Dissolve ${g.toFixed(2)} g of the solid in some water in the flask, then add water up to the mark` };
  },
  s08: () => {
    const fe = 50.0 * 0.100, oh = 50.0 * 0.240, made = Math.min(fe, oh / 3);   // mmol
    return { needs: ["50.0 mL of 0.100 M FeCl3(aq)", "50.0 mL of 0.240 M NaOH(aq)", "106.9 g/mol"], want: (made * 106.9 / 1000).toFixed(3) + " g" };
  },
};
const squash = (s) => s.replace(/\s+/g, "");
let keyed = 0;
for (const it of DATA.items) {
  const k = KEYS[it.id];
  if (!k) { fail(it.id + ": no independent key check"); continue; }
  const r = k();
  const st = squash(stemOf(it.id));
  for (const n of r.needs) if (!st.includes(squash(n))) fail(`${it.id}: the stem should contain "${n}"`);
  if (!squash(rightOf(it.id)).includes(squash(r.want))) fail(`${it.id}: right choice "${rightOf(it.id)}" should contain "${r.want}"`);
  for (const w of wrongsOf(it.id)) if (squash(w) === squash(r.want)) fail(`${it.id}: a wrong choice equals the worked answer`);
  keyed++;
}
ok(keyed + " keys worked again from numbers typed again in this file");

// ---------------------------------------------------------------- 5. wording copied from released exams
/* Tokens as runs of letters or of digits after NFKC (so "Cl2", "Cl 2" and "Cl₂" read the same); a run of more than
   MAX_RUN overlapping 8-token phrases in a row (more than 13 tokens copied) fails. */
const N = 8, MAX_RUN = 6;
const tokens = (s) => (s.normalize("NFKC").toLowerCase().match(/[a-z]+|[0-9]+/g) || []);
const shingles = (t) => { const o = []; for (let i = 0; i + N <= t.length; i++) o.push(t.slice(i, i + N).join(" ")); return o; };
function longestRun(set) {
  let best = { run: 0, id: "" };
  for (const it of DATA.items) {
    const fields = [it.stem, it.explain].concat(it.choices.map((c) => c.t), (it.table || []).map((r) => r.join(" ")));
    for (const f of fields) {
      let run = 0;
      for (const s of shingles(tokens(plain(f)))) {
        run = set.has(s) ? run + 1 : 0;
        if (run > best.run) best = { run, id: it.id };
      }
    }
  }
  return best;
}
const REFTEXT = path.resolve(ROOT, "..", "..", "question-bank", "reference", "text");
for (const f of ["ap-chemistry-practice-exam-2-section1.txt", "ap-chemistry-practice-exam-2013-section1.txt"]) {
  const p = path.join(REFTEXT, f);
  if (!fs.existsSync(p)) { fail("missing " + p); continue; }
  const best = longestRun(new Set(shingles(tokens(fs.readFileSync(p, "utf8")))));
  if (best.run > MAX_RUN) fail(`${best.id}: copies ${best.run + N - 1} tokens in a row from ${f}`);
  else ok(`longest phrase shared with ${f}: ${best.run ? best.run + N - 1 : "under " + N} tokens (${best.id || "none"})`);
}
if (process.env.EXAM_TXT && fs.existsSync(process.env.EXAM_TXT)) {
  if (path.resolve(process.env.EXAM_TXT).startsWith(path.resolve(ROOT, "..", "..", ".."))) fail("EXAM_TXT must be outside the repository");
  const best = longestRun(new Set(shingles(tokens(fs.readFileSync(process.env.EXAM_TXT, "utf8")))));
  if (best.run > MAX_RUN) fail(`${best.id}: copies ${best.run + N - 1} tokens in a row from the teacher's midterm`);
  else ok(`longest phrase shared with the teacher's midterm: ${best.run ? best.run + N - 1 : "under " + N} tokens (${best.id || "none"})`);
} else {
  console.log("skip exam check: set EXAM_TXT to a plain-text copy of the midterm kept outside the repository");
}

// ---------------------------------------------------------------- package files
const man = fs.readFileSync(path.join(SRC, "imsmanifest.xml"), "utf8");
if (/masteryscore/i.test(man)) fail("manifest: no masteryscore");
if (!/identifier="APMIDTERM_MC_MANIFEST"/.test(man)) fail("manifest: identifiers");
const html = fs.readFileSync(path.join(SRC, "index.html"), "utf8");
if (/(src|href)="(\/|https?:)/.test(html)) fail("index.html: relative paths only");
for (const f of ["README.md", "LEARNING_REVIEW.md", "ANSWER_KEY.md"]) if (!fs.existsSync(path.join(ROOT, f))) fail(f + " is missing");
if (fs.existsSync(path.join(ROOT, "README.md")) &&
    !fs.readFileSync(path.join(ROOT, "README.md"), "utf8").includes("https://coachcherry1.github.io/Chemistry/ap-chemistry/review/midterm-mc-review-scorm/src/index.html")) {
  fail("README.md: the Pages address");
}
if (fs.existsSync(path.join(ROOT, "ANSWER_KEY.md"))) {
  const now = cp.execFileSync("node", [path.join(__dirname, "answer-key.js")]).toString();
  if (now !== fs.readFileSync(path.join(ROOT, "ANSWER_KEY.md"), "utf8")) fail("ANSWER_KEY.md is out of date (node tools/answer-key.js > ANSWER_KEY.md)");
}

console.log(failures ? `\n${failures} problem(s)` : "\nall checks passed");
process.exit(failures ? 1 : 0);
