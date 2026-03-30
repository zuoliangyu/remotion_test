[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [string]$Target,

  [string]$OutputDir = ".\packages",

  [switch]$IncludeOutputs,

  [switch]$DryRun
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = $PSScriptRoot
$videosRoot = Join-Path $root "src\videos"
$resolvedOutputDir = if ([System.IO.Path]::IsPathRooted($OutputDir)) {
  $OutputDir
} else {
  Join-Path $root $OutputDir
}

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

function Get-VideoTargets {
  if (-not (Test-Path $videosRoot -PathType Container)) {
    throw "Videos folder not found: $videosRoot"
  }

  return Get-ChildItem $videosRoot -Directory |
    Where-Object { Test-Path (Join-Path $_.FullName "Root.tsx") -PathType Leaf } |
    Sort-Object Name |
    Select-Object -ExpandProperty Name
}

function Get-DefaultCompositionForAll {
  param([string[]]$Targets)

  if ($Targets -contains "can") {
    return "can"
  }

  return $Targets[0]
}

function Get-TargetMetadata {
  param(
    [string]$Selection,
    [string[]]$VideoTargets
  )

  if ($Selection -eq "all") {
    return @{
      PackageName = "fu-test-remotion"
      DefaultComposition = Get-DefaultCompositionForAll -Targets $VideoTargets
      OutputFile = "fu-test-remotion-package.zip"
      SourceDirs = $VideoTargets | ForEach-Object { "src\videos\$_" }
    }
  }

  if ($VideoTargets -notcontains $Selection) {
    $allowed = @($VideoTargets + "all") -join ", "
    throw "Unsupported target: $Selection. Available targets: $allowed"
  }

  return @{
    PackageName = "fu-test-$Selection-video"
    DefaultComposition = $Selection
    OutputFile = "$Selection-video-package.zip"
    SourceDirs = @("src\videos\$Selection")
  }
}

function Get-RootTemplate {
  param([string]$Selection)

  if ($Selection -eq "all") {
    return Get-Content -Raw (Join-Path $root "src\Root.tsx")
  }

  return @"
export { RemotionRoot } from "./videos/$Selection/Root";
"@
}

function Get-ExportScriptTemplate {
  param([string]$DefaultComposition)

  $content = Get-Content -Raw (Join-Path $root "scripts\export.mjs")
  return $content -replace 'let composition = "can";', "let composition = `"$DefaultComposition`";"
}

function Get-DefaultOutputCandidates {
  param([string]$Composition)

  return @(
    (Join-Path $root "out\$Composition-video-4x3.mp4"),
    (Join-Path $root "out\$Composition-video-16x9.mp4"),
    (Join-Path $root "out\$Composition-video.mp4")
  )
}

$videoTargets = @(Get-VideoTargets)

if ($videoTargets.Count -eq 0) {
  throw "No packable videos found under $videosRoot"
}

$meta = Get-TargetMetadata -Selection $Target -VideoTargets $videoTargets
$stagingDir = Join-Path $resolvedOutputDir ($meta.PackageName)
$zipPath = Join-Path $resolvedOutputDir ($meta.OutputFile)

if ($DryRun) {
  Write-Host "Package target: $Target" -ForegroundColor Cyan
  Write-Host "Available targets: $(@($videoTargets + 'all') -join ', ')" -ForegroundColor Cyan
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
Copy-Item (Join-Path $root "scripts\sync-video-registry.mjs") (Join-Path $stagingDir "scripts\sync-video-registry.mjs") -Force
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

  $outputTargets = if ($Target -eq "all") { $videoTargets } else { @($Target) }

  foreach ($outputTarget in $outputTargets) {
    foreach ($candidate in (Get-DefaultOutputCandidates -Composition $outputTarget)) {
      if (Test-Path $candidate) {
        Copy-Item $candidate $packageOutDir -Force
      }
    }
  }
}

$packageReadme = @(
  "# $($meta.PackageName)",
  "",
  "这是从以下统一工程打包出来的单项目版本：",
  $root,
  "",
  "## 使用方式",
  "",
  "安装依赖：",
  "",
  '```powershell',
  'npm install',
  '```',
  "",
  "启动 Remotion Studio：",
  "",
  '```powershell',
  'npm run dev',
  '```',
  "",
  "导出默认视频：",
  "",
  '```powershell',
  'npm run export',
  '```',
  "",
  "默认会同时导出两个比例：",
  "",
  '```text',
  "out/$($meta.DefaultComposition)-video-4x3.mp4",
  "out/$($meta.DefaultComposition)-video-16x9.mp4",
  '```',
  "",
  "只导出单个比例：",
  "",
  '```powershell',
  "npm run export -- --composition $($meta.DefaultComposition) --aspect 16x9",
  '```',
  "",
  "单比例默认输出文件：",
  "",
  '```text',
  "out/$($meta.DefaultComposition)-video.mp4",
  '```',
  "",
  "显式指定 composition：",
  "",
  '```powershell',
  "npm run export -- --composition $($meta.DefaultComposition)",
  '```',
  "",
  "说明：",
  "",
  "- 默认 `npm run export` 会同时导出 `4:3` 和 `16:9`",
  "- 如果显式只传一个 `--aspect`，默认输出文件名为 `out/$($meta.DefaultComposition)-video.mp4`",
  "- 如果显式传多个 `--aspect`，输出文件会自动追加比例后缀",
  "",
  "自动注册：",
  "",
  "- 本项目保留每个视频自己的 `src/videos/$($meta.DefaultComposition)/Root.tsx`",
  "- 预览或导出前会自动刷新全局注册表，不需要手工维护 composition 列表"
) -join [Environment]::NewLine

Set-Content -Path (Join-Path $stagingDir "README.md") -Value $packageReadme -Encoding UTF8

if (Test-Path $zipPath) {
  Remove-Item $zipPath -Force
}

Compress-Archive -Path (Join-Path $stagingDir "*") -DestinationPath $zipPath -CompressionLevel Optimal

Write-Host "Package created:" -ForegroundColor Green
Write-Host "  Folder: $stagingDir"
Write-Host "  Zip:    $zipPath"
