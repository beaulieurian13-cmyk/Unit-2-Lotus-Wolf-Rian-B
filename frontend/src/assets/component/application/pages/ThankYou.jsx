import Message from "../../layout/Message.jsx";

const ThankYou = () => (
  <Message
    title="Thank you!"
    message="Your application has been received. Our team will review it and contact you about next steps."
    buttons={[
      { label: "Go to Home", to: "/" },
      { label: "Learn About Us", to: "/about" },
    ]}
  />
);

export default ThankYou;
