# Quick Start: Blockchain Anti-Counterfeit System

## Prerequisites
- Node.js 18+
- MongoDB running locally or Atlas connection string
- Git

## Start in 3 steps:

### 1. Install all dependencies
npm install --prefix client
npm install --prefix server
npm install --prefix smart-contract

### 2. Start Backend & Frontend
## Terminal 1 - Backend
cd server
npm run dev

## Terminal 2 - Frontend
cd client
npm run dev

### 3. Test Smart Contract
cd smart-contract
npm test

## URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:4000
- Backend Health Check: http://localhost:4000

## Environment Setup
- Configure server/.env with MongoDB URI
- Deploy smart contract and add CONTRACT_ADDRESS to server/.env
- Add MetaMask wallet to client (browser extension)

## Verify Installation
- Smart contract tests: ✅ All 3 tests passing
- Client dependencies: ✅ Installed with Vite & React
- Server dependencies: ✅ Installed with Express & MongoDB
