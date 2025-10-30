import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

// 🌸 Components & Pages
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";
import AllPosts from "./pages/AllPosts";
import MyPosts from "./pages/MyPosts";
import Profile from "./pages/Profile";
import Userhome from "./pages/userhome";
import Dashboard from "./pages/Dashboard"; // regular user dashboard
import AdminDashboard from "./pages/AdminDashboard"; // admin dashboard


function App() {
  const [user, setUser] = useState(null);

  // ✅ Load user from localStorage when app loads
  useEffect(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    const email = localStorage.getItem("email");
    const role = localStorage.getItem("role");
    if (token && username) {
      setUser({ username, email, role, token });
    }
  }, []);

  return (
    <>
      

      <Router>
        <Navbar />

        <Routes>
          {/* 🌿 Public Routes */}
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/" element={<Home user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />

          {/* 🌸 Protected Dashboard Routes */}
          <Route
            path="/dashboard/*"
            element={
              user ? (
                user.role === "admin" ? (
                  <AdminDashboard />
                ) : (
                  <Dashboard user={user} />
                )
              ) : (
                <Navigate to="/login" />
              )
            }
          >
            {/* Nested routes for regular user dashboard */}
            <Route index element={<Userhome />} />
            <Route path="create" element={<CreatePost user={user} />} />
            <Route path="mine" element={<MyPosts user={user} />} />
            <Route path="all" element={<AllPosts />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* 🚫 Catch-all Route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
