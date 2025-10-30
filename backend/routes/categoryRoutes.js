import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import { createCategory, getAllCategories } from "../controllers/categoryController.js";

const router = express.Router();

// Admin route to create category
router.post("/", protect, admin, createCategory);

// Public route to get all categories
router.get("/", getAllCategories);

export default router;
