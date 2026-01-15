const express = require("express");
const router = express.Router();

const {
  placeOrder,
  myOrders,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");

// Place new order (logged-in user)
router.post("/", protect, placeOrder);

// Get logged-in user's orders
router.get("/my", protect, myOrders);

module.exports = router;
