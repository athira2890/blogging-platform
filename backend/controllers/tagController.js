import Tag from "../models/Tag.js";

// ✅ Create tag
export const createTag = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Tag name required" });

    const existing = await Tag.findOne({ name });
    if (existing) return res.status(400).json({ message: "Tag already exists" });

    const tag = await Tag.create({ name });
    res.status(201).json(tag);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error creating tag" });
  }
};

// ✅ Get all tags
export const getTags = async (req, res) => {
  try {
    const tags = await Tag.find();
    res.json(tags);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching tags" });
  }
};
