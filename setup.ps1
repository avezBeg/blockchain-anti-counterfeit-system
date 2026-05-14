# Blockchain Anti-Counterfeit System - Setup Script
# Run this script to install all dependencies

Write-Host "🚀 Installing Blockchain Anti-Counterfeit System" -ForegroundColor Cyan

# Install client dependencies
Write-Host "`n📦 Installing client dependencies..." -ForegroundColor Green
cd client
npm install
cd ..

# Install server dependencies
Write-Host "`n📦 Installing server dependencies..." -ForegroundColor Green
cd server
npm install
cd ..

# Install smart contract dependencies
Write-Host "`n📦 Installing smart contract dependencies..." -ForegroundColor Green
cd smart-contract
npm install
cd ..

# Run tests
Write-Host "`n✅ Running smart contract tests..." -ForegroundColor Green
cd smart-contract
npx hardhat test
cd ..

Write-Host "`n✨ Setup complete!" -ForegroundColor Cyan
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Start backend: cd server && npm run dev" -ForegroundColor White
Write-Host "2. Start frontend: cd client && npm run dev" -ForegroundColor White
Write-Host "3. Frontend ready at: http://localhost:5173" -ForegroundColor White
Write-Host "4. Backend API at: http://localhost:4000" -ForegroundColor White
