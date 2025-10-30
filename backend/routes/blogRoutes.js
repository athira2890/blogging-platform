import express from "express";
import { createBlog, getAllBlogs } from "../controllers/blogController.js";

import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();


// Create a blog (admin only)
router.post("/", protect, admin, createBlog);

// Get all blogs (admin only)
router.get("/", protect, admin, getAllBlogs);
export default router;
