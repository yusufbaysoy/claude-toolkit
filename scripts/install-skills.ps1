<#
.SYNOPSIS
  Copies skills from this repo into Claude Code on Windows.

.EXAMPLE
  .\scripts\install-skills.ps1                         # every category, for your user
  .\scripts\install-skills.ps1 laravel-php mobile      # only these categories
  .\scripts\install-skills.ps1 -Project mcp-ai         # into .\.claude\skills of the current project
  .\scripts\install-skills.ps1 -List                   # show categories
#>
param(
  [switch]$Project,
  [switch]$List,
  [Parameter(ValueFromRemainingArguments = $true)][string[]]$Categories
)
$ErrorActionPreference = 'Stop'

$Root = Split-Path -Parent $PSScriptRoot
$SkillsRoot = Join-Path $Root 'skills'
$Dest = if ($Project) { Join-Path (Get-Location) '.claude\skills' } else { Join-Path $HOME '.claude\skills' }

if ($List) {
  Get-ChildItem $SkillsRoot -Directory | ForEach-Object {
    '{0,-16} {1} skills' -f $_.Name, (Get-ChildItem $_.FullName -Directory).Count
  }
  return
}

if (-not $Categories) { $Categories = (Get-ChildItem $SkillsRoot -Directory).Name }

New-Item -ItemType Directory -Force -Path $Dest | Out-Null
$count = 0
foreach ($c in $Categories) {
  $dir = Join-Path $SkillsRoot $c
  if (-not (Test-Path $dir)) { throw "Unknown category: $c (run with -List)" }
  Write-Host $c
  foreach ($s in Get-ChildItem $dir -Directory) {
    $target = Join-Path $Dest $s.Name
    if (Test-Path $target) { Remove-Item $target -Recurse -Force }
    Copy-Item $s.FullName $target -Recurse
    Write-Host "  + $($s.Name)"
    $count++
  }
}
Write-Host ""
Write-Host "Installed $count skills into $Dest"
Write-Host "Restart Claude Code (or start a new session) to load them."
