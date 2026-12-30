#!/usr/bin/env python3
"""Writes the 8, 9, 10, 11 and 12 week versions of the prep course and a page that compares them.

    python3 build_plans.py        (needs python-docx, and LibreOffice for the PDFs)

plans.json holds the 8 to 11 week plans; the 12 week plan, and weeks 1 and 2 of every plan, come from ../proposal.json,
and the simulations and their minutes from ../sims.json. Minutes and dates are worked out here, never typed. It stops if a
plan leaves out a core simulation, uses one twice or in the wrong order, or has the wrong number of weeks.
"""
import datetime, json, os, re, subprocess, sys
from docx import Document
from docx.enum.section import WD_ORIENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt

HERE = os.path.dirname(os.path.abspath(__file__))
load = lambda *p: json.load(open(os.path.join(HERE, *p), encoding="utf8"))
sims = {s["key"]: s for s in load("..", "sims.json")}
sims["phet"] = {"title": "PhET Reactants, Products and Leftovers", "min": 15}
prop, data = load("..", "proposal.json"), load("plans.json")["plans"]
UNITS = ["Nomenclature", "Moles", "Reactions", "Stoichiometry"]
NUM = ["no", "one", "two", "three", "four", "five", "six"]
ORDER = ["ion-formation", "ion-ratio", "binary-builder", "tm-builder", "naming-prep-1", "naming-prep-2", "molar-mass", "mole-single", "mole-conv", "empirical",
         "balance-particles", "write-eq", "stoich-conv", "phet", "bca-tables", "bca-yield"]
SHORT = {"naming-prep-1": "Naming in 20 Minutes, Part 1", "naming-prep-2": "Naming in 20 Minutes, Part 2", "mole-single": "Mole Conversions (one element)", "bca-tables": "BCA Tables"}
START, EXAM = datetime.date(2027, 2, 1), datetime.date(2027, 4, 19)   # both tentative
REVIEW = {"topics": "Review and catch-up", "do": "Mixed review of all four units. Practice exam (untimed, answers released).", "milestone": "Practice exam done"}
LAST = {"topics": "Entrance exam", "do": "The exam (one class period). Results by Friday.", "milestone": "Placement decision"}
BOTH = {"topics": "Practice exam and entrance exam", "do": "Practice exam on Monday, answers and questions on Tuesday and Wednesday, the exam on Thursday (one class period).", "milestone": "Placement decision"}


def trip(x):
    return (x, sims[x]["min"], "") if isinstance(x, str) else tuple(x)


def label(x):
    k, m, part = trip(x)
    return "%s%s (%d min)" % (SHORT.get(k, sims[k]["title"]), ", " + part if part else "", m)


def week(w):
    """one week as text and minutes"""
    if "do" in w:
        return dict(w, min=0, core=[], review=[])
    core, rev = [trip(x) for x in w.get("core", [])], [trip(x) for x in w.get("review", [])]
    do = ". ".join(label(x) for x in w.get("core", [])) + "."
    if rev:
        do += " Review: " + ", ".join(label(x) for x in w["review"]) + "."
    if w.get("also"):
        do += " " + w["also"].replace("**", "")
    return {"topics": w["topics"], "do": do, "milestone": re.sub(r" \([A-Z][a-z]{2} \d+\)$", "", w["milestone"]), "core": core, "review": rev, "min": sum(x[1] for x in core + rev)}


def build(n):
    p = data[str(n)]
    raw = [dict(w) for w in prop["schedule"]]
    if n == 12:
        # PhET is in the text of the proposal's week; here it is a line with minutes like the others
        for w in raw:
            if "PhET Reactants" in w["first"]:
                w["core"] = ["phet"] + w["core"]
            if w.get("also"):   # the sim for this is built, and not in the course yet
                w["also"] = w["also"].replace(" (until G2 is built)", "")
        weeks = [week(w) for w in raw[:10]] + [REVIEW, LAST]
    else:
        weeks = [week(w) for w in raw[:2]] + [{"review": REVIEW, "exam": LAST, "both": BOTH}[w] if isinstance(w, str) else week(w) for w in p["weeks"]]
    weeks = [w if "min" in w else week(w) for w in weeks]
    used, first = {}, {}
    for i, w in enumerate(weeks):
        for k, m, _ in w["core"]:
            used[k] = used.get(k, 0) + m; first.setdefault(k, i)
    opt = p.get("optional", [])
    bad = [k for k in ORDER + ["poly-ions", "balance-practice"] if used.get(k, 0) != (0 if k in opt else sims[k]["min"])]
    bad += ["order: " + b for a, b in zip([k for k in ORDER if k in first], [k for k in ORDER if k in first][1:]) if first[a] > first[b]]
    bad += ["balancing practice first"] if first["balance-practice"] < first["balance-particles"] else []
    seen = [k for w in weeks for k, _, _ in w["review"]]
    bad += [k for k in ("ionic-naming", "ionic-covalent", "acids") if seen.count(k) != (0 if k in opt else 1)]
    if bad or len(weeks) != n or sum(p["units"]) + p["review"] + p["exam"] != n:
        sys.exit("the %d week plan: %s, %d weeks" % (n, bad, len(weeks)))
    ends = [sum(p["units"][:i + 1]) for i in range(4)]
    if [i + 1 for i, w in enumerate(weeks) if "checkpoint" in w["milestone"]] != ends:
        sys.exit("the %d week plan: a checkpoint is not in the last week of its unit" % n)
    teach = sum(p["units"])
    tot = sum(w["min"] for w in weeks)
    return dict(p, n=n, weeks=weeks, teach=teach, total=tot, per=round(tot / teach), full=[i + 1 for i, w in enumerate(weeks) if w["min"] >= 65], first=weeks[0]["min"], opt=opt,
                cost=p["cost"].replace("LIGHT", NUM[sum(0 < w["min"] <= 40 for w in weeks)]))


def d(x):
    return x.strftime("%B ") + str(x.day)


plans = {n: build(n) for n in (8, 9, 10, 11, 12)}


def spans(p):
    out, at = [], 1
    for u, k in zip(UNITS, p["units"]):
        out.append("%s, %s" % (u, "week %d" % at if k == 1 else "weeks %d %s %d" % (at, "and" if k == 2 else "to", at + k - 1))); at += k
    return "; ".join(out) + "."


# ------------------------------------------------------------ what each page says: [kind, content]
def plan_page(p):
    n = p["n"]
    lines = [("title", "AP Chemistry Prep: the %d week plan" % n), ("p", "A proposal, for discussion. The %d weeks include the exam." % n), ("p", spans(p)),
             ("p", ("**What it is.** " if n == 12 else "**Compared with %d weeks.** " % (n + 1)) + p["change"]), ("p", "**What it costs.** " + p["cost"])]
    if p.get("keep"):
        lines.append(("p", "**Another way.** " + p["keep"]))
    lines.append(("p", "**If students fall behind, cut** " + p["behind"]))
    lines.append(("table", ["Week", "Topics", "Students do", "Sims", "Milestone"], [[str(i + 1), w["topics"], w["do"], "%d min" % w["min"] if w["min"] else "", w["milestone"]] for i, w in enumerate(p["weeks"])], [0.5, 2.5, 4.5, 0.65, 1.65]))
    lines.append(("p", "Minutes are for the simulations only (PhET included), and some are estimates. Videos add about 10 to 20 minutes a week, and paper practice is extra. Review means a simulation from an earlier unit. The topic numbers are those of the proposed outline."))
    return lines


def compare_page():
    order = [plans[n] for n in (12, 11, 10, 9, 8)]
    same = sorted({p["total"] for p in order})
    return [
        ("title", "AP Chemistry Prep: 8 to 12 weeks compared"),
        ("p", "A proposal, for discussion. Each plan is the one above it with one week taken out, so each row shows what that week buys. Every count includes the exam week. The 12 week plan is the proposed outline, not the current schedule (3 weeks of nomenclature, 2 of moles, 3 of reactions, 2 of stoichiometry)."),
        ("table", ["Weeks", "Nomenclature", "Moles", "Reactions", "Stoichiometry", "Review", "Exam", "What it gives up"],
         [[str(p["n"])] + [str(k) for k in p["units"]] + [str(p["review"]) if p["review"] else "none", "1" if p["review"] else "1, with the practice exam", p["gives_up"]] for p in order], [0.7, 1.15, 0.8, 0.95, 1.2, 0.8, 1.6, 2.6]),
        ("h", "Student time in the simulations"),
        ("table", ["Weeks", "Total", "Average per teaching week", "Weeks with 65 min or more", "Left optional"],
         [[str(p["n"]), "%d min" % p["total"], "%d min" % p["per"], "%d (weeks %s)" % (len(p["full"]), ", ".join(map(str, p["full"]))), ", ".join(sims[k]["title"] for k in p["opt"]) or "nothing"] for p in order], [0.7, 1.2, 2.4, 2.4, 3.1]),
        ("p", "Week 1 is the same in every plan (%d min) and is the fullest. Videos (10 to 20 min a week) and paper practice come on top, so a week with 65 min or more goes over the 60 to 90 min the schedule assumes. Some times are estimates." % order[0]["first"]),
        ("h", "Dates"),
        ("table", ["Weeks", "If the exam stays the week of %s, start" % d(EXAM), "If the start stays %s, the exam is the week of" % d(START)],
         [[str(p["n"]), d(EXAM - datetime.timedelta(7 * (p["n"] - 1))) + (" (Presidents' Day, so Tuesday)" if p["n"] == 10 else ""), d(START + datetime.timedelta(7 * (p["n"] - 1))) + (" (that Friday is Good Friday)" if p["n"] == 8 else "")] for p in order], [0.7, 4.5, 4.6]),
        ("p", "Spring break is not marked. If it falls inside the course, add a week."),
        ("h", "The same in every plan"),
        ("p", "Nomenclature takes 2 weeks, because memorizing the polyatomic ions needs days between practices. Reactions is balancing and writing equations only. There are four unit checkpoints, a practice exam and the entrance exam."),
        ("h", "Recommendation"),
        ("p", "**11 weeks.** It drops nothing and takes its week from moles, which has the most room. **10 weeks** is the shortest plan that still has 3 weeks for stoichiometry and a week to catch up. At 9 weeks the hardest unit is rushed. At 8 weeks nobody can fall behind, so it needs class time each week, not only self-paced work."),
    ]


# --------------------------------------------------------------------------- writing them
def md(page):
    out = []
    for x in page:
        if x[0] == "title": out += ["# " + x[1], ""]
        elif x[0] == "h": out += ["## " + x[1], ""]
        elif x[0] == "p": out += [x[1], ""]
        else: out += ["| " + " | ".join(x[1]) + " |", "|" + " --- |" * len(x[1])] + ["| " + " | ".join(r) + " |" for r in x[2]] + [""]
    return "\n".join(out).rstrip() + "\n"


def runs(par, text):
    for i, t in enumerate(text.split("**")):
        if t: par.add_run(t).bold = bool(i % 2)


def word(page, path):
    doc = Document()
    s = doc.sections[0]
    s.orientation = WD_ORIENT.LANDSCAPE; s.page_width, s.page_height = Inches(11), Inches(8.5)
    s.left_margin = s.right_margin = Inches(0.6); s.top_margin = s.bottom_margin = Inches(0.5)
    st = doc.styles["Normal"]; st.font.name = "Calibri"; st.font.size = Pt(10); st.element.rPr.rFonts.set(qn("w:eastAsia"), "Calibri")
    st.paragraph_format.space_after = Pt(3); st.paragraph_format.space_before = Pt(0)
    for name, size in (("Heading 1", 16), ("Heading 2", 12)):
        h = doc.styles[name]; h.font.name = "Calibri"; h.font.size = Pt(size); h.font.color.rgb = None; h.paragraph_format.space_before = Pt(8 if size == 12 else 0); h.paragraph_format.space_after = Pt(3)
        h.element.rPr.rFonts.set(qn("w:asciiTheme"), "minorHAnsi") if False else [h.element.rPr.rFonts.attrib.pop(a, None) for a in (qn("w:asciiTheme"), qn("w:hAnsiTheme"))]
        c = h.element.rPr.find(qn("w:color")); h.element.rPr.remove(c) if c is not None else None
    for x in page:
        if x[0] == "title": doc.add_heading(x[1], 1)
        elif x[0] == "h": doc.add_heading(x[1], 2)
        elif x[0] == "p": runs(doc.add_paragraph(), x[1])
        else:
            t = doc.add_table(rows=1 + len(x[2]), cols=len(x[1])); t.style = "Table Grid"; t.autofit = False
            for c, w in zip(t.columns, x[3]): c.width = Inches(w)
            for i, r in enumerate([x[1]] + x[2]):
                for cell, text, w in zip(t.rows[i].cells, r, x[3]):
                    cell.width = Inches(w); p = cell.paragraphs[0]; p.paragraph_format.space_after = Pt(1); p.paragraph_format.space_before = Pt(1)
                    q = p.add_run(text); q.bold = i == 0; q.font.size = Pt(9)
                pr = t.rows[i]._tr.get_or_add_trPr(); pr.append(OxmlElement("w:cantSplit"))
                if i == 0: pr.append(OxmlElement("w:tblHeader"))
            gap = doc.add_paragraph(); gap.paragraph_format.space_after = Pt(0); gap.paragraph_format.line_spacing = Pt(6)
    doc.core_properties.author = ""; doc.core_properties.title = page[0][1]
    doc.save(path)


names = {"COMPARE": compare_page()}
for n in plans: names["PLAN-%02d-WEEKS" % n] = plan_page(plans[n])
os.makedirs(os.path.join(HERE, "word"), exist_ok=True); os.makedirs(os.path.join(HERE, "pdf"), exist_ok=True)
for name, page in names.items():
    text = md(page)
    if chr(0x2014) in text: sys.exit("em dash in " + name)
    open(os.path.join(HERE, name + ".md"), "w", encoding="utf8").write(text)
    word(page, os.path.join(HERE, "word", name + ".docx"))
subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", os.path.join(HERE, "pdf")] + [os.path.join(HERE, "word", k + ".docx") for k in names], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for k in names:
    info = subprocess.run(["pdfinfo", os.path.join(HERE, "pdf", k + ".pdf")], capture_output=True, text=True).stdout
    print(k, re.search(r"Pages:\s+(\d+)", info).group(1), "page(s)")
