import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import CreateEventPopup from "./CreateEventPopup.jsx";
import EventFilters from "./EventFilters.jsx";
import EventList from "./EventList.jsx";
import PageHeader from "./PageHeader.jsx";
import { EMPTY_FILTERS, filterEvents, uniqueThemes } from "../utils/events.js";
import { eventShape } from "../utils/propTypes.js";
import "../css/EventsPage.css";

/** How long a newly created event stays outlined. */ 
const HIGHLIGHT_MS = 4000;

export default function EventsPage({
  events,
  status,
  error,
  onCreate,
  onToggleSaved,
  onDelete,
}) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [isCreating, setIsCreating] = useState(false);
  const [highlightedId, setHighlightedId] = useState(null);

  const themes = useMemo(() => uniqueThemes(events), [events]);
  const visibleEvents = useMemo(
    () => filterEvents(events, filters),
    [events, filters]
  );

  useEffect(() => {
    if (!highlightedId) {
      return undefined;
    }
    const timer = setTimeout(() => setHighlightedId(null), HIGHLIGHT_MS);
    return () => clearTimeout(timer);
  }, [highlightedId]);

  async function handleCreate(fields) {
    const created = await onCreate(fields);
    setFilters(EMPTY_FILTERS);
    setHighlightedId(created._id);
  }

  const emptyMessage =
    events.length === 0
      ? "there are no events yet - create the first one!"
      : "no events match these filters.";

  return (
    <>
      <PageHeader title="events">
        <button
          type="button"
          className="events-page__create"
          onClick={() => setIsCreating(true)}
        >
          create a new event
        </button>
      </PageHeader>

      <EventFilters filters={filters} themes={themes} onChange={setFilters} />

      <EventList
        events={visibleEvents}
        status={status}
        error={error}
        emptyMessage={emptyMessage}
        highlightedId={highlightedId}
        onToggleSaved={onToggleSaved}
        onDelete={onDelete}
      />

      {isCreating && (
        <CreateEventPopup
          themes={themes}
          onCreate={handleCreate}
          onClose={() => setIsCreating(false)}
        />
      )}
    </>
  );
}

EventsPage.propTypes = {
  events: PropTypes.arrayOf(eventShape).isRequired,
  status: PropTypes.oneOf(["loading", "ready", "error"]).isRequired,
  error: PropTypes.string.isRequired,
  onCreate: PropTypes.func.isRequired,
  onToggleSaved: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
