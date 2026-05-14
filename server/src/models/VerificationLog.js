const mongoose = require("mongoose");

const verificationLogSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  scannedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  walletAddress: { type: String },
  result: { type: String, enum: ["Genuine", "Counterfeit", "NotFound"], required: true },
  scannedAt: { type: Date, default: Date.now },
  details: { type: String }
});

module.exports = mongoose.model("VerificationLog", verificationLogSchema);
