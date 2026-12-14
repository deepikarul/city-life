import { Navigate, Outlet, useLocation } from "react-router-dom";
import { userShape } from "../utils/propTypes.js";

/** Sends guests to the login page, then back to where they were headed. */
export default function RequireAuth({ user }) {
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

RequireAuth.propTypes = {
  user: userShape,
};
