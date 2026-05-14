const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AntiCounterfeit", function () {
  let contract;
  let owner;
  let manufacturer;
  let distributor;

  beforeEach(async function () {
    [owner, manufacturer, distributor] = await ethers.getSigners();
    const AntiCounterfeit = await ethers.getContractFactory("AntiCounterfeit");
    contract = await AntiCounterfeit.deploy();
    await contract.waitForDeployment();
    await contract.assignRole(manufacturer.address, 1); // Manufacturer
    await contract.assignRole(distributor.address, 2); // Distributor
  });

  it("should register a product", async function () {
    const productHash = ethers.keccak256(ethers.toUtf8Bytes("PRODUCT-001"));
    const tx = await contract.connect(manufacturer).registerProduct(productHash, "SKU-001");
    await tx.wait();

    const product = await contract.products(1);
    expect(product.sku).to.equal("SKU-001");
    expect(product.currentOwner).to.equal(manufacturer.address);
  });

  it("should transfer ownership", async function () {
    const productHash = ethers.keccak256(ethers.toUtf8Bytes("PRODUCT-002"));
    await contract.connect(manufacturer).registerProduct(productHash, "SKU-002");
    await contract.connect(manufacturer).transferOwnership(1, distributor.address, "Send to distributor");

    const product = await contract.products(1);
    expect(product.currentOwner).to.equal(distributor.address);
  });

  it("should verify genuine product", async function () {
    const productHash = ethers.keccak256(ethers.toUtf8Bytes("PRODUCT-003"));
    await contract.connect(manufacturer).registerProduct(productHash, "SKU-003");

    const [genuine, ownerAddress] = await contract.verifyProduct(1, productHash);
    expect(genuine).to.be.true;
    expect(ownerAddress).to.equal(manufacturer.address);
  });
});
