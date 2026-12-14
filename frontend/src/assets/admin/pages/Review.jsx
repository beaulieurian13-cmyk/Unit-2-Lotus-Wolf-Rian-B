import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import API_URL from "../../../config/api.js";

const Review = () => {
  const { id } = useParams();

  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const receiveDetails = async () => {
      try {
        const response = await fetch(`${API_URL}/intakes/${id}`);
        if (!response.ok) {
          throw new Error(`Status ${response.status}`);
        }
        const data = await response.json();
        setDetails(data);
      } catch {
        setErrorMessage(
          "Couldn't load this application. It may have been deleted.",
        );
      } finally {
        setIsLoading(false);
      }
    };
    receiveDetails();
  }, [id]);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (errorMessage) {
    return (
      <div>
        <p>{errorMessage}</p>
        <Link to="/admin/applications">Back to applications</Link>
      </div>
    );
  }

  const intake = details.intake;

  return (
    <div className="review-page">
      <Link to="/admin/applications">← Back to applications</Link>

      <h3>
        {details.firstName} {details.lastName}
        {details.preferredName && ` (${details.preferredName})`}
      </h3>
      <p>Submitted {new Date(intake.submittedAt).toLocaleDateString()}</p>
      <p>Status: {intake.status}</p>
    </div>
  );
};

export default Review;
