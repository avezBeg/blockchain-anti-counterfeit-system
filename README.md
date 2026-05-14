# Blockchain Anti-Counterfeit System

A complete full-stack blockchain application for preventing counterfeit products using Ethereum smart contracts, QR code verification, and role-based access control.

## Workspace Structure

- `client/` - React.js + Tailwind CSS frontend
- `server/` - Node.js + Express backend with MongoDB
- `smart-contract/` - Hardhat smart contract, deployment, and tests
- `scripts/` - utility scripts for setup and deployment
- `docs/` - architecture and deployment instructions

## Features

- Manufacturer, Distributor, Retailer user roles
- Customer product verification via QR code
- Product registration on blockchain
- Ownership transfers and history tracking
- Fake product detection on-chain
- Admin dashboard and analytics
- JWT authentication and secure API
- MetaMask integration and smart contract interaction

## Quick Start

1. Install Node.js v18+ and Git
2. Install dependencies in `server/`, `client/`, and `smart-contract/`
3. Configure environment variables using `.env.example`
4. Start MongoDB locally or use Atlas
5. Run backend and frontend concurrently
6. Deploy smart contract with Hardhat

See `docs/DEPLOY.md` for full setup and deployment instructions.
