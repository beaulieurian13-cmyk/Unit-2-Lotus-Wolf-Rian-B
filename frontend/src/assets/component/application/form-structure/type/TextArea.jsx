import InputErrorMessage from "../InputErrorMessage";

// "full" spans both grid columns
const TextArea = ({ id, label, value, required, handleChange, error }) => {
  return (
    <div className="form-field full">
      <label htmlFor={id}>
        {label}
        {required && error && <span className="required">✱</span>}
      </label>
      <textarea
        id={id}
        value={value}
        required={required}
        onChange={handleChange}
        rows={4}
      />
      <InputErrorMessage hasError={!!error} msg={error} />
    </div>
  );
};

export default TextArea;
