@echo off
echo =============================
echo   BuffAI Setup - Windows
echo =============================
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [X] Node.js nao encontrado. Instale Node.js 18+
    exit /b 1
)

REM Check Python
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [X] Python nao encontrado. Instale Python 3.11+
    exit /b 1
)

echo [OK] Ferramentas necessarias encontradas
echo.

REM Setup Frontend
echo [*] Configurando Frontend...
cd frontend
if not exist ".env.local" (
    copy ..\.env.example .env.local
    echo [!] Arquivo .env.local criado. Configure suas variaveis de ambiente.
)
call npm install
echo [OK] Frontend configurado
echo.

REM Setup Backend
echo [*] Configurando Backend...
cd ..\backend
if not exist ".env" (
    copy .env.example .env
    echo [!] Arquivo .env criado. Configure suas variaveis de ambiente.
)

REM Create virtual environment
python -m venv venv
call venv\Scripts\activate.bat
pip install -r requirements.txt
echo [OK] Backend configurado
echo.

cd ..

echo.
echo ================================
echo   Setup completo!
echo ================================
echo.
echo Proximos passos:
echo 1. Configure as variaveis de ambiente:
echo    - frontend\.env.local
echo    - backend\.env
echo.
echo 2. Configure o Supabase (veja docs\SETUP.md)
echo.
echo 3. Inicie o projeto:
echo    - Execute: scripts\start.bat
echo.
echo Documentacao completa em docs\SETUP.md
echo.
pause
