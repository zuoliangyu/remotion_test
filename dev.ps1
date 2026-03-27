[CmdletBinding()]
param(
  [string]$Project = ".",

  [int]$Port,

  [string]$PropsJson,

  [switch]$DryRun,

  [string[]]$ExtraArgs
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Resolve-ProjectPath {
  param([string]$InputPath)

  $candidates = @()

  if ([System.IO.Path]::IsPathRooted($InputPath)) {
    $candidates += $InputPath
  } else {
    $candidates += (Join-Path $PSScriptRoot $InputPath)
    $candidates += (Join-Path (Get-Location) $InputPath)
  }

  foreach ($candidate in $candidates) {
    if (Test-Path $candidate -PathType Container) {
      return (Resolve-Path $candidate).Path
    }
  }

  throw "Project folder not found: $InputPath"
}

function Get-NpmCommand {
  $npmCmd = Get-Command npm.cmd -ErrorAction SilentlyContinue
  if ($npmCmd) {
    return $npmCmd.Source
  }

  $npm = Get-Command npm -ErrorAction SilentlyContinue
  if ($npm) {
    return $npm.Source
  }

  throw "npm was not found in PATH."
}

function Get-PackageScripts {
  param([string]$PackageJsonPath)

  return (Get-Content -Raw $PackageJsonPath | ConvertFrom-Json).scripts
}

$projectPath = Resolve-ProjectPath -InputPath $Project
$packageJson = Join-Path $projectPath "package.json"

if (-not (Test-Path $packageJson -PathType Leaf)) {
  throw "No package.json found in project folder: $projectPath"
}

$npmExecutable = Get-NpmCommand
$scripts = Get-PackageScripts -PackageJsonPath $packageJson

$scriptName = $null
if ($scripts.PSObject.Properties.Name -contains "dev") {
  $scriptName = "dev"
} elseif ($scripts.PSObject.Properties.Name -contains "start") {
  $scriptName = "start"
} else {
  throw "Project does not define a usable preview script. Expected 'dev' or 'start' in $packageJson"
}

$npmArgs = @("run", $scriptName)

if ($Port) {
  $npmArgs += "--"
  $npmArgs += "--port"
  $npmArgs += "$Port"
}

if ($PropsJson) {
  if (-not ($npmArgs -contains "--")) {
    $npmArgs += "--"
  }

  $npmArgs += "--props"
  $npmArgs += $PropsJson
}

if ($ExtraArgs -and $ExtraArgs.Count -gt 0) {
  if (-not ($npmArgs -contains "--")) {
    $npmArgs += "--"
  }

  $npmArgs += $ExtraArgs
}

Write-Host "Starting Remotion studio in: $projectPath (script: $scriptName)" -ForegroundColor Cyan

if ($DryRun) {
  Write-Host (($npmExecutable + " " + ($npmArgs -join " "))) -ForegroundColor Yellow
  exit 0
}

Push-Location $projectPath
try {
  & $npmExecutable @npmArgs
  exit $LASTEXITCODE
} finally {
  Pop-Location
}
