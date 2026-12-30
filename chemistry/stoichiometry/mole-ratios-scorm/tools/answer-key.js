/* tools/answer-key.js: every problem of the pool with its answers, from the model.
 *   node tools/answer-key.js > ANSWER_KEY.md */
const { load } = require('./load.js');
const { Gen, Ratio, Chem } = load();
const NAME = { M: 'Moles to moles (always the first problem)', G: 'Grams to grams', V: 'A gas in liters at STP', B: 'Backward: from the product wanted to the reactant needed' };
const out = ['# Answer key: Mole Ratios', '',
  'Each student gets four graded problems, one from each group below; the last three come in any order. The groups are for you: students never see them.',
  'Two items per problem: the mole ratio (any pair in the same ratio is right, 4 : 2 or 2 : 1) and the answer (within 1.5%; significant figures are explained, never counted).',
  'A reaction comes back only after its group is used up, with the second amount, then the third.', ''];
Gen.KINDS.forEach((k) => {
  out.push('## ' + NAME[k], '');
  Gen.POOL.filter((p) => p.k === k).forEach((p) => {
    const P = Gen.problem(p, 0);
    out.push('**' + Ratio.equation(P) + '** (id `' + p.id + '`)', '', Gen.prompt(P), '', 'Mole ratio: ' + P.c[0] + ' mol ' + Chem.pretty(P.sp[0]) + ' = ' + P.c[1] + ' mol ' + Chem.pretty(P.sp[1]), '', '$$' + Ratio.tex(P) + '$$', '',
      'Other amounts: ' + p.amts.slice(1).map((a, i) => { const Q = Gen.problem(p, i + 1); return a + ' ' + Ratio.unit(Q, Q.start) + ' gives ' + Q.ans + ' ' + Ratio.unit(Q, Q.target); }).join('; ') + '.', '');
  });
});
out.push('## The lesson (not graded)', '');
[Gen.LESSON.watch, Gen.LESSON.fix].forEach((p) => { const P = Gen.problem(p); out.push(Gen.prompt(P), '', '$$' + Ratio.tex(P) + '$$', ''); });
out.push('Open one problem: `src/index.html?step=set&show=<id>` (add `&amount=2` or `&amount=3` for the other amounts, `&done` for the finished problem).');
console.log(out.join('\n'));
