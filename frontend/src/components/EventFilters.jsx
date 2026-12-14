import { useId } from "react";
import PropTypes from "prop-types";
import { parseDate } from "../utils/dateTime.js";
import { filtersShape } from "../utils/propTypes.js";
import "../css/EventFilters.css";

export default function EventFilters({ filters, themes, onChange }) {
  const beforeId = useId();
  const afterId = useId();
  const themeLabelId = useId();

  const chips = [...new Set([...themes, ...filters.themes])].sort((a, b) =>
    a.localeCompare(b),
  );

  const setDate = (field) => (event) =>
    onChange({ ...filters, [field]: event.target.value });

  const toggleTheme = (theme) =>
    onChange({
      ...filters,
      themes: filters.themes.includes(theme)
        ? filters.themes.filter((selected) => selected !== theme)
        : [...filters.themes, theme],
    });

  const isInvalid = (text) => text.trim() !== "" && parseDate(text) === null;

  return (
    <section className="event-filters" aria-label="Filters">
      <div className="event-filters__row">
        <span className="event-filters__title">filters:</span>

        <div className="event-filters__field">
          <label htmlFor={beforeId}>before:</label>
          <input
            id={beforeId}
            className="event-filters__date"
            type="text"
            autoComplete="off"
            placeholder="MM/DD/YY"
            value={filters.before}
            aria-invalid={isInvalid(filters.before)}
            onChange={setDate("before")}
          />
        </div>

        <div className="event-filters__field">
          <label htmlFor={afterId}>after:</label>
          <input
            id={afterId}
            className="event-filters__date"
            type="text"
            autoComplete="off"
            placeholder="MM/DD/YY"
            value={filters.after}
            aria-invalid={isInvalid(filters.after)}
            onChange={setDate("after")}
          />
        </div>
      </div>

      <div
        className="event-filters__row event-filters__row--themes"
        role="group"
        aria-labelledby={themeLabelId}
      >
        <span id={themeLabelId} className="event-filters__title">
          theme:
        </span>
        <ul className="event-filters__themes">
          {chips.map((theme) => (
            <li key={theme}>
              <button
                type="button"
                className="event-filters__chip"
                aria-pressed={filters.themes.includes(theme)}
                onClick={() => toggleTheme(theme)}
              >
                {theme}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

EventFilters.propTypes = {
  filters: filtersShape.isRequired,
  themes: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
};
