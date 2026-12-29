# BCA tables: which reactant runs out? (honors chemistry)

SCORM 1.2 package for Schoology, about 25 minutes. Package 1 of the stoichiometry unit (see `../PLAN.md`); package 2 will start from
grams and add percent yield.

**Web version:** https://coachcherry1.github.io/Chemistry/chemistry/stoichiometry/bca-tables-scorm/src/index.html
(shows the version on `main`)

**Upload to Schoology:** `dist/bca-tables-v2.zip`

## What students do

They fill in a Before, Change, After table under a balanced equation, beside a box of particles before and a box after. The limiting reactant
is found by **moles of reaction**: the moles of each reactant divided by its coefficient; the smaller one limits.

| Part | Steps | Graded |
| --- | --- | --- |
| 1 Particles | Warm-up from memory; 4 H₂ and 3 O₂: predict what is left, then run the reaction once at a time | no |
| 2 The BCA table | The same reaction worked as a table; a new mixture (the After box follows the Change row); from particles to moles | no |
| 3 Limiting reactant | N₂ and H₂ with the rules beside the table; Al and O₂ with every row typed and no rules; two mixtures of CO and O₂ compared, and how much CO would use up both | no |
| 4 Check yourself | Three tables with one mistake each (find the row, say why, fix it); the five steps from memory | no |
| 5 Graded | 4 questions (select, then Submit answer), then 4 tables | yes |
| 6 Results | By skill, with which step to go back to; every table and question with its answer; a new attempt | |

## Grading

- 16 items: 4 questions, and 3 for each table (moles of reaction with the limiting reactant, the Change row, the After row).
  Score = items right the first time / 16, sent as 0 to 100 after every item. Retakes keep the best.
- The first Check of a row counts. A miss is named and the student goes on until the row is right (Show me after three misses), so one slip
  never costs the rows after it.
- **Significant figures never cost a point.** A right value with the wrong figures counts, with one line on what they should be ("Sig figs: 1.67, not
  1.6667. Dividing keeps 3, like 5.00."). The table then shows the value written properly. A number rounded so far that its value changes (2 for 1.67) is sent back, not counted.
- Not counted either: an empty box, no sign chosen in the Change row, no limiting reactant picked.
- Every student's 4 tables use four reactions, and both amounts are always given: three with one limiting reactant (in at least two of them the one with
  **more** moles limits) and one where both run out, never first. The picture fades: both boxes (1), Before only (2), none (3, 4); it comes back after a miss.
- **The 4 questions: knowing the limiting reactant is not enough** (the teacher). Three of the four choices always have the right one, so the rest has to be worked out:
  which box is After; which Change row; what is left over; what to add so that both run out together. In the first two, the other reactant and the product are each right in two
  choices and wrong in two. The validator checks this for 1500 students.
- **Pictures have a key to the atoms and show relative amounts,** as on the AP exams; no picture says how many moles a particle stands for.

## Teacher links

- `src/index.html?step=<id or number>` opens one step (ids: warm, react, worked, second, moles, limit, alone, twins, mistakes, recall, quiz, set, results). Nothing is saved or sent.
- `?step=set&seed=<n>&table=<1 to 4>` opens one graded table of one student's set; add `&done` to see it finished. `?step=quiz&seed=<n>` for the questions.
- `ANSWER_KEY.md` has the lesson's tables, the 16 graded reactions and two students' sets in full.

## How it is built

- `bca.js` is the model: one mixture gives every number, sign, picture, slip and note. `problems.js` holds the lesson's mixtures and draws one student's
  questions and tables from a seed. `table.js` is the table; `steps.js` the other lesson steps and the choice questions; `app.js` the order, saving and scoring.
- `util.js`, `scorm.js`, `chem.js`, `reactions.js` and `particles.js` are the balancing package's files unchanged
  (`../../reactions/balancing-particles-scorm/`); the validator fails if one differs, so a fix goes into both.
- No lesson reaction is graded. 2 Al + 3 Cl₂ stays out: it is on the entrance exam sample of the AP prep program.
- The validator works every table a second way (runs the reaction in small steps until a reactant is gone, from coefficients typed again) and checks the mass.

## Before every commit

```bash
node tools/validate.js                    # must pass
node tools/answer-key.js > ANSWER_KEY.md
./build.sh                                # zip into dist/
node tools/walkthrough.js                 # Playwright, fake LMS; SHOTS=dir DARK=1 optional
node tools/layout.js                      # Playwright: fits a Chromebook
```
