import { Outlet } from "react-router";
import AdminNavMenu from "../admin/styling/AdminNavMenu.jsx";

const AdminHome = () => {
  return (
    <div>
      <h2>Admin Home Page</h2>
      <AdminNavMenu />
      <Outlet />
    </div>
  );
};

export default AdminHome;
