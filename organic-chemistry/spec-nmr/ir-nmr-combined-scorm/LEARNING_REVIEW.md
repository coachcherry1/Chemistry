# Learning review: IR and ¹H NMR, identify the compound

## 2026-12-24, after the teacher's review (zip v3)

The teacher's points: the integration was only read off the graph; the wrong choices did not distract; "shift zone" is not a
phrase of NMR; "verify" is not a term to learn.

### Check 1: write for a novice chemist

**Strong.** Reading measured areas is the method of the NMR intro, now worked once more before it is asked (its own step in the
worked example, predicted first) and kept in the reference and the hint. Every word on screen is one a chemist uses or a plain
one. Feedback on a wrong H count names the signal, its area and what one H is worth in that spectrum.

**Missing.** An integration of an O–H or N–H reads a few per cent low, as on an instrument; nothing on screen says why.

### Check 2: use the best cognitive science

**Strong.** Wrong H counts add up to the formula, so counting the total is no longer enough. The pieces are two by two, so
neither reading alone gives the answer and no choice stands out. The wrong isomers are the most similar ones, one for each
spectrum to reject. The term check is retrieval now: the meanings used to stand beside it.

**Missing.** As before, the Level 2 case file is practice only, and nothing yet brings these problems back later.

### Check 3: dual-code everything

**Strong.** Each integration value sits under its own bracket, joined to it by a line where signals are close; each piece is
drawn above its words.

**Missing.** The Hint and the term check are words only.

### Checked

`node tools/validate.js` (now also: the divide, round and scale method gives the right H for all 72 compounds; the wrong H counts add
up; the pieces are two by two; every term has three rivals; no "zone" or "verify"), `node tools/walkthrough.js`,
`node tools/layout.js` (every view at 1366x520 and 1366x650, and every spectrum's integration values at five widths).

## 2026-12-23, after the teacher's review (zip v2)

The teacher's points: the IR asked for too much precision and had no minor gridlines; students were expected to tell
esters from ketones; the NMR did not look like a real NMR; the textbook's author was named to students who do not have
the book; too much care went into literature values.

### Check 1: write for a novice chemist

**Strong.** The IR has one question with the same six choices every time, all bonds: the student reads the axis left to
right and looks for one shape at a time. Every C=O is a carbonyl. Shifts are six zones, in a picture and a table in the
reference, and every question can be answered from the zone; none turns on a second decimal place. Feedback says what to
look for ("an acid O–H would be one enormously broad band from 3300 to 2500, and this spectrum has none"). The header is
one line and the spectrum being read takes most of the screen.

**Missing.** The case file adds "another O between carbons" for an ester or an ether from the formula; a student who
skims may not see where it came from (the feedback to the right answer says so once).

### Check 2: use the best cognitive science

**Strong.** Unchanged from v1: warm-up from memory, a worked example whose steps are predicted first, support that fades
over four levels, first try counted, no opt out. The effort now goes into the reading of the spectra, not into measuring
off a small plot. A labile O–H or N–H is found last, by elimination, as a chemist does.

**Missing.** As in v1, the Level 2 case file is practice only, and nothing yet brings these problems back later.

### Check 3: dual-code everything

**Strong.** Both gaps named in the v1 review are closed: every piece choice is drawn (the H next door, the group, what it is
bonded to) beside its words, and a case-file line has a show button that lights its band or peak. The reference has the IR
and the ppm axis as pictures above their tables.

**Missing.** The Hint is still words only.

### Checked

`node tools/validate.js` (the bank, every question, 300 draws; no exact wavenumber or shift in any question; no two signals
of a drawn spectrum touch; the textbook never named), `node tools/walkthrough.js` (four runs), `node tools/layout.js` (every
view at 1366x520 and 1366x650).

## 2026-12-21, first build (zip v1)

Reviewed against the plan (`PLAN.md`, with the teacher's answers) and the three checks of the house rules.

### Check 1: write for a novice chemist

**Strong.** The prerequisites are on the opening screen (the IR and NMR activities, Klein's Table 15.1). One
routine, Klein's five steps of 15.10 with the IR added, stays on screen with the current step lit, in the same
words every time. Support fades in order: a worked example (predict, then see each step), Level 1 with the
compound named and the case file filling itself in, Level 2 with the candidates shown, Level 3 with the reference
closed and the candidates only at the end, Level 4 with none. New words (constitutional isomers, piece, labile,
assemble, verify) are defined where they first appear and kept in the glossary. Every wrong answer gets its own
reason and the next move ("A septet has 7 peaks, so ..."; "Those add up to 9 H, but C₄H₈O₂ has 8"). Amine and
nitrile values, which Klein's tables do not give, are starred everywhere.

**Missing.** In Level 1 an ether, a 3° amine or an alkyl halide has only one IR band to label (C–H): the student
learns that absence is the evidence, but only from the case-file line. The Hint in Levels 3 and 4 is the same for
every problem of a kind.

**Proposed fix.** In Level 1, ask "What is missing?" after labelling (no O–H, no C=O, no N–H) for those
compounds. Make the hints name the signal or band in front of the student (the piece hint already does).

### Check 2: use the best cognitive science

**Strong.** Retrieval: the warm-up asks from memory before the reference opens; Level 3 closes the reference and
takes the ranges off nothing but the case file; a term check ends each level (two terms of the level, one from
earlier). Interleaving: no two problems in a row share a formula and each level mixes families (alcohols and
ethers, carbonyls, acids and esters, amines, nitriles and halides). Generation: every worked step is predicted
first, and each level opens with a *Which spectrum?* card. Calibration: the first try counts from Level 2 on.
Plan for error and no opt out: every wrong option is one named slip (IR misread, the same pieces in the wrong
places, n read as n + 1, a ratio not scaled to the formula), and a wrong answer is struck out and answered again.
Elaboration: the reason under each wrong candidate says why, from the IR or the NMR.

**Missing.** The Level 2 case file is practice (only the pick counts), so a student can click through it. Spacing
reaches back to the IR and NMR activities but nothing yet brings this activity back later.

**Proposed fix.** Count the Level 2 case file too, if the teacher wants it graded. Put two of these problems into
the next review set (the addition-reactions review is the model).

### Check 3: dual-code everything

**Strong.** Both spectra stay on screen while the student works; the NMR signal a question is about is lit (the
box and the trace), and each close-up box carries its δ and integration on the picture. Every candidate, every
compound of Level 1 and every finished problem is drawn with its protons lettered and coloured. Both directions:
the levels read spectra into words and structures; the *Which spectrum?* cards go from a structure to a spectrum.
Level 4's count of C, H, N and O beside the formula is a picture of "use every atom".

**Missing.** The piece choices in Levels 3 and 4 are words only ("a CH₂, 3 neighbouring H, on an O atom"); the plan
asked for each piece to be drawn. A case-file line does not light the band or signal it came from.

**Proposed fix.** Draw each piece choice as a small condensed fragment (the group in its signal's colour, its
neighbours in grey, the atom it sits on) beside its words, and make each case-file line light its band or box on
hover and focus.

### Checked

`node tools/validate.js` (the bank, both spectra, 2,400 questions and 300 draws), `node tools/walkthrough.js`
(three runs against a fake LMS: wrong first answers, a reload in the middle of a Level 3 problem, a retake that
keeps the best score, the web version with no LMS), `node tools/layout.js` (every view at 1366x520 and 1366x650).
