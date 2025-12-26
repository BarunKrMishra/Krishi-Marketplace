#!/bin/bash
# Setup Script for Krishi Marketplace (Linux/Mac)
# Run: chmod +x setup.sh && ./setup.sh

echo "🚀 Setting up Krishi Marketplace Platform..."

# Check Node.js
echo ""
echo "📦 Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi
echo "✅ Node.js version: $(node --version)"

# Check Docker (optional)
echo ""
echo "🐳 Checking Docker..."
if command -v docker &> /dev/null; then
    echo "✅ Docker is available"
    read -p "Use Docker for database? (y/n): " useDocker
else
    echo "⚠️  Docker not found. Will use manual setup"
    useDocker="n"
fi

# Install dependencies
echo ""
echo "📥 Installing dependencies..."
echo "Installing root dependencies..."
npm install

echo "Installing backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Backend dependencies installation failed"
    exit 1
fi

echo "Installing frontend dependencies..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Frontend dependencies installation failed"
    exit 1
fi
cd ..

# Create .env files
echo ""
echo "⚙️  Setting up environment variables..."

if [ ! -f "backend/.env" ]; then
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env"
else
    echo "⚠️  backend/.env already exists"
fi

if [ ! -f "frontend/.env" ]; then
    cp frontend/.env.example frontend/.env
    echo "✅ Created frontend/.env"
else
    echo "⚠️  frontend/.env already exists"
fi

# Start Docker services if requested
if [ "$useDocker" = "y" ] || [ "$useDocker" = "Y" ]; then
    echo ""
    echo "🐳 Starting Docker services..."
    docker-compose up -d postgres redis
    echo "✅ Docker services started"
    echo "⏳ Waiting for database to be ready..."
    sleep 10
fi

# Create uploads directory
echo ""
echo "📁 Creating uploads directory..."
mkdir -p backend/uploads
mkdir -p backend/logs
echo "✅ Directories created"

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Start database (if not using Docker):"
echo "   - Start PostgreSQL"
echo "   - Run: psql -U krishi_user -d krishi_db -f backend/database/init.sql"
echo ""
echo "2. Start backend:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "3. Start frontend (in new terminal):"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "4. Access application:"
echo "   Frontend: http://localhost:3000"
echo "   Backend: http://localhost:5000"

