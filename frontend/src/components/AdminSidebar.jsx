import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <aside className="w-56 bg-purple-100 text-gray-800 p-5 h-full border-r border-purple-200">
      <ul className="space-y-4 font-medium">
        <li><Link to="/dashboard/admin/users" className="hover:text-purple-600">Users</Link></li>
        <li><Link to="/dashboard/admin/blogs" className="hover:text-purple-600">Blogs</Link></li>
        <li><Link to="/dashboard/admin/categories" className="hover:text-purple-600">Categories</Link></li>
        <li><Link to="/dashboard/admin/tags" className="hover:text-purple-600">Tags</Link></li>
        <li><Link to="/dashboard/admin/comments" className="hover:text-purple-600">Comments</Link></li>
      </ul>
    </aside>
  );
};

export default AdminSidebar;
