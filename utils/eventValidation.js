export const EVENT_FIELDS = [
  "event_name",
  "theme",
  "start_date",
  "end_date",
  "start_time",
  "end_time",
];

const NAME_MAX = 100;
const THEME_MAX = 50;
const DATE_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})$/;
const TIME_PATTERN = /^(\d{2}):(\d{2}) (AM|PM)$/;

function parseDate(text) {
  const match = DATE_PATTERN.exec(text);
  if (!match) {
    return null;
  }
  const month = Number(match[1]);
  const day = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  const isRealDay =
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
  return isRealDay ? date.getTime() : null;
}

function parseTime(text) {
  const match = TIME_PATTERN.exec(text);
  if (!match) {
    return null;
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 1 || hours > 12 || minutes > 59) {
    return null;
  }
  return (hours % 12) * 60 + minutes + (match[3] === "PM" ? 12 * 60 : 0);
}

export function sanitizeEventFields(input) {
  const fields = {};
  for (const key of EVENT_FIELDS) {
    const value = input?.[key];
    if (value === undefined) {
      continue;
    }
    fields[key] =
      typeof value === "string" ? value.trim().replace(/\s+/g, " ") : value;
  }
  if (typeof fields.theme === "string") {
    fields.theme = fields.theme.toLowerCase();
  }
  return fields;
}

export function validateEvent(event) {
  const errors = {};

  if (typeof event.event_name !== "string" || event.event_name === "") {
    errors.event_name = "Event name is required.";
  } else if (event.event_name.length > NAME_MAX) {
    errors.event_name = `Event name must be ${NAME_MAX} characters or fewer.`;
  }

  if (typeof event.theme !== "string" || event.theme === "") {
    errors.theme = "Theme is required.";
  } else if (event.theme.length > THEME_MAX) {
    errors.theme = `Theme must be ${THEME_MAX} characters or fewer.`;
  }

  const startDate =
    typeof event.start_date === "string" ? parseDate(event.start_date) : null;
  const endDate =
    typeof event.end_date === "string" ? parseDate(event.end_date) : null;
  const startTime =
    typeof event.start_time === "string" ? parseTime(event.start_time) : null;
  const endTime =
    typeof event.end_time === "string" ? parseTime(event.end_time) : null;

  if (startDate === null) {
    errors.start_date = "Start date must be a real date as MM/DD/YYYY.";
  }
  if (endDate === null) {
    errors.end_date = "End date must be a real date as MM/DD/YYYY.";
  }
  if (startTime === null) {
    errors.start_time = "Start time must be a time as hh:mm AM or PM.";
  }
  if (endTime === null) {
    errors.end_time = "End time must be a time as hh:mm AM or PM.";
  }

  if (startDate !== null && endDate !== null) {
    if (endDate < startDate) {
      errors.end_date = "End date cannot be before the start date.";
    } else if (
      endDate === startDate &&
      startTime !== null &&
      endTime !== null &&
      endTime <= startTime
    ) {
      errors.end_time = "End time must be after the start time.";
    }
  }

  return errors;
}
