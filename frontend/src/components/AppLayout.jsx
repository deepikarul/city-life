import PropTypes from "prop-types";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar.jsx";
import { userShape } from "../utils/propTypes.js";
import "../css/AppLayout.css";

export default function AppLayout({ user, onLogout }) {
  return (
    <>
      <NavBar isLoggedIn={Boolean(user)} onLogout={onLogout} />
      <main className="app-layout__content">
        <Outlet />
      </main>
    </>
  );
}

AppLayout.propTypes = {
  user: userShape,
  onLogout: PropTypes.func.isRequired,
};
