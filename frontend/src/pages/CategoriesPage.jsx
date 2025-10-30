import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, Chip, Paper } from "@mui/material";

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const token = localStorage.getItem("token");
      const { data } = await axios.get("http://localhost:5000/api/categories", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(data);
    };
    fetchCategories();
  }, []);

  return (
    <Box sx={{ width: "100%", minHeight: "90vh", p: 4, bgcolor: "#F9F8FF" }}>
      <Typography
        variant="h4"
        align="center"
        sx={{ mb: 4, fontWeight: "bold", color: "#4B0082" }}
      >
        🗂️ Categories
      </Typography>

      {categories.length === 0 ? (
        <Typography align="center" sx={{ color: "#6B46C1" }}>
          No categories found.
        </Typography>
      ) : (
        <Paper
          sx={{
            p: 3,
            borderRadius: 3,
            bgcolor: "#EDE9FE",
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
          }}
          elevation={4}
        >
          {categories.map((cat) => (
            <Chip
              key={cat._id}
              label={cat.name}
              sx={{
                bgcolor: "#D8B4FE",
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

export default CategoriesPage;
