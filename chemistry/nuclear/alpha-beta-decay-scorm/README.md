# Alpha and Beta Decay (honors chemistry, SCORM 1.2)

Students predict the daughter of alpha and beta decay and write the nuclear equation. Part of the nuclear unit
(`../PLAN.md`); package 2 is `../half-life-scorm/`. About 30 minutes.

**Web version (GitHub Pages, once merged into `main`):**
https://coachcherry1.github.io/Chemistry/chemistry/nuclear/alpha-beta-decay-scorm/src/index.html

**Schoology:** upload `dist/alpha-beta-decay-v3.zip` as a SCORM package. It reports a score from 0 to 100
(`cmi.core.score.raw`) and marks itself completed at the results screen; no mastery score. Retakes keep the best score.

## What students do

12 steps in 6 parts.

1. **The atom (review):** protons, neutrons and electrons from a nuclear symbol, atoms and ions (worked, then the protons
   given, then alone); the atom is drawn from the counts. Then picture to symbol: a nucleus drawn with its counts, write
   its nuclear symbol (the periodic table is beside it).
2. **Alpha decay:** predict how many protons polonium-210 keeps, then watch it give off ⁴₂He (2 protons and 2 neutrons)
   and become lead-206. Then write three equations on the builder: worked (press Play), mass number given, alone.
3. **Beta decay:** predict carbon-14's mass number, watch a neutron become a proton and the electron leave as ⁰₋₁β.
   Three more equations, faded the same way. **Checkpoint 1** (4 graded questions).
4. **Mixed and backwards:** alpha or beta? from a parent and its daughter (6 cards); missing pieces (a parent worked
   backwards, a missing particle), ending with counting the decays of a series from its first and last symbols
   (uranium-238 to radon-222: only alpha changes the mass number, 4 each; then betas make up the atomic number).
   The uranium-238 chain step was removed in v3 (the teacher: the activity took too long).
5. **Graded:** 4 questions (the atom included) and 7 equations.
6. **Results.**

**The builder:** parent → daughter + particle, the unknown typed in a box (mass number on top, atomic number below, the
symbol typed or tapped on the periodic table). Under the arrow, the tally adds up both rows as the boxes fill
("Mass numbers: 238 = 234 + 4", "Atomic numbers: 92 = 90 + 2"). The three moves stay on screen: mass numbers add up,
atomic numbers add up, the atomic number decides the element. A right equation plays its decay.

## Grading

15 graded questions (the teacher's limit, v3): checkpoint 1 (4), the graded questions (4; one is always a decay series to
count, thorium-232 to lead-208) and 7 equations. Each equation is worth 3 points (mass number, atomic number, symbol: the
symbol counts when it is the element of the atomic number typed, so one slip is not charged twice), so the score is out of
29 points. The first Submit on each counts. A wrong choice is struck out
with its own message and the student picks again; a wrong equation is fixed before going on (Show me after three
misses). An equation with an empty box is not an answer and is not counted.

The 7 equations: 2 alpha daughters, 2 beta daughters, a missing particle (alpha or beta), a parent worked backwards from
each kind. No isotope from the lesson or the questions is used. Every point is recorded as a `cmi.interactions` entry.

## Teacher's choices

- Notation: the alpha particle is ⁴₂He and the beta particle ⁰₋₁β. Words: parent and daughter. After the 2025 exam audit the
  alpha particle may also be written ⁴₂α: the builder has He, α and β tiles and accepts either for alpha.
- Radioactive is defined as an unstable nucleus that gives off a particle to become more stable.
- Alpha and beta (an electron leaves) only. Explanation kept to a minimum: no strong or weak force, band of stability,
  binding energy, gamma, positron emission or electron capture. Beta decay gets one line: a neutron becomes a proton and
  the electron leaves. The validator fails on any of those words in student text.
- A review of protons, neutrons and electrons opens the activity and comes back in the graded set. No mole problems here
  (they are in the half-life package).
- The uranium-238 chain step was removed in v3, and the graded part cut to 15 questions (the teacher: too long).

## Teacher links

- `src/index.html?step=<id or number>` opens any step (ids: review, identity, watchA, buildA, watchB, buildB, quizA,
  which, backwards, quizF, set, results).
- `?step=set&seed=<n>&problem=<1 to 7>` opens a student's equation (the seed is in their saved state); add `&done`
  for it finished.

## Files

- `src/js/nuclides.js`: elements 1 to 118 and 59 real radioactive isotopes (mode, NNDC half-life, a use); the daughter
  is computed. Shared with the half-life package (identical copy).
- `src/js/nucleus.js`: the nucleus drawn from its counts (protons with +, neutrons grey), the atom with its electrons,
  and the decay played. Shared.
- `src/js/ptable.js`: the compact periodic table (atomic number and symbol). Shared.
- `src/js/builder.js`: one nuclear equation with its tally, judge and messages. Shared.
- `src/js/problems.js`: the lesson's isotopes, the graded set, the question pools.
- `src/js/steps.js`: the lesson steps and the graded questions.
- `src/js/app.js`: steps, saving, scoring, results. `scorm.js`, `util.js`, `config.js`: the house shell.

## Before every commit

```bash
node tools/validate.js
node tools/answer-key.js > ANSWER_KEY.md
./build.sh
node tools/walkthrough.js
node tools/layout.js
```
