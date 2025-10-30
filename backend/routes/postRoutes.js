// backend/routes/postRoutes.js
import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { protect, admin } from "../middleware/authMiddleware.js";
import Post from "../models/Post.js";
import {
  getAllPosts,
  getMyPosts,
  createPost,
  likePost,
  unlikePost,
  commentPost,
} from "../controllers/postController.js";

const router = express.Router();

// ====== Multer setup for image upload ======
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

// ====== Routes ======

// Public — fetch all posts with optional search, filters, sorting
router.get("/", async (req, res) => {
  try {
    const { q, author, category, sort } = req.query;
    const query = {};

    if (q) query.$or = [
      { title: { $regex: q, $options: "i" } },
      { content: { $regex: q, $options: "i" } },
      { author: { $regex: q, $options: "i" } }
    ];
    if (author) query.author = author;
    if (category) query.categories = category;

    let postsQuery = Post.find(query);

    if (sort === "date") postsQuery = postsQuery.sort({ createdAt: -1 });
    if (sort === "likes") postsQuery = postsQuery.sort({ "likes.length": -1 });

    const posts = await postsQuery;
    res.json(posts);
  } catch (err) {
    console.error("Error fetching posts:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Authenticated — create a post with optional image
router.post("/", protect, upload.single("image"), createPost);

// Authenticated — get posts by logged-in user
router.get("/mine", protect, getMyPosts);

// Authenticated — like/unlike/comment on a post
router.put("/like/:id", protect, likePost);
router.put("/unlike/:id", protect, unlikePost);
router.put("/comment/:id", protect, commentPost);

// Authenticated & author-only — delete a post
router.delete("/:id", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Author check — compare ObjectId strings
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "You are not allowed to delete this post" });
    }

    await post.deleteOne();
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    console.error("Error deleting post:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
