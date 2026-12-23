# IR and ¹H NMR: identify the compound

**Web version** (runs without Schoology; progress saves in the browser):
<https://coachcherry1.github.io/Chemistry/organic-chemistry/spec-nmr/ir-nmr-combined-scorm/src/index.html>
(GitHub Pages shows only `main`; the address works once this package is merged.)

A SCORM 1.2 activity for the organic chemistry elective (Klein). Each problem gives a molecular formula, an IR
spectrum and an ¹H NMR spectrum, as in the integrated problems at the end of Klein's chapter 15, and the student
identifies the compound. It comes after `ir-spectroscopy-scorm/` and `nmr-intro-scorm/` and uses their words. The
plan, with the teacher's answers at the top, is `PLAN.md`.

## The routine

Klein's five steps of 15.10, with the IR added as step 2, on screen in every problem (the current step lit):

1. **Formula:** count the H (the HDI is shown beside the formula, never asked).
2. **IR:** name the functional group.
3. **NMR:** count the signals and the H in each.
4. **NMR:** δ, I and m of each signal give its piece.
5. **Put the pieces together.**
6. **Check every band and every signal.**

## The levels (ten problems, about 35 minutes)

| Part | Problems | What the student does | Graded |
| --- | --- | --- | --- |
| Warm-up | 6 cards | From memory: three IR bands and three NMR signals, each drawn | no |
| Worked example | 1 | Methyl propanoate, step by step: predict, then see each step | no |
| 1. Read both spectra | 2 | The compound named and drawn: label the IR bands, drop each lettered group of protons on its signal; the case file fills itself in | no |
| 2. Which isomer? | 3 | The case file (functional group, H in each signal, a pattern), then pick from three isomers | the pick |
| 3. Build the case | 3 | The case file from memory (no reference, a Hint button), the piece each signal gives, then pick from four isomers | every answer |
| 4. Deduce the structure | 2 | The case file and the pieces, then put the pieces together in a row; the C, H, N and O count must match the formula | every answer |

Levels 2 to 4 each open with a *Which spectrum?* card (the other way round: a structure and two NMR spectra) and
end with a quick term check of the level's key terms. A wrong graded answer is struck out with its own reason and
the student answers again; only the first try counts. Show me appears after three wrong builds.

**Which spectrum does the work.** Every candidate is an isomer of the given formula, so the formula never gives
the answer away. Every Level 2 and 3 problem has at least one wrong option the IR cannot reject (only the NMR can);
the others the IR rejects at a glance. `node tools/validate.js` prints the totals over 300 draws.

## The spectra

**¹H NMR, simulated at 300 MHz** (J = 7 Hz, first order, Lorentzian lines, TMS at 0). At 300 MHz a multiplet is
only about 0.1 ppm wide, so every signal has a numbered close-up box above the trace, as in Klein's spectra: the
signal stretched sideways so its peaks can be counted, its δ, and its integration value (a measured area in
arbitrary units). In a box with five or more peaks the heights are drawn on a square-root scale so the small outer
peaks of a septet or nonet stay countable. The NMR intro uses 60 MHz; at 60 MHz, 17 of 65 candidate compounds
here had overlapping signals.

Splitting follows Klein: n neighbouring H give n + 1 peaks; equivalent H do not split each other; an O–H or N–H
is labile (a broad singlet that neither splits nor is split); an aldehyde H is a singlet and does not split its
neighbours (Klein 15.7). Rings are only those whose ring protons are singlets (the teacher's choice).

**IR**: the IR package's renderer and labels. Each compound's bands are group-frequency values for its functional
groups, with its own literature values on top (`ir` in `compounds.js`); only the diagnostic region is scored.

**Values not in Klein's tables** (amines and nitriles) are starred wherever they appear: N–H 0.5 to 3 ppm, a C–H
next to an amine N +1.4, next to a C≡N +1.1 (a fifth as much one carbon farther away).

**Checked against NIST and PubChem (2026-12-23; `NIST_CHECK.md`).** Every compound's IR bands were compared with the
NIST WebBook (58 of 72 have a NIST spectrum: 29 liquid or solution, 29 gas only; 14 have none). In the liquid and
solution spectra the C=O, O–H and C–O agree within 22 cm⁻¹, 28 of 30 within 15. The check moved the scored ring C=C of the para-disubstituted rings
to their strong band near 1510 and added a second strong C–O band to tert-butyl methyl ether and methyl
2-methylpropanoate. Gas-phase-only values were kept at their liquid literature values (gas C=O sits 15 to 30 cm⁻¹
higher). The ¹H shifts were compared with PubChem's peak lists (31 compounds; the other 41 were not checked). Of 60 signals
measured in CDCl₃, 55 agree within 0.03 ppm; the middle CH₂ signals of butyl acetate and methyl pentanoate overlap at
90 MHz, so those four are not confirmed. The two primary amines' NH₂ singlets now use the measured values.

## The bank

72 compounds, each written once as SMILES with its ¹H shifts (`src/js/compounds.js`). Everything else is computed
(`mol.js`, `model.js`): the condensed drawing, which H are equivalent (graph symmetry, checked against a full
symmetry search), the H in each signal, the splitting, Klein's Table 15.1 estimate, the formula and HDI, the
functional group, the IR bands it must show, the pieces of Level 4, and the reason each wrong isomer is wrong.

Isomer sets (any compounds sharing a formula form one): C₃H₈O, C₄H₁₀O, C₄H₈O, C₄H₈O₂, C₅H₁₀O, C₅H₁₀O₂, C₆H₁₂O,
C₆H₁₂O₂, C₅H₁₂O, C₄H₁₁N, C₃H₉N, C₅H₉N and C₄H₉Br, plus smaller ones and singlet rings for Levels 1 and 4. Two
pairs are the same pieces in different places, where only the shifts decide: ethyl acetate and methyl propanoate,
isopropyl acetate and methyl 2-methylpropanoate (and tert-butyl acetate and methyl 2,2-dimethylpropanoate).

**Left out on purpose** (the validator enforces the first three): any compound whose CH₂ (or paired CH₃) protons are
not equivalent (a chirality centre, or diastereotopic protons as in 3-pentanol); signals that overlap at 300 MHz;
monosubstituted benzene rings; alkenes; amides; ¹³C NMR; mass spectrometry; anisotropy; integration step curves.

## Score and saving

The score is first-try right / graded, 0 to 100, to `cmi.core.score.raw`; a retake never lowers it (the best is
kept). `cmi.core.lesson_status` becomes `completed` on the results page. No mastery score. Progress is saved after
every answer in `cmi.suspend_data` only (under 1 KB); with no LMS (the web version) it is kept in this browser's
localStorage instead. Save key `irnmr-state`, SCORM identifiers `IRNMR_*`, `SCHEMA = 1` in `game.js` (bump it when
the levels, the draw or the bank change).

## Teacher links

- `src/index.html?compound=<id>&level=<1-4>` puts one problem on the board (ids are in `ANSWER_KEY.md`; nothing is saved).
- `src/index.html?seed=<n>` replays one draw of ten problems.

## Editing and checking

```bash
node tools/validate.js                     # must pass
node tools/answer-key.js > ANSWER_KEY.md
./build.sh                                 # dist/ir-nmr-v1.zip
node tools/walkthrough.js                  # Playwright, fake LMS; SHOTS=dir DARK=1 optional
node tools/layout.js                       # fits 1366x520 and 1366x650
```

To add a compound, add one line to `compounds.js` (its SMILES, its shifts in the order their first atom appears,
and any IR values of its own), then run the validator: it refuses a compound whose protons are not equivalent,
whose signals overlap, whose shift is outside its region, whose drawing is crowded, or whose isomers neither
spectrum can tell apart.

## Files

`data.js` (regions, Klein's tables, IR labels, functional groups, key terms), `mol.js` (SMILES, symmetry, drawing,
formula, pieces), `compounds.js` (the bank), `model.js` (signals, estimates, IR bands, questions, reasons, the
draw), `nmrplot.js`, `irplot.js`, `structures.js` (from the NMR intro), `scorm.js`, `game.js`. Tools: `load.js`,
`validate.js`, `answer-key.js`, `drive.js` (plays the activity for the two browser tests), `walkthrough.js`,
`layout.js`. Upload `dist/ir-nmr-v1.zip` to Schoology as a SCORM package.
