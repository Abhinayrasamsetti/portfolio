<#
.SYNOPSIS
Builds and verifies the portfolio locally without deploying or contacting Gemini.
.DESCRIPTION
Default: unit tests, isolated offline/mock-proxy builds, Chromium UI tests.
The first browser run may download a pinned Playwright tool/browser into a
temporary directory. Repository package.json and lockfile are not changed.
To make ONE explicit real Gemini health request, supply -LiveGeminiEndpoint.
#>
[CmdletBinding()]
param(
    [switch]$SkipBrowser,
    [switch]$SkipDependencyInstall,
    [string]$PlaywrightModule = "",
    [string]$BrowserExecutable = "",
    [string]$ReportPath = "",
    [string]$LiveGeminiEndpoint = "",
    [string]$LiveGeminiOrigin = "https://abhinayrasamsetti.github.io"
)
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$PlaywrightVersion = "1.62.1"

function Assert-NativeSuccess([string]$Step) {
    if ($LASTEXITCODE -ne 0) { throw "$Step failed (exit $LASTEXITCODE)." }
}

Push-Location -LiteralPath $Root
try {
    $Node = (Get-Command node -ErrorAction Stop).Source
    $NpmCommand = if ($env:OS -eq "Windows_NT") { "npm.cmd" } else { "npm" }
    $Npm = (Get-Command $NpmCommand -ErrorAction Stop).Source
    $NodeMajor = & $Node -p "Number(process.versions.node.split('.')[0])"
    if ([int]$NodeMajor -lt 22) { throw "Node.js 22+ is required." }
    if (-not (Test-Path -LiteralPath (Join-Path $Root "node_modules/vite/bin/vite.js"))) {
        if ($SkipDependencyInstall) { throw "Project dependencies are missing. Run npm ci or omit -SkipDependencyInstall." }
        Write-Host "Installing the existing locked portfolio dependencies..." -ForegroundColor Cyan
        & $Npm ci
        Assert-NativeSuccess "npm ci"
    }
    if (-not $SkipBrowser) {
        if (-not $PlaywrightModule) {
            $ToolRoot = Join-Path ([System.IO.Path]::GetTempPath()) "AbhinayPortfolioQA-playwright-$PlaywrightVersion"
            $PlaywrightModule = Join-Path $ToolRoot "node_modules/playwright/index.js"
            if (-not (Test-Path -LiteralPath $PlaywrightModule)) {
                New-Item -ItemType Directory -Path $ToolRoot -Force | Out-Null
                Write-Host "Installing isolated QA tool (not a portfolio dependency)..." -ForegroundColor Cyan
                & $Npm install --prefix $ToolRoot --no-save --no-package-lock --ignore-scripts "playwright@$PlaywrightVersion"
                Assert-NativeSuccess "Playwright tool install"
            }
        } else {
            $PlaywrightModule = (Resolve-Path -LiteralPath $PlaywrightModule).Path
        }
        if (-not $BrowserExecutable) {
            $Cli = Join-Path (Split-Path -Parent $PlaywrightModule) "cli.js"
            if (-not (Test-Path -LiteralPath $Cli)) { throw "Playwright CLI not found. Supply -BrowserExecutable or use the default QA tool." }
            Write-Host "Ensuring Chromium is available (cached after first download)..." -ForegroundColor Cyan
            & $Node $Cli install chromium
            Assert-NativeSuccess "Chromium installation"
        } else {
            $BrowserExecutable = (Resolve-Path -LiteralPath $BrowserExecutable).Path
        }
    }
    $RunnerArgs = @((Join-Path $Root "tests/portfolio-e2e.mjs"))
    if ($SkipBrowser) { $RunnerArgs += "--skip-browser" }
    if ($PlaywrightModule) { $RunnerArgs += @("--playwright-module", $PlaywrightModule) }
    if ($BrowserExecutable) { $RunnerArgs += @("--browser-executable", $BrowserExecutable) }
    if ($ReportPath) { $RunnerArgs += @("--report", $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($ReportPath)) }
    if ($LiveGeminiEndpoint) {
        Write-Host "Explicit live health check requested: one public question, no retries." -ForegroundColor Yellow
        $RunnerArgs += @("--live-endpoint", $LiveGeminiEndpoint, "--live-origin", $LiveGeminiOrigin)
    }
    & $Node @RunnerArgs
    Assert-NativeSuccess "Portfolio verification"
}
finally { Pop-Location }
