import Comment from "../models/Comment.js";
import Blog from "../models/Blog.js";
import User from "../models/User.js";

export const getAllComments = async (req, res) => {
  try {
    const comments = await Comment.find()
      .populate("user", "name email")
      .populate("blog", "title")
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    res.status(500).json({ message: "Server error fetching comments" });
  }
};
