import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import axios from "axios";

const CreateBlog = () => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    image: "",
  });
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // 🔹 Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔹 Handle submit (Publish Blog)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setErrorMsg("Please log in as admin to publish blogs.");
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/blogs",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      

      if (res.data) {
        setSuccessMsg("🎉 Blog published successfully!");
        setFormData({ title: "", content: "", image: "" });
      }
    } catch (error) {
      console.error("Publish error:", error);
      setErrorMsg(
        error.response?.data?.message || "Failed to publish the blog."
      );
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "#F9F8FF",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
      }}
    >
      <Paper
        elevation={5}
        sx={{
          width: "100%",
          maxWidth: 700,
          p: 4,
          borderRadius: 4,
          backgroundColor: "#EDE9FE",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          sx={{ color: "#4B0082", fontWeight: "bold", mb: 3 }}
        >
          ✍️ Create New Blog
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Blog Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 3, backgroundColor: "white", borderRadius: 2 }}
          />

          <TextField
            label="Image URL (optional)"
            name="image"
            value={formData.image}
            onChange={handleChange}
            fullWidth
            sx={{ mb: 3, backgroundColor: "white", borderRadius: 2 }}
          />

          <TextField
            label="Blog Content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            fullWidth
            multiline
            rows={6}
            required
            sx={{ mb: 3, backgroundColor: "white", borderRadius: 2 }}
          />

          <Box sx={{ textAlign: "center" }}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                px: 5,
                py: 1.2,
                backgroundColor: "#6B46C1",
                color: "white",
                fontWeight: "bold",
                "&:hover": { backgroundColor: "#553C9A" },
                borderRadius: 3,
              }}
            >
              Publish Blog 🚀
            </Button>
          </Box>
        </form>
      </Paper>

      {/* ✅ Success Snackbar */}
      <Snackbar
        open={!!successMsg}
        autoHideDuration={3000}
        onClose={() => setSuccessMsg("")}
      >
        <Alert severity="success" onClose={() => setSuccessMsg("")}>
          {successMsg}
        </Alert>
      </Snackbar>

      {/* ❌ Error Snackbar */}
      <Snackbar
        open={!!errorMsg}
        autoHideDuration={3000}
        onClose={() => setErrorMsg("")}
      >
        <Alert severity="error" onClose={() => setErrorMsg("")}>
          {errorMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CreateBlog;
