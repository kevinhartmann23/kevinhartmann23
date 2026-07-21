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
  assert_contains '$ ./init-kevin'
  assert_contains 'Kevin Hartmann'
  assert_contains 'Longmont, Colorado'
  assert_contains '$ whoami'
  assert_contains '$ cat profile.txt'
  assert_contains 'full-stack product builder'

  printf 'README terminal intro checks passed.\n'
}

main "$@"
