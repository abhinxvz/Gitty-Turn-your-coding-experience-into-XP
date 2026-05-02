#!/bin/bash

echo "🎮 Gitty Session Tracking Setup"
echo "================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the backend/api directory"
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

echo ""
echo "🗄️  Setting up database..."

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  Warning: .env file not found"
    echo "Please create a .env file with your DATABASE_URL"
    echo ""
    echo "Example:"
    echo "DATABASE_URL=\"postgresql://user:password@localhost:5432/gitty\""
    echo "JWT_SECRET=\"your-secret-key\""
    echo "PORT=3001"
    exit 1
fi

echo "🔄 Generating Prisma client..."
npx prisma generate

echo ""
echo "🚀 Running database migrations..."
npx prisma db push

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Start the API server: npm run dev"
echo "2. Build the VS Code extension: cd ../extension && npm run compile"
echo "3. Start the frontend: cd ../../frontend && npm run dev"
echo ""
echo "📚 See SESSION_TRACKING.md for detailed documentation"
