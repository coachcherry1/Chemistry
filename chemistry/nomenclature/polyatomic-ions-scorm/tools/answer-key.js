/* tools/answer-key.js: writes ANSWER_KEY.md from the activity's own data.
 *   node tools/answer-key.js > ANSWER_KEY.md */
const { load } = require('./load.js');
const { UI, Ions, Judge, Sched, Steps } = load();
const out = [], p = (s) => out.push(s || '');
p('# Answer key: Polyatomic Ions in Three Days');
p(); p('Written by `node tools/answer-key.js`. Do not edit.');
[1, 2, 3].forEach((s) => {
  p(); p('## ' + Ions.SETS[s]); p(); p('| Name | Formula | Card |'); p('| --- | --- | --- |');
  Ions.inSet(s).forEach((i) => { const x = Ions.LIST[i]; p('| ' + x.n + ' | ' + Ions.pretty(x) + (x.also ? ' (also ' + x.also.map(Ions.sub).join(', ') + ')' : '') + ' | ' + x.note + ' |'); });
});
p(); p('## Lesson questions (not graded)');
[Steps.TEXT.PIECE, Steps.TEXT.ALIKE, Steps.TEXT.ALWAYS].forEach((q) => { p(); p('**' + q.stem + '**'); p(); q.c.forEach((c, k) => p('- ' + (k ? '' : '✓ ') + c[0] + (k ? ': *' + c[1] + '*' : ''))); });
p(); p('## In real things (Day 2, not graded)'); p(); p('| Thing | Formula | Ion asked |'); p('| --- | --- | --- |');
Steps.TEXT.REAL.forEach((r) => p('| ' + r.t + ' | ' + Ions.sub(r.f) + ' | ' + r.n + ' |'));
p(); p('## Feedback on some wrong answers'); p(); p('| Asked | Typed | On the lesson days | In the quiz |'); p('| --- | --- | --- | --- |');
[['sulfite', 'SO4', -2], ['sulfite', 'SO3', -1], ['sulfite', 'S', -2], ['nitrate', 'NO4', -1], ['hypochlorite', 'ClO4', -1], ['permanganate', 'CrO4', -2], ['peroxide', 'O', -2], ['ammonium', 'NH3', 1]].forEach(([n, f, q]) => {
  const T = Ions.byName[n]; p('| ' + n + ' | ' + Ions.sub(f) + ' ' + Ions.charge(q) + ' | ' + Judge.formula(T, f, q).line + ' | ' + Judge.formula(T, f, q, true).line + ' |'); });
[['sulfite', 'sulfate'], ['sulfite', 'sulfide'], ['perchlorate', 'perchlorite'], ['permanganate', 'chromate']].forEach(([n, w]) => { const T = Ions.byName[n]; p('| ' + Ions.pretty(T) + ' | ' + w + ' | ' + Judge.name(T, w).line + ' | ' + Judge.name(T, w, true).line + ' |'); });
p(); p('## One student’s quiz (`?step=quiz&seed=1`)'); p();
Sched.quiz(UI.rng(UI.hash('1|quiz|1'))).forEach((c, k) => { const x = Ions.LIST[Sched.ion(c)]; p((k + 1) + '. ' + (Sched.dir(c) ? Ions.pretty(x) + ': ' + x.n : x.n + ': ' + Ions.pretty(x))); });
console.log(out.join('\n'));
