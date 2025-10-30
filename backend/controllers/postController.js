// backend/controllers/postController.js
import Post from "../models/Post.js";
import path from "path";

// ===== Get all posts (public) =====
export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate("author", "username email")
      .populate("comments.user", "username email"); // populate comment users

    const formattedPosts = posts.map(post => ({
      _id: post._id,
      title: post.title,
      content: post.content,
      image: post.image ? `http://localhost:5000/uploads/${post.image}` : null, // use post.image
      createdAt: post.createdAt,
      author: post.author, // already populated
      comments: post.comments || [], // already populated
      likes: post.likes || [],
    }));

    res.json(formattedPosts);
  } catch (err) {
    console.error("Error fetching all posts:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// ===== Get posts by logged-in user =====
export const getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.user.id }).sort({ createdAt: -1 });

    const formattedPosts = posts.map(post => ({
      _id: post._id,
      title: post.title,
      content: post.content,
      image: post.image ? `http://localhost:5000/uploads/${post.image}` : null,
      createdAt: post.createdAt,
      author: post.author,
      comments: post.comments || [],
      likes: post.likes || [],
    }));

    res.json(formattedPosts);
  } catch (err) {
    console.error("Error fetching user posts:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== Create a new post (with image) =====
export const createPost = async (req, res) => {
  try {
    const { title, content } = req.body;

    const author = req.user?.id; // ✅ get from auth middleware
    if (!author) return res.status(401).json({ message: "Unauthorized" });

    const newPost = new Post({
      title,
      content,
      author,
      image: req.file?.filename, // multer handles file upload
      createdAt: new Date(),
    });

    const savedPost = await newPost.save();

    res.status(201).json({
      ...savedPost._doc,
      image: savedPost.image ? `http://localhost:5000/uploads/${savedPost.image}` : null,
    });
  } catch (err) {
    console.error("Error creating post:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ===== Like a post =====
export const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (!post.likes.includes(req.user.id)) {
      post.likes.push(req.user.id);
      await post.save();
    }

    res.json(post);
  } catch (err) {
    console.error("Error liking post:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== Unlike a post =====
export const unlikePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.likes = post.likes.filter(id => id.toString() !== req.user.id);
    await post.save();

    res.json(post);
  } catch (err) {
    console.error("Error unliking post:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== Comment on a post =====
export const commentPost = async (req, res) => {
  try {
    const { comment } = req.body;
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({
      user: req.user.id,
      text: comment,
      createdAt: new Date(),
    });

    await post.save();

    res.json(post);
  } catch (err) {
    console.error("Error commenting on post:", err);
    res.status(500).json({ message: "Server error" });
  }
};
