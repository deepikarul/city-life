import PropTypes from "prop-types";
import Event from "./Event.jsx";
import { eventShape } from "../utils/propTypes.js";
import "../css/EventList.css";

export default function EventList({
  events,
  status,
  error,
  emptyMessage,
  highlightedId = null,
  onToggleSaved,
  onDelete,
}) {
  if (status === "loading") {
    return (
      <p className="event-list__message" role="status">
        loading events...
      </p>
    );
  }

  if (status === "error") {
    return (
      <p className="event-list__message" role="alert">
        {error}
      </p>
    );
  }

  return (
    <>
      {error && (
        <p
          className="event-list__message event-list__message--error"
          role="alert"
        >
          {error}
        </p>
      )}

      {events.length === 0 ? (
        <p className="event-list__message">{emptyMessage}</p>
      ) : (
        <ul className="event-list">
          {events.map((event) => (
            <li key={event._id}>
              <Event
                event={event}
                highlighted={event._id === highlightedId}
                onToggleSaved={onToggleSaved}
                onDelete={onDelete}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

EventList.propTypes = {
  events: PropTypes.arrayOf(eventShape).isRequired,
  status: PropTypes.oneOf(["loading", "ready", "error"]).isRequired,
  error: PropTypes.string.isRequired,
  emptyMessage: PropTypes.string.isRequired,
  highlightedId: PropTypes.string,
  onToggleSaved: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
