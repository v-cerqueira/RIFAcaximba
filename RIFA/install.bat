@echo off
echo ========================================
echo    INSTALADOR RIFA BANDA DO CAXIMBA
echo ========================================
echo.

echo Instalando dependencias do Frontend...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo Erro ao instalar dependencias do frontend!
    pause
    exit /b 1
)
echo Frontend instalado com sucesso!
echo.

echo Instalando dependencias do Backend...
cd ..\backend
call npm install
if %errorlevel% neq 0 (
    echo Erro ao instalar dependencias do backend!
    pause
    exit /b 1
)
echo Backend instalado com sucesso!
echo.

echo ========================================
echo    INSTALACAO CONCLUIDA COM SUCESSO!
echo ========================================
echo.
echo Para iniciar o projeto:
echo 1. Configure as variaveis de ambiente
echo 2. Inicie o backend: cd backend && npm run start:dev
echo 3. Inicie o frontend: cd frontend && npm run dev
echo.
pause
