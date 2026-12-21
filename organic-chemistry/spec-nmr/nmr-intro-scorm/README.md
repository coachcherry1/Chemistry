# ¹H NMR: An Introduction

**Web version** (runs without Schoology; progress saves in the browser): <https://coachcherry1.github.io/Chemistry/organic-chemistry/spec-nmr/nmr-intro-scorm/src/index.html>

A click-and-drag SCORM 1.2 activity for Schoology that introduces proton NMR one idea at
a time: chemically equivalent protons, chemical shift, integration and multiplicity, then
all four together.

Built as a companion to the IR diagnostic-region activity: the same drag-a-label
interaction, completion-only grading and packaging, with a level per concept. The wording,
tables and methods follow **Klein, *Organic Chemistry*, Chapter 15** (¹H sections only).

---

## The five levels

| Level | Name | What the student does |
| --- | --- | --- |
| 1 | Equivalent protons | The compound is drawn with every proton-bearing group as a capsule (CH₃, CH₂, OH …), each sp³ group captioned *methyl*, *methylene* or *methine*. The student picks a colour and clicks groups to colour each **kind of chemically equivalent protons** alike, then checks. A correct grouping reveals the spectrum, its signals labelled in the student's colours: one kind, one signal. Five compounds. |
| 2 | Chemical shift | The compound is drawn with its kinds of protons lettered **a, b, c**. The student drags each letter onto the signal it produces. Feedback works the shift out Klein's way: benchmark value plus adjustment (Table 15.1). Five compounds. |
| 3 | Integration | The compound is **hidden**; only its molecular formula is shown. Integration values (measured areas in arbitrary units) are printed under the signals, as a modern spectrometer prints them, with no step curves. The student works out how many protons each signal holds and drags **3H, 2H …** onto it. The compound is revealed at the end. Four compounds. |
| 4 | Multiplicity | The compound is drawn and lettered. The student **predicts** each kind's multiplicity with the n + 1 rule by dragging **singlet, doublet, triplet …** onto it. Once every kind has one, the spectrum appears, labelled, so the prediction can be checked against the real multiplets. Five compounds. |
| 5 | Solve it | The compound is hidden; integration values (measured areas) are printed under the signals. The student reads δ, I and m together, using the ratio of the areas, and picks the compound from three structures. Eight compounds. |

Levels unlock in order. Wrong answers are never penalised: the label returns to the tray and
the feedback explains the reasoning. For example, dropping *quartet* on the CH₃ of an ethyl
group returns

> Not a quartet. The CH₃ (c) is bonded to the CH₂ (2 H). Count the neighbouring protons (n);
> the multiplicity is n + 1.

and dropping *triplet* on a CH₂ next to a CH₃ (the commonest slip, n peaks instead of
n + 1) returns

> Not a triplet: 3 is the number of neighbouring protons (n). The multiplicity is n + 1.

Twenty-seven compounds make up a full run. To shorten it, lower `items` in
`src/js/levels.js`; `tools/validate.js` checks the level can still be filled.

### Scope

Kept to analysing ¹H spectra at an introductory level. Deliberately **not** included:
homotopic / enantiotopic / diastereotopic (protons are simply chemically equivalent or not),
anisotropic effects (aryl, vinylic and aldehyde protons are given as Table 15.2 values),
integration step curves, complex splitting, and ¹³C NMR.

### Vocabulary

Each level carries its own list of key terms (`terms` in `src/js/levels.js`), worded to
match Klein: proton, chemically equivalent, chemical shift, shielded / deshielded,
upfield / downfield, inductive effect, benchmark values, methyl / methylene / methine,
integration, multiplicity, n + 1 rule, spin-spin splitting (coupling), coupling constant,
labile, and the ethyl / isopropyl / tert-butyl patterns. They reach students four ways:

- **Key terms box** on each level's lesson screen (the first six terms).
- **Glossary** in the reference panel, growing as levels unlock.
- **Feedback that uses the terms** every time: "deshields … (inductive effect) … downfield"
  in Level 2, "labile" for an O–H, "neighbouring protons" and "multiplicity" in Level 4,
  and in Level 5 each explanation opens with the characteristic it rests on (*Number of
  signals*, *Integration*, *Multiplicity*, *Chemical shift*), a correct answer lists every
  signal in Klein's shorthand (δ 4.12, I = 2H, m = quartet) and names any pattern
  (isolated ethyl group, isopropyl group, tert-butyl group).
- **Quick term check** on each level-complete screen: three meanings and four terms, two
  from the level just finished and one from an earlier level, matched by drag or click. It
  is not graded and never blocks the next level.

In Level 4 the "4 peaks" reminder under each multiplicity tile shows on the first two
compounds only; after that the name alone has to carry its meaning.

Each level also opens with a short lesson screen (the key idea, a worked example where it
helps, and how to play), and the reference panel keeps the level's rules at hand: the
equivalence rules, Klein's Tables 15.1 and 15.2, the integration method, Table 15.3 and the
Figure 15.18 patterns.

### Klein's shift estimates

Level 2 feedback, and the Level 5 shift explanations, estimate a chemical shift the way
Klein's SkillBuilder 15.3 does: start from the benchmark value (methyl 0.9, methylene 1.2,
methine 1.7) and add 2.5 next to the O of an alcohol or ether, 3 next to the O of an ester,
or 1 next to a C=O, and about one-fifth as much one carbon farther away:

> Yes: the signal at δ 4.12 is b: the CH₂ bonded to the ester O. Estimate: methylene 1.2
> + 3 (next to the ester O) ≈ 4.2 ppm. Oxygen is electronegative: by the inductive effect it
> deshields protons on the carbon it is bonded to …

The estimate is worked out from the structure, not typed in. Where Table 15.1 does not
apply (halides, rings, C=C, O–H) the Table 15.2 value is quoted instead. Every estimate in
the bank is within 0.3 ppm of the literature shift; `tools/validate.js` fails one that is
more than 0.4 away, or one that would put two Level 2 signals in the wrong order.

### What every run includes

The draw is **balanced, not purely random.** Each level lists `needs` in `levels.js` and
fills them first, then draws the rest preferring a compound family not yet used:

| Level | Every run includes |
| --- | --- |
| 1 | a symmetric molecule, a branched one, a ring, and a "trap": two groups that look alike but are not chemically equivalent (the two CH₃ groups of methyl acetate) |
| 2 | a C–H on a carbon bonded to O, a C–H next to C=O, a far-downfield signal (aryl, vinylic, aldehyde or acid), and a C–H on a carbon bonded to Br |
| 3 | a ratio with halves to scale up (1.5 : 1), a set of 6 equivalent protons or more, and three or more signals |
| 4 | a sextet or septet, an O–H, a singlet from a group with no neighbouring protons, and a quartet |
| 5 | a free draw across the bank |

Which compound fills each place varies, so a retry is a different set. The draw prefers
compounds not used in earlier levels and never repeats a compound within one level.
Level 5 draws eight distinct compounds; compounds from earlier levels may recur when
needed to fill the expanded final level.

### The compound question (Level 5)

The two decoys are chosen to need reasoning, not recognition. They are ranked by how alike
their spectra would look (same number of signals first, then the same multiplicities and
integration ratio, then the shift regions), so:

- **ethyl acetate** comes up against **methyl propanoate** and **2-butanone**. All three
  give a 3H singlet, a 2H quartet and a 3H triplet; only the chemical shifts decide it (the
  quartet at 4.1 is a CH₂ on the ester O).
- **bromoethane** comes up against **diethyl ether**: two signals, a quartet and a
  triplet, both 2 : 3. Measured areas give only the ratio, so the shift regions decide it.
- **2-propanol** comes up against **2-methylpropanoic acid** and **isopropyl acetate**,
  all three with a 6H doublet and a 1H septet.

A wrong pick is explained by the first piece of evidence that rules it out, checked in the
order a student should check: number of signals, then integration, then multiplicity, then
chemical shift:

> Not Methyl propanoate. Chemical shift: the quartet at δ 4.12 (relative area 1) sits in the
> range for protons on a carbon bonded to O (~3.3–5 ppm). In Methyl propanoate, the 2H
> quartet comes from the CH₂ bonded to the C=O: methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm.

Two compounds that agree on every signal's relative integration, multiplicity and shift region could
not be told apart at this level, so one is never offered against the other.
`tools/validate.js` lists any such pair, and fails if a likely decoy has no single
signal that rules it out. `ANSWER_KEY.md` tables the usual decoys for every compound with
the message a student sees.

---

## Where the spectra come from

**Every spectrum is generated, not scanned.** Each compound in `src/js/molecules.js` is a
small graph (atoms, bonds, and which kind of chemically equivalent protons each group
belongs to) plus a literature chemical shift (CDCl₃) for each kind. From that:

- **integration** is the number of protons of each kind, counted from the structure;
- **multiplicity** comes from the number of protons on adjacent atoms (the n + 1 rule), also
  counted from the structure: equivalent protons do not split each other, and O–H protons
  are labile, so they neither split nor are split;
- each peak of an n + 1 multiplet gets its Pascal's-triangle share of the signal's area, and
  is drawn as a Lorentzian, so peak heights follow from areas exactly as on an instrument.

Integration and multiplicity are never typed in, so they cannot disagree with the structure
a student sees. The equivalence of groups *is* typed in (it is what Level 1 asks about),
and `tools/validate.js` refuses a kind whose groups have different neighbours.

Spectra are simulated as **first order at 60 MHz with one coupling constant, J = 7 Hz**.
60 MHz is a real benchtop field, and it spreads a quartet over about 0.35 ppm, so multiplets
can be counted on the full plot. Where the outer lines of a multiplet would be too small to
see (a septet beside a 6H doublet, typically) the plot adds a vertical **expansion** above
the signal, labelled ×4 or ×8, the way a printed spectrum does. TMS is drawn at 0 ppm.

In Levels 3 and 5, the integration values are measured areas, not proton counts. They are
shown the way a modern spectrometer prints them: a value under a bracket spanning each
signal, with no step curve.

A seeded jitter moves each shift by up to ±0.015 ppm. Printed areas use a shared, arbitrary
scale that varies between spectra, with up to ±0.5% measurement variation per signal. No
signal is preset to 1.00: students divide by the smallest area, round the resulting ratio,
and use the formula to find the proton counts. For example, 7.46 : 5.02 : 7.53 gives about
1.5 : 1 : 1.5, or 3 : 2 : 3.

Nothing is copied from a spectral database, so nothing restricts redistributing the
package, and every peak position is known exactly. The plot redraws at the container's
size, so it stays crisp in a Schoology iframe, on a Chromebook and on a phone; on a narrow
screen a wide spectrum scrolls sideways inside its frame rather than squeezing its
multiplets until the lines merge.

---

## Grading

**Completion only.** The SCO writes `cmi.core.lesson_status = "completed"` once a student
finishes all five levels and writes no numeric score, so the Schoology column reads
complete / incomplete rather than a percent.

Students still see their own first-try accuracy on the level-complete and finish screens;
it just isn't reported.

To report a percent instead, set `cmi.core.score.raw` alongside the status in
`markComplete()` in `src/js/scorm.js` and add an `<adlcp:masteryscore>` to
`src/imsmanifest.xml`.

The eight-question final level uses save schema 2; older saved runs restart so they receive
the expanded question plan.

Progress is saved to `cmi.suspend_data` when the activity opens and after every answer, so
a student who closes the window mid-activity resumes where they left off (at the start of
the compound they were on). Inside the LMS that is the only place progress lives; the
browser's `localStorage` is used only when there is no LMS (the web version, or the file
opened from disk), so a reset attempt or the next student on a shared Chromebook never
picks up someone else's progress.

The save carries a schema version (`SCHEMA` in `src/js/game.js`). **Bump it whenever you
change the level list, the draw or compound ids**: a save written by an older build is
then discarded rather than resumed.

---

## Building and uploading

```bash
./build.sh                     # → dist/nmr-intro-v1.zip
./build.sh nmr-unit8-practice  # → dist/nmr-unit8-practice.zip
```

`imsmanifest.xml` has to sit at the root of the zip, which is why `build.sh` zips from
inside `src/` rather than from the project root. Zipping the `src` folder itself will
produce a package Schoology rejects.

To upload:

1. In your Schoology course, **Add Materials → Add File/Link/External Tool → Add File**
   and upload `dist/nmr-intro-v1.zip`, or use **Add Materials → Package** if your install
   shows it.
2. Schoology detects the SCORM manifest and creates a SCORM item.
3. Open the item's settings and enable the gradebook column if you want completion tracked.
4. Open it once as a student (Preview as Student) to confirm the badge in the top right
   reads **Connected to the LMS**.

If that badge reads **Standalone: no LMS detected** inside Schoology, the SCO could not
find the SCORM API. That is almost always a nesting problem, not a code problem. Check
that Schoology launched the package as SCORM rather than serving the zip as a plain file.

### Testing without an LMS

Open `src/index.html` directly in a browser. The activity runs identically; the badge reads
*Standalone* and nothing is reported.

### Putting one compound on the board

Append a query string to show a single compound at one level, useful for a lesson demo:

```
src/index.html?molecule=ethylacetate&level=4
```

`molecule` is any `id` from `ANSWER_KEY.md`; `level` is 1–5 (default 5). A pinned compound
never writes to saved progress, so demoing in class will not disturb a student's resume
state.

---

## Editing the content

Three files hold everything a teacher would want to change.

**`src/js/molecules.js`**: the compound bank. To add a compound, copy an existing entry:

```js
{
  id: 'ethylacetate', name: 'Ethyl acetate', formula: 'C₄H₈O₂', family: 'ester',
  kind: 'trap',                 // Level 1 draw: sym, branch, ring, trap or chain
  levels: [1, 2, 3, 4, 5],      // which levels may draw it
  atoms: [
    { x: 0, y: 0, t: 'CH₃', h: 3, s: 'a' },   // position in bond lengths, label,
    { x: 1, y: 0, t: 'C' },                  // H count, kind of equivalent protons
    { x: 1, y: 1, t: 'O' },
    { x: 2, y: 0, t: 'O' },
    { x: 3, y: 0, t: 'CH₂', h: 2, s: 'b' },
    { x: 4, y: 0, t: 'CH₃', h: 3, s: 'c' }
  ],
  bonds: [[0, 1], [1, 2, 2], [1, 3], [3, 4], [4, 5]],   // [i, j, order]
  sets: {
    a: { d: 2.05, r: 'carbonyl', env: 'the CH₃ bonded to the C=O' },
    b: { d: 4.12, r: 'oxygen', env: 'the CH₂ bonded to the ester O' },
    c: { d: 1.26, r: 'alkyl', env: 'the CH₃ at the end of the ethyl group' }
  }
}
```

- `d` is the shift in ppm; `r` is a region from `shifts.js`, and `d` must fall inside it.
- `env` is read out in feedback, so it must fit the sentence "b is ___". A kind with more
  than one group also needs `all` (the whole kind, for "the 6H doublet comes from ___") and
  `why` (why its groups are equivalent, Level 1's feedback when a student splits them).
- An O–H is `{ t: 'OH', h: 1, s: 'c', oh: true }`, and its kind is `br: true`.
- Draw chains along y = 0 with branches straight up or down (y = ±1); `ringAtom(i)` places
  hexagon vertices for a ring.

**`src/js/shifts.js`**: the shift vocabulary: each type of proton's range and Table 15.2
value, the `hint` shown as feedback, Klein's benchmarks and adjustments (Table 15.1), and the
Table 15.2 rows printed in the reference panel. That is where to put the wording you use in
class.

**`src/js/levels.js`**: the levels: how many compounds each draws, what every run must
include, the lesson screens and each level's key terms (`terms`).

After any edit, validate and regenerate the key:

```bash
node tools/validate.js           # refuses an ambiguous or inconsistent bank
node tools/answer-key.js > ANSWER_KEY.md
./build.sh
```

`tools/validate.js` refuses a bank where:

- the drawing does not match the formula, element by element and hydrogen by hydrogen;
- a kind's shift is outside its region, or its groups differ in label or in neighbours;
- a Table 15.1 estimate is more than 0.4 ppm from the literature shift, or puts two Level 2
  signals in the wrong order;
- two signals of one compound would overlap on the plot, or one would run into TMS;
- a Level 2 compound has a signal inside another of its regions' ranges (the shift would
  not decide it), or two same-region signals less than 0.4 ppm apart;
- a Level 3 integration ratio is not a whole number of halves;
- a level's pool cannot fill it, or cannot meet one of its needs;
- a likely Level 5 decoy has no single signal that rules it out;
- a level has fewer than three key terms, a term is defined twice, or a definition gives
  its own term away.

---

## Layout

```
nmr-intro-scorm/
├── src/
│   ├── imsmanifest.xml      SCORM 1.2 manifest, must be at the zip root
│   ├── index.html
│   ├── css/styles.css
│   └── js/
│       ├── shifts.js        shift vocabulary, Klein Tables 15.1 / 15.2, feedback wording
│       ├── molecules.js     the compound bank: structures and shifts
│       ├── analysis.js      integration, n + 1, shift estimates, patterns, decoys
│       ├── spectrum.js      spectrum model and canvas renderer
│       ├── structures.js    structural formula SVG renderer
│       ├── levels.js        the five levels, draws, lessons and key terms
│       ├── scorm.js         SCORM 1.2 run-time wrapper
│       └── game.js          interaction, feedback, progression
├── tools/
│   ├── validate.js          item bank checks
│   └── answer-key.js        regenerates ANSWER_KEY.md
├── build.sh
├── ANSWER_KEY.md            generated: every signal of every compound
└── README.md
```

No CDN, no web fonts, no network calls of any kind, and it works offline inside a
locked-down LMS iframe.

A built `dist/nmr-intro-v1.zip` is committed, so you can download and upload it without
running the build.

## Accessibility

Every placement works three ways, so it does not assume a mouse: pointer drag,
click-the-label then click-the-target, and keyboard (Tab to a label, Enter, Tab to a target,
Enter). Groups on the structure are focusable buttons with spoken names, signals carry their
shift, feedback is announced through an ARIA live region, and `prefers-reduced-motion`
disables the shake animation. Colour is never the only signal: every coloured kind of
proton also carries its letter. The quick term check works by drag, click or keyboard too.
Dark mode follows the system setting.
