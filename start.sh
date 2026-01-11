#!/bin/bash

echo "======================================"
echo "Initializing Ensolvers Challenge App"
echo "======================================"

echo "--> Setting up Backend (FastAPI)..."
cd backend
if [ ! -d "venv" ]; then
    echo "    Creating Python virtual environment..."
    python3 -m venv venv
fi

echo "    Activating virtual environment..."
source venv/bin/activate

echo "    Installing dependencies..."
pip install -r requirements.txt

cd ..

echo "--> Setting up Frontend (React)..."
cd frontend
if [ ! -d "node_modules" ]; then
    echo "    Installing Node modules (this may take a while)..."
    npm install
fi
cd ..

echo "=========================================="
echo "Setup complete!"
echo "Starting Backend on port 8000..."
echo "Starting Frontend on port 5173..."
echo "=========================================="

(cd backend && source venv/bin/activate && uvicorn app.main:app --reload --port 8000) & 
(cd frontend && npm run dev) &

wait