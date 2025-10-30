// src/components/PostCard.jsx
import React, { useState } from "react";
import { Card, CardContent, Typography, Button, Box, TextField } from "@mui/material";
import axios from "axios";

const PostCard = ({ post, user, fetchPosts }) => {
  const [comment, setComment] = useState("");
  const [liked, setLiked] = useState(user ? post.likes.includes(user.id) : false);

  const handleLike = async () => {
    if (!user) return alert("Please login to like post");
    try {
      await axios.put(
        `http://localhost:5000/api/posts/${liked ? "unlike" : "like"}/${post._id}`,
        {},
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setLiked(!liked);
      fetchPosts(); // refresh posts
    } catch (err) {
      console.error("Error liking post:", err);
    }
  };

  const handleComment = async () => {
    if (!user) return alert("Please login to comment");
    if (!comment.trim()) return;
    try {
      await axios.put(
        `http://localhost:5000/api/posts/comment/${post._id}`,
        { comment },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setComment("");
      fetchPosts(); // refresh posts
    } catch (err) {
      console.error("Error commenting post:", err);
    }
  };

  return (
 <Card sx={{ width: "100%", mb: 3 }}>
      {/* ✅ Image display fix */}
      {post.image && (
        <img
          src={
            post.image.startsWith("http")
              ? post.image
              : `http://localhost:5000/${post.image.replace(/\\/g, "/")}`
          }
          alt={post.title}
          style={{
            width: "100%",
            height: "250px",
            objectFit: "cover",
            borderTopLeftRadius: "10px",
            borderTopRightRadius: "10px",
          }}
        />
      )}


      <CardContent>
        <Typography variant="h6" sx={{ mb: 1 }}>
          {post.title}
        </Typography>

        <Typography
          variant="body2"
          dangerouslySetInnerHTML={{ __html: post.content }}
          sx={{ mb: 2 }}
        />

        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1 }}>
          <Button variant="outlined" onClick={handleLike}>
            {liked ? "Dislike" : "Like"} ({post.likes.length})
          </Button>

          <TextField
            size="small"
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            sx={{ flexGrow: 1 }}
          />
          <Button variant="contained" onClick={handleComment}>
            Comment
          </Button>
        </Box>

        {/* COMMENTS */}
        {post.comments.length > 0 && (
          <Box sx={{ mt: 1 }}>
            {post.comments.map((c, idx) => (
              <Typography key={idx} variant="body2">
                <strong>{c.user}:</strong> {c.text}
              </Typography>
            ))}
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default PostCard;
