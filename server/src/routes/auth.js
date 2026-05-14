const express = require("express");
const { body } = require("express-validator");
const validateRequest = require("../middleware/validation");
const { register, login } = require("../controllers/authController");

const router = express.Router();

router.post(
  "/register",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    body("role").isIn(["Manufacturer", "Distributor", "Retailer", "Customer", "Admin"]).withMessage("Invalid role")
  ],
  validateRequest,
  register
);

router.post(
  "/login",
  [body("email").isEmail(), body("password").notEmpty()],
  validateRequest,
  login
);

module.exports = router;
