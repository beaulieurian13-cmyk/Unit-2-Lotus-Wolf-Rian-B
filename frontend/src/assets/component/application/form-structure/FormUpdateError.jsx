
const FormUpdateError = ({ message, onClose }) => {
  if (!message) {
    return null;
  }

  return (
    <div className="form-update-error" role="alert">
      <p>{message}</p>
      <button
        type="button"
        className="form-update-error-close"
        onClick={onClose}
        aria-label="Close message"
      >
        ×
      </button>
    </div>
  );
};

export default FormUpdateError;