# Learning review: net ionic equations

Reviews against the three checks in `CLAUDE.md` (Learning design), newest first. Not part of the zip.

## 2026-12-28, v7

- Nothing changed for students: the workbench file shared with the balancing packages was updated.

## 2026-12-23, v6 (the teacher chose two changes for each activity)

- **Done, fix 4:** the three predictions are in an order of the student's own.
- **Done, fix 3:** a new ungraded step after the water problem: HCl + NaOH and HNO₃ + KOH side by side after mixing; why is the net
  ionic equation the same? A wrong reason is struck out and answered; the right one strikes the spectators in both equations.
- **Still open:** fixes 6 to 8.

## 2026-12-23, v5 (the teacher: a second try, and one worked example)

- **Done, fix 5:** a wrong choice to a graded question is struck out with its own reason and the student answers again until it is right. Only the first answer counts. The validator checks that every wrong choice has a reason.
- **Done, fix 2:** Pb(NO₃)₂ + KI is worked through the five steps and then poured; the student starts with H₂SO₄ + KOH.
- **Still open:** fixes 3, 4 and 6 to 8.

## 2026-12-23, v4 (the teacher: mistakes first)

- **Done, fix 1:** the acid and base rule now says "when the salt is soluble", in the water step and in Big ideas, so it no
  longer contradicts Ba(OH)₂ + H₂SO₄. The validator fails if "every strong acid" returns.
- **Still open:** fixes 2 to 8 below.

## 2026-12-23, v3 as merged (full review; nothing changed yet)

The entries below are from the build. This one looks at the finished package again, with counts from running the
package's own code. Closed since v1: ion charges (the class knows them) and the labels on tiny ions (now beside the ion).

### 1. Written for a novice chemist

- **Strong:** one outcome per part (a solid, water, nothing), with the same five steps every time. "(aq)", "spectator",
  "complete ionic" and "net ionic" are explained where they first appear. Hints are on the lesson problems and gone from
  the graded ones. Each step asks only for its new idea.
- **Missing:**
  - **The acid and base rule is too broad.** Big ideas and the water step say every strong acid with every strong base gives
    H⁺(aq) + OH⁻(aq) → HOH(l). The last graded problem, Ba(OH)₂ + H₂SO₄, is the exception: BaSO₄ is a solid too. A
    student who trusts the rule is wrong on the challenge, and then reads the rule again on the results page.
  - The five steps are never worked through once. The first full problem has hints, but the student does all of it.
- **Proposed fix:** (1) add "when the salt is soluble" to the rule in both places. (2) Work Pb(NO₃)₂ + KI with Show step,
  then let the student do the water and no-reaction problems with the hints.

### 2. Cognitive science

- **Strong:** generation (Pour is locked until a prediction is made); interleaving (3 solids, 2 waters, 2 no reactions and the
  challenge); spacing (balancing from package 1 and solubility from package 3 in every problem); calibration; no lesson reaction
  is graded; nothing gives a no-reaction problem away.
- **Missing:**
  - Elaboration (still open from v1): no one is asked why an ion is a spectator, or why different acids and bases share one
    net ionic equation.
  - The right prediction is always the first choice, in all three pours.
  - A wrong answer to a graded question shows the right one, with the same explanation for every wrong choice.
  - No check before the graded part, so a student can reach it still splitting solids into ions.
- **Proposed fix:** (3) one "why" question: HCl + NaOH and HNO₃ + KOH have the same net ionic equation; which reason is
  right? (4) Shuffle the predictions. (5) Strike out a wrong choice with its own feedback and let the student answer again;
  only the first counts. (6) Move the "which picture" question to a checkpoint after Part 1.

### 3. Dual coding

- **Strong:** the best of the four. Every reaction has its beaker, to scale, beside its equations. All four graded questions
  have pictures. Students go from a formula to a picture (the cards and question 1) and from a picture to words (question 2).
- **Missing:**
  - Since v2 the split drill shows its picture only after the answer, so the lesson no longer practises reading a picture
    into words; the first time is graded.
  - The struck-out spectators in the equation and the moving ones in the beaker are linked only by a button the
    student has to press.
- **Proposed fix:** (7) make one or two split cards start from the beaker ("which substance is this?"). (8) When a problem is
  finished, ring the spectators in the beaker by itself for a few seconds.

### If only three are done

(1) the acid and base rule, (2) one problem worked through, and (3) the "why" question.

## 2026-11-14: v3 (zip only; SCHEMA unchanged), the teacher's second look

- **Water looked wrong, and the H swelled when H⁺ joined OH⁻ ("almost comical").** OH⁻ and HOH are now drawn the same way:
  the O (137 pm in OH⁻, 140 pm in water) with each H at 31 pm, the size of the H⁺ dot, on the O's surface; water bent at
  104.5°. Joining adds an H and nothing changes size. The validator checks the three H are the same size.
- **Spectators were trapped under the solid.** A free particle under a settling unit or the heap is lifted out above it;
  the walkthrough checks every beaker it plays, and 278 mixes run to the end leave none trapped.
- **The ions' names overlapped on the heap.** A settled solid now carries one name, such as BaSO₄(s), over the heap
  (dual coding: the formula on the picture).

## 2026-11-14: v2, after the teacher's first look

The teacher could not finish v1 and asked for these changes; each is made.

- **The complete ionic step was busywork** (counting ions and clicking charges again after the molecular equation was
  already balanced). Now the student only decides, for each substance, *splits into ions* or *stays together*; it is
  then written that way by itself, coefficients in front. The decision is the chemistry; the counting was not.
- **The net ionic step asked again what was already struck out.** Now it starts with what is left, coefficients first and
  with states; the student writes it in lowest whole numbers, or says no reaction when nothing is left.
- **Water drawn like an ion.** HOH is now the covalent molecule: O and two H at their van der Waals radii, bent at 104.5°.
- **Poured ions arrived in a clump.** They now enter spread across the surface, each moving its own way.
- **Too small.** Names sit beside the ions, never inside them; the beakers are about half again as large, the picture cards
  take the full width (the table is not needed there), the questions show their pictures two by two, and the text is larger.
- **"Strong electrolyte"** is not the class's term: it is gone from every student screen, and the validator bans it.
- **Ion charges:** the class knows them, so no table of charges is added (the open question from v1 is closed).

### 1. Write for a novice chemist

- Strong: the steps ask only for the new idea of each step (does it split; which ions are spectators; lowest terms).
- Watch: with the charges written for them, students no longer practise writing ions here. That is the teacher's choice
  (they know their charges); the ionic naming package is where it is practised.

### 2. Use the best cognitive science

- Strong: the effort is now on the chemistry, not the interface (desirable difficulty); each step still counts its first answer.
- Watch: the net ionic step is quick when nothing reduces (Check confirms it is already in lowest terms). It still catches
  the real slip (2 H⁺ + 2 OH⁻ → 2 HOH) and the no-reaction decision.

### 3. Dual-code everything

- Strong: the water molecule now looks like what it is; the split drill draws every substance in water after the answer,
  so the words and the picture meet on every card.

## 2026-11-14: v1, as first built

Prerequisites named in the plan: ion names and charges (the ionic naming package), balancing with the inventory
(packages 1 and 2), the solubility rules (package 3).

### 1. Write for a novice chemist

**Strong**

- One new idea per part: what dissolved means, a solid forms, water forms, nothing happens.
- Each term is defined in plain words where it first appears: "(aq)" in step 1, "spectator" in the step 3 instructions
  and the prediction feedback, "complete ionic" and "net ionic" in the rung that asks for them. All of them stay in reach
  in Big ideas at the end.
- The split drill opens with a worked example (Na₂SO₄, filled in and explained). The three lesson problems have a hint
  line on every step; the graded set has none.
- The five steps are named the same way everywhere and stay on screen as the strip.
- Feedback names the slip and the next move: the coefficient left out ("3 CaCl₂ gives 3 × 2 = 6 Cl⁻"), a wrong charge
  (with the ion's name), a solid or water split into ions, a non-spectator struck out (and what it became), a
  spectator kept, not in lowest terms (divide by what), the wrong state.

**Missing, with a proposed fix**

- **Ion charges are not on screen.** The solubility table shows the polyatomic ions with their charges, but not Al³⁺,
  Fe²⁺, Zn²⁺ and the like. A student who has not mastered charges fails the complete ionic step for that reason, not the
  new idea. Proposed fix (the teacher to decide): an "Ions" tab in the reference with the positive ions and their
  charges, in the lesson only, or everywhere.
- The word "electrolyte" is never used. Is the class term "strong electrolyte" wanted? It could go in step 1 and Big ideas.

### 2. Use the best cognitive science

**Strong**

- Generation: a prediction comes before every pour; Pour stays locked until it is made.
- Retrieval and calibration: the first answer to each of 44 items counts; the questions are not answerable from the screen
  above them.
- Interleaving: the graded set mixes solids, water, no reaction and the challenge, so the student must decide which it is.
- Spacing: every problem balances on the package 1 workbench and reads the package 3 solubility rules.
- Plan for error: every wrong choice is a known misconception (ions in a 1 : 1 ratio, ions still joined, a solid where
  nothing forms, the complete ionic equation offered as the net one, 2 H⁺ + 2 OH⁻ → 2 HOH).
- No opt out: after a miss the student keeps going until the step is right; Show me only after three misses.
- Desirable difficulty: the steps never reveal a no-reaction problem; no lesson reaction is graded.

**Missing, with a proposed fix**

- Elaboration: the "why" questions are only in the feedback. A short "why is K⁺ a spectator?" choice in a checkpoint
  question could be added if the teacher wants more.

### 3. Dual-code everything

**Strong**

- Every reaction, lesson and graded, is shown in the beaker beside its complete and net ionic equations, labels on the
  ions themselves, drawn to scale with a scale bar.
- Both directions: picture to words in the split drill (count the ions in the picture, write the split), words to
  picture in the picture cards and the first graded question (pictures as choices).
- Every question that names a mix draws it (the two solutions before mixing, or the beaker after).
- The pictures carry meaning: the counts are the formula's ratio, the solid has the formula's ratio, the spectators can be
  ringed, a new water molecule is ringed in green.

**Missing, with a proposed fix**

- The tiniest ions (Al³⁺, Mg²⁺, Cu²⁺) carry labels that are hard to read at their true size; tapping names them. If the
  teacher finds this a problem, the labels could sit beside the smallest ions instead of inside them.
