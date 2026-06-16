[CmdletBinding()]
param(
  [int]$StartPort = 3000,
  [int]$MaxPortAttempts = 80,
  [int]$SmokeTimeoutSeconds = 90,
  [switch]$NoBrowser,
  [switch]$NoWorker,
  [switch]$StopAfterSmoke
)

$ErrorActionPreference = "Stop"

function Write-Step {
  param([string]$Message)
  Write-Host ""
  Write-Host "==> $Message" -ForegroundColor Cyan
}

function Quote-PS {
  param([string]$Value)
  return "'" + $Value.Replace("'", "''") + "'"
}

function Test-PortAvailable {
  param([int]$Port)
  $listener = $null
  try {
    $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
    $listener.Start()
    return $true
  } catch {
    return $false
  } finally {
    if ($listener) {
      $listener.Stop()
    }
  }
}

function Get-OpenPort {
  param(
    [int]$FirstPort,
    [int]$Attempts
  )

  for ($offset = 0; $offset -lt $Attempts; $offset++) {
    $candidate = $FirstPort + $offset
    if (Test-PortAvailable -Port $candidate) {
      return $candidate
    }
    Write-Host "Port $candidate is busy, trying $($candidate + 1)..."
  }

  throw "No available port found from $FirstPort to $($FirstPort + $Attempts - 1)."
}

function Wait-ForHttpOk {
  param(
    [string]$Url,
    [int]$TimeoutSeconds
  )

  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
  while ((Get-Date) -lt $deadline) {
    try {
      $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 5
      if ($response.StatusCode -eq 200) {
        return $true
      }
    } catch {
      Start-Sleep -Seconds 1
    }
  }

  return $false
}

function Get-NodeActivationCommand {
  param([string]$Root)

  $localHelper = Join-Path $Root ".tools\use-node22.ps1"
  $archiveHelper = "F:\prosjekter(MAIN)\Artist_Web_World\.tools\use-node22.ps1"

  if (Test-Path -LiteralPath $localHelper) {
    return ". $(Quote-PS $localHelper);"
  }

  $nodeVersion = $null
  try {
    $nodeVersion = (& node -v 2>$null)
  } catch {
    $nodeVersion = $null
  }

  if ($nodeVersion -and $nodeVersion -like "v22.*") {
    return ""
  }

  if (Test-Path -LiteralPath $archiveHelper) {
    return ". $(Quote-PS $archiveHelper);"
  }

  return ""
}

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$webDir = Join-Path $root "apps\web"
$packageJson = Join-Path $root "package.json"
$nextCmd = Join-Path $root "node_modules\.bin\next.cmd"
$nextPackage = Join-Path $root "node_modules\next\package.json"
$npmCmd = "npm.cmd"

Write-Step "Starting Artist Web World"
Write-Host "Project folder: $root"

if (-not (Test-Path -LiteralPath $packageJson)) {
  throw "package.json was not found. Keep this launcher in the Artist Web World repo root."
}

$nodeActivation = Get-NodeActivationCommand -Root $root

if ($nodeActivation) {
  Invoke-Expression $nodeActivation
}

try {
  Write-Host "Node: $(& node -v)"
  Write-Host "npm:  $(& npm -v)"
} catch {
  throw "Node/npm was not found. Install Node.js 22 or restore the repo-local Node helper."
}

if (-not (Test-Path -LiteralPath $nextPackage)) {
  Write-Step "Dependencies missing; running npm install once"
  Push-Location $root
  try {
    & $npmCmd install --no-audit --no-fund
  } finally {
    Pop-Location
  }

  if (-not (Test-Path -LiteralPath $nextPackage)) {
    throw "npm install finished, but node_modules\next\package.json is still missing."
  }
}

if (-not (Test-Path -LiteralPath $nextCmd)) {
  throw "Next launcher was not found at $nextCmd."
}

$port = Get-OpenPort -FirstPort $StartPort -Attempts $MaxPortAttempts
$baseUrl = "http://localhost:$port"
$publicUrl = "$baseUrl/"
$adminUrl = "$baseUrl/admin"

Write-Step "Using port $port"
Write-Host "Public profile: $publicUrl"
Write-Host "Admin panel:    $adminUrl"

$quotedRoot = Quote-PS $root
$quotedWebDir = Quote-PS $webDir
$quotedNextCmd = Quote-PS $nextCmd
$webCommand = "cd $quotedWebDir; $nodeActivation & $quotedNextCmd dev --hostname 127.0.0.1 --port $port"

$webArgs = if ($StopAfterSmoke) {
  @("-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", $webCommand)
} else {
  @("-NoExit", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", $webCommand)
}

$webWindowStyle = if ($StopAfterSmoke) { "Hidden" } else { "Normal" }
$webProcess = Start-Process -FilePath "powershell.exe" -ArgumentList $webArgs -WorkingDirectory $webDir -WindowStyle $webWindowStyle -PassThru

if (-not $NoWorker) {
  $workerCommand = "cd $quotedRoot; $nodeActivation & npm run worker:dev"
  Start-Process -FilePath "powershell.exe" -ArgumentList @("-NoExit", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", $workerCommand) -WorkingDirectory $root -WindowStyle Normal | Out-Null
}

Write-Step "Waiting for the web app"
if (-not (Wait-ForHttpOk -Url $publicUrl -TimeoutSeconds $SmokeTimeoutSeconds)) {
  if ($webProcess -and -not $webProcess.HasExited) {
    Stop-Process -Id $webProcess.Id -Force -ErrorAction SilentlyContinue
  }
  throw "The web app did not answer at $publicUrl within $SmokeTimeoutSeconds seconds."
}

if (-not (Wait-ForHttpOk -Url $adminUrl -TimeoutSeconds 30)) {
  if ($webProcess -and -not $webProcess.HasExited) {
    Stop-Process -Id $webProcess.Id -Force -ErrorAction SilentlyContinue
  }
  throw "The admin panel did not answer at $adminUrl."
}

Write-Host "Public profile is ready: $publicUrl" -ForegroundColor Green
Write-Host "Admin panel is ready:    $adminUrl" -ForegroundColor Green

if (-not $NoBrowser) {
  Write-Step "Opening browser tabs"
  Start-Process $publicUrl
  Start-Process $adminUrl
}

if ($StopAfterSmoke) {
  Write-Step "Stopping test server"
  if ($webProcess -and -not $webProcess.HasExited) {
    Stop-Process -Id $webProcess.Id -Force -ErrorAction SilentlyContinue
  }

  Get-CimInstance Win32_Process -Filter "name = 'node.exe'" |
    Where-Object { $_.CommandLine -like "*C:\aww-run*" -and $_.CommandLine -like "*--port $port*" } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
} else {
  Write-Host ""
  Write-Host "Keep the Artist Web World web window open while using the app."
  Write-Host "Close that window to stop the frontend/admin server."
}
