
const API_URL = "http://localhost:5000/api/skills";

// Fetch all skill offers
export const getAllSkills = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch skill offers");
  }

  return data;
};

// Fetch logged-in user's skill offers
export const getMySkills = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/my-skills`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch my skills");
  }

  return data;
};

// Create a new skill offer
export const createSkill = async (skillData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(skillData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create skill offer");
  }

  return data;
};

// Update an existing skill offer
export const updateSkill = async (skillId, skillData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${skillId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(skillData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update skill offer");
  }

  return data;
};

// Delete a skill offer
export const deleteSkill = async (skillId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${skillId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete skill offer");
  }

  return data;
};
