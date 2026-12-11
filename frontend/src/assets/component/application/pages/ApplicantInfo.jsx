import FormSection from "../form-structure/styling/FormSection";

import Input from "../form-structure/type/Input";

const ApplicantInfo = ({ formData, handleChange, fieldErrors }) => {
  return (
    <div className="applicant-info">
      

      <FormSection
        title= "Applicant Information"
        classes="input"
        >
        <p>Please fill out the following information. Fields marked <span className="required">*</span> are required.</p>
        
        <Input
          id="firstName"
          label="First Name"
          type="text"
          value={formData.firstName}
          required={true}
          handleChange={handleChange}
          error={fieldErrors.firstName}
        />
        
        <Input
          id="lastName"
          label="Last Name"
          type="text"
          value={formData.lastName}
          required
          handleChange={handleChange}
          error={fieldErrors.lastName}
        />
        <Input
          id="preferredName"
          label="Preferred Name"
          type="text"
          value={formData.preferredName}
          handleChange={handleChange}
        />
         <Input
          id="phone"
          label="Phone Number"
          type="tel"
          value={formData.phone}
          required
          handleChange={handleChange}
          error={fieldErrors.phone}
        />
        <Input
          id="email"
          label="Email"
          type="email"
          value={formData.email}
          required
          handleChange={handleChange}
          error={fieldErrors.email}
        />
        <Input
          id="address"
          label="Street Address"
          type="text"
          value={formData.address}
          required
          handleChange={handleChange}
          error={fieldErrors.address}
        />
        <Input
          id="city"
          label="City"
          type="text"
          value={formData.city}
          required
          handleChange={handleChange}
          error={fieldErrors.city}
        />
        <Input
          id="state"
          label="State"
          type="text"
          value={formData.state}
          required
          handleChange={handleChange}
          error={fieldErrors.state}
        />
        <Input
          id="zipCode"
          label="Zip Code"
          type="text"
          value={formData.zipCode}
          required
          handleChange={handleChange}
          error={fieldErrors.zipCode}
        />
      </FormSection>
    </div>
  );
};

export default ApplicantInfo;
