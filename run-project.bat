@echo off
echo ========================================
echo MERN Products - Starting Project
echo ========================================
echo.

echo [1/2] Starting Backend Server...
start "MERN Backend" cmd /k "cd /d %~dp0backend && npm run dev"
timeout /t 3 /nobreak >nul

echo [2/2] Starting Frontend Server...
start "MERN Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"
timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo ✅ SERVERS STARTED!
echo ========================================
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo.
echo ⚠️  IMPORTANT: Update backend\.env with MongoDB credentials!
echo.
echo Two command windows opened - keep them open!
echo.
pause

