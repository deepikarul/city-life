/**
 *  Event dates are stored as "MM/DD/YYYY" and event times are stored as "HH:MM AM"
 *  Accounts for the varying formats of inputs 
 */

const pad = (number) => String(number).padStart(2, "0");

const DATE_PATTERN = /^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/;
const TIME_PATTERN = /^(\d{1,2}):(\d{2})\s*([AP])\.?M\.?$/i;

export function parseDate(text) {
  const match = DATE_PATTERN.exec(text.trim());
  if (!match) {
    return null;
  }
  const month = Number(match[1]);
  const day = Number(match[2]);
  const year =
    match[3].length === 2 ? 2000 + Number(match[3]) : Number(match[3]);

  const date = new Date(year, month - 1, day);
  const isRealDay =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;
  return isRealDay ? { year, month, day } : null;
}

export const formatDate = ({ year, month, day }) =>
  `${pad(month)}/${pad(day)}/${year}`;

export const dayNumber = ({ year, month, day }) =>
  year * 10000 + month * 100 + day;

export function parseTime(text) {
  const match = TIME_PATTERN.exec(text.trim());
  if (!match) {
    return null;
  }
  const hour12 = Number(match[1]);
  const minutes = Number(match[2]);
  if (hour12 < 1 || hour12 > 12 || minutes > 59) {
    return null;
  }
  const isPm = match[3].toUpperCase() === "P";
  return { hours: (hour12 % 12) + (isPm ? 12 : 0), minutes };
}

export function formatTime({ hours, minutes }) {
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${pad(hour12)}:${pad(minutes)} ${hours >= 12 ? "PM" : "AM"}`;
}

export const minutesOfDay = ({ hours, minutes }) => hours * 60 + minutes;

export function toDateTimeAttribute(dateText, timeText) {
  const date = parseDate(dateText);
  const time = parseTime(timeText);
  if (!date || !time) {
    return undefined;
  }
  return `${date.year}-${pad(date.month)}-${pad(date.day)}T${pad(time.hours)}:${pad(time.minutes)}`;
}
