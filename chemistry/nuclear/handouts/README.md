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

**Word versions** (`.docx`, same names): made from the same pages as the PDFs (`walk.js` describes each page, `build_docx.py`
writes it with python-docx). Text, blanks, tables and writing spaces are ordinary Word text; nuclear symbols are Word
equations (mass number over atomic number), as in the class's 2025 test; graphs and nucleus drawings are pictures. Word,
not Google Docs or LibreOffice, shows those equations (the others leave them blank). Editing the .docx does not change the
PDFs, and rebuilding overwrites the .docx files.

Rebuild with `node build.js` (needs Playwright, python-docx, and LibreOffice to count the Word pages). The script:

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
