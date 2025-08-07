@echo off
title Ethical Consumer Bot - Complete Setup
color 0A

echo.
echo ========================================
echo    ETHICAL CONSUMER BOT SETUP
echo ========================================
echo.
echo This will start both backend and frontend
echo.
echo Backend: http://localhost:8002
echo Frontend: http://localhost:3000
echo.
echo Press any key to start...
pause >nul

echo.
echo Starting Backend Server...
echo.
cd /d "%~dp0\api_project"
call ..\venv\Scripts\activate.bat
start "Backend Server" cmd /k "python server.py"

echo.
echo Backend started! Now starting Frontend...
echo.
timeout /t 3 /nobreak >nul

cd /d "%~dp0\api_frontend"
start "Frontend Server" cmd /k "npm run dev"

echo.
echo ========================================
echo    BOTH SERVERS STARTED!
echo ========================================
echo.
echo Backend: http://localhost:8002
echo Frontend: http://localhost:3000
echo.
echo Open your browser and go to:
echo http://localhost:3000
echo.
echo Press any key to close this window...
pause >nul 