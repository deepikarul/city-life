import { dayNumber, minutesOfDay, parseDate, parseTime } from "./dateTime.js";

export const EMPTY_FILTERS = { before: "", after: "", themes: [] };

const LAST = Number.POSITIVE_INFINITY;

function startKey(event) {
  const date = parseDate(event.start_date);
  const time = parseTime(event.start_time);
  return [date ? dayNumber(date) : LAST, time ? minutesOfDay(time) : LAST];
}

/** Soonest first (by start date, then start time, then name). */
export function sortEvents(events) {
  return events
    .map((event) => ({ event, key: startKey(event) }))
    .sort(
      (a, b) =>
        a.key[0] - b.key[0] ||
        a.key[1] - b.key[1] ||
        a.event.event_name.localeCompare(b.event.event_name),
    )
    .map(({ event }) => event);
}

/**
 * "after" keeps events that start on or after that day, "before" keeps events
 * that end on or before it, so the two together give a date window.
 * A date that is still being typed (or is not a real date) is ignored.
 */
export function filterEvents(events, { before, after, themes }) {
  const beforeDate = parseDate(before);
  const afterDate = parseDate(after);
  const beforeDay = beforeDate ? dayNumber(beforeDate) : null;
  const afterDay = afterDate ? dayNumber(afterDate) : null;

  return events.filter((event) => {
    if (themes.length > 0 && !themes.includes(event.theme)) {
      return false;
    }
    if (afterDay !== null) {
      const start = parseDate(event.start_date);
      if (!start || dayNumber(start) < afterDay) {
        return false;
      }
    }
    if (beforeDay !== null) {
      const end = parseDate(event.end_date);
      if (!end || dayNumber(end) > beforeDay) {
        return false;
      }
    }
    return true;
  });
}

export const uniqueThemes = (events) =>
  [...new Set(events.map((event) => event.theme))].sort((a, b) =>
    a.localeCompare(b),
  );
