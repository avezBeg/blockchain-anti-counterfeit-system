const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const AntiCounterfeit = await hre.ethers.getContractFactory("AntiCounterfeit");
  const contract = await AntiCounterfeit.deploy();
  await contract.deployed();

  console.log("AntiCounterfeit deployed to:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
