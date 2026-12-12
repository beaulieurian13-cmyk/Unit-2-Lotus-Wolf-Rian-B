import InputErrorMessage from "../InputErrorMessage";

// .form-field keeps the label, input and error together in one grid cell
const Input = ({ id, label, type, value, min, required, handleChange, error }) => {
  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {required && error && <span className="required">*</span>}
      </label>
      <input
        id={id}
        type={type || "text"}
        required={required}
        value={value}
        min={min}
        onChange={handleChange}
      />
      <InputErrorMessage hasError={!!error} msg={error} />
    </div>
  );
};

export default Input;
