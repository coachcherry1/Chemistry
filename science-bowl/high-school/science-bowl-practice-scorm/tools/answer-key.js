/* answer-key.js: every question with its answer, by category, as Markdown.
 *
 *   node tools/answer-key.js > ANSWER_KEY.md
 *
 * From the question bank, so nothing is typed twice. The feedback is in question-bank/review-copy/. */
'use strict';
const path = require('path');
const { files } = require(path.join(__dirname, '..', '..', '..', 'question-bank', 'build', 'build.js'));
const bank = JSON.parse(files().bank);
const md = (h) => h.replace(/\|/g, '\\|').replace(/\*/g, '\\*').replace(/~/g, '\\~');
const out = ['# Science Bowl Practice: answer key', '',
  bank.length + ' questions in toss-up and bonus pairs, as numbered in the DOE\'s files (17.1.1T is set 17, round 1, question 1, the toss-up).',
  'For a short answer the computer also accepts the forms after "or", capitals, plurals, small misspellings and, for a number, any way of writing the same value.',
  'Years: ' + [...new Set(bank.map((q) => q.set))].sort().map((s) => 'set ' + s + ' is ' + bank.find((q) => q.set === s).year).join(', ') + '.'];
let cat = '';
bank.forEach((q) => {
  if (q.category !== cat) { cat = q.category; out.push('', '## ' + cat, '', '| Question | Topic | | Answer |', '| --- | --- | --- | --- |'); }
  const opts = q.options ? '<br>' + q.options.map((o, i) => (q.kind === 'mc' ? 'WXYZ'[i] : i + 1) + ') ' + o).join('<br>') : '';
  out.push('| ' + [q.id, md(q.topic), md(q.stem + opts), '**' + (q.kind === 'mc' ? q.key + ') ' : '') + md(q.answer) + '**' + (q.accepted ? ' or ' + md(q.accepted.join('; ')) : '') + (q.asks ? '<br>Asked for: ' + md(q.asks) : '')].join(' | ') + ' |');
});
console.log(out.join('\n'));
