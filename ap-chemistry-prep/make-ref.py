#!/usr/bin/env python3
"""Makes reference.docx for pandoc: landscape Letter, 0.6 inch margins, Calibri 10 point, bordered tables with a shaded header row."""
import sys
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.section import WD_ORIENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

d = Document(sys.argv[1])
s = d.sections[0]
s.orientation = WD_ORIENT.LANDSCAPE
s.page_width, s.page_height = Inches(11), Inches(8.5)
s.left_margin = s.right_margin = Inches(0.6)
s.top_margin = s.bottom_margin = Inches(0.6)
byid = {x.style_id: x for x in d.styles}
for sid in ("Normal", "BodyText", "FirstParagraph", "Compact"):
    if sid in byid:
        st = byid[sid]
        st.font.name = "Calibri"
        st.font.size = Pt(10)
        st.element.get_or_add_rPr().rFonts.set(qn("w:eastAsia"), "Calibri")
for sid, size in (("Title", 24), ("Subtitle", 14), ("Heading1", 16), ("Heading2", 13), ("Heading3", 11)):
    if sid in byid:
        st = byid[sid]
        st.font.name = "Calibri"; st.font.size = Pt(size); st.font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)
if "VerbatimChar" in byid:
    byid["VerbatimChar"].font.size = Pt(8)
tbl = byid["Table"]
el = tbl.element
for old in el.findall(qn("w:tblPr")):
    el.remove(old)
pr = OxmlElement("w:tblPr")
b = OxmlElement("w:tblBorders")
for side in ("top", "left", "bottom", "right", "insideH", "insideV"):
    x = OxmlElement("w:" + side)
    x.set(qn("w:val"), "single"); x.set(qn("w:sz"), "4"); x.set(qn("w:space"), "0"); x.set(qn("w:color"), "999999")
    b.append(x)
pr.append(b)
m = OxmlElement("w:tblCellMar")
for side, w in (("top", 40), ("left", 80), ("bottom", 40), ("right", 80)):
    x = OxmlElement("w:" + side); x.set(qn("w:w"), str(w)); x.set(qn("w:type"), "dxa"); m.append(x)
pr.append(m)
el.insert(0, pr)
# a shaded, bold first row
sp = OxmlElement("w:tblStylePr"); sp.set(qn("w:type"), "firstRow")
rp = OxmlElement("w:rPr"); bold = OxmlElement("w:b"); rp.append(bold); sp.append(rp)
tp = OxmlElement("w:tcPr"); sh = OxmlElement("w:shd"); sh.set(qn("w:val"), "clear"); sh.set(qn("w:color"), "auto"); sh.set(qn("w:fill"), "DCE6F1"); tp.append(sh); sp.append(tp)
el.append(sp)
d.save(sys.argv[2])
