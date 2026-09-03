#!/bin/bash

# Contix Website Server Starter
# This script starts the Python HTTP server for the static site

PORT=8000

# Kill any existing process on port 8000
lsof -ti:$PORT 2>/dev/null | xargs kill -9 2>/dev/null

# Start the server
echo "🚀 Starting Contix static website server on http://localhost:$PORT"
echo "📂 Serving directory: $(pwd)"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

python3 -m http.server $PORT

