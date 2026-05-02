#!/bin/bash

echo "🎮 Setting up Gitty Battle System..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npm run prisma:generate

# Push schema changes
echo "🗄️  Updating database schema..."
npm run prisma:push

echo "✅ Battle system setup complete!"
echo ""
echo "📚 Check BATTLE_API.md for API documentation"
echo "🚀 Run 'npm run dev' to start the server"
