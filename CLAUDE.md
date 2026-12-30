# Chemistry SCORM activities

SCORM 1.2 packages posted to Schoology for three high-school courses: **chemistry** (honors), **AP chemistry**
and an **organic chemistry elective** (textbook: Klein, *Organic Chemistry*). Each package is a self-contained
folder; fixes to shared code (saving, scoring, picker, 3D viewer, Lewis builder) usually belong in every folder
that has a copy. Everything is on `main`; older work branches were merged in October 2026.

**Folder layout:** `class/topic/package/`, for example `chemistry/bonding/lewis-structures-scorm/`. The classes are
`chemistry/`, `ap-chemistry/` and `organic-chemistry/`, with `science-bowl/` beside them. Packages elsewhere in this file are named by their folder
alone; find one with `find . -name <folder> -type d`. All commands run inside the package folder, wherever it sits.
A new package goes in the topic folder that fits it (make the folder if none does), one level below the class.
`reference/ap-chemistry-frq/` holds the released AP free-response questions and scoring guidelines (2015 to 2026 except 2020, © College Board)
for checking each AP activity against how the exam asks; it is not an activity and has its own README.

**Chemistry (honors)**

| Folder | Activity |
| --- | --- |
| `chemistry/electrons/ionization-energy-scorm/` | Successive ionization energies, the two-step rule (about 10 min) |
| `chemistry/nomenclature/ionic-naming-scorm/` | Naming ionic compounds and writing formulas |
| `chemistry/nomenclature/ionic-covalent-scorm/` | Ionic or covalent? Choosing the naming rules |
| `chemistry/nomenclature/acids-scorm/` | Binary acids and oxyacids, mixed with ionic and covalent |
| `chemistry/nomenclature/polyatomic-ions-scorm/` | Polyatomic ions in three days: the class's 20 ions learned by heart: six -ates, six more by counting O, eight on their own, then all 20 mixed (day 1, about 18 min); all 20 again from memory and in everyday compounds (day 2, about 8 min); 20 typed graded questions (day 3, about 7 min); a refresher and a sprint for later. Comes before the naming activities |
| `chemistry/bonding/lewis-structures-scorm/` | Lewis structures by the teacher's 5 rules (builder, B/Be exceptions, expanded octets, AI-answer warnings in `snark.js`) |
| `chemistry/bonding/lewis-drawing-tool/` | Teacher's drawing tool, same 5-rule engine, reports no score |
| `chemistry/bonding/vsepr-polarity-scorm/` | VSEPR: build by the 5 rules beside a 3D window, molecular geometry for 2 to 6 domains, polarity by radial symmetry |
| `chemistry/imfs/intermolecular-forces-scorm/` | IMFs: heating stage with real mp/bp, LDF and polarizability, dipole-dipole, hydrogen bonds (follows VSEPR) |
| `chemistry/imfs/intermolecular-forces-liquids-scorm/` | The same IMF activity plus a part 6, properties of liquids: surface tension, viscosity, evaporation rate (about 40 min) |
| `chemistry/imfs/properties-of-liquids-scorm/` | That part 6 on its own: surface tension, viscosity, evaporation rate of bigger molecules (about 15 min) |
| `chemistry/moles/mole-conversions-scorm/` | Mole conversions by dimensional analysis: typed molar mass (tenths) and ratio blanks, the mole map, 12 mixed 1- to 3-step problems, typeset (LaTeX) solutions (about 25 min) |
| `chemistry/moles/mole-conversions-molarity-scorm/` | The same with molarity: L and mL of solution, the mol/L from the prompt as an equality, 14 mixed 1- to 4-step problems (about 30 min) |
| `chemistry/moles/empirical-molecular-formula-scorm/` | Empirical and molecular formulas by the teacher's four steps (percents to grams, grams to moles, divide by small, multiply if not whole): from percents or grams, the fraction finder and decimals-as-fractions drills, n from the molar mass, 8 graded problems (about 35 min) |
| `chemistry/moles/hydrate-formula-scorm/` | Formula of a hydrate by the same four steps: heating a hydrate, percent water, masses before and after heating, crucible data, the Greek prefix, 6 graded problems (about 25 min) |
| `chemistry/moles/combustion-analysis-scorm/` | Combustion analysis by the same four steps: a hydrocarbon (C and H only) from its grams of CO₂ and H₂O, × 2 H per H₂O, empirical and molecular formula, 6 graded problems (about 30 min) |
| `chemistry/moles/empirical-formula-mgo-scorm/` | Virtual lab (pre-lab, with a paper sheet): empirical formula of MgO, the nitride side reaction and the water fix (about 20 min, no score) |
| `chemistry/moles/hydrate-lab-scorm/` | Virtual lab (pre-lab, with a paper sheet): formula of a hydrate, CuSO₄·5H₂O heated to constant mass in a crucible, realistic data (about 25 min, no score) |
| `chemistry/reactions/balancing-particles-scorm/` | Balancing with particle diagrams: a reactants box and a products box that follow the coefficients, the inventory down the centre, conservation of mass, polyatomic ions kept together (or not), 10 graded equations (the inventory fades out over them) and 6 questions (about 30 min). Package 1 of 4; the plan for the rest is `chemistry/reactions/PLAN.md` |
| `chemistry/reactions/balancing-reaction-types-scorm/` | Balancing and reaction types: the same workbench with six type buttons, every reaction balanced and classified by one Check, then "why is it not a ...?" for some (synthesis, decomposition, single and double replacement, combustion, neutralization), 4 questions and 10 reactions ending with nitroglycerin (about 35 min). Package 2 of 4, one code base with package 1 |
| `chemistry/reactions/predicting-products-scorm/` | Predicting products: single replacement by the activity series (salts, acids, cold water, halogens; no state symbols), double replacement by the solubility rules (a solid, or no reaction; states asked); each problem worked step by step, the student choosing which table to open; three near-identical pairs; 4 questions and 10 problems (about 40 min). Package 3 of 4. `chemistry/reactions/reference-sheet/` has the printable PDFs of the same reference (a full sheet, and an assessment sheet without the rules for using the tables) |
| `chemistry/reactions/net-ionic-equations-scorm/` | Net ionic equations: two solutions poured together in a beaker drawn to scale (Shannon radii), the solid sinking, H⁺ + OH⁻ becoming HOH, spectators moving; every problem from the unbalanced molecular equation in five steps (balance, states, complete ionic, strike the spectators, net ionic or no reaction); 4 questions and 8 problems ending with Ba(OH)₂ + H₂SO₄ (about 45 min). Package 4 of 4 |
| `chemistry/reactions/writing-equations-scorm/` | Writing equations from words: read a sentence about a reaction, type the formula of each substance on its side of the arrow (elements that come in pairs, ion charges), then balance; a worked example, one half given, sentences that name what forms first or leave out the oxygen, find the mistake; 4 graded equations with formulas and balancing scored apart (about 10 min). Made for the AP prep course, after balancing with particle diagrams; not one of the four packages above |
| `chemistry/stoichiometry/mole-ratios-scorm/` | Mole ratios: from an amount of one substance to an amount of another, on the cards and chain of the mole conversion activity, with a mole map of two substances. The ratio from a particle picture, a worked example, another student's mistake to fix; 4 graded problems (moles, grams, liters of a gas at STP, and backward from the product), the ratio and the answer scored apart (about 8 min). Made for the AP prep course, before BCA tables; not one of the two packages below |
| `chemistry/stoichiometry/bca-tables-scorm/` | BCA tables (Before, Change, After) in moles: which reactant runs out, what is left over and how much forms. The limiting reactant by moles of reaction (moles ÷ coefficient); a box of particles before and after beside every table; reactions run once at a time, near twins, find the mistake; significant figures explained, never counted; 4 graded questions that need the whole table and 4 graded tables, the pictures fading out (about 25 min). Package 1 of 2; the plan is `chemistry/stoichiometry/PLAN.md` |
| `chemistry/stoichiometry/bca-grams-yield-scorm/` | BCA tables from grams, and percent yield: grams (or liters of a gas at STP) to moles, the table (always in moles), then back to grams or liters. Predict from the grams which reactant runs out, a worked example, the mass check, theoretical and actual yield on a bar, why a yield is not 100%, find the mistake; 4 graded problems (liters of a gas product, grams left over, percent yield), an item for every step (about 35 min). Package 2 of 2 |
| `chemistry/nuclear/alpha-beta-decay-scorm/` | Alpha and beta decay: review of protons, neutrons and electrons; predict, then watch the nucleus give off ⁴₂He or ⁰₋₁β; nuclear equations on a builder with the tally under the arrow (worked, faded, alone); alpha or beta, missing pieces, counting the decays of a series; 15 graded questions: checkpoint 1, 4 questions and 7 equations (about 30 min). Package 1 of 2; the plan is `chemistry/nuclear/PLAN.md` |
| `chemistry/nuclear/half-life-scorm/` | Half-life at whole half-lives, no equations: a sample decaying (dots, arrows and graph together), a half-life read off a graph, two curves on one graph; the teacher's arrows for amount left, amount at the start, time elapsed and the length of a half-life (grams, atoms or moles; answers in smaller units), fractions, percents and age, find the mistake, grams to atoms both ways, the daughter formed, with the decay equation; 10 graded problems, the worksheet's three-part problem last (about 35 min). Package 2 of 2 |

**AP chemistry**

| Folder | Activity |
| --- | --- |
| `ap-chemistry/atomic-structure/electron-configurations-scorm/` | Electron configurations of atoms and ions for fluency: the orbitals seen as 90% regions (1s, 2s, 2p ...), then shell, subshell and orbital on an orbital diagram drawn from what the student types, the subshell sequence read from the periodic table, ions; 10 mixed graded questions, optional endless practice (about 10 to 12 min) |
| `ap-chemistry/bonding/resonance-scorm/` | Resonance structures and the hybrid, same 5 rules and builder |
| `ap-chemistry/kinetics/acetone-kinetics-scorm/` | Virtual lab: iodination of acetone by initial rates |
| `ap-chemistry/acids-bases/titration-curves-scorm/` | Titration curves: a particle diagram at five points, strong acid (HCl) vs weak acid (HF), why the equivalence point differs, acetic acid review (conceptual) |
| `ap-chemistry/acids-bases/buffers-scorm/` | Buffer Solution Visualization: an acid or base added to a buffer, particle diagrams of the reaction, why the pH barely moves, the Henderson-Hasselbalch equation (only for buffers) (first draft) |
| `ap-chemistry/acids-bases/buffer-beaker-demo/` | Buffer Beaker Demo: the teacher's smartboard beaker (no checkpoints, no score): sliders for HA and A⁻, drops of HCl or NaOH with the reaction animated, and the pH vs drops graph (the sliders show how more of each species shrinks the pH change) |
| `ap-chemistry/review/midterm-mc-review-scorm/` | Midterm review: 60 new mixed multiple-choice questions with the midterm's topic mix (equilibrium 17, acids and bases 11, kinetics 9, gases 8, thermo 8, stoichiometry 7), a picture for every question; Submit answer, struck-out wrong choice with its own feedback and a 6 s lock, answer until right, missed questions come back, first-try score, best kept on retakes; worked solutions in LaTeX with the units cancelling, ICE tables for equilibrium, BCA tables for reactions that go to completion and PVnT tables for gases (about 70 min) |

**Organic chemistry elective (Klein)**

| Folder | Activity |
| --- | --- |
| `organic-chemistry/spec-nmr/ir-spectroscopy-scorm/` | IR diagnostic-region drag and drop |
| `organic-chemistry/spec-nmr/ms-spectrometry-scorm/` | Mass spectrometry: reading the fragments |
| `organic-chemistry/spec-nmr/ir-ms-combined-scorm/` | IR and mass spec together: two spectra, one compound |
| `organic-chemistry/spec-nmr/nmr-intro-scorm/` | Intro 1H NMR: chemically equivalent protons, chemical shift (benchmark values and estimates), integration, multiplicity; key terms, glossary and a term check after each level |
| `organic-chemistry/spec-nmr/ir-nmr-combined-scorm/` | IR and 1H NMR together: a formula (HDI shown), both spectra, identify the compound; the IR read by bond (every C=O is a carbonyl), the NMR as one trace read by integration, splitting and chemical shift; worked example, then read both spectra, which isomer, build the case, deduce the structure from pieces; 10 problems from a bank of 72 in isomer sets, scored (about 35 min) |
| `organic-chemistry/configurations-stereoisomerism/newman-projections-scorm/` | Newman projections, with calculations |
| `organic-chemistry/configurations-stereoisomerism/newman-projections-qualitative-scorm/` | Same, qualitative (no calculations) |
| `organic-chemistry/configurations-stereoisomerism/cyclohexane-chairs-scorm/` | Chairs, ring flips, 1,3-diaxial crowding (qualitative) |
| `organic-chemistry/configurations-stereoisomerism/chirality-scorm/` | Chirality, R and S, enantiomers, diastereomers and meso compounds (qualitative) |
| `organic-chemistry/configurations-stereoisomerism/chirality-no-meso-scorm/` | Same, without meso compounds, for a weaker group |
| `organic-chemistry/reactivity-mechanisms/arrow-pushing-scorm/` | Before SN1/SN2: bond breaking and making, ΔG, energy diagrams, nucleophiles and electrophiles, drawing curved arrows, the four patterns, a final check (about 55 min) |
| `organic-chemistry/substitution-elimination/substitution-elimination-scorm/` | SN1, SN2, E1 and E2: reagent function, mechanisms with curved arrows, regio- and stereochemistry, rings, predicting products (about 50 min) |
| `organic-chemistry/addition-reactions/alkenes-addition-scorm/` | Module 1 of 6: what an addition is (HBr adding across ethylene, the π lobes shrinking as two σ bonds grow, then backwards), the six additions named for what they add (words to picture and picture to words), alkenes in everyday things, naming alkenes step by step (worked, faded, alone), the degree of substitution, temperature and ΔG = ΔH − TΔS (bars and a box of molecules), the π bond's first attack and the three paths (about 25 min) |
| `organic-chemistry/addition-reactions/carbocation-additions-scorm/` | Module 2 of 6: HX, HBr with peroxides and acid-catalyzed hydration, through a carbocation: Markovnikov by the more stable carbocation (a race over two hills), the mechanisms of HX and of hydration worked, faded and alone, either face in 3D, hydride and methyl shifts, dilute or concentrated acid, the product builder, word cards (about 35 min). The unit's plan is `organic-chemistry/addition-reactions/PLAN.md` |
| `organic-chemistry/addition-reactions/bridged-additions-scorm/` | Module 3 of 6: Br₂ and Cl₂, halohydrins, oxymercuration-demercuration and anti dihydroxylation, through a bridge: the puzzle a carbocation cannot explain (only trans), Br₂ polarized by the π bond, the bromonium ion's three arrows worked, faded and alone, back-side opening in 3D (anti), a cis alkene's bridge opened at either carbon (both enantiomers; no meso compounds), water among the bridges, the mercurinium ion beside H₃O⁺ rearranging, the protonated epoxide, three bridges matched, carbocation-or-bridge builds (about 40 min) |
| `organic-chemistry/addition-reactions/onestep-additions-scorm/` | Module 4 of 6: hydroboration-oxidation, catalytic hydrogenation, syn dihydroxylation and ozonolysis, in one step: syn beside anti (two O atoms onto one face, a bridge opened from below), B δ+ and H δ− (electronegativity, with sterics), hydroboration's two arrows worked, faded and alone, the OH where the B was, three ways to add water on one alkene, H₂ on a metal, OsO₄'s syn diol beside the peroxy acid's anti diol, cutting a C=C into two C=O (dienes too, a cyclic one included) and working backwards, every path mixed on the builder (about 40 min) |
| `organic-chemistry/addition-reactions/synthesis-additions-scorm/` | Module 5 of 6: every path mixed: the chart from memory (thirteen reagents sorted, each product drawn), three questions after the path (worked, faded, alone), seven builds; then a synthesis: one-step (the target given, the questions turned round, two reagents may both count), addition or SN2, SN1, E2, E1 sorted, move a Br (eliminate, then add), move a C=C (add, then eliminate), five plans of one or two steps, retrosynthesis (about 40 min) |
| `organic-chemistry/addition-reactions/review-additions-scorm/` | Module 6 of 6, counted: a mixed test review, 30 questions a run from 64 (a third substitution and elimination), an order of the student's own with topics spread out, a missed question back four later (ungraded, twice at most), a 4 s lock after a wrong answer, one graded build and one graded arrow drawing, results by topic with where to go back to (about 45 min) |

**Science Bowl** (all six National Science Bowl categories, not a chemistry course)

| Folder | Activity |
| --- | --- |
| `science-bowl/high-school/science-bowl-practice-scorm/` | Science Bowl practice: pick a category, a clock (none, extra time, regional rules) and how to hear it, then answer toss-ups and bonuses read aloud; typed short answers judged like a moderator; feedback on the answer given, a clue, a second try, why and a picture; missed questions come back, on 60 ideas as a different question; a buzzer report with toss-ups and bonuses apart (sets of 10 or 20 from 1,500 DOE questions, 2018 to 2022, and 180 variations) |

**Older packages predate some house rules.** Everything except Newman, chairs, chirality (both versions), arrow pushing, the addition-reactions packages, mole conversions (both), the formula packages (all three), the two balancing packages, predicting products, net ionic equations, the two nuclear packages, BCA tables (both), polyatomic ions, writing equations, mole ratios, the AP midterm review, AP electron configurations, NMR and IR + NMR contains em
dashes (the Lewis, resonance and drawing-tool validators allow them). **Saves:** inside an LMS no package reads or writes
`localStorage`, except the drawing tool's library of the teacher's own drawings (the mass spec, naming, acids and ionization energy packages were the last, fixed 29 Dec 2026); `node tools/save_check.js` runs every
package's `scorm.js` against a fake LMS, and a new validator should call its `check()`. Only Newman,
chairs, chirality, SN1/SN2, arrow pushing, the addition-reactions packages, mole conversions, the formula packages, the two balancing packages, predicting products, net ionic equations, the two nuclear packages, BCA tables (both), polyatomic ions, writing equations, mole ratios, the AP midterm review, AP electron configurations and IR + NMR have `tools/layout.js`. The acetone kinetics lab still grades a choice on the
click, with no Submit answer button. Bring a package up to the rules when you next change it.

## House rules

- Plan first and get approval before building a new activity. The plan has a **Learning design** section (see
  **Learning design** below).
- No em dashes anywhere (each validator fails on one). Spelling as in the existing files: colour, centre, neighbour.
- **The textbook is never named in anything a student sees** (the teacher, asked twice, Dec 2026: Klein is the teacher's own
  reference; the students have no textbook). No author, no "your textbook", no table, figure, problem or section numbers in
  any activity, the index page, the Word documents or the question banks (chapter numbers stay only as the teacher's own filters on the
  index page and in the names of the Word documents): say what the thing is ("the decision table", "the four
  patterns", "three questions"). The name may stay in code comments and teacher notes (READMEs, plans, this file), but not in the
  table of packages above, which is where the index page gets its descriptions. `tools/no_author.js` checks; every organic validator
  calls it, and `node tools/no_author.js` checks all of them and the index page. Where a note below says "Klein's ...", that is the
  source, not the wording on screen.
- **Spectra are read, not measured** (the teacher, Dec 2026): no question turns on an exact wavenumber or shift, every C=O is a
  carbonyl, plots have gridlines (IR every 100 cm⁻¹), and values on screen are typical ones, never offered as literature values.
- Organic packages: kJ/mol, Klein's values. Honors packages: the teacher's 5 Lewis rules and Pauling
  electronegativities, as in `lewis-structures-scorm/`. Qualitative packages never ask for a calculation; a reference table sits beside the checkpoints instead.
- Same shell in every package: ungraded builds and predictions with specific feedback, graded checkpoints
  (first answer counts, core + random pool), score 0–100 to `cmi.core.score.raw`, `completed` at results,
  no masteryscore, retakes keep the best score, saves only in `cmi.suspend_data` (localStorage only when
  standalone), a `SCHEMA` version in `app.js` (bump when steps, pools or molecules change), its own SCORM
  identifiers and storage key.
- **Submit answer on every graded question** (the teacher: it is too easy to click a choice without reading it all the way
  through). Clicking a choice only selects it (class `selected`, `aria-pressed`) and can be changed freely; a **Submit answer**
  button (`.submit-answer`, disabled until something is selected) grades it, and that first submit is what counts. The button
  removes itself once used, then Next appears. Ungraded predictions and builds may still answer on the click. Typed or built
  answers already have a Check button, which is their submit. In the checkpoint shell this is `choose()` and the `submit`
  button in `RENDER.quiz`'s `ask()`; in the nomenclature and ionization energy packages it is the `checksubmit` action. In the IR, mass spec, IR + mass
  spec and NMR packages it is `Submit.pick()` in `game.js` (class `to-submit`) for the compound choices, the mass spec routes and
  m/z, and the IR + mass spec case file; a wrong submit there is struck out and the student picks again. Their labelling (tile, then
  peak) is already two steps and is unchanged. Walkthroughs
  click the choice and then `.quiz .submit-answer`.
- Offline only: no CDN, web fonts or WebGL. Keyboard, touch and drag for every action; dark mode; reduced motion.
- Answers are computed from the model, never typed twice, and the validator checks them.
- Every package also runs as a plain web page (see **Web version** below).
- Built zips are committed in `dist/`. Branch for new work; don't open a PR unless asked.
- **Study past AP multiple choice before writing any AP chemistry multiple-choice question** (see **Writing
  multiple-choice questions** below). Honors and organic questions do not use the AP folder.

## Writing multiple-choice questions (the teacher's rule, Dec 2026)

Before writing any AP chemistry multiple-choice question, anywhere in this repository (a package's checkpoints or pools,
a review set, a question bank, a worksheet, a replacement for one question), study past AP Chemistry multiple-choice
questions first, then write. The past exams set the format, the level, the skills and the way wrong choices are built.
**The rule is for AP questions only** (the teacher, Dec 2026: the Past AP Chem MCQs folder is for AP multiple choice).
Honors and organic questions keep the house format (four parallel choices, every wrong choice one named error with its
own feedback, the right answer never the longest sentence) in their own course's level and words, without the folder.

1. **Find them.** The teacher keeps the past exams in the Google Drive folder **Past AP Chem MCQs**: search Drive for that
   title with the Google Drive connector, then list every file in it (the teacher adds exams; some files are answer keys
   with a rationale for every choice). If the connector is off in the session or the folder cannot be read, tell the teacher
   before writing anything and ask them to turn the connector on. Never skip this step quietly.
2. **Read the questions on the topics being written,** in every exam in the folder (at least five per topic where the
   exams have them), and their rationales where an answers file has them: each wrong choice is explained there as one
   specific error, which is the model for wrong choices and their feedback. `read_file_content` gives the text, but it
   drops particle diagrams, graphs, structures and pictured tables, mixes the two columns of a page, and stops at 80 pages
   without saying so (check the last question number read). For pictures and for the check in step 5, download the PDF
   with `download_file_content` (the session saves it to a file outside the repository and names the path), copy it into
   the scratchpad, and there run `pdftotext exam.pdf exam.txt` (no `-layout`, so the columns do not break the phrases) and
   `pdftoppm -r 100 -png -f <page> -l <page> exam.pdf page` to look at a page as an image.
3. **Take the format, not the questions:** a short stimulus (particle diagram, data table, graph, equation or experiment),
   one question, four parallel choices of about the same length; claim-and-reason choices ("X, because ..."); choices laid
   out as a table where the exam does so; every wrong choice built from one named error or misconception, with numbers
   chosen so each wrong method lands on its own choice; the exams' words ("best explains", "thermodynamically favorable");
   calculators allowed, the AP equations sheet. Then write new questions for the same skill with different chemistry
   (another system, other numbers, another context). Never copy, closely paraphrase or rebuild a past question, its picture
   or its numbers.
4. **Keep the exams private: the repository is public.** Never commit or push any exam's text, pictures, question numbers,
   answers, rationales or file names, or a mapping from new questions to past ones. Downloads and extracted text go in the
   scratchpad only, never inside the repository folder (the stop hook pushes untracked files). Committed files say only
   "checked against past AP multiple choice" and the date.
5. **Check after writing:** with each exam's text in the scratchpad (step 2), run
   `python3 tools/mc_overlap.py <files with the new questions> --against <exam texts>` (it refuses an exam text inside the
   repository and fails on more than 13 tokens in a row; the midterm review's validator does the same with `EXAM_TXT`).
   Rewrite any question that fails.
6. **Report in chat** (not in a committed file): the exams and topics read, the past questions used as models for format,
   and the longest shared phrase from the check.

## Learning design (every sim: at the plan, at every change, at every review)

The teacher's rule (Nov 2026). Every sim is made and evaluated against the three checks below, hardest at the original
plan and again at every iteration. Sources: the Learning Scientists (learningscientists.org), *Teach Like a Champion*
(teachlikeachampion.org) and *Make It Stick* (Brown, Roediger and McDaniel).

- **The plan** for a new activity has a "Learning design" section: the prerequisites, how each of the three checks is
  met, and the words and the picture for every step.
- **A review** reports on each check (what is strong, what is missing, the proposed fix) in chat and is also saved in the
  package as `LEARNING_REVIEW.md` (dated, newest first; not part of the zip). Review when a sim is built, when it is
  changed in a way that touches what students see or do, and whenever the teacher asks for an evaluation.
- **Tools with no score** (pre-labs, demos): ask the teacher before the build how the checks apply; do not assume.
- **Teacher-facing tools** (`lewis-drawing-tool/`, `buffer-beaker-demo/` and any like them): the focus is check 3,
  dual-code everything.
- Older packages predate this rule; review and bring one up to it when it is next changed.

**1. Write for a novice chemist.** The student is new to the topic in every course: honors, AP and organic.

- The plan names the prerequisites, and nothing else is assumed.
- Every new term is defined in plain words where it first appears and stays in reach afterwards (Vocabulary, the
  reference beside the checkpoints).
- One new idea per step. A worked example first, then support that fades, then independent work.
- The steps are named in the teacher's words and stay on screen.
- No expert shortcuts, skipped steps or notation that was never taught.
- Feedback names the specific slip and the next move, never only "incorrect".
- Nothing is on screen that the current step does not need.
- The test: could a student with only the named prerequisites do every step without asking the teacher?

**2. Use the best cognitive science.**

- **Retrieval practice:** students pull an idea from memory before it is shown again; a checkpoint is retrieval, not
  recognition of the screen above it.
- **Spacing:** earlier ideas come back in later parts, and earlier packages come back in later packages.
- **Interleaving:** problem types are mixed once each has been taught, so the student must choose the method.
- **Generation:** the student predicts before the reveal.
- **Elaboration:** questions ask why and how, not only what.
- **Concrete examples:** every abstract idea has more than one real example.
- **Calibration:** the first answer counts, so students find out what they do not know.
- **Desirable difficulty:** the effort goes into the chemistry, never into the interface.
- **Check for understanding:** no new idea is built on one that has not been checked.
- **Plan for error:** wrong choices are the real misconceptions, each with its own feedback.
- **No opt out:** a wrong answer ends with the student producing the right one.

**3. Dual-code everything.**

- Every idea is given in words and in a picture, on screen together, with the labels on the picture and not in a
  far-off legend.
- Students work in both directions: read a picture into words, and turn words into a picture.
- Pictures are drawn from the model and carry meaning; none is decoration.
- Any question that names a molecule, particle or setup draws it.

## Web version (GitHub Pages)

Every new package must also run as an ordinary web page, outside Schoology, from GitHub Pages. The address is
the site address plus the path to the file on GitHub:

```
https://coachcherry1.github.io/Chemistry/ + <class>/<topic>/<package>/src/index.html
```

For example `https://coachcherry1.github.io/Chemistry/chemistry/bonding/vsepr-polarity-scorm/src/index.html`.

- `src/index.html` must work opened straight from that address with no LMS: no error when the SCORM API is missing,
  saves go to localStorage, and the score and results still show.
- Relative paths only (`app.js`, `./img/x.svg`), never a leading `/` or a path outside the package folder, so the
  page works under `/Chemistry/` on Pages, inside the zip and from a local file.
- Put the Pages address in the package's `README.md`, and give it to the teacher when the package is done.
- Pages shows only `main`: a package on a branch gives 404 until it is merged.
- Folder names with spaces (the `to-merge/` folders) need `%20` for each space, and the teacher's own simulations
  in `to-merge/` keep `index.html` directly in the activity folder, with no `src/` in the address.

## Searchable index (index.html)

`tools/build_index.py` writes the root `index.html` from `tools/index_template.html`. It indexes every simulation (each
`src/index.html` package plus every page in `to-merge/`) and the organic question banks (`molecules.json`,
`problems.json`, `questions.json`), checks that every image and link it writes exists, and prints the counts. Run it
whenever a package is added, renamed or removed and commit the new `index.html`. A new collection needs one loader in the
script. Pages shows only `main`.

- **Topics:** `content/taxonomy.json` holds the organic chapters 2 to 11 and their sections (read from the chapter PDFs;
  section 3.4 is split into the four ARIO factors) plus "Other organic topics" for spectroscopy. Every organic item must
  map to at least one section id; the mapping rules (`QUIZ_SECS`, `problem_secs`, `MOL_SECS`, `SIM_SECS`) are in
  `build_index.py`, and an unknown id stops the build. Honors and AP topics come from their folder names.
- **Wording edits:** question text is edited through `content/overrides.json` (id to fields), never in the generated Word
  or JSON files. The index page's Edit button exports a file; `python3 tools/apply_edits.py <file>` merges it and rebuilds the
  problem bank, the question set and the index. Problem ids: `question`, `answer`, `explanation`. Multiple choice ids:
  `stem`, `options` (list, null where unchanged), `why`.
- **Word documents:** `tools/build_word_docs.py` writes one question document and one answer key per organic chapter (Ch. 2 to 11) to
  `organic-chemistry/word-docs/` from the same data as the index (question bank, acid/base quiz, substitution/elimination problems). The index has a
  blue **Download Word docs** button and, when a chapter is selected, a link to that chapter's pair. `apply_edits.py` rebuilds them before the index.
- **Worksheet builder:** the index has a **Worksheet** tab (button) where any question can be collected, reordered, edited, laid out on Letter pages by dragging and
  resizing boxes, given text boxes and an answer key, and exported to PDF (print, exact layout) or Word (order, text and sizes, not exact positions).
  Source `tools/worksheet.js` and `tools/worksheet.css` (inlined by `build_index.py`); see `tools/WORKSHEET_BUILDER.md`. Edit those files, never the generated `index.html`.
- **Builds:** the problem banks are generated by scripts in their `build/` folders and share `organic-chemistry/_shared/`
  (`chemdraw.py` drawings, `namer.py` IUPAC names, `overrides.py`). `molecules.json` is the source of truth for the
  molecule ids; do not re-run its `generate.py` unless the whole set is being replaced.

## Locked team pages (`frq-lookup/`, `mc-followup/`)

Two pages for the teacher's collaborative team, each a single `index.html` made in the teacher's private repository and
locked with a team password: `frq-lookup/` (answers to the take-home FRQ packets) and `mc-followup/` (each student's
follow-up packet from the AP midterm results: GradeCam exports in, printable packets out).

- **Locked, by the teacher's decision (Dec 2026):** everything but the unlock box is encrypted (PBKDF2-SHA256, 600,000
  rounds, AES-GCM). `mc-followup/index.html` holds the midterm's key and error map in that locked form. It is the one
  exception to "the midterm is never committed": nothing of the midterm is readable without the password.
- Replace either file only with one the teacher locked. Never commit a plaintext copy, the lock page, the source, a test
  build or the password, and never ask for the password. Every copy stays in the history, locked with its own password.
- `mc-followup/` reads class files in the browser and allows no network requests, so students' names never leave the
  teacher's computer. Neither page is on the index page.

## Organic question bank (difficulty and filters)

`organic-chemistry/question-bank/` holds about 100 questions per Klein chapter 2 to 11 (50 multiple choice, 50 free response), built by
`build/chNN.py`; see its README. `tools/apply_edits.py` rebuilds both question banks before the index. Every question has a difficulty 1 to 5 (Easy, Basic, Moderate, Hard, Very hard); only 1 to 4 are
written, level 5 is Klein's Challenge level and is avoided. The index filters by topic, subtopic, difficulty, format (Multiple
choice or Free response) and course, sorts by difficulty, and lets the teacher change any question's difficulty inline (exported
as `difficulty` through the Edits file). Questions follow the same wording rules as everywhere else (no em dashes, no
"spontaneous", "anti-coplanar", "back-side").

## AP chemistry question bank

`ap-chemistry/question-bank/` holds every released AP Chemistry free-response question from 2015 to 2026 (no 2020 exam): 77 questions cut
out of the College Board papers with their diagrams (`images/AP<year>F<n>.png`), tagged by AP unit in `build/ap_meta.py`, and shown in the
index's AP Chemistry tab. Long questions start at difficulty 4, short ones at 3. The papers have no answer keys. `reference/` keeps the
source PDFs, their raw text, `frq-text/` (clean hand-checked wording of every question), two multiple-choice practice exams (60 questions each, no keys) and `REFERENCE.md`, which is where to look when
writing new AP questions. These are College Board materials, published as released.

## Science Bowl (`science-bowl/`; package zip v13, SCHEMA 1; 1,500 questions and 180 variations)

- **Folder for Science Bowl only** (the teacher). `PLAN.md` is the approved plan with the teacher's answers at its top: DOE sample questions of 2018 to 2022
  only, in batches of 300 (25 toss-up and bonus pairs per category; five are built, 125 pairs per category) as the teacher asks for them, the student decides a close call (marked "own call"),
  completed after the first full set with the best set's first-try percent as the score.
- **One source:** `question-bank/questions/*.txt` (format in `question-bank/README.md`). `build/build.js` writes the package's `data.js` and `questions.json` (index page,
  review copies, answer key). Never edit those. `./build-all.sh` builds everything (`--images` after a picture changes); then `python3 tools/build_index.py` and
  `node science-bowl/question-bank/build/check-edits.js`. The clue, explanation and feedback lines can be edited on the index page (`content/overrides.json`)
  (a power there reads `x^(5/3)`; `unplain()` in `build.js` turns it back).
- **The question stays the DOE's wording,** checked letter by letter against `raw/` (repairs only in `fixes.js`). **Work every official answer again before using a question:** more than 90 were wrong or arguable;
  they are listed in the bank's README. Numbers, right and wrong, are computed in the source, never typed.
- **No picture with a question,** unlike the house rule: a round has none and it could give the answer away. It comes with the explanation, drawn in `figs-*.js` from the numbers beside it.
- **Rules followed:** the 2027 National Science Bowl rules (5 s and 20 s after the reading, the call at 5 s, only the first answer counts, exact and simplest form, units optional but right if given).
- **No retyping after the answer is shown (zip v7, the teacher):** with the answer or its explanation in view it was copying, not retrieval. The test is the question's return, and **every miss returns** (v6 dropped the last of an
  odd number): the validator proves it for 1 to 20 misses, and what the results promise is computed (`Sched.coming`), never estimated.
- **Rule 5-3 (zip v7, the teacher):** after a buzz on a toss-up, `recog` (the voice calls the player, "A1" without a space, at normal speed whatever the reading speed: zip v8, the teacher; it lasts until the call is over, 1.2 s at least), then `begin` (`CONFIG.pause`, 2 s: a countdown that ends by itself, or with the first letter or choice; **no button to begin**, zip v9, the teacher: it only gave the student something else to do), then typing with no limit. **I have no answer** after a buzz is recorded as wrong (`stall` in the save). The answer box is one element from the buzz to the answer (a phone's keyboard opens only with the tap on the buzzer): never rebuild it in between. A bonus is begun by
  tapping Answer inside its own clock. Never put a clock on typing.
- **Buzzer report (zip v7):** toss-ups and bonuses are never averaged together (`NONE` in `sched.js` lists what is counted); a wrong interruption costs 4 points and a chance at 14 more.
- **Families (zip v7, the teacher answered "smectic" from the opening words):** `question-bank/questions/families/*.txt`, 60 families of 3 variations (63 unused DOE questions, 117 written here, marked "Variation"). A missed question of a family
  returns as another question on the idea, never one already used while one is left. A question without a family returns in its own words, and right before its deciding words does not count (`Q.memory`). The families hold 143 of the 1,500
  questions, about 1 in 5 returns in a student's first ten sets of a category and fewer later: say that, never "most"; new families would raise it. The teacher copy is `review-copy/Science Bowl Question Families - Teacher Copy`.
- **The draw (zip v10, the teacher: "I have seen the same questions at first"):** new pairs come at random from the whole category, 2 of 5 from the families (`CONFIG.family`). Never draw from the families first again: they are about 23 of 125
  pairs, and two fresh starts then share a pair 75% of the time (now about 30%). Nothing answered comes again as new until its category is used up (`openPairs`, `halves`: a set left after a toss-up, the guided question's bonus). Near twins
  (`tw`, found by `twins()` in `build.js`) are kept apart. The guided question is one of ten per category (`FIRST` in `build.js`) and counts as seen. A family's variations come in no fixed order (`stand`, zip v11). The validator holds all of it for 300 new students per category.
- **Judge (`judge.js`):** right, wrong (with its line), close (own call), or right in the wrong form (asked again, not counted). `tools/judge-cases.js` holds 3,327 typed answers with their verdicts: add one for every misjudged answer a student reports.
- **Voice:** the browser's `speechSynthesis`; every word that would be misread has a spoken form (`text.js`, `node build/build.js --say`). No microphone. There is no voice in a cloud session, so the sound is checked by the teacher.
  It works on the teacher's phone (Dec 2026), but **not with the ringer off** (an iPhone's silent mode silences it), so the opening screen says so on a touch screen. `voice.js` is proven on a real phone: do not change how it starts without a real one to test on.
- **The choices come one at a time** (zip v2, the teacher), box and letter too, each when its first word is read (`tell()` and `reveal_words()` in `app.js`), with every clock and way of hearing it.
  In Learn, covered choices are not read until they are uncovered, and **Show it all now** skips the wait. The walkthrough's `coming` student checks it.
- **Questions that ask for the odd one out** (zip v6, the teacher found the feedback contradictory): a check on a false statement and a strike through a true one need words. Each has an `O` line in the source (what is asked for ::
  why the right choice is it), shown above the choices and under the right one once an answer is in; its true statements begin "True, so this is not the one." and are not struck through. The validator and `tools/layout.js` check it.
- **After an early buzz nothing more is shown** (zip v13, the teacher; `cutOff()` in `app.js`), with every way of hearing it, on toss-ups, bonuses, lists and orders: unread choices are boxes with their letter and "not read" until the answer is in.
  The answer is a letter, read or not, or the words of the choice (rule 3-3; `Judge.choice`, exact words, a value in any usual form). The box is focused at the buzz only when no choice was read, so a phone's keyboard does not cover choices that were.
  Never bring the choices up before the answer again. The walkthrough's `cut` student checks every phase.
- **No advice to buzz later** (zip v13, the teacher): the results do not turn wrong answers of all kinds into "wait a second". Any line about buzzing comes from the toss-up numbers of the buzzer report.
- **Saves:** the questions waiting for review are packed one character each (`packRev` in `sched.js`), the whole save at most about 3,700 of 4,096 characters with all 1,500 waiting (each set of 300 adds about 310, so a sixth would leave about 100 to spare: pack it tighter first); saves of zips v1 to v12 still open (the validator checks both).
  `serials.json` numbers never change.
- **Pictures:** `Figs` names are shared by all categories; a picture used by two questions with different points takes an argument (`F eras trilobites :: ...`). On a fixed light fill (rock, water, ice) use fixed colours, not `c1`, or dark mode hides them;
  on the page itself never use a fixed dark colour, and never name in a caption a colour that changes in dark mode.
- Teacher links `?q=<id>`, `&show`, `&show=all`, `?q=first`, `?seed=<n>`. SCORM ids `SCIBOWL_*`, save key `science-bowl-practice-state`. The three tools take under 20 s and can run at the same time.

## Before every commit (in the package folder)

```bash
node tools/validate.js                    # must pass
node tools/answer-key.js > ANSWER_KEY.md
./build.sh                                # zip into dist/
node tools/walkthrough.js                 # Playwright, fake LMS; SHOTS=dir DARK=1 optional
node tools/layout.js                      # Playwright: fits a Chromebook (1366x650, 1366x520 LMS frame)
```

Students use school Chromebooks. Whatever a student works with (a slider or molecule and the plot or
graph it moves, a tray and its drop targets) must be on screen together at 1366x520 without zooming;
`tools/layout.js` checks this. Back and Next sit above each step as well as below it.

Playwright lives at `/opt/node22/lib/node_modules/playwright` with Chromium preinstalled. To look at a
step, open `src/index.html?step=<id or number>`. To keep context small, screenshot the panel you need,
not the full page.

## ir-nmr-combined-scorm (zip v3, SCHEMA 3; the plan, the teacher's answers and the reviews of v1 and v2 are its `PLAN.md`)

- **Key objective:** from a molecular formula, an IR spectrum and an ¹H NMR spectrum, identify the compound. A six-step routine (formula,
  read the IR, count the signals, read each signal, put the pieces together, check) is on screen in every problem.
- Warm-up (6 cards), worked example (methyl propanoate, never an answer), then 10 problems: Level 1 (2, named, label both
  spectra, ungraded), Level 2 (3, case file practice, the pick graded), Level 3 (3, everything graded, reference closed, Hint),
  Level 4 (2, everything graded, the pieces put together in a row; the C, H, N, O count beside the formula). A *Which spectrum?*
  card (structure to spectrum, ungraded) opens Levels 2 to 4; a term check ends each level. Score = first try / graded, best kept.
- **The teacher's answers (Dec 2026):** pieces for Level 4; scored; HDI shown, never asked; rings only where the ring protons are
  singlets; amines and nitriles in; "piece" on screen; 10 problems, big bank.
- **The teacher's review of v1, built into v2:** the IR asked for too much precision, the NMR did not look like one, the author was named, and
  effort went into literature values nobody needs. So:
  - **IR by bond:** one question, *What does the IR show?*, with six fixed choices (`READS`: O–H, N–H, C≡N, a carbonyl, a carbonyl
    and an O–H, none of these). **Every C=O is "a carbonyl"**; never ester or ketone by wavenumber. Lines every 100 cm⁻¹, no captions on the trace.
  - **NMR is one continuous trace,** 12 to 0 ppm, a tick every 0.1, areas under the axis, drawn as at 100 MHz (J = 7 Hz, first order) so
    splitting is read off the trace. An enlarged copy appears only above a signal with five or more peaks. The student clicks the peak itself.
  - **Shifts by range** (`ZONES` in `data.js`; on screen "between 3 and 5", never "zone", see v3): no shift is printed or asked; a signal is "near 2.5". Values in `compounds.js` are typical,
    rounded to 0.05, not measured, and are not checked against a database (the NIST check of v1 was deleted at the teacher's request).
  - The spectrum being read is large (Enlarge swaps); each case-file line lights its band or peak; each piece choice is drawn.
- **One model:** each compound is one SMILES line with its shifts in `compounds.js`; `mol.js` reads it (symmetry classes checked by
  automorphism search, condensed drawing, formula, HDI, Level 4 tiles); `model.js` gives the signals, the shift ranges, the integration values, the bonds in the IR, every
  question with one named slip per wrong choice, the reasons, and the draw (`Model.plan`). Seven compounds whose signals overlap are never
  drawn, only wrong options (`c.clear`). The validator refuses chirality centres and diastereotopic protons (3-pentanol), a right answer
  that is the longest choice, a wavenumber or shift in student text, and isomers neither spectrum can tell apart; every Level 2 and 3
  problem has a wrong option only the NMR can reject. Labile O–H and N–H neither split nor are split; an aldehyde H is a singlet.
- **The teacher's review of v2, built into v3:** integration was only read off the graph, the wrong choices did not distract, "shift zone" is
  not a phrase of NMR and "verify" is no jargon. So:
  - **Integration values are measured areas** in arbitrary units (`areasOf` in `model.js`: a scale per compound, up to 3% error, an O–H or
    N–H 3 to 7% low), as in `nmr-intro-scorm/`: divide by the smallest, round to halves, scale to the formula. Never print a finished ratio.
  - **Wrong choices:** H counts add up to the formula (or are the unscaled ratio); pieces are four, two by two (neighbours × place);
    isomers are the most similar ones, one only the NMR can reject and one the IR can; the term check offers `rivals` (words that could be
    mixed up, `TERMS` and `RIVALS` in `data.js`), with the meanings hidden until it is done.
  - **Key terms are words of spectroscopy** (not verify, assemble, piece). The validator holds all of this.
- `ir-spectroscopy-scorm/` and `ir-ms-combined-scorm/` have the same gridlines (their `spectrum.js` is one file in two folders).
- Teacher links `?compound=<id>&level=<1-4>`, `?seed=<n>`. SCORM ids `IRNMR_*`, save key `irnmr-state`, zip `dist/ir-nmr-v3.zip`.

## electron-configurations-scorm (AP; zip v4, SCHEMA 3; the plan and the teacher's answers are its `PLAN.md`)

- **Key objective:** write and read ground-state configurations of atoms and ions fluently, using only the periodic table; keep shell,
  subshell and orbital apart. Half the class has had no honors chemistry. The teacher's limit: 10 to 12 minutes of required work.
- **Teacher's rules:** the words are **shell and subshell** (the College Board's; energy level and sublevel named once, where defined);
  **4s is written before 3d** (a right answer with 3d first is sent back, not counted); the sequence comes only from the periodic
  table, never a diagonal-arrow diagram; no photoelectron spectra, exceptions, f subshells or quantum numbers. The validator checks all of it.
- **The orbitals first (zip v2, the teacher):** `clouds.js` draws hydrogen's orbitals, 1s to 3d, always at one scale (`REACH`), each p orbital
  in its own shade, the same as its box. **An orbital is the region with a 90% chance of finding the electron** (zip v3, the teacher): its
  boundary surface is solved to hold 90% (`bound`), dots inside; the validator counts the dots and checks average distances. **Soft, never a hard shell** (zip v4, the teacher): each
  lobe's density follows its thickness, so it thins out at its edge, and overlapping lobes blend by nearness (no seams). The light is a
  32 x 32 map baked in Blender (`build/light.py`; `pip install bpy` works in the cloud session), so any combination still turns, offline.
  **Which electrons leave first is asked from the complete written configuration, never the diagram** (zip v3, the teacher: students take the
  electrons written last, 3d, and the diagram hides that error); the diagram comes after the first answer. Fe's prediction too.
  Graded, it is always a transition metal (`POOL.lose`; Al, Ga, In in the extra practice only, `loseMain`). Valence and core counts work the same
  way (`given` in `ask.js`), As in the lesson included.
  Sr was taken out of `read` to hold the 12 minutes; anything added must be paid for.
- 7 steps: `clouds`, `words` (P), `read` (S worked, As finished), `ions` (S²⁻ worked, Fe²⁺ predicted, Zn²⁺ alone in noble gas form), `set` (10 graded, one of
  each type, no neighbours alike, plain periodic table), `results`, `practice` (optional, ungraded). Lesson elements are never graded.
- **One model (`model.js`):** a species is `{ Z, q }`; the answer, diagram, accepted forms and named slips come from it. Full or noble gas
  form is accepted unless noble gas form is asked for (as in the scoring guidelines); an answer that is only [Ar] must be written out.
- `util.js` and `scorm.js` are the nuclear packages' files (the validator fails if they differ). SCORM ids `ECONFIG_*`, save key
  `electron-configurations-state`. Teacher link `?step=set&seed=<n>&question=<1 to 10>`.

## cyclohexane-chairs-scorm (branch `cyclohexane-chairs`, zip v3, SCHEMA 3)

- **Key objective:** steric strain from axial groups (1,3-diaxial interactions); equatorial avoids it.
- 21 steps in 4 parts; 18 graded questions (4+4+5+5) from a pool of 51. The A-value table is open beside checkpoints 3–4.
- **A-values (kJ/mol):** Cl 2.0, Br 2.0, CH₃ 7.6 (Klein: 2 × 3.8), CH(CH₃)₂ 9.2, C(CH₃)₃ 22.8. They match the Newman strain table.
  CH₃/CH₃ syn-diaxial 15.4 is starred as not in Klein.
- **Scope:** cis/trans vocabulary; only 1,4 and 1,3 disubstituted rings (no 1,2). The boat gets one short step.
  The twist-boat is named once and never graded.
- **Geometry:** one 3D chair model (`chair.js`) drives everything.
  - Chair drawings are projections of it. Chair 2 is drawn as the mirror template, with C1 at the right and up staying up.
  - Klein-style Newman projections of the chair (`Draw.klein`) look down C1–C2 and C5–C4 at once.
    Chair 2 is drawn from the same direction as chair 1, not turned over as in Klein Fig. 4.29.
  - A flip turns the bonds on C1/C5 by ±60° and on C2/C4 the other way.
  - Klein views appear in Parts 1–3 and in two Part 4 steps: a trans-1,4 build on C1 and C4 (`build-newman2`) and
    cis-1,3's diaxial chair with the CH₃/CH₃ clash (`newman13`).
- **Flip animation:** a chair drawing redrawn through a flip passes `steady` to `Draw.chair` (one frame for the whole
  flip, carbon numbers that glide; a still drawing keeps the widest-gap rule). The 3D views `start`, `side`, `above` and
  `newman` follow the flip (`FOLLOWS` in `viewer3d.js`); a view turned by hand does not. A played flip is timed by
  `flipAt()` in `app.js` so it does not stop at the boat (t = 0.5 is still exactly the boat). The walkthrough checks it.
- **Files:**
  - `chair.js`: geometry, flip, crowding, cameras
  - `molecules.js`: flat-ring molecules
  - `avalues.js`: A-values and energies
  - `draw.js`: chair, flat, Newman, Klein, energy plot
  - `viewer3d.js`: 3D viewer
  - `app.js`: `STEPS`, `PREDICT`, renderers
  - `quiz.js`: question bank

## chirality-scorm (branch `claude/hopeful-feynman-fuhl6t`, zip v2, SCHEMA 5)

- **Key objective:** name a chirality centre R or S by rotating the molecule until 4 is on the dash, never by swapping
  groups; then tell enantiomers, diastereomers and meso compounds apart.
- 19 steps in 4 parts; 16 graded questions (4+4+4+4) from a pool of 53. The atomic-number table is open beside checkpoints 2–4,
  Klein's chart of the kinds of isomers beside checkpoint 4.
- **Teacher's wording:** the rule on screen is "If 4 is not on the dash, rotate the molecule." R is "rockwise" and S
  "sountersockwise" (the teacher's joke, credited to them) in exactly three places: the steering-wheel step, Big ideas and
  Vocabulary, never in `quiz.js`. Swap, switch, interchange and reverse never appear in student text. The validator checks all of it.
- **Scope:** no calculations, no optical activity, no Fischer projections (the validator uses Fischer only for its textbook
  anchors). The mirror image is drawn both beside the molecule and behind the page. Rings: cis/trans 1,3- and
  1,4-dimethylcyclohexane from the chairs activity. Molecules A and B (2,3-dibromobutane) come from the Newman activity.
- **Four different groups is the working test** (the teacher: the mirror image is the fun part, the practical test
  needs stressing). Mirror, mirror is CHBrClF only and its reveal names the four groups; Find the chirality centres has
  six molecules; **Chiral or not?** (`chiral`, `RENDER.centres` with `verdict`) sorts lactic acid, glycine, alanine,
  glycerol and 2-propanol (one centre or none, each with an everyday `note`). `CENTRE_RULE` is on screen in both
  steps. Checkpoint 1's core is `a-centre-which` and `a-butanol`.
- **Klein's mirrors** (`Draw.pane`: a tinted glass pane in perspective, the image drawn on it, "Enantiomer"): the
  `drawmirror` step is Klein's figure with amphetamine (`Ph` group: a flat benzene ring, 1.39 Å bonds, drawn as a
  hexagon) and his three mirrors, next to (`beside`), behind and beneath. Students build only the mirror behind (one
  choice: wedge or dash), then see all three side by side and predict how many molecules (`threeSame`: one). Building
  all three by flipping the drawing was tried and dropped: a chemist found it a drawing puzzle, and confusing. The 3D mirror scenes have a real glass pane (camera turned 24°).
- **Enantiomers vs diastereomers by mirror images:** Klein's chart (`Draw.isomerChart`, Fig. 5.11) in the four step,
  Vocabulary and beside checkpoint 4; tiles "Enantiomers: mirror images" / "Diastereomers: NOT mirror images"; each
  pair has a Mirror button (the first in a mirror behind it, beside the second); feedback and explanations lead with
  "are they mirror images?"; checkpoint 4's core includes `d-chart`.
- **Meso is recognised by an internal mirror plane**, taught in the `mesotut` step before Molecules A and B: two centres
  give at most 2ⁿ; cut between the centres and the halves must match (`STEREO.halves`); turn to eclipsed and every group
  must face its twin (`STEREO.facing`). R,S only confirms it. Not by laying the molecule on its mirror image (a guided
  version of that was tried and reverted). The three checks are `MESO_CHECKS` in `app.js`, also in Vocabulary.
- **Rotation is the teacher's spear** (and Klein's): spear the molecule through the carbon, between the two bonds in
  the page, and rotate it about the spear: 180° for 4 on the wedge, 90° for 4 in the page (worksheet part e). The
  spear is vertical in Klein's layout (template A, also V) and comes from the side in a sideways drawing (template S,
  used for the rotate step's 4-in-page molecule). A zigzag has vertical and side 180° spears through its middle. A
  centre has 24 drawable orientations: its template's 12 and 12 more in the partner template (A and V, or S turned
  round), so turn indices 0 to 11 are unchanged. `STEREO.spears`/`speared`. Each spear is drawn on the structure
  (`Draw.mol` `opts.spears`: 180° arrow at the point end, 90° at the other) and as a rod in 3D (viewer `spears`,
  `onSpear`); each half, its arrow and its button are clickable; the drawing animates with the model (sheared
  frames in a fixed `box`). Nothing in the R/S rotator or the mirror scenes can be dragged; the look-only viewers
  (centres, rank, mesotut, meso plane, rings) still can. Rules name the turn ("Rotate the molecule 90° on the side
  spear."). The validator tries every turn in every position and reflection.
- **Geometry:** one 3D model per molecule drives everything.
  - Drawings are projections of it (x right, y up, z toward the reader). A bond whose unit vector has z above 0.3 is a
    wedge, below −0.3 a dash.
  - R/S is read from the model's handedness; CIP priorities come from a hierarchical digraph with duplicate atoms.
  - Relationships are found twice, from the R/S labels and by superposing the models, and must agree.
  - Turns snap to the 12 drawable orientations of each template; a mirror reflects beside (x) or behind (z) the page.
- **Files:**
  - `geom.js`: vectors, rotations, superposition
  - `groups.js`: elements and substituents
  - `molecules.js`: molecule specs and builders
  - `cip.js`: priorities, explanations, R/S
  - `stereo.js`: turns, mirrors, relationships, meso and mirror planes
  - `draw.js`: wedge-and-dash, flat ring and Newman drawings
  - `viewer3d.js`: 3D viewer (2D canvas, linked mirror image)
  - `app.js`: `STEPS`, `PREDICT`, renderers
  - `quiz.js`: question bank

## chirality-no-meso-scorm (zip v2, SCHEMA 5)

- A copy of `chirality-scorm/` for weaker years: Parts 1–3 identical; Part 4 keeps the four stereoisomers and Rings
  (trans-1,3, cis- and trans-1,4 only: chiral or no chirality centres). No meso tutorial, no Molecules A and B, no cis-1,3.
- 17 steps; 16 graded questions (4+4+4+4) from a pool of 48. Checkpoint 4 is enantiomers, diastereomers, counting and rings
  (core `d-chart`, `d-rel-dia`).
- The validator fails if "meso" appears in student text. Its own SCORM ids (`CHIRALITY_NOMESO_*`), save key
  (`chirality-no-meso-state`) and zip. A fix to shared code in `chirality-scorm/` usually belongs here too.

## vsepr-polarity-scorm (branch `vsepr-polarity`, zip v3, SCHEMA 3)

- **Key objective:** domains spread apart, so the Lewis structure (flat) is not the shape; lone pairs repel more
  strongly than shared pairs; polarity by radial symmetry.
- 14 steps in 3 parts; 16 graded questions (4+6+6) from a pool of 51. The electronegativity table is open beside checkpoint 3.
- **Polarity is radial symmetry, never the shape name.** Every polarity step asks "Is X radially symmetric?" before
  "polar or nonpolar?"; explanations and all of checkpoint 3 are worded in symmetry (`Vsepr.symmetry`). "Lopsided" is
  banned. The reason is always given as "the pulls of its polar bonds cancel each other out" (or do not). Molecule
  orders and the step-8 sort cards are shuffled per student (CO₂ stays first where it is predicted).
- **Checkpoint choices:** the right answer is never the longest sentence choice; the validator checks it.
- **Teacher's choices:** builds use the 5 rules (lewis.js, builder.js, draw.js, snark.js copied from `lewis-structures-scorm/`;
  builder.js adds an `onChange` hook for the 3D window). 2 to 6 electron domains; lone pairs on the central atom only with
  4 domains (no see-saw, T-shaped, square planar, square pyramidal, no 7 domains). Angles taught as 109.5°, **<109.5°**
  (one lone pair) and **<<109.5°** (two); no 107 or 104.5 is ever asked or shown. "Molecular geometry", shape only (no
  electron-domain geometry name). No steric number, AXE, hybridization, formal charge or dipole arrows/moments.
- **Polarity:** atoms get partial charges from Pauling electronegativity differences; the charge view marks the centre of
  positive and of negative charge; together means nonpolar (radially symmetric), apart means polar. Ions get geometries
  but never a polarity. The field test turns every polar molecule equally (no "how polar").
- **Geometry (`vsepr.js`):** domain templates matched to the Lewis drawing's directions for the flat-to-3D spread.
  NH₃ and H₂O are built at their measured angles (`MEASURED_ANGLE` in species.js); no other lone-pair molecule is drawn in
  3D. Angle arcs only where all outer atoms are alike; mixed outer atoms read "about 109.5°".
- **Files:** `species.js`, `vsepr.js` (model), `viewer3d.js` (canvas 3D, lone-pair lobes, arcs, charges), `field.js`
  (field test), `quiz.js`, `app.js`, plus the copied Lewis files.

## intermolecular-forces-scorm (branch `intermolecular-forces`, zip v5, SCHEMA 3)

- **Key objective:** IMFs are between molecules; stronger IMFs, higher mp/bp; with similar electron counts LDF <
  dipole-dipole < hydrogen bonding.
- 22 steps in 5 parts; 18 graded questions (4+4+5+5) from a pool of 58. The atomic-number table is beside every
  checkpoint, the electronegativity table beside checkpoint 3.
- **The habit: name the IMFs, then predict.** Every comparison step opens with a card per substance (Lewis structure,
  electrons, toggles for all three forces from the first card, so students rule forces out too);
  the prediction, ranking or counting opens only when all are right. One IMF-naming question is core in each checkpoint;
  every question naming a molecule draws it (`figs`). The validator checks both.
- **Checkpoint choices:** the right answer is never the longest sentence choice; the validator checks it.
- **Teacher's rules:** LDF compared by electron count, with the word polarizability. Hydrogen bonds: **donor** (H on N, O
  or F) and **receiver** (lone pair on N, O or F; never "acceptor"); count per molecule = min(H on N/O/F, lone pairs on
  N/O/F). Helium only by boiling point, only against neon (no mp at 1 atm). Excluded: "van der Waals", degrees of
  polarity, isomers and contact area, H₂/He, organic class names (alcohol, carbonyl, ether ...).
- **Data:** real mp/bp (CRC 97th ed.) in kelvin in `data.js`, shown in °C and K. Every comparison anywhere must be
  decided by `Chem.compare` and agree with both bp and mp (`Chem.dataAgrees`); the validator also requires every °C
  quoted in questions and steps to be a real data point. Kept out because the data disagree: ethanol vs methanol,
  water vs ethylene glycol, NH₃ vs HF.
- **Order:** `mixed()` in app.js shuffles each comparison step's substances per student (seeded), never rising bp for 3+.
- **Clouds (`cloud.js`):** the cloud sloshes (target-seeking spring), ripples and carries electron specks; shifts keep the
  real polarizability proportions, magnified; a dashed LDF line pops up while both clouds show δ+/δ−.
- **Heating stage (`heat.js`):** 2D Lennard-Jones particles with gravity 0.25 and a thermostat; reduced temperature
  from the real mp/bp: solid 0.03 to 0.15, liquid 0.33 to 0.38, gas 1.8 to 2.8. Dashed IMF lines join close pairs
  (r < 1.27) in solids and liquids, none in a gas (drawn as ideal). Motion is illustrative (solid still, liquid slow);
  no speeds and no boiling-point ticks are shown.
- **Heat button, not a slider** (the teacher saw students jump the thermometer): Heat warms every box from `minK` to
  `maxK` in 10 s (`RAMP`), Pause holds it, Start again returns to the cold end. The range input is a gauge only;
  `stage.range` is the button, so the activity's lock-until-predicted code is unchanged. Same `heat.js` in both IMF
  packages.
- **Files:** `data.js`, `chem.js` (model), `mol2d.js` (Lewis SVG scenes, H-bond lines), `heat.js`, `cloud.js`
  (polarizability), `quiz.js`, `app.js`.
- **Walkthrough harness (both new packages):** the fake LMS reads and writes sessionStorage on every call and never stages
  the next load's data; staging made the reload check fail at random (fixed in Newman, chairs and chirality, Dec 2026).

## substitution-elimination-scorm (branch `claude/compassionate-allen-hwn3ov`, zip v7, SCHEMA 3)

- **Key objective:** Klein's three steps (7.9): the function of the reagent, the substrate and Klein's table, then
  regio- and stereochemistry; major and minor products.
- 27 steps in 5 parts; 23 graded questions (4+5+5+4+5) from a pool of 73. Every checkpoint's core has a
  reagent-function question. No reference table beside the checkpoints (the teacher's choice).
- **Learning design (zip v6, the teacher chose suggestions 1 to 4 of `LEARNING_REVIEW.md`):** predictions shuffled per
  student; no opt out in the checkpoints (a wrong answer counts, then is struck with its own `wrong` line and the
  student picks again; `state.fix`); reference drawers hidden during checkpoints; every question naming a molecule or
  reagent draws it (`figure` `{ reagent }`, `{ chair }`; DBN/DBU via `Layout` `fused`); Show me shows arrows to copy;
  the Part 4 sort's wrong drop says what the chosen bin means. The validator requires the `wrong` lines and the pictures.
- **Warm-up first** (`warmup`, from the arrow-pushing learning review): name the pattern, from memory, in four steps of this
  activity's own mechanisms (`MECHFIG` `sn1loss`, `sn1attack`, `sn1pt`, `shiftH`); never graded; the validator checks one of each.
- **Klein's wording:** SN2 is nucleophilic attack and loss of the leaving group, concerted, back-side attack,
  inversion of configuration; E2 is proton transfer and loss of the leaving group, anti-coplanar (never
  antiperiplanar); the four arrow patterns by Klein's names. What slows or stops SN2 is **steric hindrance** at
  the back side (the teacher's phrase, never "crowding the back side"). The validator bans backside, Saytzeff,
  Walden and crowding the back side.
- **Teacher's choices:** four functions named "Nucleophile only", "Strong nucleophile and strong base", "Base only",
  "Weak nucleophile, weak base" with Klein's headings beside; t-BuOK is strong/strong but hindered (E2 major at 1°,
  Hofmann). NaCN and NaN₃ nucleophile only, NaH base only. Regiospecific = only one β H can be anti-coplanar.
  SN2 stereospecific, SN1 not. E/Z for every stereogenic alkene, names as (E)-pent-2-ene; Klein's ring names
  (1-methylcyclohexene). Carbocation rearrangements in, on 2° substrates in ethanol (the step explains Klein's ✗).
  Left out: solvents, leaving-group ranking, rate-law equations, graded arrow drawing, A-values on screen.
- **Checked against the teacher's Klein chapter 7 PDF (Nov 2026).** Figure 7.18 is the table (the 3° weak cell is
  "SN1 and E1"): SN1 is favoured unless an E1 alkene is tri- or tetrasubstituted, then E1 is major
  (`React.predict`; tBuBr in EtOH SN1 major, bmb E1 major). That edition says anti-periplanar after introducing
  anti-coplanar, and never says regiospecific or trans-diaxial; the teacher's words are kept.
- **One model:** molecules are SMILES (or the chairs' flat-ring spec) in `molecules.js`, each with its textbook name
  for the validator; names (`name.js`), drawings (`layout.js`), products (`react.js`), 3D (`build3d.js`) and
  mechanisms (`mech.js`) are all computed. E2 stereochemistry is checked twice (parity math and a 3D anti
  conformer). Ring E2 uses faces: an H is trans-diaxial if it is on the face opposite the leaving group.
- **Arrows:** tap the electrons (lone pair or bond), then the target (atom, or bond for a new π bond), or drag, or
  Tab/Enter; Klein's reasons for wrong arrows in `mech.js`; Show me after three misses.
- **Every reaction plays** (`play.js`, the teacher asked for as many animations as possible, like arrow pushing):
  right arrows are replaced by the step played (electron pairs ride the arrows, bonds fade or grow, atoms glide
  into the products, charges move; ‡ brackets and δ− for SN2 and E2), with Play, a slider and the energy marker.
  The products are what the arrows make in the graph; each scene's `anchor` and `stereo` give the inversion and
  E/Z. Regio and the predict problems play mechanisms without drawing (`U.chainBox`, `U.scenesFor`).
  `App.playedScenes()` lists them all: the validator checks their products against react.js, the walkthrough
  their drawings. The step-21 sort shows one reaction at a time, drawn out.
  Each play has a caption line and a Slow motion button; in SN2 the groups swing over the α carbon (`swing`).
- **Files:** `mol.js`, `name.js`, `layout.js`, `draw.js`, `react.js`, `build3d.js`, `viewer3d.js`, `anim.js`, `mech.js`,
  `arrows.js`, `play.js`, `chair.js` (from the chairs activity), `molecules.js`, `quiz.js`, `app.js`, `steps1.js` (Parts 1-2),
  `steps2.js` (Parts 3-4), `steps3.js` (Part 5).

## intermolecular-forces-liquids-scorm (zip v2, SCHEMA 1)

- A copy of `intermolecular-forces-scorm/` (left as it is; the teacher's base version) with part 6, **properties of
  liquids** (10 to 15 min), and its own SCORM ids (`IMFL_*`) and storage key. Fixes to parts 1 to 5 belong in both copies.
- 27 steps in 6 parts; 23 graded questions (4+4+5+5+5) from a pool of 77. The rule sits beside checkpoint 5.
- **Teacher's rules for part 6:** at the same temperature, stronger IMFs mean higher surface tension, higher viscosity
  and slower evaporation (direct, direct, inverse). No vapour pressure, molecular complexity or entanglement, and no
  numbers on screen. A saturated hydrocarbon is nonpolar, LDF only. IUPAC names in the class's style (2-butanone,
  1-butanol, 1,5-pentanediol), never the compounds of the paper prelab (ethanol, 2-propanone, hexane,
  1,2,3-propanetriol, water, dimethyl ether).
- **Liquids:** pentane, heptane, octane, decane, 2-butanone, 1-butanol, 1-hexanol, 1,5-pentanediol, built by
  `straightChain()` in `data.js`. `LIQUID` holds real 20 °C surface tension, viscosity and vapour pressure, used only by
  the validator and to pace `bench.js`. A property is asked only when `Chem.propWinner` and `Chem.propAgrees` (margins
  5%, 30%, 50%) agree; rankings need the real bp to agree (mp is ignored here). 2-Butanone and 1-butanol tie on surface
  tension, so that pair is never compared by it.
- **Step kind `props`** (`RENDER.props`): IMF cards led by the name (and hydrogen-bond counts where `count`), rank
  strongest first, predict each `[prop, most]`, then run the liquid bench (drop on plastic, pipet draining, drop left
  out). Reduced motion shows a still partway through with the order in words.

## arrow-pushing-scorm (branch `claude/charming-gauss-ear0ac`, zip v5, SCHEMA 5)

- **Key objective:** recognise and draw Klein's four patterns (6.8): nucleophilic attack, loss of a leaving group,
  proton transfer, carbocation rearrangement; vocabulary adoption. Comes before `substitution-elimination-scorm/`.
- 28 steps in 5 parts; 25 graded questions (4+4+5+5+7) from a pool of 80. Part 5 is a **final check** (`quiz-E`): 7 questions
  (two graded drawings, a sequence, a pattern, a vocabulary core, two more) on reactions no step or earlier checkpoint has
  shown; the validator enforces that. Energy words beside checkpoint 1, Klein Table
  6.3 beside 2 to 4 (the final check: Table 6.3 only). Every checkpoint's core has a vocabulary question and a **why**
  question; checkpoints 3 and 4 each have a **graded arrow drawing** (first Check counts; Check with nothing drawn is not an
  answer) and a pattern or sequence question (pick groups in `quiz.js`).
- **Learning design (zip v2, from `LEARNING_REVIEW.md`, all six suggestions built):**
  - **No opt out:** a wrong graded answer counts, then is put right before Next: each wrong choice has its own feedback
    (`wrong` in `quiz.js`, the misconception and the next move), is struck out, and the student picks again; a wrong graded
    drawing is redrawn. Show me (after three misses, everywhere) shows the right arrows beside the drawing to copy, never
    instead of it. `state.fix` keeps a question open across a reload until it is put right.
  - **Worked example, then fading** (`fade` per draw step): the first scene of each pattern is worked (arrows drawn, the
    student plays it and fills the sentence), the next has one arrow given (grey, `given`) or its tail ringed (`tail`), then
    unaided. Every later drawing is unaided.
  - **Retrieval:** `recall` (before Checkpoint 3) picks the four patterns out of six (decoys homolytic cleavage, ring flip)
    and names four pictures; the four-pattern card and their Vocabulary entries are hidden there, in every pattern or
    sequence question (`fromMemory`) and in the whole final check (`recall-mode`).
  - **Dual code:** every checkpoint question that names a species, a diagram part or an energy idea draws it (figures
    `bond` H–Cl curve and `split` from steps1.js via `App.FIG`, `mols`, energy `mark`, `Ea`; `dG: true` shows the sign, never
    the word asked for). The validator checks the words.
  - **One idea per step:** `favor` (read exergonic or endergonic) and `dg` (ΔG = ΔH − TΔS) are two steps; `concerted` and
    `seqread` are two steps. Prerequisites on the intro screen (`PREREQS`). "Base" and "Hydride shift" in Vocabulary.
  - **Products first (zip v4, the teacher: Klein shows them):** every arrow-drawing exercise (`arrowBox`, quiz drawings included)
    shows reactants, an arrow and the step's products (`.product-fig`) before the arrows are drawn; `noProduct` turns it off
    only in Figure 6.31's step, whose row already shows every structure.
  - Teacher link `?step=quiz-C&all` shows every question of a pool.
- **Teacher's wording:** AP Chemistry trained. Never "spontaneous": ΔG < 0 is thermodynamically favorable, ΔG > 0 not
  thermodynamically favorable; ΔG kept; exergonic and endergonic used. No ΔH calculated, but "bond breaking is
  endothermic, bond making is exothermic" everywhere (energy ledger beside every animation). Kinetics left out except
  Eₐ as a hill and peaks/valleys: no rate equations, orders, rate constants, catalysts, Hammond. No reversible or
  irreversible arrows (Klein 6.12 was removed at the teacher's request). No "Lewis acid"/"Lewis base" and no hyperconjugation (not taught in the course): carbocation
  stability is alkyl groups being electron-donating, by induction. The validator bans all of those words and ⇌ in `src/`. Table 6.1 values only as bar heights, never added up.
- **One model:** `chem.js` states (atoms with hidden H and lone pairs, bonds; charges computed) and `apply()` moving one
  pair per arrow with Klein's rules (6.10); `classify()` names a step from the bonds that change. `scenes.js` writes each
  step once (Klein's drawing, coordinates, arrows); the product is what the arrows make, checked against SMILES and
  Klein's pattern by the validator. Chains (`f623`, `f631`, `ester`) start each step where the last ended. Every drawn
  bond, before and after each step, must be 0.7 to 1.35 bond lengths (a ring an arrow closes is redrawn as a ring).
  Klein's Figure 6.31 is drawn inside the `sequence` step so students never need the textbook; animations always start
  from the arrows and play by themselves after a right answer.
- **Arrows:** the SN1/SN2 tap, drag or Tab/Enter tool, judged by `judge.js` by what each arrow does with its pair (order and
  equivalent heads don't matter); Klein's reasons computed from the model; wrong-but-legal arrows show what they make;
  Show me after three misses. A right drawing plays (`Render.Player`), fills the energy ledger, then a word-tile sentence
  (`SAY` in `steps2.js`).
- **Animation beats (`Render.BEATS`), clean cuts, never opacity fades:** arrows still; electrons ride the arrows with a
  trail (breaking bond dashed, forming bond drawn out dashed from the source atom); LAND (new bonds, lone pairs and charges
  in the arrow colour, old ones gone, arrows gone); atoms glide; settle. Before LAND the frame is laid out as the reactants,
  after it as the products (`layoutP`), so lone pairs and charges never hop. The Part 1 pictures use the same beats.
- **Files:** `chem.js`, `scenes.js`, `judge.js`, `render.js`, `arrows.js`, `energy.js`, `picker.js`, `quiz.js`, `scorm.js`,
  `app.js`, `steps1.js` (Parts 1-2), `steps2.js` (Parts 3-4).

## addition-reactions unit (Klein chapter 8; six modules, modules 1 (zip v3, SCHEMA 1), 2 (zip v4, SCHEMA 2), 3 (zip v5, SCHEMA 3), 4 (zip v3, SCHEMA 2), 5 (zip v3, SCHEMA 1) and 6 (zip v3, SCHEMA 1) built: the unit is complete)

- **The plan** is `organic-chemistry/addition-reactions/PLAN.md` (approved with the teacher's answers at its top; they win).
  Six packages: 1 alkenes and addition (8.1 to 8.4), 2 through a carbocation (8.5, 8.6), 3 through a bridge (8.10, 8.7,
  8.11), 4 in one step (8.8, 8.9, 8.12, 8.13), 5 predicting products and synthesis (8.14, 8.15), 6 a mixed test review of
  chapters 7 and 8 (counted). Modules 1 (`alkenes-addition-scorm/`), 2 (`carbocation-additions-scorm/`), 3
  (`bridged-additions-scorm/`), 4 (`onestep-additions-scorm/`), 5 (`synthesis-additions-scorm/`) and 6 (`review-additions-scorm/`) are built.
- **The teacher's organizing idea: carbocation, bridge or one step.** Modules follow the intermediate, not Klein's section
  order; `chart.js` draws the three-path chart (a drawer on every step, filled to the current module) and the builder asks
  the path first. HBr with peroxides is the one exception (no carbocation, anti-Markovnikov, radicals left to chapter 10).
- **Teacher's answers (Dec 2026):** arrows are graded once students have made their predictions (graded drawings in the
  checkpoints, first Check counts); catalysts and ⇌ are in this time; no tosylates; the review module counts; hydroboration
  is explained by B and H electronegativity, with sterics too, and Klein's oxidation mechanism is out of scope. The Past AP
  Chem MCQs folder is for AP questions only.
- **The teacher's notes on module 2 (Dec 2026), for every module:** no chapter, section or numbered mechanism in student
  text (name earlier ideas by topic; the validator checks the strings); "racemic mixture" is a new module 2 word; every
  compound named in a prediction, warm-up card or question is drawn beside it (the validator fails otherwise); nothing
  flips: derived molecules are drawn in the alkene's frame with `Layout.layout(m, { ref })`, which pins shared atoms and
  places only new ones (`pinTo`, falling back to a turn by 30° steps), and `play.js` pins each played piece the same way.
  Zip v3: a worked builder problem starts from the alkene and shows one decision at a time (see the builder below); numbered
  chips put the number in a badge (`chipRow(..., numbered)`); lettered carbons are large badges (`Draw.mol` `letters`), the same
  badge in the shift buttons; the empty p orbital is exaggerated on purpose.
- **One code base:** every file in `src/js` except `config.js`, `pkg.js`, `steps.js` and `quiz.js`, and the four tools, are
  identical across the unit's packages; each validator fails if one differs. Copy a fix to every package.
- **The model (`add.js`):** from an alkene SMILES (`alkenes.js`, textbook names checked) and a reagent key: the path, the
  carbon that takes the H (the more substituted carbocation; a tie is flagged and kept out), the shift (`React.bestShift`
  from the SN1/SN2 activity), the product and every stereoisomer (`isomers`), `same()` and `sameSet()` comparing compounds
  by graph isomorphism with CIP labels (meso pairs match). `amech.js` builds Klein's mechanism scenes; `play.js` now lets a π
  bond attack an atom through the scene's `via` end. The validator checks 21 of Klein's examples and plays every mechanism.
- **Vocabulary (the teacher's emphasis):** `words.js` holds the unit's words (meaning, word parts, example and non-example
  drawn from the model, Klein's sentence, the module that teaches it). Each module word has a card in its steps
  (`U.wordCard`), a say-it-back sentence (`U.sayBack`), a vocabulary question in every checkpoint core, and at least four
  more uses (the validator counts). Results show the cards of the words in missed questions.
- **The builder (`builder.js`):** the student follows the path (which path, which carbon takes the H, any shift from a
  lettered carbon, then wedge, dash or in the page and + enantiomer); Check names the slip. Worked, faded, then alone in
  lessons; graded builds in checkpoints. Worked and faded (`worked: 'all'` or a count, capped so a faded problem always leaves at least the last decision to the
  student: OsO₄ and Br₂ have only two) never fill answers in ahead: each worked
  decision is its question with Show this step, which fills it in, moves the drawing on and writes the reason (`reason()`, from
  the model) under it; a fully worked problem has no Check. Wrong choices in checkpoints are named errors (regiochemistry reversed, a shift
  missed or invented, the enantiomer missing, an enantiomer added to one product, the wrong reagent).
- **Module 1:** 12 steps in 2 parts; 8 graded (4 + 4) from 29; ten words (addition reaction, the six names, vinylic carbon,
  degree of substitution, intermediate). Core groups: naming, substitution, a name decoded or a picture named, vocabulary
  (checkpoint 1); why temperature decides, conditions, a graded arrow drawing of HBr's first step, vocabulary (checkpoint 2).
  Shared code added for it: `Add.across`/`Add.ADDS`/`Add.addsOf` (two groups added by name; every new atom a real atom so a
  drawing rings it; `implicitH` for plain drawings), figures `across` (`reverse`, `only`) and `eqx`, `hot: 'attached'`,
  `Viz.sigmaPi`, `addition`, `bondBars`, `gBars` (`bare`), `temperature`, diols in `name.js`, a lettered or ringed label in
  `draw.js`, the chart's pictures for every column, and `layout.js` writing only a plain alkyl group as shorthand (a diol broke
  it). A "what adds" picture must name its product and make no chirality centre (it shows no configuration; the validator
  checks), so the names are decoded on ethylene and pictured on 2,3-dimethylbut-2-ene. Five-membered rings are not named by
  `name.js` (1-methylcyclopentene comes out wrong): keep them out until it is extended. The naming widget (`namer` in module 1's
  `steps.js`) reads `Name.name` and `Name.numbers`. SCORM ids `ALKADD_*`, save key `addition-m1-alkenes-state`.
  Zip v2 (the teacher): a word card's example and non-example stack when the card is narrow (they spilled out below full
  screen); `tools/layout.js` fails when anything sticks out of a card or panel; the temperature step's pictures are larger,
  the equilibrium's molecules at one scale (`sameScale`).
- **Module 2:** 15 steps in 2 parts; 9 graded (4 + 5) from 35; eight words; core groups (one of each list at random): a why question, a
  vocabulary question and a graded drawing in checkpoint 1; a graded build, a graded drawing, a why and a vocabulary
  question in checkpoint 2. No lesson reaction (`PKG.LESSON`) is ever asked. SCORM ids `ADDCATION_*`, save key
  `addition-m2-carbocation-state`.
- **Module 3 (through a bridge):** 14 steps in 2 parts; 9 graded (4 + 5) from 34; ten words (bridge, induced dipole, bromonium
  ion, anti addition, bromohydrin, mercurinium ion, oxymercuration-demercuration, peroxy acid, epoxide, protonated epoxide);
  core groups as in module 2. SCORM ids `BRIDGEADD_*`, save key `addition-m3-bridge-state`, builder paths cation, bridge, radical.
  **The bridge model:** reagents `Br2`, `Cl2`, `Br2H2O`, `Cl2H2O`, `HgOAc`, `RCO3H` (`bridge`, `bx` on the less substituted
  carbon, `ny` the nucleophile's group on the more substituted one, `anti`); `Add.bridged` draws the bridge (or the neutral
  epoxide), `Add.bridgeProduct` sets the anti configuration on the alkene's own drawing (`parityAt`), `Add.syn` gives the syn
  product as a wrong answer; `analyse` gives `outcome` one, racemic or meso. `AMech.chain` hands bridges to `bridgeChain`:
  formation (three arrows) for Br₂ and Cl₂, epoxide protonation for RCO₃H, the opening, then a proton transfer when water
  opens it. **Plan changes (tell the teacher):** the arrows making the mercurinium ion and the epoxide are shown as still
  pictures, not drawn (the opening and proton transfers are drawn); cyclohexene replaces cyclopentene (`name.js` misnames
  five-membered rings) and the 3D scenes use but-2-ene (`Build3D` does not build rings). `Viz.opening` builds the anti product in
  3D with the nucleophile and bridge atom anti (Build3D `up`/`anti`) and plays the bridge opening backwards from it (`other`
  attacks the other carbon); `Viz.polarize` and `Viz.crowd` are drawn SVG. The word id for back-side attack is `backAttack`
  (the validator bans "backside" anywhere in `src/`).
  **The teacher's notes on zip v1 (Dec 2026), built into zip v2:** **no meso compounds** in anything students answer (not
  taught this year): `config.js` `meso: false` makes the validator fail on a lesson, step or question reaction whose outcome
  is meso, an open-chain syn product drawn as a choice that is meso (a ring's cis product stays), or "meso" in student text;
  the `meso` word is gone from `words.js`; step 6 is now `either` (the bridge of (Z)-but-2-ene opened at C2 or C3: the two
  enantiomers). Keep meso out of modules 4 to 6 too (OsO₄ on a cis alkene, syn additions to trans alkenes). **Bridge
  drawings:** `AMech.bridgeFrame` turns the mechanism frame over when the bridge would sit below the C=C (`mirrorY`), so the
  bridge is on top, X₂ and H₃O⁺ come from above and the nucleophile waits at `backSpot` (the open spot behind the bond that
  breaks, never beside the bridge atom); `layout.js` `pinTo` puts a bridge across a ring bond outside the ring, keeps a re-placed
  heavy atom on the side it came from (`ref`), moves a group on a bridged carbon that points the bridge's way (its bond would
  cross the bridge; the teacher's note on 1-ethylcyclohexene's protonated epoxide), and re-places a branch left squeezed (under 75°) in an opened bridge's corner,
  so the opened product keeps the alkene's frame and anti shows as wedge and dash. The deprotonation after a water opening is
  laid out from the bridge and the water's spot, as the played opening is.
  **Zip v3 (Dec 2026):** checkpoint 2's `b-product-oxy` drew the product its graded build `b-build-oxy` asks for (both
  4-methylpent-1-ene with Hg(OAc)₂); it now asks about hept-1-ene. Every validator in the unit fails when a question draws the
  product of a graded build in its own checkpoint. **Zip v4:** the partly worked Br₂ build had both its decisions worked; the
  builder's cap now leaves the faces to the student.
- **Module 4 (in one step):** 14 steps in 2 parts; 9 graded (4 + 5) from 25; six words (syn addition, hydroboration-oxidation,
  catalytic hydrogenation, heterogeneous catalyst, syn dihydroxylation, ozonolysis) and `concerted` added as a module 0 word;
  core groups as in module 2 (checkpoint 1's drawing is hydroboration's two arrows). SCORM ids `ONESTEPADD_*`, save key
  `addition-m4-onestep-state`, builder paths cation, bridge, onestep, radical. **The model:** reagents `BH3`, `H2`, `OsO4`,
  `KMnO4` (syn: `gl` on the less substituted carbon, `gm` on the other, both on one face, `Add.synProduct`) and `O3` (`cleave`:
  `Add.ozonolysis` gives the pieces, each with `back`, its atoms' places in the alkene, so `U.piecesCard` draws them in the
  alkene's frame; a symmetric alkene's name is "two molecules of ..."). `AMech.hydroboration` is one scene of two arrows (π to
  B through the less substituted carbon, a B–H pair with its H to the other, `via` so `play.js` moves the H); `AMech.oxidize`
  turns the alkylborane's B into OH in place (shown, not drawn; Klein's oxidation mechanism is out of scope). The validator plays
  every hydroboration and checks the oxidized product, syn included, and 29 of Klein's examples. **Teacher's choices kept:** no
  meso (1-methylcyclohexene's syn diol beside its anti diol replaces OsO₄ on (Z)-but-2-ene; the plan's "Meso, not a pair" step is
  dropped); hydroboration by B and H electronegativity (H 2.1, B 2.0), with sterics; the osmate ester and the ozonide shown, not
  drawn. **Ozonolysis step:** click a carbon of the C=C to cut it, the cut pieces drawn with their ends marked, then the pieces
  with an O on each and each new C=O lettered beside its O (badges never overlap: `draw.js` turns a second badge away from the
  first), aldehyde or ketone for each. **Dienes (zip v2, SCHEMA 2; the teacher: a desirable difficulty, especially a cyclic diene):**
  O₃ cuts every C=C (`cc()` and `piecesAfter()` in `steps.js`: each cut redraws the pieces in the alkene's frame, a diene's second
  C=C must be found and cut, a repeat cut is named; the C=O are lettered a to d); `name.js` names dienes (buta-1,3-diene,
  cyclohexa-1,3-diene, 1-methylcyclohexa-1,4-diene) and `Add.analyse` writes "two molecules of methanal and 2-oxopropanal".
  Lesson: isoprene and 1-methylcyclohexa-1,4-diene (ozone), cyclohexa-1,3-diene (work backwards); checkpoint 2:
  `b-product-diene` (1-methylcyclohexa-1,3-diene). Six diene ids in `alkenes.js` (`iso`, `hex15`, `chd13`, `chd14`, `mchd13`,
  `mchd14`): never give one to a reagent other than O₃ (`Add.alkene` takes the first C=C). **Step kinds:** `syn`, `boron`, `hbmech`, `oxidation` (predict, then three builds),
  `water3` (BH₃, Hg(OAc)₂ and H₃O⁺ on one alkene, then six cards: `p` reagents to product, `r` product to reagents; the
  validator checks an `r` card's alcohol comes from its reagents only), `hydrogenation` (slider, then a sort), `osmium`, `ozone`,
  `backwards` (the validator checks each card's alkene is the only one giving its pieces), `predict`. Questions may carry
  `check: { outcomeOf: [alk, key, 'one' | 'racemic'] }` and `check: { backwards: alk }`.
- **Module 5 (predicting products and synthesis):** 12 steps in 2 parts; 10 graded (5 + 5) from 23; two words (synthesis,
  retrosynthesis) and `zaitsev`, `hofmann` added as module 0 words. SCORM ids `SYNTHADD_*`, save key `addition-m5-synthesis-state`.
  **The synthesis model:** `Add.route(m, keys)` applies reagents in turn: an addition key through `analyse`, `NaOEt` or `tBuOK`
  (`Add.ELIM`) through React's `predict` on the alkyl bromide, keeping the major product (Zaitsev, Hofmann, or SN2 with NaOEt at a
  1° carbon, which ends the route with `ok: false` and a `why`). `PKG.ROUTES` lists every synthesis the lesson works; the
  validator fails on a route that does not work, ends meso, makes an unnamed compound, or is asked in a checkpoint, and checks
  `check: { route: [start, [keys per choice]] }` (choice 0 makes its target, no other does). Figures `{ route: [start, keys],
  show }` (start → ? → target, or every reagent and intermediate) and `{ retro: [start, keys] }` (target ⇒ ... ⇒ start, the CSS
  open arrow). **Step kinds:** `reagentsort`, `kleinq` and `onestepsyn` (Klein's three questions from `kleinQs()`, asked by
  `askChain()`: one question at a time, worked ones behind Show this step with their reasons), `predict` (the builder),
  `aorse` (addition, SN2, SN1, E2, E1 from React), `twostep` (`offer` reagents per arrow, `choose` asks one step or two first;
  each right reagent draws what it makes, each addition product in its alkene's frame, then the retrosynthesis). The builder
  cannot draw a chirality centre at the carbon that gains the H in HBr with peroxides (2-methylbut-1-ene): keep such problems out
  of builds. **Plan changes (tell the teacher):** the E2 and the addition of a synthesis are drawn, not played; the chart is a
  card sort with buttons; no drawn table of useful reagents on the results page; seven builds, not eight (no ozonolysis on the
  builder); no meso product. **Zip v2 (the teacher):** no blocked practice: the chart's cards and the sort's reactions are
  shuffled per student (`U.shuffle` seeded by the step id); no ambiguous targets ("the end" could be C1=C2 or C3=C4): every
  synthesis prediction or question names its target and draws the start and the target.
- **Module 6 (mixed test review, counted):** 2 steps (the review, the results); 30 graded a run from a pool of 64 in nine strands
  (`quota`: c7prod 6, c7why 4, add 5, path 3, stereo 3, ozone 2, synth 3, why 2, words 2; the core, one graded build and one
  graded arrow drawing, counts inside its strand). SCORM ids `REVIEWADD_*`, save key `addition-m6-review-state`. **The shell's
  review mode** (shared `app.js`, used only when a checkpoint sets it): `reviewDraw()` fills each strand's quota at random and
  orders the run with no two neighbours of a strand (weighted by what each strand has left); `returns`/`maxReturns` put a missed
  question back `returns` later as an ungraded entry (`state.seq`, `'r:'` ids, `state.rv`), at most twice; `lock` closes the
  other choices for that many ms after a wrong answer; `strands` give the results' table by topic with where to go back to. The
  figure `{ react: [smiles, key, 'major' | mechanism | 'Zaitsev' | 'Hofmann'], mirror }` draws a substitution or elimination
  product from React (`U.reactPick`); `check: { react }` and `check: { path }` are validated; `Add.route` also takes the SN1/SN2
  activity's other reagents (NaCN) as a step, for wrong routes. The validator checks the quotas (a strand holds more than its quota
  so a retake gets a new draw). Every question fits 1366x520 (pairs of pictures and enantiomer pairs side by side in a checkpoint).
  **Zip v2 (the teacher, Dec 2026): a choice is drawn the way its question draws the molecule.** One molecule in a choice is full
  size (only a pair is shrunk, `:not(:only-of-type)`); every `smiles`, `react` or `alk` choice under a drawn stem is laid in the
  stem's frame (`Layout.overlay`: the largest set of atoms the two share, pinned; `wedgeTo` puts the wedge or dash on the group
  that took the leaving group's place, so (R)-2-bromobutane's nitrile keeps C1 in the page; a C≡N carbon is straight). Not across
  a ring and a chain, and not when the frame would draw a C=C cis that is trans. A whole-alkyl alcohol is never written t-Bu–OH in
  a frame. The validator fails on a one-molecule choice that cannot be pinned in its stem's frame (every checkpoint of the unit).

## buffer-beaker-demo (zip v1; the teacher's smartboard tool, no score)

- A beaker on the left, two sliders (HA and A⁻, 0 to 0.20 M) and buttons for 1 or 5 drops of HCl or NaOH on the right, a big pH meter
  the **pH vs drops** graph (the buffer's curve, pure water's curve and a dot for the beaker; "Show pure water" hides the water curve and meter line)
  and a **running data table** on the main screen (a row per drop, slider move or reset: action, pH after, change from the previous pH, [HA] and [A⁻]).
  Space is tight, so the drop buttons are compact and the pH strip is thin.
  No checkpoints; `scorm.js` only marks the SCO completed. Companion to `buffers-scorm/` (which keeps its checkpoints).
- **Teacher's choices:** the species are written **HA and A⁻** only (never HAc, Ac⁻, no ammonia pair). **Na⁺ and Cl⁻ are not drawn** and
  not mentioned (the model still counts them for the charge balance); the validator fails if the beaker draws them. The equation is only
  shown with the "Only for a buffer" warning, and says it does not apply when a member is missing.
- **Each drop plays:** the reacting particles pulse, the drop falls, H⁺ or OH⁻ travels to one, it flashes as it changes form (H₂O appears for
  NaOH); with nothing left to react, the H⁺ or OH⁻ stays free and the line under the beaker says the pH changes sharply.
- **One model** (`buffer.js`): `(ha, a, drops of HCl, drops of NaOH)`, real-valued, exact pH from a charge balance; one particle or drop is
  0.010 M. The validator checks every beaker state and that one more step of A⁻ (for HCl) or of HA (for NaOH) never gives a larger pH change while the member lasts.
  An earlier "Same drops, stronger buffer" bar chart was removed at the teacher's request (confusing).
- **Layout:** the whole demo fits at 1280x720 and up (`tools/layout.js`); a shorter window scrolls the right column. Large type and targets.
- **Files:** `buffer.js`, `beaker.js`, `charts.js`, `app.js`, `scorm.js`, `util.js`.

## buffers-scorm, "Buffer Solution Visualization" (zip v1, SCHEMA 1; first draft, to be flushed out with the teacher)

- **Key objective:** a buffer has a particle ready for added acid (the base member) and one ready for added base (the acid member);
  added H⁺ or OH⁻ is used up, the ratio changes little, so the pH changes little. Not about making a buffer.
- 18 steps in 5 parts; 20 graded questions (4+4+4+4+4) from a pool of 40. The pair table and particle key sit beside every checkpoint;
  the equation warning sits beside 4 and 5.
- **The equation rule (teacher's):** pH = pKa + log([base member] / [acid member]) is only for a buffer with appreciable amounts of BOTH
  members. It always appears with that warning (the validator checks the ratio, "does it work" and use steps). Weak acid alone, conjugate
  base alone and strong acid are taught as "does not work". "Appreciable" means neither member under a tenth of the other.
- **Pairs:** acetic acid / acetate (pKa 4.74, Na⁺ spectator) and NH₄⁺ / NH₃ (pKa 9.26, Cl⁻ spectator). HF is left out on purpose (its Ka
  makes the equation poor after a few additions). One particle is 0.010 M; the buffer is 10 + 10; added strong acid or base is in the same
  units, dilution ignored. Free H⁺ is not drawn in a working buffer (counts keep charge balanced).
- **One model** (`buffer.js`): a flask is (pair, acid member, base member, strong acid or base added); the exact pH from a charge balance,
  particle counts, curves, reactions and every checkpoint answer come from it. `quiz.js` `fact` entries: `pH`, `waterpH`, `count`,
  `counts`, `hh`. Where a buffer stops (10 particles of acid or base) is taught in the range steps.
- **Files:** `buffer.js`, `flask.js` (particles, flashes when a particle changes form), `phcurve.js`, `steps.js` (lesson steps),
  `app.js` (order, saving, checkpoint screen), `quiz.js`, `picker.js`, `scorm.js`.
- Teacher links: `?step=<id or number>` and `?step=quiz-D&all`. Walkthrough harness: the fake LMS reads and writes sessionStorage on every call.

## titration-curves-scorm (zip v1, SCHEMA 1)

- **Key objective:** the equivalence point is where moles of base equal moles of acid; its pH is set by the ions left.
  Na⁺ and Cl⁻ do not react with water (pH 7); a weak acid's conjugate base does and makes OH⁻ (pH above 7).
- 15 steps in 5 parts; 20 graded questions (4+4+4+4+4) from a pool of 54. A Ka and pKa table plus the particle key sit beside
  every checkpoint (qualitative: nobody calculates a pH). Checkpoint 5 is the review with a different weak acid.
- **Teacher's choices:** HF is the weak acid because its anion F⁻ is simple (acetic acid, drawn HAc and Ac⁻, only in the
  review). "Half-equivalence point". Water is not drawn. 24 acid units per diagram; a weak acid is drawn with a true ratio
  (2 of 24 HF ionized; none for acetic acid, and a note says why). Left out: pH, pKa and Ka calculations, ICE tables,
  Henderson-Hasselbalch, buffer capacity, indicators, polyprotic acids, weak base titrations.
- **Five points** (NaOH units of 25/24 mL): start 0, half-equivalence 12, before equivalence 18, equivalence 24, after 30. Each
  walk asks what is in the flask (the diagram then changes) and what decides the pH (the pH and a numbered dot appear).
- **One model** (`titration.js`): the exact pH from a charge balance, whole-particle counts (the validator checks the charge
  balance at every slider position), what decides the pH, the pairs to sort. The diagram, curve, predictions and every
  checkpoint answer come from it; `fact` entries in `quiz.js` tie answers to it.
- **Files:** `titration.js`, `particles.js` (flask, fixed place for every particle), `curve.js` (pH curve, numbered points, marker
  you click, drag or arrow-key), `picker.js` (shared), `quiz.js`, `app.js`.
- Teacher links: `?step=<id or number>` and `?step=quiz-C&all` (every question of a pool). Walkthrough harness: the fake LMS
  reads and writes sessionStorage on every call, as in the VSEPR and IMF packages.

## properties-of-liquids-scorm (zip v2, SCHEMA 2)

- Part 6 of `intermolecular-forces-liquids-scorm/` on its own: the same 4 `props` steps, `bench.js` and checkpoint E
  (8 from 19, core 3), with parts 1 to 5, the heating stage, clouds, picker and explore mode removed. Its own SCORM ids
  (`POL_*`), save key (`properties-of-liquids-state`) and zip. `SUBSTANCES` holds only the eight liquids.
  A fix to part 6 in either package usually belongs in the other.

## empirical-formula-mgo-scorm (zip v1, SCHEMA 1; the teacher's pre-lab, no score)

- **Key objective:** practice the setup and the calculations of the magnesium oxide lab; magnesium also makes Mg₃N₂ with the nitrogen of the
  air, and a few drops of water (Mg₃N₂ + 6 H₂O → 3 Mg(OH)₂ + 2 NH₃, then heat: Mg(OH)₂ → MgO + H₂O) fix it. "Nitride", never "nitrate".
- **Data and calculations are on paper** (`lab-sheet/`, built by `build_sheet.py`, student and teacher edition 2 pages each, the teacher's limit). The sim has no tables,
  typed answers or score; `scorm.js` only marks it completed at the last step; `suspend_data` holds the seed. Random masses per student
  (crucible + lid 25 to 35 g, Mg 0.1 to 0.2 g, scatter within 1%); the class's roundings (Mg 24.3, O 16.0, 6.02 × 10²³) on the sheet.
- **Bench (`scene.js`):** 2D SVG from the approved sketch (`design/`). The ring stand and clay triangle are already set up; drag the burner and the crucible,
  or click a tile and then the place; bench pieces (crucible, Mg, lid, DI bottle) can be dragged directly and the drag shows the piece, not a label. No goggles, scissors or tongs.
  Flame height is set by turning the bottom of the burner (a slider); the end of the scale is the perfect height (tip just touches the crucible's bottom, never inside it); the Mg does not ignite below it.
  The lid is placed automatically with a crack (the "what if" buttons were removed at the teacher's request). A big bold summary of the current job sits top left of the bench
  (`goalText()` in `app.js`); a finished step moves on by itself after a pause (`AUTO`; the water step stays manual because the drop count is the student's), and Next stays as a fallback.
- **Water step:** drag the lid onto the ceramic pad, then the DI bottle above the open crucible, then press Add 1 drop. One drop converts one of six nitride Mg
  (the magnifier above the balance, `lens.js`, also shows O₂ and N₂ flying in and joining Mg during the burn, and Mg(OH)₂ turning to MgO on reheating); NH₃ gas is drawn rising (the smell is only in the real lab).
  `data.js` gives the product mass from the drops, so skipping the water gives an O : Mg ratio near 0.93.
- **Files:** `data.js`, `scene.js`, `lens.js`, `app.js`, `picker.js`, `scorm.js`, `util.js`. Walkthrough, layout and validator in `tools/`.

## hydrate-lab-scorm (zip v1, SCHEMA 1; the teacher's pre-lab, no score)

- **Key objective:** practice the setup and the calculations of the hydrate lab: heat a hydrate to constant mass, water lost by mass, moles, the water : salt ratio, the formula
  and name (Greek prefix). Sister of `empirical-formula-mgo-scorm/` (same bench graphics, same paper-sheet approach, copied code: a fix to shared pieces such as `picker.js`,
  the heat model and the scene drawing usually belongs in both). The other `hydrate-formula-scorm/` is the graded four-step tutorial, a different activity.
- **Data and calculations are on paper** (`lab-sheet/`, built by `build_sheet.py`, student 2 pages, teacher edition 3). The sim has no tables, typed answers or score; `scorm.js`
  only marks it completed at the last step; `suspend_data` holds the seed. Class roundings: Cu 63.5, S 32.1, O 16.0, H 1.0 (CuSO₄ 159.6, H₂O 18.0).
- **Open balance and weigh boat** (no glass doors). The student shakes out the solid: drag the weigh boat onto the balance, drag the bottle of hydrate (mouth down, labelled
  CuSO₄·xH₂O so the student finds x) above the boat, **click the bottle** (or the button) to shake out 0.10 to 0.32 g at a time as blue crystals that fall and heap up; about 2 g
  (at least 1.5 g, at most 3 g). Pour the boat into the crucible (a few mg stay behind), mass it, set it in the triangle (the burner is pre-placed).
- **Heat, cool, mass, repeat until constant mass** (two masses in a row within 0.01 g): at least 3 heatings, at most 5 (usually 3, sometimes 4); the sim says when the mass is
  constant and never says water is left (the teacher's choice). A **running data table** (right column, under Back and Next) lists each reading as it is taken. The flame must touch the crucible's bottom (end of the scale). Water leaves the crucible as H₂O gas wisps; the crucible reddens; the magnifier shows 15 small CuSO₄ units
  (first heating only: later it would read as "all the water is gone") with 83 small waters scattered among them, deliberately not a countable ratio (the teacher: the diagram need not show the right ratio), leaving one by one as the crystals go from blue to white.
- **Real data (`data.js`):** the water : CuSO₄ ratio from a student's own readings is always 0.10 to 0.15 from 5 (above or below), never exact; heating removes about 80 to 88%
  of the water, then about 93 to 97%, and so on; masses never rise between heatings; the validator checks 2000 runs (heatings, ratio error, monotone masses, constant at the end).
- **Files:** `data.js` (`Lab.make`, `Lab.run`), `scene.js` (bench, boat, bottle, crystals), `lens.js` (the lattice), `app.js`, `picker.js`, `scorm.js`, `util.js`. Teacher links:
  `?seed=<n>`, `?step=<n>` and `?step=<n>&k=<heating>`. Walkthrough, layout and validator in `tools/`.

## ap-chemistry-prep (a materials folder, not a package; version 0.1, for the teacher's review)

- **What it is:** the plan for the spring program that prepares freshmen to take AP Chemistry as sophomores (early February to an entrance exam in the second half of
  April, mostly self-paced): four units (nomenclature, moles, reactions, stoichiometry), a 12-week schedule, an entrance exam blueprint, a Schoology course map, a numbered
  `schoology-upload/` folder of the zips and handouts to upload, and verified links (videos, OpenStax Chemistry 2e pages, PhET sims). It is not on the index page.
- **One source, generated documents:** `sims.json` (every package used, with its source zip, minutes and grading), `resources.json` (the links) and `plan.json`
  (units, topics, targets) feed `build.py`, which writes `RESOURCES.md`, `SCHOOLOGY-COURSE-MAP.md`, the inventory tables inside `SIMULATIONS.md`,
  `upload-manifest.csv` and `schoology-upload/`. Hand-written: `README.md`, `SCHEDULE.md`, `ENTRANCE-EXAM.md` and the gap text in `SIMULATIONS.md`.
  `make-docx.sh` (pandoc) builds `AP-Prep-Outline.docx`. `build.py` also writes `apprep-data.json` (units, schedule, resources, sims), which `tools/build_index.py` inlines into the root index as the **AP Prep** tab (`tools/apprep.js`, `tools/apprep.css`): Outline, Schedule, and Test simulations (preview at Chromebook size, mark Works or Needs fixing, notes kept in the browser, copy or download a report). **After any change to the prep folder run `build.py`, then `python3 tools/build_index.py`.** **After rebuilding any zip used there, run `python3 ap-chemistry-prep/build.py`** so `schoology-upload/` holds the newest one.
- **`OUTLINE.md` is written only by `build.py --outline`** (a rebuild must not change the outline people are reading; it and `AP-Prep-Outline.docx` still list the two BCA packages, the polyatomic ion drill and the equation writing sim as not built, as of 30 Dec 2026).
  **`OUTLINE-PROPOSED.md`** (from `proposal.json`, only what differs from `plan.json`) is the teacher's proposed schedule, naming 2 weeks, moles 3, reactions 2, stoichiometry 3, with the topics cut to what AP needs (the teacher, 29 and 30 Dec 2026: the honors reaction types, the activity series,
  the solubility rules and Predicting Products are out, not even optional; its "What AP needs" table was checked against the course description and the released free-response papers). It is not the plan: never link it, and never move its weeks into
  `plan.json`, `SCHEDULE.md`, the course map or the index page until the teacher says so.
- **`course-lengths/`** (the teacher asked, 30 Dec 2026): 8, 9, 10, 11 and 12 week plans and a page comparing them, for discussion, one page each (Markdown, Word, PDF). `build_plans.py` writes them from `plans.json`, `proposal.json` and `sims.json`
  and stops if a core simulation is missing or out of order. Not the plan either: never link it or move its weeks into `plan.json` until the teacher chooses a length.
- **Teacher's course details used:** stoichiometry uses **BCA tables** for limiting reactants (no online source matches; the two `chemistry/stoichiometry/` packages, both core in Unit 4); nomenclature covers ionic, transition metals,
  polyatomic ions, covalent and acids; moles are atoms, particles, liters at STP and grams; reactions are writing, predicting, types, solubility rules and the activity series.
  Net ionic equations, empirical and molecular formulas, hydrates, molarity and the virtual labs are **stretch** only.
- **The one package that lives here:** `naming-prep-scorm/` (zips v3, SCHEMA 2), "Naming in 20 Minutes": Part 1 ionic, Roman numerals and covalent; Part 2 acids, then all four
  mixed. One source, two zips (`part.js` says which part; on the web `src/part-2.html` opens Part 2). Made for students who have not watched the videos, so each rule is taught by a
  worked example at first use. Teacher's decisions: main group charges are never listed or stated, they are read from the group on the periodic table; it sends a score (full credit
  first time, half after a retry, none if the answer is shown); no typing; Sn and Pb take a Roman numeral, Ag and Zn never do; no Hg 1+; no (aq). It is what Unit 1 assigns; the three
  30-minute honors naming sims are **extra practice** (tier `extra` in `sims.json`; the teacher, 29 Dec 2026).
- **Entrance exam, decided (29 Dec 2026):** the polyatomic ion list, 6.02 × 10²³ and 22.4 L/mol are provided, 70% or above places a student, no retakes; February 1 start and the week of April 19, tentative.
- **The checkpoint and exam questions and their keys are never committed** (the repository is public): the teacher gets them as Word and PDF files, 24 multiple choice and 3 short problems a unit (1 to 12 checkpoint, 13 to 18 exam, 19 to 24 make-up, same skills in the
  same order). All four units are drafted (compounds a freshman would know, the teacher: S₄N₂ and P₄S₃ were too unfamiliar).
  **Unit 3 is writing and balancing equations and particle pictures, products always given; no honors reaction types, activity series or solubility rules** (the teacher, 30 Dec 2026: what AP does not ask
  is not in the prep, not even as optional; AP's own types, acid-base, redox and precipitation, are left to AP). Check any new topic or question against the course description and the released papers first. `ENTRANCE-EXAM.md` holds only the blueprint and public samples. The one-page ion list students get is `chemistry/nomenclature/reference-sheet/` (`python3 build.py`, from `ions.js`).
- **Gaps (simulations not built yet):** G5 predicting synthesis, decomposition and combustion products (last; not in the proposal). **G2 mole ratios is built but not in the course:** the teacher said replace nothing yet, so
  Stoichiometry Conversion Practice stays assigned, and `plan.json` and `proposal.json` still list G2, until the teacher says so
  (G1 BCA tables, G3 polyatomic ion drill, G4 writing equations from words and G6 percent yield are built). The packages' zips are never edited here, only copied.
- Videos were checked by reading their titles and channels back from YouTube, not watched; the README of the folder lists the decisions waiting on the teacher.

## mole-conversions-scorm (zip v4, SCHEMA 2) and mole-conversions-molarity-scorm (zip v3, SCHEMA 2)

- **Key objective:** fluency with mole conversions by dimensional analysis (no story problems), in the style of the
  dimensional analysis mixed challenge (`to-merge/.../DimAnalysis-6-Mixed-Challenge/`, the teacher's): tap or drag an
  equality chip into the chain, left side on top, flip it, units strike through, Check, Hint, Show solution.
- **Two packages, one code base.** Every file in `src/js` (except `config.js`), `src/css` and `tools/` is identical in
  both, and each validator fails if they differ: make a fix in one and copy it to the other. `config.js` holds
  `molarity`, the save key and the minutes; the page title, manifest (`MOLECONV_*`, `MOLECONVM_*`), README, answer key
  and zip are per package.
- **Basic:** 7 steps: the mole map (tap the four roads), four ungraded one-road warm-ups, the graded set of 12 (3 one-,
  5 two-, 4 three-step), results. **Molarity:** 8 steps (a fifth road and warm-up, mol/L) and 14 graded (4, 5, 4 and one
  four-step), 4 of them with a molarity and 2 of those in mL. Mixed order, never starting with more than one step.
- **Teacher's choices:** the molar-mass chip has a blank (`___ g X = 1 mol X`), typed **to the tenths place**; the ratio
  chip has a blank too (`1 mol SBr2 = ___ mol Br`, the teacher's moles-to-moles step). The on-screen periodic table shows
  masses to tenths; also accepted: full masses rounded at the end (CCl4 153.8 as well as 154.0) and a two-decimal table's
  tenths (Fe 55.9, Cu 63.6, Ar 40.0); the answer is checked against the typed molar mass. **Avogadro's number is
  6.02 × 10²³** (the class's rounding; the validator bans 6.022). All equalities exact (sig figs from the given only),
  except a molarity, which is always given with the volume's sig figs. A problem counts if right before Show solution
  (which asks to confirm); hints and re-checks are free.
- **1.5% tolerance (the teacher's choice; `Chem.TOL`):** students use different periodic tables, so an answer with the right
  sig figs counts if a value within 1.5% of the right one (from the typed or the class molar masses) rounds to it, and a
  molar mass to tenths counts within 1.5% of the class's. A zero in the tenths place need not be typed (71 is 71.0; the
  teacher: no frustration over a zero); only a real second decimal is told to round. Named slips are caught first, even inside 1.5%. `tools/tables.js`
  plays five tables (two decimals H 1.01, full H 1.008/Cl 35.45, class with H 1.008, whole numbers with Cl 35.5 or 35)
  through the judges; the validator fails if any answer is refused (1% was tried and refused H 1.01 and Mg 24, Cl 35).
- **Words:** "the mole map", never "Mole Town" (the teacher shares it with peers); "L of gas" (22.4 L, STP) and "L of
  solution" (mol/L), never "L at STP"; molarity written mol/L, its chip printed from the prompt
  (`1 L KCl solution = 0.350 mol KCl`); mL as on the class sheet (350. mL), 1000 mL = 1 L. Every prompt names the
  substance and gives its formula ("9.340 g of sulfur dibromide, SBr2"), as on the class's practice sheets; the chain
  and chips use formulas. Names: prefixes, Roman numerals only for Fe and Cu, "sodium hydrogen carbonate", American
  spelling; the validator names every compound again. Particles: atoms or molecules; ionic compounds are never counted
  in particles, so "formula unit" never appears.
- **The mole map (`map.js`):** L of gas above moles of A (L of solution beside it in the molarity version, slanted
  roads), particles left, mass right, ratio down to moles of B (an element counted in A). 22.4 L only for gases at STP
  (boiling points in the validator); solutions only for the 25 substances marked `aq`, at no more than `maxM`, half the
  real solubility (held in the validator). Units carry their substance: mol SBr2 never cancels mol Br.
- **Worked solutions in LaTeX:** `Chem.texChain` and `Chem.texMM` write them; `tex.js` turns that LaTeX subset into
  MathML for the browser to typeset (no library, no fonts; `\cancel` is a CSS stroke because Chrome has no MathML
  strike). Shown after a right answer, after Show solution and on the results page; `ANSWER_KEY.md` has `$$ ... $$` blocks.
  The validator renders every solution and checks two cancelled units per step.
- **One model:** `chem.js` reads formulas, rounds standard atomic weights (strings, exact) to tenths, lists accepted molar
  masses and likely slips (subscripts, brackets, atomic numbers, an element left out, a miscount), cancels units and judges
  every blank and answer. `problems.js` builds the set and warm-ups from a seed (`Gen.set`, `Gen.warm`; plans in
  `PLANS`); the validator checks 400 seeds against a direct mole calculation and the teacher's Moles formative quiz.
- **Layout:** a long chain wraps onto a second row; below 1300 px the mole map goes under the work. Pools hold at most 8.
- **Files:** `config.js`, `elements.js`, `substances.js`, `chem.js`, `problems.js`, `tex.js`, `map.js`, `ptable.js` (docked
  table), `work.js` (one problem, `Work.solutionHTML`), `scorm.js` (save key from config), `app.js`.

## empirical-molecular-formula-scorm, hydrate-formula-scorm and combustion-analysis-scorm (zip v4, SCHEMA 3)

- **Key objective:** fluency with the teacher's four steps, on screen in the teacher's words in every problem: **Percents to grams**
  (assume 100 g), **Grams to moles**, **Divide by small**, **Multiply if not whole**. The teacher's named hurdle is reading a
  decimal as a fraction. Three packages, one code base: `config.js` `mode` is `empirical`, `hydrate` or `combustion`.
- **One code base.** Every file in `src/js` (except `config.js`), `src/css` and `tools/` is identical in the three, and each validator
  fails if they differ (copy a fix to all three). `config.js` holds the mode, save key and minutes; the page title and h1, manifest
  (`EMPMOLFORMULA_*`, `HYDRATEFORMULA_*`, `COMBUSTANALYSIS_*`), `build.sh`, README and answer key are per package.
- **Steps:** a worked example (`four`: Fe2O3 from percents, CuSO4.5H2O from crucible data, C3H8 from CO2 and H2O) filled one column
  at a time with Show step; ungraded warm-ups; Part 2 "Multiply if not whole" (Name the fraction, 3 cards from different
  rows of the finder; Whole or not?; Multiply them all, where the whole numbers fill in once the multiplier is right; then a warm-up;
  the separate fraction finder step was removed and Name the fraction cut from 10 cards to 3, both the teacher's choice); for empirical and combustion a molecular-formula part (n = molar mass ÷ empirical formula mass);
  the graded set (8, 6, 6) and results. Hydrate opens with `heat` (heat CuSO4.5H2O to constant mass, predict first), combustion
  with `burn` (propane's atoms go into 3 CO2 and 4 H2O: × 1 C per CO2, × 2 H per H2O).
- **The work table (`work.js`):** a row per element (hydrate: anhydrous salt and water; combustion: C from CO2 and H from H2O), a
  column per step, each with its own Check; a step opens when the one before is right. Step 1 asks "percents or grams?" first
  (percents or grams given: the column fills itself once the choice is right, the teacher's choice; hydrate masses: subtract). Step 2 is a **dimensional analysis setup** (the teacher wants DA
  stressed in every honors activity): g X × (1 mol X / ___ g X) = ___ mol X, the molar mass the blank on the bottom, typed to tenths;
  combustion adds × (___ mol C / 1 mol CO₂), the mole ratio the blank on top, and the answer is mol C directly (no mol CO₂ box).
  Cancelling units are struck through; the setup wraps between factors when a formula is long (`.da-piece`). Step 3 taps the
  smallest, then quotients to 2 decimals. Step 4 is one multiplier for every
  row; once it is right the whole numbers fill in (the teacher: typing them is tedious). Step 5: molecular formula (empirical formula mass, n, the subscripts) or the hydrate's Greek prefix.
- **Teacher's choices:** the first Check of every step counts (score = steps right first / all steps; one interaction per step).
  In graded problems that button reads **Submit answer** (`.submit-answer`), and Step 1's percents-or-grams choice only selects
  (`selected`, `aria-pressed`) until it is submitted, in warm-ups too.
  Not an answer (told, check again): empty boxes, the right number rounded too far (moles under 3 significant figures, quotients under
  2 decimals, 3.99 for 4). Within 0.1 of a whole number rounds; otherwise halves, thirds, fourths and fifths only (`Chem.FRACS`), and
  the multiplier is the smallest that makes all whole. Hints free; Show me after two misses in a step. Combustion includes the
  molecular formula (the teacher asked). Hydrate names: salt name + mono to deca + hydrate.
- **Learning design (Nov 2026, the teacher chose these):** faded worked examples (warm-up `prefill`: 2 steps, then 1, then
  none; worked steps are `work.g[s] = 'w'`, shown "worked for you"); **Find the mistake** (`mistake` step in Part 2,
  `Gen.mistakes`/`Gen.worked`: two cards per package, pick the step then the reason); in graded problems the finder is
  behind a Show fraction finder button; `recall` (tap the four steps in order) just before the set. `LEARNING_REVIEW.md` per package.
- **Fraction finder (`finder.js`):** a ruler of the decimal part with rows for halves to fifths and shaded "round" ends, plus a chart.
  Interactive in the drills and warm-ups (tap a quotient, the fraction lights up); a reference only in graded problems.
- **One model:** `compounds.js` holds real compounds only (65 formulas, 29 hydrates, 26 hydrocarbons); `problems.js` computes every
  percent, gram, crucible reading and CO2/H2O mass from standard atomic weights, and keeps a problem only when its quotients sit within
  0.07 of a whole number or nearer their fraction than halfway to the next (`Gen.clean`) with the class's, full and whole-number tables.
  `chem.js` judges every box against the student's own earlier boxes (1.5% `TOL` for molar masses and moles, `QTOL` for quotients) and
  names the slips. `tools/tables.js` works 120 sets with six periodic tables; the validator fails on any refusal. Worked solutions are
  LaTeX (`Gen.solution`) typeset by `tex.js` (added `\to`, `\cdot`, `\div`, `\%`).
- **Files:** `config.js`, `util.js`, `elements.js`, `compounds.js`, `chem.js`, `problems.js`, `tex.js`, `ptable.js`, `finder.js`, `work.js`,
  `drills.js`, `scenes.js`, `scorm.js`, `app.js`. Walkthrough harness as in the VSEPR and IMF packages (the fake LMS reads and writes
  sessionStorage on every call); each run picks random problems and prints its seed, `SEED=n` replays one.

## balancing-particles-scorm (zip v8, SCHEMA 7), balancing-reaction-types-scorm (zip v5, SCHEMA 7) and the reactions unit

- **The unit is four packages** in `chemistry/reactions/`; `PLAN.md` there holds the approved plan, the teacher's answers
  and the reference (activity series, solubility rules; the corrected version is the data in package 3's `ions.js`).
  All four packages are built and merged (3 and 4 each have their own section below). All four use
  the same reference data and write water HOH.
- **Two packages, one code base.** Every file in `src/js` (except `config.js`), `src/css` and `tools/` is identical in
  both, and each validator fails if they differ: make a fix in one and copy it to the other. `config.js` holds
  `classify`, `hoh`, the save key and the minutes; the page title and h1, manifest (`BALPART_*`, `BALTYPES_*`), `build.sh`,
  README and answer key are per package. The walkthrough, layout test, validator and answer key all branch on the mode.
- **Package 2 (`classify: true`):** 10 steps in 5 parts: a recap (rust with a typed inventory, NaOH + H₂SO₄ as HOH), the
  six types (a card each beside the three rules; eight reactions to classify, shown without coefficients), two ungraded
  joint benches, then 4 questions and 10 reactions. **Balance and classify together** (the teacher: jointly, not one
  then the other): six type buttons on the workbench, a click only selects, and one Check judges the coefficients and
  the type; each reaction is worth 2 of the 27 items (`work.g`, `work.k`). A Check with no type chosen is not counted.
  Every set has all six types, easiest first, and **ends with the decomposition of nitroglycerin** (the teacher expects
  it); its coefficients are never shown earlier (the validator checks).
- **The types (`Chem.TYPES`, `Chem.classify`):** one product is a synthesis and one reactant a decomposition, whatever
  else is true; acid + base is a neutralization, not a double replacement; combustion only for a compound of C and H
  (or C, H, O) with O₂ making CO₂ and H₂O (so 2 Mg + O₂ is a synthesis). The validator checks every tag in
  `reactions.js` against `Chem.classify`; reactions that fit none cleanly are tagged `''` and stay out of package 2.
- **Water is HOH in every reaction of package 2** (Dec 2026, the teacher: written so in a neutralization alone, it named the type; `CONFIG.hoh`, `Chem.words` for fixed
  text). Packages 1, 3 and 4 are unchanged. Never let the way a formula is written, or an inventory row, depend on the type there.
- **"Why is it not a ...?" (package 2, the teacher):** `Gen.whyNot` asks about the competing type (`Gen.rivalOf`, wording in `WHYNOT`): after 3 sorted reactions and `both1`, ungraded, and
  after 3 of the 10 graded reactions (`p.why`, one a neutralization; `work.w`; 1 item each). A wrong choice is never a reason that would also be true and enough (the validator checks).
- **The counter fades (package 1, the teacher):** `Gen.fade(i)` and `Bench`'s `opts.fade`: graded equations 1 to 3 whole, 4 and 5 the reactants only, 6 and 7 only what to count,
  8 to 10 none (paper). Whole and marked again after a miss. The lesson, and package 2, keep the whole counter.
- **Second try and one worked example (the teacher, all four packages):** in `Steps.quiz` the first Submit counts
  (`a.ok`); a wrong choice is struck out with its own reason (`q.fbs`, one per wrong choice, checked by the validator) and
  the student goes on until it is right (`a.d`; `Steps.solved`). `Steps.worked` shows one problem a step at a time
  (`WORKED`): water, Cl₂ + KI, Al + CuCl₂, Pb(NO₃)₂ + KI. Students do the next one alone.
- **After a miss** the workbench gives a next move from the inventory (`Chem.nextMove`, all four packages): a question, never a
  coefficient; the validator checks it against the balanced equation. "Polyatomic ion" is defined beside every step that
  uses it (`POLY` in `app.js`). In package 2 the three rules and how to spot an acid, a base and an element on its own
  (`Steps.rulesPanel`) stay beside the sort and the practice, never in the graded part.
- **No lesson reaction is graded** (the teacher's rule, all four packages): `Gen.LESSON` in `problems.js` lists the conservation
  cards, type cards and sort; `Gen.SEEN` is kept out of the graded reactions and questions (nitroglycerin excepted). Each sort
  reaction is drawn after the answer, one particle of each substance (never nitroglycerin's coefficients).
- **Key objective:** every atom in the reactants box is in the products box (the law of conservation of mass); a
  coefficient changes how many particles, a subscript is never changed; keep an accurate inventory.
- **Package 1:** 13 steps in 6 parts; 16 graded items: 6 choice questions (Submit answer) and 10 equations (3 easy, 4
  medium, 3 hard from a pool of 54). Score = items right the first time / 16.
- **The inventory runs down the centre** (the teacher's paper method: count in the reactants | what is counted | count
  in the products, under the arrow, between the two boxes), updating with every coefficient. Rows are marked green or
  red live in the lesson; in the graded equations the counts are live but nothing is marked until the first Check, which
  is the one that counts.
- **Polyatomic ions (Part 4, the teacher's emphasis):** an ion is one row of the inventory only when it is in the
  reactants and in the products (`Chem.rows`, ions in `Chem.IONS`); the teacher's example Na₃PO₄ + Ca(C₂H₃O₂)₂ gives rows
  Na, PO₄, Ca, C₂H₃O₂. On one side only (P₄O₁₀ + H₂O → H₃PO₄) it is counted atom by atom. **A neutralization writes
  water as HOH** (the teacher: a hydroxide and a hydrogen), so OH stays together: NaOH + H₂SO₄ → Na₂SO₄ + HOH has rows
  Na, OH, H, SO₄, and the H row counts only the hydrogen "not in OH" (`Chem.isHOH`, type `N` only; `Chem.show` prints
  HOH). Every kept ion is outlined in colour in the boxes (`Particles.groups` finds its atoms; the validator checks as
  many are found as the inventory counts) and ringed in the same colour in its row. Steps with `typed` make the
  student type the starting inventory before the steppers open; steps with `ask` start with a prediction (answered on
  the click).
- **Teacher's choices:** no masses on screen. No picture-to-equation section (removed at the teacher's request; the
  workbench still tells doubled coefficients to reduce, and counts them as a miss). An empty box is not counted; Show me
  after three misses.
- **One model:** `chem.js` balances every equation by solving it (the validator balances each again by brute force) and
  writes the inventory (the validator checks every atom is in exactly one row, and that the rows all match exactly when
  the atoms are conserved). `reactions.js`: formula, name and particle tree (`O(H)(H)`) per substance, and reactions
  tagged with a type for package 2 (`''` where the six types do not fit) and `big` (butane, nitroglycerin: kept out of
  this package's graded set).
- **Particles (`particles.js`):** lettered circles coloured by element, sized from covalent radii (squeezed so H holds
  its letter), laid out from the tree and settled; `Particles.pair` draws the two boxes at one scale. To be reused by
  packages 2 and 3; package 4's ions need true ionic radii instead.
- **Files:** `config.js`, `util.js`, `chem.js`, `reactions.js`, `particles.js`, `problems.js` (`Gen.set`, `Gen.quiz`),
  `bench.js` (workbench, inventory, type picker, `Bench.picture`), `steps.js` (lesson steps, the six types, choice questions), `scorm.js`, `app.js`;
  `tools/load.js` loads them for the validator and answer key. Teacher links: `?step=<id or number>`,
  `?step=set&seed=<n>&problem=<1 to 10>`.

## predicting-products-scorm (zip v8, SCHEMA 7) and reference-sheet

- **Key objective:** from the reactants alone, decide whether a reaction happens, write the products from ion charges,
  balance. Only single replacement (activity series) and double replacement that makes a solid (solubility rules);
  "no reaction" is a real answer (3 of every 10 graded problems).
- **Say before and after on the series, never above or below** (it is in two columns on screen; the validator checks). A step
  `rules` just before the graded part asks six rules from memory with no tables; graded work passes `plain` to `Ref.panel`,
  which leaves out how to use the series.
- **Predictions are shuffled per student** (packages 3 and 4; `st.pick` is the choice's own number). The no-reaction question
  shows four beakers just poured (`q.pairs`, `Scene.still`); what happened is drawn only once a beaker is ruled out or it is over.
- **The student chooses the table (the teacher, Dec 2026):** `Ref.choose` starts with neither open in `sr2`, `dr2`, `pairs`, each graded question and each graded problem (`choose` in `Ladder`; kept in `work.v.ref`).
  Not scored; a miss with the wrong table open says so. No prompt or question there may name the table to use.
- **Contrasting pairs (the teacher's three, `LESSON.pairs`, step `pairs`):** decide both, then the one difference, then both pictures. In the graded set the metal with a salt and the
  double replacement that do not react are each a near twin (`Gen.twins`) of a problem that does, at least two problems apart.
- 13 steps in 5 parts; 34 graded items: 4 questions and 30 problem steps (10 problems: 5 single, 3 metal + salt, 1 metal
  + acid or cold water, 1 halogen, two of the five with no reaction; 5 double, one with no reaction).
- **State symbols only where they matter (the teacher):** a single replacement has no states rung and its equations
  carry no state symbols anywhere (the validator checks); a double replacement asks (aq) or (s) for each product.
- **The reference is the model (`ions.js`)**, drawn beside everything (`ref.js`) and printed by `node build.js` in
  `../reference-sheet/`: one Letter page each, Times-style serif, made from `ions.js` (rebuild after any change to the
  data; the validator checks both exist and are current). **Two sheets (the teacher):** the full sheet, and
  `Activity_Series_and_Solubility_Rules_Assessment.pdf`, the same two tables **without the rules for using them** (students
  must have those memorized for assessments; the validator fails if the assessment sheet says "Using the", "below it" or
  "no reaction"). The on-screen reference keeps its short how-to notes (it is for learning, not assessing).
  The reference was **corrected at the teacher's request**: the series is in the order of the standard potentials (Li, Cs,
  Rb, K ...; the old handout had Rb, K, Cs) with tiers (`Ions.TIERS`: Li to Na react with cold water, Mg to Cd with steam,
  Co to Pb with acids, Cu to Au nothing) and the halogens; the solubility rules have group 1 and NH₄⁺ always soluble, Br⁻ and
  I⁻ with Cl⁻, Hg₂²⁺ exceptions. Rows marked `sheet` (chlorate, sulfite, chromate, silicate, oxide) are on the printed sheets
  only. The validator re-sorts the series from potentials and types the solubility of every usable ion pair a second time.
- **The solubility table has two answers only (the teacher): "what would a novice chemist observe?"** A compound dissolves,
  (aq), or a solid is seen, (s); there is **no "slightly soluble" category** (an earlier draft had one). Ca(OH)₂, CaSO₄,
  Ag₂SO₄, Sr(OH)₂, PbCl₂ and PbBr₂ are therefore insoluble exceptions and are used in problems (the validator fails if a
  `slight` field returns).
- **Never used (`Ions.AVOID`):** pairs that react with water or do not exist (AgOH, NH₄OH, CuI₂, Al₂(CO₃)₃, sulfides of
  Mg/Ca/Ba/Sr/Al, most acetates, lithium OH, S and acetate) and silver acetate (too borderline to ask about).
- **Metals that react with water are included (the teacher):** lone metals are K, Ba, Ca, Na, Mg, Al, Zn, Fe, Pb, Cu, Ag;
  on paper the series decides, even for K in a salt solution. **Metal + cold water** is a problem kind (`sub: 'water'`,
  water written HOH as in the balancing packages): K, Na, Ba react (hydroxide + H₂), Zn, Fe, Pb, Cu, Ag do not
  (`Gen.WATER_NO`); calcium reacts too (its hydroxide is a solid, which a single replacement does not show). A single
  replacement of a metal in a salt or an acid is asked only when the new salt is soluble. Double replacements that make two solids are allowed.
- **The ladder (`ladder.js`):** rungs `react` (a choice and Submit answer), `products` (pick a positive and a negative
  ion with their charges shown, set how many of each; in a single replacement also the element set free, Cu or Cu₂, H or
  H₂), `states` (double replacement only), `balance` (the balancing packages' workbench, reference hidden for width).
  Single: react, products, balance; with no reaction, react is the whole problem. Double: products, states, react, then
  balance if a solid forms. The first answer to each rung counts; an unfinished Check is not counted; Show me after
  three misses. Slips named: charges not cancelling, not lowest terms, the reactants built again, a metal written
  diatomic, H for H₂.
- **The strip of steps never gives the answer away (the teacher):** every problem of a kind shows the same pills
  (`SHOWN` in `ladder.js`: single react, products, balance; double products, states, react, balance) whether or not it
  reacts; unused steps are marked "not needed" only once the problem is finished. Scoring still counts only the steps
  actually done (`p.rungs`).
- **No lesson reaction is ever a graded problem (the teacher: it would bore, no desirable difficulty):** `Gen.LESSON` in
  `problems.js` is the one list of the lesson's reactions (drill pairs, animations, the four worked problems; `app.js`
  and `steps.js` read it) and `pools()` filters them out; the validator and the walkthrough check.
- **Animations (`scene.js`, `Scene.show(host, problem, { auto, onDone })`), in the graded set too (the teacher: dual
  coding):** every finished problem, lesson or graded, plays its reaction as particles under the final equation (once by
  itself, then Play again; never before the answer). Kinds: a metal strip in a salt solution (ions arrive and become
  atoms, atoms leave as ions), in an acid (H⁺ arrives, H₂ bubbles leave), in cold water (HOH arrives, goes back as OH⁻, H₂
  leaves), a halogen molecule meeting two halide ions, and two solutions mixing (the ions of the solid settle, the rest
  float). With no reaction the particles move about and nothing changes. Drawn from the problem, roughly to scale only;
  reduced motion shows the end. Package 4 needs true ionic radii and constant motion instead.
- **The reference is open beside the two prediction steps too** (`plate`: series, `mix`: solubility rules), since the
  prediction is made from it.
- **Shared code:** `chem.js`, `bench.js`, `util.js`, `scorm.js` are the balancing packages' files unchanged (this
  validator fails if they differ: a fix goes into all three packages); `particles.js` is theirs plus strontium. `Rx`
  here is a small adapter in `ions.js` (name and particle tree built from the ions).
- **Files:** `config.js`, `util.js`, `chem.js`, `ions.js`, `particles.js`, `problems.js` (`Gen.make`, `Gen.pools`, `Gen.set`,
  `Gen.quiz`), `ref.js`, `scene.js`, `bench.js`, `ladder.js`, `steps.js`, `scorm.js`, `app.js`. Teacher links:
  `?step=<id or number>`, `?step=set&seed=<n>&problem=<1 to 10>&rung=<n>` (or `&done` for the finished problem with its animation).

## net-ionic-equations-scorm (zip v7, SCHEMA 3; package 4 of the reactions unit)

- **Key objective:** a dissolved strong electrolyte is its ions, apart; the ions the same on both sides are spectators;
  the net ionic equation is what is left: a solid, H⁺(aq) + OH⁻(aq) → HOH(l), or no reaction. Never say every strong acid and
  base gives only that: it holds when the salt is soluble (Ba(OH)₂ + H₂SO₄ also makes BaSO₄).
- 12 steps in 6 parts; 44 graded items: 4 questions and 8 problems × 5 steps (3 solid, three kinds of solid; 2 water, one
  that must be reduced to lowest terms; 2 no reaction, never first; **Ba(OH)₂ + H₂SO₄ always last**, the teacher's challenge).
- **Every problem gives the unbalanced molecular equation** (the teacher) and has the same five steps (`Gen.RUNGS`):
  balance (the balancing workbench, inventory down the centre), states ((aq), (s), (l)), complete ionic (only **splits into
  ions or stays together** per substance; the ions then write themselves, coefficients in front: `Ladder.splitRow`. The
  teacher: the molecular equation is already balanced, so counting ions and clicking charges again is tedious, not a
  desirable difficulty), spectators (tap to strike on both sides, or "There are no spectators"), net ionic (**starts with
  what is left**, coefficients first, states fixed: the student reduces to lowest terms, or says "No reaction" when nothing
  is left; the teacher: no reconfirming what was struck out). The first Check of each
  counts; an unfinished Check is not counted; Show me after three misses. Hints only in the two lesson problems the student works.
- **Scope (the teacher's):** strong electrolytes only: soluble salts, HCl, HBr, HI, HNO₃, H₂SO₄ (2 H⁺ + SO₄²⁻), and only
  LiOH, NaOH, KOH, Ba(OH)₂ as bases. No weak acids or bases, no gases: an acid never meets a carbonate or a phosphate;
  ammonium (ammonia with OH⁻), acetate and sulfide are not used; HClO₄ is out (not on the class table). Water is HOH
  everywhere; H⁺ not H₃O⁺. The validator bans weak acids, H₂O, hydronium and "slightly soluble" in this package's files.
- **The beaker (`beaker.js`) is to scale:** `data.js` holds Shannon effective ionic radii (six-coordinate) with the source;
  in a polyatomic ion each O is 140 pm at the real bond length (SO₄²⁻ and PO₄³⁻ are tetrahedra seen along a two-fold axis,
  NO₃⁻ and CO₃²⁻ flat triangles), the centre atom over it at its covalent radius; **OH⁻ and water, HOH, are drawn the same
  way** (the teacher: with fidelity, never like an ion, and an H that swells when H⁺ joins OH⁻ looks comical): the O (137 pm
  in OH⁻, 140 pm in water, the usual size of a water molecule) with each H at 31 pm, the size of the H⁺ dot, on its surface;
  water bent at 104.5°. Names sit **beside** each particle, never inside; a settled solid has one name over the heap
  (`solidName`), not one per ion. **No spectator is ever trapped under the solid** (a free particle under a settling unit
  is lifted out above it; the walkthrough checks every beaker it plays). A bare H⁺ is
  drawn as a 31 pm dot and the screen says why. One scale (`Data.SCALE`, px per pm) and a 200 pm bar everywhere. The
  validator checks every shape against the tables; the walkthrough checks every drawn sphere.
- **Motion:** the first solution already moves; Pour (locked until the prediction) pours the second in, **spread across
  the whole surface, each ion moving its own way** (the teacher: never clustered), the
  ions mix, each solid unit gathers in its own shape and sinks to its place in a lattice on the bottom; H⁺ seeks an OH⁻
  and it becomes HOH (ringed green), which keeps moving; spectators move the whole time (`stepWorld`, soft collisions).
  Counts come from `Net.beaker` (about 20 ions; the validator checks each solution and what is left are neutral and the
  solid is in the formula's ratio). Reduced motion: Before and After stills. Tap an ion to name it; Highlight spectators.
- **Lesson:** `aq` picture cards (words to picture; no table beside them, the pictures take the full width), `split`
  drill (splits or stays together for 8 substances, the first a worked example; each then written out and drawn in
  water), three predict-then-pour steps with the beaker beside the prediction and the
  reference, three lesson problems, and `why` (ungraded: HCl + NaOH and HNO₃ + KOH, one net ionic equation). `Gen.LESSON` lists every lesson reaction and compound; none is graded or asked.
- **Questions (one of each):** which picture shows this solution (pictures as choices), which ions are the spectators in
  this beaker (drawn after mixing), the net ionic equation, what happens (both drawn before mixing).
- **Shared code:** `chem.js`, `bench.js`, `util.js`, `scorm.js` are the balancing packages' files; `ions.js` and
  `particles.js` are package 3's (the validator fails if any differs). `net.js` adds HI and LiOH to `Ions.BY` at load and
  sets `Rx` (water is `H2O` in the model, type `N`, so the workbench writes HOH).
- **Teacher's answers (v2):** students know their ion charges (no table of charges); the class does not say "strong
  electrolyte" (banned in this package by the validator); everything was too small, so the beakers, pictures and text
  were made larger (`tools/layout.js` still passes at 1366x520).
- **Files:** `config.js`, `util.js`, `chem.js`, `ions.js`, `data.js`, `net.js`, `particles.js`, `problems.js`, `ref.js`,
  `beaker.js`, `bench.js`, `ladder.js`, `steps.js`, `scorm.js`, `app.js`. Teacher links: `?step=<id or number>`,
  `?step=set&seed=<n>&problem=<1 to 8>&rung=<1 to 5>` (or `&done`), `?step=quiz&seed=<n>`. Walkthrough: `MOTION=1` plays
  the beaker instead of reduced motion.

## writing-equations-scorm (zip v1, SCHEMA 1; waiting for the teacher's first review)

- **Key objective:** read a sentence that describes a reaction and write its balanced equation. The plan and the teacher's answers: `chemistry/reactions/PLAN-writing-equations.md`. **10 minutes is the teacher's limit:**
  anything added must be paid for. Balancing is assumed (`balancing-particles-scorm/` comes first), never taught here.
- **The teacher's answers (Dec 2026):** formulas are **typed**; only what AP asks (no reaction type is named to students, no predicting products, no state symbols); water is H₂O in the prep course (typed HOH is accepted).
- 7 steps in 4 parts: `elements`, `watch`, `finish`, `read`, `mistake`, `set` (4 graded equations, 8 items: formulas and balancing of each), `results`. The first Submit of each item counts; wrong formulas are put right before balancing,
  so they do not cost the balancing item too. **Show me** (after three misses) shows the answer with the boxes gone, then hides it before the student writes: nobody copies an answer in view.
- **The sentences (`sentences.js`):** 24, six of each kind (`join`, `split`, `burn`, `swap`; the kinds are for the draw only). `Say.plan`: one of each kind, the first never `burn` or `swap`, exactly one that names what
  forms first and never the first, no compound twice, no sentence again until its kind is used up. No lesson reaction and no equation of the balancing sim is graded. Carbon compounds come with their formula. Familiar compounds only.
- **The judge (`judge.js`):** sent back and not counted: an empty box, capitals, a zero for O, a charge, a number in front, the right atoms in another order. Everything else counts, with its own line, a more direct one the second time. The order
  within a side does not matter. `WHAT` has the words the results use for each slip.
- **Pictures:** `tree.js` builds a particle picture of any formula typed, right or wrong (NaCl₂ shows two Cl). In the lesson it is drawn as the student types; in the graded part only once the equation is right, since it would show which side is short.
- **Shared code:** `util.js`, `chem.js` are the balancing packages' files, `particles.js` is predicting products', `ions.js` the polyatomic ion drill's, `ptable.js` that of Naming in 20 Minutes (the validator fails if any differs). `scorm.js` is the
  polyatomic drill's with its own header: exit is always `suspend`, and the old score is read back when a save is empty.
- Teacher links `?step=<id or number>`, `?step=set&show=<sentence id>` (`&back`, `&done`), `?step=set&seed=<n>&equation=<1 to 4>`. SCORM ids `WRITEEQ_*`, save key `writing-equations-state`. The three tools can run at the same time (about 15 s).

## alpha-beta-decay-scorm (zip v3, SCHEMA 3) and half-life-scorm (zip v3, SCHEMA 3): the nuclear unit

- **The plan and the teacher's answers** are in `chemistry/nuclear/PLAN.md` (the answers win). Notation: the alpha particle
  ⁴₂He (⁴₂α also accepted and shown, since the class's tests write it), the beta particle ⁰₋₁β (never ⁰₋₁e); parent and
  daughter. Radioactive: an unstable nucleus that gives off a particle to become more stable. Alpha and beta (an electron leaves) only, the
  explanation kept to a minimum: no strong or weak force, band of stability, binding energy, gamma, positron emission or
  electron capture (both validators ban them in student text). Beta decay gets one line: a neutron becomes a proton and the
  electron leaves.
- **Shared code:** `nuclides.js` (elements 1 to 118 and 59 real alpha or beta emitters with NNDC half-lives and a use; the
  daughter is computed), `nucleus.js` (the nucleus drawn from its counts, protons with +, the atom with its electrons, the
  decay played), `ptable.js` (atomic numbers and symbols, no masses), `builder.js` (one nuclear equation), `util.js` and
  `scorm.js` are identical in both packages; each validator fails if they differ. Package 1's validator checks every decay
  against a list of known decays typed again; package 2's checks every half-life against NNDC values typed again.
- **v2 (the teacher's audit against the 2025 test, items 1 to 6 of `PLAN.md`'s audit):** package 1 counts the decays in a series
  (the chain step's last card; the graded question `f-series`, thorium-232 to lead-208, always core); package 2 adds atoms and
  moles as amounts, atoms to grams both ways (`fromAtoms`, an arrows problem inside), an answer in a smaller unit (`conv`), age
  from a percent and fraction left (`pctAge`, `fracLeft`), the grams of daughter formed (`daughter`), a second curve on the draw
  graph, and a lesson step for them (merged into `atoms` in v3). **Saves stay under 4096 characters:** `persist()` leaves out the details of the oldest
  finished lesson steps when the save would pass 3900 (both walkthroughs check the size).
- **v3 (package 1, the teacher: it took too long):** the uranium-238 chain step is gone (the decay-count card moved to the
  end of Missing pieces, beside drawings of both ends of the series) and the graded part is **15 questions**: checkpoint 1
  (4), the graded questions (4) and 7 equations; no count questions after the equations. The validator holds both limits.
- **Package 1 (alpha and beta decay):** 12 steps in 6 parts; 15 graded questions, 29 points: checkpoint 1 (4 questions), 4
  more questions (the atom included) and 7 equations × 3 (mass number, atomic number, symbol; the symbol counts when it is
  the element of the atomic number typed). The 7: 2 alpha and 2 beta daughters, a missing particle (either kind), a parent
  worked backwards from each kind; no lesson or question isotope. The teacher asked for a review of protons, neutrons and electrons (atoms and ions) at the start and
  in the graded set; no mole problems in this package. The builder: parent → daughter + particle, one unknown in a box
  (mass number, atomic number, symbol typed or tapped on the periodic table), the tally under the arrow (mass numbers add
  up, atomic numbers add up) live, marked in the lesson and only after the first Check in graded work; the three moves stay
  on screen; a right equation plays its decay. A missing particle is never named under its box.
- **Package 2 (half-life):** 13 steps in 5 parts; 32 graded items: checkpoint 1 (4) and 10 problems (1 graph reading, grams or
  percent; 1 amount left, 1 at the start, 1 time elapsed (one of the amount left and the time in atoms or moles), 2 half-lives
  (one in a smaller unit), 1 percent, fraction or age, atoms to grams (4 items), the daughter formed (4 items), and last the
  worksheet's three parts: half-lives, mass left, molar mass, atoms, and the decay equation on package 1's builder).
  **v3 (the teacher: shorter, the arrows section too long):** mass at the start is worked then alone; time elapsed and the
  length of a half-life are one step (`count`: time worked, time alone, a half-life); fractions and percents has 3 cards; the
  atoms steps are one (`atoms`, 4 cards); **the rest of the arrows fill in** once the first two boxes a student types are right
  (`spec.auto` in `arrows.js`: the third and later problems of a lesson step, and every graded problem). The validator holds
  13 steps and 10 problems and checks every graded kind is taught in the lesson.
  **The arrows** are the teacher's method (`arrows.js`): one box per mass, one arrow per half-life labelled with it; going
  back in time, boxes are added on the left and double. Every problem is a whole number of half-lives; no equation is ever
  shown (the validator bans exponents, logarithms, N₀ and a decay constant). **Sig figs are not judged** (the teacher):
  within 1% or the exact value rounded to 2 or more significant figures (`HL.near`). The molar mass of one isotope is its
  **mass number** (234 g/mol for thorium-234); Avogadro's number 6.02 × 10²³. An answer that follows from the student's
  own count of half-lives counts. A graph reading counts within half a minor gridline (`Graph.tol`, 4% to 15% of the
  half-life). Beside every set of arrows a graph plots each box as it is typed; a fraction or percent problem, once
  answered, shows the whole cut into 2ⁿ parts.
- **The worksheet the teacher shared** had two errors, kept out: polonium-214's half-life is 164 microseconds (not
  seconds), and the hospital isotope is technetium-99m (technetium-99 lasts 211,000 years). Iodine-125 (electron capture)
  is not used.
- **Paper handouts** (`chemistry/nuclear/handouts/`, not in either zip): one double-sided practice sheet per package and a key
  for each (PDF and Word, the .docx made from the same page by `walk.js` and `build_docx.py`), built by `node build.js` from the packages' model; isotopes students have not met (none from the packages, the
  worksheet or the test; the script checks), every answer computed. Math is LaTeX in `build.js`, typeset to MathML by the handouts'
  own `tex.js` (a copy of the mole packages' renderer, extended; theirs stays as it is) and written to Word as editable equations.
  The Word page count needs libreoffice-math (the build stops without it). See its README.
- **Files (package 1):** `nuclides.js`, `nucleus.js`, `ptable.js`, `builder.js`, `problems.js`, `steps.js`, `app.js`.
  **(package 2):** the shared four, `halflife.js` (model), `graph.js`, `arrows.js`, `calc.js` (one problem), `problems.js`,
  `steps.js`, `app.js`. Teacher links: `?step=<id or number>`, `?step=set&seed=<n>&problem=<n>` (add `&done`).

## bca-tables-scorm (zip v2, SCHEMA 2; package 1 of the stoichiometry unit)

- **The plan and the teacher's answers** are in `chemistry/stoichiometry/PLAN.md` (the answers win). Package 2 is `bca-grams-yield-scorm/` (next section).
- **The teacher's method (Dec 2026):** the limiting reactant is found by **moles of reaction = moles of the reactant ÷ its coefficient**; the smaller one limits. It is a row of
  the table between Before and Change ("Times it can run" while the table is in particles). Change = the smaller moles of reaction × each coefficient; After = Before + Change.
  The table is always in moles, never grams. "Limiting reactant" and "excess reactant" (the one left over), never "reagent".
- **Both amounts are always given (zip v2, the teacher):** BCA tables are not taught for a reactant that is only said to be in excess (xs). Never bring those back, in package 2 either.
- **Finding the limiting reactant must not be enough to answer a graded question (zip v2, the teacher).** Three of the four choices have the right one, so the leftover and the product must be worked out; in a whole box or row,
  each of those two is right in two choices and wrong in two. The right number is never the only one repeated, written with other decimal places, or in the longest line. `reasoning()` in the validator reads it back from the choices.
- **No picture says how many moles a particle stands for (zip v2; the teacher asked if the AP exams do).** In the released and practice exams checked, a picture has a key to the atoms and shows relative amounts; the only scale
  found was "each particle represents a partial pressure of 1.00 atm" (free response, 2025).
- **Significant figures do not count, but are explained in as few words as possible** (the teacher): `Bca.judge` accepts a value within 1.2% whatever its figures and returns a
  one-line `note`; one rounded until its value changes (2 for 1.67) is `'round'`: sent back, not counted. The finished row shows the value written properly.
- **No liters at STP here** (the teacher). Package 2 has them.
- 13 steps in 5 parts and results; 16 graded items: 4 questions (`q-after`, `q-change`, `q-left`, `q-add`) and **4 tables, the teacher's number,** × 3 rows (moles of reaction with the limiting reactant, Change, After). Before is typed only
  in step 7. The set: four reactions, three with one limiting reactant (the one with more moles in at least two), one where both run out, the picture fading (`Gen.fade`).
- **No lesson reaction is graded** (`Gen.LESSON`, `Gen.POOL`); 2 Al + 3 Cl₂ (`KEEP_OUT`) is on the AP prep entrance exam sample. No 1 to 1 reactants in the pool: there "fewer moles" would be right.
- **Shared code:** `util.js`, `scorm.js`, `chem.js`, `reactions.js`, `particles.js` are the balancing packages' files (the validator fails if any differs).
- **Files:** `bca.js` (model, judge, slips, notes), `problems.js` (lesson mixtures, the draw, questions), `table.js` (the table and its two boxes), `steps.js`, `app.js`.
  Teacher links: `?step=<id or number>`, `?step=set&seed=<n>&table=<1 to 4>` (add `&done`), `?step=quiz&seed=<n>`. SCORM ids `BCATABLE_*`, save key `bca-tables-state`.

## bca-grams-yield-scorm (zip v2, SCHEMA 2; package 2 of the stoichiometry unit; waiting for the teacher's first review)

- **Key objective:** take the grams of two reactants to moles, use the BCA table, pick the amount the question asks for and take it back to grams; then percent yield = actual ÷ theoretical × 100.
  The teacher's answers on package 1 hold here: both amounts given, 4 graded, the limiting reactant alone never enough, no scale on a picture, sig figs explained and never counted.
- **Liters of a gas at STP are in (zip v2, the teacher, 29 Dec 2026: the AP prep course includes them),** 22.4 L/mol. In the graded four, one problem asks for liters of a gas product and one of the others gives a gas in liters; every
  other amount is in grams, gases too, so 22.4 or a molar mass is chosen each time. Only `Gram.GASES` (boiling below 0 °C, checked in the validator) are ever in liters: not NO₂ or SO₃, and HCl with a metal is the acid. What is left over is
  always asked in grams ("how many liters are left" would name the excess reactant), and percent yield stays in grams. The worked example, mass check, yield steps and wrong solutions stay in grams.
- 13 steps in 5 parts and results; **4 graded problems, 22 items,** one per step (G grams or liters to moles, R, C, A the table's rows, M moles to grams or liters, Y percent yield): product, left over, and two percent yields, never two of a kind in a
  row. In at least two the reactant with the larger number in the question runs out, and in at least two the one with more moles. No separate choice questions.
- **Nothing is typed twice:** Before fills itself from the grams, finished stages shrink to one line, and M starts from the whole finished table (the student taps the amount, the starting number of the line; a wrong tap is a named slip).
  The molar mass of a reactant left over is known from G. The coefficient is never used outside the table ("A molar mass is for 1 mol").
- **The numbers:** a mixture is chosen in moles and printed in grams or liters only if they change back to those moles (`Gram.fair`), with no number like 110 whose figures cannot be told (`vague` in `problems.js`), and never a starting mass within 4% of
  the theoretical yield. Molar masses to the tenths, 1.5% (`Mass.TOL`). Never `alcl3` or `water` in the pool (the prep exam sample).
- **Pictures:** `figs.js` draws the mass bars (before and after the same length) and the yield bar. In a graded percent yield the bar shows only after a miss or at the end: its length is the answer.
- **Shared code:** `util.js`, `scorm.js`, `chem.js`, `reactions.js`, `particles.js`, `bca.js`, `table.js`, `styles.css` are package 1's; `elements.js`, `ptable.js`, `tex.js` are the formula packages' (the validator fails if any differs).
- **Files:** `mass.js`, `grams.js` (model, judge, slips), `problems.js` (lesson, pool, the draw), `figs.js`, `work.js` (one whole problem, stage by stage), `steps.js`, `app.js`, `grams.css`. Teacher links:
  `?step=<id or number>`, `?step=set&seed=<n>&problem=<1 to 4>` (add `&done`). SCORM ids `BCAYIELD_*`, save key `bca-grams-yield-state`. The walkthrough and layout test run at the same time (about 15 s).

## mole-ratios-scorm (zip v2, SCHEMA 1)

- **Key objective:** use the coefficients of a balanced equation to get from an amount of one substance to an amount of another. The approved plan: `chemistry/stoichiometry/PLAN-mole-ratios.md`. **8 minutes, "minimum time demanded" (the teacher):** anything added must be paid for.
- 5 steps: `road`, `watch`, `fix`, `set` (4 graded problems, 8 items: the mole ratio and the answer of each), `results`. The whole lesson uses N₂ + 3 H₂ → 2 NH₃, which is never graded.
- **Problem 4 has no mole map** (the teacher, zip v2), whichever reaction it is and even after Show me (`map` in `Work.create`); the walkthrough and layout test check it.
- **One Check judges both items; the first counts.** An answer that follows from a wrong ratio counts. Sent back and not counted: cards that do not reach the unit, an empty box, a number rounded too far. Significant figures are explained in one line, never counted.
- **Only one amount is given,** and the question says it reacts completely (never "in excess"). Never a 1 to 1 ratio. No particles through the ratio (the AP papers checked never ask for it), no molarity, no limiting reactant.
- **The model (`ratio.js`):** units are tokens (`g0`, `mol1`), a tile is `[card, flipped]`, and `route()` follows the cards from the start and gives one next move; the validator follows that advice from every chain of up to four cards. Liters only for `GASES` (HCl is in water
  here, and the map says so). `Gen.plan`: one of each kind (`M` first, then `G`, `V`, `B` in any order), a reaction not again until its kind is used up, then with its next amount.
- **None of its reactions is in the prep course's checkpoint or exam questions:** check a new one against them first (they are private, so the validator cannot).
- **Shared code:** `util.js`, `chem.js`, `reactions.js`, `particles.js`, `elements.js`, `mass.js`, `tex.js` are `bca-grams-yield-scorm/`'s files (the validator fails if any differs). `work.js` is the mole conversion chain written again for a card with two blanks.
- Teacher links `?step=<id or number>`, `?step=set&show=<reaction id>` (`&amount=<1 to 3>`, `&done`), `?step=set&seed=<n>&problem=<1 to 4>`. SCORM ids `MOLERATIO_*`, save key `mole-ratios-state`. The three tools can run at the same time (about 20 s).

## polyatomic-ions-scorm (zip v1, SCHEMA 1; waiting for the teacher's first review)

- **Key objective:** from the name write the formula and charge, and from the formula write the name, for all 20 ions of the naming activities, from memory. The plan and the teacher's answers: `chemistry/nomenclature/PLAN-polyatomic-ions.md`.
- **The teacher's answers (Dec 2026):** these 20 ions only; three days recommended on screen (`GATES` in `app.js`, asked once on the same day), nobody locked out, the results say how many days were used; **the right atoms with the wrong
  charge are fully wrong;** no memory sentence (the validator fails on one).
- **One package, three days, one score:** Day 1 `piece`, `ates`, `count`, `four`, `eight`, `mix`; Day 2 `cold` (the way harder on Day 1; a miss is asked both ways), `real`; Day 3 `quiz` (20 typed, one per ion, 10 each way, first answer counts,
  misses once more at the end uncounted, a retake the other way round, best kept); `results`; `more` (10 questions and a sprint, ungraded).
- **Nobody copies an answer in view:** after two misses the card takes the place of the box. Sent back, never counted: blank, no charge, capitals, zero for O, order, spelling (`back` in `judge.js`).
- **In the graded quiz the feedback is `plain`:** no other ion named, no other formula shown (it would answer another question), and the other days are closed until it is finished. The validator checks every line.
- **The piles (`sched.js`):** a missed cell comes back 3 or 4 questions later (`GAP`), look-alikes (`Ions.near`) never side by side, fillers from what is already known when a pile runs short. The validator plays 1,000 students.
- **`Ions.LIST` order never changes** (saves hold places); a new ion goes at the end with `SCHEMA` raised. The validator compares the list with `ionic-naming-scorm/`.
- **`scorm.js` is its own:** `cmi.core.exit` is always `suspend`, since the activity is opened on three days, and the old score is read back when a save is empty. `util.js` is the balancing packages' file.
- Teacher links `?step=<id or number>&seed=<n>&stage=<n>&question=<1 to 20>`. SCORM ids `POLYIONS_*`, save key `polyatomic-ions-state`. The three tools take about 20 s together and can run at the same time.

## midterm-mc-review-scorm (zip v7, SCHEMA 6; AP retrieval practice, built from the teacher's midterm, practice only)

- **What it is:** 60 original multiple-choice questions for the skills and topic mix of the teacher's AP midterm (strands EQ 17, AB 11,
  KI 9, GA 8, TH 8, ST 7: the first 45 in the midterm's mix, EQ 13, AB 8, KI 7, GA 6, TH 6, ST 5, and 15 more in v7), in the player of the teacher's Claude Chat retrieval-practice sets (the `retrieval-practice-scorm`
  skill) brought up to the house rules. Calculators allowed (today's exam allows one on both sections; "no calculator" on old papers).
- **The midterm is never committed** (the repository is public): no exam text, answer key, item-by-item mapping or hashed
  phrases of it (the one exception, locked, is `mc-followup/index.html`: see **Locked team pages**). `tools/validate.js` checks copied wording against the two practice exams in the repository, and against the
  midterm only when `EXAM_TXT` names a plain-text copy kept outside the repository; the README records the last such check.
- **Practice only (v3, the teacher):** the opening screen says it does not count toward the grade and that the first-try results
  show what to study; the results screen is "Practice complete", says it is not a grade and never says the best score is the one
  that counts (button "Try the whole set again"). The score is still sent (the teacher sets the Schoology assignment not to count).
- **Player (`src/player.js`):** a click selects, Submit answer grades; a wrong submit is struck out with its own feedback and the
  other choices lock for 6 s (`LOCK_MS`); answer until right, then the explanation (and its picture for 18 questions) while the
  other choices fold away (`.folded`, a Show all choices button); `steps` (t05 only) sit above the choices; a missed
  question comes back 4 later (`RETURN_GAP`), at most twice (`MAX_RETURNS`), tagged "Review"; no topic label on new questions.
  Score = first-try percent; one interaction per question per run (ids `-run2` ... on retakes). **Every run, the first included,
  is a random order of the student's own** (v6, the teacher: no fixed order; `data.js` has none and the validator fails if one
  returns): `makeOrder()` draws each slot from every allowed strand weighted by (items left)^1.5, so any topic can come first and
  no strand piles up at the end; no two neighbours share a strand, `APART` pairs at least `MIN_GAP` 10 apart; a strand is forced
  only when the rest could not be spread out. The teacher copy, answer key and `?item=<number>` use `ITEMS`' order, grouped by
  topic. `cmi.core.exit` is always `suspend`; the best score is also seeded from `cmi.core.score.raw` when the LMS starts a new
  attempt with empty `suspend_data`. `fit()` shrinks a column's pictures (to 55% at most) until the column ends inside the window
  (two-column layout only; a column that cannot fit keeps full-size pictures and scrolls). Teacher link `?item=<id or number>`
  (the teacher copy's number; nothing saved). Test hook `window.MCQ`.
- **One source:** `build/items.py` holds every question, with every number computed (Decimal half-up rounding in `fmt`);
  `build/figures.py` draws the 87 PNGs (192 dpi, shown at half size) from the same numbers; `build/build.py` turns the markup
  (`_2`, `_{rxn}`, `^{2+}` in text) into HTML in `src/data.js`, writes the manifest (`APMIDTERM_MC_*`) and, with `--key`, the
  answer key; `build/review_copy.py` writes the teacher copy in `review-copy/` (Word with the math as OMML equations, struck
  units as `m:borderBox`; a PDF printed by Chromium from the students' HTML; a PDF of questions 46 to 60 alone). The validator works every key again from numbers
  typed again, and fails on em dashes, "spontaneous", calculator bans, American spellings (favorable stays), kJ/mol without rxn,
  and a right answer that is the longest sentence choice or the only Yes or No.
- **v2, the teacher's methods (Dec 2026):** **LaTeX on all math** (`$...$`, `$$...$$` in `items.py`), typeset to MathML at build
  time by `build/tex.js` (the nuclear handouts' renderer, extended: `\cancel` struck in red as in the mole packages,
  `\left( \right)`, `\sqrt`, `\circ`, signed numbers); inline math is kept on one line with the punctuation touching it
  (`.nw`); the validator fails on `=`, `×`, `Δ`, K or Q outside MathML. **ICE tables** (`ice()`: e01, e06 with a numeric E row,
  e10, e12, e13) are worked again by the validator (C from the coefficients, E = I + C, the numbers at x). **PVnT tables**
  (`pvnt()`, Modeling Chemistry: Initial (1), Final (2), Change; g01, g03, g06, e09, and g10 with one per gas) with proportional reasoning, one factor
  per change, larger or smaller on top by what the particles do; the validator requires collisions ("hit") in each. s06
  (gravimetric analysis) replaced s03 at the teacher's request. t05 has three `steps`, step-based feedback and a picture of
  freezing (`t05x`). After the right answer a long solution may scroll (`tools/layout.js` checks the rest stays in view and
  nothing is cut off at the side).
- **v4, more transfer (Dec 2026, the teacher's request):** g07 (hot copper in cool water: same average
  kinetic energy at thermal equilibrium, q lost = q gained in LaTeX) and k08 (rate law from initial rates, then the mechanism
  whose slow step fits; `k08x`) replaced g02 and k07 at the teacher's request; e03 went too and e04 stands alone. **v5:** e15
  (question 3 of the teacher copy) replaced an isotope-swap item, e14, tried in v4 and dropped: the teacher found it unlike AP questions. It
  follows the released exams' particle-diagram format: N₂O₄ ⇌ 2 NO₂ drawn at four times, first time at equilibrium and why
  (pictures `e15`, `e15x`; counts and the rate graph from `e15_run()` in `items.py`; `APART` with t04, same system). Check
  new items against past AP multiple choice for format (see **Writing multiple-choice questions**): a short stimulus, one question, four parallel choices. **No Graham's law** (not in the CED): effusion (g04) is explained by KMT, same temperature so same average KE,
  KE = ½mv², lighter molecules faster and hitting the walls more often; the validator bans "graham" and any square root in a
  gas question. Write any new effusion or diffusion item the same way.
- **v7, 15 more (Dec 2026, the teacher's request to try the rule for writing multiple choice; approved and published on
  `main` 2026-12-15, the zip to upload):** questions 46 to 60 (e16 to e19, a09 to a11, k09, k10, g08, g10, t07, t10, s07, s08), kept after the first 45
  in `ITEMS` so the teacher copy's numbers 1 to 45 do not change, and grouped by topic there. Checked against past AP multiple
  choice, Dec 2026. **BCA tables** (`bca()`: a10, s08; Before, Change, After, in mmol) for reactions that go to completion; the
  validator checks A = B + C, changes in the ratio of the coefficients and one reactant used up. e17 and a09 add ICE tables (a09
  with a symbolic start, C). `sci()` writes computed scientific notation for explanations. `APART` adds e04/e19 (a reactant
  added at equilibrium), t06/t07 (a salt dissolving), g08/g10 (partial pressures) and t07/t10 (ΔH from a calorimeter of water; the player keeps every partner of a question in two pairs).
  **Revised after the teacher's review (Dec 2026):** a09 asks only the directions of the pH and the percent ionization and
  leads its explanation with Le Châtelier (dilution shifts toward the side with more aqueous ions; the pH still rises
  because the ions are spread out), the ICE table and numbers kept as a check; a10's choices are spread out (1.22, 1.70,
  7.00, 12.30), each a different idea; g10 (two flasks and a valve, a PVnT table per gas, then Dalton) and
  t10 (a fuel burner of 1-butanol: which error makes ΔH less negative; two heat-flow choices in opposite directions and two measurement slips) replace g09 and t08 at the teacher's request (t09 too); **a choice
  set with signs has two of each sign** (t07: −44, −2.2, +2.2, +44; the teacher: never let the key be the only repeated
  value); s07 offers two masses only. Two-by-two sets write each value twice (a09, t07, s07). e17 uses generic
  A₂ + B₂ ⇌ 2 AB (no real system of that form has K_P near 5 with readable pressures; BrCl is a released free-response system). `build/review_copy.py` also writes `review-copy/AP Midterm Review - New Questions 46 to 60.pdf`. The walkthrough and
  layout test take the count from `DATA.items`; the validator holds `WANT` and `TOTAL`.
- **Walkthrough:** three runs against the fake LMS (sessionStorage on every call): wrong answers, the lock (Playwright clock),
  returns, reloads mid-run and after a wrong submit, every interaction, 180 presentations under 4096 characters of
  `suspend_data`, best score kept, a new LMS attempt with `suspend_data` wiped; plus 300 generated orders (rules, any topic and
  many questions first, no topic over 52% at any position, the last-resort order), two more new students with orders of their
  own, the keyboard, the teacher link and the page with no LMS. `Math.random` is seeded (printed; `SEED=n` replays) with a
  per-load counter in `window.name`: an init script that touches sessionStorage races the fake LMS's writes on unload. `tools/layout.js`: every question opened, after each of its three wrong submits in
  turn and after the right answer, plus the Equations panel, at seven window sizes.
