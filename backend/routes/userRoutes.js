import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import { registerUser, loginUser } from "../controllers/authController.js";
import { getAllUsers } from "../controllers/userController.js";
import User from "../models/User.js";

const router = express.Router();

// ✅ Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// ✅ Protected routes (current user profile)
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update current user profile
router.put("/me", protect, async (req, res) => {
  try {
    const { username, email, avatar } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (username) user.username = username;
    if (email) user.email = email;
    if (avatar) user.avatar = avatar;

    await user.save();
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Admin-only route: get all users
router.get("/all", protect, admin, getAllUsers);

export default router;

