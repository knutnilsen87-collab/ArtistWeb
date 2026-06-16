$ErrorActionPreference = "Stop"
Set-Location -LiteralPath "C:\aww-run"

if (Test-Path -LiteralPath "C:\aww-run\.tools\use-node22.ps1") {
    . "C:\aww-run\.tools\use-node22.ps1"
}

Write-Host "Starting Artist Web World on port 3001 from C:\aww-run"
Write-Host "Admin: http://127.0.0.1:3001/admin"
Write-Host "Public: http://127.0.0.1:3001/"
Write-Host ""

npm --workspace apps/web run dev -- --port 3001
