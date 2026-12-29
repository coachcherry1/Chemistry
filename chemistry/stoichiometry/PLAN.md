# BCA tables: plan for two SCORM packages (honors chemistry and the AP prep program)

Status: **plan for the teacher's approval, 29 December 2026. Nothing is built.** Fills gaps G1 and G6 of `ap-chemistry-prep/SIMULATIONS.md`.

**Key objective:** use a Before, Change, After table to show which reactant runs out, what is left over and how much product forms.
Then compare that amount with what was really collected (percent yield).

## The set

| # | Folder (in `chemistry/stoichiometry/`) | Activity | Time (estimate) |
| --- | --- | --- | --- |
| 1 | `bca-tables-scorm/` | BCA tables in moles, limiting and excess reactant, with particle pictures | about 30 min |
| 2 | `bca-grams-yield-scorm/` | BCA tables starting from grams, theoretical yield, percent yield | about 35 min |

Two packages, not one: together they are over an hour, and doing them on different days spaces the practice. One code base with a `config.js` switch,
as with the two mole conversion packages.

## Conventions

- Rows are **Before, Change, After**, each column under its substance in the balanced equation. The table is always in **moles** (particles in the first steps only).
- The Change row carries signs: minus for reactants, plus for products. A reactant there is plenty of is written **xs**.
- Grams never go in the table. They are converted on the way in and on the way out, as separate steps.
- Molar masses to the tenths place, 1.5% tolerance for other periodic tables. Significant figures are not judged **(default)**.
- Equations are given balanced. Every compound is named and has its formula.

**The five steps, on screen in these words:** 1. Fill in Before. 2. Who runs out? 3. Fill in Change. 4. Fill in After. 5. Check it.
Package 2 adds "Grams to moles" before and "Moles to grams" after.

**Finding who runs out (default):** pick a reactant and suppose all of it is used. How much of the other does that need? Is there enough? If not, the other one runs out.
No separate trick to memorize, and a wrong guess shows itself as a negative number in After.

## The workbench

Equation on top, table under it, a **Before** box of particles on one side and an **After** box on the other, all on screen together at 1366x520. The boxes are
drawn from the table: a student who fills in Change sees that many particles react. An impossible Change (more than there is) is outlined as missing particles, not hidden.

## Package 1: in moles

| Step | What students do | Why it is there |
| --- | --- | --- |
| 1. Warm-up | Three questions from memory: what a coefficient counts, what a subscript counts, which picture matches 2 H₂ + O₂ | Retrieval of balancing |
| 2. What is left? | See 4 H₂ and 3 O₂. Predict what is in the box after. Then press React to run one reaction at a time until it stops (4 H₂O and 1 O₂) | Generation. H₂ runs out although there is more of it |
| 3. The table | The same reaction as a table, one row at a time, each number linked to its particles | Worked example, dual coding |
| 4. Same reaction, new mixture | 6 H₂ and 2 O₂. Predict, then fill in After (0 O₂, 2 H₂ left, 4 H₂O) | Contrasting cases: the same equation, the other one runs out |
| 5. Particles to moles | The same table read in moles; why the ratio does not change | One new idea |
| 6. The Change row | One amount given, the other xs. Worked, then one box missing, then alone | Fading |
| 7. Who runs out? | 2 CO + O₂ with 3.0 and 2.0 mol, worked; N₂ + 3 H₂ with 2.5 and 6.0 mol, partly worked; 4 Al + 3 O₂ with 6.0 and 5.0 mol, alone | Fading, on the hardest step |
| 8. Nearly the same | 2 CO + O₂ again with 5.0 and 2.0 mol, beside 3.0 and 2.0. Decide, then say what changed the answer | Contrast, elaboration |
| 9. Find the mistake | Three tables by "another student", one error each: find the row, say why, fix it | Error analysis, after correct examples |
| 10. From memory | Put the five steps in order, then finish "the reactant that runs out is the one that..." with the notes put away | Retrieval before the graded part |
| 11. Graded set | 4 questions and 8 tables, mixed | See below |
| 12. Results | By skill, with which step to go back to | Calibration |

**Graded:** 28 items. 4 choice questions (read an After picture; pick the picture of a table; which statement about the excess is true; why this one runs out) and 8 tables with 3 items each
(who runs out, the Change row, the After row).

- 1 table with one reactant in excess (xs), 6 with both amounts given, 1 where both run out together. The prompt never says which kind it is.
- In at least 3 of the 6, the reactant with **more** moles runs out. It is listed first in half.
- Two problems are near twins (same equation, one amount changed), at least two problems apart.
- The picture fades: live for tables 1 to 3, Before box only for 4 and 5, none for 6 to 8. It comes back after a miss.

## Package 2: from grams, and percent yield

| Step | What students do | Why it is there |
| --- | --- | --- |
| 1. Warm-up | One whole table in moles from memory, and one grams to moles conversion | Spaced retrieval of package 1 and of mole conversions |
| 2. Can you tell from the grams? | 14.0 g N₂ and 4.0 g H₂. Predict who runs out | Generation: N₂ does, although it has more grams |
| 3. Grams in, grams out | That problem worked: 0.500 and 2.0 mol, table, 17.0 g NH₃, 1.0 g H₂ left | Worked example |
| 4. The mass check | 14.0 + 4.0 = 17.0 + 1.0. Why do grams add up when moles do not? | Elaboration; a check students can use on a test |
| 5. Less help | 24.3 g Mg and 20.0 g O₂, partly worked (40.3 g MgO, 4.0 g O₂ left); then one alone | Fading |
| 6. Theoretical and actual | A yield bar: the table's grams is the full bar, the grams collected fills part. 13.6 g of 17.0 g is 80.0% | Dual coding of a ratio |
| 7. Why under 100%? | Sort real causes (spilled, still reacting, side reaction) from things that are not; then what a result over 100% suggests (still wet) | Elaboration |
| 8. Find the mistake | Three solutions, one error each | Error analysis |
| 9. From memory | Order all the steps, grams to grams | Retrieval |
| 10. Graded set | 8 mixed problems | See below |
| 11. Results | By skill | Calibration |

**Graded:** 8 problems, one item per step, every type mixed: grams of product (3), grams of excess left (2), percent yield (2), and one with a reactant in excess (xs).
Students choose what to do first; no prompt names the method. At least half have the reactant with more grams running out.

## Learning design

**Prerequisites:** reading a formula, balancing, grams to moles. Nothing else is assumed; the mole ratio is taught in package 1, steps 3 to 6.

**1. Written for a novice.** New words, each defined where it first appears and kept in Vocabulary: limiting reactant, excess reactant, mole ratio, theoretical yield, actual yield, percent yield.
"Who runs out?" comes before "limiting reactant", so the idea has a plain name first. One new idea per step; steps are named and stay on screen.

**2. Cognitive science.** Retrieval (warm-ups, From memory), spacing (two days, package 2 opens with package 1), interleaving (types mixed and unlabelled in both graded sets), generation (predict before every reveal),
fading (worked, partly worked, alone; the picture fades too), elaboration (why grams add up, what changed the answer), contrasting cases, error analysis, calibration (first answer counts, results by skill).
No opt out: a wrong answer is named, then put right before Next. Show me after three misses.

**3. Dual coding.** Every table in the lesson has its particle boxes, drawn from the same numbers. Students go both ways: picture to table and table to picture. Package 2 uses the yield bar.

**The misconceptions built into predictions, wrong choices and Find the mistake:**

| Misconception | What answers it |
| --- | --- |
| The one with fewer moles (or grams) runs out | Steps 2 and 7 of package 1, step 2 of package 2 |
| Both reactants are always used up | Step 2 of package 1: one O₂ is still there |
| The Change row is the same number all the way across | Step 6; Find the mistake |
| The coefficients go in the Before row | Find the mistake |
| Grams can go in the table | Package 2, step 3; Find the mistake |
| Percent yield is actual over the starting mass | The yield bar; Find the mistake |

**What the research says, and does not.** Students' belief that both reactants are used up is reported by Gauchon and Méheut (*Chem. Educ. Res. Pract.*, 2007, 8, 362), and the "fewer moles" rule is listed as a common misconception by
the Royal Society of Chemistry's teaching resources. For BCA tables themselves we found teachers' reports, not controlled studies.

## Left out (default)

Liters at STP, particles, molarity, balancing inside the problem, more than two reactants, ICE tables.

## Building it

- Reused: the particle drawings and equation model (balancing packages), the dimensional analysis setup, periodic table and typeset solutions (formula packages), `scorm.js`, `util.js`. New: the table, the react-one-at-a-time box, the yield bar.
- One model computes every number, slip and picture; the validator works each problem a second way and checks the mass balance, the limits on the graded draw and the wording rules.
- House shell: Submit answer on every graded choice, best score kept, saves in the LMS, runs as a web page, Chromebook size, keyboard and touch, dark mode, reduced motion, no em dashes.
- The entrance exam sample (2 Al + 3 Cl₂) and sample item 14 are never used in the lesson or graded sets.
- Order: package 1, the teacher's review, then package 2.
