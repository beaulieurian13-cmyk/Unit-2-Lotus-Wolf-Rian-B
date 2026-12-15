import { useState, useEffect, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router";
import API_URL from "../../../config/api.js";
import AuthContext from "../../../context/AuthContext.js";
import STATUSES from "../statuses.js";
import Select from "../../component/application/form-structure/type/Select.jsx";
import Button from "../../component/application/form-structure/FormButton.jsx";
import FormUpdateError from "../../component/application/form-structure/FormUpdateError.jsx";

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
  const navigate = useNavigate();
  const { auth, logout } = useContext(AuthContext);

  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [status, setStatus] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [popupMessage, setPopupMessage] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const receiveDetails = async () => {
      try {
        const response = await fetch(`${API_URL}/intakes/${id}`, {
          headers: { Authorization: `Bearer ${auth.token}` },
        });
        if (response.status === 401 || response.status === 403) {
          logout();
          return;
        }
        if (!response.ok) {
          throw new Error(`Status ${response.status}`);
        }
        const data = await response.json();
        setDetails(data);
        setStatus(data.intake.status || "Needs Review");
        setAdminNotes(data.intake.adminNotes || "");
      } catch {
        setErrorMessage(
          "Couldn't load this application. It may have been deleted.",
        );
      } finally {
        setIsLoading(false);
      }
    };
    receiveDetails();
  }, [id, auth.token, logout]);

  const handleSave = async () => {
    try {
      const response = await fetch(`${API_URL}/intakes/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({ status, adminNotes }),
      });
      if (response.status === 401 || response.status === 403) {
        logout();
        return;
      }
      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }
      setPopupMessage("Changes saved.");
    } catch {
      setPopupMessage("Couldn't save your changes. Please try again.");
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`${API_URL}/intakes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      if (response.status === 401 || response.status === 403) {
        logout();
        return;
      }
      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }
      navigate("/admin/applications");
    } catch {
      setConfirmDelete(false);
      setPopupMessage("Couldn't delete this application. Please try again.");
    }
  };

  const handleViewLetter = async () => {
    const newTab = window.open("", "_blank");
    try {
      const response = await fetch(`${API_URL}/intakes/${id}/letter`, {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }
      const pdf = await response.blob();
      newTab.location.href = URL.createObjectURL(pdf);
    } catch {
      newTab.close();
      setPopupMessage("Couldn't open the letter. Please try again.");
    }
  };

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
      <h3>
        {details.firstName} {details.lastName}
        {details.preferredName && ` (${details.preferredName})`}
      </h3>
      <p>Submitted {new Date(intake.submittedAt).toLocaleDateString()}</p>
      <div className="review-grid">
      <div className="review-column">
      <section className="review-section review-info">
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
      <section className="review-section review-dog">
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
      </div>
      <div className="review-column">
      <section className="review-section review-support">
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
      </div>
      <div className="review-column">
      <section className="review-section review-therapist">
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
        <p>
          <strong>Letter:</strong>{" "}
          {details.hasLetter ? (
            <Button
              id="view-letter"
              type="button"
              label="View PDF"
              handleClick={handleViewLetter}
            />
          ) : (
            "Not uploaded"
          )}
        </p>
      </section>
      <section className="review-section review-box">
        <h4>Review</h4>
        <Select
          id="status"
          label="Status"
          value={status}
          options={STATUSES}
          handleChange={(event) => setStatus(event.target.value)}
        />

        <label htmlFor="adminNotes">Notes</label>
        <textarea
          id="adminNotes"
          value={adminNotes}
          maxLength={1000}
          onChange={(event) => setAdminNotes(event.target.value)}
        />

        <div className="button-container">
          <Button
            id="save"
            type="button"
            label="Save Changes"
            handleClick={handleSave}
          />
        </div>

      </section>
      <section className="review-section review-delete">
        <h4>Remove Application</h4>
        {!confirmDelete && (
          <Button
            id="delete"
            type="button"
            label="Delete"
            handleClick={() => setConfirmDelete(true)}
          />
        )}
        {confirmDelete && (
          <div className="delete-confirm">
            <p>Delete this application permanently? This can't be undone.</p>
            <Button
              id="confirm-delete"
              type="button"
              label="Yes, Delete"
              handleClick={handleDelete}
            />
            <Button
              id="cancel-delete"
              type="button"
              label="Cancel"
              handleClick={() => setConfirmDelete(false)}
            />
          </div>
        )}
      </section>
      </div>
      </div>
      <FormUpdateError
        message={popupMessage}
        onClose={() => setPopupMessage("")}
      />
    </div>
  );
};

export default Review;
