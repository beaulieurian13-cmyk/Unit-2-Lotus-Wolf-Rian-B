import Button from "../application/form-structure/FormButton.jsx";
import { useNavigate } from "react-router";

const Message = ({ title, message, buttons }) => {
  const navigate = useNavigate();

  return (
    <section className="application-form thank-you">
      <h2>{title}</h2>
      <p>{message}</p>
      <div className="thank-you-buttons">
        {buttons.map((button) => (
          <Button
            key={button.to}
            label={button.label}
            type="button"
            classes="buttons"
            handleClick={() => navigate(button.to)}
          />
        ))}
      </div>
    </section>
  );
};

export default Message;
