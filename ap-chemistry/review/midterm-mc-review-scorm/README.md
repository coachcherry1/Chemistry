# AP Chemistry Midterm Review: Mixed Multiple Choice

A SCORM 1.2 retrieval-practice set for Schoology, for AP Chemistry before the midterm. It has **45 new multiple-choice questions**
that practise the skills and topic mix of the teacher's midterm, with new chemistry and new numbers. The topics are
interleaved, and every question has a picture. Every worked solution is typeset from LaTeX, with the units that cancel
struck through; equilibrium calculations use ICE tables and gas laws use PVnT tables. A calculator is allowed, as on
today's AP exam. About 45 to 60 minutes.

**Web address (GitHub Pages, once on `main`):** https://coachcherry1.github.io/Chemistry/ap-chemistry/review/midterm-mc-review-scorm/src/index.html

**Zip for Schoology:** `dist/midterm-mc-review-v6.zip` (upload as is; it replaces v4 and v5: e15 is new and every run is
in a random order, see Changes).

| Topic | Questions |
| --- | --- |
| Equilibrium | 13 |
| Acids, bases, buffers and titrations | 8 |
| Kinetics | 7 |
| Gases and kinetic molecular theory | 6 |
| Thermochemistry and thermodynamics | 6 |
| Stoichiometry, solutions and reactions | 5 |

## What students do

- **Practice only.** The opening screen tells students the set does not count toward their grade and that the first-try
  results show what to study. A score is still sent to Schoology (see below), so set the assignment there not to count.
- **One question at a time, topics mixed, with no topic label, in a random order of their own.** Every run, the first
  included, draws a new order for each student (`makeOrder()` in `src/player.js`; saved, so a reload keeps it). Any topic
  and any question can come first, and every topic is spread through the whole run. No two questions in a row share a
  topic, and two pairs that share a figure or system (e15/t04, both N₂O₄ and NO₂; a05/a06) are at least 10 questions
  apart.
- **Click a choice to select it, then press Submit answer.** The selection can be changed freely before submitting. Keys:
  A to D (or 1 to 4) select a choice, and Enter submits or goes on.
- **A wrong answer:**
  - the choice is struck out and its own feedback appears, naming the slip and the next move;
  - the other choices lock for 6 seconds so the feedback gets read;
  - the student keeps going until the right answer.
- **After the right answer:** the other choices fold away (a **Show all choices** button brings them back) and the worked
  explanation appears, for 10 questions with a picture of the reasoning:
  - **all math in LaTeX**, typeset in the browser (MathML, no library or font): fractions stacked, and the units that
    cancel struck through in red, so the dimensional analysis can be read step by step;
  - **ICE tables** for the equilibrium calculations (e01, e06, e10, e12, e13): the equation across the top, rows I, C and E,
    and for e06 the E row again with x filled in;
  - **PVnT tables** for the gas laws (g01, g03, g06, e09), as in Modeling Chemistry: initial, final and change, then one
    factor per change, larger or smaller on top by what the particles do (they hit the walls harder or more often).
- **Steps on t05** (signs of ΔH and ΔS on a cooling curve, the teacher's request: a skill the class saw less of): three
  steps to think through sit above the choices, the feedback names the step that went wrong, and the explanation answers
  each step with a picture of freezing.
- **No opt out.** Every question ends with the student choosing the right answer.
- **Missed questions come back** 4 questions later, with the choices reshuffled and the tag "Review: you missed this one
  earlier". A question comes back at most twice.
- **Score: the percent right on the first try**, sent as `cmi.core.score.raw`. Status is `completed` at the end of the
  first run. There is no mastery score.
- **Results ("Practice complete"):** how many were right on the first try, a reminder that the practice is not a grade,
  first-try results by topic (the topics with the most misses are the ones to study) and advice to try the set again in a
  few days. **Try the whole set again** starts a new random order under the same rules; the best score is kept in the
  LMS and shown on screen as "Your best so far".
- **Equations panel** (button at the top): the AP equations sheet entries this set uses, and the molar masses from the
  AP periodic table.

**Sized for a Chromebook.** At 1366 x 520 (an LMS frame) and up, while a student is choosing, the question, its table and
picture, the steps, all four choices, Submit answer and the feedback are on screen together. Pictures shrink to fit. After
the right answer the key, Show all choices, Next (at the top) and the start of the explanation are on screen; a long worked
solution may scroll (4 of 45 at 1366 x 520, at most 58 px). Below 980 px the page becomes one column and scrolls.
`tools/layout.js` checks every question at seven window sizes (as it opens, after each wrong choice in turn, after the
right answer) and the Equations panel, and that no equation or table is cut off at the side. Dark
mode, reduced motion, offline (no CDN, fonts or WebGL).

## Saving and the LMS

- Progress is saved in `cmi.suspend_data`, under 1,600 characters even in the worst case: 135 presentations, every one
  missed once. Outside an LMS it is kept in `localStorage` (`ap-midterm-mc-review-state`).
- `cmi.core.exit` is always `suspend`.
- If the LMS starts a new attempt with an empty `suspend_data`, the best score is taken from `cmi.core.score.raw`, so a
  worse retake never lowers it.
- One interaction per question per run: the first submit of a question's first showing, `a` to `d` in the authored order.
  Ids get `-run2`, `-run3` on retakes.
- SCORM identifiers `APMIDTERM_MC_*`; `SCHEMA` 5 (in `build/build.py`). A save from an earlier version keeps its best score and starts a new run in a random order (v6 changed the order).

**Teacher link:** `src/index.html?item=<id or number>` opens one question on its own (for example `?item=k05` or
`?item=12`). A number is the question's number in the teacher copy and the answer key, which list the questions grouped
by topic (students never see them in that order). Nothing is saved.

## Files

| File | What it is |
| --- | --- |
| `build/items.py` | The 45 questions (grouped by topic: the teacher copy's numbering), the strands and the spacing rules (`APART`, `MIN_GAP`). Every number is computed there; edit questions here. Math is LaTeX (`$...$`, `$$...$$`); `ice()` and `pvnt()` make the worked tables. |
| `build/figures.py` | Draws the 60 pictures (matplotlib) into `src/img/` from the same numbers. |
| `build/build.py` | Writes `src/data.js` and `src/imsmanifest.xml` (`--check` reports if they are stale); `--key` prints the answer key. |
| `build/tex.js` | Turns the LaTeX into MathML at build time (from the nuclear handouts' renderer, extended). |
| `build/review_copy.py` | Writes the teacher's review copy into `review-copy/` (not in the zip): Word, with the math as editable Word equations and the worked tables as Word tables; and a PDF printed by Chromium from the same HTML the students see. |
| `src/player.js`, `src/player.css`, `src/index.html` | The player. |
| `tools/validate.js` | Checks the set; works every key again from numbers typed again. |
| `tools/answer-key.js` | Writes `ANSWER_KEY.md`. |
| `tools/walkthrough.js` | Plays three runs against a fake LMS (Playwright). |
| `tools/layout.js` | Checks the screen at seven window sizes (Playwright). |

## Before every commit (in this folder)

```bash
python3 build/figures.py            # only after changing a figure or its numbers
./build.sh                          # data.js, manifest, zip
node tools/validate.js              # must pass
node tools/answer-key.js > ANSWER_KEY.md
node tools/walkthrough.js
node tools/layout.js
python3 build/review_copy.py        # when questions change
```

**Copied wording.** `tools/validate.js` fails if any question copies a run of more than 13 tokens from the two College Board
practice exams in `ap-chemistry/question-bank/reference/text/`. The teacher's midterm is never stored in this repository,
which is public. To check against it, keep a plain-text copy outside the repository and run
`EXAM_TXT=/path/to/midterm.txt node tools/validate.js`. Last checked on 2026-12-15 (v6): passed (no question shares more
than 13 tokens in a row with the midterm).

## Changes

- **v6 (2026-12-15, the teacher's request):** every run is in a random order, the first included: each student draws
  their own order (any topic and any question can come first; each topic is spread evenly through the run; no two
  neighbours share a topic and the APART pairs stay 10 apart). There is no fixed order any more. The teacher copy and the
  answer key list the questions grouped by topic, so their numbers changed (e15 is now 3); the ids (e15, g07 ...) are
  unchanged. Same questions as v5; v5 was never uploaded. `SCHEMA` 5, so a run left in progress in v5
  starts again in a random order.
- **v5 (2026-12-15, the teacher's request):** **e15** replaces e14, in the style of the released AP
  exams: four particle diagrams of N₂O₄(g) ⇌ 2 NO₂(g) in a rigid container at successive times; the student picks the
  first time the system is at equilibrium and why (the numbers of molecules stop changing, not when they are equal, and
  the reactions do not stop). The counts and the explanation's rate against time graph come from one rate model in
  `build/items.py`.
- **v4 (2026-12-15, the teacher's requests):** three questions replaced so they ask for more transfer:
  - **e14** (equilibrium is dynamic; replaced by e15 in v5): chlorine-37 Cl₂ swapped into a PCl₅ ⇌ PCl₃ + Cl₂ equilibrium made with chlorine-35;
    the student predicts where the heavy atoms end up and that the amounts do not change. It replaces e03, and e04 now
    stands on its own.
  - **g07** (thermal equilibrium and average kinetic energy): a hot copper block in cool water, the final temperature
    given; same average kinetic energy at the end, and the energy the copper lost equals the energy the water gained
    (both worked in LaTeX). It replaces g02.
  - **k08** (mechanisms): the rate law is found from a table of initial rates first, then matched to the slow step of
    one of two proposed mechanisms. It replaces k07.
  - **g04's explanation** (effusion) now reasons from kinetic molecular theory only: same temperature, same average
    kinetic energy, KE = ½mv², so the lighter molecules move faster, hit the walls and reach the pinhole more often.
    Graham's law is not in the AP course; the validator fails if it appears, or if a gas question uses a square root.
- **v3 (2026-12-14, the teacher's requests):** practice only: the opening screen says the set does not count toward the
  grade, and the results screen is "Practice complete", with no talk of a best score that counts.
- **v2 (2026-12-14, the teacher's requests):** LaTeX on all math, with the units cancelling; ICE tables in the
  equilibrium explanations; PVnT tables, proportional reasoning and collisions in the gas-law explanations; s06
  (gravimetric analysis: the mass percent of NaCl from the mass of AgCl) replaces s03; steps and a picture of freezing on
  t05; the other choices fold away after the right answer.
- **v1 (2026-12-14):** the first version.
