@echo off
setlocal
cd /d "%~dp0"
title Fruit Typing Game Server

echo.
echo ==========================================
echo   Fruit Typing Game - Starting Server
echo ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo ERROR: Node.js was not found.
    echo Please install Node.js and try again.
    echo.
    pause
    exit /b 1
)

if not exist "node_modules\express" (
    echo Installing required server packages...
    call npm install
    if errorlevel 1 (
        echo.
        echo ERROR: npm install failed.
        pause
        exit /b 1
    )
)

set PORT=3001

echo.
echo Server starting at http://127.0.0.1:%PORT%
echo Keep this window open while playing.
echo.
start "" "http://127.0.0.1:%PORT%"
node server.js

echo.
echo Server stopped.
pause
