// Reads the logged-in user's ID from the stored JWT payload.
// Used only for display (e.g. showing owner actions); the backend still checks permissions.
export const getUserIdFromToken = () => {
  try {
    const token = localStorage.getItem("token");
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(payload)).userId;
  } catch {
    return null;
  }
};
