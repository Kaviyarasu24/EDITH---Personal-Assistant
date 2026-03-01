# Start EDITH Complete System (Frontend + Backend)

Write-Host @"
EDITH System Initialization
Even Dead, I'm The Hero
"@ -ForegroundColor Cyan

# Start Backend Server
Write-Host "`n[1/2] Starting Backend Server..." -ForegroundColor Yellow
$backendJob = Start-Job -ScriptBlock {
    Set-Location $using:PSScriptRoot
    & ".\start-backend.ps1"
}

# Wait for backend to initialize
Write-Host "Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start Frontend Dev Server
Write-Host "`n[2/2] Starting Frontend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd `"$PSScriptRoot`"; npm run dev" -WindowStyle Normal

Write-Host "`nEDITH System Started Successfully!" -ForegroundColor Green
Write-Host "- Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "- Backend API: http://localhost:8000" -ForegroundColor Cyan
Write-Host "`nPress any key to open the application..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# Open in browser
Start-Process "http://localhost:5173"

Write-Host "EDITH is running. Close this window to stop both servers." -ForegroundColor Green
Write-Host "Press Ctrl+C to stop..." -ForegroundColor Yellow

# Keep script running
try {
    while ($true) {
        Start-Sleep -Seconds 1
    }
} finally {
    Write-Host "`nShutting down EDITH system..." -ForegroundColor Red
    Stop-Job -Job $backendJob -ErrorAction SilentlyContinue
    Remove-Job -Job $backendJob -ErrorAction SilentlyContinue
}
