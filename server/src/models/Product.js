const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true },
  manufacturer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  sku: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String },
  productHash: { type: String, required: true },
  qrCodeUrl: { type: String },
  currentOwner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["Registered", "InTransit", "Delivered", "Counterfeit"], default: "Registered" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", productSchema);
