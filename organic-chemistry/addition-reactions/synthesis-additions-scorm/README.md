# Addition Reactions 5: Predicting Products and Synthesis

**Web version** (runs without Schoology; progress saves in the browser): <https://coachcherry1.github.io/Chemistry/organic-chemistry/addition-reactions/synthesis-additions-scorm/src/index.html>
(GitHub Pages shows only `main`: the address works once the branch is merged.)

A SCORM 1.2 activity for Schoology, for the organic chemistry elective (Klein, *Organic Chemistry*, 4th edition, sections 8.14
and 8.15). Module 5 of six in the addition-reactions unit (`../PLAN.md`): every path mixed, predicting any addition product, and
then the question turned round: given a product, choose the reagents, in one step or two (an elimination from the substitution
and elimination activity, then an addition, or the other way round). About 40 minutes. Same look, controls, saving and grading as
modules 1 to 4.

---

## What students do

| Part | Steps | What happens |
| --- | --- | --- |
| 1 Predicting products | 4 + checkpoint | **From memory** (never graded): t-BuOK's Hofmann product, ethoxide's function, hydroboration, anti addition of Br₂, ozonolysis. **The chart from memory**: thirteen reagent cards, each put in its column (carbocation, bridge, one step, or HBr with peroxides); its product on 2-methylbut-2-ene is drawn when it is placed. **Klein's three questions**: carbocation, bridge or one step first, then which two groups add, Markovnikov or anti-Markovnikov, and syn or anti and whether it matters (how many new chirality centres); one question at a time, the first problem worked (Show this step for each answer and its reason), the next with two and one answers worked, then two alone; the product is drawn when all four are right. **Predict the products**: seven builds on the product builder, every path mixed (a hydride shift, anti on a cis alkene, HBr with peroxides, hydroboration on a ring, oxymercuration, OsO₄, the peroxy acid). **Checkpoint 1** (5). |
| 2 Planning a synthesis | 5 + checkpoint | **One-step synthesis**: *synthesis*; the start and the target, the new groups ringed; the three questions answered from the picture, then the reagents chosen from twelve (when two give the same product, both count: H₃O⁺ or Hg(OAc)₂ when nothing can rearrange, OsO₄ or cold KMnO₄). **Addition, substitution or elimination?** six reactions drawn and sorted into addition, SN2, SN1, E2 and E1 (Klein's table, from the substitution and elimination activity's model), each product drawn when sorted; *Zaitsev product* and *Hofmann product* recalled. **Move a Br**: predict the alkene needed, *retrosynthesis* (⇒, "can be made from"), then eliminate and add (worked, one step worked, alone); each right reagent draws the compound it makes, and the finished plan is read backwards. **Move a C=C**: add HBr, then eliminate with NaOEt (Zaitsev) or t-BuOK (Hofmann). **Plan it yourself**: five targets, one step or two decided first. **Checkpoint 2** (5). |

**Graded (10):** Checkpoint 1 draws 5 (a why question, a vocabulary question, a graded build and a graded arrow drawing in its
core), Checkpoint 2 draws 5 (a one-step synthesis, a two-step synthesis, a why question and a vocabulary question in its core).
Choice questions: a click selects and **Submit answer** grades; a drawing or a build: the first **Check** counts. A wrong answer
counts, is struck out with its own feedback, and the student answers again until right. Retakes draw a new mix and keep the best
score. No reaction or synthesis the lesson worked is ever asked, and no question draws the product a graded build of its
checkpoint asks for (the validator checks all three).

## The chemistry, and the teacher's choices

- **Klein's three questions** after the path: which two groups add, Markovnikov or anti-Markovnikov (or neither: the same group
  on both carbons, or two alike carbons), syn or anti and whether it matters (no new chirality centre, one, or two). Every
  answer comes from the model; wrong answers name the slip (what that pair of groups comes from, the path of the reagent, how
  many carbons became chirality centres).
- **A synthesis is computed, never typed** (`Add.route`): an addition reagent adds across the C=C; NaOEt or t-BuOK acts on an
  alkyl bromide and keeps its major product from the substitution and elimination activity's model (Zaitsev with NaOEt, Hofmann
  with t-BuOK, and SN2 when NaOEt meets a 1° bromide, so no alkene). A wrong reagent says what it makes, or why it cannot work
  (no C=C to add to, no leaving group to eliminate, a 1° bromide substituted).
- **No meso compounds** (the teacher, Dec 2026: not taught this year): no reaction or route ends in one (the validator checks);
  the plan's "a meso product" in the predict step is left out.
- **Changes from the plan (tell the teacher):** the E2 and the addition of a two-step synthesis are drawn compound by compound,
  not played as mechanisms; the chart from memory is a card sort with buttons, not a drag; the full chart is the drawer on every step,
  and the results page has no drawn table of Klein's useful reagents; the predict step has seven builds, not eight (the builder does not cut a C=C, so
  ozonolysis is in the chart, the warm-up and checkpoint 1 instead).
- **No chapter, section or numbered mechanism in student text; every compound named is drawn; nothing flips** (each addition
  product is drawn in its alkene's frame, in the synthesis row and in the retrosynthesis under it).

## Vocabulary (the teacher's emphasis)

Two new words: synthesis and retrosynthesis, each with a word card where it is first needed, a say-it-back sentence, a
vocabulary question in checkpoint 2's core and many more uses. Syn addition, anti addition, Zaitsev product and Hofmann product
come back as "Word you know" cards.

## Files

The unit's packages share one code base: every file in `src/js` except `config.js`, `pkg.js`, `steps.js` and `quiz.js`, the
stylesheet and the four tools are the same in all of them (each validator checks against the other packages).

- Added to the shared files for this module: `Add.route`, `Add.ELIM` and `Add.hasCC` in `add.js` (React from the substitution and
  elimination activity does the eliminations); the `route` and `retro` figures and `U.startMol`, `U.keyText` in `app.js`; the
  synthesis, retrosynthesis, Zaitsev and Hofmann words in `words.js`; the validator's route checks.
- This package: `config.js` (ids, save key `addition-m5-synthesis-state`, SCHEMA 1; zip v2: the
  sort cards shuffled per student, the two predictions name and draw their targets), `pkg.js` (steps, predictions, intro,
  lesson reactions `LESSON`, lesson syntheses `ROUTES`, words), `steps.js` (the renderers: `reagentsort`, `kleinq`, `predict`,
  `onestepsyn`, `aorse`, `twostep`, and `askChain`, one question at a time with worked steps), `quiz.js` (the checkpoints;
  `check: { route: [start, [keys per choice]] }`). SCORM identifiers `SYNTHADD_*`.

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

Teacher links: `src/index.html?step=<id or number>`, and `?step=quiz-B&all` shows every question of a pool.
