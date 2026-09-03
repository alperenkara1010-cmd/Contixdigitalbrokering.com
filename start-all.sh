#!/bin/bash

# Contix Full Stack Starter
# This script starts all services: Static Site, Backend, and Frontend

echo "🚀 Starting Contix Full Stack..."
echo ""

# Kill existing processes
echo "🧹 Cleaning up existing processes..."
lsof -ti:8000 2>/dev/null | xargs kill -9 2>/dev/null
lsof -ti:3000 2>/dev/null | xargs kill -9 2>/dev/null
lsof -ti:5173 2>/dev/null | xargs kill -9 2>/dev/null
sleep 1

# Start Static Site (Terminal 1)
echo "📄 Starting Static Site on port 8000..."
cd "$(dirname "$0")"
python3 -m http.server 8000 > /dev/null 2>&1 &
STATIC_PID=$!
echo "✅ Static Site started (PID: $STATIC_PID)"
echo "   → http://localhost:8000"
echo ""

# Check if backend dependencies are installed
if [ -d "contix-platform/backend" ]; then
    if [ ! -d "contix-platform/backend/node_modules" ]; then
        echo "📦 Installing backend dependencies..."
        cd contix-platform/backend
        npm install
        cd ../..
    fi
fi

# Check if frontend dependencies are installed
if [ -d "contix-platform/frontend" ]; then
    if [ ! -d "contix-platform/frontend/node_modules" ]; then
        echo "📦 Installing frontend dependencies..."
        cd contix-platform/frontend
        npm install
        cd ../..
    fi
fi

# Start Backend (Terminal 2)
if [ -d "contix-platform/backend" ]; then
    echo "🔧 Starting Backend API on port 3000..."
    cd contix-platform/backend
    npm run dev > /tmp/contix-backend.log 2>&1 &
    BACKEND_PID=$!
    cd ../..
    echo "✅ Backend started (PID: $BACKEND_PID)"
    echo "   → http://localhost:3000"
    echo "   → Logs: tail -f /tmp/contix-backend.log"
    echo ""
fi

# Start Frontend (Terminal 3)
if [ -d "contix-platform/frontend" ]; then
    echo "⚛️  Starting Frontend (React) on port 5173..."
    cd contix-platform/frontend
    npm run dev > /tmp/contix-frontend.log 2>&1 &
    FRONTEND_PID=$!
    cd ../..
    echo "✅ Frontend started (PID: $FRONTEND_PID)"
    echo "   → http://localhost:5173"
    echo "   → Forwarder Directory: http://localhost:5173/forwarders"
    echo "   → Logs: tail -f /tmp/contix-frontend.log"
    echo ""
fi

echo "🎉 All services started!"
echo ""
echo "📌 Access Points:"
echo "   Static Site:        http://localhost:8000"
if [ -n "$BACKEND_PID" ]; then
    echo "   Backend API:        http://localhost:3000"
fi
if [ -n "$FRONTEND_PID" ]; then
    echo "   React App:          http://localhost:5173"
    echo "   Forwarder Directory: http://localhost:5173/forwarders"
fi
echo ""
echo "🛑 To stop all services, run:"
echo "   kill $STATIC_PID $BACKEND_PID $FRONTEND_PID"

# Save PIDs for later
echo "$STATIC_PID $BACKEND_PID $FRONTEND_PID" > /tmp/contix-pids.txt

echo ""
echo "Press Ctrl+C to exit (services will continue running)"
sleep 5

