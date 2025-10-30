import express from "express";
import User from "../models/User.js";
import {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
} from "../controllers/authController.js"; // ✅ correct import

import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// ✅ Get current user profile
router.get("/me", protect, getProfile);

// ✅ Update current user profile
router.put("/me", protect, updateProfile);

// ✅ Admin-only: get all users
router.get("/all", protect, admin, getAllUsers);

// ✅ Single user routes: admin or self
router.get("/:id", protect, getUserById);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);

export default router;
