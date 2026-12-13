import { useState } from "react";
import PropTypes from "prop-types";
import AuthForm from "./AuthForm.jsx";
import { login } from "../utils/api.js";

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsBusy(true);
    try {
      onLogin(await login(email, password));
    } catch (failure) {
      setError(failure.message);
      setIsBusy(false);
    }
  }

  return (
    <AuthForm
      title="Welcome"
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
          autoComplete: "current-password",
          value: password,
          onChange: setPassword,
        },
      ]}
      submitLabel="Login"
      alternateLabel="Sign up"
      alternateTo="/register"
      error={error}
      isBusy={isBusy}
      onSubmit={handleSubmit}
    />
  );
}

LoginPage.propTypes = {
  onLogin: PropTypes.func.isRequired,
};
