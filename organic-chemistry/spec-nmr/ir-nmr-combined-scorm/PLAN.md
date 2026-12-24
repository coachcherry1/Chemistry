# Plan: IR and ¹H NMR together, identify the compound

## The teacher's review of zip v2 (2026-12-24): what v3 changes

These win over everything below.

- **Integration has to be interpreted.** Measured areas in arbitrary units (14.47, 9.47, 14.85), as in the NMR intro, not the
  finished ratio (1.5, 1.0, 1.5). Its own step in the worked example and a section in the reference.
- **Wrong choices that distract:** H counts that add up to the formula, pieces two by two, the most similar isomers, and term
  checks between words that could be mixed up.
- **"Shift zone" is gone:** it is not a term of NMR. Students read "between 3 and 5".
- **Key terms are words of spectroscopy:** verify, assemble and piece are no longer among them; shielded, inductive effect, TMS and
  spin-spin splitting are. "Piece" stays as a plain word in the routine.
- The meanings are hidden during the term check, and integration values never touch each other, on a phone either.

## The teacher's review of zip v1 (2026-12-23): what v2 changes

These win over everything below.

- **IR by bond, never by exact number.** Every C=O is "a carbonyl"; students do not differentiate an ester from a ketone in
  the IR. Gridlines every 100 cm⁻¹; no captions over the trace.
- **The NMR looks like a real one:** one trace, no numbered close-up boxes; an enlarged copy only for a signal with five or
  more peaks. Splitting drawn as at 100 MHz.
- **Typical values, no literature values.** Shifts are read by zone; no exact shift is shown or asked. The NIST and PubChem
  check is gone.
- **The author of the textbook is never named** in student text, nor its tables, figures or sections: students do not have
  the book. This holds for every activity (`tools/no_author.js`).
- Each piece choice is drawn; a line of the case file lights the band or peak it came from; the spectrum being read is large.

**Status:** approved with the teacher's answers below (2026-12-21). Where the plan underneath says
otherwise, the answers win.

## The teacher's answers (2026-12-21)

1. **Level 4 puts the pieces together** into the structure.
2. **Scored:** the first try counts, 0 to 100 to Schoology.
3. **HDI shown** with the formula, with one line on what it means (shown, never asked).
4. **Rings only where the ring protons are singlets** (p-xylene, mesitylene and the like). No
   monosubstituted rings, so the C₉H₁₂ and C₈H₈O sets below are replaced: rings appear in Level 1, in
   Level 4 (no candidates are needed there) and in the *Which spectrum?* cards.
5. **Amines and nitriles are in.** Their values are not in Klein's tables, so they are starred "not in
   Klein's table", as the chairs package does: N–H about 0.5 to 3 ppm (broad, never splits, like an O–H),
   H on a carbon next to the N about +1.4, H on a carbon next to C≡N about +1.
6. **"Piece" on screen** (my choice, as offered), with "Klein: fragment" in the glossary.
7. **Ten problems a run, from a big bank:** Level 1: 2, Level 2: 3, Level 3: 3, Level 4: 2, after the
   worked example. The bank holds about 70 compounds in 14 isomer sets, so a retake meets new problems.
8. **Values:** empirical (group-frequency and Klein-style) and literature values are acceptable; check
   them against NIST. The NIST WebBook is not allowed in this session's network, so the session asks the
   teacher to allow it (and PubChem, which has measured ¹H NMR shift lists; NIST has none) once the
   build is done, then checks every spectrum.

**Decisions that follow (mine, tell me if you disagree):**

- **The NMR is simulated at 300 MHz,** like Klein's spectra, not at the NMR intro's 60 MHz: at 60 MHz a
  sextet is 0.6 ppm wide and 17 of 65 candidate compounds had overlapping signals, nearly every amine
  among them; at 300 MHz, 4. Each signal has a numbered close-up box above it (the multiplet stretched
  sideways so its lines can be counted), which is also where a lettered group is dropped.
- **No diastereotopic protons anywhere:** besides chirality centres, the validator rejects a compound
  whose CH₂ protons are not equivalent for another reason (3-pentanol, for example).
- Every compound is written once, as a SMILES string, with its shifts; the drawing, the sets of
  equivalent protons, the H counts, the splitting, the formula and the HDI are computed from it.

**Folder:** `organic-chemistry/spec-nmr/ir-nmr-combined-scorm/`
**Web version (once built and merged):**
`https://coachcherry1.github.io/Chemistry/organic-chemistry/spec-nmr/ir-nmr-combined-scorm/src/index.html`

## The task

Klein's integrated problems at the end of chapter 15 read: *deduce the structure of a compound with the
molecular formula C₅H₁₀O that exhibits the following IR and ¹H NMR spectra.* This activity is that task,
from beginning to end, with the help taken away a piece at a time.

**Key objective:** from a molecular formula, an IR spectrum and an ¹H NMR spectrum, identify the compound.
The IR names the functional group; the NMR shows how the carbons and hydrogens are put together; the
answer must explain every band and every signal.

**Where it sits:** after `ir-spectroscopy-scorm/` (the diagnostic region) and `nmr-intro-scorm/` (δ, I, m).
Mass spectrometry is not needed: the molecular formula is given instead. It differs from the NMR intro's
Solve it level in three ways: the formula is given, so every candidate is an isomer of it; the IR is part
of the evidence; and the last level asks for the structure, not a choice.

## The routine (Klein's five steps of 15.10, with the IR added as step 2)

On screen in every problem, the current step lit, in these words (yours replace mine):

1. **Formula:** count the H.
2. **IR:** name the functional group.
3. **NMR:** count the signals and find the H in each.
4. **NMR:** read δ, I and m of each signal and write its piece.
5. **Put the pieces together.**
6. **Check every band and every signal.**

Klein's step 1 also calculates the HDI; see question 3.

## The levels

| Level | Compounds | What is shown | What the student does |
| --- | --- | --- | --- |
| Warm-up | 6 cards | one IR band or one NMR signal per card | From memory: what does it tell you? (3 IR, 3 NMR; ungraded) |
| How to read these | 1, worked | methyl propanoate, step by step | Show step, six times. Before each reveal a one-click prediction ("Is there an O–H?", "How many signals?") |
| 1. Read both spectra | 2 | the compound named and drawn, both reference tables, ranges on the IR tiles | Label the IR bands with bond families (the IR package's tiles) and drag each lettered group of protons onto its NMR signal (the NMR intro's Level 2). The case file fills itself in as each label goes on |
| 2. Which isomer? | 3 | the formula, both spectra, three isomers drawn from the start | Answer the case file (functional group, number of signals, H in each), then pick the compound (Submit answer). How you could tell lists what the IR and the NMR say about each wrong option |
| 3. Build the case | 4 | the formula and both spectra; no tables, no ranges on the tiles; a Hint button | The case file from memory, including the piece each signal gives (three choices each); then four isomers appear and the student picks |
| 4. Deduce the structure | 3 | the formula and both spectra only | Write the pieces as in Level 3, then put them together in a row of slots. A running count of C, H and O must match the formula. Check draws the structure with each group coloured by its signal; a wrong structure is told which signal it fails and why (below) |

Ten problems and the worked example, about 35 minutes (answer 7: 2 + 3 + 3 + 2).

**Level 4, putting the pieces together.** Tiles with one open bond (CH₃–, (CH₃)₂CH–, (CH₃)₃C–, –OH, –Br,
–CHO, C₆H₅–) and tiles with two (–CH₂–, –C(=O)–, –O–, –C₆H₄–) are placed in a row, so every compound used
in Level 4 must be a chain of these (the validator checks; mesitylene, for example, is not). Feedback on a
wrong structure comes from Klein's Table 15.1 estimates, already in the NMR intro's model: *"In your
structure the CH₂ is on the C=O, so you would expect it near 1.2 + 1 = 2.2 ppm. The quartet is at 4.1:
1.2 + 3 = 4.2 puts the CH₂ on the O of the ester."* That is Klein's step 5 made concrete.

**Wrong options are named errors** (plan for error). Every candidate is an isomer of the given formula,
so the formula never gives the answer away, and each wrong option is one of these:

| Error | Example | Caught by |
| --- | --- | --- |
| Read only the IR | butanal against 2-methylpropanal (both aldehydes) | the NMR |
| Misread the IR | butanoic acid against ethyl acetate; 2-butanone against butanal (the aldehyde C–H pair near 2720 and 2820) | the IR, at a glance |
| Same pieces, wrong places (ignored the chemical shift) | ethyl acetate against methyl propanoate; isopropyl acetate against methyl 2-methylpropanoate | the shifts |
| Miscounted (equivalence or integration) | diethyl ether (2 signals) against 2-methoxypropane (3) | the number of signals and the H in each |

**Which spectrum does the work, honestly.** With the NMR fully readable, a strong student could often
solve a problem from the NMR alone. The IR's job is the quick first cut (which family) and the check.
In C₉H₁₂, all four candidates have the same IR, and the IR only confirms what the formula suggests.
The validator will print, as the IR + mass spec package does, how many wrong options each spectrum
rejects, and every Level 2 to 4 problem must include at least one wrong option only the NMR rejects.

## The compound bank: isomer sets

About 30 compounds, chosen so each formula has three or more isomers that the two spectra can tell apart.
Bold sets are drawn as answers; the halide pair appears only in Level 1. Values are literature values
(CDCl₃), checked against Klein's Table 15.1 estimates by the validator.

| Formula | Isomers | The IR says | The NMR decides by |
| --- | --- | --- | --- |
| **C₃H₈O** | 1-propanol, 2-propanol, ethyl methyl ether | O–H or not | propyl (t, sextet, t) or isopropyl (d, septet) |
| **C₄H₁₀O** | tert-butyl alcohol, 2-methyl-1-propanol, diethyl ether, 2-methoxypropane | O–H or not | tert-butyl or (CH₃)₂CH–CH₂ for the alcohols; ethyl, or isopropyl with a CH₃ singlet on the O, for the ethers |
| **C₄H₈O** | 2-butanone, butanal, 2-methylpropanal | aldehyde C–H pair or not | a propyl chain or an isopropyl group on the CHO; the ketone's CH₃ singlet and ethyl group |
| **C₄H₈O₂** | butanoic acid, 2-methylpropanoic acid, ethyl acetate, methyl propanoate | acid O–H or ester | which side of the ester O each piece sits on (4.1 or 2.3; 2.0 or 3.7) |
| **C₅H₁₀O** | 2-pentanone, 3-pentanone, 3-methyl-2-butanone, 2,2-dimethylpropanal | aldehyde or ketone | propyl, two equivalent ethyl groups, isopropyl, tert-butyl |
| **C₅H₁₀O₂** | isopropyl acetate, methyl 2-methylpropanoate, propyl acetate, methyl butanoate, 2,2-dimethylpropanoic acid | acid or ester | same pieces, wrong places, twice |
| **C₉H₁₂** | propylbenzene, isopropylbenzene, 1,3,5-trimethylbenzene, 1-ethyl-4-methylbenzene | aromatic, nothing else | 5H, 4H or 3H on the ring (question 4) and the side chain |
| **C₈H₈O** | acetophenone, 4-methylbenzaldehyde, phenylacetaldehyde | aldehyde or ketone | a CH₃ singlet on the C=O, a CH₃ singlet on the ring or a CH₂ singlet, and 5H or 4H on the ring |
| C₃H₇Br (Level 1 only) | 1-bromopropane, 2-bromopropane | only C–H: the IR cannot help | the NMR does it all |

Methyl propanoate is the worked example and is never an answer (it can still be a wrong option). No
compound is the answer twice in one run. Answers are drawn so no two problems in a row share a
formula, and each level mixes families (interleaving).

**Left out of the bank on purpose:** any CH₂ next to a chirality centre (2-butanol, 2-bromobutane: its two
H are not equivalent, which you ruled out of scope); signals that would overlap at 60 MHz (1-butanol,
1-bromobutane, ethyl propanoate); alkenes (their vinyl signals are rarely first order); formates;
nitrogen compounds (question 5).

**Two rules from Klein the NMR model gains**, each said once on screen and kept in the glossary:

- **Ring protons often overlap into a multiplet** (Klein 15.10): read them by their integration, 5H on the
  ring is a monosubstituted ring, 4H disubstituted (question 4).
- **An aldehyde H is usually a singlet** and does not split its neighbours (Klein 15.7, the coupling is too
  small to see). The model marks it like the O–H, so the CH₂ next to a CHO is counted correctly.

## Scope

**In:** ¹H NMR (δ, I, m, equivalent protons, the n + 1 rule, Klein's Tables 15.1 and 15.2, the isolated
ethyl, isopropyl and tert-butyl patterns), the IR diagnostic region with the IR package's labels, the
molecular formula, constitutional isomers.

**Out (your earlier decisions, carried over):** homotopic, enantiotopic and diastereotopic; anisotropic
effects; integration step curves (integration values sit under each signal as measured areas, as in the
NMR intro); ¹³C NMR and DEPT. **Also out:** mass spectrometry, coupling constants, non-first-order
patterns, D₂O exchange, the fingerprint region (C–O is drawn but never scored, as in the IR package).

## How it is built

- **One model per compound:** the NMR intro's graph (atoms, bonds, the lettered sets of equivalent
  protons, δ from the literature) plus the IR package's band table. Integration, multiplicity, the IR
  groups the structure must show, the formula and the candidates' verdicts are all computed from it.
- **Copied code** (a SCORM zip must be self-contained): the NMR intro's `shifts.js`, `analysis.js`
  (estimates, patterns, the contrast wording), `structures.js` and the NMR renderer; the IR package's
  renderer and `groups.js` (its `FAMILIES` renamed: the NMR file uses the same name). New: `compounds.js`,
  the case file, the piece assembler and `game.js`.
- **The house shell:** Submit answer on every identification (a wrong submit is struck out with its own
  feedback and the student picks again), the first try counts, SCORM ids `IRNMR_*`, save key
  `irnmr-state`, `SCHEMA` 1, saves only in `cmi.suspend_data` in the LMS, no em dashes, British spelling,
  offline, keyboard, touch and drag for every action, dark mode, reduced motion.
- **Tools from the start** (the older spectroscopy packages lack them): `validate.js`, `answer-key.js`,
  `walkthrough.js` (Playwright, fake LMS, reloads) and `layout.js` (1366x520).
- **The validator fails on:** a structure that does not give its formula; candidates that are not isomers;
  an IR table that disagrees with the structure (the IR + mass spec package's check); a shift more than
  0.4 ppm from Klein's estimate where one applies; two signals that overlap at 60 MHz; two compounds
  neither spectrum can tell apart; a Level 2 to 4 problem with no wrong option only the NMR rejects; a
  Level 4 compound that is not a chain of the tiles; a CH₂ next to a chirality centre; an em dash.
- **The spectra are new for most compounds** and are written from standard literature values, as the IR +
  mass spec package's were. `ANSWER_KEY.md` marks each new one for a spot-check (question 8).
- **Layout at 1366x520:** the IR above the NMR on the left, both always on screen (the one the current
  step reads is taller, the other a strip), the routine, case file, tiles and candidates in a column on
  the right. `layout.js` checks every level fits without zooming.

## Learning design

**Prerequisites** (listed on the opening screen): the IR package (bond families, the 3000 line, O–H of an
alcohol and of an acid, C=O, the aldehyde C–H pair); the NMR intro (equivalent protons, δ, I, m, the n + 1
rule, Table 15.1 estimates, the three patterns); reading a molecular formula; functional group names.
Nothing else is assumed.

### Check 1: write for a novice chemist

- **Strong:** one routine, in six named steps that stay on screen; a worked example, then support that
  fades (Level 1 the case file fills itself, Level 2 the candidates are there from the start, Level 3 they
  come at the end, Level 4 there are none); every term from both earlier packages is in the glossary.
- **New terms, each defined where it first appears:** *constitutional isomers* (the same molecular formula,
  the atoms joined in a different order), *piece* (what one signal tells you about one part of the
  structure; Klein: fragment, question 6), *multiplet* (signals that overlap into one group),
  *monosubstituted ring*.
- **Feedback names the slip and the next move:** every wrong option carries its error (the table above),
  every wrong piece its slip (n instead of n + 1, the wrong neighbour, the wrong side of the O).
- **Nothing extra on screen:** the spectrum the current step does not read shrinks to a strip.

### Check 2: use the best cognitive science

- **Retrieval:** the warm-up from memory; Level 3 takes the ranges off the tiles and closes the tables;
  the term check after each level (from the NMR intro: three meanings, two from this level, one earlier).
- **Spacing:** the IR and NMR packages' ideas come back in every problem; the term checks reach back.
- **Interleaving:** no two problems in a row share a formula, and each level mixes families.
- **Generation:** a prediction before every reveal in the worked example; each level opens with one
  *Which spectrum?* card (below).
- **Elaboration:** How you could tell, and Level 4's feedback, say why from the shift estimates.
- **Calibration:** the first try counts (question 2).
- **Plan for error and no opt out:** wrong options are named errors; a wrong pick is struck out and the
  student picks again; a wrong structure is rebuilt.
- **Check for understanding:** each level unlocks only after the one before, and Level 1's labels must be
  right before its case file closes.

### Check 3: dual-code everything

- Every case-file line sits beside the band or signal it came from, and focusing either lights both.
- Every piece is drawn, with its H coloured as its signal; every candidate is drawn; Level 4's structure is
  drawn with each group in its signal's colour and each IR band linked to its bond.
- **Both directions:** the levels read pictures into words; the *Which spectrum?* cards go the other way
  (a structure, two NMR spectra from its isomer set, pick the one it gives; ungraded, at the start of
  Levels 2, 3 and 4).

### The words and the picture for every step

| Step | Words on screen | Picture |
| --- | --- | --- |
| Opening | "You are given a molecular formula, an IR spectrum and an ¹H NMR spectrum. Find the compound." The prerequisites; the six steps | The three clues as small pictures, an arrow to a structure with a question mark |
| Warm-up | "From memory: what does this tell you?" | One band or one signal per card, nothing else |
| Worked example | One sentence per step about methyl propanoate, e.g. "3H singlet at 3.7: a CH₃ with no neighbouring H, on the O of the ester (0.9 + 3 = 3.9)" | The band or signal the step reads, lit; the case-file line; the piece drawn |
| Level 1 | "Label the bands, then the signals. The case file fills itself in." | The structure with lettered groups; both spectra; each label linked to its bond or its protons |
| Level 2 | "Use the case file to choose between the isomers." | Three isomers drawn; after the pick, each wrong one with its rejecting band or signal lit |
| Level 3 | "Build the case from memory, then choose." | The pieces drawn as they are chosen; four isomers at the end |
| Level 4 | "Put the pieces together. The count must match the formula." | Tiles drawn as structure pieces; the C, H and O count beside the formula; the finished structure coloured by signal |
| Which spectrum? | "Which NMR spectrum does this compound give?" | The structure and two spectra |
| Results | What was right the first time, by routine step, with where to go back to | The routine with each step marked |

## Questions for you (my recommendation first)

1. **Level 4:** put the pieces together into the structure (recommended; it is Klein's step 4), or pick
   from four candidates with nothing marked, like the IR + mass spec package's last level?
2. **Score:** the first try counts on every identification and every case-file answer in Levels 3 and 4,
   0 to 100 to Schoology (recommended; the labelling stays practice), or completion only, like the other
   spectroscopy packages?
3. **HDI:** the formula only, as you chose for the NMR intro (recommended), or the formula with its HDI
   shown and one line on what it means (Klein's step 1)?
4. **Aromatic rings:** include rings whose protons overlap into a multiplet, read by integration (5H, a
   monosubstituted ring; recommended, it is in Klein 15.10), or only rings whose protons are singlets?
5. **Nitrogen compounds:** leave them out (recommended: the NMR intro taught no N–H signal), or add amines
   and nitriles?
6. **Klein's word "fragment":** "piece" on screen with "Klein: fragment" in the glossary (recommended: in
   mass spectrometry a fragment is a piece of the ion), or "fragment" throughout?
7. **Length:** 2 + 3 + 4 + 3 problems after the worked example, about 40 minutes (recommended), or
   3 + 4 + 4 + 3, about 50 minutes?
8. **Spot-checking the new spectra:** the NIST WebBook cannot be reached from this session. Do you want me
   to ask for it to be allowed so I can check each new spectrum against it, or will you spot-check the
   answer key?
