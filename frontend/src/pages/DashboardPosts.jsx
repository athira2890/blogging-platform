import React, { useEffect, useState } from "react";
import { Grid, Typography } from "@mui/material";
import axios from "axios";
import PostCard from "../components/PostCard";

const DashboardPosts = ({ user }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/posts", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setPosts(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err.response?.data || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) return <Typography>Loading posts...</Typography>;
  if (!posts.length) return <Typography>No posts found!</Typography>;

  return (
    <Grid container spacing={2}>
      {posts.map((post) => (
        <Grid item key={post._id} xs={12} sm={6} md={4}>
          <PostCard post={post} user={user} fetchPosts={fetchPosts} />
        </Grid>
      ))}
    </Grid>
  );
};

export default DashboardPosts;
