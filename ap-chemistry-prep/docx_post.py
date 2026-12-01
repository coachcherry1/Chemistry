#!/usr/bin/env python3
"""After pandoc: stretch every table to the full text width (landscape Letter, 0.6 inch margins = 9.8 inches), keeping the column proportions."""
import sys
from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

TOTAL = int(9.8 * 1440)
d = Document(sys.argv[1])
for t in d.tables:
    tbl = t._tbl
    grid = tbl.find(qn("w:tblGrid"))
    cols = grid.findall(qn("w:gridCol"))
    ws = [int(c.get(qn("w:w"))) for c in cols]
    s = float(sum(ws)) or 1.0
    new = [max(500, int(round(w / s * TOTAL))) for w in ws]
    for c, w in zip(cols, new):
        c.set(qn("w:w"), str(w))
    pr = tbl.tblPr
    for old in pr.findall(qn("w:tblW")):
        pr.remove(old)
    w = OxmlElement("w:tblW"); w.set(qn("w:w"), str(TOTAL)); w.set(qn("w:type"), "dxa"); pr.append(w)
    lay = pr.find(qn("w:tblLayout"))
    if lay is None:
        lay = OxmlElement("w:tblLayout"); pr.append(lay)
    lay.set(qn("w:type"), "fixed")
    for row in t.rows:
        for cell, wd in zip(row.cells, new):
            tcPr = cell._tc.get_or_add_tcPr()
            for old in tcPr.findall(qn("w:tcW")):
                tcPr.remove(old)
            x = OxmlElement("w:tcW"); x.set(qn("w:w"), str(wd)); x.set(qn("w:type"), "dxa"); tcPr.insert(0, x)
d.save(sys.argv[1])
