import {
  dayNumber,
  formatDate,
  formatTime,
  minutesOfDay,
  parseDate,
  parseTime,
} from "./dateTime.js";

export const EMPTY_FORM = {
  event_name: "",
  theme: "",
  start_date: "",
  end_date: "",
  start_time: "",
  end_time: "",
};

const NAME_MAX = 100;
const THEME_MAX = 50;

const tidy = (text) => text.trim().replace(/\s+/g, " ");

export function validateEventForm(values) {
  const errors = {};
  const event = {};

  const name = tidy(values.event_name);
  if (!name) {
    errors.event_name = "Enter a name for the event.";
  } else if (name.length > NAME_MAX) {
    errors.event_name = `Keep the name to ${NAME_MAX} characters or fewer.`;
  } else {
    event.event_name = name;
  }

  const theme = tidy(values.theme).toLowerCase();
  if (!theme) {
    errors.theme = "Enter a theme.";
  } else if (theme.length > THEME_MAX) {
    errors.theme = `Keep the theme to ${THEME_MAX} characters or fewer.`;
  } else {
    event.theme = theme;
  }

  const startDate = parseDate(values.start_date);
  const endDate = parseDate(values.end_date);
  const startTime = parseTime(values.start_time);
  const endTime = parseTime(values.end_time);

  if (startDate) {
    event.start_date = formatDate(startDate);
  } else {
    errors.start_date = "Enter a date like 01/31/27.";
  }
  if (endDate) {
    event.end_date = formatDate(endDate);
  } else {
    errors.end_date = "Enter a date like 01/31/27.";
  }
  if (startTime) {
    event.start_time = formatTime(startTime);
  } else {
    errors.start_time = "Enter a time like 06:30 PM.";
  }
  if (endTime) {
    event.end_time = formatTime(endTime);
  } else {
    errors.end_time = "Enter a time like 06:30 PM.";
  }

  if (startDate && endDate) {
    const startDay = dayNumber(startDate);
    const endDay = dayNumber(endDate);
    if (endDay < startDay) {
      errors.end_date = "The end date can't be before the start date.";
    } else if (
      endDay === startDay &&
      startTime &&
      endTime &&
      minutesOfDay(endTime) <= minutesOfDay(startTime)
    ) {
      errors.end_time = "The end time must be after the start time.";
    }
  }

  return { errors, event };
}
