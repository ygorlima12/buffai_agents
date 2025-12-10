#!/bin/bash

echo "🚀 Iniciando BuffAI..."
echo ""

# Start backend
echo "▶️  Iniciando Backend..."
cd backend
source venv/bin/activate
python -m app.main &
BACKEND_PID=$!
echo "✅ Backend rodando (PID: $BACKEND_PID)"
cd ..

# Wait for backend to start
sleep 3

# Start frontend
echo "▶️  Iniciando Frontend..."
cd frontend
npm run dev &
FRONTEND_PID=$!
echo "✅ Frontend rodando (PID: $FRONTEND_PID)"
cd ..

echo ""
echo "✨ BuffAI está rodando!"
echo "📱 Frontend: http://localhost:3000"
echo "🔌 Backend: http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "Pressione Ctrl+C para parar todos os serviços"

# Handle shutdown
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT TERM

# Wait for processes
wait
