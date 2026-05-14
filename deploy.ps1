# Deploy the smart contract from the workspace root.
cd "$PSScriptRoot\smart-contract"
npx hardhat run scripts/deploy.js --network goerli
