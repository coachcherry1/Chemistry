# Polyatomic ions in three days (honors chemistry and the AP prep program)

SCORM 1.2 package for Schoology: one package, opened on three days, about 18, 8 and 7 minutes (estimates). It teaches the class's 20 polyatomic ions
and comes before the naming activities, which use them but do not teach them. The plan and the teacher's answers are in `../PLAN-polyatomic-ions.md`.

**Web version:** https://coachcherry1.github.io/Chemistry/chemistry/nomenclature/polyatomic-ions-scorm/src/index.html
(shows the version on `main`)

**Upload to Schoology:** `dist/polyatomic-ions-v1.zip`

## What students do

| Day | Steps | Graded |
| --- | --- | --- |
| 1 Learn | One piece with one charge; six -ates; six more ions worked out by counting O; is it always four?; eight on their own; all 20 mixed, both ways | no |
| 2 Pull them back | All 20 from memory, the way that was harder on Day 1; five everyday compounds with an ion inside | no |
| 3 Quiz | 20 typed questions, one for each ion, 10 each way | yes |
| Later | Results; 10 questions on the ions missed most; a sprint against the clock with the best time kept | no |

- **Everything is typed.** A formula is written as SO4 and reads SO₄ as it is typed; the charge is a separate choice (1+, 1−, 2−, 3−).
- **A miss** gets one line on what went wrong and one more try, then the ion's card. The box is gone while the card is up, so nobody copies it. The ion comes back
  three or four questions later. "I don't know" shows the card at once.
- **Sent back, not counted:** a blank, no charge chosen, a small letter for a capital, a zero for an O, the elements in another order, a misspelled name.
- **Separate days are recommended, never forced.** On the same day the screen says why tomorrow is better, with a button to start anyway. The results say how many days were used.

## Grading

- 20 questions, one point each. Score = right the first time / 20, sent as 0 to 100 after every question; retakes keep the best.
- **The right atoms with the wrong charge are wrong,** with no half credit (the teacher).
- During the quiz the feedback names no other ion and shows no other formula, because it would answer another question of the same quiz. The other days are closed until it is finished.
- Missed ions come back once at the end; that does not count. A retake asks every ion the other way round.
- The score is sent on Day 3 only. The activity is completed when the quiz is finished.

## Teacher links

- `src/index.html?step=<id or number>` opens one step (ids: piece, ates, count, four, eight, mix, cold, real, quiz, results, more). Nothing is saved or sent.
- `?step=count&stage=<1 to 6>`, `?step=eight&stage=<1 to 4>` and `?step=real&stage=<1 to 5>` open one screen of a step.
- `?step=quiz&seed=<n>&question=<1 to 20>` opens one question of one student's quiz. `ANSWER_KEY.md` has seed 1 in full.

## How it is built

- `ions.js` is the list: formula, charge, name, hints and card line of each ion. **Never change its order:** saves hold places in it. A new ion goes at the end, with `SCHEMA` raised.
- `judge.js` judges what was typed and names the slip. `sched.js` holds the piles, the quiz and the retake. `draw.js` draws an ion from its formula. `ask.js` is one question and a pile
  of them; `steps.js` the steps; `app.js` the order, saving, days and scoring.
- `util.js` is the balancing packages' file unchanged (the validator checks). `scorm.js` is this package's own: every exit is a suspend exit, because the work goes on for days.
- The validator types the 20 ions again and compares them with the list and with `../ionic-naming-scorm/`, judges about 11,000 wrong answers, and plays 1,000 students through all three days.

## Before every commit

```bash
node tools/validate.js                    # must pass
node tools/answer-key.js > ANSWER_KEY.md
./build.sh                                # zip into dist/
node tools/walkthrough.js                 # Playwright, fake LMS; SHOTS=dir DARK=1 optional
node tools/layout.js                      # Playwright: fits a Chromebook
```
