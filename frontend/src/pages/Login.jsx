import React, { useState } from "react";
import { Box, Paper, TextField, Button, Typography, Alert, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/users/login", formData, {
        headers: { "Content-Type": "application/json" },
      });

      // ✅ Backend response-ne destructure cheythu
      const { user, token } = res.data;

      if (token && user?.role) {
        // ✅ LocalStorage update
        localStorage.setItem("token", token);
        localStorage.setItem("username", user.username);
        localStorage.setItem("email", user.email);
        localStorage.setItem("role", user.role);

        // ✅ App-level state update
        setUser({ username: user.username, email: user.email, role: user.role, token });

        // ✅ Role-based navigation
        const role = user.role.toLowerCase();
        if (role === "admin") navigate("/dashboard/admin");
        else navigate("/dashboard");
      } else {
        setError("Unexpected server response");
      }

    } catch (err) {
      console.error("Login error:", err);
      setError(err.response?.data?.message || "Invalid email or password");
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
        background: "linear-gradient(135deg, #EDE9FE 0%, #D8B4FE 50%, #C084FC 100%)",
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
          backgroundColor: "rgba(255, 255, 255, 0.25)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.25)",
          border: "1px solid rgba(255,255,255,0.3)",
        }}
      >
        <Typography
          variant="h4"
          sx={{ mb: 3, fontWeight: "bold", color: "#7C3AED" }}
        >
          Login
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <form onSubmit={handleLogin}>
          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            value={formData.email}
            onChange={handleChange}
            required
            sx={{ mb: 2, input: { color: "#5B21B6" } }}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            fullWidth
            value={formData.password}
            onChange={handleChange}
            required
            sx={{ mb: 3, input: { color: "#5B21B6" } }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{
              background: "linear-gradient(135deg, #A78BFA 0%, #8B5CF6 100%)",
              fontWeight: "bold",
              py: 1.2,
              borderRadius: 3,
              "&:hover": { background: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)" },
            }}
          >
            {loading ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "LOGIN"}
          </Button>

          <Button
            onClick={() => navigate("/register")}
            sx={{
              mt: 2,
              color: "#7C3AED",
              fontWeight: "bold",
              textTransform: "none",
              textDecoration: "underline",
            }}
          >
            Don't have an account? Register
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
