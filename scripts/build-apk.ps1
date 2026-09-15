# Build Android APK via EAS (run from FoodOrderApp folder)
# Fixes: git safe.directory on Windows, requires correct Expo login

$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

# Git "dubious ownership" fix for paths with spaces (Windows)
$env:GIT_CONFIG_COUNT = "1"
$env:GIT_CONFIG_KEY_0 = "safe.directory"
$env:GIT_CONFIG_VALUE_0 = (Resolve-Path ".").Path -replace '\\', '/'

Write-Host ""
Write-Host "Expo account:" -ForegroundColor Cyan
npx eas-cli whoami
Write-Host ""
Write-Host "This app owner must be: aliiii444" -ForegroundColor Yellow
Write-Host "If whoami shows a different user, run: npx eas-cli logout && npx eas-cli login" -ForegroundColor Yellow
Write-Host ""
Write-Host "Starting APK build (preview profile)..." -ForegroundColor Green
npx eas-cli build --profile preview --platform android
