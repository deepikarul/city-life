import { useState } from "react";
import PropTypes from "prop-types";
import AuthForm from "./AuthForm.jsx";
import { register } from "../utils/api.js";

const MIN_PASSWORD_LENGTH = 8;

export default function RegisterPage({ onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setError("");
    setIsBusy(true);
    try {
      onRegister(await register(email, password));
    } catch (failure) {
      setError(failure.message);
      setIsBusy(false);
    }
  }

  return (
    <AuthForm
      title="Sign Up"
      fields={[
        {
          id: "email",
          label: "Email:",
          type: "email",
          autoComplete: "email",
          value: email,
          onChange: setEmail,
        },
        {
          id: "password",
          label: "Password:",
          type: "password",
          autoComplete: "new-password",
          value: password,
          onChange: setPassword,
        },
        {
          id: "confirm-password",
          label: "Confirm Password:",
          type: "password",
          autoComplete: "new-password",
          value: confirmPassword,
          onChange: setConfirmPassword,
        },
      ]}
      submitLabel="Sign up"
      alternateLabel="Login"
      alternateTo="/login"
      error={error}
      isBusy={isBusy}
      onSubmit={handleSubmit}
    />
  );
}

RegisterPage.propTypes = {
  onRegister: PropTypes.func.isRequired,
};
