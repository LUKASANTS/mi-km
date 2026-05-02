@echo off
cd /d "C:\Users\lucas\Documents\MI-KM"

del /q carousel-status.txt 2>nul
del /q carousel.log 2>nul

echo === %date% %time% === > carousel.log

echo === NPM INSTALL EMBLA === >> carousel.log
call npm install embla-carousel-react@^8 embla-carousel-autoplay@^8 --no-audit --no-fund >> carousel.log 2>&1
if errorlevel 1 (
  echo === INSTALL FAILED === >> carousel.log
  echo FAIL_INSTALL > carousel-status.txt
  exit /b 1
)
echo === INSTALL DONE === >> carousel.log

echo === NPM BUILD === >> carousel.log
call npm run build >> carousel.log 2>&1
if errorlevel 1 (
  echo === BUILD FAILED === >> carousel.log
  echo FAIL_BUILD > carousel-status.txt
  exit /b 1
)
echo === BUILD DONE === >> carousel.log

echo === GIT COMMIT === >> carousel.log
call git add . >> carousel.log 2>&1
call git -c user.email="setup@mikm.local" -c user.name="MI-KM Setup" commit -m "feat(home): add events-of-the-week carousel (embla)" >> carousel.log 2>&1
echo === GIT DONE === >> carousel.log

echo SUCCESS > carousel-status.txt
exit /b 0
