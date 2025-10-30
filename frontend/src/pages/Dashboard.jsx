// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Avatar,
  IconButton,
  Grid,
  TextField,
  MenuItem,
} from "@mui/material";
import { deepPurple } from "@mui/material/colors";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import axios from "axios";

import HomeIcon from "@mui/icons-material/Home";
import PostAddIcon from "@mui/icons-material/PostAdd";
import ListAltIcon from "@mui/icons-material/ListAlt";
import LogoutIcon from "@mui/icons-material/Logout";
import PostCard from "../components/PostCard";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sort, setSort] = useState("date");
  const [userData, setUserData] = useState(null);

  const token = localStorage.getItem("token");

  // ✅ Fetch user profile data
  const fetchUserData = async () => {
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:5000/api/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUserData(res.data);
      // Save username/email locally if needed
      localStorage.setItem("username", res.data.username);
      localStorage.setItem("email", res.data.email);
    } catch (err) {
      console.error("Error fetching user data:", err);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const username = userData?.username || "User";
  const user = { username, token };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    localStorage.removeItem("role");
    navigate("/login");
  };

  // Fetch posts
  const fetchPosts = async (endpoint = "") => {
    if (!token) return;
    try {
      const res = await axios.get(`http://localhost:5000/api/posts/${endpoint}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(res.data);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
      setPosts([]);
    }
  };

  useEffect(() => {
    if (location.pathname.includes("/dashboard/all")) fetchPosts("");
    else if (location.pathname.includes("/dashboard/mine")) fetchPosts("mine");
    else setPosts([]);
  }, [location.pathname]);

  // Search / filter / sort
  const handleFilter = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/posts?q=${search}&category=${categoryFilter}&sort=${sort}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPosts(res.data);
    } catch (err) {
      console.error("Failed to filter posts:", err);
      setPosts([]);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", width: "100vw", display: "flex", flexDirection: "column", bgcolor: "#f3e5f5" }}>
      {/* NAVBAR */}
      <AppBar position="static" sx={{ background: "linear-gradient(90deg, #A78BFA 0%, #8B5CF6 50%, #7C3AED 100%)" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", color: "#F3E8FF" }}>
            Blogosphere 💜
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Button startIcon={<HomeIcon />} onClick={() => navigate("/dashboard")} sx={{ color: "#EDE9FE", textTransform: "none" }}>
              Home
            </Button>
            <Button startIcon={<PostAddIcon />} onClick={() => navigate("/dashboard/create")} sx={{ color: "#EDE9FE", textTransform: "none" }}>
              Create Post
            </Button>
            <Button startIcon={<ListAltIcon />} onClick={() => navigate("/dashboard/all")} sx={{ color: "#EDE9FE", textTransform: "none" }}>
              All Posts
            </Button>
            <Button startIcon={<ListAltIcon />} onClick={() => navigate("/dashboard/mine")} sx={{ color: "#EDE9FE", textTransform: "none" }}>
              My Posts
            </Button>
            <Button onClick={() => navigate("/dashboard/profile")} sx={{ color: "#EDE9FE", textTransform: "none" }}>
              Profile
            </Button>

            {/* USER INFO */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, ml: 2 }}>
              <Avatar sx={{ bgcolor: deepPurple[300], width: 36, height: 36 }}>
                {username.charAt(0).toUpperCase()}
              </Avatar>
              <Typography sx={{ color: "#EDE9FE" }}>{username}</Typography>
              <IconButton onClick={handleLogout} sx={{ color: "#F3E8FF" }}>
                <LogoutIcon />
              </IconButton>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      {/* CONTENT AREA */}
      <Box sx={{ flexGrow: 1, width: "100%", p: 2 }}>
        {/* FILTER / SEARCH BAR */}
        {(location.pathname.includes("/dashboard/all") || location.pathname.includes("/dashboard/mine")) && (
          <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
            <TextField placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} size="small" />
            <TextField select label="Category" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} size="small">
              <MenuItem value="">All</MenuItem>
              <MenuItem value="tech">Tech</MenuItem>
              <MenuItem value="life">Life</MenuItem>
              <MenuItem value="news">News</MenuItem>
            </TextField>
            <TextField select label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} size="small">
              <MenuItem value="date">Date</MenuItem>
              <MenuItem value="likes">Likes</MenuItem>
            </TextField>
            <Button variant="contained" onClick={handleFilter}>
              Apply
            </Button>
          </Box>
        )}

        {/* POSTS GRID */}
        {(location.pathname.includes("/dashboard/all") || location.pathname.includes("/dashboard/mine")) && (
          <>
            {posts.length === 0 ? (
              <Typography variant="h6" sx={{ mt: 4 }}>
                No posts found!
              </Typography>
            ) : (
              <Grid container spacing={2}>
                {posts.map((post) => (
                  <Grid item xs={12} sm={6} md={4} key={post._id}>
                    <PostCard
                      post={post}
                      user={user}
                      fetchPosts={() => fetchPosts(location.pathname.includes("/mine") ? "mine" : "")}
                    />
                  </Grid>
                ))}
              </Grid>
            )}
          </>
        )}

        {/* Outlet for nested routes */}
        <Outlet context={{ user }} />
      </Box>
    </Box>
  );
};

export default Dashboard;
