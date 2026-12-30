@echo off
cd /d "%~dp0"
where npm.cmd >nul 2>&1
if errorlevel 1 (
 echo Install Node.js LTS including npm, then reopen this launcher.
 pause
 exit /b 1
)
if not exist node_modules\pdfjs-dist\legacy\build\pdf.mjs (
 call npm.cmd install
 if errorlevel 1 (
  pause
  exit /b 1
 )
)
node import.mjs
if errorlevel 1 (
 echo Some chapters were unavailable. Review the messages above. The app can still open.
 pause
)
call Start-MedLearn.cmd
