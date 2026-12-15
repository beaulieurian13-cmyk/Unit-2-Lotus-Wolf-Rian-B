import { useState, useContext } from "react";
import { useNavigate } from "react-router";
import API_URL from "../../config/api.js";
import AuthContext from "../../context/AuthContext.js";
import FormSection from "../component/application/form-structure/styling/FormSection.jsx";
import Input from "../component/application/form-structure/type/Input.jsx";
import Button from "../component/application/form-structure/FormButton.jsx";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const errors = {};
    if (email.trim() === "") {
      errors.email = "Email is required.";
    }
    if (password === "") {
      errors.password = "Password is required.";
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      if (response.status === 401) {
        setErrorMessage("Email or password is incorrect.");
        return;
      }
      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }
      const data = await response.json();
      login(data);
      navigate("/admin");
    } catch {
      setErrorMessage("Couldn't log in. Please try again.");
    }
  };

  return (
    <section className="application-form login-page">
      <h2>Staff Login</h2>
      <form onSubmit={handleSubmit} noValidate>
        <FormSection title="Sign In">
          <Input
            id="email"
            label="Email"
            type="email"
            value={email}
            required
            handleChange={(event) => setEmail(event.target.value)}
            error={fieldErrors.email}
          />
          <Input
            id="password"
            label="Password"
            type="password"
            value={password}
            required
            handleChange={(event) => setPassword(event.target.value)}
            error={fieldErrors.password}
          />
        </FormSection>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        <div className="button-container">
          <Button id="login" type="submit" label="Log In" />
        </div>
      </form>
    </section>
  );
};

export default Login;
