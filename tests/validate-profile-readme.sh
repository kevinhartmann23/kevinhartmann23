#!/usr/bin/env bash
set -euo pipefail

README_FILE="README.md"
SVG_FILE="assets/profile-terminal-hero.svg"

test -f "$README_FILE" || { echo "Missing README.md"; exit 1; }
test -f "$SVG_FILE" || { echo "Missing generated hero asset: $SVG_FILE"; exit 1; }

grep -q 'assets/profile-terminal-hero.svg' "$README_FILE" || {
  echo "README is missing hero asset reference"
  exit 1
}

grep -q 'whoami --name --title --company' "$SVG_FILE" || {
  echo "Generated hero is missing whoami prompt"
  exit 1
}

grep -q '<animate' "$SVG_FILE" || {
  echo "Generated hero is missing SVG animation"
  exit 1
}

grep -q 'loading-ellipsis' "$SVG_FILE" || {
  echo "Generated hero is missing loading ellipsis markup"
  exit 1
}

grep -q 'status --focus --location' "$SVG_FILE" || {
  echo "Generated hero is missing final status prompt"
  exit 1
}

grep -q 'techstack --languages --platforms' "$SVG_FILE" || {
  echo "Generated hero is missing techstack prompt"
  exit 1
}

grep -q 'Senior Full-Stack Engineer' "$README_FILE" || {
  echo "README is missing title copy"
  exit 1
}

grep -q 'Leadership-minded builder of product software' "$README_FILE" || {
  echo "README is missing positioning copy"
  exit 1
}

grep -q 'Technical leadership with end-to-end ownership' "$README_FILE" || {
  echo "README is missing strengths section"
  exit 1
}

grep -q 'Open to senior full-stack roles with leadership scope' "$README_FILE" || {
  echo "README is missing hiring CTA"
  exit 1
}
