# Mole ratios: plan for one short SCORM package (AP prep program and honors chemistry)

Status: **approved and built** (30 December 2026; reviewed by the teacher, now zip v2). Fills gap G2 of `ap-chemistry-prep/SIMULATIONS.md`.

**The teacher's answer:** build it, but replace nothing yet. Stoichiometry Conversion Practice stays assigned, and the prep course, its schedule and both outlines are unchanged, until the teacher says so.

**Key objective:** use the coefficients of a balanced equation to get from an amount of one substance to an amount of another.

- **Folder:** `chemistry/stoichiometry/mole-ratios-scorm/`, one package.
- **Time:** about 8 minutes, more than half of it the four graded problems. An estimate until students are timed.
- **Where it goes:** week 8 of the proposed outline, before BCA tables. It would be assigned **in place of** Stoichiometry Conversion Practice (about 25 minutes, also an estimate), which would become extra practice.

## Why it can be this short

- **One new idea.** Students already change grams and liters to moles and back (the mole conversion sim, weeks 4 and 5). The only new step is moles of one substance to moles of another.
- **Nothing new to operate.** Same conversion cards, flip button and crossed-out units as that sim.
- **Molar masses are printed on the cards.** Adding them up was practiced in Unit 2 and comes back in week 10, in the sim on BCA tables from grams.
- **One reaction for the whole lesson,** so there is only one equation to read before the graded problems.

## What AP asks for

Checked against the course description, the released free-response papers and scoring guidelines (2015 to 2026), and past AP multiple choice.

- The course description (4.5.A) asks for product amounts from reactant amounts, and the reverse. It says to use more than 1 to 1 ratios, and warns that students compare mass to mass instead of mole to mole.
- A mole ratio is part of a free-response answer in almost every year.
- None of those papers asks for a number of particles through a mole ratio. **So particles are left out;** students still practice moles to particles in Unit 2.
- Liters of a gas at STP stay, because the prep course includes them.

## The steps

| Step | Time | What students do | Why it is there |
| --- | --- | --- | --- |
| 1. The new road | 45 s | N₂ + 3 H₂ → 2 NH₃, drawn once and then twice as particles. How many moles of NH₃ from 6 mol of H₂? Then the ratio as a card: 3 mol H₂ = 2 mol NH₃ | Prediction from a picture first, then the rule |
| 2. Watch one | 1 min 15 s | 12.0 g of H₂ to grams of NH₃. Three conversions, and the student chooses each one before it shows | Worked example |
| 3. Fix one, then finish it | 1 min | Another student's work, 11.2 L of N₂ to grams of NH₃, with the mole ratio upside down. Find it, flip it, finish the problem | Error analysis, and half the support is gone |
| 4. Four graded problems | 4 min 30 s | Below | |
| 5. Results | 15 s | Mole ratios and answers scored apart, every problem worked out | Students see which part to fix |

**On screen in every problem:** the equation, the chain, and a small mole map with two substances. The road between moles of A and moles of B is the mole ratio. (Changed after the teacher's review of zip v1, December 30, 2026: problem 4 has no map.)

## The four graded problems

| Problem | Example |
| --- | --- |
| Moles to moles | How many moles of Fe₂O₃ form when 0.60 mol of Fe reacts completely? 4 Fe + 3 O₂ → 2 Fe₂O₃ |
| Grams to grams | What mass of Al₂O₃ forms when 5.40 g of Al reacts completely? 4 Al + 3 O₂ → 2 Al₂O₃ |
| Grams to liters at STP, or liters to grams | What volume of O₂, at STP, forms when 24.5 g of KClO₃ breaks down? 2 KClO₃ → 2 KCl + 3 O₂ |
| Backward: from the product wanted to the reactant needed | What mass of Mg is needed to make 10.1 g of Mg₃N₂? 3 Mg + N₂ → Mg₃N₂ |

- **Eight items, two for each problem:** the mole ratio and the answer. One Check judges both, and the first Check counts. An answer that follows correctly from a wrong ratio still counts, so one slip is not charged twice.
- Moles to moles comes first. The other three are in a random order, with no label saying which kind they are.
- The student types the two numbers of the ratio card. The other cards include one that is not needed, so the route has to be chosen.
- Never a 1 to 1 ratio. Only one amount is given, and "reacts completely" is said instead of "in excess".
- Significant figures: explained in one short line, never counted, as in the BCA sims.
- About six reactions of each kind, so a retake is new. None comes from the lesson, a checkpoint or the entrance exam.

## Mistakes the feedback names

| Slip | What the student reads |
| --- | --- |
| Ratio upside down | The moles you have should cancel. Which substance goes on the bottom? |
| Ratio left out, or 1 to 1 | You changed grams to moles and back, but of which substance? |
| Ratio used on grams | Coefficients count moles, not grams. Change to moles first |
| Subscripts used for the ratio | The 2 in O₂ counts atoms in one molecule. The number in front counts moles |
| Molar mass multiplied by the coefficient | A molar mass is for 1 mol. The coefficient is already in the ratio |
| 22.4 used for a solid, or for grams | 22.4 L is for a gas at STP |

## Learning design

**Prerequisites:** balanced equations (Unit 3), molar mass, and the grams, moles and liters roads of the mole map (Unit 2).

**1. Written for a novice.** One new idea. A worked example, a half-finished one, then problems alone. "Mole ratio" is defined on the card where it first appears. Feedback names the slip and the next move.

**2. Cognitive science.** Prediction before the rule, retrieval and spacing (Unit 2 conversions, three weeks later), fading, error analysis after a correct example, mixed problems, first answer counts. No opt out: a wrong answer is put right
before Next, and Show me opens after three misses, then hides the answer before the student writes it.

**3. Dual coding.** The ratio is drawn as particles, once and twice, beside the card. The map lights up each road as its conversion is placed.

## Left out

Particles through the mole ratio, molarity, limiting reactants, percent yield, and adding up molar masses. The next two sims do limiting reactants and percent yield.

## Building it

- Reused: the conversion cards, chain and mole map of the mole conversion packages, the equations and particle pictures of the balancing packages, `scorm.js`. New: a map with two substances, a ratio card made from the coefficients, and the slips above.
- House shell: best score kept, saves in the LMS, runs as a web page, fits a Chromebook, keyboard and touch, dark mode, reduced motion, no em dashes.
- Next: the teacher's review. The prep course and the proposed outline change only when the teacher says so: this sim becomes the core one in week 8, and "particles" comes out of the Unit 4 target and topic 4.2.
