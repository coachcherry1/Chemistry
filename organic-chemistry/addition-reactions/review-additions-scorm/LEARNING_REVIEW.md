# Learning review

## 2026-12-21: zip v2, the teacher's notes on the choices (check 3)

- **The teacher saw:** in "What does 2-ethylbut-1-ene give with HBr and ROOR?" two of the three choices were drawn tiny; in "What
  is the major product of (R)-2-bromobutane with NaCN?" the nitrile choices were redrawn turned round, with C1 out of the page,
  which made the question harder than the chemistry (effort spent on the interface, not on SN2).
- **Fixed:** one molecule in a choice is drawn full size; every choice is drawn in the question's own frame, the atoms it shares
  with the drawn molecule where they were, and the group that took the leaving group's place on the wedge or dash (the CN where
  the Br was, on a dash: inversion reads at a glance). The same rule now holds in every checkpoint of the unit, and the validator
  fails when a choice cannot be laid in its question's frame.
- **Still to watch:** a choice that cannot share the frame (a chain cut from a ring by ozone, or a cis alkene from a zigzag) is
  drawn on its own, turned to match as nearly as it can.

## 2026-12-21: the build of zip v1 (SCHEMA 1), against the three checks

Read from the code and the question pool as built, and from answering every question at Chromebook size; not from watching
students.

### 1. Write for a novice chemist

- **Strong:** every question names its molecules and draws them; the words are the unit's and the substitution and elimination
  activity's (the function of the reagent by its four names, Zaitsev, Hofmann, back-side attack); every wrong choice has its own
  feedback naming the slip; the explanation after the right answer gives the reason. The intro says the review counts and how the
  first answer, the returns and the best score work.
- **Missing:** a review has no worked examples by design; a student who is lost on a topic has only the feedback and the results'
  "go back to" line.
- **Proposed:** none for the review itself; the "go back to" lines name the module and step for every topic.

### 2. Use the best cognitive science

- **Strong:** retrieval of the whole unit and of chapter 7 (a third of every run), interleaved with no two questions of a topic in
  a row and an order of the student's own; spacing within the run (a missed question returns four questions later, at most twice);
  calibration (the first answer counts, results by topic); elaboration (why questions, claim and reason); no opt out (answer until
  right, and a missed question must be answered again later); plan for error (named errors as choices); a short lock after a
  wrong answer so the feedback is read; a new draw on every retake from a pool twice the size of a run.
- **Missing:** only one graded build and one graded drawing are guaranteed per run.
- **Proposed:** if the teacher wants more production, raise the build quota (the pool has four builds and two drawings).

### 3. Dual-code everything

- **Strong:** every molecule and product is drawn from the model (additions from `add.js`, substitutions and eliminations from the
  SN1/SN2 activity's React), intermediates are drawn (bromonium ion, carbocation, epoxide), syntheses are drawn start to target;
  pictures of syn and anti addition and of H₂ on a metal carry their labels.
- **Missing:** a question about a mechanism step is drawn as a structure, but only the two graded drawings show arrows.
- **Proposed:** an explanation could play the mechanism after the right answer (the shared player can), if the teacher wants it.
