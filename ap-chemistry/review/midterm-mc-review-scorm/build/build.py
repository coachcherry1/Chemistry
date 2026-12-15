"""Write src/data.js and src/imsmanifest.xml from build/items.py.

Run from anywhere: python3 build/build.py (build.sh runs it before zipping).
Text markup (see items.py) becomes HTML here: LaTeX math ($...$, $$...$$) becomes MathML (build/tex.js, run by
node); _2, _{rxn} and ^{2+} become <sub> and <sup>; worked solutions get their ICE and PVnT tables.
Item text already holds its HTML entities (&lt; &gt; &nbsp;) and <br>, so nothing is escaped.
"""
import json
import os
import re
import struct
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PKG = os.path.dirname(HERE)
SRC = os.path.join(PKG, "src")
sys.path.insert(0, HERE)
import items  # noqa: E402

SCHEMA = 6
STORE_KEY = "ap-midterm-mc-review-state"
TITLE = "AP Chemistry Midterm Review: Mixed Multiple Choice"
SUBJECT = "equilibrium, acids and bases, kinetics, gases, thermochemistry and stoichiometry"
ALLOWED = ("You may use a calculator and the Equations panel (the button at the top), as on the AP exam. "
           "Molar masses are given in the question or in the Equations panel.")


# ---------------------------------------------------------------- markup
# Math is LaTeX between $ ... $ (inline) or $$ ... $$ (a line of its own), typeset by build/tex.js as MathML.
# Everything else is chemistry text: _2, _{rxn} subscripts and ^{2+} superscripts become <sub> and <sup>.
MATH = re.compile(r"\$\$(.+?)\$\$|\$(.+?)\$", re.S)
_CACHE = {}


def segments(s):
    """[("t", text) or ("m", latex, display)] in order."""
    out, i = [], 0
    for m in MATH.finditer(s or ""):
        if m.start() > i:
            out.append(("t", s[i:m.start()]))
        out.append(("m", m.group(1), True) if m.group(1) is not None else ("m", m.group(2), False))
        i = m.end()
    if i < len(s or ""):
        out.append(("t", s[i:]))
    return out


def prime(texts):
    """Typeset every math segment of these texts in one run of node build/tex.js."""
    want = []
    for t in texts:
        for seg in segments(t):
            if seg[0] == "m" and (seg[1], seg[2]) not in _CACHE and [seg[1], seg[2]] not in want:
                want.append([seg[1], seg[2]])
    if not want:
        return
    r = subprocess.run(["node", os.path.join(HERE, "tex.js")], input=json.dumps(want), capture_output=True, text=True)
    if r.returncode:
        sys.exit("LaTeX error: " + r.stderr.strip())
    for (src, disp), mml in zip(want, json.loads(r.stdout)):
        _CACHE[(src, disp)] = mml


def chem(s):
    """Chemistry text: subscripts and superscripts."""
    s = re.sub(r"_(\d+)", r"<sub>\1</sub>", s)
    s = re.sub(r"_([A-Za-z])(?![A-Za-z])", r"<sub>\1</sub>", s)
    while True:
        t = re.sub(r"_\{([^{}]*)\}", r"<sub>\1</sub>", s)
        t = re.sub(r"\^\{([^{}]*)\}", lambda m: "<sup>" + m.group(1).replace("-", "−") + "</sup>", t)
        if t == s:
            break
        s = t
    assert "{" not in s and "}" not in s and "_" not in s and "^" not in s, "markup left: " + s[:120]
    return s


def mathml(src, display):
    if (src, display) not in _CACHE:
        prime(["$$" + src + "$$" if display else "$" + src + "$"])
    return _CACHE[(src, display)]


def markup(s):
    if not s:
        return s
    assert "{{frac" not in s, "write fractions in LaTeX: " + s[:80]
    segs = [list(x) for x in segments(s)]
    out = []
    for k, seg in enumerate(segs):
        if seg[0] == "t":
            out.append(chem(seg[1]))
        elif seg[2]:
            out.append('<div class="eq">' + mathml(seg[1], True) + "</div>")
        else:
            # inline math stays on one line with the characters touching it, so "($\Delta H < 0$)" never breaks after "("
            tail = lead = ""
            if out and k > 0 and segs[k - 1][0] == "t" and not segs[k - 1][1][-1:].isspace():
                prev = segs[k - 1][1]
                cut = max(prev.rfind(" "), prev.rfind(">")) + 1
                tail = prev[cut:]
                out[-1] = chem(prev[:cut])
            if k + 1 < len(segs) and segs[k + 1][0] == "t" and not segs[k + 1][1][:1].isspace():
                nxt = segs[k + 1][1]
                cut = min([j for j in (nxt.find(" "), nxt.find("<")) if j >= 0] or [len(nxt)])
                lead, segs[k + 1][1] = nxt[:cut], nxt[cut:]
            m = mathml(seg[1], False)
            out.append('<span class="nw">%s%s%s</span>' % (chem(tail), m, chem(lead)) if tail or lead else m)
    return "".join(out)


def tex_plain(src):
    """A LaTeX segment as plain text (alt text, the SCORM interaction text)."""
    s = src
    for _ in range(4):
        s = re.sub(r"\\frac\{([^{}]*)\}\{([^{}]*)\}", r"(\1)/(\2)", s)
        s = re.sub(r"\\(?:text|mathrm|cancel|mathbf|sqrt)\{([^{}]*)\}", r"\1", s)
    s = s.replace(r"\Delta", "Δ").replace(r"\times", "×").replace(r"\approx", "≈").replace(r"\circ", "°")
    s = re.sub(r"\\[,; ]|\\q?quad", " ", s)
    s = re.sub(r"\\([a-zA-Z]+)", r"\1", s)
    s = re.sub(r"[_^]\{([^{}]*)\}", r"\1", s)
    return re.sub(r"[_^{}]", "", s)


def plain(s):
    """Alt text and SCORM-safe plain text: markup removed, entities kept as characters."""
    s = MATH.sub(lambda m: tex_plain(m.group(1) or m.group(2)), s or "")
    s = re.sub(r"<[^>]+>", " ", chem(s))
    s = s.replace("&lt;", "<").replace("&gt;", ">").replace("&nbsp;", " ").replace("&amp;", "&")
    return re.sub(r"\s+", " ", s).strip()


# ---------------------------------------------------------------- worked-solution tables
OPS = ("⇌", "→", "+")


def ice_html(t, kind="ice"):
    """An ICE table (equilibrium: rows I, C and E) or a BCA table (a reaction that goes to completion: rows B, C and A):
    the equation across the top, a column under each species."""
    eq = t["eq"]
    head = "".join("<th>%s</th>" % markup(e) if e not in OPS else '<th class="op">%s</th>' % e for e in eq)
    rows = []
    for label, cells in t["rows"]:
        k, tds = 0, []
        for e in eq:
            if e in OPS:
                tds.append('<td class="op"></td>')
            else:
                tds.append("<td>%s</td>" % markup(cells[k]))
                k += 1
        assert k == len(cells), "ICE row %s: %d cells for %d species" % (label, len(cells), k)
        rows.append("<tr><th>%s</th>%s</tr>" % (markup(label), "".join(tds)))
    return ('<table class="work %s"><caption>%s</caption><tr><th></th>%s</tr>%s</table>'
            % (kind, markup(t["caption"]), head, "".join(rows)))


def pvnt_html(t):
    """A PVnT table (Modeling Chemistry): a column for P, V, n and T, rows for the two states and the change."""
    head = "".join("<th>%s</th>" % markup(c) for c in ("$P$", "$V$", "$n$", "$T$"))
    rows = "".join("<tr><th>%s</th>%s</tr>" % (markup(label), "".join("<td>%s</td>" % markup(c) for c in cells))
                   for label, cells in t["rows"])
    return ('<table class="work pvnt"><caption>%s</caption><tr><th></th>%s</tr>%s</table>'
            % (markup(t["caption"]), head, rows))


def parts(x):
    """An explanation: a string, or a list of strings (paragraphs) and tables ({"ice": ...}, {"bca": ...} or {"pvnt": ...})."""
    return x if isinstance(x, list) else [x]


def explain_html(x):
    out = []
    for p in parts(x):
        if isinstance(p, dict) and "ice" in p:
            out.append(ice_html(p["ice"]))
        elif isinstance(p, dict) and "bca" in p:
            out.append(ice_html(p["bca"], "bca"))
        elif isinstance(p, dict) and "pvnt" in p:
            out.append(pvnt_html(p["pvnt"]))
        else:
            out.append('<div class="ep">%s</div>' % markup(p))
    return "".join(out)


def texts_of(it):
    """Every text of an item that can hold math (for prime())."""
    out = [it["stem"]] + list(it.get("steps") or [])
    for row in it.get("table") or []:
        out += row
    for c in it["choices"]:
        out += [c["t"], c["fb"]]
    for p in parts(it["explain"]):
        if isinstance(p, dict):
            t = p.get("ice") or p.get("bca") or p.get("pvnt")
            out.append(t["caption"])
            for label, cells in t["rows"]:
                out += [label] + list(cells)
            out += t.get("eq", [])
        else:
            out.append(p)
    return out


# ---------------------------------------------------------------- images
def png_size(path):
    with open(path, "rb") as f:
        head = f.read(24)
    assert head[:8] == b"\x89PNG\r\n\x1a\n", path
    return struct.unpack(">II", head[16:24])


def image(name, alt):
    if not name:
        return None
    rel = "img/%s.png" % name
    w, h = png_size(os.path.join(SRC, rel))
    return dict(src=rel, w=w // 2, h=h // 2, alt=alt or "")


# ---------------------------------------------------------------- reference drawer
MASSES = [("H", "1.008"), ("C", "12.01"), ("N", "14.01"), ("O", "16.00"), ("F", "19.00"), ("Na", "22.99"),
          ("Mg", "24.31"), ("Al", "26.98"), ("S", "32.06"), ("Cl", "35.45"), ("K", "39.10"), ("Ca", "40.08"),
          ("Fe", "55.85"), ("Cu", "63.55"), ("Zn", "65.38"), ("Br", "79.90"), ("Ag", "107.87"), ("I", "126.90")]


def reference():
    rows = []
    for i in range(0, len(MASSES), 3):
        rows.append("<tr>" + "".join("<td>%s</td><td>%s</td>" % m for m in MASSES[i:i + 3]) + "</tr>")
    r = [
        "<h2>Equations and constants</h2>",
        "<p>From the AP Chemistry equations sheet (the parts this review uses).</p>",
        "<h3>Gases</h3><ul>",
        "<li>$PV = nRT$</li>",
        r"<li>$P_A = P_{\text{total}} \times X_A$, where $X_A = \frac{\text{moles A}}{\text{total moles}}$</li>",
        r"<li>$P_{\text{total}} = P_A + P_B + P_C$ + ...</li>",
        r"<li>$n = \frac{m}{M}$ &nbsp; $T(\text{K}) = T(\text{°C}) + 273$ &nbsp; $\text{KE per molecule} = \frac{1}{2}mv^{2}$</li>",
        r"<li>$R = 0.08206\text{ L atm mol}^{-1}\text{ K}^{-1} = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$</li>",
        r"<li>$1\text{ atm} = 760\text{ mm Hg} = 760\text{ torr}$</li>",
        "</ul><h3>Equilibrium</h3><ul>",
        r"<li>For aA + bB ⇌ cC + dD: &nbsp; $K_c = \frac{[\mathrm{C}]^{c}[\mathrm{D}]^{d}}{[\mathrm{A}]^{a}[\mathrm{B}]^{b}}$ &nbsp; "
        r"$K_P = \frac{(P_{\mathrm{C}})^{c}(P_{\mathrm{D}})^{d}}{(P_{\mathrm{A}})^{a}(P_{\mathrm{B}})^{b}}$</li>",
        r"<li>$K_a = \frac{[\mathrm{H}^{+}][\mathrm{A}^{-}]}{[\mathrm{HA}]}$ &nbsp; "
        r"$K_b = \frac{[\mathrm{OH}^{-}][\mathrm{HB}^{+}]}{[\mathrm{B}]}$</li>",
        r"<li>$K_w = [\mathrm{H}^{+}][\mathrm{OH}^{-}] = 1.0 \times 10^{-14}$ at 25 °C &nbsp; $K_w = K_a \times K_b$</li>",
        r"<li>$\mathrm{pH} = -\log[\mathrm{H}^{+}]$ &nbsp; $\mathrm{pOH} = -\log[\mathrm{OH}^{-}]$ &nbsp; $14 = \mathrm{pH} + \mathrm{pOH}$</li>",
        r"<li>$\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A}^{-}]}{[\mathrm{HA}]}$ &nbsp; $\mathrm{p}K_a = -\log K_a$ &nbsp; "
        r"$\mathrm{p}K_b = -\log K_b$</li>",
        "</ul><h3>Kinetics</h3><ul>",
        r"<li>$\ln[\mathrm{A}]_t - \ln[\mathrm{A}]_0 = -kt$</li>",
        r"<li>$\frac{1}{[\mathrm{A}]_t} - \frac{1}{[\mathrm{A}]_0} = kt$</li>",
        r"<li>$t_{1/2} = \frac{0.693}{k}$</li>",
        "</ul><h3>Thermochemistry and thermodynamics</h3><ul>",
        r"<li>$q = mc\Delta T$ &nbsp; specific heat of water $c = 4.18\text{ J/(g °C)}$</li>",
        r"<li>$\Delta H^{\circ} = \Sigma\Delta H_f^{\circ}\text{ products} - \Sigma\Delta H_f^{\circ}\text{ reactants}$</li>",
        r"<li>$\Delta S^{\circ} = \Sigma S^{\circ}\text{ products} - \Sigma S^{\circ}\text{ reactants}$</li>",
        r"<li>$\Delta G^{\circ} = \Delta H^{\circ} - T\Delta S^{\circ} = -RT\ln K$</li>",
        "</ul><h3>Solutions and constants</h3><ul>",
        r"<li>$\text{Molarity, }M = \frac{\text{moles of solute}}{\text{liters of solution}}$</li>",
        r"<li>$\text{Avogadro's number} = 6.022 \times 10^{23}\text{ mol}^{-1}$</li>",
        "</ul><h3>Molar masses (g/mol), from the AP periodic table</h3>",
        "<table>" + "".join(rows) + "</table>",
    ]
    return "".join(r)


# ---------------------------------------------------------------- data
def build():
    ref = reference()
    texts = [ref]
    for it in items.ITEMS:
        texts += texts_of(it)
    prime(texts)
    out = []
    for it in items.ITEMS:
        d = dict(id=it["id"], s=it["s"], stem=markup(it["stem"]), explain=explain_html(it["explain"]))
        if it.get("steps"):
            d["steps"] = [markup(x) for x in it["steps"]]
        if it["table"]:
            d["table"] = [[markup(c) for c in row] for row in it["table"]]
        if it["img"]:
            d["img"] = image(it["img"], it["alt"])
        if it["eimg"]:
            d["eimg"] = image(it["eimg"], it["ealt"])
        if it["fixed"]:
            d["fixed"] = True
        if it["grid"]:
            d["grid"] = True
        ch = []
        for c in it["choices"]:
            e = dict(t=markup(c["t"]), ok=bool(c["ok"]))
            if not c["ok"]:
                e["fb"] = markup(c["fb"])
            if c["img"]:
                e["img"] = image(c["img"], c["alt"] or plain(c["t"]))
            ch.append(e)
        d["choices"] = ch
        out.append(d)
    data = dict(schema=SCHEMA, storeKey=STORE_KEY, title=TITLE, subject=SUBJECT, allowed=ALLOWED,
                strands=items.STRANDS, apart=items.APART, minGap=items.MIN_GAP,
                reference=markup(ref), items=out)
    js = json.dumps(data, ensure_ascii=False, indent=0).replace("</", "<\\/")
    return ("/* Generated by build/build.py from build/items.py: edit those, not this file. */\n"
            "window.DATA = " + js + ";\n"), out


# ---------------------------------------------------------------- the answer key (Markdown, math left as LaTeX)
def md(s):
    """Item text for ANSWER_KEY.md: chemistry markup as <sub>/<sup>, math as $...$ (GitHub typesets it)."""
    out = []
    for seg in segments(s or ""):
        if seg[0] == "t":
            out.append(chem(seg[1]).replace("<br>", " "))
        else:
            src = seg[1].replace("<", r"\lt ").replace(">", r"\gt ")
            out.append("\n\n$$" + src + "$$\n\n" if seg[2] else "$" + src + "$")
    return re.sub(r"[ \t]+", " ", "".join(out)).strip()


def md_table(head, rows):
    out = ["| " + " | ".join(head) + " |", "|" + " --- |" * len(head)]
    out += ["| " + " | ".join(r) + " |" for r in rows]
    return "\n".join(out)


def md_explain(x):
    out = []
    for p in parts(x):
        if isinstance(p, dict) and ("ice" in p or "bca" in p):
            t = p.get("ice") or p["bca"]
            sp = [e for e in t["eq"] if e not in OPS]
            out.append("*%s*: %s\n\n" % (md(t["caption"]), md(" ".join(t["eq"]))) +
                       md_table([""] + [md(e) for e in sp], [[md(l)] + [md(c) for c in cells] for l, cells in t["rows"]]))
        elif isinstance(p, dict) and "pvnt" in p:
            t = p["pvnt"]
            out.append("*%s*\n\n" % md(t["caption"]) +
                       md_table(["", "$P$", "$V$", "$n$", "$T$"], [[md(l)] + [md(c) for c in cells] for l, cells in t["rows"]]))
        else:
            out.append(md(p))
    return "\n\n".join(out)


def key_md():
    by = {it["id"]: it for it in items.ITEMS}
    out = ["# Answer key: AP Chemistry Midterm Review, Mixed Multiple Choice", "",
           "Generated by `node tools/answer-key.js` (which runs `build/build.py --key`) from `build/items.py`. Questions are "
           "grouped by topic here, numbered as in the teacher copy; each student sees them in a random order of their own "
           "(new on every run, topics mixed), and the choices are shuffled for every student except where noted. Math is "
           "LaTeX, as students see it typeset.", ""]
    counts = {}
    for it in items.ITEMS:
        counts[it["s"]] = counts.get(it["s"], 0) + 1
    out += ["| Topic | Questions |", "| --- | --- |"] + ["| %s | %d |" % (v, counts[k]) for k, v in items.STRANDS.items()] + [""]
    for n, it in enumerate(items.ITEMS, 1):
        iid = it["id"]
        out += ["## %d. %s (%s)" % (n, iid, items.STRANDS[it["s"]]), "", md(it["stem"]), ""]
        if it.get("steps"):
            out += ["Think it through (shown with the question):", ""]
            out += ["%d. %s" % (k, md(x)) for k, x in enumerate(it["steps"], 1)] + [""]
        if it["table"]:
            out += [md_table([md(c) for c in it["table"][0]], [[md(c) for c in r] for r in it["table"][1:]]), ""]
        if it["img"]:
            out += ["Figure: `src/img/%s.png`" % it["img"], ""]
        if it["fixed"]:
            out += ["Choices stay in this order.", ""]
        for k, c in enumerate(it["choices"]):
            pic = " (picture `src/img/%s.png`)" % c["img"] if c["img"] else ""
            out.append("- %s. %s%s" % ("ABCD"[k], "**%s** (key)" % md(c["t"]) if c["ok"] else md(c["t"]), pic))
            if not c["ok"]:
                out.append("  - Feedback: " + md(c["fb"]))
        out += ["", "Explanation:", "", md_explain(it["explain"])]
        if it["eimg"]:
            out += ["", "Explanation figure: `src/img/%s.png`" % it["eimg"]]
        out.append("")
    return "\n".join(out)


def manifest():
    files = ["index.html", "player.css", "player.js", "data.js"]
    files += sorted("img/" + f for f in os.listdir(os.path.join(SRC, "img")) if f.endswith(".png"))
    lines = "\n".join('      <file href="%s"/>' % f for f in files)
    xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="APMIDTERM_MC_MANIFEST" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="APMIDTERM_MC_ORG">
    <organization identifier="APMIDTERM_MC_ORG">
      <title>{TITLE}</title>
      <item identifier="APMIDTERM_MC_ITEM" identifierref="APMIDTERM_MC_RES" isvisible="true">
        <title>{TITLE}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="APMIDTERM_MC_RES" type="webcontent" adlcp:scormtype="sco" href="index.html">
{lines}
    </resource>
  </resources>
</manifest>
"""
    return xml, files


if __name__ == "__main__":
    if "--key" in sys.argv:
        sys.stdout.write(key_md())
        sys.exit(0)
    js, out = build()
    xml, files = manifest()
    targets = [("data.js", js), ("imsmanifest.xml", xml)]
    if "--check" in sys.argv:
        stale = []
        for name, text in targets:
            path = os.path.join(SRC, name)
            if not os.path.exists(path) or open(path, encoding="utf-8").read() != text:
                stale.append(name)
        if stale:
            print("out of date (run ./build.sh): " + ", ".join(stale))
            sys.exit(1)
        print("data.js and imsmanifest.xml are current")
    else:
        for name, text in targets:
            with open(os.path.join(SRC, name), "w", encoding="utf-8") as f:
                f.write(text)
        print("items %d, files %d" % (len(out), len(files)))
