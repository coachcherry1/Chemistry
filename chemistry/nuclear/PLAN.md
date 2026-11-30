# Nuclear unit: plan for two SCORM packages (honors chemistry)

Status: **approved by the teacher (answers below); both packages are built (zip v1 each).** See each package's README
and the section in `CLAUDE.md` for what was built. Where this plan and "The
teacher's answers" disagree, the answers win.

## The teacher's answers (review of this plan)

1. **Notation:** the alpha particle is ⁴₂He and the beta particle is ⁰₋₁β (not ⁰₋₁e, not ⁴₂α).
2. **Beta picture:** yes, one line ("a neutron becomes a proton, and the electron leaves") with the animation.
3. **Words:** parent and daughter (parent isotope, daughter isotope).
4. **Half-life method: arrows** (600 g → 300 g → 150 g), one arrow per half-life. Not the table.
5. **Sig figs:** not judged in the half-life package; any reasonable rounding counts.
6. **Atomic structure review** in package 1: counting protons, neutrons and electrons (atoms and ions), at the start and
   interleaved in the graded set (no mole problems in package 1). In package 2's atoms problem the molar mass of one isotope
   is its **mass number** in g/mol (234 g/mol for Th-234), not the periodic table's atomic mass.
7. **The uranium chain step stays** in package 1.

**What changes because of the answers:** package 1 opens with a review of protons, neutrons and electrons (with ions) and
the graded set asks some of those counts about the nuclides students build (10 equations, 3 of them with a count); the beta
particle is ⁰₋₁β everywhere; package 2 replaces the half-life table with **the arrows** (each arrow is one half-life,
labelled with its time; count the arrows), and its answers are not judged on sig figs.

## Audit against the 2025 test (the teacher asked, Nov 2026; items 1 to 6 and ⁴₂α added in v2)

1. Atoms to grams (package 2), both directions. 2. Atoms or moles as the amount. 3. Percent left to age; fraction left. 4. The
grams of daughter formed. 5. Counting the decays in a series (package 1). 6. "Unstable" in the definition of radioactive; an answer
in a smaller unit (s to ms); two curves on one graph. The alpha particle may also be written ⁴₂α. Still out of scope: gamma and
penetrating power, fission, two-reactant reactions. The test's errors (question 1's "highest", the Fr-224 and U-235 modes, Th-234's
half-life and a rock older than the universe, Og-294's half-life, no question 3) were reported to the teacher.

## The set

| # | Folder (in `chemistry/nuclear/`) | Activity | Time |
| --- | --- | --- | --- |
| 1 | `alpha-beta-decay-scorm/` | Alpha and beta decay: predict the product, write the nuclear equation | about 30 min |
| 2 | `half-life-scorm/` | Half-life at whole half-lives: read it from a graph; mass left, original mass, time elapsed, length of a half-life | about 40 min |

Both follow the house shell: ungraded builds and predictions with specific feedback, graded work where the first Check or
Submit answer counts, score 0 to 100, retakes keep the best, saves in `cmi.suspend_data`, runs as a web page from GitHub
Pages, offline, keyboard and touch, dark mode, reduced motion, fits a Chromebook at 1366x520, no em dashes. Own SCORM ids
(`NUCDECAY_*`, `HALFLIFE_*`), save keys, `SCHEMA`, validator, answer key, walkthrough, layout test, README with the Pages
address, committed zip.

**Scope set by the teacher:** alpha and beta decay only (beta means an electron leaves; no gamma, positron emission or
electron capture). Explanation kept to a minimum: what happens, never why a nucleus is unstable (no strong or weak force,
no band of stability, no neutron-to-proton ratio, no binding energy). Half-life without equations: every problem is a whole
number of half-lives. Mole calculations may be interleaved.

## Shared code (one model for both)

- **`nuclides.js`:** real isotopes only, each with Z, mass number, decay mode (alpha or beta, at least 90% of its decays)
  and real half-life (NNDC/NUBASE, the source in the file). The validator checks every product against the table and every
  half-life used on screen against the real value (within 1%). Isotopes are the ones a student meets: U-238 and its chain
  to Pb-206 (Th-234, Pa-234, U-234, Th-230, Ra-226, Rn-222, Po-218, Pb-214, Bi-214, Po-214, Pb-210, Bi-210, Po-210), C-14,
  H-3, P-32, S-35, Fe-59, Co-60, Sr-90, I-131, Cs-137, Au-198, Na-24, Am-241 (smoke detectors), Pu-239, Cf-252, Th-232,
  Ra-228 and a few more.
- **`nucsym.js`:** the nuclear symbol (mass number top left, atomic number bottom left, symbol in the middle, as in the
  class's isotope tables) and the nuclear equation builder: a box for each number and the symbol (typed, or tapped on
  the docked periodic table), alpha and beta particle tiles, and **the tally under the arrow**, the nuclear version of the
  balancing inventory: `Mass numbers: 238 = __ + 4` and `Atomic numbers: 92 = __ + 2`, live as the boxes fill.
- **`nucleus.js`:** a nucleus drawn as packed protons (with +) and neutrons, from the model's counts, the counts written on
  the picture; the alpha particle (2 protons, 2 neutrons) breaking off and leaving; in beta decay one neutron turning into a
  proton and an electron flying out. Reduced motion shows before and after.
- **`ptable.js`** from the mole packages (atomic numbers and symbols; package 2 shows the masses too), `util.js`,
  `scorm.js` from the newest packages. Shared files must be identical in both packages (the validators check), as with the
  reactions unit.

## 1. Alpha and beta decay (`alpha-beta-decay-scorm/`)

**Key objective:** in a nuclear equation the mass numbers add up and the atomic numbers add up on both sides; the atomic
number of the product decides which element it is. Alpha decay: mass number down 4, atomic number down 2. Beta decay:
mass number the same, atomic number up 1.

**Notation (default):** alpha particle ⁴₂He, beta particle ⁰₋₁e, each named once with its Greek letter (α, β).

**Steps (12 in 5 parts):**

| Step | Words on screen | Picture | The student |
| --- | --- | --- | --- |
| Part 1. Intro | Goal; what you need to know already (prerequisites) | A nucleus and its symbol | reads |
| Read the symbol (recall) | "Mass number (top) = protons + neutrons. Atomic number (bottom) = protons. The atomic number decides the element." | The nucleus drawn for each of three symbols | types protons and neutrons for C-14, Co-60, U-238 from memory, then sees the nucleus |
| Part 2. Alpha decay, watch | "Radioactive: the nucleus changes by giving off a particle. An alpha particle is 2 protons and 2 neutrons, a helium nucleus, ⁴₂He." | Po-210 giving off an alpha particle; counts 84 p, 126 n become 82 p, 124 n; the symbol changes to Pb | **predicts first** how many protons are left, then plays it |
| Alpha, build | "Mass numbers add up. Atomic numbers add up. Then find the element by its atomic number." | The equation with the tally under the arrow; the nucleus beside it | U-238 worked (shown, then played); Ra-226 with the tally given; Am-241 alone |
| Part 3. Beta decay, watch | "A beta particle is an electron, ⁰₋₁e. A neutron in the nucleus becomes a proton, and the electron leaves." | C-14: one neutron flashes, becomes a proton, the electron flies out; 6 p, 8 n become 7 p, 7 n; C becomes N | **predicts first**: the mass number goes up, down or stays the same? |
| Beta, build | "The −1 on the bottom: 6 = 7 + (−1), so the atomic number goes **up** one." | The equation, tally and nucleus | I-131 worked; Sr-90 with the tally given; Th-234 alone |
| Checkpoint 1 | 4 graded questions (core + pool): one alpha, one beta, a picture to read, a misconception | Every question draws its nucleus or equation | |
| Part 4. Which decay? | "Compare the two symbols: down 4 and 2 is alpha; same mass number, up 1 is beta." | Pairs of symbols with their nuclei | sorts 6 cards into alpha or beta (Submit answer each) |
| Work backwards | "The product and the particle are known: add them to find what decayed." | Tally with the unknown on the left | Rn-222 from alpha, Bi-214 from beta |
| The uranium chain (radon in basements) | "U-238 decays step by step until it is stable lead." | The chain drawn as it is built, each nucleus with its counts | builds 5 links (alpha, beta, beta, alpha, alpha), each product the next parent |
| Part 5. Graded set | | | 12 equations + 4 questions (below) |
| Results | Score, each equation with its right answer | | |

**Graded:** checkpoint 1 (4 questions) and a final set of 12 equations and 4 choice questions, mixed order: 4 forward
alpha, 4 forward beta, 2 missing particle (pick ⁴₂He or ⁰₋₁e from the sums), 2 backwards. Each equation is one Check (it
counts the mass number, atomic number and symbol as 3 items, so one slip costs a third) **(default)**. Wrong first answers
are put right before Next (no opt out). No lesson isotope is a graded problem.

**Slips named in feedback (plan for error):** alpha numbers swapped (−2 on top, −4 on the bottom); beta taken as −1 to the
atomic number; mass number changed in beta; the parent's symbol kept; symbol looked up by mass number; atomic mass from the
periodic table written as the mass number (238.03); the particle left out of the sums; a backwards problem subtracted
instead of added.

## 2. Half-life (`half-life-scorm/`)

**Key objective:** a half-life is the time for half of a radioactive sample to decay; every half-life is the same length,
so the amount halves again and again and never reaches zero. Everything here is whole half-lives, worked with **the
half-life table** **(default name and method)**: one row per half-life, columns Half-lives, Time elapsed, Mass left.
Down the table: halve the mass and add one half-life of time. Up the table: double the mass. No equations anywhere (the
validator bans exponents, logarithms and N₀).

**Steps (14 in 5 parts):**

| Step | Words on screen | Picture | The student |
| --- | --- | --- | --- |
| Part 1. Intro | Goal, prerequisites | A decay curve | reads |
| What does it become? (spacing from package 1) | "I-131 gives off a beta particle." | The nucleus and the equation | builds I-131's product, Xe-131 |
| Watch a sample decay | "Half-life: the time for half of the radioactive atoms to decay. Which atoms decay is random; how many is not." | 64 dots of I-131, half turning into Xe-131 each 8.02 days; the table gains a row and the graph a point at the same moment | **predicts first**: after 2 half-lives, how much is left? (none, a quarter, a third) |
| Same length every time | "The second half-life is as long as the first." | The curve with each half-life marked as a bracket under the time axis | taps each halving on the curve; sees equal brackets |
| Part 2. Read a half-life from a graph | "Start mass, half of it, across to the curve, down to the time." | A mass graph (grams) with a reading cursor you drag (or arrow-key); the four moves drawn on the graph | reads it, then checks it with the next halving |
| Percent graph | "100% to 50% is one half-life." | A percent graph, as in the Cf-252 chart | reads it |
| Draw the curve | "Plot a point at each half-life, then join them." | A blank grid | places points for a given half-life (worksheet questions 4 and 11) |
| Checkpoint 1 | 4 graded questions on reading graphs and the idea | Every question draws its graph | |
| Part 3. Mass left | "Go down the table, halving." | The table and the graph light up together | worked, then faded (rows given), then alone |
| Original mass | "Go up the table, doubling." | Same | worked, faded, alone |
| Time elapsed | "Halve until you reach the mass; count the half-lives; multiply by the half-life." | Same | worked, faded, alone |
| Length of a half-life | "Count the halvings; divide the time by that count." | Same | worked, faded, alone |
| Fraction and percent | "Left and decayed add up to the whole." | A bar split into left and decayed | e.g. 37.5 g left of 600 g: 1/16 left, 15/16 decayed |
| Find the mistake | | Two worked tables, each with one wrong step | picks the step, then the reason (divided by 3 instead of halving 3 times; counted the starting row as a half-life) |
| Part 4. Graded set and results | | | below |

**Graded:** checkpoint 1 (4 questions) and a mixed set of 12 problems: 2 graph readings, 2 mass left, 2 original mass,
2 time elapsed, 2 length of a half-life, 1 fraction or percent, and the interleaved ones: 1 mass left that continues to
**atoms left** (grams to moles to atoms, as in the mole packages; the worksheet's question 6b) and 1 that also asks the
isotope's decay product (package 1 again; the worksheet's 6c). Each problem has two graded boxes: the number of half-lives
and the answer. The half-life table is there to work in but is not graded in the set. Answers judged as in the mole
packages (sig figs from the given data, the 1.5% tolerance) **(default)**.

**Slips named in feedback:** linear thinking (all gone after 2 half-lives; the same mass lost each time); dividing by the
number of half-lives instead of halving that many times; halving when going back to the original mass; reporting the number
of half-lives as the time; counting the starting row as a half-life; fraction left given as fraction decayed; on a graph,
taking half of the axis's top instead of half of the starting mass.

## Learning design

**Prerequisites.** Package 1: the nuclear symbol (mass number, atomic number, protons, neutrons, from the isotope tables
activity) and finding an element on the periodic table by its atomic number. Package 2: package 1; halving and doubling;
fractions and percent; reading a graph; grams to moles to atoms and the class's sig fig rules (mole conversions), for the
two interleaved problems only. Nothing else is assumed.

**1. Written for a novice chemist.** Every new word is defined where it first appears and kept in Vocabulary (radioactive,
decay, alpha particle, beta particle, nuclear equation, half-life, the parent isotope). One new idea per step: alpha before
beta, mass left before original mass before time. Worked example, then a faded one, then alone, in every build and every
calculation kind. The method names stay on screen ("Mass numbers add up. Atomic numbers add up."; "Go down the table,
halving."). Feedback names the slip and the next move. The test: a student who has done the isotope tables and mole
conversions can do every step without asking.

**2. Cognitive science.** Retrieval: the nuclear symbol from memory at the start of package 1; decay products from memory
at the start of package 2. Generation: a prediction before every animation. Spacing: package 1 in package 2, moles in
package 2. Interleaving: both graded sets mix the kinds once each has been taught (alpha with beta, forward with backwards;
the five half-life kinds). Elaboration: "which decay?" and "find the mistake" ask why. Concrete examples: real isotopes
with a use (smoke detectors, radon, carbon dating, medical iodine). Calibration and no opt out: first answer counts, then
the student produces the right one. Plan for error: the slips above, each with its own feedback. Desirable difficulty: the
effort is the sums and the halving, never the interface (the tally and the table fill in as you type).

**3. Dual coding.** Package 1: the nucleus is drawn from its counts beside every symbol and every equation, the counts
labelled on the picture; picture to words (read a drawn nucleus as a symbol), words to picture (choose the nucleus for a
symbol). Package 2: the atom picture, the table and the graph are one model and change together; picture to words (read a
half-life off a graph), words to picture (draw the curve). Every question that names an isotope draws its nucleus or graph.

## Notes on the worksheet (for the teacher)

- Polonium-214's half-life is 164 microseconds, not 164 seconds.
- The technetium used in hospitals is technetium-99m (6.0 hours); technetium-99 itself lasts 211,000 years.
- Iodine-125 decays by electron capture, not alpha or beta, so package 1 never asks for its product. Package 2 can still
  use it on a graph, but by default it uses isotopes that decay by alpha or beta so the decay product can always be asked.
- Question 3 (80% decayed) falls between half-lives, so it is outside "whole half-lives only" and will not be asked.

## Questions for the teacher

1. **Notation:** ⁴₂He and ⁰₋₁e (default), or ⁴₂α and ⁰₋₁β? Should both be accepted in the builder?
2. **Beta decay picture:** is one line "a neutron becomes a proton, and the electron leaves" with the animation all right,
   or should beta be bookkeeping only (no picture of the neutron changing)?
3. **Words:** "parent isotope" (as on the Cf-252 graph) and "daughter isotope", or "parent" and "product", or neither?
4. **Your half-life method:** a table with one row per half-life (default), arrows (600 g → 300 g → 150 g), or something
   else? What do you call it in class?
5. **Sig figs** in half-life answers: judged as in the mole packages (default), or any reasonable rounding accepted?
6. **Moles:** in package 2, two problems go on to atoms or moles (default). The molar mass of one isotope is its mass number
   in g/mol (234 g/mol for Th-234), or the periodic table's 232.0? Any mole problems in package 1 (default: none)?
7. **The uranium chain step** in package 1 (5 links ending near radon): in (default) or out?

## Build order

Package 1 first (its builder, tally and nucleus are reused by package 2), with screenshots for the teacher, then package 2.
After each: validator, answer key, zip, walkthrough, layout test, `LEARNING_REVIEW.md`; at the end the rows and a section
per package in `CLAUDE.md` and a rebuilt root `index.html`.
