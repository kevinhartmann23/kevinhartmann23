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

grep -q 'whoami --name --title --focus' "$SVG_FILE" || {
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

grep -q 'prompt-cursor-' "$SVG_FILE" || {
  echo "Generated hero is missing prompt cursor animation"
  exit 1
}

grep -q 'status --employment --location' "$SVG_FILE" || {
  echo "Generated hero is missing final status prompt"
  exit 1
}

grep -q 'stack --build --ship --scale' "$SVG_FILE" || {
  echo "Generated hero is missing stack prompt"
  exit 1
}

grep -q 'Node.js · Express · GraphQL' "$SVG_FILE" || {
  echo "Generated hero is missing backend stack content"
  exit 1
}

grep -q 'JWT · OAuth2' "$SVG_FILE" || {
  echo "Generated hero is missing backend security continuation content"
  exit 1
}

last_output_y="$(python3 - <<'PY'
from pathlib import Path
import re
svg = Path("assets/profile-terminal-hero.svg").read_text()
matches = re.findall(r'<text x="56" y="([0-9.]+)" fill="#(?:f8fafc|cbd5e1|86efac)"', svg)
if not matches:
    raise SystemExit(1)
print(matches[-1])
PY
)"

svg_height="$(python3 - <<'PY'
from pathlib import Path
import re
svg = Path("assets/profile-terminal-hero.svg").read_text()
match = re.search(r'<svg width="960" height="([0-9.]+)" viewBox="0 0 960 [0-9.]+"', svg)
if not match:
    raise SystemExit(1)
print(match.group(1))
PY
)"

python3 - <<'PY' "$last_output_y" "$svg_height"
import sys
last_output_y = float(sys.argv[1])
svg_height = float(sys.argv[2])
if not last_output_y + 24 < svg_height - 24:
    raise SystemExit("Terminal height does not leave bottom space after final output")
PY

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

if grep -q 'Open to .* roles in a .* setting' "$README_FILE"; then
  grep -q 'Open to .* roles in a .* setting' "$SVG_FILE" || {
    echo "Generated hero is missing open-status copy"
    exit 1
  }
else
  grep -q '@ .* - ' "$README_FILE" || {
    echo "README is missing current status copy"
    exit 1
  }

  if grep -q 'Open to .* roles in a .* setting' "$README_FILE"; then
    echo "README should not render hiring CTA when current status is defined"
    exit 1
  fi
fi
