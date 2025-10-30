import React from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Paper,
} from "@mui/material";

const cards = [
  { title: "Creative Writing", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=60" },
  { title: "Technology", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60" },
  { title: "Nature Blogs", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60" },
  { title: "Travel Diaries", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60" },
  { title: "Food Stories", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=60" },
  { title: "Inspiration", img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=60" },
];

const AdminHome = () => {
  return (
    <Box sx={{ mt: 2 }}>
      {/* Lavender Welcome Banner */}
      <Paper
        elevation={3}
        sx={{
          backgroundColor: "#EDE9FE",
          p: 4,
          textAlign: "center",
          mb: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            color: "#4B0082",
            mb: 1,
          }}
        >
          🌸 Welcome to Admin Dashboard 🌸
        </Typography>
        <Typography variant="body1" sx={{ color: "#6B46C1" }}>
          Manage blogs, users, and categories with ease!
        </Typography>
      </Paper>

      {/* 6 Image Cards (3 + 3 layout) */}
      <Grid container spacing={3}>
        {cards.map((card, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                boxShadow: 3,
                borderRadius: 3,
                overflow: "hidden",
                backgroundColor: "#F5F3FF",
                transition: "transform 0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={card.img}
                alt={card.title}
              />
              <CardContent>
                <Typography
                  variant="h6"
                  align="center"
                  sx={{
                    color: "#4B0082",
                    fontWeight: "bold",
                  }}
                >
                  {card.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AdminHome;

