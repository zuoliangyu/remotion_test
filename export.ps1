[CmdletBinding()]
param(
  [string]$Project = ".",

  [string]$Composition,

  [string[]]$Aspect,

  [string]$Output,

  [string]$Codec,

  [double]$Scale,

  [string]$Frames,

  [int]$Concurrency,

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
if ($scripts.PSObject.Properties.Name -contains "export") {
  $scriptName = "export"
} elseif ($scripts.PSObject.Properties.Name -contains "build") {
  $scriptName = "build"
} else {
  throw "Project does not define a usable export script. Expected 'export' or 'build' in $packageJson"
}

$forwardedArgs = @()

if ($Composition) {
  $forwardedArgs += "--composition"
  $forwardedArgs += $Composition
}

if ($Aspect -and $Aspect.Count -gt 0) {
  foreach ($item in $Aspect) {
    $forwardedArgs += "--aspect"
    $forwardedArgs += $item
  }
}

if ($Output) {
  $forwardedArgs += "--output"
  $forwardedArgs += $Output
}

if ($DryRun -and $scriptName -eq "export") {
  $forwardedArgs += "--dry-run"
}

if ($Codec) {
  $forwardedArgs += "--codec"
  $forwardedArgs += $Codec
}

if ($PSBoundParameters.ContainsKey("Scale")) {
  $forwardedArgs += "--scale"
  $forwardedArgs += "$Scale"
}

if ($Frames) {
  $forwardedArgs += "--frames"
  $forwardedArgs += $Frames
}

if ($Concurrency) {
  $forwardedArgs += "--concurrency"
  $forwardedArgs += "$Concurrency"
}

if ($PropsJson) {
  $forwardedArgs += "--props"
  $forwardedArgs += $PropsJson
}

if ($ExtraArgs -and $ExtraArgs.Count -gt 0) {
  $forwardedArgs += $ExtraArgs
}

$npmArgs = @("run", $scriptName)

if ($forwardedArgs.Count -gt 0) {
  $npmArgs += "--"
  $npmArgs += $forwardedArgs
}

Write-Host "Exporting from project: $projectPath (script: $scriptName)" -ForegroundColor Cyan

if ($DryRun -and $scriptName -ne "export") {
  $previewArgs = @("run", $scriptName)
  if ($forwardedArgs.Count -gt 0) {
    $previewArgs += "--"
    $previewArgs += $forwardedArgs
  }

  Write-Host (($npmExecutable + " " + ($previewArgs -join " "))) -ForegroundColor Yellow
  Write-Host "Note: legacy project uses '$scriptName' instead of 'export', so this was printed without execution." -ForegroundColor DarkYellow
  exit 0
}

Push-Location $projectPath
try {
  & $npmExecutable @npmArgs
  exit $LASTEXITCODE
} finally {
  Pop-Location
}
