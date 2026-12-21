# Addition Reactions 3: Through a Bridge

**Web version** (runs without Schoology; progress saves in the browser): <https://coachcherry1.github.io/Chemistry/organic-chemistry/addition-reactions/bridged-additions-scorm/src/index.html>
(GitHub Pages shows only `main`: the address works once the branch is merged.)

A SCORM 1.2 activity for Schoology, for the organic chemistry elective (Klein, *Organic Chemistry*, 4th edition, sections 8.7,
8.10 and 8.11). Module 3 of six in the addition-reactions unit (`../PLAN.md`): Br₂ and Cl₂, halohydrin formation,
oxymercuration-demercuration and anti dihydroxylation, everything that goes **through a bridge**. About 40 minutes. Same look,
controls, saving and grading as modules 1 and 2.

**The teacher's idea runs it: carbocation, bridge or one step.** This module fills the bridge column of the chart (a drawer on
every step), and its product builder asks the path first, mixing module 2's carbocation reactions with this module's bridges.

---

## What students do

| Part | Steps | What happens |
| --- | --- | --- |
| 1 Bromine makes a bridge | 6 + checkpoint | **From memory** (never graded): Markovnikov, a racemic mixture, SN2's back-side attack, enantiomers, polarizability. **A puzzle**: predict what Br₂ and cyclohexene would give through a carbocation (cis and trans); the experiment finds only trans, the cis product drawn and struck out; the word *bridge*. **Bromine becomes an electrophile**: predict where Br₂'s electrons go, then slide Br₂ down onto a π bond and watch its electron cloud move to the far Br (δ+ near, δ− far); *induced dipole*. **The bromonium ion**: the three arrows of step 1, worked on cyclohexene (played), one arrow given on (Z)-but-2-ene, then 2-methylpropene alone; *bromonium ion*. **Back-side attack: anti addition**: predict the face, then open the bromonium ion of (Z)-but-2-ene in 3D (Br⁻ comes in from the back side and the carbon's groups swing over); draw the opening on cyclohexene (one arrow given) and propene; *anti addition*, *back-side attack* recalled. **Either carbon, either face**: predict, then open the bridge of (Z)-but-2-ene at C2 and at C3 in 3D: the two anti products are a pair of enantiomers, formed equally (a racemic mixture); sort six anti additions into a pair of enantiomers or one product with no chirality centre. **Checkpoint 1** (4). |
| 2 Water opens it, and two more bridges | 6 + checkpoint | **Halohydrins**: predict where the OH goes; a bromonium ion drawn among many water molecules and one Br⁻, the larger δ+ on the more substituted carbon; *bromohydrin*; the three steps worked on 2-methylpropene, then drawn on 1-methylcyclohexene. **The mercurinium ion**: predict the alcohol from 3,3-dimethylbut-1-ene; the mercurinium ion (shown), water opening it (played), NaBH₄ replacing the Hg (shown), beside H₃O⁺ on the same alkene rearranging; *mercurinium ion*, *oxymercuration-demercuration*. **The protonated epoxide**: predict the faces; the epoxide (shown), its protonation, opening and deprotonation (played), then drawn on (Z)-but-2-ene; *peroxy acid*, *epoxide*, *protonated epoxide*. **Three bridges, one rule**: the three bridges of cyclohexene side by side, each matched to its reagents and its product. **Carbocation or bridge?** six builds (worked, partly worked, then four alone) mixing bridges with HBr through a carbocation. **Checkpoint 2** (5). |

**The builder** asks the path first (carbocation, bridge, or HBr with peroxides). Through a bridge: the bridge is drawn; where two
different groups add, the student clicks the carbon the nucleophile attacks; the product is drawn with its carbons lettered a
and b, and the student sets each new bond in the page, on a wedge or on a dash, and adds the enantiomer if it forms. Check names
the slip: the wrong path, the nucleophile on the less substituted carbon, a syn product, a wedge on a carbon that is not a
chirality centre, the enantiomer missing, or an enantiomer added to a compound that has none.

**Graded (9):** Checkpoint 1 draws 4 (a why question, a vocabulary question and a graded arrow drawing in its core),
Checkpoint 2 draws 5 (a graded build, a graded arrow drawing, a why question and a vocabulary question in its core). Choice
questions: a click selects and **Submit answer** grades; a drawing or a build: the first **Check** counts. A wrong answer counts,
is struck out with its own feedback, and the student answers again until right. Retakes draw a new mix and keep the best score.
No lesson reaction is ever asked in a checkpoint.

**Animations:** every mechanism step plays once its arrows are right (slider, Slow motion); Br₂ polarized by the π bond; the
bridge opened from the back side in 3D (the umbrella swing), at either carbon. With reduced motion
each shows still frames or its end state.

## The chemistry, and the teacher's choices

- **Bridge, not carbocation.** A bridge is a three-membered ring of the two carbons and an atom with a + charge (Br⁺, Cl⁺, Hg⁺,
  OH⁺). Its nucleophile attacks from the back side (anti) at the more substituted carbon (the larger δ+); with no free
  carbocation nothing rearranges. Klein's words: bromonium ion, halohydrin, mercurinium ion, protonated epoxide.
- **Stereochemistry:** a new chirality centre made through a bridge comes out both ways round (both enantiomers, a racemic
  mixture), each one anti; no new chirality centre, one product. **No meso compounds** (the teacher, Dec 2026: not taught
  this year): no trans alkene that would give one is used, no wrong choice draws one, and no student text names one
  (`config.js` `meso: false`; the validator checks). The model sets the anti product's configuration on the alkene's own
  drawing and checks it by playing each mechanism (21 of Klein's examples are checked too).
- **Shown, not drawn (a change from the plan):** the arrows that make the mercurinium ion and the epoxide are not drawn. Their
  products are shown as still pictures; the water opening and the proton transfers are drawn and played. Klein's oxymercuration
  is about the bridge and its opening; the acetate's arrows add load without a new idea.
- **A change from the plan:** cyclohexene, not cyclopentene, is the ring example (the naming code does not yet name
  five-membered rings correctly), and the 3D scenes use (Z)- and (E)-but-2-ene (the 3D builder handles chains, not rings).
- **Drawings of the bridge (the teacher's notes on zip v1, Dec 2026):** in every mechanism the bridge sits on top of the C=C,
  outside any ring (it had been drawn inside 1-methylcyclohexene's ring); the reagent that makes it comes down from above (H₃O⁺
  beside the epoxide's O, not across the molecule); the nucleophile waits on the back side, in the open; and the opened product
  keeps the alkene's frame, so anti shows as one wedge and one dash (the epoxide opening had been redrawn as a zigzag, where
  the two new groups looked cis). The drawings are made by the activity's own layout from the model, not copied from Klein.
- **No chapter, section or numbered mechanism in student text; every compound named is drawn; nothing flips** (the bridge and
  the product are drawn in the alkene's frame): the teacher's notes on module 2, kept from the start. The validator checks all three.
- **Words:** chirality centre, thermodynamically favorable, back-side attack (never "backside"), names in the class style
  (1-bromo-2-methylpropan-2-ol, trans-cyclohexane-1,2-diol).

## Vocabulary (the teacher's emphasis)

Ten new words: bridge (bridged intermediate), induced dipole, bromonium ion, anti addition, bromohydrin, mercurinium ion,
oxymercuration-demercuration, peroxy acid, epoxide, protonated epoxide. Each has a **word card** where it is first needed
(meaning, word parts, an example and a non-example drawn from the model), a say-it-back sentence nearby, a vocabulary question
in a checkpoint core, and at least four more uses (the validator counts). Back-side attack and racemic mixture
come back as "Word you know" cards. The results screen shows the cards of the words in missed questions.

## Files

The unit's packages share one code base: every file in `src/js` except `config.js`, `pkg.js`, `steps.js` and `quiz.js`, the
stylesheet and the four tools are the same in all of them (each validator checks against the other packages).

- Added to the shared files for this module: the bridge reagents and `Add.bridged`, `Add.bridgeProduct`, `Add.syn` in
  `add.js`; the bridge mechanisms in `amech.js` (`bridgeChain`, which `AMech.chain` now uses for bridges); the bridge path in
  `builder.js`; `Viz.polarize`, `Viz.opening` (3D) and `Viz.crowd` in `viz.js`; the `bridged`, `epoxide` and `syn` figures in
  `app.js`; ring diols in `name.js`; bridges pinned to the alkene's frame in `layout.js`; ten words in `words.js`; the
  chart's four rows; two alkenes in `alkenes.js`.
- This package: `config.js` (ids, save key `addition-m3-bridge-state`, SCHEMA 3; zip v4: the partly worked Br₂ problem leaves the faces to the student), `pkg.js` (steps, predictions, intro,
  lesson reactions, words), `steps.js` (the renderers), `quiz.js` (the checkpoints). SCORM identifiers `BRIDGEADD_*`.

## Checks (run in this folder before every commit)

```bash
node tools/validate.js
```

```bash
node tools/answer-key.js > ANSWER_KEY.md
```

```bash
./build.sh
```

```bash
node tools/walkthrough.js
```

```bash
node tools/layout.js
```

Teacher links: `src/index.html?step=<id or number>`, and `?step=quiz-B&all` shows every question of a pool.
