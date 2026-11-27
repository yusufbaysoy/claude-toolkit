#!/usr/bin/env bash
# Copies skills from this repo into Claude Code.
#
#   ./scripts/install-skills.sh                      # every category, for your user (~/.claude/skills)
#   ./scripts/install-skills.sh laravel-php mobile   # only these categories
#   ./scripts/install-skills.sh --project mcp-ai     # into ./.claude/skills of the current project
#   ./scripts/install-skills.sh --list               # show categories
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="${HOME}/.claude/skills"
categories=()

for arg in "$@"; do
  case "$arg" in
    --project) DEST="${PWD}/.claude/skills" ;;
    --list)
      for d in "$ROOT"/skills/*/; do
        printf '  %-16s %s skills\n' "$(basename "$d")" "$(find "$d" -mindepth 1 -maxdepth 1 -type d | wc -l | tr -d ' ')"
      done
      exit 0 ;;
    -h|--help) sed -n '2,8p' "$0"; exit 0 ;;
    *) categories+=("$arg") ;;
  esac
done

if [ ${#categories[@]} -eq 0 ]; then
  for d in "$ROOT"/skills/*/; do categories+=("$(basename "$d")"); done
fi

mkdir -p "$DEST"
count=0
for c in "${categories[@]}"; do
  if [ ! -d "$ROOT/skills/$c" ]; then
    echo "Unknown category: $c (run with --list)" >&2
    exit 1
  fi
  echo "$c"
  for s in "$ROOT/skills/$c"/*/; do
    name="$(basename "$s")"
    rm -rf "${DEST:?}/$name"
    cp -R "$s" "$DEST/$name"
    echo "  + $name"
    count=$((count + 1))
  done
done

echo
echo "Installed $count skills into $DEST"
echo "Restart Claude Code (or start a new session) to load them."
