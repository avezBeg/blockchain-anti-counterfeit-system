const express = require("express");
const protect = require("../middleware/auth");
const permit = require("../middleware/roles");
const { getDashboardStats } = require("../controllers/dashboardController");

const router = express.Router();

router.get("/stats", protect, permit("Admin"), getDashboardStats);

module.exports = router;
