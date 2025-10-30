import React, { useState } from "react";
import { Box, Paper, TextField, Button, Typography, Alert, CircularProgress, MenuItem, Select, FormControl, InputLabel } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user" // default role
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/register",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data) {
        // Registration successful → go to login page
        navigate("/login");
      } else {
        setError("Unexpected server response");
      }
    } catch (err) {
      console.error("Register error:", err);
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #D1C4E9 0%, #B39DDB 50%, #9575CD 100%)",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          p: 5,
          width: "100%",
          maxWidth: 480,
          borderRadius: 6,
          textAlign: "center",
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.25)",
          border: "1px solid rgba(255,255,255,0.3)",
        }}
      >
        <Typography
          variant="h4"
          sx={{ mb: 3, fontWeight: "bold", color: "#4A148C" }}
        >
          Register
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <form onSubmit={handleRegister}>
          <TextField
            label="Username"
            name="username"
            fullWidth
            value={formData.username}
            onChange={handleChange}
            required
            sx={{ mb: 2, input: { color: "#4A148C" } }}
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            value={formData.email}
            onChange={handleChange}
            required
            sx={{ mb: 2, input: { color: "#4A148C" } }}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            fullWidth
            value={formData.password}
            onChange={handleChange}
            required
            sx={{ mb: 3, input: { color: "#4A148C" } }}
          />

          {/* Role selection dropdown */}
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel sx={{ color: "#4A148C" }}>Role</InputLabel>
            <Select
              name="role"
              value={formData.role}
              onChange={handleChange}
              sx={{ color: "#4A148C" }}
            >
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </Select>
          </FormControl>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{
              background: "linear-gradient(135deg, #8E24AA 0%, #6A1B9A 100%)",
              fontWeight: "bold",
              py: 1.2,
              borderRadius: 3,
              "&:hover": { background: "linear-gradient(135deg, #6A1B9A 0%, #8E24AA 100%)" },
            }}
          >
            {loading ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "REGISTER"}
          </Button>

          <Button
            onClick={() => navigate("/login")}
            sx={{
              mt: 2,
              color: "#4A148C",
              fontWeight: "bold",
              textTransform: "none",
              textDecoration: "underline",
            }}
          >
            Already have an account? Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
