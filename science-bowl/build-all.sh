#!/usr/bin/env bash
# Build everything for Science Bowl from question-bank/questions/ (and the index page's edits in content/overrides.json):
# the bank and data.js, the pictures (only with --images), the answer key, the SCORM zip and the teacher's review copies.
# Then run the three tests in the package's tools/ folder and, from the top of the repository, python3 tools/build_index.py.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
pkg=high-school/science-bowl-practice-scorm

node question-bank/build/build.js
if [[ "${1:-}" == "--images" ]]; then node question-bank/build/images.js; fi
node "$pkg/tools/answer-key.js" > "$pkg/ANSWER_KEY.md"
"$pkg/build.sh" > /dev/null && echo "zip built"
python3 question-bank/build/review_copy.py
