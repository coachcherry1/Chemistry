# Learning review: ¹H NMR, an introduction

## 2026-12-21, reviewed against Klein Chapter 15 (¹H sections)

The teacher asked for a review against Klein, *Organic Chemistry*, Chapter 15 (15.1 to 15.10), with
vocabulary acquisition as the focus, and set the scope: chemically equivalent or not (no homotopic,
enantiotopic or diastereotopic), no anisotropic effects, no integration step curves (modern
spectrometers print a value under each signal), analysing proton spectra only, ¹³C held back. The
plan was approved in chat; every item except an HDI and formula version of Solve it (Klein's
SkillBuilder 15.8) was built. Reviewed against the three checks.

- **Check 1 (novice):** the activity now speaks Klein's language. Students meet "proton" defined
  once ("in NMR, each H atom is called a proton") and then used throughout, with "kinds of protons"
  for sets of equivalent ones; the intro maps Klein's location, area and shape to chemical shift,
  integration and multiplicity; Level 4 is named Multiplicity. Each lesson screen has a Key terms
  box (up to six terms in plain words), and every term stays in reach in a glossary in the reference
  panel that grows as levels unlock. The shift table now matches Klein's Table 15.2 (aryl 6.5 to 8,
  alcohol O–H 2 to 5, alkyl halide 2 to 4, aldehyde ~10, acid ~12), so the numbers students check
  against are the book's. The out-of-scope ideas are gone: the step curve is replaced by integration
  values under a bracket, and the aryl explanation no longer mentions circulating π electrons.
  **Missing:** Level 2 still asks students to read a whole shift table before they have used one;
  the Table 15.1 estimate in the feedback helps after a drop, not before. **Proposed fix:** a worked
  example on the Level 2 lesson screen (ethyl acetate's CH₂: 1.2 + 3 ≈ 4.2) before the first item.
- **Check 2 (cognitive science):** retrieval and spacing for vocabulary are new. A quick term check
  on every level-complete screen asks three meanings with four terms (one left over), two from the
  level just finished and one from an earlier level, so earlier words come back (spacing and
  interleaving); a wrong match shows what the chosen term does mean. Level 4's "4 peaks" reminders
  fade after the first two compounds, so the name has to carry its meaning (generation, faded
  support). Feedback names the term with the reasoning every time: "deshields … (inductive effect) …
  downfield", "labile" for an O–H, "n is the number of neighbouring protons; the multiplicity is
  n + 1". Level 2 feedback estimates each shift Klein's way (benchmark plus Table 15.1 adjustment,
  computed from the structure, within 0.3 ppm of every literature value), which is elaboration: why
  the signal is there, not only where. Level 5 explanations open with the characteristic that
  decides them (Number of signals, Integration, Multiplicity, Chemical shift), so the order of
  checking is modelled each time. **Missing:** the term check is ungraded and can be skipped, so it
  gives no calibration; and nothing records which terms a student missed. **Proposed fix:** if the
  teacher wants, count the term check's first answers in the level-complete accuracy line.
- **Check 3 (dual coding):** words now sit on the pictures they describe. Each CH₃, CH₂ and CH on
  the structures in Levels 1 and 2 is captioned methyl, methylene or methine, placed clear of every
  bond; the integration value sits under a bracket that spans its signal; Level 4's revealed
  spectrum labels each multiplet with its kind and multiplicity; Level 5's answer lists each signal
  as δ, I, m and names the pattern it belongs to (isolated ethyl, isopropyl, tert-butyl).
  **Missing:** the Key terms box and the glossary are words only; "shielded", "downfield" and
  "multiplicity" have no picture beside them. **Proposed fix:** a small spectrum sketch in the
  Level 2 and Level 4 key-term boxes (an arrow toward downfield; a quartet with its four peaks
  numbered).

Also brought up to the house rules while the package was open: no em dashes (the validator now
fails on one), British spelling, and progress kept only in `cmi.suspend_data` inside the LMS
(localStorage only standalone). The activity was played through in headless Chromium against a fake
LMS, at 1366x860, on a phone and in a 1366x520 Chromebook frame. At 1366x520 Level 2's spectrum
fell below the drawing, so on short screens the drawing now sits in the right-hand column with the
letter tray and the whole spectrum stays in view; Levels 1, 3, 4 and 5 already fit. Still not done:
a committed `tools/layout.js` and walkthrough, so these checks are not yet repeatable from the
package.
