#!/usr/bin/env python3
"""Prepares the markdown for pandoc's Word output: sizes each table column by how much text it holds (so wide tables are readable),
and joins the files with a page break between them. Used by make-docx.sh; prints the combined markdown on stdout."""
import re, sys

def vis(cell):
    cell = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", cell)       # a link counts as its text
    cell = re.sub(r"<br>", " ", cell)
    cell = re.sub(r"[`*_]", "", cell)
    return len(cell.strip())

def fix(text):
    lines = text.split("\n")
    out = []
    i = 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("|") and i + 1 < len(lines) and re.match(r"^\|(\s*:?-+:?\s*\|)+\s*$", lines[i + 1]):
            j = i
            while j < len(lines) and lines[j].startswith("|"):
                j += 1
            block = lines[i:j]
            cells = [[c for c in re.split(r"(?<!\\)\|", b)[1:-1]] for b in block]
            n = len(cells[0])
            w = [vis(c) + 2 for c in cells[0]]
            for k, row in enumerate(cells):
                if k == 1:
                    continue
                for c in range(min(n, len(row))):
                    w[c] = max(w[c], min(vis(row[c]), 60))
            tot = float(sum(w))
            dashes = ["-" * max(4, int(round(x / tot * 100))) for x in w]
            block[1] = "|" + "|".join(dashes) + "|"
            out.extend(block)
            i = j
        else:
            out.append(ln)
            i += 1
    return "\n".join(out)

parts = []
for f in sys.argv[1:]:
    parts.append(fix(open(f).read()))
print("\n\n```{=openxml}\n<w:p><w:r><w:br w:type=\"page\"/></w:r></w:p>\n```\n\n".join(parts))
