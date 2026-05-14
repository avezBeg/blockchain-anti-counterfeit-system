const express = require("express");
const { body } = require("express-validator");
const protect = require("../middleware/auth");
const permit = require("../middleware/roles");
const validateRequest = require("../middleware/validation");
const { registerProduct, getProducts, getProductById, transferOwnership } = require("../controllers/productController");

const router = express.Router();

router.post(
  "/register",
  protect,
  permit("Manufacturer"),
  [
    body("title").notEmpty(),
    body("sku").notEmpty(),
    body("description").optional().isString()
  ],
  validateRequest,
  registerProduct
);

router.get("/", protect, getProducts);
router.get("/:productId", protect, getProductById);

router.post(
  "/transfer",
  protect,
  [body("productId").notEmpty(), body("recipientId").notEmpty(), body("note").optional().isString()],
  validateRequest,
  transferOwnership
);

module.exports = router;
