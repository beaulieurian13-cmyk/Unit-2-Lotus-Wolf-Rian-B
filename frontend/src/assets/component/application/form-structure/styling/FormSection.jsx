const FormSection = ({ classes = "", title, children }) => {
  return (
    <fieldset className={`form-section ${classes}`}>
      {title && <h3>{title}</h3>}
      <div className="form-grid">{children}</div>
    </fieldset>
  );
};

export default FormSection;
