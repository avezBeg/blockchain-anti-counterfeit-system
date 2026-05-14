# Scripts and Command Reference

This folder contains optional utility scripts and guidance for local development.

## Recommended local workflow

```powershell
cd server
npm install
npm run dev
```

```powershell
cd ..\client
npm install
npm run dev
```

```powershell
cd ..\smart-contract
npm install
npx hardhat test
npx hardhat run scripts/deploy.js --network goerli
```

## Notes

- Ensure `.env` files are created from `.env.example` in `server/` and `smart-contract/`.
- Use `VITE_CONTRACT_ADDRESS` in `client/.env` for the deployed contract address.
- MetaMask must use the same network as the deployed contract (Goerli/testnet).
