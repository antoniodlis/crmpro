@echo off
echo ====================================================
echo Iniciando DataFishing CRM (Node.js Backend & UI)...
echo ====================================================
cd /d "%~dp0backend"
start "" "http://localhost:3000"
node src/server.mjs
pause
