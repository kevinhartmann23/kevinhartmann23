#!/usr/bin/env bash
set -euo pipefail

README_FILE="README.md"
SVG_FILE="assets/profile-terminal-hero.svg"
TITLE_CARD_LIGHT_FILE="assets/profile-title-card-light.svg"
TITLE_CARD_DARK_FILE="assets/profile-title-card-dark.svg"
SUMMARY_PANEL_LIGHT_FILE="assets/profile-summary-panel-light.svg"
SUMMARY_PANEL_DARK_FILE="assets/profile-summary-panel-dark.svg"
CAPABILITIES_PANEL_LIGHT_FILE="assets/profile-capabilities-panel-light.svg"
CAPABILITIES_PANEL_DARK_FILE="assets/profile-capabilities-panel-dark.svg"
STORY_PANEL_LIGHT_FILE="assets/profile-story-panel-light.svg"
STORY_PANEL_DARK_FILE="assets/profile-story-panel-dark.svg"
EMAIL_ICON_LIGHT_FILE="assets/contact-email-icon-light.svg"
EMAIL_ICON_DARK_FILE="assets/contact-email-icon-dark.svg"
LINKEDIN_ICON_LIGHT_FILE="assets/contact-linkedin-icon-light.svg"
LINKEDIN_ICON_DARK_FILE="assets/contact-linkedin-icon-dark.svg"
LOCATION_ICON_LIGHT_FILE="assets/contact-location-icon-light.svg"
LOCATION_ICON_DARK_FILE="assets/contact-location-icon-dark.svg"

test -f "$README_FILE" || { echo "Missing README.md"; exit 1; }
test -f "$SVG_FILE" || { echo "Missing generated hero asset: $SVG_FILE"; exit 1; }
test -f "$TITLE_CARD_LIGHT_FILE" || { echo "Missing light title card asset: $TITLE_CARD_LIGHT_FILE"; exit 1; }
test -f "$TITLE_CARD_DARK_FILE" || { echo "Missing dark title card asset: $TITLE_CARD_DARK_FILE"; exit 1; }
test -f "$SUMMARY_PANEL_LIGHT_FILE" || { echo "Missing light summary panel asset: $SUMMARY_PANEL_LIGHT_FILE"; exit 1; }
test -f "$SUMMARY_PANEL_DARK_FILE" || { echo "Missing dark summary panel asset: $SUMMARY_PANEL_DARK_FILE"; exit 1; }
test -f "$CAPABILITIES_PANEL_LIGHT_FILE" || { echo "Missing light capabilities panel asset: $CAPABILITIES_PANEL_LIGHT_FILE"; exit 1; }
test -f "$CAPABILITIES_PANEL_DARK_FILE" || { echo "Missing dark capabilities panel asset: $CAPABILITIES_PANEL_DARK_FILE"; exit 1; }
test -f "$STORY_PANEL_LIGHT_FILE" || { echo "Missing light story panel asset: $STORY_PANEL_LIGHT_FILE"; exit 1; }
test -f "$STORY_PANEL_DARK_FILE" || { echo "Missing dark story panel asset: $STORY_PANEL_DARK_FILE"; exit 1; }
test -f "$EMAIL_ICON_LIGHT_FILE" || { echo "Missing light email contact icon asset: $EMAIL_ICON_LIGHT_FILE"; exit 1; }
test -f "$EMAIL_ICON_DARK_FILE" || { echo "Missing dark email contact icon asset: $EMAIL_ICON_DARK_FILE"; exit 1; }
test -f "$LINKEDIN_ICON_LIGHT_FILE" || { echo "Missing light LinkedIn contact icon asset: $LINKEDIN_ICON_LIGHT_FILE"; exit 1; }
test -f "$LINKEDIN_ICON_DARK_FILE" || { echo "Missing dark LinkedIn contact icon asset: $LINKEDIN_ICON_DARK_FILE"; exit 1; }
test -f "$LOCATION_ICON_LIGHT_FILE" || { echo "Missing light location contact icon asset: $LOCATION_ICON_LIGHT_FILE"; exit 1; }
test -f "$LOCATION_ICON_DARK_FILE" || { echo "Missing dark location contact icon asset: $LOCATION_ICON_DARK_FILE"; exit 1; }

grep -q 'assets/profile-terminal-hero.svg' "$README_FILE" || {
  echo "README is missing hero asset reference"
  exit 1
}

grep -q 'assets/profile-title-card-dark.svg' "$README_FILE" || {
  echo "README is missing title card reference"
  exit 1
}

grep -q 'assets/profile-summary-panel-dark.svg' "$README_FILE" || {
  echo "README is missing summary panel reference"
  exit 1
}

grep -q 'assets/profile-capabilities-panel-dark.svg' "$README_FILE" || {
  echo "README is missing capabilities panel reference"
  exit 1
}

grep -q 'assets/profile-story-panel-dark.svg' "$README_FILE" || {
  echo "README is missing story panel reference"
  exit 1
}

grep -q 'assets/contact-email-icon-dark.svg' "$README_FILE" || {
  echo "README is missing email contact icon reference"
  exit 1
}

grep -q 'assets/contact-linkedin-icon-dark.svg' "$README_FILE" || {
  echo "README is missing LinkedIn contact icon reference"
  exit 1
}

grep -q 'assets/contact-location-icon-dark.svg' "$README_FILE" || {
  echo "README is missing location contact icon reference"
  exit 1
}

grep -q 'Kevin Hartmann' "$TITLE_CARD_LIGHT_FILE" || {
  echo "Title card is missing name content"
  exit 1
}

grep -q 'Leadership Summary' "$SUMMARY_PANEL_LIGHT_FILE" || {
  echo "Summary panel is missing title content"
  exit 1
}

grep -q 'Selected Capabilities' "$CAPABILITIES_PANEL_LIGHT_FILE" || {
  echo "Capabilities panel is missing title content"
  exit 1
}

grep -q 'Career Story' "$STORY_PANEL_LIGHT_FILE" || {
  echo "Story panel is missing title content"
  exit 1
}

grep -q '<title id="title">email</title>' "$EMAIL_ICON_LIGHT_FILE" || {
  echo "Email icon is missing title content"
  exit 1
}

grep -q '<title id="title">linkedin</title>' "$LINKEDIN_ICON_LIGHT_FILE" || {
  echo "LinkedIn icon is missing title content"
  exit 1
}

grep -q '<title id="title">location</title>' "$LOCATION_ICON_LIGHT_FILE" || {
  echo "Location icon is missing title content"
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

grep -q 'Senior Full-Stack Engineer' "$TITLE_CARD_LIGHT_FILE" || {
  echo "Title card is missing title copy"
  exit 1
}

grep -q 'Leadership-minded builder of product' "$TITLE_CARD_LIGHT_FILE" || {
  echo "Title card is missing positioning copy"
  exit 1
}

grep -q 'Technical leadership with' "$SUMMARY_PANEL_LIGHT_FILE" || {
  echo "Summary panel is missing strengths content"
  exit 1
}

if grep -q 'Open to .* roles in a .* setting' "$README_FILE"; then
  grep -q 'Open to .* roles in a .* setting' "$SVG_FILE" || {
    echo "Generated hero is missing open-status copy"
    exit 1
  }
else
  grep -q '@ .* - ' "$TITLE_CARD_LIGHT_FILE" || {
    echo "Title card is missing current status copy"
    exit 1
  }

  if grep -q 'Open to .* roles in a .* setting' "$README_FILE"; then
    echo "README should not render hiring CTA when current status is defined"
    exit 1
  fi
fi
