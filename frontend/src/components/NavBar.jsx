import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import "../css/NavBar.css";

export default function NavBar({ onLogout }) {
  return (
    <nav className="nav-bar" aria-label="Main">
      <button type="button" className="nav-bar__logout" onClick={onLogout}>
        logout
      </button>
      <ul className="nav-bar__links">
        <li>
          <NavLink to="/saved">saved</NavLink>
        </li>
        <li>
          <NavLink to="/events">events</NavLink>
        </li>
      </ul>
    </nav>
  );
}

NavBar.propTypes = {
  onLogout: PropTypes.func.isRequired,
};
