import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Paper,
} from "@mui/material";

const CommentsPage = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("http://localhost:5000/api/comments", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setComments(data);
      } catch (err) {
        console.error("Error fetching comments:", err);
        setError(err.response?.data?.message || "Failed to fetch comments");
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography variant="h6" color="red" align="center" sx={{ mt: 5 }}>
        {error}
      </Typography>
    );
  }

  return (
    <Box sx={{ p: 4, backgroundColor: "#F9F8FF", minHeight: "90vh" }}>
      <Typography
        variant="h4"
        sx={{ mb: 4, color: "#4B0082", fontWeight: "bold", textAlign: "center" }}
      >
        💬 All Comments
      </Typography>

      <Grid container spacing={3}>
        {comments.map((comment) => (
          <Grid key={comment._id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                backgroundColor: "#EDE9FE",
                boxShadow: 3,
                borderRadius: 3,
                transition: "transform 0.3s",
                "&:hover": { transform: "translateY(-5px)" },
              }}
            >
              <CardContent>
                <Typography variant="subtitle2" sx={{ color: "#6B46C1" }}>
                  {comment.user?.name || "Anonymous"}
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  {comment.content}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ mt: 1, display: "block", color: "gray" }}
                >
                  On post: {comment.blog?.title || "Untitled"}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ mt: 0.5, display: "block", color: "gray" }}
                >
                  {new Date(comment.createdAt).toLocaleString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CommentsPage;
