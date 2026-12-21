# Addition Reactions 6: Mixed Test Review

**Web version** (runs without Schoology; progress saves in the browser): <https://coachcherry1.github.io/Chemistry/organic-chemistry/addition-reactions/review-additions-scorm/src/index.html>
(GitHub Pages shows only `main`: the address works once the branch is merged.)

A SCORM 1.2 activity for Schoology, for the organic chemistry elective (Klein, *Organic Chemistry*, 4th edition, chapters 7 and
8). Module 6 of six in the addition-reactions unit (`../PLAN.md`): a mixed test review of substitution and elimination and of
every addition. **It counts** (the teacher's answer: the review module counts; retakes keep the best score). About 45 minutes.

---

## What students do

**One review of 30 questions**, then the results.

- **The draw:** each topic filled to its quota at random from a pool of 64, so a retake gets a new set: substitution and
  elimination products 6, the function of the reagent and why 4 (a third of the run), addition products 5 (one is always a
  graded build), carbocation, bridge or one step 3 (one is always a graded arrow drawing), Markovnikov, syn and anti, racemic 3,
  ozonolysis 2, synthesis 3, why questions 2, names and words 2.
- **The order is the student's own,** with the topics spread out: no two questions of a topic in a row, any topic can come first.
- **Answering:** a click selects and **Submit answer** grades; the first answer counts. A wrong answer is struck out with its own
  feedback, and the other choices lock for 4 seconds (read why first); the student answers again until right; then the
  explanation. A build or a drawing: the first Check counts.
- **A question missed on the first try comes back** four questions later, marked "not graded this time", at most twice.
- **Results:** the score (the best attempt is the one the gradebook keeps), the first-try score by topic with where to go back
  to for each topic missed (a module or the substitution and elimination activity), the word cards of the words in missed
  questions, and the big ideas.

## Kinds of question (every molecule drawn from the model)

Predict the product (additions, and SN1, SN2, E1, E2 from the substitution and elimination activity's model); the reagents for a
one-step or two-step synthesis; carbocation, bridge or one step, and the intermediate; graded arrow drawings and builds;
Markovnikov, syn and anti, racemic or one product; ozonolysis both ways (a diene included); the function of the reagent; why
questions (claim and reason); naming alkenes; vocabulary. Every wrong choice is a named error: regiochemistry reversed, syn and
anti swapped, the enantiomer missing, a rearrangement missed, SN2 vs E2, Zaitsev vs Hofmann, retention for inversion, a piece
lost in ozonolysis, a step in the wrong order.

**No meso compounds** (the teacher, Dec 2026: not taught this year; `config.js` `meso: false`, and the validator checks).

## The shell's review mode (shared code, used only here)

The unit's checkpoint shell in `app.js` takes, per checkpoint: `quota` (questions per strand; the core counts inside them),
`strands` (a label and where to go back to, for the results), `returns` and `maxReturns` (a missed question comes back, ungraded),
and `lock` (ms the other choices stay closed after a wrong answer). `reviewDraw()` fills the quotas and spreads the strands; the
figure `{ react: [smiles, key, which], mirror }` draws a substitution or elimination product from React (`major`, a mechanism, or
Zaitsev/Hofmann). The validator checks the quotas, the strands, `check: { react }`, `check: { path }` and every other check.

## Files

The unit's packages share one code base: every file in `src/js` except `config.js`, `pkg.js`, `steps.js` and `quiz.js`, the
stylesheet and the four tools are the same in all of them (each validator checks against the other packages).

- This package: `config.js` (ids, save key `addition-m6-review-state`, SCHEMA 1; zip v2: every choice drawn the way its
  question draws the molecule, full size, in the stem's frame by `Layout.overlay`), `pkg.js` (the two steps, intro, big ideas),
  `steps.js` (empty: no lesson steps), `quiz.js` (the pool of 64, built with small helpers for product, path and substitution or
  elimination questions). SCORM identifiers `REVIEWADD_*`.

## Checks (run in this folder before every commit)

```bash
node tools/validate.js
```

```bash
node tools/answer-key.js > ANSWER_KEY.md
```

```bash
./build.sh
```

```bash
node tools/walkthrough.js
```

```bash
node tools/layout.js
```

Teacher link: `src/index.html?step=review&all` shows every question of the pool in order (nothing is saved for a student).
