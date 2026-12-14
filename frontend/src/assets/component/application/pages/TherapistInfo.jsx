import FormSection from "../form-structure/styling/FormSection";
import Input from "../form-structure/type/Input";
import Radio from "../form-structure/type/Radio";
import UploadFile from "../form-structure/UploadFile";

const TherapistInfo = ({
  formData,
  handleChange,
  fileUpload,
  setFileUpload,
  fieldErrors,
}) => {
  return (
    <FormSection classes="TherapistInfoPage" title="Therapist History">
      <p>Please provide information about your therapist:</p>
      <Radio
        id="hasTherapist"
        name="hasTherapist"
        label="Have you been going consistently (2 or more times a month) to a trauma therapist for over a year?"
        options={["Yes", "No"]}
        value={formData.hasTherapist}
        fullWidth
        required
        handleChange={handleChange}
        error={fieldErrors.hasTherapist}
      />
      {formData.hasTherapist === "No" && (
        <p className="error-message">
          Thank you for your interest. Our program requires consistent trauma
          therapy (2 or more visits a month) for over a year. You're welcome to
          apply once you can answer Yes.
        </p>
      )}
      <Input
        id="therapistName"
        label="Therapist Name"
        type="text"
        value={formData.therapistName}
        required
        handleChange={handleChange}
        error={fieldErrors.therapistName}
      />
      <Input
        id="therapistPhone"
        label="Therapist Phone Number"
        type="tel"
        value={formData.therapistPhone}
        required
        handleChange={handleChange}
        error={fieldErrors.therapistPhone}
      />
      <UploadFile
        fileUpload={fileUpload}
        setFileUpload={setFileUpload}
        error={fieldErrors.therapistLetter}
      />
    </FormSection>
  );
};

export default TherapistInfo;
