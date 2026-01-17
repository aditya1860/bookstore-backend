import express from "express";
import {
  placeOrder,
  myOrders,
  getAllOrders,
  updateOrderStatus
} from "../controllers/orderController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// ================= USER ROUTES =================

// Place new order
router.post("/", protect, placeOrder);

// Get logged-in user's orders
router.get("/my", protect, myOrders);

// ================= ADMIN ROUTES =================

// Get all orders
router.get("/", protect, adminOnly, getAllOrders);

// Update order status
router.put("/:id", protect, adminOnly, updateOrderStatus);

export default router;
