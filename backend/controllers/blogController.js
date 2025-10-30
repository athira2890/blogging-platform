import Blog from "../models/Blog.js";

// ✅ Create Blog
export const createBlog = async (req, res) => {
  try {
    const { title, content, image } = req.body;
    const blog = await Blog.create({
      title,
      content,
      image,
      author: req.user._id,
    });
    res.status(201).json(blog);
  } catch (error) {
    console.error("Blog create error:", error);
    res.status(500).json({ message: "Server error creating blog" });
  }
};


// ✅ Get all blogs (for admin)
export const getAllBlogs = async (req, res) => {
  try {
    // Populate author info
    const blogs = await Blog.find().populate("author", "username email");
    res.json(blogs);
  } catch (error) {
    console.error("Get all blogs error:", error);
    res.status(500).json({ message: "Server error fetching blogs" });
  }
};