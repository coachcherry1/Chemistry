# BCA tables: plan for two SCORM packages (honors chemistry and the AP prep program)

Status: **approved 29 December 2026 with the answers below. Both packages are built: package 1 is zip v2, after the teacher's first review; package 2 is zip v2 (liters at STP added), waiting for the teacher's review.** Fills gaps G1 and G6 of
`ap-chemistry-prep/SIMULATIONS.md`.

## The teacher's answers (they win over anything below)

1. **Two packages.**
2. **The limiting reactant is found by moles of reaction:** the moles of each reactant ÷ its coefficient. The smaller one limits. (The plan first had "suppose all of it is used"; that is gone.)
   It is a row of the table, between Before and Change. In the particle steps the same row reads "Times it can run". Change = the smaller moles of reaction × each coefficient.
3. **Significant figures are not counted, but explained.** A right value with the wrong figures counts and gets one short line, for example "Sig figs: 1.67, not 1.6667. Dividing keeps 3, like 5.00."
   A number rounded so far that its value changes (2 for 1.67) is sent back to keep 3 figures, and is not counted as a miss.
4. **No liters at STP in package 1.** Package 2 has them: see answer 9.

**After trying package 1 (29 December 2026):**

5. **No table where a reactant is only said to be in excess (xs).** Both amounts are always given. This holds for package 2 too.
6. **4 graded tables, not 8.**
7. **Finding the limiting reactant must not be enough to answer a graded question.** Three of the four choices have the right one; the rest of the table decides.
8. **Pictures do not say how many moles a particle stands for** (the teacher asked whether the AP exams do; in the ones read they do not). A key to the atoms, and relative amounts.

**After package 2 was built (29 December 2026):**

9. **Liters of a gas at STP (22.4 L/mol) go into package 2,** because the AP prep course includes them. This replaces answer 4 for package 2 only.

**Changed while building package 1:** Before is typed only in the lesson's "whole table on your own"; in the other tables it is filled in (copying two numbers is not the skill). The mole ratio is taught through
moles of reaction, so the separate Change row step is gone. The case where both run out is a question in "Nearly the same".

**Key objective:** use a Before, Change, After table to show which reactant runs out, what is left over and how much product forms.
Then compare that amount with what was really collected (percent yield).

## The set

| # | Folder (in `chemistry/stoichiometry/`) | Activity | Time (estimate) |
| --- | --- | --- | --- |
| 1 | `bca-tables-scorm/` | BCA tables in moles, limiting and excess reactant, with particle pictures | about 25 min |
| 2 | `bca-grams-yield-scorm/` | BCA tables starting from grams, theoretical yield, percent yield | about 35 min |

Two packages, not one: together they are over an hour, and doing them on different days spaces the practice. One code base with a `config.js` switch,
as with the two mole conversion packages.

## Conventions

- Rows are **Before, Change, After**, each column under its substance in the balanced equation. The table is always in **moles** (particles in the first steps only).
- The Change row carries signs: minus for reactants, plus for products.
- Grams and liters never go in the table. They are converted on the way in and on the way out, as separate steps.
- Molar masses to the tenths place, 1.5% tolerance for other periodic tables. Significant figures: see answer 3.
- Equations are given balanced. Every compound is named and has its formula.

**The five steps:** 1. Write the amounts in Before. 2. Divide each reactant by its coefficient. 3. Pick the smaller moles of reaction. 4. Multiply it by each coefficient for Change.
5. Add Before and Change to get After. Package 2 adds "Grams to moles" before and "Moles to grams" after.

## The workbench

Equation on top, table under it, a **Before** box of particles on one side and an **After** box on the other, all on screen together at 1366x520. The boxes are
drawn from the table: a student who fills in Change sees that many particles react. An impossible Change (more than there is) is outlined as missing particles, not hidden.

## Package 1: in moles (built)

| Step | What students do | Why it is there |
| --- | --- | --- |
| 1. Warm-up | Three questions from memory: what a coefficient counts, a ratio (2 N₂ need 6 H₂), which picture is 2 H₂ + O₂ | Retrieval of balancing |
| 2. What is left? | See 4 H₂ and 3 O₂. Predict what is in the box after, then run the reaction once at a time until it stops | Generation. H₂ runs out although there is more of it |
| 3. The same reaction as a table | The table filled in one row at a time beside its particles | Worked example, dual coding |
| 4. Your turn | 6 H₂ and 2 O₂. The After box follows the Change row; particles that are not there are outlined | The same equation, the other one runs out |
| 5. From particles to moles | A mole of reaction defined. 0.400 and 0.300 mol: Change and After | One new idea |
| 6. Which one is limiting? | N₂ 2.50 and H₂ 6.00 mol; the rule for each row still beside it | Fading |
| 7. The whole table on your own | Al 6.00 and O₂ 5.00 mol, every row typed, no rules shown | Fading; the significant figure notes start here |
| 8. Nearly the same | CO 3.00 and 5.00 mol, each with 2.00 mol of O₂: which limits, what changed, and how much CO would use up both | Contrast, elaboration |
| 9. Find the mistake | Three tables, one error each: find the row, say why, fix it | Error analysis, after correct examples |
| 10. From memory | Put the five steps in order, then finish "the limiting reactant is the one with the smaller number of ..." | Retrieval before the graded part |
| 11. Graded questions | 4 | Below |
| 12. Graded tables | 4 | Below |
| 13. Results | By skill, with which step to go back to | Calibration |

**Graded:** 16 items. 4 choice questions (which box is After; which Change row; what is left over; what to add so that both run out together) and 4 tables with 3 items each
(moles of reaction with the limiting reactant, the Change row, the After row).

- 3 tables where one reactant runs out, 1 where both run out together (never first). The prompt never says which kind it is.
- In at least 2 of the 3, the reactant with **more** moles runs out. It is not always the one listed first.
- The picture fades: both boxes for table 1, Before only for 2, none for 3 and 4. It comes back after a miss.

## Package 2: from grams, and percent yield (built)

| Step | What students do | Why it is there |
| --- | --- | --- |
| 1. A BCA table from memory | 2.00 mol Mg and 1.50 mol O₂, every row but Before | Spaced retrieval of package 1 |
| 2. Grams, liters and moles from memory | 36.0 g of water to moles, 0.250 mol of CO₂ to grams, 4.48 L of N₂ at STP to moles, set up with the units cancelling | Retrieval of mole conversions |
| 3. Can you tell from the grams? | 14.0 g N₂ and 4.00 g H₂. Predict who runs out, then decide from the particles | Generation: N₂ does, although it has more grams |
| 4. Grams in, grams out | That problem worked, a step at a time: 0.500 and 2.00 mol, table, 17.0 g NH₃, 1.0 g H₂ left | Worked example |
| 5. The mass check | 14.0 + 4.00 = 17.0 + 1.0. Why do grams add up when moles do not? | Elaboration; a check students can use on a test |
| 6. With some help | 28.0 g CO and 8.40 L O₂ at STP, the moles given and the rules shown (16.8 L CO₂) | Fading; liters in and out |
| 7. On your own | 38.1 g Cu and 8.96 L O₂ at STP: how many grams are left over? | Fading; a different amount to pick; 22.4 going in, a molar mass coming out |
| 8. How much did you really get? | A yield bar: the table's grams is the full bar, the grams collected fills part. 13.6 g of 17.0 g is 80.0%; then Al₂O₃, 75.0%, from the finished table | Dual coding of a ratio |
| 9. Why is it not 100%? | Five things that happen in a lab: lowers it, no change, raises it | Elaboration |
| 10. Find the mistake | Three solutions: grams in the table, a molar mass times 2, dividing by the starting mass. Find it, say why, do it right | Error analysis, after correct examples |
| 11. From memory | The six steps in order, then what the theoretical yield is | Retrieval before the graded part |
| 12. Graded problems | 4 | Below |
| 13. Results | By skill, every problem worked | Calibration |

**Graded:** 4 problems, 22 items, one per step (grams or liters to moles; moles of reaction with the limiting reactant; Change; After; moles to grams or liters; percent yield where it is asked). One asks for liters of a gas product at STP, one for
grams left over, two for the percent yield, never two of a kind in a row. In one of the last three a gas is given in liters at STP; every other amount is in grams. In at least two the reactant with the larger number runs out, and in at least two the one with more moles. No prompt names the method.

**Decided while building package 2** (the teacher's answers 5 to 8 followed; these are for the teacher's review): 4 graded problems, as in package 1; no separate choice questions, since a problem of five or six steps already asks for more than the limiting reactant;
"Moles to grams" starts from the whole finished table, and the student picks the amount; numbers already worked out are not typed again.

## Learning design

**Prerequisites:** reading a formula, balancing, grams to moles. Nothing else is assumed; the mole ratio is recalled in package 1, step 1, and used from step 2.

**1. Written for a novice.** New words, each defined where it first appears and kept in Vocabulary: limiting reactant, excess reactant, moles of reaction, mole ratio, theoretical yield, actual yield, percent yield.
"Runs out first" comes before "limiting reactant", so the idea has a plain name first. One new idea per step; steps are named and stay on screen.

**2. Cognitive science.** Retrieval (warm-ups, From memory), spacing (two days, package 2 opens with package 1), interleaving (types mixed and unlabelled in both graded sets), generation (predict before every reveal),
fading (worked, partly worked, alone; the picture fades too), elaboration (why grams add up, what changed the answer), contrasting cases, error analysis, calibration (first answer counts, results by skill).
No opt out: a wrong answer is named, then put right before Next. Show me after three misses.

**3. Dual coding.** Every table in the lesson has its particle boxes, drawn from the same numbers. Students go both ways: picture to table and table to picture. Package 2 uses the yield bar.

**The misconceptions built into predictions, wrong choices and Find the mistake:**

| Misconception | What answers it |
| --- | --- |
| The one with fewer moles (or grams) runs out | Steps 2, 4 and 8 of package 1, step 2 of package 2 |
| Both reactants are always used up | Step 2 of package 1: one O₂ is still there |
| The Change row is the same number all the way across | Steps 3 and 4; Find the mistake |
| The coefficients go in the Before row | Find the mistake |
| Grams can go in the table | Package 2, step 3; Find the mistake |
| Percent yield is actual over the starting mass | The yield bar; Find the mistake |

**What the research says, and does not.** Students' belief that both reactants are used up is reported by Gauchon and Méheut (*Chem. Educ. Res. Pract.*, 2007, 8, 362), and the "fewer moles" rule is listed as a common misconception by
the Royal Society of Chemistry's teaching resources. For BCA tables themselves we found teachers' reports, not controlled studies.

## Left out

Liters at STP in package 1, particles, molarity, balancing inside the problem, more than two reactants, ICE tables.

## Building it

- Reused: the particle drawings and equation model (balancing packages), the periodic table and typeset solutions (formula packages), `scorm.js`, `util.js`. New: the table and the run-it-once box (package 1), the lines from grams, the mass bars and the yield bar (package 2).
- One model computes every number, slip and picture; the validator works each problem a second way and checks the mass balance, the limits on the graded draw and the wording rules.
- House shell: Submit answer on every graded choice, best score kept, saves in the LMS, runs as a web page, Chromebook size, keyboard and touch, dark mode, reduced motion, no em dashes.
- The entrance exam sample (2 Al + 3 Cl₂) and sample item 14 are never used in the lesson or graded sets.
- Order: package 1, the teacher's review, then package 2.
