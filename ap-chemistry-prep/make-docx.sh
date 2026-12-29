#!/usr/bin/env bash
# Builds AP-Prep-Outline.docx (outline, schedule, simulations, resources, course map and exam in one landscape Word file).
# Needs pandoc and python-docx. Runs build.py first so the generated pages are current
# (all but OUTLINE.md: run python3 build.py --outline for that one).
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
python3 build.py >/dev/null
tmp="$(mktemp -d)"
pandoc -o "$tmp/default.docx" --print-default-data-file reference.docx
python3 make-ref.py "$tmp/default.docx" "$tmp/reference.docx"
python3 docx_prep.py OUTLINE.md SCHEDULE.md SIMULATIONS.md RESOURCES.md SCHOOLOGY-COURSE-MAP.md ENTRANCE-EXAM.md > "$tmp/all.md"
pandoc "$tmp/all.md" --from markdown-smart+pipe_tables+task_lists --to docx --lua-filter br.lua --reference-doc "$tmp/reference.docx" --toc --toc-depth=2 \
  --metadata title="AP Chemistry Prep for Rising Sophomores" --metadata subtitle="Base outline, version 0.1" -o AP-Prep-Outline.docx
python3 docx_post.py AP-Prep-Outline.docx
rm -rf "$tmp"
echo "built AP-Prep-Outline.docx"
