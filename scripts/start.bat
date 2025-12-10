@echo off
echo =============================
echo   Iniciando BuffAI...
echo =============================
echo.

REM Start Backend
echo [*] Iniciando Backend...
cd backend
start "BuffAI Backend" cmd /k "venv\Scripts\activate.bat && python -m app.main"
echo [OK] Backend rodando em: http://localhost:8000
timeout /t 3 /nobreak >nul
cd ..

REM Start Frontend
echo [*] Iniciando Frontend...
cd frontend
start "BuffAI Frontend" cmd /k "npm run dev"
echo [OK] Frontend rodando em: http://localhost:3000
cd ..

echo.
echo ================================
echo   BuffAI esta rodando!
echo ================================
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo.
echo Pressione qualquer tecla para abrir o navegador...
pause >nul

start http://localhost:3000

echo.
echo Para parar os servicos, feche as janelas do terminal que foram abertas.
echo.
pause
