<#
.SYNOPSIS
  Adds a starter set of MCP servers to Claude Code for your user, on native Windows.
  Needs: Claude Code, Node.js (npx) and uv (uvx). Safe to re-run: existing names are skipped.
#>
$ErrorActionPreference = 'Continue'

function Add-Mcp([string]$Name, [string[]]$Arguments) {
  claude mcp get $Name *> $null
  if ($LASTEXITCODE -eq 0) { Write-Host "= $Name (already added)"; return }
  claude mcp add --scope user $Name @Arguments *> $null
  if ($LASTEXITCODE -eq 0) { Write-Host "+ $Name" } else { Write-Warning "$Name failed" }
}

# npx needs the cmd /c wrapper on native Windows.
Add-Mcp 'claude-code-docs'    @('--transport', 'http', 'https://code.claude.com/docs/mcp')
Add-Mcp 'sequential-thinking' @('--', 'cmd', '/c', 'npx', '-y', '@modelcontextprotocol/server-sequential-thinking')
Add-Mcp 'memory'              @('--', 'cmd', '/c', 'npx', '-y', '@modelcontextprotocol/server-memory')
Add-Mcp 'fetch'               @('--', 'uvx', 'mcp-server-fetch')
Add-Mcp 'playwright'          @('--', 'cmd', '/c', 'npx', '@playwright/mcp@latest')
Add-Mcp 'chrome-devtools'     @('--', 'cmd', '/c', 'npx', '-y', 'chrome-devtools-mcp@latest')

Write-Host ""
Write-Host "For up-to-date library docs, also run: npx ctx7 setup"
Write-Host "See mcp\README.md for Laravel, game, mobile and design servers."
