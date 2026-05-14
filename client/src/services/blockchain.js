export const connectWallet = async () => {
  if (!window.ethereum) throw new Error("MetaMask is required");
  const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
  return accounts[0];
};

export const getWalletBalance = async (address) => {
  if (!window.ethereum) return null;
  const balance = await window.ethereum.request({ method: "eth_getBalance", params: [address, "latest"] });
  return parseInt(balance, 16) / 1e18;
};
