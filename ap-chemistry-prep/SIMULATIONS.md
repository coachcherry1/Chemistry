# Simulations: what we have, what is missing

Base plan, version 0.1. Everything in the inventory tables below already exists in this repository. The inventory is generated
from `sims.json` by `build.py`, so the zip names here always match the files in `schoology-upload/`.

- **Core** = every student does it. **Skills check** = prerequisites, assign only to students who need them. **Extra practice** =
  another sim on a core topic, for students who need more. **Stretch** =
  extra for students who finish early; nobody is held back by it, and the entrance exam does not need it.
- **Minutes** are student time. "est." means I estimated it from the package (the README does not give a time); please correct
  these after you or a student run each one.
- **Grading:** "Completion" packages mark done when the student finishes. "Score + completion" packages also send a 0 to 100 score
  to the Schoology gradebook (first answer counts, retakes keep the best score; the two Naming in 20 Minutes packages also give half credit for a second try).
- **Web version** is the same package running as an ordinary page (no Schoology needed), good for previewing: the address is
  `https://coachcherry1.github.io/Chemistry/` plus the path shown.

## Coverage by topic (what the four units need, and what covers it)

| Unit | Topic | Covered by | Status |
| --- | --- | --- | --- |
| 1 Nomenclature | Ion charges from the periodic table | Ion Formation Practice | Ready |
| 1 | Writing formulas by balancing charge | Ion Charge and Compound Ratio; Binary Ionic Compound Builder | Ready |
| 1 | Naming binary ionic compounds | Binary Ionic Compound Builder; Naming in 20 Minutes, Part 1; extra: Naming Ionic Compounds (Level 1) | Ready |
| 1 | Transition metals (Roman numerals; Sn and Pb as the class teaches them) | Transition Metal Compound Builder; Naming in 20 Minutes, Part 1; extra: Naming Ionic Compounds | Ready |
| 1 | Polyatomic ions: memorizing the class list | Polyatomic Ions in Three Days | Ready |
| 1 | Ionic compounds with polyatomic ions | Naming in 20 Minutes, Part 1; extra: Naming Ionic Compounds (Levels 2 and 3) | Ready |
| 1 | Covalent compounds (prefixes) and deciding ionic vs covalent | Naming in 20 Minutes, Part 1; extra: Ionic or Covalent? | Ready |
| 1 | Acids (binary and oxyacids) | Naming in 20 Minutes, Part 2; extra: Acids, Ionic and Covalent | Ready |
| 1 | Mixed naming of all four kinds | Naming in 20 Minutes, Part 2; extra: Acids, Ionic and Covalent (Levels 2 and 3) | Ready |
| 2 Moles | Dimensional analysis, significant figures | DimAnalysis and sig fig sims (skills check) | Ready |
| 2 | Molar mass of elements and compounds | Molar Mass of Compounds; typed molar masses inside Mole Conversions | Ready |
| 2 | Particles and Avogadro's number | Single-element Mole Conversions; Mole Conversions | Ready |
| 2 | Liters of gas at STP (22.4 L/mol) | Mole Conversions (the L-of-gas road) | Ready |
| 2 | Grams, moles, particles, liters in one chain (the mole map) | Mole Conversions (12 mixed problems) | Ready |
| 3 Reactions | Writing equations from words (formulas typed, elements that come in pairs, then balancing) | Writing Equations from Words | Ready |
| 3 | Balancing and conservation of mass | Balancing with Particle Diagrams; Equation Balancing Practice | Ready |
| 3 | Reaction types (five types plus neutralization) | Balancing and Reaction Types; Reaction Type Identification | Ready |
| 3 | Predicting products: single and double replacement | Predicting Products | Ready |
| 3 | **Predicting products: synthesis, decomposition, combustion** | Nothing yet (types are classified, products are not predicted) | **Gap G5** |
| 3 | Activity series and solubility rules | Predicting Products, plus the printable reference sheets | Ready |
| 4 Stoichiometry | Mole ratios; mole-to-mole, mass-to-mass, mass-to-mole, and liters at STP | Stoichiometry Conversion Practice | Ready (basic) |
| 4 | **The mole ratio taught, with feedback on the slip** | Mole Ratios (`chemistry/stoichiometry/mole-ratios-scorm/`) is built. The practice above is still the one assigned | **G2: built, not in the course yet** |
| 4 | BCA tables and limiting reactant | BCA Tables (in moles); BCA Tables from Grams and Percent Yield; the PhET sim first for intuition | Ready |
| 4 | Percent yield | BCA Tables from Grams and Percent Yield | Ready |

<!-- INVENTORY START -->
## Inventory: every package in `schoology-upload/`

### Skills check (prerequisites)

| Level | Simulation | What students do | Min | Grading | Zip | Web version |
| --- | --- | --- | --- | --- | --- | --- |
| Skills check | Periodic Table Speed Drill (elements 1-36) | Timed drill: find the named element on the periodic table. Warm-up for week 1. | 8 | Completion | `U0-01-periodic-table-speed-drill-36.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Atomic%20Structure%20and%20History/periodic-table-speed-drill-36/periodic-table-speed-drill-36.html) |
| Skills check | Significant Figures: Counting | Count the significant figures in a measurement. | 10 | Completion | `U0-02-sig-fig-counting.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Math%20and%20Measurements/sig-fig-counting/sig-fig-counting.html) |
| Skills check | Significant Figures: Calculations (simple) | Apply the sig fig rules to one operation at a time. | 15 | Completion | `U0-03-sig-fig-calculations-simple.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Math%20and%20Measurements/sig-fig-calculations-simple/sig-fig-calculations-simple.html) |
| Skills check | Dimensional Analysis: student picks the level | Drag conversion-factor tiles so every unit cancels; the student chooses the difficulty. Needed before the moles unit. | 20 | Completion | `U0-04-dimensional-analysis-student-picks.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Math%20and%20Measurements/DimAnalysis-0-All-Levels-Student-Picks/index.html) |

### Unit 1: Nomenclature

| Level | Simulation | What students do | Min | Grading | Zip | Web version |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Ion Formation Practice | Decide whether a main-group atom gains or loses electrons and what charge its ion carries. | 10 | Completion | `U1-01-ion-formation-practice.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Electrons/ion-formation-practice/ion-formation-practice.html) |
| Core | Ion Charge and Compound Ratio Practice | Set each ion's charge, then the whole-number ratio for a neutral compound, with a live formula (for example Ga2Se3). | 10 | Completion | `U1-02-ion-charge-compound-ratio-practice.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Electrons/ion-charge-compound-ratio-practice/ion-charge-compound-ratio-practice.html) |
| Core | Binary Ionic Compound Builder | From a name, click the metal and nonmetal on the periodic table, set charges and counts, and write the formula. | 20 | Completion | `U1-03-binary-ionic-compound-builder.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Bonding/Binary-Ionic-Compound-Builder/Binary-Ionic-Compound-Builder.html) |
| Core | Transition Metal Compound Builder | The same builder for metals that need a Roman numeral (iron, copper, lead, manganese); counters the idea that every ionic compound needs one. | 20 | Completion | `U1-04-transition-metal-compound-builder.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Bonding/Transition-Metal-Compound-Builder/Transition-Metal-Compound-Builder.html) |
| Extra practice | Naming Ionic Compounds | Names and formulas, with and without transition metals and with polyatomic ions; three levels from guided to typed. | est. 30 | Completion | `U1-05-ionic-naming.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/nomenclature/ionic-naming-scorm/src/index.html) |
| Extra practice | Ionic or Covalent? | Choose the naming rules (ionic, ionic with a Roman numeral, or covalent with prefixes), then name and write formulas. | est. 30 | Completion | `U1-06-ionic-or-covalent.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/nomenclature/ionic-covalent-scorm/src/index.html) |
| Extra practice | Acids, Ionic and Covalent | Binary acids and oxyacids (hydro-/-ic/-ous), then all four kinds of compound mixed together. | est. 30 | Completion | `U1-07-acids.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/nomenclature/acids-scorm/src/index.html) |
| Core | Naming in 20 Minutes, Part 1: Ionic or Covalent? | Teaches each rule as it is needed (main group charges read from the periodic table), then mixed names and formulas: ionic, Roman numerals and covalent; find the mistake; a four-question exit check. | est. 20 | Score + completion | `U1-08-naming-20-min-part-1.zip` | [open](https://coachcherry1.github.io/Chemistry/ap-chemistry-prep/naming-prep-scorm/src/index.html) |
| Core | Naming in 20 Minutes, Part 2: Acids | A warm-up from Part 1, binary acids and oxyacids taught by worked example, then all four kinds of compound mixed; find the mistake; a four-question exit check. | est. 20 | Score + completion | `U1-09-naming-20-min-part-2.zip` | [open](https://coachcherry1.github.io/Chemistry/ap-chemistry-prep/naming-prep-scorm/src/part-2.html) |
| Core | Polyatomic Ions in Three Days | The class's 20 polyatomic ions by heart: learn (18 min), pull them back another day (8 min), then 20 typed graded questions (7 min). Start it before Naming in 20 Minutes. | est. 33 | Score + completion | `U1-10-polyatomic-ions.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/nomenclature/polyatomic-ions-scorm/src/index.html) |
| Stretch | Chemical Bonding Type Prediction | Predict ionic, covalent or metallic bonding from position on the periodic table and electronegativity. | est. 15 | Completion | `U1-S01-chemical-bonding-prediction.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Bonding/chemical-bonding-prediction/chemical-bonding-prediction.html) |

### Unit 2: Moles

| Level | Simulation | What students do | Min | Grading | Zip | Web version |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Molar Mass of Compounds | A short lesson on subscripts and molar mass, then five molar masses typed from the periodic table. | est. 20 | Completion | `U2-01-molar-mass-of-compounds.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Moles/molar-mass-of-compounds/index.html) |
| Core | Mole Conversions: Grams, Moles and Atoms (one element) | Drag conversion-factor tiles for grams to moles (molar mass) and moles to atoms (Avogadro's number); six problems. | est. 15 | Completion | `U2-02-mole-conversions-single-element.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Moles/mole-conversions-single-element/index.html) |
| Core | Mole Conversions: Dimensional Analysis | The mole map (grams, particles, liters of gas at STP, mole ratio); typed molar masses; 12 mixed one- to three-step problems with typeset solutions. | 25 | Score + completion | `U2-03-mole-conversions.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/moles/mole-conversions-scorm/src/index.html) |
| Stretch | Mole Conversions with Molarity | The same package with liters and mL of solution and mol/L. Not part of the base plan; for students who finish early. | 30 | Score + completion | `U2-S01-mole-conversions-molarity.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/moles/mole-conversions-molarity-scorm/src/index.html) |
| Stretch | Empirical and Molecular Formulas | The four steps (percents to grams, grams to moles, divide by small, multiply if not whole). AP Unit 1 content; stretch only. | 35 | Score + completion | `U2-S02-empirical-molecular-formula.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/moles/empirical-molecular-formula-scorm/src/index.html) |
| Stretch | Formula of a Hydrate | The four steps applied to heating a hydrate. Stretch only. | 25 | Score + completion | `U2-S03-hydrate-formula.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/moles/hydrate-formula-scorm/src/index.html) |
| Stretch | Virtual Lab: Empirical Formula of MgO | Pre-lab with a paper lab sheet (in the package folder). Stretch, or a pre-lab if you run the real lab. | 20 | Completion | `U2-S04-virtual-lab-mgo.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/moles/empirical-formula-mgo-scorm/src/index.html) |
| Stretch | Virtual Lab: Formula of a Hydrate | Pre-lab with a paper lab sheet (in the package folder): heat copper(II) sulfate hydrate to constant mass. | 25 | Completion | `U2-S05-virtual-lab-hydrate.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/moles/hydrate-lab-scorm/src/index.html) |

### Unit 3: Reactions

| Level | Simulation | What students do | Min | Grading | Zip | Web version |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Balancing with Particle Diagrams | Reactants and products boxes follow the coefficients; conservation of mass; polyatomic ions kept together. 10 graded equations and 6 questions. | 30 | Score + completion | `U3-01-balancing-particles.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/reactions/balancing-particles-scorm/src/index.html) |
| Core | Chemical Equation Balancing Practice | Balance 10 equations (3 easy, 3 medium, 4 hard); unlimited retries. | est. 20 | Completion | `U3-02-equation-balancing-practice.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Reactions/equation-balancing-practice/equation-balancing-practice.html) |
| Core | Balancing and Reaction Types | Balance and classify each reaction at once: synthesis, decomposition, single and double replacement, combustion, neutralization. | 35 | Score + completion | `U3-03-balancing-and-reaction-types.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/reactions/balancing-reaction-types-scorm/src/index.html) |
| Core | Reaction Type Identification | Classify reactions from a 100-reaction bank; 25 correct to finish. | est. 20 | Completion | `U3-04-reaction-type-identification.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Reactions/reaction-type-identification/reaction-type-identification.html) |
| Core | Predicting Products | Single replacement by the activity series; double replacement by the solubility rules (a solid forms, or no reaction). Reference drawn beside every problem. | 40 | Score + completion | `U3-05-predicting-products.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/reactions/predicting-products-scorm/src/index.html) |
| Core | Writing Equations from Words | Read a sentence about a reaction, type the formulas on the right side of the arrow, then balance. Four graded equations, formulas and balancing scored apart. Do it after Balancing with Particle Diagrams. | est. 10 | Score + completion | `U3-06-writing-equations.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/reactions/writing-equations-scorm/src/index.html) |
| Stretch | Net Ionic Equations | Two solutions poured together in a beaker drawn to scale; five steps from the unbalanced molecular equation. AP Unit 4 content; stretch only. | 45 | Score + completion | `U3-S01-net-ionic-equations.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/reactions/net-ionic-equations-scorm/src/index.html) |
| Stretch | Redox Reaction Identification | Decide whether a reaction is oxidation-reduction and what is oxidized and reduced. Stretch only. | est. 20 | Completion | `U3-S02-redox-identification.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/Honors%20Chemistry/Reactions/redox-reaction-identification/redox-reaction-identification.html) |

### Unit 4: Stoichiometry

| Level | Simulation | What students do | Min | Grading | Zip | Web version |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Stoichiometry Conversion Practice | Mass-mass, mole-mole and mass-mole problems from a balanced equation (from the AP Unit 0 honors review). | est. 25 | Completion | `U4-01-stoichiometry-conversion-practice.zip` | [open](https://coachcherry1.github.io/Chemistry/to-merge/AP%20Chemistry/Unit%200%20-%20Honors%20Review/stoichiometry-conversion-practice/stoichiometry-conversion-practice.html) |
| Core | BCA Tables: Which Reactant Runs Out? | Fill in Before, Change and After in moles beside a box of particles: the limiting reactant by moles of reaction, what is left over and how much forms. Four questions and four tables. | est. 25 | Score + completion | `U4-02-bca-tables.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/stoichiometry/bca-tables-scorm/src/index.html) |
| Core | BCA Tables from Grams and Percent Yield | Grams or liters of a gas at STP to moles, the BCA table, back to grams or liters, and percent yield; the mass check; find the mistake. Four graded problems. Best on a later day than BCA Tables. | est. 35 | Score + completion | `U4-03-bca-from-grams-percent-yield.zip` | [open](https://coachcherry1.github.io/Chemistry/chemistry/stoichiometry/bca-grams-yield-scorm/src/index.html) |

<!-- INVENTORY END -->

## External simulations (links, not zips)

These are free PhET simulations from the University of Colorado. They run in a browser and can be linked from Schoology. They
are links only (not SCORM), so they report nothing to the gradebook; pair each with a short Schoology quiz or a paper question.

| Unit | Simulation | Use |
| --- | --- | --- |
| 3 | [Balancing Chemical Equations](https://phet.colorado.edu/en/simulations/balancing-chemical-equations) | Optional extra practice with bar charts and the three screens (intro, equations, game). |
| 4 | [Reactants, Products and Leftovers](https://phet.colorado.edu/en/simulations/reactants-products-and-leftovers) | Limiting reactant by making sandwiches, then reactions; shows the leftover. Good before the BCA tables to build intuition. |

## The gaps, in the order I would build them

Each is a SCORM package in the house style (ungraded builds and predictions with specific feedback, graded checkpoints, runs as a web
page, fits a Chromebook at 1366 x 520, offline). G1 (BCA tables), G3 (polyatomic ion drill), G4 (writing equations from words) and G6 (percent yield) are built. Sizes are rough: S is a few hours of work, M about a day, L two or more days.

| # | New package | What it does | Why | Size |
| --- | --- | --- | --- | --- |
| **G2** | **Mole ratios** (extend the mole map to two substances) | About 8 minutes: one worked example, one to fix, four graded problems (moles, grams, liters at STP, and backward from the product). Same cards and chain as Mole Conversions. **Built (zip v1), not in the course yet:** the teacher reviews it first. Plan: `chemistry/stoichiometry/PLAN-mole-ratios.md`. | The existing Stoichiometry Conversion Practice (about 25 min) checks answers but does not teach the ratio or name a mistake, and marks a right value wrong unless it has exactly 3 significant figures. Particles are left out: the AP papers checked never ask for them through a mole ratio. | S |
| **G5** | **Predicting products for the other types** | Synthesis, decomposition and combustion: students build the products (metal + nonmetal gives a binary compound; a carbonate gives an oxide and CO2; a hydrocarbon gives CO2 and water), then balance. | Predicting Products only covers single and double replacement. | M |
| G7 | Unit review quizzes | A mixed review sim per unit (timed "boss level"), or just Schoology question banks. | Practice for the entrance exam. The question banks come with the exam work (see `ENTRANCE-EXAM.md`). | S each |

**My suggestion:** try G2, then decide whether it takes the place of Stoichiometry Conversion Practice. G5 is last: the entrance exam always gives the
products.

## Other things I noticed

- `to-merge/Honors Chemistry/Stoichiometry/` is an empty placeholder (its README says "No simulations in this unit yet"). The basic
  stoichiometry sim you already have lives in `to-merge/AP Chemistry/Unit 0 - Honors Review/`; it is the one used here.
- Your existing notes and problem sets (the packets in your School_Stuff repository) are not linked into this folder. Tell me which ones go
  with which topic and I will add them to the outline.
- The two virtual labs (MgO and hydrate) are stretch items here. They are the natural lab pre-work if the freshmen do a real lab
  with the crucible.
