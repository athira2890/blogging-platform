// src/pages/AllPosts.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "../components/PostCard";

export default function AllPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user")); // assuming user object stored

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/posts", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setPosts(res.data);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) return <div>Loading posts...</div>;
  if (!posts.length) return <div>No posts found</div>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: 16 }}>
      {posts.map((post) => (
        <PostCard key={post._id} post={post} user={user} fetchPosts={fetchPosts} />
      ))}
    </div>
  );
}
