const express = require("express");
const { body } = require("express-validator");
const protect = require("../middleware/auth");
const validateRequest = require("../middleware/validation");
const { verifyProduct } = require("../controllers/verifyController");

const router = express.Router();

router.post(
  "/",
  protect,
  [body("productId").notEmpty(), body("sku").notEmpty()],
  validateRequest,
  verifyProduct
);

module.exports = router;
