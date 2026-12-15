import { useState, useEffect, useContext } from "react";
import { Link } from "react-router";
import API_URL from "../../../config/api.js";
import AuthContext from "../../../context/AuthContext.js";
import STATUSES from "../statuses.js";
import { formatDate, formatName, statusClass } from "../formatters.js";
import ApplicationTable from "../components/ApplicationTable.jsx";

const Dashboard = () => {
  const [applications, setApplications] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { auth, logout } = useContext(AuthContext);

  useEffect(() => {
    const receiveApplications = async () => {
      try {
        const response = await fetch(`${API_URL}/intakes`, {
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
        setApplications(data);
      } catch {
        setErrorMessage("Failed to load applications. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };
    receiveApplications();
  }, [auth.token, logout]);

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

  const needsReview = applications.filter(
    (application) => application.status === "Needs Review",
  );

  const recentApplications = [...applications]
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
    .slice(0, 5);

  return (
    <div className="dashboard">
      <h3>From the Mud, We Rise. Together, We Walk.</h3>

      <div className="dashboard-grid">
        <h4 className="dashboard-heading attention-heading">
          Needs Your Attention
        </h4>
        <section className="review-section attention-card">
          {needsReview.length === 0 && <p>Nothing is waiting for review.</p>}
          <ul className="attention-list">
            {needsReview.map((application) => (
              <li key={application.id}>
                <Link to={`/admin/applications/${application.id}`}>
                  {formatName(
                    application.firstName,
                    application.lastName,
                    application.preferredName,
                  )}
                </Link>{" "}
                ({formatDate(application.submittedAt)})
              </li>
            ))}
          </ul>
          <div className="count-card total-card">
            <p className="count-number">{applications.length}</p>
            <p>Total Applications</p>
          </div>
        </section>

        <h4 className="dashboard-heading recent-heading">Recent Applications</h4>
        <div className="recent-table">
          {recentApplications.length === 0 && <p>No applications yet.</p>}
          {recentApplications.length > 0 && (
            <ApplicationTable applications={recentApplications} />
          )}
        </div>

        <Link className="dashboard-link" to="/admin/applications">
          View all applications →
        </Link>
      </div>

      <div className="count-cards">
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
