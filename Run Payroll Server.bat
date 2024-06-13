@echo off
REM Save the current directory path
set CURRENT_DIR=%~dp0

REM Change to the directory of your Node.js application
cd /d %CURRENT_DIR%

REM Start the Node.js server
echo Starting Node.js server...
npm run server