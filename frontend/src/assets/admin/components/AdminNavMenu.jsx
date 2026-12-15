import { NavLink } from "react-router";

const AdminNavMenu = () => {
  return (
    <nav className="admin-nav">
      <ul className="nav-menu">
        <li>
          <NavLink className="admin-home-link" to="/admin" end>
            <img
              src={`${import.meta.env.BASE_URL}LotusWolfFoundationIcon.png`}
              alt="Admin home"
            />
          </NavLink>
        </li>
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
