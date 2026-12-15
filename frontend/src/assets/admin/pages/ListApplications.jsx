import { useState, useEffect, useContext } from "react";
import API_URL from "../../../config/api.js";
import AuthContext from "../../../context/AuthContext.js";
import STATUSES from "../statuses.js";
import Select from "../../component/application/form-structure/type/Select.jsx";
import ApplicationTable from "../components/ApplicationTable.jsx";

const ListApplications = () => {
  const [applications, setApplications] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { auth, logout } = useContext(AuthContext);
  const [selectedStatus, setSelectedStatus] = useState("All");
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
        setErrorMessage(`Failed to load applications. Please try again.`);
      } finally {
        setIsLoading(false);
      }
    };
    receiveApplications();
  }, [auth.token, logout]);

  let shownApplications = applications;
  if (selectedStatus !== "All") {
    shownApplications = applications.filter(
      (application) => application.status === selectedStatus,
    );
  }
  return (
    <div>
      <h3 className="dashboard-heading list-heading">Applications</h3>
      <div className="status-filter">
        <Select
          id="statusFilter"
          label="View:"
          value={selectedStatus}
          options={["All", ...STATUSES]}
          handleChange={(event) => setSelectedStatus(event.target.value)}
        />
      </div>
      {isLoading && <p>Loading...</p>}
      {errorMessage && <p>{errorMessage}</p>}

      {!isLoading && !errorMessage && shownApplications.length === 0 && (
        <p>No applications with this status.</p>
      )}

      {!isLoading && shownApplications.length > 0 && (
        <ApplicationTable applications={shownApplications} showNotes />
      )}
    </div>
  );
};
export default ListApplications;
