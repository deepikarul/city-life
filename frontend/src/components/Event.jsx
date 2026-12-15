import { memo, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import DeleteEventPopup from "./DeleteEventPopup.jsx";
import { toDateTimeAttribute } from "../utils/dateTime.js";
import { eventShape } from "../utils/propTypes.js";
import "../css/Event.css";

function Event({ event, highlighted = false, onToggleSaved, onDelete }) {
  const {
    event_name: name,
    theme,
    start_date: startDate,
    end_date: endDate,
    start_time: startTime,
    end_time: endTime,
    saved,
    mine,
  } = event;
  const card = useRef(null);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  useEffect(() => {
    if (highlighted) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      card.current?.scrollIntoView({
        block: "center",
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  }, [highlighted]);

  const isSingleDay = startDate === endDate;

  return (
    <article
      ref={card}
      className={highlighted ? "event event--highlighted" : "event"}
    >
      <header className="event__heading">
        <h2 className="event__name">{name}</h2>
        <span className="event__theme">{theme}</span>
      </header>

      <p className="event__when">
        <time dateTime={toDateTimeAttribute(startDate, startTime)}>
          {startDate} {startTime}
        </time>
        {" - "}
        <time dateTime={toDateTimeAttribute(endDate, endTime)}>
          {isSingleDay ? endTime : `${endDate} ${endTime}`}
        </time>
      </p>

      <div className="event__actions">
        <button
          type="button"
          className="event__action event__save"
          aria-pressed={saved}
          aria-label={`Save ${name}`}
          title={saved ? "Remove from saved" : "Save this event"}
          onClick={() => onToggleSaved(event)}
        >
          <svg
            className="event__icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        </button>

        {mine && (
          <button
            type="button"
            className="event__action event__delete"
            aria-label={`Delete ${name}`}
            title="Delete this event"
            onClick={() => setIsConfirmingDelete(true)}
          >
            <svg
              className="event__icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M3 6h18" />
              <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
            </svg>
          </button>
        )}
      </div>

      {isConfirmingDelete && (
        <DeleteEventPopup
          onConfirm={() => onDelete(event)}
          onClose={() => setIsConfirmingDelete(false)}
        />
      )}
    </article>
  );
}

Event.propTypes = {
  event: eventShape.isRequired,
  highlighted: PropTypes.bool,
  onToggleSaved: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default memo(Event);
