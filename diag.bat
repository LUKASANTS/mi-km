@echo off
cd /d "C:\Users\lucas\Documents\MI-KM"
del /q diag.log 2>nul

echo === %date% %time% === > diag.log

echo. >> diag.log
echo === TASKLIST cloudflared === >> diag.log
tasklist /FI "IMAGENAME eq cloudflared.exe" >> diag.log 2>&1

echo. >> diag.log
echo === TASKLIST node === >> diag.log
tasklist /FI "IMAGENAME eq node.exe" >> diag.log 2>&1

echo. >> diag.log
echo === NETSTAT 3000 === >> diag.log
netstat -ano | findstr :3000 >> diag.log 2>&1

echo. >> diag.log
echo === LOCALHOST CHECK === >> diag.log
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing -TimeoutSec 10; Write-Host ('LOCALHOST_STATUS=' + $r.StatusCode + ' LEN=' + $r.RawContentLength) } catch { Write-Host ('LOCALHOST_ERROR=' + $_.Exception.Message) }" >> diag.log 2>&1

echo. >> diag.log
echo === PUBLIC URL CHECK === >> diag.log
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'https://asked-departure-majority-bibliographic.trycloudflare.com' -UseBasicParsing -TimeoutSec 15 -MaximumRedirection 5; Write-Host ('PUBLIC_STATUS=' + $r.StatusCode + ' LEN=' + $r.RawContentLength) } catch { Write-Host ('PUBLIC_ERROR=' + $_.Exception.Message); if ($_.Exception.Response) { Write-Host ('PUBLIC_HTTP=' + [int]$_.Exception.Response.StatusCode) } }" >> diag.log 2>&1

echo. >> diag.log
echo === DONE === >> diag.log
echo DIAG_DONE > diag-status.txt
exit /b 0
