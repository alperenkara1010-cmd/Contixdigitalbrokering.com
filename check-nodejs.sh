#!/bin/bash

echo "🔍 Node.js ve npm Kontrol Ediliyor..."
echo ""

# Node.js kontrolü
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js bulundu: $NODE_VERSION"
else
    echo "❌ Node.js bulunamadı!"
    echo ""
    echo "Node.js yüklemek için:"
    echo "1. Homebrew ile: brew install node"
    echo "2. Veya https://nodejs.org/ adresinden indirin"
    exit 1
fi

# npm kontrolü
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm bulundu: $NPM_VERSION"
else
    echo "❌ npm bulunamadı!"
    exit 1
fi

echo ""
echo "✅ Her şey hazır! Servisleri başlatabilirsiniz:"
echo "   ./start-all.sh"

