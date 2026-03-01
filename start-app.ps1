# Start the Vite dev server in the background
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm run dev:server" -WindowStyle Hidden

# Wait for server to be ready
Write-Host "Starting EDITH application..."
Start-Sleep -Seconds 3

# Open in Edge app mode with full screen
Start-Process msedge -ArgumentList "--app=http://localhost:8080","--start-fullscreen","--disable-features=TranslateUI","--no-first-run"

Write-Host "EDITH is running in full screen. Press F11 to exit full screen. Close this window to stop the server."
