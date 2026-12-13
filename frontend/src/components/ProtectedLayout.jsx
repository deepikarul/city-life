import PropTypes from "prop-types";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import NavBar from "./NavBar.jsx";
import { userShape } from "../utils/propTypes.js";
import "../css/ProtectedLayout.css";

export default function ProtectedLayout({ user, onLogout }) {
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return (
    <>
      <NavBar onLogout={onLogout} />
      <main className="protected-layout__content">
        <Outlet />
      </main>
    </>
  );
}

ProtectedLayout.propTypes = {
  user: userShape,
  onLogout: PropTypes.func.isRequired,
};
