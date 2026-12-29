# Electron Configurations (AP chemistry, SCORM 1.2)

Fluency with ground-state electron configurations of atoms and ions, read from the periodic table, with an orbital diagram
drawn from every answer so that shell, subshell and orbital stay distinct. About 10 to 12 minutes (an estimate; not yet timed
with a class). No honors chemistry needed.

**Web version (GitHub Pages, once merged into `main`):**
https://coachcherry1.github.io/Chemistry/ap-chemistry/atomic-structure/electron-configurations-scorm/src/index.html

**Schoology:** upload `dist/electron-configurations-v4.zip` as a SCORM package. It reports a score from 0 to 100 and marks itself
completed at the results screen; no mastery score. Retakes keep the best score.

## What students do

1. **See the orbitals:** an orbital is the region with a 90% chance of finding the electron. The hydrogen atom's orbitals, each with its 90%
   boundary drawn as a soft-edged, see-through shape around the dots, all at one scale. Predict 2s from 1s, then see 1s, 2s and 3s; click the three 2p boxes to see theirs (any
   box from 1s to 3d works, and the picture turns); then pick 2s out of four.
2. **Shell, subshell, orbital:** one definition at a time with an example outlined on the diagram of P, then the student clicks one;
   then what each part of 3p³ means.
3. **Read the periodic table:** S worked, As finished by the student (4s, then 3d, then 4p), then its valence electrons, counted from the written
   configuration (the diagram is drawn after the first answer).
4. **Ions:** S²⁻ worked; predict which electrons Fe loses from its written configuration (3d last, no diagram), then watch them leave 4s; Zn²⁺ alone, in noble gas form.
5. **Graded set:** 10 mixed questions, one of each type, with a plain periodic table: a complete configuration, a noble gas form, a
   main-group ion, a transition metal ion, which subshell loses electrons first, the element from its ion's configuration, naming an
   outlined part of the diagram, finding a part, valence or core electrons, the same configuration as a noble gas. Which subshell loses
   electrons first (always a transition metal, so 3d or 4d is written last) and the electron counts are asked from the written configuration;
   the diagram is drawn after the first answer.
6. **Results**, with each missed question explained and drawn. A retake starts at a new graded set.
7. **Extra practice** (optional, never graded): endless questions of the kinds chosen.

## Grading

One point a question. The first Check or Submit answer counts. A wrong answer gets a message that names the slip and is put right
before Next (Show me after three misses). Not counted: an empty or unfinished entry, a right answer in the wrong form, and a right
answer with 3d written before 4s (the student is asked to rewrite it).

## Teacher's choices

- Shell and subshell are the words (the College Board's). Energy level and sublevel are named once, where each is defined.
- 4s is written before 3d. The subshell sequence comes only from the periodic table; no diagonal-arrow diagram.
- No photoelectron spectra. No exceptions to the aufbau order, no f subshells, no quantum numbers.
- Arrows in the boxes, one per orbital before they pair: explained in one line, never graded.

The multiple-choice questions were checked against past AP multiple choice, Dec 2026. `PLAN.md` has what the exam asks and why.

## Teacher links

`src/index.html?step=<clouds, words, read, ions, set, results or practice>`; `?step=set&seed=<n>&question=<1 to 10>` opens a question of any
student's set. Nothing is saved from these links.

## Files

`model.js` (configurations, reading what is typed, judging, the named slips), `clouds.js` (the orbitals, sampled from the hydrogen wavefunctions; its light map is baked in Blender by `build/light.py`, not needed to build the zip), `diagram.js`, `ptable.js`, `problems.js` (the types, pools and
the set), `ask.js` (one question on screen), `steps.js` (the lesson), `app.js`, `elements.js`, `config.js`; `util.js` and `scorm.js` are the
nuclear packages' files unchanged. Before a commit: `node tools/validate.js`, `node tools/answer-key.js > ANSWER_KEY.md`, `./build.sh`,
`node tools/walkthrough.js`, `node tools/layout.js`.
