import InputErrorMessage from "./InputErrorMessage";

const UploadFile = ({ fileUpload, setFileUpload, error }) => {
  const handleFileChange = (event) => {
    const chosenFile = event.target.files[0];
   
    if (chosenFile && chosenFile.type === "application/pdf") {
      setFileUpload(chosenFile);
    } else { 
      setFileUpload(null);
    }
  };

  return (
    <div className="form-field full">
      <label htmlFor="therapistLetter">
        Please submit your letter from your therapist
        <span className="required">✱</span>
      </label>
      <input
        id="therapistLetter"
        name="therapistLetter"
        type="file"
        onChange={handleFileChange}
      />
      {fileUpload && error && <p>Letter has been uploaded</p>}
      <InputErrorMessage hasError={!!error} msg={error} />
    </div>
  );
};

export default UploadFile;
