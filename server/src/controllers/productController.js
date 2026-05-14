const crypto = require("crypto");
const Product = require("../models/Product");
const Transaction = require("../models/Transaction");
const { generateQRCode } = require("../utils/qrcode");

const createProductId = () => {
  return crypto.randomBytes(16).toString("hex");
};

const createHash = (text) => {
  return crypto.createHash("sha256").update(text).digest("hex");
};

const registerProduct = async (req, res, next) => {
  try {
    const { title, description, sku, productId: providedId } = req.body;
    const manufacturer = req.user;
    const productId = providedId || createProductId();
    const productHash = createHash(`${productId}:${sku}:${manufacturer.email}`);
    const qrPayload = { productId, sku, hash: productHash };
    const qrCodeUrl = await generateQRCode(qrPayload);

    const product = await Product.create({
      productId,
      manufacturer: manufacturer._id,
      sku,
      title,
      description,
      productHash,
      qrCodeUrl,
      currentOwner: manufacturer._id,
      status: "Registered"
    });

    res.status(201).json({ product });
  } catch (error) {
    next(error);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.role === "Manufacturer") filter.manufacturer = req.user._id;
    const products = await Product.find(filter).populate("manufacturer", "name email role").sort({ createdAt: -1 });
    res.json({ products });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findOne({ productId: req.params.productId }).populate("manufacturer currentOwner", "name email role");
    if (!product) return res.status(404).json({ message: "Product not found" });
    const transactions = await Transaction.find({ product: product._id }).populate("from to", "name email role");
    res.json({ product, transactions });
  } catch (error) {
    next(error);
  }
};

const transferOwnership = async (req, res, next) => {
  try {
    const { productId, recipientId, note } = req.body;
    const product = await Product.findOne({ productId });
    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.currentOwner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only current owner can transfer this product" });
    }

    product.currentOwner = recipientId;
    product.status = "InTransit";
    await product.save();

    const transaction = await Transaction.create({
      product: product._id,
      from: req.user._id,
      to: recipientId,
      note,
      txHash: req.body.txHash || ""
    });

    res.json({ product, transaction });
  } catch (error) {
    next(error);
  }
};

module.exports = { registerProduct, getProducts, getProductById, transferOwnership };
