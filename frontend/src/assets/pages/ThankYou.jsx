import Button from "../component/application/form-structure/FormButton.jsx";
import { useNavigate } from "react-router";


const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <section className="application-form thank-you">
      <h2>Thank you!</h2>
      <p>
        Your application has been received. Our team will review it and
        contact you about next steps.
      </p>
      <div className="thank-you-buttons">
        <Button
          label="Go to Home"
          type="button"
          classes="buttons"
          handleClick={() => navigate("/")}
        />
        <Button
          label="Learn About Us"
          type="button"
          classes="buttons"
          handleClick={() => navigate("/about")}
        />
      </div>
    </section>
  );
};

export default ThankYou;