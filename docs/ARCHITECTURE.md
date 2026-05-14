# Architecture Overview

## Application Layers

- **Frontend** (`client/`)
  - React + Tailwind UI
  - JWT-based authentication with API proxy
  - MetaMask wallet connection and Ethereum smart contract interaction
  - QR code scanning, verification, and dashboard presentation

- **Backend** (`server/`)
  - Express.js REST API
  - MongoDB storage for users, products, transactions, and verification logs
  - Role-based access control and validation middleware
  - QR code generation for registered products
  - Smart contract read integration for on-chain verification

- **Smart Contract** (`smart-contract/`)
  - Solidity contract `AntiCounterfeit`
  - Product registration, ownership transfer, verification, and counterfeit detection
  - Hardhat deployment and test harness

## Data Flow

1. Manufacturer registers or logs in.
2. Manufacturer registers product in UI.
3. Frontend sends the contract call to MetaMask and receives a product ID.
4. Backend stores product details and generates a QR code URL.
5. Distributor or retailer transfers ownership through backend and can record transaction hash.
6. Customer scans QR code to verify authenticity.
7. Backend validates the QR data and checks the smart contract.
8. Result stored in `VerificationLogs` and displayed as genuine or counterfeit.

## Database Collections

- `Users`
- `Products`
- `Transactions`
- `VerificationLogs`

## Deployment Flow

- Deploy smart contract with Hardhat
- Configure `.env` values for server and client
- Start backend and frontend dev servers
- Connect MetaMask and use the application
