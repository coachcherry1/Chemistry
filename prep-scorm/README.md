# AP Chem Prep: Naming (two 20-minute assignments)

For high-achieving freshmen who most likely have not watched the videos, so each assignment
teaches every rule before asking for it.

| Package | Covers | Screens |
| --- | --- | --- |
| `dist/ap-prep-1-ionic-covalent-v2.zip` | ionic, Roman numerals, covalent, reading charges from the table, formulas | 29 |
| `dist/ap-prep-2-acids-v2.zip` | binary acids, oxyacids, then all types mixed | 26 |

## How each one runs

1. **Worked examples** appear the first time a rule is needed. Each is three short questions, and
   the explanations stay on screen.
2. **Practice is mixed**, never three of one type in a row. Guided steps drop away after two clean
   answers in a row on a type and return after a miss. Part 2 starts with Part 1 skills unguided.
3. **Find the mistake**: three wrong answers from "another student". Which decision went wrong?
4. **Exit check**: four questions with no steps.
5. **Results** by type, with what to review, and an optional bonus round of five harder questions.

## Charges

Main group charges are never listed. A worked example teaches reading them from the group, the
periodic table sits beside every question, and a first wrong answer points to the element's group
rather than giving the charge. The Reference lists only what the table can't show: polyatomic ions,
Ag⁺ and Zn²⁺.

## Score

Sent to the gradebook (0–100) with completion when the exit check is finished.

- Right the first time: full credit. Right after another try: half. Answer shown: none.
- Every question counts equally. Worked examples and the bonus round don't count.
- The best finished attempt is kept if a student starts over.

To change the credit, edit `CREDIT` in `src/js/game.js`.

The 20 minutes is an estimate, not a measurement: time a few students.

Naming rules match the honors activities: Sn and Pb take Roman numerals, Ag and Zn do not, no (aq),
acetic acid either way, nothing typed. The ion list is shorter, and a **Reference** button shows ions,
element names and prefixes because these students have not memorized them.

## Preview, edit, build

- `src/index.html?preview` saves nothing. Add `&part=2` for acids and `&at=15` to open question 15.
- `src/js/content.js`: worked examples, mistakes, which ions and compounds appear.
- `src/js/plan.js`: how many questions and of what kind (`newPlan`).
- After an edit: `node tools/validate.js && ./build.sh`. Bump `SCHEMA` in `game.js` if the plan changes.

`data.js`, `chem.js` and `ptable.js` are copies of the ones in `acids-scorm/`.
