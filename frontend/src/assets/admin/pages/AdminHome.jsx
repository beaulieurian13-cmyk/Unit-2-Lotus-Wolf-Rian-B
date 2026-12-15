import { Outlet } from "react-router";
import AdminNavMenu from "../components/AdminNavMenu.jsx";
import "../styling/Admin.css";

const AdminHome = () => {
  return (
    <div className="admin-home">
      <h2>Admin Home Page</h2>
      <AdminNavMenu />
      <Outlet />
    </div>
  );
};

export default AdminHome;
