# Deployment Guide

## 1. Prerequisites

- Node.js 18+
- npm or yarn
- Git
- MongoDB Atlas or local MongoDB instance
- MetaMask browser extension

## 2. Install dependencies

```bash
cd server
npm install

cd ../client
npm install

cd ../smart-contract
npm install
```

## 3. Environment Variables

Copy `.env.example` to `.env` in `server/` and `smart-contract/`.

### server/.env

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/anticounterfeit
JWT_SECRET=supersecretjwtkey
EMAIL_SERVICE=SendGrid
EMAIL_USER=your@email.com
EMAIL_API_KEY=your-sendgrid-api-key
CONTRACT_ADDRESS=0xYourDeployedContractAddress
```

### smart-contract/.env

```env
PRIVATE_KEY=your-private-key
ALCHEMY_API_URL=https://eth-goerli.g.alchemy.com/v2/YOUR_KEY
```

## 4. Run the backend

```bash
cd server
npm run dev
```

## 5. Run the frontend

```bash
cd client
npm run dev
```

## 6. Deploy the smart contract

```bash
cd smart-contract
npx hardhat run scripts/deploy.js --network goerli
```

## 7. Connect MetaMask

1. Add Goerli/Testnet network to MetaMask.
2. Import account using your private key from `.env`.
3. Connect the frontend wallet button.

## 8. Verify a product

1. Log in as a Manufacturer.
2. Register a product and download QR code.
3. Transfer ownership to Distributor/Retailer.
4. Scan the QR code on the verification page.
5. The app will show Genuine or Counterfeit based on blockchain history.

## 9. Testing

### Smart contract tests

```bash
cd smart-contract
npm test
```

### Backend lint and validation

```bash
cd server
npm run lint
```

### Frontend dev server

```bash
cd client
npm run dev
```
