@echo off
cd /d "C:\Users\lucas\Documents\MI-KM"

del /q dev.log 2>nul
del /q dev-status.txt 2>nul
del /q ipconfig.txt 2>nul
del /q firewall.log 2>nul

echo === STOP OLD === > dev-status.txt
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
  taskkill /F /PID %%a >> dev-status.txt 2>&1
)

echo === IPCONFIG === >> dev-status.txt
ipconfig > ipconfig.txt 2>&1

echo === FIREWALL === >> dev-status.txt
netsh advfirewall firewall show rule name="MI-KM dev (3000)" >> firewall.log 2>&1
if errorlevel 1 (
  netsh advfirewall firewall add rule name="MI-KM dev (3000)" dir=in action=allow protocol=TCP localport=3000 >> firewall.log 2>&1
)

echo === STARTING DEV ON 0.0.0.0:3000 === >> dev-status.txt
start "MI-KM dev server" /MIN cmd /c "npx next dev -H 0.0.0.0 > dev.log 2>&1"
echo STARTED >> dev-status.txt
exit /b 0
