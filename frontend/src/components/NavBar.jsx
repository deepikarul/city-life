import PropTypes from "prop-types";
import { Link, NavLink } from "react-router-dom";
import "../css/NavBar.css";

export default function NavBar({ isLoggedIn, onLogout }) {
  return (
    <nav className="nav-bar" aria-label="Main">
      {isLoggedIn ? (
        <button type="button" className="nav-bar__logout" onClick={onLogout}>
          logout
        </button>
      ) : (
        <Link to="/login" className="nav-bar__logout">
          login
        </Link>
      )}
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
  isLoggedIn: PropTypes.bool.isRequired,
  onLogout: PropTypes.func.isRequired,
};
