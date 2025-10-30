import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, Avatar, CircularProgress, Paper } from "@mui/material";

const AdminProfile = () => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminProfile = async () => {
      try {
        const token = localStorage.getItem("token"); // token saved at login
        const { data } = await axios.get("http://localhost:5000/api/admin/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setAdmin(data);
      } catch (error) {
        console.error("Profile fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminProfile();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!admin) {
    return (
      <Typography variant="h6" align="center" sx={{ mt: 5, color: "red" }}>
        Unauthorized or session expired. Please log in again.
      </Typography>
    );
  }

  return (
    <Box sx={{ p: 5, display: "flex", justifyContent: "center" }}>
      <Paper
        elevation={5}
        sx={{
          p: 4,
          bgcolor: "#f3e8ff",
          borderRadius: 4,
          width: "400px",
          textAlign: "center",
        }}
      >
        <Avatar
          alt={admin.name}
          sx={{
            width: 100,
            height: 100,
            margin: "0 auto",
            bgcolor: "#b388eb",
            fontSize: 40,
          }}
        >
          {admin.name ? admin.name.charAt(0).toUpperCase() : "A"}
        </Avatar>

        <Typography variant="h5" sx={{ mt: 2, color: "#4b0082" }}>
          {admin.name}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          {admin.email}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, color: "gray" }}>
          Role: {admin.role}
        </Typography>
      </Paper>
    </Box>
  );
};

export default AdminProfile;
