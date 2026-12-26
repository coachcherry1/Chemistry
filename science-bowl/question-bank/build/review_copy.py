"""The teacher's review copies: one Word file and one PDF for each category, and one of each with the question families, in review-copy/.

    python3 build/review_copy.py

Every question with its official answer, the answers the computer accepts, the feedback on each expected wrong answer, the
clue, the explanation, the worked steps and the picture, from questions.json (run build.js and images.js first). In the Word
file the math is Word equations the teacher can edit. The PDF is printed by Chromium from the same text. Neither is in the
SCORM zip. omml(), equation() and text_run() are the AP midterm review's (build/review_copy.py there).
"""
import html as htmllib
import json
import os
import re
import subprocess
import tempfile
import xml.etree.ElementTree as ET
from concurrent.futures import ProcessPoolExecutor

from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
BANK = os.path.dirname(HERE)
OUT = os.path.join(BANK, "review-copy")
IMG = os.path.join(BANK, "images")
FONT = "Times New Roman"
CATS = ["Biology", "Chemistry", "Earth and Space Science", "Energy", "Mathematics", "Physics"]
INTRO = [
    "The %d %s questions of the Science Bowl practice activity, in toss-up and bonus pairs, with everything a student can be shown.",
    "The questions and official answers are from the U.S. Department of Energy's National Science Bowl sample questions, 2018 to 2022 "
    "(public domain). The feedback, clues, explanations and pictures are new, and each answer was worked again before it went in.",
    "A student who misses a question first reads the line for the answer they gave (or the clue, when it is none of the ones listed), "
    "tries once more, then reads the explanation. \u201cClose call\u201d marks an answer where the student decides whether it means the same "
    "thing. \u201cWhere to buzz\u201d is the part of the question that settles it.",
    "Send corrections by question number (17.1.1T is set 17, round 1, question 1, the toss-up).",
]
FAMILIES = "Question Families"
FAM_INTRO = [
    "The %d question families of the Science Bowl practice activity. When a student misses a question of a family, it comes back as one of the "
    "variations below: a different question on the same idea, one later in the set, another in the next set and a third a few sets later.",
    "%d variations are Department of Energy questions of 2018 to 2022 that were not in the activity. The other %d were written for it, and "
    "students see them marked \u201cVariation\u201d. Each has its own clue, feedback, explanation and picture.",
    "Each family starts with the questions it belongs to and their answers. Everything about those is in the copy for their category.",
    "Send corrections by the name at the start of each variation (common-ion.1T, or 13.1.21T for a Department of Energy question).",
]


# ---------------------------------------------------------------- one question as a list of (style, html)

def lines(q):
    """style: p (paragraph), i (indented), img; the first item of each is a bold label or None"""
    out = [("p", None, q["stem"])]
    mc = q["kind"] == "mc"
    for i, o in enumerate(q.get("options") or []):
        out.append(("i", None, "%s) %s" % ("WXYZ"[i] if mc else i + 1, o)))
    out.append(("p", "Answer", ("%s) " % q["key"] if mc else "") + q["answer"]
                + (" (also accepted: %s)" % "; ".join(q["accepted"]) if q.get("accepted") else "")))
    if q.get("asks"):
        out.append(("p", "Asked for", q["asks"] + ". " + q["fits"]))
    if mc:
        rows = [("WXYZ"[i] + ")", w) for i, w in enumerate(q["wrong"]) if w]
    elif q.get("reasons"):
        rows = [("%d)" % i, w) for i, w in enumerate(q["reasons"], 1)]
    else:
        rows = [(a, w) for a, w in q.get("wrong") or []]
        rows += [("Close call, " + a, w) for a, w in q.get("near") or []]
        rows += [("Asked to say more, " + a, w) for a, w in q.get("ask") or []]
    if rows:
        out.append(("p", "Reasons" if q.get("reasons") else "Feedback on wrong answers", ""))
    out += [("i", a, w) for a, w in rows]
    out.append(("p", "Clue", q["clue"]))
    out.append(("p", "Explanation", q["why"]))
    out += [("i", None, s) for s in q.get("steps") or []]
    if q.get("figure"):
        out.append(("img", q["caption"], os.path.join(IMG, q["figure"] + ".png")))
    out.append(("p", "Where to buzz", "\u201c" + q["buzz"] + "\u201d"))
    if q.get("others"):
        out.append(("p", "Comes back as", "%s (%s)" % (q["family"], ", ".join(q["others"]))))
    return out


def colon(label, x):
    return label if not x else label + (" " if label.endswith(")") and len(label) == 2 else ": ")


def head(n, q):
    if q.get("variation"):
        return "%s. %s (%s, %s)" % (q["id"], q["topic"], q["type"], q["year"] if q["variation"] == "DOE" else "written for this activity")
    return "%d. %s (%s, %s, %d)" % (n, q["topic"], q["id"], q["type"], q["year"])


# ---------------------------------------------------------------- Word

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


def mrun(text, kind):
    """kind: "var" (an italic letter), "op" (upright) or "plain" (numbers, units and formulas in Times)"""
    r, mpr, rpr = OxmlElement("m:r"), OxmlElement("m:rPr"), OxmlElement("w:rPr")
    mpr.append(OxmlElement("m:nor") if kind == "plain" else el("m:sty", **{"m:val": "i" if kind == "var" else "p"}))
    font = FONT if kind == "plain" else "Cambria Math"
    rpr.append(el("w:rFonts", **{"w:ascii": font, "w:hAnsi": font, "w:cs": font}))
    t = OxmlElement("m:t")
    t.text = text
    t.set(qn("xml:space"), "preserve")
    for x in (mpr, rpr, t):
        r.append(x)
    return r


def omml(n):
    """a MathML element as a list of Word equation elements, nearly one to one"""
    tag, kids = n.tag.split("}")[-1], list(n)
    one = lambda k: omml(k)  # noqa: E731
    if tag == "mi":
        return [mrun(n.text or "", "op" if n.get("mathvariant") == "normal" or len(n.text or "") > 1 else "var")]
    if tag == "mo":
        return [mrun(n.text or "", "op")]
    if tag in ("mn", "mtext"):
        return [mrun(n.text or "", "plain")]
    if tag == "mspace":
        return [mrun(" ", "op")]
    if tag == "mrow" and "cx" in (n.get("class") or "").split():
        pr = wrap("m:borderBoxPr", [el("m:" + h, **{"m:val": "1"}) for h in ("hideTop", "hideBot", "hideLeft", "hideRight", "strikeBLTR")])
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
    if tag == "mroot":
        return [wrap("m:rad", [wrap("m:deg", one(kids[1])), wrap("m:e", one(kids[0]))])]
    if tag == "mover":
        mark = "".join(kids[1].itertext()).strip()
        chr_ = {"\u2192": "\u20d7", "\u00af": "\u0305", "\u203e": "\u0305", "\u2015": "\u0305", "^": "\u0302", "\u02d9": "\u0307", "\u00a8": "\u0308"}.get(mark)
        if not chr_:
            raise ValueError("no Word accent for %r" % mark)
        return [wrap("m:acc", [wrap("m:accPr", [el("m:chr", **{"m:val": chr_})]), wrap("m:e", one(kids[0]))])]
    if tag == "munder":
        return [wrap("m:limLow", [wrap("m:e", one(kids[0])), wrap("m:lim", one(kids[1]))])]
    raise ValueError("no Word equation for <%s>" % tag)


def text_run(par, txt, mode, size=None):
    txt = htmllib.unescape(re.sub(r"<[^>]+>", "", txt))
    if not txt:
        return
    r = par.add_run(txt)
    r.font.name = FONT
    r.bold = bool(mode.get("b"))
    if size:
        r.font.size = Pt(size)
    r.font.subscript, r.font.superscript = bool(mode.get("sub")), bool(mode.get("sup"))


def write(par, html, bold=False, size=None):
    mode = {"b": bold}
    for tok in re.split(r"(<math[\s\S]*?</math>|</?sub>|</?sup>|</?b>)", html):
        if tok.startswith("<math"):
            par._p.append(wrap("m:oMath", omml(ET.fromstring(tok))))
        elif re.fullmatch(r"</?(su[bp]|b)>", tok):
            mode[tok.strip("</>")] = tok[1] != "/"
        else:
            text_run(par, tok, mode, size)


def word(cat, qs):
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name, st.font.size = FONT, Pt(11)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    st.paragraph_format.space_after = Pt(3)
    for s in ("Title", "Heading 1", "Heading 2"):
        doc.styles[s].font.name = FONT
        doc.styles[s].font.color.rgb = RGBColor(0, 0, 0)
        rf = doc.styles[s].element.rPr.rFonts
        for a in ("asciiTheme", "hAnsiTheme", "eastAsiaTheme", "cstheme"):
            rf.attrib.pop(qn("w:" + a), None)
        for a in ("ascii", "hAnsi", "eastAsia", "cs"):
            rf.set(qn("w:" + a), FONT)
    doc.styles["Title"].font.size = Pt(20)
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Inches(8.5), Inches(11)
    sec.left_margin = sec.right_margin = Inches(0.8)
    sec.top_margin = sec.bottom_margin = Inches(0.7)
    doc.core_properties.title, doc.core_properties.author = title(cat), ""
    doc.add_heading(title(cat), level=0)
    for x in intro(cat, qs):
        write(doc.add_paragraph(), htmllib.escape(x, quote=False))
    for n, q in enumerate(qs, 1):
        if q.get("opens"):
            if q["opens"][0]:
                doc.add_heading(q["opens"][0], level=1)
            p = doc.add_paragraph()
            p.paragraph_format.space_before, p.paragraph_format.keep_with_next = Pt(12), True
            write(p, "Family: " + q["opens"][1], bold=True, size=13)
            for x in q["opens"][2]:
                p = doc.add_paragraph()
                p.paragraph_format.left_indent = Inches(0.3)
                write(p, x)
        doc.add_heading(head(n, q), level=2)
        for style, label, x in lines(q):
            p = doc.add_paragraph()
            if style == "i":
                p.paragraph_format.left_indent = Inches(0.3)
            if style == "img":
                w, h = Image.open(x).size
                k = min(1, 3.6 * 192 / w)
                p.paragraph_format.keep_with_next = True
                p.add_run().add_picture(x, width=Inches(w * k / 192))
                write(doc.add_paragraph(), label, size=10)
                continue
            if label:
                write(p, colon(label, x), bold=True)
                if not x:
                    p.paragraph_format.keep_with_next = True
            write(p, x)
    path = os.path.join(OUT, "Science Bowl %s - Teacher Copy.docx" % cat)
    doc.save(path)
    return path


# ---------------------------------------------------------------- PDF

CSS = """
body { font-family: "Times New Roman", "Liberation Serif", Times, serif; font-size: 11pt; line-height: 1.3; color: #000; margin: 0; }
h1 { font-size: 19pt; margin: 0 0 8px; } h2 { font-size: 13pt; margin: 14px 0 3px; break-after: avoid; }
h1.cat { margin-top: 26px; break-after: avoid; } p.fam { font-size: 13pt; margin-top: 18px; break-after: avoid; }
p { margin: 0 0 3px; } p.i { margin-left: 0.3in; } p.lab { break-after: avoid; } figure { margin: 4px 0 3px; break-inside: avoid; }
img { display: block; } figcaption { font-size: 10pt; }
math { font-family: "Cambria Math", "STIX Two Math", "Latin Modern Math", "Noto Sans Math", serif; }
math .cx { background: linear-gradient(to top right, transparent calc(50% - 1px), #b3261e calc(50% - 1px), #b3261e calc(50% + 0.6px), transparent calc(50% + 0.6px)); }
"""

PDF_JS = r"""
let chromium;
try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("/opt/node22/lib/node_modules/playwright")); }
(async () => {
  const b = await chromium.launch(), jobs = process.argv.slice(2);
  const one = async (from, to) => {
    const p = await b.newPage();
    await p.goto("file://" + from);
    await p.evaluate(() => Promise.all([...document.images].map((im) => im.decode())));
    await p.pdf({ path: to, format: "Letter", printBackground: true, margin: { top: "0.6in", bottom: "0.6in", left: "0.75in", right: "0.75in" },
      displayHeaderFooter: true, headerTemplate: "<span></span>",
      footerTemplate: '<div style="font: 9px Times New Roman, serif; width: 100%; text-align: center;"><span class="pageNumber"></span></div>' });
  };
  await Promise.all(Array.from({ length: jobs.length / 2 }, (_, i) => one(jobs[2 * i], jobs[2 * i + 1])));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
"""


def page(cat, qs):
    out = ["<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><title>%s</title><style>%s</style></head><body><h1>%s</h1>" % (title(cat), CSS, title(cat))]
    out += ["<p>%s</p>" % htmllib.escape(x, quote=False) for x in intro(cat, qs)]
    for n, q in enumerate(qs, 1):
        if q.get("opens"):
            if q["opens"][0]:
                out.append("<h1 class='cat'>%s</h1>" % q["opens"][0])
            out.append("<p class='fam'><b>Family: %s</b></p>" % htmllib.escape(q["opens"][1], quote=False))
            out += ["<p class='i'>%s</p>" % x for x in q["opens"][2]]
        out.append("<h2>%s</h2>" % htmllib.escape(head(n, q), quote=False))
        for style, label, x in lines(q):
            if style == "img":
                w, h = Image.open(x).size
                out.append("<figure><img src='file://%s' width='%d' alt=''><figcaption>%s</figcaption></figure>" % (x, min(w // 2, 345), label))
            else:
                out.append("<p class='%s'>%s%s</p>" % ("i" if style == "i" else "" if x else "lab", "<b>%s</b>" % colon(label, x) if label else "", x))
    return "".join(out) + "</body></html>"


def title(cat):
    return "Science Bowl Practice: %s (teacher copy)" % cat.lower().capitalize() if cat == FAMILIES else "Science Bowl Practice: %s (teacher copy)" % cat


def intro(cat, qs):
    if cat == FAMILIES:
        doe = sum(q["variation"] == "DOE" for q in qs)
        return [FAM_INTRO[0] % len({q["family"] for q in qs}), FAM_INTRO[1] % (doe, len(qs) - doe)] + FAM_INTRO[2:]
    return [INTRO[0] % (len(qs), cat)] + INTRO[1:]


def main():
    bank = json.load(open(os.path.join(BANK, "questions.json"), encoding="utf-8"))
    os.makedirs(OUT, exist_ok=True)
    by = {c: [q for q in bank if q["category"] == c and not q.get("variation")] for c in CATS}
    vary = {}
    for q in bank:
        if q.get("variation"):
            vary.setdefault(q["family"], []).append(q)
    for c in CATS:
        for q in by[c]:
            if q.get("family"):
                q["others"] = [v["id"] for v in vary[q["family"]]]
    by[FAMILIES], last = [], None
    for c in CATS:
        for name in dict.fromkeys(q["family"] for q in bank if q.get("variation") and q["category"] == c):
            own = ["%s: %s <b>%s</b>" % (q["id"], q["stem"], q["answer"]) for q in by[c] if q.get("family") == name]
            vary[name][0]["opens"] = (c if c != last else "", name, own)
            by[FAMILIES] += vary[name]
            last = c
    with ProcessPoolExecutor() as ex, tempfile.TemporaryDirectory() as tmp:
        done = [ex.submit(word, c, by[c]) for c in by]
        jobs = []
        for c in by:
            f = os.path.join(tmp, c.replace(" ", "-") + ".html")
            with open(f, "w", encoding="utf-8") as fh:
                fh.write(page(c, by[c]))
            jobs += [f, os.path.join(OUT, "Science Bowl %s - Teacher Copy.pdf" % c)]
        js = os.path.join(tmp, "print.js")
        with open(js, "w") as fh:
            fh.write(PDF_JS)
        subprocess.run(["node", js] + jobs, check=True)
        for d in done:
            d.result()
    print("%d files in review-copy/" % len(os.listdir(OUT)))


if __name__ == "__main__":
    main()
