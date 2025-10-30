import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import { createTag, getTags } from "../controllers/tagController.js";

const router = express.Router();

router.post("/", protect, admin, createTag); // create tag
router.get("/", protect, getTags);           // fetch all tags

export default router;
