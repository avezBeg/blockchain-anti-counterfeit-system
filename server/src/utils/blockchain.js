const { ethers } = require("ethers");

const contractAbi = [
  "function registerProduct(bytes32 productHash, string sku) external returns (uint256)",
  "function transferOwnership(uint256 productId, address newOwner, string note) external",
  "function verifyProduct(uint256 productId, bytes32 productHash) external view returns (bool genuine, address currentOwner)",
  "function getProductHistory(uint256 productId) external view returns (tuple(address from, address to, uint256 timestamp, string note)[])",
  "function detectCounterfeit(uint256 productId, bytes32 productHash) external view returns (bool)"
];

const getProvider = () => {
  const url = process.env.ALCHEMY_API_URL || "http://localhost:8545";
  return new ethers.JsonRpcProvider(url);
};

const getContract = () => {
  const contractAddress = process.env.CONTRACT_ADDRESS;
  if (!contractAddress) throw new Error("CONTRACT_ADDRESS not set");
  return new ethers.Contract(contractAddress, contractAbi, getProvider());
};

module.exports = { getContract };
