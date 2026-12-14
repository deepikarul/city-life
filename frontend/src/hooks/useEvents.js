import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createEvent,
  deleteEvent,
  fetchEvents,
  updateEvent,
} from "../utils/api.js";
import { sortEvents } from "../utils/events.js";

export default function useEvents(user, onUnauthorized) {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  /** undefined while we still don't know who is logged in. */
  const userId = user === undefined ? undefined : (user?.id ?? null);

  /** Guests load the same list (nothing saved); it reloads on login/logout. */
  useEffect(() => {
    if (userId === undefined) {
      return undefined;
    }

    let active = true;
    setStatus("loading");
    setError("");
    fetchEvents()
      .then((loaded) => {
        if (active) {
          setEvents(loaded);
          setStatus("ready");
        }
      })
      .catch((failure) => {
        if (!active) {
          return;
        }
        if (failure.status === 401) {
          onUnauthorized();
        } else {
          setError(failure.message);
          setStatus("error");
        }
      });

    return () => {
      active = false;
      setEvents([]);
    };
  }, [userId, onUnauthorized]);

  const handleFailure = useCallback(
    (failure) => {
      if (failure.status === 401) {
        onUnauthorized();
      } else {
        setError(failure.message);
      }
    },
    [onUnauthorized],
  );

  /** CREATE */
  const addEvent = useCallback(
    async (fields) => {
      try {
        const created = await createEvent(fields);
        setEvents((current) => [...current, created]);
        return created;
      } catch (failure) {
        if (failure.status === 401) {
          onUnauthorized();
        }
        throw failure;
      }
    },
    [onUnauthorized],
  );

  /** UPDATE */
  const toggleSaved = useCallback(
    async (event) => {
      setError("");
      try {
        const updated = await updateEvent(event._id, { saved: !event.saved });
        setEvents((current) =>
          current.map((item) => (item._id === updated._id ? updated : item)),
        );
      } catch (failure) {
        handleFailure(failure);
      }
    },
    [handleFailure],
  );

  /** DELETE */
  const removeEvent = useCallback(
    async (event) => {
      setError("");
      try {
        await deleteEvent(event._id);
      } catch (failure) {
        if (failure.status !== 404) {
          handleFailure(failure);
          return;
        }
      }
      setEvents((current) => current.filter((item) => item._id !== event._id));
    },
    [handleFailure],
  );

  const sortedEvents = useMemo(() => sortEvents(events), [events]);

  return {
    events: sortedEvents,
    status,
    error,
    addEvent,
    toggleSaved,
    removeEvent,
  };
}
