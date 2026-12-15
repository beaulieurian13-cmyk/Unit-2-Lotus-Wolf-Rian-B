import { useState, useEffect } from "react";
import API_URL from "../../../config/api.js";
import { Link } from "react-router";
import STATUSES from "../statuses.js";
import Select from "../../component/application/form-structure/type/Select.jsx";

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

const previewNotes = (notes) => {
  if (!notes) {
    return "----";
  }

  if (notes.length > 40) {
    return notes.slice(0, 40) + "...";
  }
  return notes;
};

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
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Date</th>
              <th>Status</th>
              <th>Notes</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {shownApplications.map((application) => (
              <tr key={application.id}>
                <td>
                  {formatName(
                    application.firstName,
                    application.lastName,
                    application.preferredName,
                  )}
                </td>
                <td>{formatDate(application.submittedAt)}</td>
                <td>
                  <span
                    className={`status ${application.status.toLowerCase().replace(" ", "-")}`}
                  >
                    {application.status}
                  </span>
                </td>
                <td title={application.adminNotes}>
                  {previewNotes(application.adminNotes)}
                </td>
                <td>
                  <Link to={`/admin/applications/${application.id}`}>View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
export default ListApplications;
