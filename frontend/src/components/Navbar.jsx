import React from "react";
import { Box, Button } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  // ✅ Show navbar ONLY on home page
  if (location.pathname !== "/") return null;

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        px: 0, // move slightly left
        py: 2,
        background: "transparent",
        position: "absolute",
        top: 0,
        width: "100%",
        zIndex: 10,
      }}
    >
      <Button
        component={Link}
        to="/"
        sx={{ mx: 1, color: "#fff", fontWeight: "bold", textTransform: "none" }}
      >
        Home
      </Button>

      <Button
        component={Link}
        to="/login"
        sx={{
          mx: 1,
          color: "#fff",
          backgroundColor: "rgba(139, 92, 246, 0.9)",
          borderRadius: "8px",
          textTransform: "none",
          "&:hover": { backgroundColor: "#7C3AED" },
        }}
      >
        Login
      </Button>

      <Button
        component={Link}
        to="/register"
        sx={{
          mx: 1,
          color: "#fff",
          backgroundColor: "rgba(139, 92, 246, 0.9)",
          borderRadius: "8px",
          textTransform: "none",
          "&:hover": { backgroundColor: "#7C3AED" },
        }}
      >
        Register
      </Button>
    </Box>
  );
};

export default Navbar;

