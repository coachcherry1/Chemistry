# Nuclear unit: practice handouts (paper)

Two practice handouts for honors chemistry, one sheet each, printed on both sides, with a teacher key for each.
They go with the two nuclear packages but are **not** part of either SCORM zip.

| File | What it is |
| --- | --- |
| `Alpha and Beta Decay - Practice Handout.pdf` | Handout 1 (2 pages): alpha and beta decay |
| `Alpha and Beta Decay - Practice Handout - KEY.pdf` | The same 2 pages with the answers in red, and a page of teacher notes |
| `Half-Life - Practice Handout.pdf` | Handout 2 (2 pages): half-life at whole half-lives, with the arrows |
| `Half-Life - Practice Handout - KEY.pdf` | The same 2 pages with the answers in red, and a page of teacher notes |
| `*.docx` | A Word version of each of the four, to edit |

**Look:** made to match the class's own worksheet and test (Times-style type, a Name line, one running question number,
plain bold part headings, Excel-style graphs with blue gridlines), not the look of the simulations.

**Math is written in LaTeX** in `build.js` (nuclear symbols `{}^{229}_{90}\mathrm{Th}`, equations, tallies, `\frac`, `\times 10^{23}`,
the key's calculations and dimensional analysis) and typeset by `tex.js` (a copy of the mole packages' LaTeX to MathML
renderer, extended for prescripts, ion charges, `\mathrm`, `\mathbf`, arrows and `\div`; anything it does not know stops the
build). Chromium prints the MathML; prose stays text, and a blank is never inside an equation.

**Word versions** (`.docx`, same names): made from the same pages as the PDFs (`walk.js` reads each page, the MathML included,
and `build_docx.py` writes it with python-docx). Text, blanks, tables and writing spaces are ordinary Word text; the math is
editable Word equations (nuclear symbols as in the class's 2025 test, fractions, powers of ten), with numbers, units and
symbols in Times; graphs and nucleus drawings are pictures. Two side-by-side columns are cut into table rows so they stay
level. LibreOffice shows the equations only with its math module (libreoffice-math) installed, and then in black. Editing
the .docx does not change the PDFs, and rebuilding overwrites the .docx files.

Rebuild with `node build.js` (needs Playwright, python-docx, and LibreOffice **with libreoffice-math** to count the Word pages:
without it the equations are not drawn and the count passes when it should not, so the script stops. It counts in its own
LibreOffice profile with equations at 10 pt, about Word's size; LibreOffice's default, 12 pt, overstates them). The script:

- uses only real isotopes that students have not met: none is in the packages' isotope list, the half-life worksheet
  or the 2025 test (the script fails if one is);
- computes every daughter with the packages' own `nuclides.js` and every half-life answer from NNDC half-lives
  (printed to 3 significant figures), so nothing is typed twice;
- checks that each handout is exactly 2 pages (the PDF and, printed by LibreOffice, the Word file), each key answer fits its writing space, the student copies hold no
  answers (not even hidden text) and there are no em dashes.

**Learning design** (the teacher notes on page 3 of each key say where each one is): retrieval first (Part A from
memory), calibration (circle how sure for each part, then the Check yourself table), dual coding (pictures read into
words and words drawn as pictures), worked examples with self-explanation, then fading, then on your own;
interleaved mixed practice (handout 2 makes the student write what they are finding first), find the mistake (the
common slips), why and how questions, and spacing (the atomic structure review in handout 1, a decay equation in
handout 2).
