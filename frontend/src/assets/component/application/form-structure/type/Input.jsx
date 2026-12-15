import { useState } from "react";
import InputErrorMessage from "../InputErrorMessage";

// .form-field keeps the label, input and error together in one grid cell
const Input = ({ id, label, type, value, min, required, handleChange, error }) => {
  const [showInput, setShowInput] = useState(false);

  const toggleShowPassword = () => {
    setShowInput(!showInput);
  };

  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {required && error && <span className="required">✱</span>}
      </label>
      {type === "password" ? (
        <div className="input-with-icon">
          <input
            id={id}
            type={showInput ? "text" : "password"}
            required={required}
            value={value}
            onChange={handleChange}
          />
          <button
            type="button"
            className="show-password"
            aria-label={showInput ? "Hide password" : "Show password"}
            onClick={toggleShowPassword}
          >
            <i
              className={showInput ? "fa-solid fa-eye" : "fa-solid fa-eye-slash"}
            ></i>
          </button>
        </div>
      ) : (
        <input
          id={id}
          type={type || "text"}
          required={required}
          value={value}
          min={min}
          onChange={handleChange}
        />
      )}
      <InputErrorMessage hasError={!!error} msg={error} />
    </div>
  );
};

export default Input;
