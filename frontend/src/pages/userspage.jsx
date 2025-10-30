import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("http://localhost:5000/api/users/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(data);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError(err.response?.data?.message || "Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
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
      <Typography variant="h6" color="red" align="center" sx={{ mt: 5 }}>
        {error}
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        p: 4,
        backgroundColor: "#F9F8FF",
        minHeight: "90vh",
        width: "169%",
        maxWidth: "100vw", // ensure full viewport width
        overflowX: "auto", // allow horizontal scroll if table is too wide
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
        👥 Registered Users
      </Typography>

      {users.length === 0 ? (
        <Typography
          variant="h6"
          align="center"
          sx={{ color: "#6B46C1", mt: 5 }}
        >
          No users found.
        </Typography>
      ) : (
        <TableContainer
          component={Paper}
          sx={{
            backgroundColor: "#EDE9FE",
            borderRadius: 3,
            boxShadow: 3,
            width: "100%",
          }}
        >
          <Table sx={{ minWidth: 650 }}>
            <TableHead sx={{ backgroundColor: "#D8B4FE" }}>
              <TableRow>
                <TableCell sx={{ color: "#4B0082", fontWeight: "bold" }}>
                  Name
                </TableCell>
                <TableCell sx={{ color: "#4B0082", fontWeight: "bold" }}>
                  Email
                </TableCell>
                <TableCell sx={{ color: "#4B0082", fontWeight: "bold" }}>
                  Role
                </TableCell>
                <TableCell sx={{ color: "#4B0082", fontWeight: "bold" }}>
                  Joined At
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user._id}>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>
                    {new Date(user.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default UsersPage;
