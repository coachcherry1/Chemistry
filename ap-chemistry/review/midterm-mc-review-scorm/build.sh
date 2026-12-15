#!/usr/bin/env bash
# Write src/data.js and src/imsmanifest.xml from build/items.py, then package src/ as a SCORM 1.2 zip.
# imsmanifest.xml must sit at the zip root, so everything is zipped from inside src/.
# The figures are drawn separately (python3 build/figures.py) and committed in src/img/.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
name="${1:-midterm-mc-review-v6}"
out="$here/dist/$name.zip"

command -v zip >/dev/null || { echo "zip is not installed" >&2; exit 1; }

python3 "$here/build/build.py"
mkdir -p "$here/dist"
rm -f "$out"

( cd "$here/src" && zip -rq "$out" . -x '.*' -x '*/.*' -x '*.DS_Store' )

echo "built $out"
unzip -l "$out" | tail -n 1
