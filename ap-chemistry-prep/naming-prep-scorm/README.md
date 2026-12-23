# AP Chem Prep: Naming (two 20-minute assignments)

For high-achieving freshmen who most likely have not watched the videos, so each assignment
teaches every rule before asking for it.

**Web versions** (run without Schoology; progress saves in the browser):
<https://coachcherry1.github.io/Chemistry/ap-chemistry-prep/naming-prep-scorm/src/index.html> (Part 1) and <https://coachcherry1.github.io/Chemistry/ap-chemistry-prep/naming-prep-scorm/src/part-2.html> (Part 2)

| Package | Covers | Screens |
| --- | --- | --- |
| `dist/ap-prep-1-ionic-covalent-v3.zip` | ionic, Roman numerals, covalent, reading charges from the table, formulas | 29 |
| `dist/ap-prep-2-acids-v3.zip` | binary acids, oxyacids, then all types mixed | 26 |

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
periodic table sits beside every naming, formula and sorting question, and a first wrong answer points to the element's group
rather than giving the charge. The Reference lists only what the table can't show: polyatomic ions,
Ag⁺ and Zn²⁺.

## Score

Sent to the gradebook (0–100) with completion when the exit check is finished.

- Right the first time: full credit. Right after another try: half. Answer shown: none.
- A click only selects a choice; **Submit answer** grades it.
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
- After an edit, in this folder:

```bash
node tools/validate.js                    # content, tiles, 1000 random runs of each part
node tools/answer-key.js > ANSWER_KEY.md
./build.sh                                # both zips into dist/
node tools/walkthrough.js                 # plays both zips with a fake LMS, right and with mistakes
node tools/layout.js                      # fits a Chromebook; nothing cut off down to a phone
python3 ../build.py && python3 ../../tools/build_index.py   # refresh the upload folder and the index
```

Bump `SCHEMA` in `game.js` if the plan changes.

`data.js`, `chem.js` and `ptable.js` started as copies of the ones in
`chemistry/nomenclature/acids-scorm/`; here their messages have no em dashes.
