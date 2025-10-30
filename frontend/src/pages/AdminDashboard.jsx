import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  IconButton,
  Divider,
} from "@mui/material";
import {
  Comment,
  Tag,
  People,
  Category,
  Article,
  Home,
  Create,
  AccountCircle,
  Logout,
  Menu,
} from "@mui/icons-material";
import { Routes, Route, useNavigate } from "react-router-dom";

// Import your pages
import AdminHome from "./AdminHome";
import CreateBlog from "./CreateBlog";
import AdminProfile from "./AdminProfile";
import UsersPage from "./UsersPage";
import BlogsPage from "./BlogsPage";
import CategoriesPage from "./CategoriesPage";
import TagsPage from "./TagsPage";
import CommentsPage from "./CommentsPage";

const drawerWidth = 220;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  // 🔹 Navbar Items
  const navbarItems = [
    { text: "Home", icon: <Home sx={{ color: "#6B46C1" }} />, route: "/admin" },
    { text: "Create Blog", icon: <Create sx={{ color: "#6B46C1" }} />, route: "/admin/create" },
    { text: "Admin Profile", icon: <AccountCircle sx={{ color: "#6B46C1" }} />, route: "/admin/profile" },
    { text: "Logout", icon: <Logout sx={{ color: "#6B46C1" }} />, route: "/logout" },
  ];

  // 🔹 Sidebar Items
  const sidebarItems = [
    { text: "Comments", icon: <Comment sx={{ color: "#6B46C1" }} />, route: "/admin/comments" },
    { text: "Tags", icon: <Tag sx={{ color: "#6B46C1" }} />, route: "/admin/tags" },
    { text: "Users", icon: <People sx={{ color: "#6B46C1" }} />, route: "/admin/users" },
    { text: "Categories", icon: <Category sx={{ color: "#6B46C1" }} />, route: "/admin/categories" },
    { text: "Blogs", icon: <Article sx={{ color: "#6B46C1" }} />, route: "/admin/blogs" },
  ];

  // 🔹 Sidebar Component
  const drawer = (
    <Box sx={{ textAlign: "center", mt: 2 }}>
      <Typography variant="h6" sx={{ color: "#6B46C1", mb: 2, fontWeight: "bold" }}>
        Admin Panel
      </Typography>
      <Divider />
      <List>
        {sidebarItems.map((item) => (
          <ListItemButton
            key={item.text}
            onClick={() => navigate(item.route)}
            sx={{
              "&:hover": { backgroundColor: "#EDE9FE" },
              color: "#4B0082",
            }}
          >
            {item.icon}
            <ListItemText primary={item.text} sx={{ ml: 1 }} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", backgroundColor: "#F8F5FF", minHeight: "100vh" }}>
      {/* 🔹 Navbar */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          backgroundColor: "#C7B8FF",
          color: "#4B0082",
          boxShadow: 2,
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <Menu />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            Admin Dashboard
          </Typography>
          {/* Navbar Buttons */}
          {navbarItems.map((item) => (
            <IconButton
              key={item.text}
              color="inherit"
              onClick={() => navigate(item.route)}
              sx={{ mx: 1 }}
            >
              {item.icon}
            </IconButton>
          ))}
        </Toolbar>
      </AppBar>

      {/* 🔹 Sidebar Drawer */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        {/* Desktop Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              backgroundColor: "#F3E8FF",
              borderRight: "1px solid #E0E0E0",
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* 🔹 Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          mt: 8,
          backgroundColor: "#F9F8FF",
          borderRadius: 2,
        }}
      >
        <Routes>
          <Route path="/" element={<AdminHome />} />
          <Route path="/create" element={<CreateBlog />} />
          <Route path="/profile" element={<AdminProfile />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/tags" element={<TagsPage />} />
          <Route path="/comments" element={<CommentsPage />} />
        </Routes>
      </Box>
    </Box>
  );
};


export default AdminDashboard;
