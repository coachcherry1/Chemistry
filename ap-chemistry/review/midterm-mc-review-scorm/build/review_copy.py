"""Write the teacher's review copy: review-copy/AP Midterm Review - Teacher Copy.docx and .pdf.

    python3 build/review_copy.py

Every question, grouped by topic, with its pictures, the key, the feedback on each wrong choice,
the steps (t05) and the worked explanation with its ICE or PVnT table, from the same data as the player (build.build()).
Times New Roman. In the Word copy the math (typeset from LaTeX by build/tex.js) is written as Word equations the
teacher can edit, with the cancelled units struck through, and the ICE and PVnT tables are Word tables. The PDF is
printed by Chromium from the same HTML the students see, so its math looks as it does in the player (LibreOffice here
cannot draw Word equations). Not part of the SCORM zip.
"""
import html as htmllib
import os
import re
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

HERE = os.path.dirname(os.path.abspath(__file__))
PKG = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import build  # noqa: E402
import items  # noqa: E402

OUT = os.path.join(PKG, "review-copy")
NAME = "AP Midterm Review - Teacher Copy"
TITLE = "AP Chemistry Midterm Review: Mixed Multiple Choice"
FONT = "Times New Roman"
INTRO = [
    "Teacher review copy. 60 new questions with the topic mix of the midterm (questions 46 to 60 were added in v7, in "
    "about the same ratio), for practice only: the opening screen tells "
    "students it does not count toward their grade. Students see them one at a time, topics mixed, with no topic label, "
    "in a random order of their own (new on every run). They select a choice and press Submit answer. A wrong answer is "
    "struck out, its feedback appears, and the other choices lock for 6 seconds; they keep going until they reach the "
    "right answer, then see the worked explanation (the other choices fold away; a button shows them again). A missed "
    "question comes back 4 questions later with the choices reshuffled (at most twice). The score is the percent right on "
    "the first try; a retake uses a new random order and the best score is kept. Calculators and the Equations panel are "
    "allowed.",
    "The math is typeset from LaTeX, with the units that cancel struck through. Equilibrium calculations are worked with "
    "ICE tables; gas-law questions with PVnT tables, proportional reasoning and particle collisions.",
    "Below, the questions are grouped by topic and numbered for reference only; a student's own question numbers follow "
    "their random order. Students see the choices shuffled, except where noted; the key is in bold and the feedback for "
    "each wrong choice is under it in italics.",
]


FIRST = 45          # questions 1 to 45 are the first set; 46 to 60 were added in v7
NEW_NAME = "AP Midterm Review - New Questions 46 to 60"
NEW_INTRO = [
    "Questions 46 to 60: the 15 questions added in v7, for the teacher's review. They join the first 45 in about the same "
    "topic mix (table below). Each has a short stimulus (a graph, a particle diagram, a data table or an experiment), one "
    "question and four parallel choices, and every wrong choice is built from one named error, with its own feedback. "
    "Checked against past AP multiple choice, Dec 2026.",
    "Students meet them mixed in with the other 45, in a random order of their own, with the same player: Submit answer, "
    "a struck-out wrong choice with its feedback and a 6-second lock, answer until right, missed questions come back. The "
    "numbers here match the full teacher copy. The key is in bold, the feedback for each wrong choice is under it in "
    "italics, and the explanation the student sees after the right answer follows.",
]


# ---------------------------------------------------------------- Word: math as Word equations (OMML)

def el(tag, **attrs):
    e = OxmlElement(tag)
    for k, v in attrs.items():
        e.set(qn(k), str(v))
    return e


def wrap(tag, kids):
    e = OxmlElement(tag)
    for k in kids:
        e.append(k)
    return e


def mrun(text, kind, f, bold=False):
    """One run of an equation. kind: "var" (an italic letter in Cambria Math), "op" (upright Cambria Math) or "plain"
    (normal text in Times: numbers, units, formulas), as the player shows them."""
    r = OxmlElement("m:r")
    mpr = OxmlElement("m:rPr")
    if kind == "plain":
        mpr.append(OxmlElement("m:nor"))   # the schema allows m:nor or m:sty, not both; bold comes from w:b below
    else:
        mpr.append(el("m:sty", **{"m:val": ("bi" if kind == "var" else "b") if bold else ("i" if kind == "var" else "p")}))
    r.append(mpr)
    rpr = OxmlElement("w:rPr")
    font = FONT if kind == "plain" else "Cambria Math"
    rpr.append(el("w:rFonts", **{"w:ascii": font, "w:hAnsi": font, "w:cs": font}))
    if bold:
        rpr.append(OxmlElement("w:b"))
    if f.get("colour"):
        rpr.append(el("w:color", **{"w:val": f["colour"]}))
    if f.get("size"):
        rpr.append(el("w:sz", **{"w:val": int(round(f["size"] * 2))}))
    r.append(rpr)
    t = OxmlElement("m:t")
    t.text = text
    t.set(qn("xml:space"), "preserve")
    r.append(t)
    return r


def omml(n, f, bold=False):
    """A MathML element (from build/tex.js) as a list of Word equation elements, nearly one to one."""
    tag = n.tag.split("}")[-1]
    kids = list(n)
    bold = bold or "font-weight:bold" in (n.get("style") or "")
    one = lambda k: omml(k, f, bold)  # noqa: E731
    if tag == "mi":
        upright = n.get("mathvariant") == "normal" or len(n.text or "") > 1
        return [mrun(n.text or "", "op" if upright else "var", f, bold)]
    if tag == "mo":
        return [mrun(n.text or "", "op", f, bold)]
    if tag in ("mn", "mtext"):
        return [mrun(n.text or "", "plain", f, bold)]
    if tag == "mspace":
        return [mrun(" ", "op", f, bold)]
    if tag == "mrow" and "cx" in (n.get("class") or "").split():
        # \cancel: a border box with every border hidden, struck from bottom left to top right (as on the screen)
        pr = wrap("m:borderBoxPr", [el("m:" + h, **{"m:val": "1"})
                                    for h in ("hideTop", "hideBot", "hideLeft", "hideRight", "strikeBLTR")])
        return [wrap("m:borderBox", [pr, wrap("m:e", [x for k in kids for x in one(k)])])]
    if tag in ("math", "mrow", "mstyle"):
        return [x for k in kids for x in one(k)]
    if tag == "mfrac":
        return [wrap("m:f", [wrap("m:num", one(kids[0])), wrap("m:den", one(kids[1]))])]
    if tag == "msup":
        return [wrap("m:sSup", [wrap("m:e", one(kids[0])), wrap("m:sup", one(kids[1]))])]
    if tag == "msub":
        return [wrap("m:sSub", [wrap("m:e", one(kids[0])), wrap("m:sub", one(kids[1]))])]
    if tag == "msubsup":
        return [wrap("m:sSubSup", [wrap("m:e", one(kids[0])), wrap("m:sub", one(kids[1])), wrap("m:sup", one(kids[2]))])]
    if tag == "msqrt":
        pr = wrap("m:radPr", [el("m:degHide", **{"m:val": "1"})])
        return [wrap("m:rad", [pr, OxmlElement("m:deg"), wrap("m:e", [x for k in kids for x in one(k)])])]
    raise ValueError("no Word equation for <%s>" % tag)


def equation(par, mathml, f, display=False):
    m = wrap("m:oMath", omml(ET.fromstring(mathml), f))
    par._p.append(wrap("m:oMathPara", [m]) if display else m)


# ---------------------------------------------------------------- Word: build.py's HTML as paragraphs and tables

TOKEN = re.compile(r'(<math[\s\S]*?</math>|<table class="work[^"]*">[\s\S]*?</table>|<div class="eq">|<div class="ep">|</div>'
                   r'|<sub>|</sub>|<sup>|</sup>|<br>|<b>|</b>|<span class="nw">|</span>)')


def text_run(par, txt, f, mode=None):
    mode = mode or {}
    txt = htmllib.unescape(re.sub(r"<[^>]+>", "", txt))
    if not txt:
        return
    r = par.add_run(txt)
    r.bold, r.italic = bool(f.get("bold") or mode.get("b")), bool(f.get("italic"))
    r.font.name = FONT
    if f.get("size"):
        r.font.size = Pt(f["size"])
    if f.get("colour"):
        r.font.color.rgb = RGBColor.from_string(f["colour"])
    if mode.get("sub"):
        r.font.subscript = True
    elif mode.get("sup"):
        r.font.superscript = True


class Writer:
    """Writes build.py's HTML into a document or a table cell: text and inline math into the current paragraph, each
    explanation paragraph into a new one, a display equation into a centred paragraph of its own, a worked table as a
    Word table."""

    def __init__(self, box, f=None, indent=None, first=None):
        self.box, self.f, self.indent = box, dict(f or {}), indent
        self.par, self.dirty = first, False

    def cur(self):
        if self.par is None:
            self.par = self.box.add_paragraph()
            if self.indent:
                self.par.paragraph_format.left_indent = Inches(self.indent)
        return self.par

    def write(self, html):
        mode = {}
        for tok in TOKEN.split(html):
            if not tok or tok in ('<div class="eq">', "</div>", '<span class="nw">', "</span>"):
                continue
            if tok.startswith("<math"):
                if 'display="block"' in tok:
                    self.par = None
                    p = self.cur()
                    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                    equation(p, tok, self.f, True)
                    self.par, self.dirty = None, False
                else:
                    equation(self.cur(), tok, self.f)
                    self.dirty = True
            elif tok == '<div class="ep">':
                if self.dirty:
                    self.par, self.dirty = None, False
            elif tok.startswith("<table"):
                self.table(tok)
                self.par, self.dirty = None, False
            elif tok in ("<sub>", "<sup>"):
                mode[tok[1:4]] = True
            elif tok in ("</sub>", "</sup>"):
                mode.pop(tok[2:5], None)
            elif tok == "<b>":
                mode["b"] = True
            elif tok == "</b>":
                mode.pop("b", None)
            elif tok == "<br>":
                self.cur().add_run().add_break()
            else:
                text_run(self.cur(), tok, self.f, mode)
                self.dirty = True
        return self

    def table(self, tok):
        cap = re.search(r"<caption>([\s\S]*?)</caption>", tok)
        if cap:
            self.par = None
            Writer(self.box, dict(self.f, bold=True, size=10), first=self.cur()).write(cap.group(1))
        rows = [re.findall(r'<t([hd])( class="op")?>([\s\S]*?)</t[hd]>', r) for r in re.findall(r"<tr>([\s\S]*?)</tr>", tok)]
        t = self.box.add_table(rows=len(rows), cols=len(rows[0]))
        t.style = "Table Grid"
        t.alignment = WD_TABLE_ALIGNMENT.CENTER
        for r, row in enumerate(rows):
            for c, (kind, op, inner) in enumerate(row):
                cell = t.rows[r].cells[c]
                p = cell.paragraphs[0]
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                Writer(cell, dict(self.f, size=10, bold=kind == "h" and not op), first=p).write(inner)
        self.box.add_paragraph()


def picture(box, spec, max_in):
    w_in = min(spec["w"] / 96.0, max_in)
    box.add_paragraph().add_run().add_picture(os.path.join(build.SRC, spec["src"]), width=Inches(w_in))


def strand_counts(data):
    counts = {}
    for it in data:
        counts[it["s"]] = counts.get(it["s"], 0) + 1
    return counts


def word(data, by):
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = FONT
    st.font.size = Pt(11)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    for s in ("Title", "Heading 1", "Heading 2"):
        doc.styles[s].font.name = FONT
        doc.styles[s].font.color.rgb = RGBColor(0, 0, 0)
        rf = doc.styles[s].element.rPr.rFonts
        for att in ("asciiTheme", "hAnsiTheme", "eastAsiaTheme", "cstheme"):
            rf.attrib.pop(qn("w:" + att), None)
        for att in ("ascii", "hAnsi", "eastAsia", "cs"):
            rf.set(qn("w:" + att), FONT)
    sec = doc.sections[0]
    sec.left_margin = sec.right_margin = Inches(0.8)
    sec.top_margin = sec.bottom_margin = Inches(0.7)

    doc.add_heading(TITLE, level=0)
    for x in INTRO:
        Writer(doc).write(build.markup(x))
    counts = strand_counts(data)
    t = doc.add_table(rows=1, cols=2)
    t.style = "Table Grid"
    t.rows[0].cells[0].text, t.rows[0].cells[1].text = "Topic", "Questions"
    for k, name in items.STRANDS.items():
        row = t.add_row().cells
        row[0].text, row[1].text = name, str(counts[k])

    for n, it in enumerate(items.ITEMS, 1):
        iid = it["id"]
        it = by[iid]
        h = doc.add_heading(level=2)
        text_run(h, "%d. %s (%s)" % (n, items.STRANDS[it["s"]], iid), {})
        Writer(doc).write(it["stem"])
        if it.get("table"):
            tab = doc.add_table(rows=0, cols=len(it["table"][0]))
            tab.style = "Table Grid"
            tab.alignment = WD_TABLE_ALIGNMENT.LEFT
            for r, row in enumerate(it["table"]):
                cells = tab.add_row().cells
                for c, txt in zip(cells, row):
                    Writer(c, {"bold": r == 0, "size": 10}, first=c.paragraphs[0]).write(txt)
            doc.add_paragraph()
        if it.get("img"):
            picture(doc, it["img"], 3.6)
        if it.get("steps"):
            text_run(doc.add_paragraph(), "Steps shown above the choices (scaffolding):", {"bold": True})
            for k, x in enumerate(it["steps"], 1):
                Writer(doc, indent=0.25).write("%d. " % k + x)
        if it.get("fixed"):
            text_run(doc.add_paragraph(), "The choices stay in this order.", {"italic": True, "size": 10})
        if it.get("grid"):
            g = doc.add_table(rows=2, cols=2)
            for k, c in enumerate(it["choices"]):
                cell = g.rows[k // 2].cells[k % 2]
                Writer(cell, {"bold": c["ok"], "size": 10}, first=cell.paragraphs[0]).write(
                    "ABCD"[k] + ". " + c["t"] + (" (key)" if c["ok"] else ""))
                picture(cell, c["img"], 2.6)
                if not c["ok"]:
                    Writer(cell, {"italic": True, "size": 9, "colour": "555555"}).write(c["fb"])
        else:
            for k, c in enumerate(it["choices"]):
                Writer(doc, {"bold": c["ok"]}, indent=0.25).write("ABCD"[k] + ". " + c["t"] + (" (key)" if c["ok"] else ""))
                if not c["ok"]:
                    Writer(doc, {"italic": True, "size": 10, "colour": "555555"}, indent=0.55).write(c["fb"])
        p = doc.add_paragraph()
        text_run(p, "Explanation: ", {"bold": True})
        Writer(doc, first=p).write(it["explain"])
        if it.get("eimg"):
            picture(doc, it["eimg"], 3.6)
    path = os.path.join(OUT, NAME + ".docx")
    doc.save(path)
    return path


# ---------------------------------------------------------------- PDF: the same HTML, printed by Chromium

PDF_JS = r"""
let chromium;
try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("/opt/node22/lib/node_modules/playwright")); }
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto("file://" + process.argv[2]);
  await p.evaluate(() => Promise.all([...document.images].map((im) => im.decode().catch(() => null))));
  await p.pdf({ path: process.argv[3], format: "Letter", printBackground: true, margin: { top: "0.6in", bottom: "0.6in", left: "0.75in", right: "0.75in" },
                displayHeaderFooter: true, headerTemplate: "<span></span>",
                footerTemplate: '<div style="font: 9px Times New Roman, serif; width: 100%; text-align: center;"><span class="pageNumber"></span></div>' });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
"""

PDF_CSS = """
body { font-family: "Times New Roman", Times, serif; font-size: 11pt; line-height: 1.35; color: #000; margin: 0; }
h1 { font-size: 19pt; margin: 0 0 8px; } h2 { font-size: 13pt; margin: 16px 0 4px; break-after: avoid; }
img { display: block; margin: 4px 0; } .stemimg, .eimg { max-width: 3.5in; } .cimg { max-width: 2.5in; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 18px; }
.choice { margin: 2px 0 0 0.25in; } .choice.key { font-weight: bold; } .grid .choice { margin-left: 0; }
.fb { margin: 0 0 3px 0.55in; font-style: italic; color: #444; font-size: 10pt; } .grid .fb { margin-left: 0; }
.steps { margin: 4px 0 4px 0.25in; } .steps ol { margin: 2px 0; }
table { border-collapse: collapse; margin: 4px 0 6px; } td, th { border: 1px solid #888; padding: 2px 8px; text-align: center; }
table.topics td, table.topics th { text-align: left; }
table.work caption { text-align: left; font-weight: bold; font-size: 10pt; }
table.work tr:first-child th:first-child { border-top-color: transparent; border-left-color: transparent; }
table.work .op { border-top-color: transparent; border-bottom-color: transparent; padding: 2px 3px; font-weight: normal; }
math { font-family: "Cambria Math", "STIX Two Math", "Latin Modern Math", "Noto Serif", serif; }
math .cx { background: linear-gradient(to top right, transparent calc(50% - 1px), #b3261e calc(50% - 1px),
           #b3261e calc(50% + 0.6px), transparent calc(50% + 0.6px)); }
.eq { margin: 2px 0 4px; } .ep { margin: 0 0 4px; }
.choice .eq { display: inline-block; vertical-align: middle; margin: 0 6px; }
section { break-inside: auto; } h2 + div { break-before: avoid; } .nw { white-space: nowrap; } .note { font-style: italic; font-size: 10pt; }
.explain { margin-top: 4px; } .explain > b { display: block; }
"""


def pdf(data, by, new_only=False):
    """The whole teacher copy, or (new_only) questions 46 to 60 with their place in the topic mix."""
    def img(spec, cls):
        return '<img class="%s" src="%s" alt="" width="%d">' % (cls, os.path.join(build.SRC, spec["src"]), spec["w"])
    counts = strand_counts(data)
    name, title, intro = (NEW_NAME, TITLE + ": Questions 46 to 60", NEW_INTRO) if new_only else (NAME, TITLE, INTRO)
    out = ["<!DOCTYPE html><html><head><meta charset='utf-8'><title>%s</title><style>%s</style></head><body>" % (name, PDF_CSS),
           "<h1>%s</h1>" % title]
    out += ["<p>%s</p>" % build.markup(x) for x in intro]
    if new_only:
        first = strand_counts([by[it["id"]] for it in items.ITEMS[:FIRST]])
        new = strand_counts([by[it["id"]] for it in items.ITEMS[FIRST:]])
        tot = len(items.ITEMS)
        out.append("<table class='topics'><tr><th>Topic</th><th>Questions 1 to %d</th><th>New, 46 to %d</th><th>All %d</th>"
                   "<th>Share of all</th></tr>%s</table>" % (FIRST, tot, tot, "".join(
                       "<tr><td>%s</td><td>%d</td><td>%d</td><td>%d</td><td>%d%%</td></tr>"
                       % (nm, first[k], new[k], counts[k], round(100 * counts[k] / tot)) for k, nm in items.STRANDS.items())))
    else:
        out.append("<table class='topics'><tr><th>Topic</th><th>Questions</th></tr>%s</table>"
                   % "".join("<tr><td>%s</td><td>%d</td></tr>" % (nm, counts[k]) for k, nm in items.STRANDS.items()))
    for n, it in enumerate(items.ITEMS, 1):
        if new_only and n <= FIRST:
            continue
        iid = it["id"]
        it = by[iid]
        q = ["<h2>%d. %s (%s)</h2><div>%s</div>" % (n, items.STRANDS[it["s"]], iid, it["stem"])]
        if it.get("table"):
            q.append("<table>%s</table>" % "".join(
                "<tr>%s</tr>" % "".join(("<th>%s</th>" if r == 0 else "<td>%s</td>") % c for c in row)
                for r, row in enumerate(it["table"])))
        if it.get("img"):
            q.append(img(it["img"], "stemimg"))
        if it.get("steps"):
            q.append("<div class='steps'><b>Steps shown above the choices (scaffolding):</b><ol>%s</ol></div>"
                     % "".join("<li>%s</li>" % x for x in it["steps"]))
        if it.get("fixed"):
            q.append("<div class='note'>The choices stay in this order.</div>")
        cs = []
        for k, c in enumerate(it["choices"]):
            line = "<div class='choice%s'>%s. %s%s</div>" % (" key" if c["ok"] else "", "ABCD"[k], c["t"], " (key)" if c["ok"] else "")
            if c.get("img"):
                line += img(c["img"], "cimg")
            if not c["ok"]:
                line += "<div class='fb'>%s</div>" % c["fb"]
            cs.append("<div>%s</div>" % line if it.get("grid") else line)
        q.append("<div class='grid'>%s</div>" % "".join(cs) if it.get("grid") else "".join(cs))
        q.append("<div class='explain'><b>Explanation:</b>%s</div>" % it["explain"])
        if it.get("eimg"):
            q.append(img(it["eimg"], "eimg"))
        out.append("<section>%s</section>" % "".join(q))
    out.append("</body></html>")
    path = os.path.join(OUT, name + ".pdf")
    with tempfile.TemporaryDirectory() as tmp:
        page, js = os.path.join(tmp, "copy.html"), os.path.join(tmp, "print.js")
        with open(page, "w", encoding="utf-8") as fh:
            fh.write("".join(out))
        with open(js, "w") as fh:
            fh.write(PDF_JS)
        subprocess.run(["node", js, page, path], check=True)
    return path


def main():
    _, data = build.build()
    by = {it["id"]: it for it in data}
    os.makedirs(OUT, exist_ok=True)
    print("wrote", word(data, by))
    print("wrote", pdf(data, by))
    print("wrote", pdf(data, by, new_only=True))


if __name__ == "__main__":
    main()
