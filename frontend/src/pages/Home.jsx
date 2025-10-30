// src/pages/Home.jsx
import React from "react";
import {
  Box,
  Typography,
  Button,
  Chip,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ArticleIcon from "@mui/icons-material/Article";

const posts = [
  {
    id: 1,
    title: "Exploring Lavender Fields",
    excerpt: "A journey through beautiful lavender farms.",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800",
  },
  {
    id: 2,
    title: "Writing Tips for Beginners",
    excerpt: "How to start your blogging journey.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },
  {
    id: 3,
    title: "Travel Diaries: Europe",
    excerpt: "Experience Europe like never before.",
    image:
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=800",
  },
  {
    id: 4,
    title: "Healthy Recipes",
    excerpt: "Delicious meals you can cook at home.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800",
  },
];

const categories = ["Travel", "Food", "Lifestyle", "Technology", "Health"];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
     minHeight: "100vh",
    width: "120%",
    position: "relative",
    background: "linear-gradient(180deg, #A78BFA 0%, #C4B5FD 100%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    overflowX: "hidden",
    margin: 0,
    padding: 0,
      }}
    >
      {/* 🌸 Hero Section */}
      <Box
        sx={{
          textAlign: "center",
          mt: 10,
          mb: 6,
          px: 2,
        }}
      >
        <motion.div initial="hidden" animate="visible" variants={fadeIn}>
          <Typography
            variant="h3"
            sx={{ fontWeight: "bold", color: "#fff", mb: 2 }}
          >
            Welcome to Blogosphere 💜
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "#f3e8ff",
              mb: 4,
              maxWidth: "600px",
              textAlign: "center",
              mx: "auto",
            }}
          >
            Discover stories, share ideas, and connect with passionate writers
            around the world.
          </Typography>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.3 }}
        >
          <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 2 }}>
            <Button
              component={Link}
              to="/login"
              variant="contained"
              sx={{
                backgroundColor: "#8B5CF6",
                "&:hover": { backgroundColor: "#7C3AED" },
              }}
            >
              Login
            </Button>
            <Button
              component={Link}
              to="/register"
              variant="contained"
              sx={{
                backgroundColor: "#3B82F6",
                "&:hover": { backgroundColor: "#2563EB" },
              }}
            >
              Register
            </Button>
          </Box>
        </motion.div>
      </Box>

      {/* 🌿 Categories */}
      <Box
        sx={{
          width: "100%",
          mb: 6,
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 1.5,
        }}
      >
        {categories.map((cat, idx) => (
          <Chip
            key={idx}
            label={cat}
            sx={{
              backgroundColor: "#A78BFA",
              color: "#fff",
              fontWeight: "bold",
            }}
          />
        ))}
      </Box>

      {/* 📰 Latest Posts */}
      <Box sx={{ width: "100%", px: 3, pb: 8 }}>
        <Grid container spacing={4} justifyContent="center">
          {posts.map((post, index) => (
            <Grid item key={post.id} xs={12} sm={6} md={3}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index }}
              >
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: 6,
                    overflow: "hidden",
                    backgroundColor: "#C4B5FD",
                    minHeight: 320,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transition: "transform 0.3s ease",
                    "&:hover": { transform: "translateY(-8px)" },
                  }}
                >
                  {post.image ? (
                    <CardMedia
                      component="img"
                      height="180"
                      image={post.image}
                      alt={post.title}
                    />
                  ) : (
                    <ArticleIcon
                      sx={{ fontSize: 60, color: "#6D28D9", m: 4 }}
                    />
                  )}
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      color="#fff"
                    >
                      {post.title}
                    </Typography>
                    <Typography variant="body2" color="#EDE9FE">
                      {post.excerpt}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Home;
