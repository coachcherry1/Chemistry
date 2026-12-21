# Addition Reactions 1: Alkenes and Addition

**Web version** (runs without Schoology; progress saves in the browser): <https://coachcherry1.github.io/Chemistry/organic-chemistry/addition-reactions/alkenes-addition-scorm/src/index.html>
(GitHub Pages shows only `main`: the address works once the branch is merged.)

A SCORM 1.2 activity for Schoology, for the organic chemistry elective (Klein, *Organic Chemistry*, 4th edition, sections 8.1
to 8.4). Module 1 of six in the addition-reactions unit (`../PLAN.md`): what an addition is, how the six additions and the
alkenes are named, the degree of substitution, why temperature decides addition or elimination, and the π bond's first attack,
which sets the path. About 25 minutes. Same look, controls, saving and grading as module 2 (`../carbocation-additions-scorm/`).

**The teacher's idea runs the unit: carbocation, bridge or one step.** This module ends by drawing the first step of HBr's
addition and showing the three-column chart with its pictures; modules 2, 3 and 4 fill the columns.

---

## What students do

| Part | Steps | What happens |
| --- | --- | --- |
| 1 Alkenes | 6 + checkpoint | **From memory** (never graded): name a drawn proton transfer, pick the nucleophile from ethylene and HBr, the weaker of the σ and π bonds (drawn), E or Z for a drawn alkene; a wrong answer explains itself. **What is an addition?** Predict which bond breaks, then play HBr adding across ethylene: the π bond's lobes shrink as a C–H and a C–Br σ bond grow, labelled on the picture; then run it backwards (an elimination). Word card *addition reaction*; say it back. **The name says what adds** (words to picture): each of the six names split into its parts beside a key of word parts; the student picks the two groups (tiles H, Br, OH) and the product of ethylene draws itself with the new atoms ringed, then the word's card appears. The first is worked with Show this step. Then the confusable pairs side by side (hydration and hydrogenation, halogenation and halohydrin formation) and a sentence. **Name the addition** (picture to words): six pictures of 2,3-dimethylbut-2-ene with two atoms added (ringed), named one at a time. **Alkenes are everywhere**: tap every C=C in ethylene, propylene, limonene (oranges) and codlemone (the codling moth's pheromone, used in apple orchards). **Naming alkenes**: Klein's steps as five decisions (the parent chain that holds the C=C, the end it is numbered from, the C=C's number, the branches, E or Z) with the name building under the drawing; worked, partly worked, then two alone; then the common names (ethylene, propylene, vinyl, allyl). **Degree of substitution**: word card *vinylic carbon*; tap the carbons bonded to the C=C of 2-methylbut-2-ene and cyclohexene; card *degree of substitution*; sort six alkenes (two rings) into mono- to tetrasubstituted; the Zaitsev product; say it back. **Checkpoint 1** (4). |
| 2 Why and how | 2 + checkpoint | **Temperature decides**: predict, then the bonds broken and formed as bar heights (no numbers), ΔS from two molecules becoming one, and a temperature slider moving the ΔH, −TΔS and ΔG bars and a box of 12 molecules from bromoethane (cold) to ethylene and HBr (hot); say it back. **The π bond attacks first**: predict what it attacks, draw the two arrows of HBr's first step (ungraded, Show me after three misses); it plays; word card *intermediate*; the three-path chart with its pictures; say it back. **Checkpoint 2** (4). |

**Graded (8):** Checkpoint 1 draws 4 (naming, the degree of substitution, a name decoded or a picture named, and a vocabulary
question); Checkpoint 2 draws 4 (why temperature decides, which conditions favour addition, a graded arrow drawing of the first
step, and a vocabulary question). Choice questions: a click selects and **Submit answer** grades; a drawing: the first
**Check** counts. A wrong answer counts, is struck out with its own feedback (the misconception and the next move), and the
student answers again until right. Retakes draw a new mix and keep the best score. No lesson reaction is ever asked.

**Animations:** the addition played forwards and backwards (π lobes to σ bonds); the first mechanism step played once its
arrows are right; the temperature slider with its bars and its box of molecules. With reduced motion each shows still frames.

**The teacher's notes on zip v1 (Dec 2026), built into v2:** the word card in "What is an addition?" spilled out of its column
in a window narrower than full screen (each reaction kept on one line): a card's example and non-example now stack when the
card is narrow and each reaction shrinks to its cell, and `tools/layout.js` now fails when anything sticks out of a card or
panel. The pictures in "Temperature decides" were small: the bond bars, the ΔG bars of the word card and the equilibrium are
larger, and the equilibrium's molecules are drawn at one scale.

## Vocabulary (the teacher's emphasis)

Ten new words: addition reaction, hydrohalogenation, hydration, hydrogenation, halogenation, halohydrin formation,
dihydroxylation, vinylic carbon, degree of substitution, intermediate. Each gets a **word card** where it is first needed
(meaning, word parts, an example and a non-example drawn from the model), is said back, comes back in a checkpoint core
(every core has a vocabulary question) and is used at least four more times (the validator counts). The six names are decoded
from their word parts (hydro-, hydr-, halo-, -hydrin, di-, hydroxyl, -ation) in both directions. Ethylene, propylene, vinyl and
allyl are in the Vocabulary drawer and on a common-names card. Recalled words (π bond, E and Z, elimination, thermodynamically
favorable, proton transfer) come back as "Word you know" cards.

## Files

The unit's packages share one code base: every file in `src/js` except `config.js`, `pkg.js`, `steps.js` and `quiz.js` is the
same in all of them, and so are the four tools (each validator checks against the other packages). Added for this module to
the shared files: `Add.across` and `Add.ADDS` (two groups added by name, drawn with every new atom ringed), the figure kinds
`across` and `eqx`, `viz.js`'s σ and π picture, addition animation, bond bars, ΔG bars and temperature box, diols in
`name.js` (ethane-1,2-diol), the chart's pictures shown for every column, and the module 1 words in `words.js`.

- This package: `config.js` (ids, save key `addition-m1-alkenes-state`, SCHEMA 1), `pkg.js` (steps, predictions, the word-parts
  key, intro, lesson reactions, words), `steps.js` (the renderers, with the naming widget), `quiz.js` (the checkpoints).
  SCORM identifiers `ALKADD_*`.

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

`validate.js` checks every name against the namer, every degree of substitution and every "what adds" key against the model,
that each drawn addition has a name and makes no chirality centre (its picture shows no configuration), the naming problems,
the sort covering mono- to tetrasubstituted, the prediction and question keys, the feedback lines, the lesson reactions kept
out of the checkpoints, the vocabulary rules, that no chapter number is on screen, the wording and the shared files.
`walkthrough.js` plays the whole activity against a fake LMS; `layout.js` checks every step fits a Chromebook (1366x650, and
1366x520 inside the LMS). Teacher links: `src/index.html?step=<id or number>`, and `?step=quiz-A&all` shows every question of
a pool.
