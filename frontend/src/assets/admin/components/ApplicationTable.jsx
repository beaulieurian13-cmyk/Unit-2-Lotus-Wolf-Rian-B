import { Link } from "react-router";
import { formatDate, formatName, statusClass } from "../formatters.js";

// Short version of the notes for the table; the full note shows on hover
const previewNotes = (notes) => {
  if (!notes) {
    return "----";
  }

  if (notes.length > 40) {
    return notes.slice(0, 40) + "...";
  }
  return notes;
};

const ApplicationTable = ({ applications, showNotes }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Date</th>
          <th>Status</th>
          {showNotes && <th>Notes</th>}
          <th></th>
        </tr>
      </thead>
      <tbody>
        {applications.map((application) => (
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
              <span className={`status ${statusClass(application.status)}`}>
                {application.status}
              </span>
            </td>
            {showNotes && (
              <td title={application.adminNotes}>
                {previewNotes(application.adminNotes)}
              </td>
            )}
            <td>
              <Link to={`/admin/applications/${application.id}`}>View</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ApplicationTable;
