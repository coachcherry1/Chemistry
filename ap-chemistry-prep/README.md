# AP Chemistry Prep for Rising Sophomores

Materials for the spring program that gets freshmen ready to take AP Chemistry as sophomores. Early February to the entrance exam in the second half of April,
mostly self-paced, four units: **nomenclature, moles, reactions, stoichiometry**. The goal is the fundamentals AP assumes, without taking more time than
the 2.5 months allow. **This is a base outline (version 0.1) for you to react to**; everything is meant to be changed.

## Start here

| If you want to... | Open |
| --- | --- |
| See the whole plan, unit by unit, with what to watch and which sim to assign | [`OUTLINE.md`](OUTLINE.md) |
| See the week-by-week schedule and how self-pacing works | [`SCHEDULE.md`](SCHEDULE.md) |
| See which simulations exist, which topics have none, and what to build next | [`SIMULATIONS.md`](SIMULATIONS.md) |
| Set up the Schoology course (folders, items, upload order) | [`SCHOOLOGY-COURSE-MAP.md`](SCHOOLOGY-COURSE-MAP.md) |
| Grab the SCORM zips and handouts to upload | [`schoology-upload/`](schoology-upload/) |
| Find the videos, textbook pages and free sims (all links checked) | [`RESOURCES.md`](RESOURCES.md) |
| See the entrance exam blueprint, sample questions and placement options | [`ENTRANCE-EXAM.md`](ENTRANCE-EXAM.md) |
| Print or send the outline as a Word file | [`AP-Prep-Outline.docx`](AP-Prep-Outline.docx) |

## The plan in one table

| Weeks | Unit | Core simulations ready now | Still to build |
| --- | --- | --- | --- |
| 1 to 3 | 1. Nomenclature (ionic, transition metals, polyatomic, covalent, acids) | 9 | Polyatomic ion drill (G3) |
| 4 to 5 | 2. Moles (grams, particles, liters at STP) | 3 | none |
| 6 to 8 | 3. Reactions (writing, balancing, types, predicting, activity series, solubility) | 5 | Writing equations from words (G4); predicting synthesis, decomposition and combustion (G5) |
| 9 to 10 | 4. Stoichiometry (mole ratios, **BCA tables**, percent yield) | 3 | Mole ratio chains (G2) |
| 11 | Review and the practice exam | | |
| 12 | **Entrance exam** | | |

## What I need from you

These decide what I do next. Short answers are fine.

1. **Dates and time.** Is Monday, February 1 the start, and is the exam week of April 19 right? About how much independent time a week should I plan for (I assumed 60 to 90 minutes)?
2. **Stretch or out?** I put net ionic equations, empirical and molecular formulas, hydrates, molarity and the two virtual labs in as **stretch only**, and left redox and solutions out. Right?
3. **Which new sim next.** The BCA tables and percent yield packages are built. I recommend the polyatomic ion drill (G3) next, then predicting the other reaction types (G5).
4. **The exam.** Cut score and placement option (A, B or C in `ENTRANCE-EXAM.md`), retake rule, and whether the polyatomic ion list is provided.
5. **Notes and paper practice.** Which of your existing packets and problem sets go with which topic? I have not linked any (they are in your School_Stuff repository, not this one).
6. **Times.** Several simulation times are my estimates; tell me the real ones after you run them and I will fix the plan.
7. **Unit gates.** Should a student have to finish a unit before the next opens, or is it open all along (see `SCHEDULE.md`)?
8. **Naming: long or short versions?** Unit 1 now has both the 30-minute honors sims (Ionic or Covalent?, Acids) and the 20-minute versions made for this course (`naming-prep-scorm/`, Parts 1 and 2). They cover the same topics. I recommend assigning the 20-minute pair and keeping the long ones for students who need more practice; that would bring Unit 1 from about 190 to about 130 minutes. Nothing is removed until you say so, and the week 3 schedule still lists the long ones.

## How the folder is built

`sims.json`, `resources.json` and `plan.json` hold the data. `build.py` turns them into `OUTLINE.md`, `RESOURCES.md`, `SCHOOLOGY-COURSE-MAP.md`, the tables in
`SIMULATIONS.md`, `upload-manifest.csv` and the `schoology-upload/` folder, so the documents cannot disagree about a file name or a link.
To change the plan, edit the JSON (or the hand-written `SCHEDULE.md`, `ENTRANCE-EXAM.md`, `README.md` and the gap text in `SIMULATIONS.md`) and run

```bash
python3 build.py
```

`OUTLINE.md` is rewritten only by `python3 build.py --outline`, so a rebuild never changes the outline people are reading. Run `build.py` again whenever a package in the repository is
rebuilt, so `schoology-upload/` holds the newest zip. The Word file is made with
`pandoc` (see the end of `build.py`'s sibling script `make-docx.sh`).
