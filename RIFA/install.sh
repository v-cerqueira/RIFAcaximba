#!/bin/bash

echo "========================================"
echo "   INSTALADOR RIFA BANDA DO CAXIMBA"
echo "========================================"
echo

echo "Instalando dependencias do Frontend..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "Erro ao instalar dependencias do frontend!"
    exit 1
fi
echo "Frontend instalado com sucesso!"
echo

echo "Instalando dependencias do Backend..."
cd ../backend
npm install
if [ $? -ne 0 ]; then
    echo "Erro ao instalar dependencias do backend!"
    exit 1
fi
echo "Backend instalado com sucesso!"
echo

echo "========================================"
echo "   INSTALACAO CONCLUIDA COM SUCESSO!"
echo "========================================"
echo
echo "Para iniciar o projeto:"
echo "1. Configure as variaveis de ambiente"
echo "2. Inicie o backend: cd backend && npm run start:dev"
echo "3. Inicie o frontend: cd frontend && npm run dev"
echo
