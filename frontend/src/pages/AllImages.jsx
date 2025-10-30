// src/pages/AllImages.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, Paper } from "@mui/material";

const AllImages = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/posts") // fetch all posts
      .then((res) => setPosts(res.data))
      .catch((err) => console.error("Error fetching posts:", err));
  }, []);

  return (
    <Box sx={{ maxWidth: 1000, margin: "auto", mt: 4, px: 2 }}>
      <Typography
        variant="h5"
        sx={{ mb: 3, color: "#7C3AED", fontWeight: "bold" }}
      >
        Uploaded Images 💜
      </Typography>

      {posts.length === 0 && <Typography>No images uploaded yet.</Typography>}

      {posts.map((post) => (
        post.image && (
          <Paper
            key={post._id}
            sx={{
              mb: 3,
              p: 3,
              backgroundColor: "#EDE9FE",
              borderRadius: 2,
              boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
              {post.title}
            </Typography>

            <img
              src={`http://localhost:5000/uploads/${post.image}`}
              alt={post.title}
              style={{ maxWidth: "100%", marginTop: 8, borderRadius: 4 }}
            />

            <Typography sx={{ mt: 1, fontStyle: "italic", color: "#5B21B6" }}>
              By: {post.author}
            </Typography>
          </Paper>
        )
      ))}
    </Box>
  );
};

export default AllImages;
