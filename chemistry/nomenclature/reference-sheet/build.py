"""build.py: the one-page Polyatomic Ion List (Word and PDF), from the class's 20 ions in
../polyatomic-ions-scorm/src/js/ions.js. Needs node, python-docx and LibreOffice.

    python3 build.py
"""
import json
import os
import re
import subprocess
import sys

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.shared import Inches, Pt

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "../polyatomic-ions-scorm/src/js/ions.js")
OUT = "Polyatomic_Ion_List"
js = "const vm=require('vm'),c={};vm.createContext(c);vm.runInContext(require('fs').readFileSync(%s,'utf8'),c);console.log(JSON.stringify(vm.runInContext('Ions.LIST',c)))" % json.dumps(SRC)
ions = json.loads(subprocess.run(["node", "-e", js], check=True, capture_output=True, text=True).stdout)
if len(ions) != 20:
    sys.exit("expected 20 ions, found %d" % len(ions))

d = Document()
s = d.sections[0]
s.page_width, s.page_height = Inches(8.5), Inches(11)
s.left_margin = s.right_margin = Inches(1)
s.top_margin = s.bottom_margin = Inches(0.8)
st = d.styles["Normal"]
st.font.name, st.font.size = "Times New Roman", Pt(14)
st.element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman")
st.paragraph_format.space_before = st.paragraph_format.space_after = Pt(0)
d.core_properties.title, d.core_properties.author = "Polyatomic Ion List", ""


def ion(p, x):
    for t in re.findall(r"\d+|\D+", x["f"]):
        r = p.add_run(t)
        if t.isdigit():
            r.font.subscript = True
    q = x["q"]
    p.add_run((str(abs(q)) if abs(q) > 1 else "") + ("+" if q > 0 else "\u2212")).font.superscript = True


p = d.add_paragraph()
r = p.add_run("Polyatomic Ion List")
r.bold, r.font.size = True, Pt(18)
p.paragraph_format.space_after = Pt(10)
# by charge; inside a charge the ions of one element are together, most O first
FAM = ["NH", "N", "Cl", "Br", "Mn", "OH", "CN", "Ac", "C", "S", "Cr", "Cr2", "OO", "P"]
if {x["fam"] for x in ions} - set(FAM):
    sys.exit("an ion's family is missing from FAM")
rows = 0
for q, head in [(1, "Charge 1+"), (-1, "Charge 1\u2212"), (-2, "Charge 2\u2212"), (-3, "Charge 3\u2212")]:
    here = sorted([x for x in ions if x["q"] == q], key=lambda x: (FAM.index(x["fam"]), -int((re.search(r"O(\d*)$", x["f"]) or [0, "0"])[1] or 1)))
    p = d.add_paragraph()
    p.add_run(head).bold = True
    p.paragraph_format.space_before, p.paragraph_format.space_after = Pt(9), Pt(3)
    p.paragraph_format.keep_with_next = True
    t = d.add_table(rows=0, cols=2)
    t.style, t.alignment = "Table Grid", WD_TABLE_ALIGNMENT.LEFT
    for x in here:
        c = t.add_row().cells
        c[0].width, c[1].width = Inches(3), Inches(3)
        c[0].paragraphs[0].add_run(x["n"])
        ion(c[1].paragraphs[0], x)
        if x["n"] == "acetate":
            c[1].paragraphs[0].add_run("  (also written ")
            ion(c[1].paragraphs[0], {"f": "CH3COO", "q": -1})
            c[1].paragraphs[0].add_run(")")
        rows += 1
if rows != 20:
    sys.exit("only %d ions were placed" % rows)
path = os.path.join(HERE, OUT + ".docx")
d.save(path)
subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", HERE, path], check=True, capture_output=True)
pages = re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", os.path.join(HERE, OUT + ".pdf")], check=True, capture_output=True, text=True).stdout).group(1)
if pages != "1":
    sys.exit("the list runs to %s pages" % pages)
print("ok: %d ions on one page" % rows)
