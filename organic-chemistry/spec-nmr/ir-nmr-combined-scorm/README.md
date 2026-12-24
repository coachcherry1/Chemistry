# IR and ¹H NMR: identify the compound

**Web version** (runs without Schoology; progress saves in the browser):
<https://coachcherry1.github.io/Chemistry/organic-chemistry/spec-nmr/ir-nmr-combined-scorm/src/index.html>
(GitHub Pages shows only `main`.)

A SCORM 1.2 activity for the organic chemistry elective. Each problem gives a molecular formula, an IR spectrum and an
¹H NMR spectrum, and the student identifies the compound. It comes after `ir-spectroscopy-scorm/` and `nmr-intro-scorm/`
and uses their words. The plan is `PLAN.md`; the teacher's review of zip v1 and what changed in v2 are at its top.

## The routine

On screen in every problem, the current step lit:

1. **Formula:** count the H (the HDI is shown beside the formula, never asked).
2. **Read the IR:** which bonds does it show?
3. **Count the signals** and the H in each.
4. **Read each signal:** how many H, how many peaks, what chemical shift. That is one piece of the structure.
5. **Put the pieces together.**
6. **Check:** does the structure explain both spectra?

## The levels (ten problems, about 35 minutes)

| Part | Problems | What the student does | Graded |
| --- | --- | --- | --- |
| Warm-up | 6 cards | From memory: three IR bands and three NMR signals, each drawn | no |
| Worked example | 1 | Methyl propanoate, step by step: predict, then see each step | no |
| 1. Read both spectra | 2 | The compound named and drawn: label the IR bands, put each lettered group of protons on its peak; the case file fills itself in | no |
| 2. Which isomer? | 3 | The case file (what the IR shows, H in each signal, a pattern), then pick from three isomers | the pick |
| 3. Build the case | 3 | The case file from memory (no reference, a Hint button), the piece each signal gives, then pick from four isomers | every answer |
| 4. Deduce the structure | 2 | The case file and the pieces, then put the pieces together in a row; the C, H, N and O count must match the formula | every answer |

Levels 2 to 4 each open with a *Which spectrum?* card (the other way round: a structure and two NMR spectra) and
end with a quick term check of the level's key terms. A wrong graded answer is struck out with its own reason and
the student answers again; only the first try counts. Show me appears after three wrong builds.

**Which spectrum does the work.** Every candidate is an isomer of the given formula, so the formula never gives
the answer away. Every Level 2 and 3 problem has at least one wrong option the IR cannot reject (only the NMR can).
`node tools/validate.js` prints the totals over 300 draws.

## Reading the IR: bonds, never exact numbers

The question is always *What does the IR show?* with the same six choices, left to right along the axis: an O–H, an
N–H, a C≡N, a carbonyl (C=O), a carbonyl and an O–H, or none of these. **Every C=O is "a carbonyl".** Nobody is asked to
tell an ester from a ketone by wavenumber: the formula (a second O) and the NMR settle it. The plot has a line every
100 cm⁻¹ (heavier every 500) and every 10 % T, and nothing is written over the trace.

## Reading the NMR

One continuous trace on a 12 to 0 ppm axis with a tick every 0.1, TMS at 0, and the integration value of each signal
under the axis in orange. Splitting is drawn as at 100 MHz (J = 7 Hz, first order), so a singlet, doublet,
triplet or quartet is read straight off the trace. Only a signal with **five or more** peaks gets an enlarged copy, above it:
none in 39 of the drawable spectra, one in 25, two in one.

**Integration values are measured areas, not numbers of H**, as a spectrometer prints them and as in the NMR intro: arbitrary
units, a scale of its own for each spectrum, up to 3% of error on a signal and an O–H or N–H 3 to 7% low because it exchanges
(14.47, 9.47 and 14.85 for a 3H, 2H, 3H compound). Students divide by the smallest, round to the nearest half and scale to the H
of the formula. `areasOf` in `model.js` makes them; the validator checks that this method gives the right H for every
compound, and that no spectrum's values are the H themselves.

Shifts are read by **range**, and no shift is printed on a spectrum: below 2 (plain C–H), 2 to 3 (on a C=O, C≡N, N or
benzene ring), 3 to 5 (on an O or Br), 7 to 8 (ring H), 9 to 10 (aldehyde H), 11 to 12 (acid O–H). On screen: "between 3 and 5",
never "zone" (the teacher: not a term of NMR). A signal is named by where it sits ("the signal near 2.5"). The shifts and IR
positions in `compounds.js` are typical ones, rounded, chosen to sit clearly inside their range; they are not measured values
and are not offered as such.

Splitting: n neighbouring H give n + 1 peaks; equivalent H do not split each other; an O–H or N–H is labile (a broad
singlet that neither splits nor is split); an aldehyde H is a singlet and does not split its neighbours. Rings are only
those whose ring protons are singlets (the teacher's choice).

## Wrong choices that have to be worked at

- **H in each signal:** the wrong choices add up to the H of the formula (two signals exchanged, or one H given to the wrong
  signal), so only the areas reject them; the unscaled ratio is offered where there is one (2H, 3H for diethyl ether).
- **Which piece:** four choices, two by two: the right number of neighbours or the number of peaks read as neighbours, in the
  right place or another place of the same compound. Both the splitting and the shift are needed.
- **Which isomer:** the isomers whose NMR looks most like the answer's: the closest one the IR cannot reject, the closest one it
  can, then the closest of the rest.
- **Term check:** each word stands beside words it could be mixed up with (`TERMS` and `RIVALS` in `data.js`), from memory; the
  level's meanings appear when it is done. Key terms are words of spectroscopy only.

## On the screen

The spectrum being read is large and the other stays in view, smaller (Enlarge swaps them). Each line of the case file has
a **show** button that lights the band or the peak it came from. Each piece choice is drawn as well as worded: the H next
door, the group, and what the group is bonded to.

## The bank

72 compounds, each written once as SMILES with typical ¹H shifts (`src/js/compounds.js`). Everything else is computed
(`mol.js`, `model.js`): the condensed drawing, which H are equivalent (graph symmetry, checked against a full
symmetry search), the H in each signal, the splitting, the shift range, the integration values, the formula and HDI, the
bonds its IR shows, the pieces of Level 4, and the reason each wrong isomer is wrong.

Isomer sets (any compounds sharing a formula form one): C₃H₈O, C₄H₁₀O, C₄H₈O, C₄H₈O₂, C₅H₁₀O, C₅H₁₀O₂, C₆H₁₂O,
C₆H₁₂O₂, C₅H₁₂O, C₄H₁₁N, C₃H₉N, C₅H₉N and C₄H₉Br, plus smaller ones and singlet rings for Levels 1 and 4. Two
pairs are the same pieces in different places, where only the shifts decide: ethyl acetate and methyl propanoate,
isopropyl acetate and methyl 2-methylpropanoate (and tert-butyl acetate and methyl 2,2-dimethylpropanoate).

**Left out on purpose** (the validator enforces the first): any compound whose CH₂ (or paired CH₃) protons are
not equivalent (a chirality centre, or diastereotopic protons as in 3-pentanol); monosubstituted benzene rings; alkenes; amides; ¹³C NMR; mass spectrometry; anisotropy; integration step curves.

Seven compounds have two signals that would touch on the drawn trace (ethyl methyl ether, 2-methoxypropane, ethyl
propanoate, pentanenitrile, butyl acetate, methyl pentanoate and 2-hexanone). They are never drawn, so never an answer; they
can still be a wrong option.

## Score and saving

The score is first-try right / graded, 0 to 100, to `cmi.core.score.raw`; a retake never lowers it (the best is
kept). `cmi.core.lesson_status` becomes `completed` on the results page. No mastery score. Progress is saved after
every answer in `cmi.suspend_data` only (under 1 KB); with no LMS (the web version) it is kept in this browser's
localStorage instead. Save key `irnmr-state`, SCORM identifiers `IRNMR_*`, `SCHEMA = 3` in `game.js` (bump it when
the levels, the draw or the bank change).

## Teacher links

- `src/index.html?compound=<id>&level=<1-4>` puts one problem on the board (ids are in `ANSWER_KEY.md`; nothing is saved).
- `src/index.html?seed=<n>` replays one draw of ten problems.

## Editing and checking

```bash
node tools/validate.js                     # must pass
node tools/answer-key.js > ANSWER_KEY.md
./build.sh                                 # dist/ir-nmr-v3.zip
node tools/walkthrough.js                  # Playwright, fake LMS; SHOTS=dir DARK=1 optional
node tools/layout.js                       # fits 1366x520 and 1366x650
```

To add a compound, add one line to `compounds.js` (its SMILES, its shifts in the order their first atom appears,
and any IR values of its own), then run the validator: it refuses a compound whose protons are not equivalent,
whose shift is outside its range or not rounded to 0.05, whose drawing is crowded, or whose isomers neither
spectrum can tell apart.

## Files

`data.js` (shift ranges, IR labels, the bonds an IR shows, key terms and their rivals), `mol.js` (SMILES, symmetry, drawing,
formula, pieces), `compounds.js` (the bank), `model.js` (signals, shift ranges, integration values, IR bands, questions, reasons, the
draw), `nmrplot.js`, `irplot.js`, `structures.js` (from the NMR intro), `scorm.js`, `game.js`. Tools: `load.js`,
`validate.js`, `answer-key.js`, `drive.js` (plays the activity for the two browser tests), `walkthrough.js`,
`layout.js`. Upload `dist/ir-nmr-v3.zip` to Schoology as a SCORM package.
