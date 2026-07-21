#!/usr/bin/env bash
set -euo pipefail

README="README.md"

assert_contains() {
  local needle="$1"
  if ! grep -Fq "$needle" "$README"; then
    printf 'Missing required text: %s\n' "$needle" >&2
    exit 1
  fi
}

main() {
  if [ ! -f assets/profile-terminal-hero.svg ]; then
    echo "Missing generated hero asset: assets/profile-terminal-hero.svg"
    exit 1
  fi

  assert_contains '$ ./init-kevin'
  assert_contains 'Kevin Hartmann'
  assert_contains 'Longmont, Colorado'
  assert_contains '$ whoami'
  assert_contains '$ cat profile.txt'
  assert_contains 'full-stack product builder'
  assert_contains '$ ls strengths/'
  assert_contains 'product-thinking.ts'
  assert_contains 'async-workflows.ts'
  assert_contains 'data-integrations.ts'
  assert_contains 'observability.ts'
  assert_contains '$ cat stack.yml'
  assert_contains 'frontend:'
  assert_contains 'backend_and_apis:'
  assert_contains 'data_and_workflows:'
  assert_contains 'observability_and_infra:'

  printf 'README terminal intro and stack checks passed.\n'
}

main "$@"
