import Input from "../form-structure/type/Input";
import Radio from "../form-structure/type/Radio";
import FormSection from "../form-structure/styling/FormSection";

const SupportNetwork = ({ formData, handleChange, fieldErrors }) => {
  return (
    <>
    
    <FormSection
      title="Support Network"
      classes="SupportNetworkPage">
      
      <p>Please provide information about your support network:</p>
   
        <Radio
          id="liveWith"
          name="liveWith"
          label="Who do you currently live with?"
          options={[
            "I live alone",
            "Spouse/Partner",
            "Family",
            "Roommate(s)",
            "other",
          ]}
          value={formData.liveWith}
          required
          handleChange={handleChange}
          error={fieldErrors.liveWith}
        />
        <Radio
          id="stableLiving"
          name="stableLiving"
          label="Is your current living situation stable and safe?"
          options={["Yes", "No", "I am not sure"]}
          value={formData.stableLiving}
          required
          handleChange={handleChange}
          error={fieldErrors.stableLiving}
        />
        </FormSection>
        
        <FormSection title="Emergency Contact">       
        <Input
          id="emergencyName"
          label="Emergency Contact Name"
          type="text"
          value={formData.emergencyName}
          required
          handleChange={handleChange}
          error={fieldErrors.emergencyName}
        />
        <Input
          id="emergencyPhone"
          label="Emergency Contact Phone Number"
          type="tel"
          value={formData.emergencyPhone}
          required
          handleChange={handleChange}
          error={fieldErrors.emergencyPhone}
        />
     
    </FormSection>
    </>
  );
};

export default SupportNetwork;
