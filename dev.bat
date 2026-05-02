@echo off
cd /d "C:\Users\lucas\Documents\MI-KM"
del /q dev.log 2>nul
del /q dev-status.txt 2>nul
start "MI-KM dev server" /MIN cmd /c "npm run dev > dev.log 2>&1"
echo STARTED > dev-status.txt
exit /b 0
