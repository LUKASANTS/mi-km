@echo off
setlocal
cd /d "C:\Users\lucas\Documents\MI-KM"

del /q status.txt 2>nul
del /q setup.log 2>nul

echo === SETUP START %date% %time% === > setup.log

if not exist public mkdir public

copy /Y "C:\Users\lucas\AppData\Roaming\Claude\local-agent-mode-sessions\dcf8bf48-8730-4447-9c2b-5f5229fd2023\8102a9bf-c752-4a88-a235-5299e9a5f313\agent\local_ditto_8102a9bf-c752-4a88-a235-5299e9a5f313\uploads\b1ea43bb-IMG_1445.jpeg" "public\logo.jpeg" >> setup.log 2>&1
if errorlevel 1 (
  echo === COPY LOGO FAILED === >> setup.log
  echo FAIL_COPY > status.txt
  exit /b 1
)
echo === COPY LOGO DONE === >> setup.log

echo === NODE VERSION === >> setup.log
call node --version >> setup.log 2>&1
call npm --version >> setup.log 2>&1

echo === NPM INSTALL START === >> setup.log
call npm install --no-audit --no-fund >> setup.log 2>&1
if errorlevel 1 (
  echo === NPM INSTALL FAILED === >> setup.log
  echo FAIL_INSTALL > status.txt
  exit /b 1
)
echo === NPM INSTALL DONE === >> setup.log

echo === NPM BUILD START === >> setup.log
call npm run build >> setup.log 2>&1
if errorlevel 1 (
  echo === NPM BUILD FAILED === >> setup.log
  echo FAIL_BUILD > status.txt
  exit /b 1
)
echo === NPM BUILD DONE === >> setup.log

echo === GIT INIT START === >> setup.log
call git init >> setup.log 2>&1
call git add . >> setup.log 2>&1
call git -c user.email="setup@mikm.local" -c user.name="MI-KM Setup" commit -m "chore: initial MI-KM prototype (home + ministerios)" >> setup.log 2>&1
echo === GIT INIT DONE === >> setup.log

echo === SETUP DONE %date% %time% === >> setup.log
echo SUCCESS > status.txt
exit /b 0
