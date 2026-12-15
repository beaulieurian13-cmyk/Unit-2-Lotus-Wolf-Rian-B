import Message from "../component/layout/Message.jsx";

const NotFound = () => (
  <Message
    title="Page not found"
    message="Sorry, we couldn't find that page. It may have moved, or the address may be mistyped."
    buttons={[
      { label: "Go to Home", to: "/" },
      { label: "Learn About Us", to: "/about" },
    ]}
  />
);

export default NotFound;
