// src/pages/CreatePost.jsx
import React, { useState } from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import axios from "axios";
import { useOutletContext } from "react-router-dom";

const CreatePost = () => {
  // ✅ get user from Outlet context
  const context = useOutletContext();
  const user = context?.user;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  if (!user?.token) {
    return <Typography variant="h6">Please login to create a post.</Typography>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) {
      setMessage("Title and content are required.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (image) formData.append("image", image);

      const res = await axios.post("http://localhost:5000/api/posts", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${user.token}`,
        },
      });

      setMessage("Post created successfully!");
      setTitle("");
      setContent("");
      setImage(null);
      console.log("Post created:", res.data);
    } catch (err) {
      console.error(err.response || err);
      setMessage("Error creating post. Make sure you are logged in.");
    }

    setLoading(false);
  };

  return (
    <Box sx={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", py: 4 }}>
      <Box sx={{ maxWidth: 700, width: "100%" }} component={Paper} elevation={6}>
        <Box sx={{ p: 4, background: "linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 50%, #C4B5FD 100%)", borderRadius: 3 }}>
          <Typography variant="h5" sx={{ mb: 3, color: "#7C3AED", fontWeight: "bold" }}>
            Create a New Post 💜
          </Typography>

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: "100%", padding: 10, marginBottom: 16, fontSize: 16, borderRadius: 6, border: "1px solid #ccc" }}
            />

            <ReactQuill theme="snow" value={content} onChange={setContent} style={{ minHeight: 200, marginBottom: 16 }} />

            <Button variant="contained" component="label" sx={{ mb: 2, backgroundColor: "#A78BFA", "&:hover": { backgroundColor: "#8B5CF6" } }}>
              {image ? "Change Image" : "Upload Image"}
              <input type="file" hidden accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
            </Button>

            {image && <Typography variant="body2" sx={{ mb: 2 }}>Selected file: {image.name}</Typography>}

            <Button type="submit" variant="contained" fullWidth disabled={loading} sx={{ backgroundColor: "#7C3AED", "&:hover": { backgroundColor: "#6D28D9" } }}>
              {loading ? "Creating..." : "Create Post"}
            </Button>
          </form>

          {message && <Typography variant="body1" sx={{ mt: 2, color: "#5B21B6" }}>{message}</Typography>}
        </Box>
      </Box>
    </Box>
  );
};

export default CreatePost;
