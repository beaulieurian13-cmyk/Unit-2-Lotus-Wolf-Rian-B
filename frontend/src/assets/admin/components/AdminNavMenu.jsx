import { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import AuthContext from "../../../context/AuthContext.js";
import Button from "../../component/application/form-structure/FormButton.jsx";

const AdminNavMenu = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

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
        <li className="admin-links">
          <NavLink className="link" to="/admin/applications">
            Applications
          </NavLink>
          <Button
            id="logout"
            type="button"
            label="Log Out"
            classes="logout-button"
            handleClick={handleLogout}
          />
        </li>
      </ul>
    </nav>
  );
};

export default AdminNavMenu;
