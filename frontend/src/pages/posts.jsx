// src/components/Posts.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({}); // track comment per post

  // Fetch posts from backend
  const fetchPosts = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/posts");
      setPosts(data);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Handle adding a comment
  const handleAddComment = async (postId) => {
    if (!commentText[postId]) return;
    try {
      await axios.put(
        `http://localhost:5000/api/posts/comment/${postId}`,
        { comment: commentText[postId] },
        { headers: { "Content-Type": "application/json" } }
      );
      setCommentText({ ...commentText, [postId]: "" }); // clear input
      fetchPosts(); // refresh posts to show new comment
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "20px" }}>
      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        posts.map((post) => (
          <div
            key={post._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "20px",
              background: "#f9f9f9",
            }}
          >
            <h2>{post.title}</h2>
            <p>{post.content}</p>

                        {/* Image */}
            {post.image && (
              <img
                src={`http://localhost:5000${post.image}`}
                alt={post.title}
                style={{
                  maxWidth: "100%",
                  borderRadius: "8px",
                  marginTop: "15px",
                }}
              />
            )}


            {/* Comments */}
            <div style={{ marginTop: "10px" }}>
              <h4>Comments:</h4>
              {post.comments && post.comments.length > 0 ? (
                post.comments.map((c, idx) => (
                  <p key={idx}>
                    <strong>{c.userId?.slice(0, 8)}:</strong> {c.comment}
                  </p>
                ))
              ) : (
                <p>No comments yet.</p>
              )}
            </div>

            {/* Add Comment */}
            <div style={{ marginTop: "10px" }}>
              <input
                type="text"
                placeholder="Add a comment..."
                value={commentText[post._id] || ""}
                onChange={(e) =>
                  setCommentText({ ...commentText, [post._id]: e.target.value })
                }
                style={{
                  padding: "8px",
                  width: "80%",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                }}
              />
              <button
                onClick={() => handleAddComment(post._id)}
                style={{
                  padding: "8px 12px",
                  marginLeft: "5px",
                  borderRadius: "4px",
                  border: "none",
                  background: "#6b46c1",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Add
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Posts;
