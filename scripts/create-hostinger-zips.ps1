$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$outputRoot = Join-Path $repoRoot "deploy\hostinger"
$stageRoot = Join-Path $outputRoot "_stage"

function Reset-Directory {
  param([string]$Path)

  if (Test-Path $Path) {
    Remove-Item -LiteralPath $Path -Recurse -Force
  }

  New-Item -ItemType Directory -Path $Path | Out-Null
}

function Get-RelativePathSafe {
  param(
    [string]$BasePath,
    [string]$TargetPath
  )

  $baseUri = New-Object System.Uri(($BasePath.TrimEnd('\') + '\'))
  $targetUri = New-Object System.Uri($TargetPath)
  $relativeUri = $baseUri.MakeRelativeUri($targetUri)

  return [System.Uri]::UnescapeDataString($relativeUri.ToString()) -replace "/", "\"
}

function Copy-MatchedFiles {
  param(
    [string]$SourceRoot,
    [string]$TargetRoot,
    [string[]]$IncludePatterns,
    [string[]]$ExcludeSegments
  )

  foreach ($pattern in $IncludePatterns) {
    $resolvedPath = Join-Path $SourceRoot $pattern
    if (-not (Test-Path $resolvedPath)) {
      continue
    }

    $item = Get-Item -LiteralPath $resolvedPath -Force
    $itemsToCopy = @()

    if ($item.PSIsContainer) {
      $itemsToCopy = Get-ChildItem -LiteralPath $resolvedPath -Recurse -Force -File
    }
    else {
      $itemsToCopy = @($item)
    }

    foreach ($file in $itemsToCopy) {
      $relativePath = Get-RelativePathSafe -BasePath $SourceRoot -TargetPath $file.FullName
      $normalizedPath = $relativePath -replace "\\", "/"

      $isExcluded = $false
      foreach ($segment in $ExcludeSegments) {
        if ($normalizedPath -like $segment) {
          $isExcluded = $true
          break
        }
      }

      if ($isExcluded) {
        continue
      }

      $destinationPath = Join-Path $TargetRoot $relativePath
      $destinationDir = Split-Path -Parent $destinationPath
      if (-not (Test-Path $destinationDir)) {
        New-Item -ItemType Directory -Path $destinationDir -Force | Out-Null
      }

      Copy-Item -LiteralPath $file.FullName -Destination $destinationPath -Force
    }
  }
}

if (-not (Test-Path $outputRoot)) {
  New-Item -ItemType Directory -Path $outputRoot | Out-Null
}

foreach ($zipName in @("frontend-source.zip", "backend-source.zip", "frontend-dist.zip")) {
  $zipPath = Join-Path $outputRoot $zipName
  if (Test-Path $zipPath) {
    Remove-Item -LiteralPath $zipPath -Force
  }
}

if (Test-Path $stageRoot) {
  Remove-Item -LiteralPath $stageRoot -Recurse -Force
}

New-Item -ItemType Directory -Path $stageRoot | Out-Null

$frontendStage = Join-Path $stageRoot "frontend"
$backendStage = Join-Path $stageRoot "backend"
$frontendDistStage = Join-Path $stageRoot "frontend-dist"

New-Item -ItemType Directory -Path $frontendStage | Out-Null
New-Item -ItemType Directory -Path $backendStage | Out-Null
New-Item -ItemType Directory -Path $frontendDistStage | Out-Null

$frontendIncludes = @(
  "src",
  "public",
  ".gitignore",
  ".prettierignore",
  ".prettierrc",
  "components.json",
  "eslint.config.js",
  "index.html",
  "package-lock.json",
  "package.json",
  "README.md",
  "HOSTINGER_DEPLOYMENT.md",
  "scripts",
  "tsconfig.json",
  "vite.config.ts"
)

$frontendExcludes = @(
  "node_modules/*",
  "dist/*",
  "deploy/*",
  "*.log",
  ".env",
  ".env.development"
)

Copy-MatchedFiles -SourceRoot $repoRoot -TargetRoot $frontendStage -IncludePatterns $frontendIncludes -ExcludeSegments $frontendExcludes

$hostingerFrontendEnv = Join-Path $repoRoot "deploy\hostinger\frontend.env"
if (Test-Path $hostingerFrontendEnv) {
  Copy-Item -LiteralPath $hostingerFrontendEnv -Destination (Join-Path $frontendStage ".env.production.example") -Force
}

$backendRoot = Join-Path $repoRoot "backend\nodejs"

$backendIncludes = @(
  "src",
  "scripts",
  "nodemon.json",
  "package-lock.json",
  "package.json",
  "schema.sql"
)

$backendExcludes = @(
  "node_modules/*",
  "uploads/*",
  "*.log",
  ".env"
)

Copy-MatchedFiles -SourceRoot $backendRoot -TargetRoot $backendStage -IncludePatterns $backendIncludes -ExcludeSegments $backendExcludes

$hostingerBackendEnvExample = Join-Path $repoRoot "deploy\hostinger\backend.env.example"
$hostingerBackendEnv = Join-Path $repoRoot "deploy\hostinger\backend.env"
if (Test-Path $hostingerBackendEnv) {
  Copy-Item -LiteralPath $hostingerBackendEnv -Destination (Join-Path $backendStage ".env.example") -Force
}
elseif (Test-Path $hostingerBackendEnvExample) {
  Copy-Item -LiteralPath $hostingerBackendEnvExample -Destination (Join-Path $backendStage ".env.example") -Force
}

$distRoot = Join-Path $repoRoot "dist"
if (Test-Path $distRoot) {
  Get-ChildItem -LiteralPath $distRoot -Force | ForEach-Object {
    Copy-Item -LiteralPath $_.FullName -Destination $frontendDistStage -Recurse -Force
  }
}

$frontendZip = Join-Path $outputRoot "frontend-source.zip"
$backendZip = Join-Path $outputRoot "backend-source.zip"
$frontendDistZip = Join-Path $outputRoot "frontend-dist.zip"

Compress-Archive -Path (Join-Path $frontendStage "*") -DestinationPath $frontendZip -CompressionLevel Optimal
Compress-Archive -Path (Join-Path $backendStage "*") -DestinationPath $backendZip -CompressionLevel Optimal
Compress-Archive -Path (Join-Path $frontendDistStage "*") -DestinationPath $frontendDistZip -CompressionLevel Optimal

Remove-Item -LiteralPath $stageRoot -Recurse -Force

Write-Host "Created:"
Write-Host " - $frontendZip"
Write-Host " - $backendZip"
Write-Host " - $frontendDistZip"
