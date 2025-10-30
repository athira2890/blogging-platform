// src/pages/Profile.jsx
import React, { useState, useEffect } from "react";
import { Box, Paper, TextField, Button, Typography, Alert, CircularProgress } from "@mui/material";
import axios from "axios";

const Profile = () => {
  const token = localStorage.getItem("token");
  const [userData, setUserData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // ✅ Load user data from backend
  useEffect(() => {
    if (!token) return;

    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserData({ name: res.data.name, email: res.data.email, password: "" });
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Failed to load profile data");
      }
    };

    fetchUser();
  }, [token]);

  const handleChange = (e) => setUserData({ ...userData, [e.target.name]: e.target.value });

  // ✅ Safe profile update
  const handleUpdate = async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.put(
        "http://localhost:5000/api/users/me",
        {
          name: userData.name,
          email: userData.email,
          ...(userData.password ? { password: userData.password } : {}), // only send if not empty
        },
        {
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        }
      );
      setSuccess("Profile updated successfully!");
      setUserData({ ...userData, password: "" }); // clear password field
    } catch (err) {
      console.error("Error updating profile:", err);
      setError(err.response?.data?.message || "Failed to update profile");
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
        <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold", color: "#4A148C" }}>
          Profile
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <TextField
          label="Name"
          name="name"
          fullWidth
          value={userData.name}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          fullWidth
          value={userData.email}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          fullWidth
          value={userData.password}
          onChange={handleChange}
          placeholder="Leave blank to keep current password"
          sx={{ mb: 3 }}
        />

        <Button
          variant="contained"
          fullWidth
          onClick={handleUpdate}
          disabled={loading}
          sx={{
            background: "linear-gradient(135deg, #8E24AA 0%, #6A1B9A 100%)",
            fontWeight: "bold",
            py: 1.2,
            borderRadius: 3,
            "&:hover": { background: "linear-gradient(135deg, #6A1B9A 0%, #8E24AA 100%)" },
          }}
        >
          {loading ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "Update Profile"}
        </Button>
      </Paper>
    </Box>
  );
};

export default Profile;
