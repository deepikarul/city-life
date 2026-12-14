import { useEffect, useId, useRef, useState } from "react";
import PropTypes from "prop-types";
import { EMPTY_FORM, validateEventForm } from "../utils/eventForm.js";
import "../css/CreateEventPopup.css";

const FIELDS = [
  { name: "event_name", label: "event name:", kind: "wide", maxLength: 100 },
  {
    name: "theme",
    label: "event theme:",
    kind: "wide",
    maxLength: 50,
    suggestThemes: true,
  },
  { name: "start_date", label: "start date:", placeholder: "MM/DD/YY" },
  { name: "end_date", label: "end date:", placeholder: "MM/DD/YY" },
  { name: "start_time", label: "start time:", placeholder: "HH:MM AM" },
  { name: "end_time", label: "end time:", placeholder: "HH:MM PM" },
];

/**
 *  The "create a new event" pop-up. It is a native <dialog> opened as a modal,
 * so the browser traps focus, closes it on Esc and restores focus afterwards.
 * The events page mounts it only while it is open, so every opening starts
 * with an empty form.
 */
export default function CreateEventPopup({ themes, onCreate, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const idPrefix = useId();
  const themeListId = useId();

  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeDialog = () => dialogRef.current.close();

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      closeDialog();
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const { errors: problems, event: fields } = validateEventForm(values);
    setErrors(problems);
    setFormError("");

    const firstProblem = FIELDS.find(({ name }) => problems[name]);
    if (firstProblem) {
      event.currentTarget.elements[firstProblem.name].focus();
      return;
    }

    setIsSubmitting(true);
    try {
      await onCreate(fields);
      closeDialog();
    } catch (failure) {
      setErrors(failure.fields ?? {});
      setFormError(failure.message);
      setIsSubmitting(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="create-event-popup"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <form
        className="create-event-popup__form"
        onSubmit={handleSubmit}
        noValidate
      >
        <h2 id={titleId} className="create-event-popup__title">
          create a new event
        </h2>

        {FIELDS.map(
          ({ name, label, kind, placeholder, maxLength, suggestThemes }) => {
            const id = `${idPrefix}-${name}`;
            return (
              <div
                key={name}
                className={
                  kind === "wide"
                    ? "create-event-popup__field create-event-popup__field--wide"
                    : "create-event-popup__field"
                }
              >
                <label htmlFor={id}>{label}</label>
                <input
                  id={id}
                  name={name}
                  type="text"
                  autoComplete="off"
                  placeholder={placeholder}
                  maxLength={maxLength}
                  list={suggestThemes ? themeListId : undefined}
                  value={values[name]}
                  required
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={errors[name] ? `${id}-error` : undefined}
                  onChange={handleChange}
                />
                {errors[name] && (
                  <p
                    id={`${id}-error`}
                    className="create-event-popup__error"
                    role="alert"
                  >
                    {errors[name]}
                  </p>
                )}
              </div>
            );
          },
        )}

        {formError && (
          <p
            className="create-event-popup__error create-event-popup__error--form"
            role="alert"
          >
            {formError}
          </p>
        )}

        <div className="create-event-popup__buttons">
          <button
            type="button"
            className="create-event-popup__cancel"
            onClick={closeDialog}
          >
            cancel
          </button>
          <button
            type="submit"
            className="create-event-popup__create"
            disabled={isSubmitting}
          >
            create
          </button>
        </div>
      </form>

      <datalist id={themeListId}>
        {themes.map((theme) => (
          <option key={theme} value={theme} />
        ))}
      </datalist>
    </dialog>
  );
}

CreateEventPopup.propTypes = {
  themes: PropTypes.arrayOf(PropTypes.string).isRequired,
  onCreate: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};
