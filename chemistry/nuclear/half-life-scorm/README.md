# Half-Life (honors chemistry, SCORM 1.2)

Half-life at whole half-lives, with no equations: read a half-life off a graph, and work out the mass left, the original
mass, the time elapsed and the length of a half-life with **the arrows** (the teacher's method). Package 2 of the nuclear
unit (`../PLAN.md`); package 1 is `../alpha-beta-decay-scorm/`. About 35 minutes (v3, shortened at the teacher's request).

**Web version (GitHub Pages, once merged into `main`):**
https://coachcherry1.github.io/Chemistry/chemistry/nuclear/half-life-scorm/src/index.html

**Schoology:** upload `dist/half-life-v3.zip` as a SCORM package. It reports a score from 0 to 100
(`cmi.core.score.raw`) and marks itself completed at the results screen; no mastery score. Retakes keep the best score.

## What students do

13 steps in 5 parts.

1. **What a half-life is:** what iodine-131 becomes (package 1 again, from memory); then 64.0 g of iodine-131 drawn as 64
   dots: predict how much is left after two half-lives, then let one half-life pass at a time. Half of what is left turns
   into xenon-131 (which dots is random), the arrows gain a box and the graph a point, together.
2. **Graphs:** read a half-life off a graph, guided (start, half of it, across to the curve, down to the time axis; then
   check that half to a quarter takes the same time), then a percent graph (guide lines on request). Draw the curve: type the
   time and mass after each half-life and watch them plot, then a second isotope on the same graph (which curve falls faster?).
   **Checkpoint 1** (4 graded questions).
3. **The arrows:** mass left (worked, the first arrow given, alone); mass at the start (worked, then alone: double going back
   in time; new boxes go on the left); **count the arrows** (time elapsed worked, time elapsed alone, then the length of a
   half-life); fractions and percents (percent left, fraction decayed, an age from a percent left); find the mistake (divided by
   the number of half-lives; counted the masses instead of the arrows); then **atoms, moles and other units**: the worksheet's
   thorium-234 example (grams to atoms, the decay equation), atoms halved with the half-life asked in milliseconds, atoms to
   grams then the arrows, and the grams of daughter formed.
4. **Graded:** 10 problems in mixed order: 1 graph (grams or percent), 1 amount left, 1 amount at the start, 1 time elapsed
   (one of those two in atoms or moles), 2 half-lives (one asked in a smaller unit), 1 percent, fraction or age, atoms to
   grams, the daughter formed, and last the worksheet's three-part problem (mass left, atoms, the nuclear equation).
5. **Results.**

**The arrows:** `64.0 g --8.03 days--> 32.0 g --8.03 days--> 16.0 g`. Buttons add or remove an arrow; each box is typed.
Beside them a graph plots every box as it is typed (one point per half-life). In the lesson each box is marked (half of
the one before, or double the one after); in graded problems the marks appear after the first answer has been checked.
**The rest fill in** (v3): on the third and later problems of a lesson step and in every graded problem, once the first two
boxes the student types are right, every other box fills itself (and each arrow added after that). The halving has been
shown twice, so the time goes into counting the arrows and reading the answer; the boxes are never graded.

## Grading

32 items: checkpoint 1 (4) and the 10 problems: a graph reading is 1 item; each calculation is 2 (the number of half-lives
and the answer); atoms to grams is 4 (molar mass, grams, half-lives, answer); the daughter formed is 4 (half-lives, moles
decayed, the daughter's molar mass, its grams); the last problem is 7 (half-lives, mass left, the molar mass, the atoms, and the equation's mass number,
atomic number and symbol). The first answer to each item counts; a wrong answer is put right before going on (Show me after
three misses); a box left empty is not an answer. An answer that follows from the student's own count of half-lives counts,
so a miscount is charged once.

**Sig figs are not judged** (the teacher): an answer counts if it is within 1% or is the exact value rounded to 2 or more
significant figures (1.1, 1.13 and 1.125 all count for 1.125 g). A graph reading counts within half a minor gridline.

## Teacher's choices

- The arrows, not a table and not an equation; every problem is a whole number of half-lives. The validator fails on
  exponents, logarithms, N₀ or a decay constant anywhere in student text.
- Added after the 2025 exam audit: atoms or moles as the amount, atoms to grams (both directions), an answer in a smaller unit
  (s to ms, min to s, h to min, days to h), percent left to age, fraction left, the grams of daughter formed, two curves on one
  graph. The save stays under SCORM 1.2's 4096 characters by leaving out the details of the oldest finished lesson steps.
- Shortened in v3 (the teacher: the arrows section was robust but too long): mass at the start has 2 problems; time elapsed
  and the length of a half-life are one step of 3; fractions and percents has 3 cards; the two atoms steps are one of 4; the
  rest of the arrows fill in after two right boxes; the graded set is 10 problems (one graph, one amount left, one time).
- The molar mass of one isotope is its mass number in g/mol (234 g/mol for thorium-234), not the periodic table's average.
  Avogadro's number is 6.02 × 10²³.
- Parent and daughter; the beta particle is ⁰₋₁β and the alpha particle ⁴₂He (as in package 1).
- Half-lives are real (NNDC, rounded to 3 significant figures; carbon-14 the textbook 5730 years).

## Notes on the worksheet

- Polonium-214's half-life is 164 microseconds, not 164 seconds.
- The technetium used in hospitals is technetium-99m (6.0 hours); technetium-99 itself lasts 211,000 years.
- Iodine-125 decays by electron capture, so it is not used here (every isotope here decays by alpha or beta, so its
  daughter can always be asked).
- Question 3 (80% decayed) falls between half-lives and is not asked.

## Teacher links

- `src/index.html?step=<id or number>` opens any step (ids: decay, watch, graphs, draw, quizA, left, orig, count, frac,
  mistake, atoms, set, results).
- `?step=set&seed=<n>&problem=<1 to 10>` opens a student's problem (the seed is in their saved state); add `&done` for it
  finished.

## Files

- `src/js/halflife.js`: the model: half-lives shown, masses and times written, rounding, typed numbers, grams to atoms.
- `src/js/graph.js`: the decay graph (grid, curve, points, reading guides, half-life brackets).
- `src/js/arrows.js`: the arrows.
- `src/js/calc.js`: one problem (arrows, answers, graph, the atoms part and the equation), its judge and messages.
- `src/js/problems.js`: the lesson's problems, the graded set, checkpoint 1, prompts and explanations.
- `src/js/steps.js`: the lesson steps and checkpoint 1.
- `src/js/app.js`: steps, saving, scoring, results. `scorm.js`, `util.js`, `config.js`: the house shell.
- Shared with package 1 (identical copies, both validators check): `nuclides.js`, `nucleus.js`, `ptable.js`, `builder.js`,
  `util.js`, `scorm.js`.

## Before every commit

```bash
node tools/validate.js
node tools/answer-key.js > ANSWER_KEY.md
./build.sh
node tools/walkthrough.js
node tools/layout.js
```
