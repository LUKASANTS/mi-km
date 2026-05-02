@echo off
cd /d "C:\Users\lucas\Documents\MI-KM"

del /q tunnel.log 2>nul
del /q tunnel-status.txt 2>nul

echo === TUNNEL SETUP %date% %time% === > tunnel-status.txt

if not exist cloudflared.exe (
  echo === DOWNLOADING cloudflared.exe === >> tunnel-status.txt
  powershell -NoProfile -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue'; try { Invoke-WebRequest -Uri 'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe' -OutFile 'cloudflared.exe' -UseBasicParsing } catch { Write-Host $_.Exception.Message; exit 1 }" >> tunnel-status.txt 2>&1
  if errorlevel 1 (
    echo === DOWNLOAD FAILED === >> tunnel-status.txt
    echo FAIL_DOWNLOAD > tunnel-status-final.txt
    exit /b 1
  )
  echo === DOWNLOAD DONE === >> tunnel-status.txt
) else (
  echo === cloudflared.exe already present === >> tunnel-status.txt
)

dir cloudflared.exe >> tunnel-status.txt

echo === STARTING TUNNEL === >> tunnel-status.txt
start "MI-KM cloudflared tunnel" /MIN cmd /c "cloudflared.exe tunnel --no-autoupdate --url http://localhost:3000 > tunnel.log 2>&1"

echo TUNNEL_LAUNCHED > tunnel-status-final.txt
exit /b 0
