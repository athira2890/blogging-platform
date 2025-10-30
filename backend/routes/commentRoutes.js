import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import { getAllComments } from "../controllers/commentController.js";

const router = express.Router();

// Get all comments (admin only)
router.get("/", protect, admin, getAllComments);

export default router;
