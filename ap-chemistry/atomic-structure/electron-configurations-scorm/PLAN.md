# Electron Configurations (AP chemistry): plan

Status: **built (zip v4, 2026-12-29).** Where this plan and the teacher's answers disagree, the answers win.

## The teacher's answers

1. **No photoelectron spectra.**
2. **4s before 3d**, always. As built, a right answer with 3d first is sent back to be rewritten and is not counted as a miss.
3. **Shell and subshell**, the College Board's words, not energy level and sublevel (named once, where each is defined).
4. **Arrows in the boxes: yes.**

As built, the graded elements stop at I (no Cs or Ba), and the lesson's atoms and ions (P, S, As, Fe, Zn) are never graded.

**Zip v2, the teacher's request:** the orbitals themselves are seen first, so students get a feel for 1s against 2s (`clouds` step, about
1 minute). To stay within 12 minutes the separate Sr problem went; its practice, noble gas form, is now in Zn²⁺. Estimate: about 12 minutes.

**Zip v3, the teacher's review:** (1) which electrons leave first is asked from the complete written configuration, where 3d comes last and
draws students to it; the orbital diagram gave the answer away, so it is drawn only after the first answer (Fe in the lesson and the graded
type). (2) An orbital is defined as the region with a 90% chance of finding the electron, and that boundary is drawn. (3) Every student meets the
3d trap in the graded set: that question is always a transition metal (Al, Ga and In, which do lose the last written first, are in the extra
practice only). (4) Valence and core electrons are counted from the written configuration too, with the diagram after the first answer.

**Zip v4, the teacher's review:** the hard edges of the 90% boundary went. Each lobe is now see-through and thins out at its edge, overlapping
lobes blend with no line between them, and the light on them was made in Blender.

- **Folder:** `ap-chemistry/atomic-structure/electron-configurations-scorm/` (a new topic folder)
- **Time:** 10 to 12 minutes of required work
- **Key objective:** write and read ground-state electron configurations of atoms and ions fluently, using only the
  periodic table, and know what the energy level, the sublevel and the orbitals are in what was written.

## What the exam asks (checked Dec 2026)

Sources: the Course and Exam Description (CED), the released free-response questions and scoring guidelines 2015 to
2026 (no 2020), and past AP multiple choice.

| Teacher's point | Finding |
| --- | --- |
| Exceptions to the aufbau principle are not expected | **Confirmed.** CED 1.7.A.1 has an exclusion statement: writing the configuration of elements that are exceptions "will not be assessed". Quantum numbers are excluded too (1.5.A.3). |
| Ions come up often | **Confirmed.** CED 1.5.A says "an atom of an element or its ions". Eight of the eleven free-response exams ask for a configuration: three are ions (Na⁺ 2016, Fe²⁺ 2018, K⁺ 2026) and two of the atom questions go on to ask which sublevel loses electrons first (Zn 2015, Mn 2023). |
| The f block is not used | **Confirmed in practice, not in writing.** No configuration question in the papers checked needs an f sublevel. The CED does not exclude it by name. |

Also from the scoring guidelines: a noble gas core is accepted (even in 2022 and 2023, which asked for the "complete"
configuration), and Mn is accepted as 4s² 3d⁵, the order read off the periodic table. The exam says both "sublevel" and
"subshell", so students meet both words.

## Scope

- **In:** elements 1 to 56 without the eight exceptions (Cr, Cu, Nb, Mo, Ru, Rh, Pd, Ag), which leaves 48; main-group ions; common d-block cations (Sc³⁺, Mn²⁺, Fe²⁺, Fe³⁺, Co²⁺, Ni²⁺, Zn²⁺,
  Cd²⁺); full and noble gas forms; core and valence electrons.
- **Sublevel sequence comes only from the periodic table.** No diagonal-arrow diagram, no memorised list, no mention of one.
- **Out:** exceptions, any f sublevel, quantum numbers, orbital shapes, excited states, magnetism, trends, and
  photoelectron spectra (the natural follow-up, see question 1). Ions of the exception metals (Cu²⁺, Ag⁺, Cr³⁺) are left
  out, since a student would start from an atom they cannot write.

## Learning design

**Prerequisites (named on the opening screen; nothing else assumed, so students without honors chemistry can do it):**
the atomic number is the number of protons; a neutral atom has as many electrons; a cation has lost electrons and an
anion has gained them. Every ion is printed with its charge.

**The three words (defined where they first appear, on screen all the way through the lesson):**

| Word | Plain meaning | In 2p⁴ | In the picture |
| --- | --- | --- | --- |
| Energy level (shell) | how far out the electrons are, on average | the 2 | one whole row |
| Sublevel (subshell) | a set of orbitals inside a level: s, p or d | 2p | one group of boxes, in its block's colour |
| Orbital | a space for up to 2 electrons | one of the three 2p orbitals | one box |

**The picture that stays beside every answer box** (levels stacked outward from the nucleus, s, p and d in the same colours as
the blocks of the periodic table; labels on the picture, no legend):

```
              s        p              d
 level 4    [↑↓]    [  ][  ][  ]
 level 3    [↑↓]    [↑↓][↑↓][↑↓]    [↑ ][↑ ][↑ ][↑ ][↑ ]
 level 2    [↑↓]    [↑↓][↑↓][↑↓]
 level 1    [↑↓]
 nucleus     25+          Mn   1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁵
```

It is drawn from what the student types: type `3d5` and five boxes fill in row 3. Putting 3d in row 3 also shows why
4s empties first: it is the outermost level. One diagram, one periodic table and one line of text always show the
same electrons.

**1. Novice chemist:** one new idea per step; worked, then faded, then alone; the routine stays on screen in the lesson:
(1) count the electrons, (2) read across the periodic table from H, (3) stop when the electrons run out; for a cation, write the atom
first, then take electrons from the highest energy level.

**2. Cognitive science:** predict before each reveal; the graded set is retrieval with the lesson's colours and labels gone from the
periodic table (the exam's is plain); types interleaved, never two alike in a row; first answer counts; each named slip has its own
feedback; a wrong answer is put right before Next. Lesson species are never graded.

**3. Dual code:** configuration, diagram and periodic table together on every screen, both directions (picture to
configuration, configuration to picture). A graded question shows the diagram of what the student typed but does not mark it
until Check.

## Steps (7 screens)

| # | Step | Words | Picture | The student | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | Start | Goal, prerequisites | A finished diagram | reads | 0.5 |
| 2 | Level, sublevel, orbital | The table above, one word at a time | Phosphorus's diagram | taps "energy level 3", "the 3p sublevel", "one 3p orbital", then says which each part of 3p³ is | 1.5 |
| 3 | Read the periodic table | "The row gives the level. The block gives the sublevel. In the d block the level is one less than the row." | Table with the s, p and d blocks coloured; each box lights as it is counted and an electron lands in the diagram | S worked; As faded (types from 4s on, meets 3d); Sr alone, in noble gas form | 2.5 |
| 4 | Ions | "Anion: keep filling. Cation: take electrons from the highest energy level first." | Electrons added to or lifted out of the diagram | S²⁻ worked; **predicts** which two electrons Fe loses, then sees Fe²⁺; Zn²⁺ alone | 2 |
| 5 | Fluency set (graded) | 10 questions, below | Diagram, plain periodic table | answers | 4.5 |
| 6 | Results | Score, results by type, which type to practise again | Diagram of each miss | reads | 0.5 |
| 7 | Keep practising (optional) | Endless, ungraded, choose the types | same | stops any time | none |

Total about 11.5 minutes. The walkthrough cannot time a student, so the teacher should time one class; the first thing to cut is Sr.

## The graded set: 10 questions, one point each, order shuffled

| Type | Example | Count | Answer |
| --- | --- | --- | --- |
| Atom, complete configuration | Write the complete electron configuration of Cl. | 1 | typed |
| Atom with d electrons, noble gas form | Write the noble gas configuration of Se. | 1 | typed |
| Main-group ion (one anion or cation) | Write the complete electron configuration of Ca²⁺. | 1 | typed |
| d-block cation | Write the electron configuration of Co²⁺. | 1 | typed |
| Which sublevel loses electrons first | From which sublevel are electrons lost first when Ni forms Ni²⁺? | 1 | choice |
| Configuration to element or ion | Which 2− ion has the configuration 1s² 2s² 2p⁶? | 1 | tap the periodic table |
| Level, sublevel or orbital | What does the outlined part of the diagram show? | 2 | choice; tap the diagram |
| Core and valence electrons | How many valence electrons does Br have? | 1 | typed |
| Same configuration | Which ion has the same electron configuration as Ar? | 1 | choice |

- Each question asks one thing. Choices use **Submit answer**; typed answers have **Check**. An unfinished or unreadable entry is
  told so and not counted.
- Multiple-choice wording was checked against past AP multiple choice for format, and is checked again for copying at the build.

**Typing a configuration:** type `1s22s22p4` or `1s2 2s2 2p4` and the superscripts form themselves, or tap sublevel and
number keys (touch). Either order of 4s and 3d is accepted, and noble gas form is accepted for "complete", as on the scoring
guidelines, except where the whole answer would be only a bracket (K⁺ as [Ar]): that must be written out.

**Slips with their own feedback:** 4d for 3d (row not lowered by one); 3d left out of a period 4 p-block atom; 3d electrons
removed before 4s; ion charge added the wrong way; the neutral atom written for the ion; the wrong noble gas core; more
electrons than a sublevel holds; the total off by one; 3p read as "an orbital" (it is a sublevel of three orbitals); 3d counted
as valence in Br.

## Build notes

- House shell: SCORM 1.2, score 0 to 100, `completed` at results, best score kept on retakes, saves in `cmi.suspend_data`, web
  page on Pages, offline, keyboard, touch, dark mode, reduced motion, 1366x520. Ids `ECONFIG_*`, save key `electron-configurations-state`.
- **One model:** a species is (element, charge). Its electrons, diagram, answer, accepted forms and slips are computed. The validator checks
  each neutral atom's sequence against the table position and types the ions' configurations a second time.
- Files: `elements.js`, `config.js`, `species.js`, `model.js` (configurations, parser, slips), `ptable.js`, `diagram.js`,
  `entry.js`, `problems.js`, `steps.js`, `app.js`, `scorm.js`, `util.js`; the usual four tools; README; answer key; zip.
