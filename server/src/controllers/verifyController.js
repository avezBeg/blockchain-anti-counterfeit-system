const crypto = require("crypto");
const Product = require("../models/Product");
const VerificationLog = require("../models/VerificationLog");
const { getContract } = require("../utils/blockchain");

const createHash = (text) => {
  return crypto.createHash("sha256").update(text).digest("hex");
};

const verifyProduct = async (req, res, next) => {
  try {
    const { productId, sku } = req.body;
    const walletAddress = req.body.walletAddress || req.user?.walletAddress || "";
    const product = await Product.findOne({ productId }).populate("manufacturer currentOwner", "name email role");
    if (!product) {
      await VerificationLog.create({ productId, walletAddress, result: "NotFound", details: "Product metadata missing" });
      return res.status(404).json({ result: "NotFound", message: "Product not registered" });
    }

    const productHash = createHash(`${productId}:${sku}:${product.manufacturer.email}`);
    const genuine = product.productHash === productHash;
    const contract = getContract();
    let onChain = false;
    try {
      const response = await contract.verifyProduct(parseInt(productId, 10), `0x${productHash}`);
      onChain = response[0];
    } catch (error) {
      onChain = false;
    }

    const result = genuine && onChain ? "Genuine" : "Counterfeit";
    await VerificationLog.create({
      productId,
      scannedBy: req.user?._id,
      walletAddress,
      result,
      details: onChain ? "Verified on contract" : "Failed on-chain verification"
    });

    res.json({ result, product, onChain });
  } catch (error) {
    next(error);
  }
};

module.exports = { verifyProduct };
