#!/usr/bin/env bash
# Adds a starter set of MCP servers to Claude Code for your user (all projects).
# Needs: Claude Code, Node.js (npx) and uv (uvx). Safe to re-run: existing names are skipped.
set -uo pipefail

add() {
  local name="$1"; shift
  if claude mcp get "$name" >/dev/null 2>&1; then
    echo "= $name (already added)"
  elif claude mcp add --scope user "$name" "$@" >/dev/null; then
    echo "+ $name"
  else
    echo "! $name failed" >&2
  fi
}

add claude-code-docs --transport http https://code.claude.com/docs/mcp
add sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking
add memory -- npx -y @modelcontextprotocol/server-memory
add fetch -- uvx mcp-server-fetch
add playwright -- npx @playwright/mcp@latest
add chrome-devtools -- npx -y chrome-devtools-mcp@latest

echo
echo "For up-to-date library docs, also run: npx ctx7 setup"
echo "See mcp/README.md for Laravel, game, mobile and design servers."
