import { NavLink } from "react-router";

const AdminNavMenu = () => {
  return (
    <nav className="admin-nav">
      <ul className="nav-menu">
        <li>
          <NavLink className="link" to="/admin/applications">
            Applicants
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default AdminNavMenu;
