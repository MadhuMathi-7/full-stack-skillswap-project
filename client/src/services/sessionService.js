
const API_URL = "http://localhost:5000/api/session-requests";

// Create a new session request
export const createSessionRequest = async (requestData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(requestData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create session request");
  }

  return data;
};

// Get session requests sent by the logged-in user
export const getSentRequests = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/sent`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch sent requests");
  }

  return data;
};

// Get session requests received by the logged-in user
export const getReceivedRequests = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/received`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch received requests");
  }

  return data;
};

// Accept a session request
export const acceptSessionRequest = async (requestId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${requestId}/accept`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to accept session request");
  }

  return data;
};

// Reject a session request
export const rejectSessionRequest = async (requestId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${requestId}/reject`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to reject session request");
  }

  return data;
};

// Confirm session completion
export const confirmSessionCompletion = async (requestId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/${requestId}/confirm-completion`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to confirm session completion");
  }

  return data;
};
