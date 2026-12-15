// Shared helpers for the admin pages

export const formatDate = (dateText) => {
  return new Date(dateText).toLocaleDateString();
};

export const formatName = (firstName, lastName, preferredName) => {
  let fullName = firstName + " " + lastName;
  if (preferredName && preferredName.trim() !== firstName.trim()) {
    fullName = fullName + " (" + preferredName + ")";
  }
  return fullName;
};

// "Needs Review" -> "needs-review", used for the status colors
export const statusClass = (status) => {
  return status.toLowerCase().replace(" ", "-");
};
