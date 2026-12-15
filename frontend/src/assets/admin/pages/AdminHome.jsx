import { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import AuthContext from "../../../context/AuthContext.js";
import AdminNavMenu from "../components/AdminNavMenu.jsx";
import "../styling/Admin.css";

const AdminHome = () => {
  const { auth } = useContext(AuthContext);

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="admin-home">
      <h2>Admin Home Page</h2>
      <AdminNavMenu />
      <Outlet />
    </div>
  );
};

export default AdminHome;
