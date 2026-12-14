import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import CreateEventPopup from "./CreateEventPopup.jsx";
import EventFilters from "./EventFilters.jsx";
import EventList from "./EventList.jsx";
import PageHeader from "./PageHeader.jsx";
import Pagination from "./Pagination.jsx";
import { EMPTY_FILTERS, filterEvents, uniqueThemes } from "../utils/events.js";
import { eventShape } from "../utils/propTypes.js";
import "../css/EventsPage.css";

/** How long a newly created event stays outlined. */
const HIGHLIGHT_MS = 4000;

/** How many events show on one page. */
const PAGE_SIZE = 10;

export default function EventsPage({
  events,
  status,
  error,
  canCreate,
  onRequireLogin,
  onCreate,
  onToggleSaved,
  onDelete,
}) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [isCreating, setIsCreating] = useState(false);
  const [highlightedId, setHighlightedId] = useState(null);
  const [page, setPage] = useState(1);

  const themes = useMemo(() => uniqueThemes(events), [events]);
  const visibleEvents = useMemo(
    () => filterEvents(events, filters),
    [events, filters],
  );

  const totalPages = Math.max(1, Math.ceil(visibleEvents.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageEvents = useMemo(
    () =>
      visibleEvents.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE,
      ),
    [visibleEvents, currentPage],
  );

  function handleFiltersChange(next) {
    setFilters(next);
    setPage(1);
  }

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
    setPage(1);
    setHighlightedId(created._id);
  }

  const emptyMessage =
    events.length === 0
      ? "there are no events yet - create the first one!"
      : "no events match these filters.";

  return (
    <>
      <PageHeader title="Events">
        <button
          type="button"
          className="events-page__create"
          onClick={() => (canCreate ? setIsCreating(true) : onRequireLogin())}
        >
          create a new event +
        </button>
      </PageHeader>

      <EventFilters
        filters={filters}
        themes={themes}
        onChange={handleFiltersChange}
      />

      <EventList
        events={pageEvents}
        status={status}
        error={error}
        emptyMessage={emptyMessage}
        highlightedId={highlightedId}
        onToggleSaved={onToggleSaved}
        onDelete={onDelete}
      />

      <Pagination
        page={currentPage}
        totalPages={totalPages}
        onChange={setPage}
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
  canCreate: PropTypes.bool.isRequired,
  onRequireLogin: PropTypes.func.isRequired,
  onCreate: PropTypes.func.isRequired,
  onToggleSaved: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
