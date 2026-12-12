import MessagePage from "../component/layout/MessagePage.jsx";

const NotFound = () => (
  <MessagePage
    title="Page not found"
    message="Sorry, we couldn't find that page. It may have moved, or the address may be mistyped."
    buttons={[
      { label: "Go to Home", to: "/" },
      { label: "Learn About Us", to: "/about" },
    ]}
  />
);

export default NotFound;
