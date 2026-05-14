const hre = require("hardhat");

async function main() {
  const AntiCounterfeit = await hre.ethers.getContractFactory("AntiCounterfeit");
  const antiCounterfeit = await AntiCounterfeit.deploy();

  await antiCounterfeit.waitForDeployment();

  console.log("AntiCounterfeit deployed to:", await antiCounterfeit.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
