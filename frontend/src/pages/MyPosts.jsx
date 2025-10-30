// src/pages/MyPosts.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, Grid, Button } from "@mui/material";
import PostCard from "../components/PostCard";

const MyPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  // Fetch user's posts
  const fetchPosts = async () => {
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:5000/api/posts/mine", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(res.data);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Delete post safely
  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/posts/${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Remove post from state without refetch
      setPosts(posts.filter((post) => post._id !== postId));
    } catch (err) {
      console.error("Failed to delete post:", err);
      const message =
        err.response?.data?.message ||
        "Something went wrong while deleting the post";
      alert(message);
    }
  };

  if (loading) return <Typography sx={{ mt: 4 }}>Loading your posts...</Typography>;

  if (posts.length === 0)
    return <Typography sx={{ mt: 4 }}>You have no posts yet!</Typography>;

  return (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={2}>
        {posts.map((post) => (
          <Grid item xs={12} key={post._id}>
            <PostCard
              post={post}
              user={{ username, token }}
              showActions={true} // show like/comment/delete buttons
              onDelete={() => handleDelete(post._id)}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MyPosts;
