/* tools/answer-key.js: every sentence with its equation, from the model.
 *   node tools/answer-key.js > ANSWER_KEY.md */
const { load } = require('./load.js');
const { Say, Chem, Write, Steps } = load();
const out = ['# Answer key: Writing Equations from Words', '',
  'Each student gets four graded equations, one from each group below, in mixed order. The groups are for you: students never see them.',
  'In the activity, one of the four names what forms first; that version is given where there is one. Water typed as HOH is accepted, and the order within a side does not matter.', ''];
const NAME = { join: 'Two elements', split: 'One compound breaks apart', burn: 'Something burns (the oxygen is not named)', swap: 'Two compounds' };
const eq = (s) => Chem.equation(Write.rxOf(s), s.coefs);
Say.KINDS.forEach((k) => {
  out.push('## ' + NAME[k], '', '| Sentence | Equation |', '| --- | --- |');
  Say.POOL.filter((s) => s.k === k).forEach((s) => out.push('| ' + Say.plain(s.say) + (s.back ? '<br>' + Say.plain(s.back) : '') + ' | ' + eq(s) + ' |'));
  out.push('');
});
out.push('## The lesson (not graded)', '', '| Sentence | Equation |', '| --- | --- |');
Say.LESSON.forEach((s) => out.push('| ' + Say.plain(s.say) + ' | ' + eq(s) + ' |'));
out.push('', 'Elements on their own: ' + Steps.ELEMENTS.map((e) => e[1].toLowerCase() + ' ' + Chem.pretty(e[0])).join(', ') + '.', '',
  'Open one sentence: `src/index.html?step=set&show=<id>` (add `&done` for the finished equation). Ids: ' + Say.POOL.map((s) => s.id).join(', ') + '.');
console.log(out.join('\n'));
