import { Fragment, useId } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import "../css/AuthForm.css";

/**
 * The card shared by the "Welcome" (login) and "Sign Up" pages: a title, one
 * label + input per field, the main submit button, and a link to the other
 * page that looks like the outlined button in the mockups.
 */
export default function AuthForm({
  title,
  fields,
  submitLabel,
  alternateLabel,
  alternateTo,
  error = "",
  isBusy = false,
  onSubmit,
}) {
  const titleId = useId();

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby={titleId}>
        <h1 id={titleId}>{title}</h1>

        <form className="auth-form" onSubmit={onSubmit}>
          {fields.map(({ id, label, type, autoComplete, value, onChange }) => (
            <Fragment key={id}>
              <label htmlFor={id}>{label}</label>
              <input
                id={id}
                name={id}
                type={type}
                autoComplete={autoComplete}
                value={value}
                required
                onChange={(event) => onChange(event.target.value)}
              />
            </Fragment>
          ))}

          {error && (
            <p className="auth-form__error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="auth-form__submit" disabled={isBusy}>
            {submitLabel}
          </button>

          <Link to={alternateTo} className="auth-form__alternate">
            {alternateLabel}
          </Link>
        </form>
      </section>
    </main>
  );
}

AuthForm.propTypes = {
  title: PropTypes.string.isRequired,
  fields: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      autoComplete: PropTypes.string,
      value: PropTypes.string.isRequired,
      onChange: PropTypes.func.isRequired,
    }),
  ).isRequired,
  submitLabel: PropTypes.string.isRequired,
  alternateLabel: PropTypes.string.isRequired,
  alternateTo: PropTypes.string.isRequired,
  error: PropTypes.string,
  isBusy: PropTypes.bool,
  onSubmit: PropTypes.func.isRequired,
};
