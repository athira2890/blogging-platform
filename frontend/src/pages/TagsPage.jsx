import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, Chip, Paper, CircularProgress } from "@mui/material";

const TagsPage = () => {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("http://localhost:5000/api/tags", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTags(data);
      } catch (err) {
        console.error("Error fetching tags:", err);
        setError(err.response?.data?.message || "Failed to fetch tags");
      } finally {
        setLoading(false);
      }
    };

    fetchTags();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography
        variant="h6"
        color="red"
        align="center"
        sx={{ mt: 5 }}
      >
        {error}
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        p: 4,
        minHeight: "90vh",
        backgroundColor: "#F9F8FF",
        width: "100%",
        maxWidth: "150vw", // ensures full viewport width
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 4,
          color: "#4B0082",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        🏷️ Tags
      </Typography>

      {tags.length === 0 ? (
        <Typography
          variant="h6"
          align="center"
          sx={{ color: "#6B46C1", mt: 5 }}
        >
          No tags found.
        </Typography>
      ) : (
        <Paper
          elevation={4}
          sx={{
            p: 3,
            borderRadius: 3,
            backgroundColor: "#EDE9FE",
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            width: "100%", // full width of container
          }}
        >
          {tags.map((tag) => (
            <Chip
              key={tag._id}
              label={tag.name}
              sx={{
                backgroundColor: "#D8B4FE",
                color: "#4B0082",
                fontWeight: "bold",
                fontSize: "0.9rem",
              }}
            />
          ))}
        </Paper>
      )}
    </Box>
  );
};

export default TagsPage;
