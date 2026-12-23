#!/usr/bin/env bash
# Build both prep assignments. They share every file except js/part.js (which
# assignment this is) and the manifest's id and title.
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
version="${1:-v3}"
mkdir -p "$here/dist"

pack() {
  local tmp out="$here/dist/$2-$version.zip"
  tmp="$(mktemp -d)"
  cp -r "$here/src/." "$tmp/"
  echo "var PART_ID = $1;" > "$tmp/js/part.js"
  rm -f "$tmp/part-2.html"   # web version only
  sed -i "s/@ID@/PART$1/g; s/@TITLE@/$3/g" "$tmp/imsmanifest.xml"
  rm -f "$out"
  # imsmanifest.xml must sit at the zip root
  ( cd "$tmp" && zip -rq "$out" imsmanifest.xml index.html css js )
  rm -rf "$tmp"
  echo "built $out"
}

pack 1 ap-prep-1-ionic-covalent "AP Chem Prep Naming 1: Ionic or Covalent?"
pack 2 ap-prep-2-acids "AP Chem Prep Naming 2: Acids"
