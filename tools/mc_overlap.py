#!/usr/bin/env python3
"""mc_overlap.py: is any new question's wording copied from past exams? (the multiple-choice rule in CLAUDE.md)

    python3 tools/mc_overlap.py NEW_FILE [NEW_FILE ...] --against EXAM_TEXT [EXAM_TEXT ...]

NEW_FILE: the files that hold the new questions (items.py, quiz.js, a JSON bank, Markdown, HTML; any text).
EXAM_TEXT: plain text of past exams, kept OUTSIDE the repository (the scratchpad): the past exams the teacher keeps in
Google Drive are not public and must never be committed. The script refuses an exam text inside the repository.

Tokens are runs of letters or of digits after NFKC, lower case (so "Cl2", "Cl 2" and "Cl₂" read the same), with HTML
tags and LaTeX commands dropped first. Prints, for each exam text, the longest run of tokens shared with the new files
and where it starts in them; exits 1 if any run is longer than 13 tokens (the midterm review's limit).
"""
import argparse
import bisect
import os
import re
import sys
import unicodedata

MAX_TOKENS = 13
N = 8  # phrase length compared; a run of k shared phrases in a row is k + N - 1 shared tokens
ROOT = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
TOKEN = re.compile(r"[a-z]+|[0-9]+")


def clean(text):
    text = re.sub(r"<[^>\n]*>", " ", text)          # HTML tags
    text = re.sub(r"\\[A-Za-z]+", " ", text)          # LaTeX commands
    return unicodedata.normalize("NFKC", text).lower()


def tokens_with_lines(text):
    text = clean(text)
    starts = [m.start() for m in re.finditer("\n", text)]
    out = []
    for m in TOKEN.finditer(text):
        out.append((m.group(), bisect.bisect_left(starts, m.start()) + 1))
    return out


def phrases(toks):
    return [" ".join(toks[i:i + N]) for i in range(len(toks) - N + 1)]


def main():
    ap = argparse.ArgumentParser(description="Longest phrase new questions share with past exams.")
    ap.add_argument("new", nargs="+", help="files holding the new questions")
    ap.add_argument("--against", nargs="+", required=True, help="plain-text past exams, outside the repository")
    a = ap.parse_args()
    worst = 0
    for ref in a.against:
        real = os.path.realpath(ref)
        if real == ROOT or real.startswith(ROOT + os.sep):
            sys.exit("refused: %s is inside the repository; keep past exams in the scratchpad only" % ref)
        with open(ref, encoding="utf-8", errors="replace") as f:
            have = set(phrases([t for t, _ in tokens_with_lines(f.read())]))
        best = (0, "", 0)
        for path in a.new:
            with open(path, encoding="utf-8", errors="replace") as f:
                toks = tokens_with_lines(f.read())
            run = 0
            for i, p in enumerate(phrases([t for t, _ in toks])):
                run = run + 1 if p in have else 0
                if run > best[0]:
                    best = (run, path, toks[i - run + 1][1])
        n = best[0] + N - 1 if best[0] else 0
        worst = max(worst, n)
        where = "%s line %d" % (os.path.relpath(best[1]), best[2]) if n else "none"
        label = os.path.basename(ref)
        print("%s %s: longest shared run %s tokens (%s)" % ("FAIL" if n > MAX_TOKENS else "ok  ", label,
                                                            n if n else "under %d" % N, where))
    if worst > MAX_TOKENS:
        print("a new question copies more than %d tokens in a row: rewrite it in new words" % MAX_TOKENS)
        sys.exit(1)


if __name__ == "__main__":
    main()
