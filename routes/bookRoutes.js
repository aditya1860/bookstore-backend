import express from "express";
import {
  getBooks,
  addBook,
  deleteBook
} from "../controllers/bookController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// ================= PUBLIC =================
router.get("/", getBooks);

// ================= ADMIN ONLY =================
router.post("/", protect, adminOnly, addBook);
router.delete("/:id", protect, adminOnly, deleteBook);

export default router;
