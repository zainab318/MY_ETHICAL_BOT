@echo off
title Ethical Consumer Bot Server
color 0A

echo.
echo ========================================
echo    ETHICAL CONSUMER BOT SERVER
echo ========================================
echo.
echo Starting server on port 8002...
echo Frontend should be on: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

cd /d "%~dp0"

echo Activating virtual environment...
call ..\venv\Scripts\activate.bat

echo Starting server...
python server.py

echo.
echo Server stopped. Press any key to exit...
pause >nul 