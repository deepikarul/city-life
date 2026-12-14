import { useCallback, useEffect, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import LoginPage from "./components/LoginPage.jsx";
import RegisterPage from "./components/RegisterPage.jsx";
import AppLayout from "./components/AppLayout.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import EventsPage from "./components/EventsPage.jsx";
import SavedPage from "./components/SavedPage.jsx";
import useEvents from "./hooks/useEvents.js";
import { fetchCurrentUser, logout } from "./utils/api.js";
import "./css/App.css";

function App() {
  /** undefined = still asking the server who is logged in, null = nobody. */
  const [user, setUser] = useState(undefined);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    fetchCurrentUser()
      .then((current) => active && setUser(current))
      .catch(() => active && setUser(null));
    return () => {
      active = false;
    };
  }, []);

  const handleUnauthorized = useCallback(() => setUser(null), []);

  const handleLogout = useCallback(async () => {
    try {
      await logout();
    } catch {
      /** Even if the request fails, leave the logged-in screens. */
    }
    setUser(null);
  }, []);

  const { events, status, error, addEvent, toggleSaved, removeEvent } =
    useEvents(user, handleUnauthorized);

  /** Guests can browse; anything that changes data sends them to log in. */
  const goToLogin = useCallback(
    () => navigate("/login", { state: { from: location.pathname } }),
    [navigate, location.pathname],
  );
  const requireLogin = (action) => (user ? action : goToLogin);

  if (user === undefined) {
    return (
      <p className="app-status" role="status">
        loading...
      </p>
    );
  }

  const afterLogin = location.state?.from ?? "/events";

  return (
    <Routes>
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to={afterLogin} replace />
          ) : (
            <LoginPage onLogin={setUser} />
          )
        }
      />
      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/events" replace />
          ) : (
            <RegisterPage onRegister={setUser} />
          )
        }
      />

      <Route element={<AppLayout user={user} onLogout={handleLogout} />}>
        <Route
          path="/events"
          element={
            <EventsPage
              events={events}
              status={status}
              error={error}
              canCreate={Boolean(user)}
              onRequireLogin={goToLogin}
              onCreate={addEvent}
              onToggleSaved={requireLogin(toggleSaved)}
              onDelete={requireLogin(removeEvent)}
            />
          }
        />
        <Route element={<RequireAuth user={user} />}>
          <Route
            path="/saved"
            element={
              <SavedPage
                events={events}
                status={status}
                error={error}
                onToggleSaved={toggleSaved}
                onDelete={removeEvent}
              />
            }
          />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/events" replace />} />
    </Routes>
  );
}

App.propTypes = {};

export default App;
