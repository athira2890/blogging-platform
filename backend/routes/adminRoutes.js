// backend/routes/adminRoutes.js
import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

// GET Admin Profile
router.get("/profile", protect, admin, async (req, res) => {
  try {
    const admin = await User.findById(req.user._id).select("-password"); // exclude password
    if (!admin) return res.status(404).json({ message: "Admin not found" });
    res.json(admin);
  } catch (error) {
    console.error("Admin profile error:", error.message);
    res.status(500).json({ message: "Server error fetching profile" });
  }
});

export default router;
