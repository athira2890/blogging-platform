import { Link } from "react-router-dom";

const AdminNavbar = () => {
  return (
    <nav className="bg-purple-400 text-white shadow-md flex justify-between items-center px-8 py-3">
      <h1 className="text-xl font-bold">Admin Dashboard</h1>
      <div className="space-x-6 text-sm font-medium">
        <Link to="/dashboard/admin">Home</Link>
        <Link to="/dashboard/admin/create">Create Blog</Link>
        <Link to="/dashboard/admin/profile">Admin Profile</Link>
        <Link to="/logout">Logout</Link>
      </div>
    </nav>
  );
};

export default AdminNavbar;
