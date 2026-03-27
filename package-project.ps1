[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [ValidateSet("uart", "can", "all")]
  [string]$Target,

  [string]$OutputDir = ".\packages",

  [switch]$IncludeOutputs,

  [switch]$DryRun
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = $PSScriptRoot
$resolvedOutputDir = if ([System.IO.Path]::IsPathRooted($OutputDir)) {
  $OutputDir
} else {
  Join-Path $root $OutputDir
}

$targetMeta = @{
  uart = @{
    PackageName = "fu-test-uart-video"
    DefaultComposition = "uart"
    OutputFile = "uart-video-package.zip"
    SourceDirs = @("src\videos\uart")
  }
  can = @{
    PackageName = "fu-test-can-video"
    DefaultComposition = "can"
    OutputFile = "can-video-package.zip"
    SourceDirs = @("src\videos\can")
  }
  all = @{
    PackageName = "fu-test-remotion"
    DefaultComposition = "can"
    OutputFile = "fu-test-remotion-package.zip"
    SourceDirs = @("src\videos\uart", "src\videos\can")
  }
}

$meta = $targetMeta[$Target]
$stagingDir = Join-Path $resolvedOutputDir ($meta.PackageName)
$zipPath = Join-Path $resolvedOutputDir ($meta.OutputFile)

function New-CleanDirectory {
  param([string]$Path)

  if (Test-Path $Path) {
    Remove-Item $Path -Recurse -Force
  }

  New-Item -ItemType Directory -Force -Path $Path | Out-Null
}

function Copy-Tree {
  param(
    [string]$Source,
    [string]$Destination
  )

  New-Item -ItemType Directory -Force -Path (Split-Path $Destination -Parent) | Out-Null
  Copy-Item $Source $Destination -Recurse -Force
}

function Get-RootTemplate {
  param([string]$Selection)

  switch ($Selection) {
    "uart" {
      return @'
import { Composition } from "remotion";
import { Uart } from "./videos/uart/Uart";
import { UART_TOTAL_FRAMES } from "./videos/uart/metadata";
import {
  HEIGHT as UART_HEIGHT,
  FPS as UART_FPS,
  WIDTH as UART_WIDTH,
} from "./videos/uart/styles";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="uart"
      component={Uart}
      durationInFrames={UART_TOTAL_FRAMES}
      fps={UART_FPS}
      width={UART_WIDTH}
      height={UART_HEIGHT}
    />
  );
};
'@
    }
    "can" {
      return @'
import { Composition } from "remotion";
import { Can } from "./videos/can/Can";
import { CAN_GUIDE_TOTAL_FRAMES } from "./videos/can/can-guide/shared";
import {
  HEIGHT as CAN_HEIGHT,
  FPS as CAN_FPS,
  WIDTH as CAN_WIDTH,
} from "./videos/can/styles";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="can"
      component={Can}
      durationInFrames={CAN_GUIDE_TOTAL_FRAMES}
      fps={CAN_FPS}
      width={CAN_WIDTH}
      height={CAN_HEIGHT}
    />
  );
};
'@
    }
    default {
      return Get-Content -Raw (Join-Path $root "src\Root.tsx")
    }
  }
}

function Get-ExportScriptTemplate {
  param([string]$DefaultComposition)

  $content = Get-Content -Raw (Join-Path $root "scripts\export.mjs")
  return $content -replace 'let composition = "can";', "let composition = `"$DefaultComposition`";"
}

if ($DryRun) {
  Write-Host "Package target: $Target" -ForegroundColor Cyan
  Write-Host "Staging dir: $stagingDir"
  Write-Host "Zip file: $zipPath"
  Write-Host "Source dirs:" -ForegroundColor Cyan
  $meta.SourceDirs | ForEach-Object { Write-Host "  - $_" }
  Write-Host "Include outputs: $IncludeOutputs"
  exit 0
}

New-Item -ItemType Directory -Force -Path $resolvedOutputDir | Out-Null
New-CleanDirectory -Path $stagingDir

$packageJson = Get-Content -Raw (Join-Path $root "package.json") | ConvertFrom-Json
$packageJson.name = $meta.PackageName
$packageJson.version = "1.0.0"
$packageJsonJson = $packageJson | ConvertTo-Json -Depth 20
Set-Content -Path (Join-Path $stagingDir "package.json") -Value $packageJsonJson -Encoding UTF8

Copy-Item (Join-Path $root "package-lock.json") (Join-Path $stagingDir "package-lock.json") -Force
Copy-Item (Join-Path $root "tsconfig.json") (Join-Path $stagingDir "tsconfig.json") -Force
Copy-Item (Join-Path $root "remotion.config.ts") (Join-Path $stagingDir "remotion.config.ts") -Force
Copy-Item (Join-Path $root "dev.ps1") (Join-Path $stagingDir "dev.ps1") -Force
Copy-Item (Join-Path $root "export.ps1") (Join-Path $stagingDir "export.ps1") -Force

New-Item -ItemType Directory -Force -Path (Join-Path $stagingDir "scripts") | Out-Null
Copy-Item (Join-Path $root "scripts\dev.mjs") (Join-Path $stagingDir "scripts\dev.mjs") -Force
Set-Content -Path (Join-Path $stagingDir "scripts\export.mjs") -Value (Get-ExportScriptTemplate -DefaultComposition $meta.DefaultComposition) -Encoding UTF8

New-Item -ItemType Directory -Force -Path (Join-Path $stagingDir "src") | Out-Null
Set-Content -Path (Join-Path $stagingDir "src\index.ts") -Value (Get-Content -Raw (Join-Path $root "src\index.ts")) -Encoding UTF8
Set-Content -Path (Join-Path $stagingDir "src\Root.tsx") -Value (Get-RootTemplate -Selection $Target) -Encoding UTF8

foreach ($relativeDir in $meta.SourceDirs) {
  $sourcePath = Join-Path $root $relativeDir
  $destinationPath = Join-Path $stagingDir $relativeDir
  Copy-Tree -Source $sourcePath -Destination $destinationPath
}

if ($IncludeOutputs) {
  $packageOutDir = Join-Path $stagingDir "out"
  New-Item -ItemType Directory -Force -Path $packageOutDir | Out-Null

  switch ($Target) {
    "uart" {
      $candidate = Join-Path $root "out\uart-video.mp4"
      if (Test-Path $candidate) {
        Copy-Item $candidate $packageOutDir -Force
      }
    }
    "can" {
      $candidate = Join-Path $root "out\can-video.mp4"
      if (Test-Path $candidate) {
        Copy-Item $candidate $packageOutDir -Force
      }
    }
    "all" {
      foreach ($candidate in @(
        (Join-Path $root "out\uart-video.mp4"),
        (Join-Path $root "out\can-video.mp4")
      )) {
        if (Test-Path $candidate) {
          Copy-Item $candidate $packageOutDir -Force
        }
      }
    }
  }
}

$packageReadme = @(
  "# $($meta.PackageName)",
  "",
  'This package was generated from:',
  $root,
  "",
  '## Usage',
  "",
  'Install dependencies:',
  "",
  '```powershell',
  'npm install',
  '```',
  "",
  'Start Remotion Studio:',
  "",
  '```powershell',
  'npm run dev',
  '```',
  "",
  'Export the default composition:',
  "",
  '```powershell',
  'npm run export',
  '```',
  "",
  'Default output file:',
  "",
  '```text',
  "out/$($meta.DefaultComposition)-video.mp4",
  '```',
  "",
  'Export a specific composition:',
  "",
  '```powershell',
  "npm run export -- --composition $($meta.DefaultComposition)",
  '```'
) -join [Environment]::NewLine

Set-Content -Path (Join-Path $stagingDir "README.md") -Value $packageReadme -Encoding UTF8

if (Test-Path $zipPath) {
  Remove-Item $zipPath -Force
}

Compress-Archive -Path (Join-Path $stagingDir "*") -DestinationPath $zipPath -CompressionLevel Optimal

Write-Host "Package created:" -ForegroundColor Green
Write-Host "  Folder: $stagingDir"
Write-Host "  Zip:    $zipPath"
