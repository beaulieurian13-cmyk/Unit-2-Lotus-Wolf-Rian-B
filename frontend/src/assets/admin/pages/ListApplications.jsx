import { useState, useEffect } from "react";
import API_URL from "../../../config/api.js";
import STATUSES from "../statuses.js";
import Select from "../../component/application/form-structure/type/Select.jsx";
import ApplicationTable from "../components/ApplicationTable.jsx";

const ListApplications = () => {
  const [applications, setApplications] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("All");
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

  let shownApplications = applications;
  if (selectedStatus !== "All") {
    shownApplications = applications.filter(
      (application) => application.status === selectedStatus,
    );
  }
  return (
    <div>
      <h3>Applicant's Applications</h3>
      <Select
        id="statusFilter"
        label="Show:"
        value={selectedStatus}
        options={["All", ...STATUSES]}
        handleChange={(event) => setSelectedStatus(event.target.value)}
      />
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
