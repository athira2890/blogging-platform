// src/pages/UserHome.jsx
import React, { useEffect, useState } from "react";
import { Box, Typography, Grid, Card, CardMedia } from "@mui/material";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function UserHome() {
  const [posts, setPosts] = useState([]);

  const dashboardImages = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
    "https://images.unsplash.com/photo-1505238680356-667803448bb6?w=800",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800",
  ];

  // Optional: fetch user posts dynamically
  useEffect(() => {
    // Fetch posts later if needed
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(180deg, #A78BFA 0%, #C4B5FD 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "120px",
        paddingX: 4,
        paddingBottom: 4,
      }}
    >
      {/* Welcome Message */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn}>
        <Typography
          variant="h3"
          fontWeight="bold"
          color="#fff"
          sx={{ mb: 6, textAlign: "center" }}
        >
          Welcome to User Dashboard 💜
        </Typography>
      </motion.div>

      {/* Dashboard Image Grid */}
      <Grid container spacing={4} justifyContent="center">
        {dashboardImages.map((img, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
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
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-8px)" },
                }}
              >
                <CardMedia
                  component="img"
                  height="180"
                  image={img}
                  alt={`Dashboard Image ${index + 1}`}
                />
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Optional: display user posts only if posts exist */}
      {posts.length > 0 && (
        <Box sx={{ width: "100%", mt: 8 }}>
          <Typography
            variant="h4"
            fontWeight="bold"
            color="#fff"
            sx={{ mb: 4, textAlign: "center" }}
          >
            Your Posts
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {posts.map((post) => (
              <Grid item xs={12} sm={6} md={3} key={post._id}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: 6,
                    overflow: "hidden",
                    transition: "transform 0.3s ease",
                    "&:hover": { transform: "translateY(-8px)" },
                  }}
                >
                  {post.image && (
                    <CardMedia
                      component="img"
                      height="180"
                      image={post.image}
                      alt={post.title}
                    />
                  )}
                  <Box sx={{ p: 2 }}>
                    <Typography variant="subtitle1" fontWeight="bold" color="#fff">
                      {post.title}
                    </Typography>
                    <Typography variant="body2" color="#EDE9FE">
                      {post.content}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}
