@echo off
echo.
echo ========================================
echo    CodeArena Platform Server
echo ========================================
echo.
echo Starting server on port 8080...
echo.
echo The platform will be available at:
echo https://codearena.vercel.app
echo.
echo Press Ctrl+C to stop the server
echo.

python -m http.server 8080

pause
