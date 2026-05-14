import { ethers } from "ethers";

const contractAbi = [
  "function registerProduct(bytes32 productHash, string sku) external returns (uint256)",
  "function transferOwnership(uint256 productId, address newOwner, string note) external",
  "function verifyProduct(uint256 productId, bytes32 productHash) external view returns (bool genuine, address currentOwner)",
  "function getProductHistory(uint256 productId) external view returns (tuple(address from, address to, uint256 timestamp, string note)[])",
  "function detectCounterfeit(uint256 productId, bytes32 productHash) external view returns (bool)"
];

const getProvider = () => {
  if (!window.ethereum) throw new Error("MetaMask is required");
  return new ethers.BrowserProvider(window.ethereum);
};

export const getContract = async () => {
  const provider = getProvider();
  const signer = await provider.getSigner();
  const address = import.meta.env.VITE_CONTRACT_ADDRESS;
  if (!address) throw new Error("VITE_CONTRACT_ADDRESS is not set");
  return new ethers.Contract(address, contractAbi, signer);
};

export const registerProductOnChain = async (hash, sku) => {
  const contract = await getContract();
  const tx = await contract.registerProduct(hash, sku);
  const receipt = await tx.wait();
  const event = receipt.events?.find((event) => event.event === "ProductRegistered");
  return event ? event.args.productId.toString() : null;
};
