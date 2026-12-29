# Polyatomic ion list: the printable sheet

`Polyatomic_Ion_List.pdf` and `.docx`: the class's 20 polyatomic ions on one Letter page, grouped by charge, each with its name and formula.
Students in the AP prep course get it for the Unit 1 checkpoint, the practice exam and the entrance exam.

Built from the list in `../polyatomic-ions-scorm/src/js/ions.js`, so the sheet and the activity cannot disagree. After changing that list:

```bash
python3 build.py                      # needs node, python-docx and LibreOffice; fails if it runs past one page
python3 ../../../ap-chemistry-prep/build.py   # refreshes the copy in the upload folder
```
