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
| 1 to 3 | 1. Nomenclature (ionic, transition metals, polyatomic, covalent, acids) | 7, and 3 for extra practice | none |
| 4 to 5 | 2. Moles (grams, particles, liters at STP) | 3 | none |
| 6 to 8 | 3. Reactions (writing, balancing, types, predicting, activity series, solubility) | 6 | Predicting synthesis, decomposition and combustion (G5) |
| 9 to 10 | 4. Stoichiometry (mole ratios, **BCA tables**, percent yield) | 3 | none (Mole Ratios, G2, is built but not in the course yet) |
| 11 | Review and the practice exam | | |
| 12 | **Entrance exam** | | |

## Decided (December 29, 2026)

- **Dates, tentative:** start Monday, February 1, 2027; entrance exam the week of April 19.
- **Entrance exam:** students get the polyatomic ion list. 70% or above places a student. No retakes.
- **Naming:** students do the 20-minute versions (`naming-prep-scorm/`, Parts 1 and 2). The three 30-minute sims (Naming Ionic Compounds, Ionic or Covalent?, Acids) are extra practice.

## What I need from you

These decide what I do next. Short answers are fine.

1. **Time.** About how much independent time a week should I plan for (I assumed 60 to 90 minutes)?
2. **Stretch or out?** I put net ionic equations, empirical and molecular formulas, hydrates, molarity and the two virtual labs in as **stretch only**, and left redox and solutions out. Right?
3. **Mole Ratios (G2),** about 8 minutes, is built: `chemistry/stoichiometry/mole-ratios-scorm/`. When you have tried it, should it take the place of Stoichiometry Conversion Practice (about 25 minutes), which would become extra practice?
4. **Core simulations.** Must a student finish them to take the entrance exam?
5. **Notes and paper practice.** Which of your existing packets and problem sets go with which topic? I have not linked any (they are in your School_Stuff repository, not this one).
6. **Times.** Several simulation times are my estimates; tell me the real ones after you run them and I will fix the plan.
7. **Unit gates.** Should a student have to finish a unit before the next opens, or is it open all along (see `SCHEDULE.md`)?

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
