import { Outlet } from "react-router";
import AdminNavMenu from "../admin/styling/AdminNavMenu.jsx";

const AdminHome = () => {
  return (
    <div>
      <h1>Admin Home Page</h1>
      <AdminNavMenu />
      <Outlet />
    </div>
  );
};

export default AdminHome;
