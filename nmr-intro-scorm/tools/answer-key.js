/* tools/answer-key.js — regenerates ANSWER_KEY.md from the item bank so the
 * teacher key can never drift away from what the activity actually draws.
 *
 *   node tools/answer-key.js > ANSWER_KEY.md
 */
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'src', 'js');
for (const f of ['shifts.js', 'molecules.js', 'analysis.js', 'spectrum.js', 'levels.js']) {
  eval(fs.readFileSync(path.join(src, f), 'utf8'));
}

const out = [];
const p = (s) => out.push(s == null ? '' : s);

p('# Answer key — ¹H NMR: An Introduction');
p();
p('Generated from `src/js/molecules.js` by `node tools/answer-key.js`. Do not hand-edit:');
p('change the bank and regenerate, so the key and the activity stay in step.');
p();
p('**Shifts** are literature values in CDCl₃. Each spectrum is drawn with a seeded jitter of');
p('up to ±0.015 ppm, so a signal moves very slightly between attempts.');
p();
p('**Integration and multiplicity are not typed in.** The number of protons of each kind and');
p('the number of neighboring protons that split it are counted from the structure by');
p('`src/js/analysis.js`, using the first-order rules the activity teaches: only protons on');
p('adjacent atoms split a signal, equivalent protons do not split each other, and O–H protons');
p('are labile, so they neither split nor are split. Longer-range coupling (for example the');
p('allylic coupling in 2-methylpropene) is ignored. Spectra are simulated at 60 MHz with');
p('J = 7 Hz throughout, and integration is shown as values under each signal (no step curves).');
p();
p('**Estimate** is Klein\'s Table 15.1 prediction — benchmark value (methyl 0.9, methylene 1.2,');
p('methine 1.7) plus 2.5 next to an alcohol or ether O, 3 next to an ester O, 1 next to a C=O,');
p('and one-fifth of each one carbon farther away. It is shown in Level 2 feedback. Where the');
p('table does not apply (halides, rings, C=C, O–H) the **Type** column gives the Table 15.2 value.');
p();
p('Signals are listed in Klein\'s shorthand: δ (chemical shift), I (integration), m (multiplicity).');
p();

const levelNames = LEVELS.map(L => 'L' + L.n + ' ' + L.name);
p('## Levels');
p();
p('| Level | Compounds drawn | Every run includes |');
p('| --- | :---: | --- |');
for (const L of LEVELS) p('| ' + L.n + ' — ' + L.name + ' | ' + L.items + ' | ' + (L.includes || '') + ' |');
p();

p('## Contents');
p();
const byFamily = {};
for (const m of MOLECULES) (byFamily[m.family] = byFamily[m.family] || []).push(m);
for (const fam of Object.keys(byFamily)) {
  p('- **' + FAMILIES[fam] + '** — ' + byFamily[fam].map(m => m.name).join(', '));
}
p();

function decoys(m) {
  return MOLECULES.filter(d => d.id !== m.id && !Chem.indistinguishable(d, m))
    .map(d => ({ d, score: Chem.similarity(m, d) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(x => x.d);
}

for (const m of MOLECULES) {
  const sets = Chem.sets(m).slice().sort((a, b) => b.d - a.d);
  p('## ' + m.name);
  p();
  p('`' + m.id + '` · ' + FAMILIES[m.family] + ' · ' + m.formula + ' · appears in ' +
    m.levels.map(n => levelNames[n - 1]).join(', '));
  p();
  p('**' + Chem.plural(sets.length, 'signal') + '.**');
  p();
  p('| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |');
  p('| :---: | --- | ---: | ---: | --- | --- | --- | --- |');
  for (const s of sets) {
    const r = REGIONS[s.r];
    const mult = s.oh ? 'singlet (labile O–H)' : s.mult + ' (n = ' + s.n + ')';
    const est = Chem.estimate(m, s);
    const type = Chem.groupType(m, s.atoms[0]);
    p('| ' + s.id + ' | ' + s.text + (type ? ' (' + type + ')' : '') + ' | ' + s.d.toFixed(2) + ' | ' +
      s.nH + 'H | ' + mult + ' | ' + (est ? Chem.estimateText(est) : '—') + ' | ' +
      r.label + ', ' + rangeText(r) + ' | ' + s.all + ' |');
  }
  p();
  const pats = Chem.patterns(m);
  if (pats.length) {
    p('Pattern' + (pats.length > 1 ? 's' : '') + ': ' + pats.map(Chem.patternText).join('; ') + '.');
    p();
  }
  const multi = Chem.sets(m).filter(s => s.atoms.length > 1);
  if (multi.length && m.levels.indexOf(1) >= 0) {
    p('Chemical equivalence (Level 1): ' + multi.map(s => '**' + s.id + '** — ' + s.why + '.').join(' '));
    p();
  }
  if (m.levels.indexOf(5) >= 0) {
    p('Usual Level 5 decoys, and the evidence that rules each out:');
    p();
    for (const d of decoys(m)) p('- **' + d.name + '** — ' + Chem.contrast(m, d));
    p();
  }
}

p('## Key terms by level');
p();
p('Shown in the Key terms box before each level (first six), in the glossary in the reference');
p('panel, and in the quick term check on each level-complete screen.');
p();
for (const L of LEVELS) {
  p('**Level ' + L.n + ' — ' + L.name + '**');
  p();
  for (const t of L.terms) p('- **' + t.t + '** — ' + t.d);
  p();
}

console.log(out.join('\n'));
