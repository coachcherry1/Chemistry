/* node tools/answer-key.js > ANSWER_KEY.md : every answer, from the same data the activity uses. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = path.join(__dirname, '..', 'src', 'js');
for (const f of ['data.js', 'chem.js', 'content.js', 'plan.js']) vm.runInThisContext(fs.readFileSync(path.join(src, f), 'utf8'), { filename: f });
const out = ['# AP Chem Prep Naming: answer key', '',
  'Made by `node tools/answer-key.js`. Each student gets a different draw from the lists below.', ''];
const LABEL = { ion: 'Ionic, no Roman numeral', tm: 'Ionic, with a Roman numeral', cov: 'Covalent', acid: 'Acids' };
for (const p of [1, 2]) {
  const plan = Plan.newPlan(p, 1);
  out.push('# ' + CONTENT.PARTS[p].sub + ': ' + CONTENT.PARTS[p].title, '', '## Worked examples', '');
  for (const x of plan) if (x.startsWith('L|')) {
    const L = CONTENT.LESSONS[x.slice(2)];
    out.push('**' + L.title + '** (' + L.show.replace(/\s+/g, ' ') + ')', '');
    L.steps.forEach((s, i) => out.push((i + 1) + '. ' + s.q + ' **' + s.a[0] + '**'));
    out.push('');
  }
  out.push('## Find the mistake (three are drawn)', '', '| Given | The student wrote | What went wrong | Correct |', '| --- | --- | --- | --- |');
  for (const m of CONTENT.MISTAKES[p]) out.push('| ' + [m.from || m.f, m.said, m.a[0], m.fix].join(' | ') + ' |');
  out.push('', '## Compounds that can appear', '');
  const by = {};
  for (const x of Plan.pool(p)) (by[Chem.rule(x.c)] = by[Chem.rule(x.c)] || []).push(x.c);
  for (const r of ['ion', 'tm', 'cov', 'acid']) if (by[r]) {
    out.push('**' + LABEL[r] + '** (' + by[r].length + ')', '', by[r].map((c) => Chem.accepted(c).map(Chem.uni).join(' or ') + ' ' + Chem.name(c)).sort().join('; '), '');
  }
}
console.log(out.join('\n').trimEnd());
