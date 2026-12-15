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

export const statusClass = (status) => {
  return status.toLowerCase().replace(" ", "-");
};
