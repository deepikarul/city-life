import { useMemo } from "react";
import PropTypes from "prop-types";
import EventList from "./EventList.jsx";
import PageHeader from "./PageHeader.jsx";
import { eventShape } from "../utils/propTypes.js";

export default function SavedPage({
  events,
  status,
  error,
  onToggleSaved,
  onDelete,
}) {
  const savedEvents = useMemo(
    () => events.filter((event) => event.saved),
    [events],
  );

  return (
    <>
      <PageHeader title="Events" />
      <EventList
        events={savedEvents}
        status={status}
        error={error}
        emptyMessage="you haven't saved any events yet - star one on the events page and it will show up here."
        onToggleSaved={onToggleSaved}
        onDelete={onDelete}
      />
    </>
  );
}

SavedPage.propTypes = {
  events: PropTypes.arrayOf(eventShape).isRequired,
  status: PropTypes.oneOf(["loading", "ready", "error"]).isRequired,
  error: PropTypes.string.isRequired,
  onToggleSaved: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
