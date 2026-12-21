/* tools/answer-key.js: regenerates ANSWER_KEY.md from the live data.
 *
 *   node tools/answer-key.js > ANSWER_KEY.md
 *
 * Every answer here is computed by the same model the activity uses
 * (add.js, amech.js), so the key cannot disagree with what students see.
 */
const fs = require('fs');
const path = require('path');

global.window = { addEventListener() {}, matchMedia() { return { matches: false }; } };
global.document = { addEventListener() {} };
global.localStorage = { getItem() { return null; }, setItem() {}, removeItem() {} };
const src = path.join(__dirname, '..', 'src', 'js');
for (const f of ['geom.js', 'mol.js', 'name.js', 'layout.js', 'draw.js', 'react.js', 'build3d.js', 'viewer3d.js', 'mech.js', 'arrows.js', 'play.js',
                 'alkenes.js', 'add.js', 'amech.js', 'words.js', 'chart.js', 'viz.js', 'picker.js', 'config.js', 'scorm.js', 'quiz.js', 'pkg.js', 'app.js', 'builder.js', 'steps.js']) {
  (0, eval)(fs.readFileSync(path.join(src, f), 'utf8'));
}

const out = [];
const P = (s = '') => out.push(s);
const nm = (m) => molName(m);
const R = (k) => Add.REAGENTS[k].text.replace(/\n/g, ' ');

function rxText(a, k) { return nm(alk(a)) + ' + ' + R(k); }
function story(a, k) {
  const an = Add.analyse(alk(a), k);
  const bits = [];
  const ION = { Br: 'bromonium ion', Cl: 'chloronium ion', Hg: 'mercurinium ion', O: 'protonated epoxide' };
  if (an.path === 'radical') bits.push('no carbocation (peroxides): Br on the less substituted carbon');
  else if (an.path === 'bridge') {
    const R2 = an.reagent;
    bits.push('through a bridge, the ' + ION[R2.bridge] + (an.regio === 'symmetric' || R2.bx === R2.ny ? '' : ', opened by ' + R2.nuc + ' at the more substituted carbon') + ', no rearrangement');
    if (R2.anti) bits.push('anti addition');
    if (an.outcome === 'meso') { bits.push('one meso compound'); return { text: bits.join('; '), name: an.name }; }
  } else if (an.path === 'onestep') {
    const R2 = an.reagent;
    if (R2.cleave) return { text: 'in one step, then the C=C is cut: each of its carbons becomes a C=O (an aldehyde if it carried an H, a ketone if two carbons)', name: an.name };
    bits.push('in one step: no intermediate, no rearrangement' + (k === 'BH3' ? '; the B (then the OH) on the less substituted carbon, the H on the other' : ''));
    bits.push('syn addition');
  } else {
    const hs = an.alkene.atoms[an.proto].h;
    bits.push('H to the C' + (hs === 2 ? 'H₂' : hs === 1 ? 'H' : '') + ' end, leaving a ' + Chart.degreeWord(an.cation, an.plus));
    if (an.shift) bits.push((an.shift.kind === 'H' ? 'hydride' : 'methyl') + ' shift to a 3° carbocation');
  }
  bits.push(an.outcome === 'racemic' ? (an.centres && an.centres.length > 1 ? 'two new chirality centres: a pair of enantiomers' : 'a new chirality centre: both enantiomers') : 'no new chirality centre: one product');
  return { text: bits.join('; '), name: an.name };
}
const startOf = (x) => (ALKENES[x] ? alk(x) : Mol.parse(x));
const KT = (k) => (Add.REAGENTS[k] ? R(k) : Add.ELIM[k]);
function routeText(st, keys) {
  const r = Add.route(startOf(st), keys);
  const parts = [Name.name(Add.plain(startOf(st)))];
  r.steps.forEach((x, i) => parts.push(KT(keys[i]) + ' → ' + Add.describe(x.isomers)));
  return r.ok ? parts.join(', then ') : parts[0] + ' (' + r.why + ')';
}
function figText(f) {
  if (typeof f === 'string') return f;
  if (f.react) return Name.name(App.U.reactPick(f));
  if (f.route) return 'from ' + Name.name(Add.plain(startOf(f.route[0]))) + ' to ' + Add.describe(Add.route(startOf(f.route[0]), f.route[1]).isomers);
  if (f.retro) return Add.describe(Add.route(startOf(f.retro[0]), f.retro[1]).isomers) + ' ⇒ ... ⇒ ' + Name.name(Add.plain(startOf(f.retro[0])));
  if (f.pair) return f.pair.map(figText).join(' and ');
  if (f.products) return Add.analyse(alk(f.products[0]), f.products[1]).name;
  if (f.iso) return Name.name(Add.analyse(alk(f.iso[0]), f.iso[1]).isomers[f.iso[2] || 0]);
  if (f.rxn) return rxText(f.rxn[0], f.rxn[1]);
  if (f.cation) {
    const m = alk(f.cation[0]);
    const proto = f.cation[2] != null ? f.cation[2] : Add.analyse(m, f.cation[1]).proto;
    const c = Add.protonate(m, proto);
    return 'the ' + Chart.degreeWord(c, c.plus) + ' from ' + nm(m);
  }
  if (f.mech) return 'step ' + ((f.mech[2] || 0) + 1) + ' of ' + rxText(f.mech[0], f.mech[1]);
  if (f.syn) return Add.describe(Add.syn(Add.analyse(alk(f.syn[0]), f.syn[1]))) + ' (the syn product)';
  if (f.bridged) return 'the ' + ({ Br: 'bromonium ion', Cl: 'chloronium ion', Hg: 'mercurinium ion', O: 'protonated epoxide' })[Add.REAGENTS[f.bridged[1]].bridge] + ' from ' + nm(alk(f.bridged[0]));
  if (f.epoxide) return 'the epoxide of ' + nm(alk(f.epoxide));
  if (f.twice) return Name.name(Mol.parse(f.twice)) + ' drawn with an "enantiomer"';
  if (f.alk) return nm(alk(f.alk));
  if (f.smiles) return f.name || Name.name(Mol.parse(f.smiles));
  if (f.across) {
    const p = Name.name(Add.across(alk(f.across[0]), f.across[1], f.across[2]));
    if (f.only) return p;
    return f.reverse ? p + ' back to ' + nm(alk(f.across[0])) + ' (an elimination)' : nm(alk(f.across[0])) + ' to ' + p + ' (adds ' + f.across[1] + ' and ' + f.across[2] + ')';
  }
  if (f.eqx) return nm(alk(f.eqx[0])) + ' ⇌ ' + Name.name(Add.across(alk(f.eqx[0]), f.eqx[1], f.eqx[2]));
  if (f.viz) return { sigmaPi: 'a C=C with its σ and π bonds', bondBars: 'bars of the bonds broken and formed', gBars: 'ΔH, −TΔS and ΔG bars (' + (f.t < Viz.T_SWITCH ? 'cold' : 'hot') + ')',
    polarize: f.p ? 'Br₂ near a π bond, δ+ near and δ− far' : 'Br₂ far from a π bond, nonpolar',
    retro: 'a retrosynthesis', together: 'two O atoms adding to one face at once (syn) beside a bridge opened from below (anti)', metal: 'H₂ on a Pt surface, both H adding from below (syn)',
    osmate: 'the cyclic osmate ester on one face', bh: 'the B–H bond, B δ+ and H δ−', hbWays: 'the B at either end of the C=C', cycle: 'the H⁺ cycle of acid-catalyzed hydration' }[f.viz] || 'a picture';
  if (f.text) return f.text;
  return '?';
}

P('# Answer key: ' + CONFIG.title);
P();
P(`Generated by \`node tools/answer-key.js\` from the activity's own model. ${App.STEPS.length} steps; ${App.GRADED} graded items ` +
  `(${Object.keys(QUIZZES).map((k) => QUIZZES[k].draw + ' in ' + QUIZZES[k].title.split(':')[0]).join(', ')}). Teacher links: ` +
  '`src/index.html?step=<id or number>`, and `?step=' + App.STEPS.find((x) => x.kind === 'quiz').id + '&all` shows every question of a pool.');
P();
P('## Steps');
P();
P('| # | Step | What students do |');
P('| --- | --- | --- |');
App.STEPS.forEach((s, i) => P(`| ${i + 1} | ${s.title} (\`${s.id}\`) | ${(s.text || (s.kind === 'quiz' ? 'Graded checkpoint.' : '')).replace(/\|/g, '/')} |`));
P();
P('## Predictions (never graded)');
P();
for (const k of Object.keys(PKG.PREDICT)) {
  const p = PKG.PREDICT[k];
  P(`- **${p.q}** ${figText(p.choices[p.answer])}`);
}
P();
if (PKG.ROUTES) {
  P('## Every synthesis in the lesson');
  P();
  PKG.ROUTES.forEach(([st, keys]) => P('- ' + routeText(st, keys) + '.'));
  P();
}
P('## Every reaction in the lesson');
P();
PKG.LESSON.forEach(([a, k]) => { const s = story(a, k); P(`- ${rxText(a, k)}: **${s.name}** (${s.text}).`); });
P();
for (const k of Object.keys(QUIZZES)) {
  const Q = QUIZZES[k];
  P(`## ${Q.title}`);
  P();
  P(`Draws ${Q.draw}: one from each core group (${Q.core.map((c) => Array.isArray(c) ? c.join(' / ') : c).join('; ')}), the rest at random. The right answer is listed first here; students see the choices shuffled.`);
  P();
  for (const q of Q.pool) {
    if (q.type === 'arrows') {
      const sc = q.scene();
      P(`- **${q.id}** (graded drawing) ${q.q} Answer: ${sc.arrows.length} arrow${sc.arrows.length > 1 ? 's' : ''}: ${sc.arrows.map((a) => a.pattern.toLowerCase()).join(', ')}. ${q.why}`);
      continue;
    }
    if (q.type === 'build') {
      const s = story(q.alk, q.reagent);
      P(`- **${q.id}** (graded build) ${q.q} Answer: **${s.name}** (${s.text}).`);
      continue;
    }
    P(`- **${q.id}** ${q.q}${q.fig ? ' [Picture: ' + figText(q.fig) + '.]' : ''}`);
    P(`  - Answer: **${figText(q.choices[0])}**. ${q.why}`);
    q.choices.slice(1).forEach((c, i) => P(`  - Not: ${figText(c)}. ${q.wrong[i]}`));
    if (q.check && q.check.route) P(`  - Routes, in the order of the choices: ${q.check.route[1].map((k) => routeText(q.check.route[0], k)).join('; ')}.`);
  }
  P();
}
P('## Words this module teaches');
P();
PKG.WORDS.forEach((w) => { const W = Words.W[w]; P(`- **${W.t}**: ${W.d}${W.parts ? ' Word parts: ' + W.parts : ''}`); });
console.log(out.join('\n'));
