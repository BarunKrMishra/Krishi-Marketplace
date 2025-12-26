# PowerShell Setup Script for Krishi Marketplace
# Run this script to set up the project

Write-Host "🚀 Setting up Krishi Marketplace Platform..." -ForegroundColor Green

# Check Node.js
Write-Host "`n📦 Checking Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Node.js not found. Please install Node.js 18+ from https://nodejs.org" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green

# Check Docker (optional)
Write-Host "`n🐳 Checking Docker..." -ForegroundColor Yellow
docker --version | Out-Null
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Docker is available" -ForegroundColor Green
    $useDocker = Read-Host "Use Docker for database? (y/n)"
} else {
    Write-Host "⚠️  Docker not found. Will use manual setup" -ForegroundColor Yellow
    $useDocker = "n"
}

# Install dependencies
Write-Host "`n📥 Installing dependencies..." -ForegroundColor Yellow
Write-Host "Installing root dependencies..." -ForegroundColor Cyan
npm install

Write-Host "Installing backend dependencies..." -ForegroundColor Cyan
cd backend
python3 -m pip install 2>$null
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Backend dependencies installation failed" -ForegroundColor Red
    exit 1
}

Write-Host "Installing frontend dependencies..." -ForegroundColor Cyan
cd ../frontend
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Frontend dependencies installation failed" -ForegroundColor Red
    exit 1
}
cd ..

# Create .env files
Write-Host "`n⚙️  Setting up environment variables..." -ForegroundColor Yellow

if (-not (Test-Path "backend\.env")) {
    Copy-Item "backend\.env.example" "backend\.env"
    Write-Host "✅ Created backend/.env" -ForegroundColor Green
} else {
    Write-Host "⚠️  backend/.env already exists" -ForegroundColor Yellow
}

if (-not (Test-Path "frontend\.env")) {
    Copy-Item "frontend\.env.example" "frontend\.env"
    Write-Host "✅ Created frontend/.env" -ForegroundColor Green
} else {
    Write-Host "⚠️  frontend/.env already exists" -ForegroundColor Yellow
}

# Start Docker services if requested
if ($useDocker -eq "y" -or $useDocker -eq "Y") {
    Write-Host "`n🐳 Starting Docker services..." -ForegroundColor Yellow
    docker-compose up -d postgres redis
    Write-Host "✅ Docker services started" -ForegroundColor Green
    Write-Host "⏳ Waiting for database to be ready..." -ForegroundColor Yellow
    Start-Sleep -Seconds 10
}

# Create uploads directory
Write-Host "`n📁 Creating uploads directory..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "backend\uploads" | Out-Null
New-Item -ItemType Directory -Force -Path "backend\logs" | Out-Null
Write-Host "✅ Directories created" -ForegroundColor Green

Write-Host "`n✅ Setup complete!" -ForegroundColor Green
Write-Host "`n📝 Next steps:" -ForegroundColor Cyan
Write-Host "1. Start database (if not using Docker):" -ForegroundColor White
Write-Host "   - Start PostgreSQL" -ForegroundColor Gray
Write-Host "   - Run: psql -U krishi_user -d krishi_db -f backend/database/init.sql" -ForegroundColor Gray
Write-Host "`n2. Start backend:" -ForegroundColor White
Write-Host "   cd backend" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host "`n3. Start frontend (in new terminal):" -ForegroundColor White
Write-Host "   cd frontend" -ForegroundColor Gray
Write-Host "   npm start" -ForegroundColor Gray
Write-Host "`n4. Access application:" -ForegroundColor White
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor Gray
Write-Host "   Backend: http://localhost:5000" -ForegroundColor Gray

