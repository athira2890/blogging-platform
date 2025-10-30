import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Divider,
  CircularProgress,
} from "@mui/material";
import { Comment } from "@mui/icons-material";

const BlogsPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("http://localhost:5000/api/posts", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(data);
      } catch (err) {
        console.error("Error fetching posts:", err);
        setError(err.response?.data?.message || "Failed to fetch posts");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Typography variant="h6" color="red" align="center" sx={{ mt: 5 }}>
        {error}
      </Typography>
    );

  return (
    <Box sx={{ p: 4, minHeight: "90vh", backgroundColor: "#F9F8FF" }}>
      <Typography
        variant="h4"
        sx={{ mb: 4, color: "#4B0082", fontWeight: "bold", textAlign: "center" }}
      >
        📝 All Blogs
      </Typography>

      {posts.length === 0 ? (
        <Typography variant="h6" align="center" sx={{ color: "#6B46C1", mt: 5 }}>
          No posts found.
        </Typography>
      ) : (
        posts.map((post) => (
          <Paper
            key={post._id}
            elevation={3}
            sx={{ p: 3, mb: 4, borderRadius: 3, backgroundColor: "#EDE9FE" }}
          >
            <Typography
              variant="h5"
              sx={{ color: "#4B0082", fontWeight: "bold", mb: 1 }}
            >
              {post.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#6B46C1", mb: 2 }}
            >
              By: {post.author} | {new Date(post.createdAt).toLocaleDateString()}
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Typography
              variant="body1"
              sx={{ mb: 2 }}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            {post.image && (
              <Box sx={{ textAlign: "center", mb: 2 }}>
                <img
                  src={post.image}
                  alt={post.title}
                  style={{ maxWidth: "100%", borderRadius: "8px" }}
                />
              </Box>
            )}
            <Divider sx={{ mb: 2 }} />
            <Typography
              variant="subtitle1"
              sx={{ display: "flex", alignItems: "center", mb: 1, color: "#4B0082" }}
            >
              <Comment sx={{ mr: 1 }} /> Comments ({post.comments.length})
            </Typography>
            {post.comments.length === 0 ? (
              <Typography variant="body2" sx={{ color: "#6B46C1" }}>
                No comments yet.
              </Typography>
            ) : (
              post.comments.map((comment, idx) => (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    mb: 1,
                    backgroundColor: "#F3E8FF",
                    p: 1,
                    borderRadius: 2,
                  }}
                >
                  <Avatar sx={{ width: 30, height: 30, mr: 1 }}>
                    {comment.user[0]}
                  </Avatar>
                  <Box>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: "bold", color: "#4B0082" }}
                    >
                      {comment.user}
                    </Typography>
                    <Typography variant="body2">{comment.text}</Typography>
                    <Typography variant="caption" sx={{ color: "#6B46C1" }}>
                      {new Date(comment.createdAt).toLocaleString()}
                    </Typography>
                  </Box>
                </Box>
              ))
            )}
          </Paper>
        ))
      )}
    </Box>
  );
};

export default BlogsPage;
