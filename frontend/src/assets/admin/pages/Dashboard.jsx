import { useState, useEffect } from "react";
import API_URL from "../../../config/api.js";
import STATUSES from "../statuses.js";
import { statusClass } from "../formatters.js";

const Dashboard = () => {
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
        setErrorMessage("Failed to load applications. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };
    receiveApplications();
  }, []);

  const countStatus = (status) => {
    return applications.filter((application) => application.status === status)
      .length;
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>;
  }

  return (
    <div className="dashboard">
      <h3>Welcome</h3>

      <div className="count-cards">
        <div className="count-card">
          <p className="count-number">{applications.length}</p>
          <p>Total</p>
        </div>
        {STATUSES.map((status) => (
          <div key={status} className={`count-card ${statusClass(status)}`}>
            <p className="count-number">{countStatus(status)}</p>
            <p>{status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
