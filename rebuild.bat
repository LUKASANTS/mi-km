@echo off
cd /d "C:\Users\lucas\Documents\MI-KM"

del /q rebuild-status.txt 2>nul
del /q rebuild.log 2>nul

echo === %date% %time% === > rebuild.log

echo === NPM BUILD === >> rebuild.log
call npm run build >> rebuild.log 2>&1
if errorlevel 1 (
  echo === BUILD FAILED === >> rebuild.log
  echo FAIL_BUILD > rebuild-status.txt
  exit /b 1
)
echo === BUILD DONE === >> rebuild.log

echo === GIT COMMIT === >> rebuild.log
call git add . >> rebuild.log 2>&1
call git -c user.email="setup@mikm.local" -c user.name="MI-KM Setup" commit -m "feat(home): move carousel above the fold, tighten hero copy, feature next-service banner" >> rebuild.log 2>&1
echo === GIT DONE === >> rebuild.log

echo SUCCESS > rebuild-status.txt
exit /b 0
