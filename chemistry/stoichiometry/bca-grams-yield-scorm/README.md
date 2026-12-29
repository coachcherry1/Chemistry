# BCA tables from grams, and percent yield (honors chemistry)

SCORM 1.2 package for Schoology, about 35 minutes (an estimate). Package 2 of the stoichiometry unit (see `../PLAN.md`). It follows
`../bca-tables-scorm/` and works best on a later day, since it opens with a table from memory.

**Web version:** https://coachcherry1.github.io/Chemistry/chemistry/stoichiometry/bca-grams-yield-scorm/src/index.html
(shows the version on `main`)

**Upload to Schoology:** `dist/bca-grams-yield-v2.zip`

## What students do

They change the grams of two reactants (or the liters of a gas at STP) to moles, use the BCA table (always in moles; the limiting reactant by moles of reaction), pick the amount the
question asks for, change it back to grams or liters, and compare the product collected with the product that could form.

| Part | Steps | Graded |
| --- | --- | --- |
| 1 Warm-up | A BCA table from memory; grams to moles, moles to grams and liters of a gas to moles from memory | no |
| 2 From grams | 14.0 g N₂ and 4.00 g H₂: predict which runs out, then see the particles; that problem worked; the mass check; one with help (CO and O₂: a gas in liters, and liters asked for); one alone (Cu and O₂: O₂ in liters, grams left over asked for) | no |
| 3 Percent yield | Theoretical, actual and percent yield on a bar; a second one that starts from the finished table; five things that happen in a lab, sorted by what they do to the yield | no |
| 4 Check yourself | Three solutions with one mistake each (find the step, say why, do it right); the six steps from memory | no |
| 5 Graded | 4 problems | yes |
| 6 Results | By skill, with which step to go back to; every problem worked; a new attempt | |

Students know: BCA tables in moles, and mole conversions (molar mass, and 22.4 L for 1 mol of a gas at STP). Nothing else is assumed.

## Grading

- **4 problems, 22 items,** one for each step: grams or liters to moles, moles of reaction with the limiting reactant, Change, After, moles to grams or liters, and percent yield where it is asked.
  Score = items right the first time / 22, sent as 0 to 100 after every item. Retakes give new problems and keep the best.
- The first Check of a step counts. A miss is named and the student goes on until the step is right (Show me after three misses), so one slip never costs the steps after it.
- Every student's 4: liters of a gas product at STP, grams of the excess reactant left over, and two percent yields, never two of a kind in a row, on four different reactions. In one of the
  last three, one gas is given in liters at STP. Every other amount is in grams, gases too, so 22.4 or a molar mass has to be chosen each time; the feedback names the wrong choice.
- Only a gas at STP is ever in liters (H₂, N₂, O₂, Cl₂, CO, CO₂, CH₄, C₂H₄, NO, SO₂). NO₂ and SO₃ are not gases at 0 °C, and HCl with a metal is the acid, so they stay in grams.
  What is left over is always asked in grams: "how many liters are left" would say which reactant is in excess.
- In at least two the reactant with the **larger number** in the question runs out, and in at least two the one with **more moles**. Both amounts are always given. The question never names the method or says what to do first.
- **Knowing the limiting reactant is not enough:** it is one item of the five or six in a problem, and in "moles to grams" the student chooses the amount from the whole finished table.
- **Significant figures never cost a point.** A right value with the wrong figures counts, with one line on what they should be. One rounded so far that its value changes is sent back, not counted. An empty box is not counted either.
- Molar masses are typed to the tenths place. A value from another periodic table counts (1.5%), as in the mole packages.
- The Before box of particles is beside the first problem only; both boxes show once a table is finished.

## Teacher links

- `src/index.html?step=<id or number>` opens one step (ids: warm, convert, predict, worked, check, faded, alone, yields, causes, mistakes, recall, set, results). Nothing is saved or sent.
- `?step=set&seed=<n>&problem=<1 to 4>` opens one graded problem of one student's set; add `&done` to see it finished.
- `ANSWER_KEY.md` has the lesson worked, the graded reactions with their molar masses, and two students' sets in full.

## How it is built

- `grams.js` is the model: one mixture (in moles) and one question give the grams and liters on screen, every line of the solution, the slips and the notes. It sits on `bca.js`, package 1's model.
  `mass.js` has the molar masses to the tenths. `problems.js` holds the lesson's problems and draws one student's four from a seed. `work.js` is the workbench, `figs.js` the bars,
  `steps.js` the other lesson steps, `app.js` the order, saving and scoring.
- **Files that are not this package's own:** `util.js`, `scorm.js`, `chem.js`, `reactions.js`, `particles.js`, `bca.js`, `table.js` and `styles.css` are package 1's; `elements.js`, `ptable.js` and `tex.js` are
  the formula packages' (`../../moles/combustion-analysis-scorm/`). The validator fails if one differs, so a fix goes into every copy. This package's own styles are in `grams.css`.
- Every mixture is chosen so that the grams and liters on screen change back to the moles in the table, and no number is printed whose figures cannot be told (110).
- No lesson reaction is graded. 2 Al + 3 Cl₂ and the reaction that makes water stay out: they are on the entrance exam sample of the AP prep program.
- The validator balances every reaction against a list typed again, adds every molar mass from a second list of atomic masses, works every problem again from the amounts in the question, checks
  every gas in liters against a list of boiling points, checks the mass before and after, and puts right answers from four other periodic tables through the judge.

## Before every commit

```bash
node tools/validate.js                    # must pass
node tools/answer-key.js > ANSWER_KEY.md
./build.sh                                # zip into dist/
node tools/walkthrough.js                 # Playwright, fake LMS; SHOTS=dir DARK=1 SEED=n optional
node tools/layout.js                      # Playwright: fits a Chromebook
```
