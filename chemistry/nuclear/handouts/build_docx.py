"""build_docx.py: the Word versions of the handouts, from the page description that
walk.js makes of each printed handout (run by build.js; not on its own).

    python3 build_docx.py <description.json> <images folder> <out.docx>

Text, blanks, tables and writing spaces are ordinary Word content the teacher can edit.
The math (nuclear symbols, fractions, powers of ten), typeset from LaTeX on the PDF, is
written as Word equations the teacher can edit.
Graphs and nucleus drawings are pictures.
"""
import json
import os
import sys

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT, WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

FONT = "Times New Roman"
SANS = "Arial"
PAGE_W, MARGIN_LR, MARGIN_T, MARGIN_B = 8.5, 0.6, 0.4, 0.3
TEXT_W = PAGE_W - 2 * MARGIN_LR
LINE = 0.175          # inches: one line of 10.5 pt Times, single spaced
SPACE = 0.85          # writing spaces a little shorter than on the PDF, so Word keeps the same pages
NBSP_EM = 0.25        # a no-break space in Times is a quarter of an em

desc, imgdir, out = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3]


def el(tag, **attrs):
    e = OxmlElement(tag)
    for k, v in attrs.items():
        e.set(qn(k), str(v))
    return e


def style_run(r, f):
    r.font.name = SANS if f.get("sans") else FONT
    if f.get("size"):
        r.font.size = Pt(f["size"])
    r.bold = bool(f.get("b"))
    r.italic = bool(f.get("i"))
    if f.get("u"):
        r.underline = True
    if f.get("color"):
        r.font.color.rgb = RGBColor.from_string(f["color"].upper())
    if f.get("sup"):
        r.font.superscript = True
    if f.get("sub"):
        r.font.subscript = True


def math_run(text, f, upright=False, bold=False, plain=False):
    """One run of an equation. plain: "normal text" in Times (numbers, units, element symbols), upright in
    every program, so the equations match the body text as on the PDF; operators stay in Cambria Math."""
    r = OxmlElement("m:r")
    if upright or bold or plain:
        mpr = OxmlElement("m:rPr")
        if plain:
            mpr.append(OxmlElement("m:nor"))
        mpr.append(el("m:sty", **{"m:val": ("b" if upright or plain else "bi") if bold else "p"}))
        r.append(mpr)
    rpr = OxmlElement("w:rPr")
    font = FONT if plain else "Cambria Math"
    rpr.append(el("w:rFonts", **{"w:ascii": font, "w:hAnsi": font, "w:cs": font}))
    if bold:
        rpr.append(OxmlElement("w:b"))
    if f.get("color"):
        rpr.append(el("w:color", **{"w:val": f["color"].upper()}))
    if f.get("size"):
        rpr.append(el("w:sz", **{"w:val": int(round(f["size"] * 2))}))
    r.append(rpr)
    t = OxmlElement("m:t")
    t.text = text
    t.set(qn("xml:space"), "preserve")
    r.append(t)
    return r


def wrap(tag, kids):
    e = OxmlElement(tag)
    for k in kids:
        e.append(k)
    return e


def omml(n, f, bold=False):
    """A MathML tree (from walk.js) as a list of Word equation elements (OMML), nearly one to one."""
    t, bold = n["t"], bold or n.get("b", False)
    kids = n.get("c", [])
    seq = lambda m: [x for k in ([m] if isinstance(m, dict) else m) for x in omml(k, f, bold)]
    if t in ("mi", "mn", "mo", "mtext"):
        txt = n["x"]
        if t == "mo":
            return [math_run(txt, f, True, bold)]
        return [math_run(txt, f, True, bold, plain=True)]
    if t == "mspace":
        return [math_run("\u00a0", f, True)]
    if t == "none":
        return [math_run("\u200b", f, True)]
    if t in ("math", "mrow", "mstyle"):
        return seq(kids)
    if t == "mfrac":
        return [wrap("m:f", [wrap("m:num", seq(kids[0])), wrap("m:den", seq(kids[1]))])]
    if t == "msup":
        return [wrap("m:sSup", [wrap("m:e", seq(kids[0])), wrap("m:sup", seq(kids[1]))])]
    if t == "msub":
        return [wrap("m:sSub", [wrap("m:e", seq(kids[0])), wrap("m:sub", seq(kids[1]))])]
    if t == "msubsup":
        return [wrap("m:sSubSup", [wrap("m:e", seq(kids[0])), wrap("m:sub", seq(kids[1])), wrap("m:sup", seq(kids[2]))])]
    if t == "mmultiscripts":
        # base, [post sub, post sup], mprescripts, pre sub, pre sup: a nuclear symbol (and an ion's charge)
        k = [x["t"] for x in kids].index("mprescripts")
        base, post, pre = kids[0], kids[1:k], kids[k + 1:]
        e = seq(base)
        if post:
            sub, sup = post[0], post[1]
            if sub["t"] != "none":
                raise ValueError("a post-subscript in a nuclear symbol")
            e = [wrap("m:sSup", [wrap("m:e", e), wrap("m:sup", seq(sup))])]
        return [wrap("m:sPre", [wrap("m:sPrePr", [OxmlElement("m:ctrlPr")]), wrap("m:sub", seq(pre[0])), wrap("m:sup", seq(pre[1])), wrap("m:e", e)])]
    raise ValueError("no Word equation for <%s>" % t)


def tall(n):
    """How much taller than a line of text an equation is, in lines: a fraction, or a nuclear symbol."""
    if n["t"] == "mfrac":
        return 1.3
    return max([0.6 if n["t"] == "mmultiscripts" else 0] + [tall(k) for k in n.get("c", [])])


def math(p, f):
    """An equation. An operator at either end (a piece beside a blank: "249 = ___ + 4") is written as plain
    text outside it, since an equation cannot end in an operator in every program."""
    kids = list(f["math"].get("c", []))
    lead = kids.pop(0)["x"] + " " if kids and kids[0]["t"] == "mo" and kids[0]["x"] not in "(" else ""
    trail = " " + kids.pop()["x"] if kids and kids[-1]["t"] == "mo" and kids[-1]["x"] not in ")" else ""
    tf = {k: v for k, v in f.items() if k not in ("math", "mw")}
    if lead:
        style_run(p.add_run(" " + lead), tf)
    if kids:
        p._p.append(wrap("m:oMath", omml(dict(f["math"], c=kids), f)))
    if trail:
        style_run(p.add_run(trail + " "), tf)


def text_width(runs):
    """A rough width in ems of what goes inside a blank."""
    w = 0.0
    for r in runs:
        if "text" in r:
            w += 0.5 * len(r["text"])
        elif "math" in r:
            w += r.get("mw", 0) * 72 / (r.get("size") or 10.5)
    return w


def write_runs(p, runs, base=None):
    for f in runs:
        if base:
            f = dict(base, **f)
        if f.get("br"):
            p.add_run().add_break()
        elif "img" in f:
            p.add_run().add_picture(os.path.join(imgdir, "%d.png" % f["img"]), width=Inches(min(f["w"], WIDTH[0])))
        elif "math" in f:
            math(p, {k: v for k, v in f.items() if k != "u"})
        elif "blank" in f:
            size = f.get("size") or 10.5
            em = size / 72.0                                    # inches
            total = max(3, int(round(f["blank"] / (em * NBSP_EM))))
            inner = f.get("runs") or []
            used = int(round(text_width(inner) / NBSP_EM)) if inner else 0
            pad = max(1, total - used)
            left, right = (pad // 2, pad - pad // 2) if inner else (pad, 0)
            u = {"u": True, "size": size}
            if left:
                style_run(p.add_run(" " * left), u)
            write_runs(p, inner, {"u": True})
            if right:
                style_run(p.add_run(" " * right), u)
        elif "text" in f:
            style_run(p.add_run(f["text"]), f)


def fmt_par(p, b):
    pf = p.paragraph_format
    pf.space_before = Pt(b.get("before") or 0)
    pf.space_after = Pt(b.get("after") or 0)
    if b.get("indent"):
        pf.left_indent = Inches(b["indent"])
    if b.get("align") == "center":
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER


def strip_lead(runs):
    runs = [dict(r) for r in runs]
    while runs and "text" in runs[0] and not runs[0]["text"].strip():
        runs.pop(0)
    if runs and "text" in runs[0]:
        runs[0]["text"] = runs[0]["text"].lstrip()
    return runs


class Box:
    """Somewhere to write blocks: the document or a table cell (reusing the cell's first empty paragraph)."""

    def __init__(self, c, width, cell=False):
        self.c, self.width, self.fresh = c, width, cell

    def par(self):
        if self.fresh:
            self.fresh = False
            return self.c.paragraphs[0]
        return self.c.add_paragraph()

    def table(self, rows, cols):
        if self.fresh:          # a cell must start with a paragraph; keep it tiny
            p = self.c.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = Pt(1)
            self.fresh = False
        return self.c.add_table(rows, cols)


def no_borders(t):
    tblPr = t._tbl.tblPr
    b = OxmlElement("w:tblBorders")
    for side in ("top", "left", "bottom", "right", "insideH", "insideV"):
        b.append(el("w:" + side, **{"w:val": "nil"}))
    tblPr.append(b)


def fixed(t, widths, indent=0):
    t.autofit = False
    tblPr = t._tbl.tblPr
    tblPr.append(el("w:tblLayout", **{"w:type": "fixed"}))
    if indent:
        tblPr.append(el("w:tblInd", **{"w:w": int(indent * 1440), "w:type": "dxa"}))
    for row in t.rows:
        for c, w in zip(row.cells, widths):
            c.width = Inches(w)
    for gc, w in zip(t._tbl.tblGrid.findall(qn("w:gridCol")), widths):
        gc.set(qn("w:w"), str(int(w * 1440)))


def cell_margins(t, lr=0.04):
    tblPr = t._tbl.tblPr
    m = OxmlElement("w:tblCellMar")
    for side in ("left", "right"):
        m.append(el("w:" + side, **{"w:w": int(lr * 1440), "w:type": "dxa"}))
    for side in ("top", "bottom"):
        m.append(el("w:" + side, **{"w:w": 0, "w:type": "dxa"}))
    tblPr.append(m)


def row_height(row, h):
    trPr = row._tr.get_or_add_trPr()
    trPr.append(el("w:trHeight", **{"w:val": int(h * 1440), "w:hRule": "atLeast"}))


WIDTH = [TEXT_W]
BAND_TOL = 0.2   # inches: blocks that start this close together on the printed page start a new row together


def bands_of(cols):
    """Cut side-by-side columns into rows wherever every column has a block starting at about the same height
    on the printed page (question 5 beside question 7, and so on). Each row is one table row in Word, so the
    two columns stay level all the way down instead of drifting apart."""
    starts = [[b.get("y", 0) for b in c["blocks"]] for c in cols]
    cuts = [[0] * len(cols)]
    for j, y in enumerate(starts[0]):
        if j == 0:
            continue
        idx = []
        for ys in starts[1:]:
            near = [m for m, v in enumerate(ys) if abs(v - y) <= BAND_TOL and m > 0]
            if not near:
                break
            idx.append(min(near, key=lambda m: abs(ys[m] - y)))
        else:
            cand = [j] + idx
            if all(a > b for a, b in zip(cand, cuts[-1])):
                cuts.append(cand)
    ends = cuts[1:] + [[len(c["blocks"]) for c in cols]]
    return [[cols[k]["blocks"][a[k]:e[k]] for k in range(len(cols))] for a, e in zip(cuts, ends)]


def write(box, blocks):
    WIDTH[0] = box.width
    for b in blocks:
        t = b["type"]
        if t == "p":
            runs = strip_lead(b["runs"])
            if not runs:
                continue
            p = box.par()
            fmt_par(p, b)
            write_runs(p, runs)
        elif t == "tab" and b["right"]:
            # a heading with "How sure are you?" (or the Name line) at the right: a two-cell row, so it never wraps under
            rw = b.get("rw", 1.9) + 0.15
            tb = box.table(1, 2)
            no_borders(tb)
            cell_margins(tb, 0)
            fixed(tb, [box.width - rw, rw])
            p = tb.cell(0, 0).paragraphs[0]
            fmt_par(p, b)
            write_runs(p, strip_lead(b["runs"]))
            q = tb.cell(0, 1).paragraphs[0]
            fmt_par(q, dict(b, indent=0))
            q.alignment = WD_ALIGN_PARAGRAPH.RIGHT
            write_runs(q, strip_lead(b["right"]))
        elif t == "tab":
            p = box.par()
            fmt_par(p, b)
            p.paragraph_format.tab_stops.add_tab_stop(Inches(box.width), WD_TAB_ALIGNMENT.RIGHT)
            write_runs(p, strip_lead(b["runs"]))
            if b["right"]:
                p.add_run("\t")
                write_runs(p, strip_lead(b["right"]))
        elif t == "img":
            p = box.par()
            fmt_par(p, b)
            p.add_run().add_picture(os.path.join(imgdir, "%d.png" % b["img"]), width=Inches(min(b["w"], box.width)))
        elif t == "space":
            p = box.par()
            p.paragraph_format.left_indent = Inches(0.15)
            runs = strip_lead(b["runs"])
            write_runs(p, runs)
            lines = max(1, round(text_width(runs) * 10.5 / 72 / max(1.0, box.width - 0.2))) if runs else 1
            lines += sum(tall(r["math"]) for r in runs if "math" in r)       # fractions and nuclear symbols make lines taller
            p.paragraph_format.space_after = Inches(max(0.0, SPACE * b["h"] - lines * LINE))
        elif t == "box":
            tb = box.table(1, 1)
            tb.style = "Table Grid"
            fixed(tb, [b["w"]], b.get("indent", 0))
            row_height(tb.rows[0], b["h"])
            write_runs(tb.cell(0, 0).paragraphs[0], strip_lead(b["runs"]))
        elif t == "table":
            rows = b["rows"]
            n = max(len(r) for r in rows)
            tb = box.table(len(rows), n)
            tb.style = "Table Grid"
            widths = [rows[0][k]["w"] if k < len(rows[0]) else 1 for k in range(n)]
            fixed(tb, widths, b.get("indent", 0))
            for i, r in enumerate(rows):
                row_height(tb.rows[i], r[0]["h"] * 0.9)
                for k, c in enumerate(r):
                    p = tb.cell(i, k).paragraphs[0]
                    if c["center"]:
                        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                    write_runs(p, strip_lead(c["runs"]))
        elif t == "cols":
            ws = [c["w"] for c in b["cols"]]
            scale = min(1.0, box.width / sum(ws))
            ws = [w * scale for w in ws]
            bands = bands_of(b["cols"])
            tb = box.table(len(bands), len(ws))
            no_borders(tb)
            cell_margins(tb)
            fixed(tb, ws)
            for i, band in enumerate(bands):
                if i == len(bands) - 1 and len(bands) > 1:
                    # the last row ends the block: its writing space need not run to the bottom of the page
                    band = [[dict(x, h=x["h"] * 0.75) if x["type"] == "space" else x for x in bl] for bl in band]
                for k, bl in enumerate(band):
                    write(Box(tb.cell(i, k), ws[k] - 0.1, cell=True), bl)
            WIDTH[0] = box.width
        elif t == "grid":
            n = b["ncol"]
            cells = b["cells"]
            nrow = (len(cells) + n - 1) // n
            w = min(b["w"], box.width) / n
            tb = box.table(nrow, n)
            no_borders(tb)
            cell_margins(tb)
            fixed(tb, [w] * n)
            for i, c in enumerate(cells):
                write(Box(tb.cell(i // n, i % n), w - 0.1, cell=True), c)
            WIDTH[0] = box.width


doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Inches(PAGE_W), Inches(11)
sec.left_margin = sec.right_margin = Inches(MARGIN_LR)
sec.top_margin, sec.bottom_margin = Inches(MARGIN_T), Inches(MARGIN_B)
sec.header_distance = sec.footer_distance = Inches(0.2)
st = doc.styles["Normal"]
st.font.name = FONT
st.font.size = Pt(10.5)
st.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
st.paragraph_format.space_after = Pt(0)
st.paragraph_format.space_before = Pt(0)
st.paragraph_format.line_spacing = 1.0
doc.core_properties.title = desc["title"]

body = Box(doc, TEXT_W)
body.fresh = False
for i, page in enumerate(desc["pages"]):
    if i:
        # a tiny paragraph that starts the next page (a break at the end of a full page would leave a blank one)
        brk = doc.add_paragraph()
        brk.paragraph_format.line_spacing = Pt(1)
        brk.paragraph_format.page_break_before = True
    write(body, page)
doc.save(out)
