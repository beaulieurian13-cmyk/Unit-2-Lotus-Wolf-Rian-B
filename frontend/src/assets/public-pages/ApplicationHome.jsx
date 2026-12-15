import ApplicantInfo from "../component/application/pages/ApplicantInfo.jsx";
import Button from "../component/application/form-structure/FormButton.jsx";
import ServiceDogReadiness from "../component/application/pages/ServiceDogReadiness.jsx";
import SupportNetwork from "../component/application/pages/SupportNetwork.jsx";
import TherapistInfo from "../component/application/pages/TherapistInfo.jsx";
import FormUpdateError from "../component/application/form-structure/FormUpdateError.jsx";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import API_URL from "../../config/api.js";

const blankFormData = {
  //applicantInfo
  firstName: "",
  lastName: "",
  preferredName: "",

  phone: "",
  email: "",
  preferredContact: "",

  address: "",
  city: "",
  state: "",
  zipCode: "",
  //serviceDogReadiness
  ownedDog: "",
  dailyCare: "",
  participateTraining: "",
  commitment: "",
  understandingCommitment: "",
  homeCommitment: "",
  dogCare: "",
  householdSupport: "",
  ruleFollowing: "",
  biggestChallenge: "",
  successfulSupport: "",
  receiveReady: "",

  //supportNetwork
  liveWith: "",
  stableLiving: "",
  emergencyName: "",
  emergencyPhone: "",
  //therapistInfo
  hasTherapist: "",
  therapistName: "",
  therapistPhone: "",
};

const stepFields = {
  0: [
    "firstName",
    "lastName",
    "phone",
    "email",
    "address",
    "city",
    "state",
    "zipCode",
  ],

  1: [
    "ownedDog",
    "dailyCare",
    "participateTraining",
    "commitment",
    "understandingCommitment",
    "homeCommitment",
    "dogCare",
    "householdSupport",
    "ruleFollowing",
    "biggestChallenge",
    "successfulSupport",
    "receiveReady",
  ],

  2: ["liveWith", "stableLiving", "emergencyName", "emergencyPhone"],

  3: ["hasTherapist", "therapistName", "therapistPhone"],
};

const ApplicationHome = () => {
  const [currentStep, setCurrentStep] = useState(() => {
    const savedStep = sessionStorage.getItem("applicationStep");
    return savedStep ? Number(savedStep) : 0;
  });

  const [formData, setFormData] = useState(() => {
    const savedForm = sessionStorage.getItem("applicationForm");
    return savedForm ? JSON.parse(savedForm) : { ...blankFormData };
  });
  const [fileUpload, setFileUpload] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formUpdateError, setFormUpdateError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    sessionStorage.setItem("applicationForm", JSON.stringify(formData));
    sessionStorage.setItem("applicationStep", currentStep);
  }, [formData, currentStep]);

  const isBlank = (value) => typeof value === "string" && value.trim() === "";

  const isValidPhone = (value) => /^\d{3}-?\d{3}-?\d{4}$/.test(value.trim());

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const isValidZip = (value) => /^\d{5}$/.test(value.trim());

  const phoneFields = ["phone", "therapistPhone", "emergencyPhone"];
  const shortAnswerFields = [
    "biggestChallenge",
    "successfulSupport",
    "receiveReady",
  ];

  const getStepErrors = (step) => {
    const errors = {};

    stepFields[step].forEach((field) => {
      const value = formData[field];

      if (isBlank(value)) {
        errors[field] = "This field is required";
        return;
      }

      if (phoneFields.includes(field) && !isValidPhone(value)) {
        errors[field] = "Please enter a valid phone number (e.g. 618-920-5555)";
        return;
      }

      if (field === "email" && !isValidEmail(value)) {
        errors[field] = "Please enter a valid email address";
        return;
      }

      if (field === "zipCode" && !isValidZip(value)) {
        errors[field] = "Please enter a valid 5-digit zip code";
        return;
      }

      if (shortAnswerFields.includes(field)) {
        const length = value.trim().length;
        if (length < 50) {
          errors[field] =
            `Please write at least 50 characters (currently ${length})`;
        } else if (length > 500) {
          errors[field] =
            `Please keep your answer under 500 characters (currently ${length})`;
        }
      }
    });
    // The program requires over a year of consistent therapy
    if (step === 3 && formData.hasTherapist === "No") {
      errors.hasTherapist = "Please answer Yes to continue.";
    }

    if (step === 3 && !fileUpload) {
      errors.therapistLetter =
        "Please upload a pdf of a letter from your therapist";
    }

    return errors;
  };

  const handleChange = (event) => {
    const { id, name, value } = event.target;
    const key = name || id;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [key]: value,
    }));
  };

  const buildErrorNotice = (errors) => {
    const count = Object.keys(errors).length;
    const message = `Please fix the ${count} highlighted ${count === 1 ? "field" : "fields"} before continuing.`;
    setFormUpdateError(message);
    return message;
  };

  const handleNext = () => {
    const errors = getStepErrors(currentStep);

    if (Object.keys(errors).length === 0) {
      setFieldErrors({});
      setFormUpdateError("");
      setCurrentStep((prevStep) => prevStep + 1);
    } else {
      setFieldErrors(errors);
      setFormUpdateError(buildErrorNotice(errors));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = getStepErrors(currentStep);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormUpdateError(buildErrorNotice(errors));
      return;
    }

    setFieldErrors({});
    setFormUpdateError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/intakes/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }
      const savedIntake = await response.json();

      // Files can't go in JSON, so the letter goes in a second request as form data
      const letterData = new FormData();
      letterData.append("file", fileUpload);

      const letterResponse = await fetch(
        `${API_URL}/intakes/${savedIntake.id}/letter`,
        {
          method: "POST",
          body: letterData,
        },
      );

      if (!letterResponse.ok) {
        throw new Error(
          `Letter upload responded with ${letterResponse.status}`,
        );
      }
      sessionStorage.removeItem("applicationForm");
      sessionStorage.removeItem("applicationStep");
      navigate("/application/thank-you");
    } catch {
      setFormUpdateError(
        "Something went wrong and your application was not saved. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLastStep = currentStep === 3;

  return (
    <section className="application-form">
      <h2>Application</h2>
      <form onSubmit={handleSubmit} noValidate>
        {currentStep === 0 && (
          <ApplicantInfo
            formData={formData}
            handleChange={handleChange}
            fieldErrors={fieldErrors}
          />
        )}
        {currentStep === 1 && (
          <ServiceDogReadiness
            formData={formData}
            handleChange={handleChange}
            fieldErrors={fieldErrors}
          />
        )}
        {currentStep === 2 && (
          <SupportNetwork
            formData={formData}
            handleChange={handleChange}
            fieldErrors={fieldErrors}
          />
        )}
        {currentStep === 3 && (
          <TherapistInfo
            formData={formData}
            handleChange={handleChange}
            fileUpload={fileUpload}
            setFileUpload={setFileUpload}
            fieldErrors={fieldErrors}
          />
        )}

        <FormUpdateError
          message={formUpdateError}
          onClose={() => setFormUpdateError("")}
        />

        <div className="button-container">
          {currentStep > 0 && (
            <Button
              label="Back"
              type="button"
              classes="buttons"
              handleClick={() => {
                setFieldErrors({});
                setFormUpdateError("");
                setCurrentStep(currentStep - 1);
              }}
            />
          )}

          {isLastStep ? (
            <Button
              key="submit"
              label={isSubmitting ? "Submitting..." : "Submit"}
              type="submit"
              classes="buttons"
            />
          ) : (
            <Button
              key="next"
              label="Next"
              type="button"
              classes="buttons"
              handleClick={handleNext}
            />
          )}
        </div>
      </form>
    </section>
  );
};

export default ApplicationHome;
