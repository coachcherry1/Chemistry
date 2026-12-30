# Writing equations from words: plan for one SCORM package (AP prep program and honors chemistry)

Status: **approved and built 30 December 2026** as `writing-equations-scorm/` (zip v1). Fills gap G4 of `ap-chemistry-prep/SIMULATIONS.md`.

**The teacher's answers (they win over anything below):**

1. Yes, students type the formulas.
2. Yes, it comes after the balancing sim.

**Changed while building:** the contrast in step 1 is magnesium bromide, not calcium bromide, because calcium bromide is one of the graded sentences. "Decomposes" is explained beside
its sentences. Show me hides the answer again before the student writes. In exactly one of the four graded sentences what forms comes first.

**Key objective:** read a sentence that describes a reaction and write its balanced equation.

- **Folder:** `chemistry/reactions/writing-equations-scorm/`, one package.
- **Time:** 10 minutes (the teacher's limit), of which about half is the four graded equations. An estimate until students are timed.
- **Where it goes:** after `balancing-particles-scorm/`, in week 7 of the proposed outline. Ten minutes does not leave room to teach balancing as well.

## What AP asks for

Checked against the course description and the released free-response papers and scoring guidelines, 2015 to 2026.

- The course description asks students to write a balanced equation from information about the reactants or the products (4.2.A).
- An equation is worth one point, and it must be balanced with the right formulas.
- Every year from 2021 to 2026 the guidelines say "state symbols not required". So the activity does not ask for them.
- The sentence is ordinary English ("decomposes to form"), and the student decides what goes on each side.

## Questions for the teacher

1. **Do students type the formulas?** The plan says yes: AP and the entrance exam both make them write formulas. Subscripts drop by themselves as they type. The other way is to build them from tiles, which is slower and gives hints.
2. **Is it right to put it after the balancing sim,** so that this one only practices balancing? In the proposed outline, balancing would come first (week 6) and writing equations second (week 7).

## The steps

| Step | Time | What students do | Why it is there |
| --- | --- | --- | --- |
| 1. Elements on their own | 1 min | Type five: hydrogen gas, copper metal, bromine, nitrogen gas, sodium metal. The picture draws what was typed: Br is one atom, Br₂ is a pair. Then one contrast: bromine, and the bromine in calcium bromide | Retrieval. The commonest slip is Br for Br₂ |
| 2. Watch one | 1 min | Sodium metal reacts with chlorine gas to form sodium chloride. One step at a time, and the student answers before each step shows: which side, each formula, balance | Worked example |
| 3. Finish one | 1 min | Aluminum metal reacts with iodine to form aluminum iodide. The left side is given; the student writes the product and balances | Fading |
| 4. Read the sentence | 1 min | Two sentences, only what goes on each side. "Hydrogen bromide forms when hydrogen gas reacts with bromine" (the product comes first). "Butane, C₄H₁₀, burns to form carbon dioxide and water" (the oxygen is not mentioned) | Two ways a sentence hides the equation |
| 5. Find the mistake | 45 s | Zinc metal reacts with iodine to form zinc iodide. A student wrote Zn + 2 I → ZnI₂. It is balanced, so what is wrong? Fix it | Error analysis, after correct examples |
| 6. Graded equations | 5 min | Four, from the sentence alone | Below |
| 7. Results | 15 s | Formulas and balancing scored apart, every equation shown with its picture | Calibration |

**The steps in every problem, on screen:** 1. Write each formula, on its side of the arrow. 2. Balance.

## The four graded equations

- **Eight items: two for each equation,** formulas (every formula right, on the right side, nothing missing) and balancing. It is the split the entrance exam uses.
- One of each kind, in mixed order. Students are never told the kinds, and no reaction type is named.

| Kind | Example |
| --- | --- |
| Two elements form a compound | Chromium metal reacts with chlorine gas to form chromium(III) chloride. |
| One compound breaks down | Sodium chlorate decomposes to form sodium chloride and oxygen gas. |
| Something burns | Heptane, C₇H₁₆, burns to form carbon dioxide and water. |
| Two compounds, with a polyatomic ion that needs parentheses | Magnesium chloride reacts with silver nitrate to form silver chloride and magnesium nitrate. |

- The products are always named, as on the entrance exam. In at least one of the four, the product comes first in the sentence.
- The first Check of each part counts. A formula mistake is put right before balancing, so it does not cost the balancing point too.
- About six sentences of each kind, so a retake is new. None comes from the lesson, the balancing sim, or a checkpoint or entrance exam question.
- Carbon compounds are given with their formula, because students have not learned those names.
- The periodic table and the polyatomic ion list are one tap away, as on the entrance exam.

## Mistakes the feedback names

| Slip | What the student reads |
| --- | --- |
| Br for Br₂ | An element on its own that comes in pairs is written as a pair |
| NaCl₂, because chlorine gas is Cl₂ | The pair is only for the element on its own. In a compound, the charges set the subscripts |
| MgNO₃₂ or MgNO₃ | The charges do not cancel yet, or the parentheses are missing |
| Iron(II) for iron(III) | The Roman numeral is the charge |
| A product on the left, or oxygen left out | Which words in the sentence say what forms? What does "burns" add? |
| A subscript changed to balance | That is a different substance. Only the numbers in front change |

## Learning design

**Prerequisites:** naming (Unit 1), the 20 polyatomic ions, and balancing. Only two ideas are new: an element on its own may be a pair, and "burns" means it reacts with O₂.

**1. Written for a novice.** One idea a step, a worked example first, two named steps that stay on screen. Feedback names the slip and the next move.

**2. Cognitive science.** Retrieval (names and ions from Unit 1, typed and not picked), spacing (a week after balancing, three after naming), generation (an answer before each reveal), fading, contrast, error analysis,
mixed problems, first answer counts. No opt out: a wrong answer is put right before Next, and Show me opens after three misses.

**3. Dual coding.** The particle boxes draw what the student wrote, right or wrong, so NaCl₂ shows its extra atom. In the graded part the picture comes after the Check, so it is not a hint.

## Left out

State symbols, reaction types, predicting products, net ionic equations, and teaching balancing.

## Building it

- Reused: the equation model, particle drawings and `scorm.js` of the balancing packages; the way the polyatomic ion sim reads typed formulas; the periodic table. New: reading a whole typed equation, naming its slips, and the sentences.
- Water is written H₂O; HOH is accepted.
- House shell: best score kept, saves in the LMS, runs as a web page, fits a Chromebook, keyboard and touch, dark mode, reduced motion, no em dashes.
- After approval: build, test, then the teacher's review. It goes into the prep course and the proposed outline then.
