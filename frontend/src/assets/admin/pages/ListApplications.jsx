import { useState, useEffect } from "react";
import API_URL from "../../../config/api.js";

const formatDate = (dateText) => {
  return new Date(dateText).toLocaleDateString();
};

const formatName = (firstName, lastName, preferredName) => {
  let fullName = firstName + " " + lastName;
  if (preferredName && preferredName.trim() !== firstName.trim()) {
    fullName = fullName + " (" + preferredName + ")";
  }

  return fullName;
};

const ListApplications = () => {
  const [applications, setApplications] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const receiveApplications = async () => {
      try {
        const response = await fetch(`${API_URL}/intakes`);
        if (!response.ok) {
          throw new Error(`Status ${response.status}`);
        }
        const data = await response.json();
        setApplications(data);
      } catch {
        setErrorMessage(`Failed to load applications. Please try again.`);
      } finally {
        setIsLoading(false);
      }
    };
    receiveApplications();
  }, []);

  return (
    <div>
      List Applications Page
      {isLoading && <p>Loading...</p>}
      {!isLoading && (
        <div>
          {applications.length} applications
          {errorMessage && <p>{errorMessage}</p>}
        </div>
      )}
    </div>
  );
};

export default ListApplications;
