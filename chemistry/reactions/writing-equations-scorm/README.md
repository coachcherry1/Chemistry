# Writing Equations from Words

SCORM 1.2 activity, about 10 minutes. A student reads a sentence about a reaction and writes its balanced equation, formulas typed.
Made for the AP Chemistry prep course (Unit 3), after **Balancing with Particle Diagrams**. The approved plan is `../PLAN-writing-equations.md`.

- **Web page:** https://coachcherry1.github.io/Chemistry/chemistry/reactions/writing-equations-scorm/src/index.html (works once this is on `main`)
- **For Schoology:** `dist/writing-equations-v1.zip`

## What students do

| Step | Screen | |
| --- | --- | --- |
| 1 | Elements on their own | Types five (hydrogen gas, copper metal, bromine, nitrogen gas, sodium metal); the picture draws what was typed. Then why MgBr₂ has a 2. |
| 2 | From a sentence to an equation | Na + Cl₂, one decision at a time; each piece appears after the student answers. |
| 3 | Finish one | Al + I₂ is given; the student writes what forms and balances. |
| 4 | What reacts, what forms? | A sentence that names what forms first, and one where butane burns and the oxygen is not named. |
| 5 | Find the mistake | Zn + 2 I → ZnI₂: the atoms match, but I is not iodine. |
| 6 | Four equations | **Graded.** One of each kind, in mixed order, from 24 sentences. |
| 7 | Results | Formulas and balancing apart, every equation with its picture. |

The same two steps stay on screen: **1. Write each formula, on its side of the arrow. 2. Balance.** A periodic table and the list of 20 polyatomic ions are one click away.

## Scoring

Four equations, two items each: the formulas (all right, on the right side, none missing) and the balancing. The first Submit of each counts, so the
score is out of 8, sent as a percentage. Wrong formulas are put right before balancing. After three misses **Show me** shows the answer, then hides it
before the student writes. A new try gives four other sentences; the gradebook keeps the best.

Not counted, only sent back: an empty box, capitals, a zero for O, a charge or a number in a formula, the right atoms in another order. HOH is accepted for water, and
the order of the substances on a side does not matter. State symbols are not asked for.

## For the teacher

- Every sentence with its equation: `ANSWER_KEY.md`.
- Open one step: `src/index.html?step=<1 to 7, or elements, watch, finish, read, mistake, set, results>`. Nothing is saved or sent.
- Open one sentence: `?step=set&show=<id>`, with `&back` for the version that names what forms first and `&done` for the finished equation.
- `?step=set&seed=<n>&equation=<1 to 4>` repeats a draw.

## Files

`src/js/`: `sentences.js` (every sentence, and the draw), `judge.js` (what is wrong with a typed formula or equation), `tree.js` (a particle picture of any formula
typed, right or wrong), `write.js` (one equation from sentence to balanced), `ref.js`, `steps.js`, `app.js`, `scorm.js`. Copied unchanged, and checked by the validator:
`util.js` and `chem.js` (balancing packages), `particles.js` (predicting products), `ions.js` (polyatomic ions), `ptable.js` (Naming in 20 Minutes).

To add a sentence, add one line to `POOL` in `sentences.js` and its names to `NAMES` in `tools/validate.js`, then raise `SCHEMA` in `app.js`.

```bash
node tools/validate.js
node tools/answer-key.js > ANSWER_KEY.md
./build.sh
node tools/walkthrough.js   # needs Playwright
node tools/layout.js        # needs Playwright
```
