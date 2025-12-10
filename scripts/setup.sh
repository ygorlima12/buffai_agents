#!/bin/bash

echo "🚀 BuffAI Setup Script"
echo "======================"
echo ""

# Check if required tools are installed
command -v node >/dev/null 2>&1 || { echo "❌ Node.js não encontrado. Por favor, instale Node.js 18+"; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo "❌ Python3 não encontrado. Por favor, instale Python 3.11+"; exit 1; }

echo "✅ Ferramentas necessárias encontradas"
echo ""

# Setup frontend
echo "📦 Configurando Frontend..."
cd frontend
if [ ! -f ".env.local" ]; then
    cp ../.env.example .env.local
    echo "⚠️  Arquivo .env.local criado. Por favor, configure suas variáveis de ambiente."
fi
npm install
echo "✅ Frontend configurado"
echo ""

# Setup backend
echo "📦 Configurando Backend..."
cd ../backend
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "⚠️  Arquivo .env criado. Por favor, configure suas variáveis de ambiente."
fi

# Create virtual environment
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
echo "✅ Backend configurado"
echo ""

cd ..

echo "✨ Setup completo!"
echo ""
echo "Próximos passos:"
echo "1. Configure as variáveis de ambiente em frontend/.env.local e backend/.env"
echo "2. Configure o Supabase (veja docs/SETUP.md)"
echo "3. Inicie o frontend: cd frontend && npm run dev"
echo "4. Inicie o backend: cd backend && source venv/bin/activate && python -m app.main"
echo ""
echo "📚 Documentação completa em docs/SETUP.md"
