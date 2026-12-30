# Mole Ratios

SCORM 1.2 activity, about 8 minutes. A student uses the coefficients of a balanced equation to get from an amount of one substance to an amount of another.
Made for the AP Chemistry prep course (Unit 4), after **Mole Conversions** and balancing, before **BCA Tables**. The approved plan is `../PLAN-mole-ratios.md`.

- **Web page:** https://coachcherry1.github.io/Chemistry/chemistry/stoichiometry/mole-ratios-scorm/src/index.html
- **For Schoology:** `dist/mole-ratios-v2.zip`

## What students do

| Step | Screen | |
| --- | --- | --- |
| 1 | From one substance to another | N₂ + 3 H₂ → 2 NH₃ as particles, once. How many moles of NH₃ from 6 mol of H₂? Then twice, the card 3 mol H₂ = 2 mol NH₃, and which card compares N₂ with NH₃. |
| 2 | Grams to grams | 12.0 g of H₂ to grams of NH₃. The student chooses each of three conversions before it goes in. |
| 3 | Fix one, then finish it | Another student's work, 11.2 L of N₂ to grams of NH₃, with the mole ratio upside down. |
| 4 | Four problems | **Graded.** Moles to moles first, then in any order grams to grams, a gas in liters at STP, and backward from the product. |
| 5 | Results | Mole ratios and answers apart, every problem worked out. |

It works like the mole conversion activity: click or drag a card into the chain, flip it, and the units that cancel are struck through. Molar masses are printed on the cards,
one card is not needed, and the student types both numbers of the mole ratio. A mole map with two substances lights up each road as its card is placed.
Problem 4 has no map (the teacher): the student plans the route alone.

## Scoring

Four problems, two items each: the mole ratio and the answer. One Check judges both and the first Check counts, so the score is out of 8, sent as a percentage.

- An answer that follows correctly from a wrong ratio counts, so one slip is not charged twice. Both still have to be right before the next problem.
- **Not counted, only sent back:** cards that do not reach the unit asked for, an empty box, a number rounded too far (20 for 15.3). The line says what to do next.
- Any pair in the same ratio is right (4 : 2 or 2 : 1). An answer within 1.5% is right. Significant figures are explained in one line, never counted.
- After three misses **Show me** shows the worked line, then hides it and clears the chain before the student does it. Asking for it before a counted Check counts both items as missed, and the button says so.
- A new try gives four other reactions; the gradebook keeps the best. A reaction comes back only after its kind is used up (six tries), with a new amount.

## For the teacher

- Every problem worked out, with its other amounts: `ANSWER_KEY.md`.
- Open one step: `src/index.html?step=<1 to 5, or road, watch, fix, set, results>`. Nothing is saved or sent.
- Open one problem: `?step=set&show=<id>`, with `&amount=<1 to 3>` and `&done` for the finished problem.
- `?step=set&seed=<n>&problem=<1 to 4>` repeats a draw.

## Files

`src/js/`: `ratio.js` (one problem: its cards, what cancels, the judge and every line of feedback), `problems.js` (24 reactions, the question in words, the draw), `map.js` (the mole map),
`work.js` (a problem on screen), `steps.js`, `app.js`, `scorm.js`. Copied unchanged from `bca-grams-yield-scorm/`, and checked by the validator: `util.js`, `chem.js`, `reactions.js`, `particles.js`,
`elements.js`, `mass.js`, `tex.js`.

To add a reaction, add one line to `POOL` in `problems.js` and its names and molar masses to `FACT` in `tools/validate.js`, then raise `SCHEMA` in `app.js`.

```bash
node tools/validate.js      # --say prints every line of advice
node tools/answer-key.js > ANSWER_KEY.md
./build.sh
node tools/walkthrough.js   # needs Playwright
node tools/layout.js        # needs Playwright
```
