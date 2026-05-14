const Product = require("../models/Product");
const Transaction = require("../models/Transaction");
const VerificationLog = require("../models/VerificationLog");
const User = require("../models/User");

const getDashboardStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalTransactions = await Transaction.countDocuments();
    const totalVerifications = await VerificationLog.countDocuments();
    const counterfeitCount = await VerificationLog.countDocuments({ result: "Counterfeit" });
    const genuineCount = await VerificationLog.countDocuments({ result: "Genuine" });

    res.json({
      totalUsers,
      totalProducts,
      totalTransactions,
      totalVerifications,
      counterfeitCount,
      genuineCount
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats };
