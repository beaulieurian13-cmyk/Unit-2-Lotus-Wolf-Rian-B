import InputErrorMessage from "../InputErrorMessage";

const Radio = ({ id, label, name, options, value, required, handleChange, error, fullWidth }) => {
  return (
    <div className={fullWidth ? "form-field full" : "form-field"}>
      <p className="question">
        {label}
        {required && error &&<span className="required">*</span>}
      </p>
      <div className="radio-options">
        {options.map((option) => (
          <div key={option}>
            <input
              id={`${id}-${option}`}
              type="radio"
              name={name}
              value={option}
              required={required}
              checked={value === option}
              onChange={handleChange}
            />
            <label htmlFor={`${id}-${option}`}>{option}</label>
          </div>
        ))}
      </div>
      <InputErrorMessage hasError={!!error} msg={error} />
    </div>
  );
};

export default Radio;
