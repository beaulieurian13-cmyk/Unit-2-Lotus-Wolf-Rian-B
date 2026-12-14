import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import API_URL from "../../../config/api.js";

const yesNo = (answer) => {
  if (answer === true) return "Yes";
  if (answer === false) return "No";
  return "----";
};

const showText = (text) => {
  if (!text) return "----";
  return text;
};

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
      <section className="review-section">
        <h4>Contact</h4>
        <p>
          <strong>Email:</strong> {showText(details.email)}
        </p>
        <p>
          <strong>Phone:</strong> {showText(details.phone)}
        </p>
        <p>
          <strong>Address:</strong> {showText(details.address)},{" "}
          {showText(details.city)}, {showText(details.state)}{" "}
          {showText(details.zipCode)}
        </p>
      </section>

      <section className="review-section">
        <h4>Service Dog Readiness</h4>
        <p>
          <strong>Has owned a dog:</strong> {yesNo(intake.ownedDog)}
        </p>
        <p>
          <strong>Daily care:</strong> {showText(intake.dailyCare)}
        </p>
        <p>
          <strong>Will participate in training:</strong>{" "}
          {yesNo(intake.participateTraining)}
        </p>
        <p>
          <strong>Commitment:</strong> {yesNo(intake.commitment)}
        </p>
        <p>
          <strong>Understands the commitment:</strong>{" "}
          {showText(intake.understandingCommitment)}
        </p>
        <p>
          <strong>Home commitment:</strong> {yesNo(intake.homeCommitment)}
        </p>
        <p>
          <strong>Dog care:</strong> {showText(intake.dogCare)}
        </p>
      </section>

      <section className="review-section">
        <h4>Support Network</h4>
        <p>
          <strong>Household support:</strong>{" "}
          {showText(intake.householdSupport)}
        </p>
        <p>
          <strong>Will follow program rules:</strong>{" "}
          {yesNo(intake.ruleFollowing)}
        </p>
        <p>
          <strong>Lives with:</strong> {showText(intake.liveWith)}
        </p>
        <p>
          <strong>Stable living:</strong> {showText(intake.stableLiving)}
        </p>
        <p>
          <strong>Biggest challenge:</strong>{" "}
          {showText(intake.biggestChallenge)}
        </p>
        <p>
          <strong>Successful support:</strong>{" "}
          {showText(intake.successfulSupport)}
        </p>
        <p>
          <strong>Ready to receive a dog:</strong>{" "}
          {showText(intake.receiveReady)}
        </p>
        <p>
          <strong>Emergency contact:</strong> {showText(intake.emergencyName)},{" "}
          {showText(intake.emergencyPhone)}
        </p>
      </section>

      <section className="review-section">
        <h4>Therapist</h4>
        <p>
          <strong>Has a therapist:</strong> {yesNo(intake.hasTherapist)}
        </p>
        <p>
          <strong>Name:</strong> {showText(intake.therapistName)}
        </p>
        <p>
          <strong>Phone:</strong> {showText(intake.therapistPhone)}
        </p>
      </section>
    </div>
  );
};

export default Review;
