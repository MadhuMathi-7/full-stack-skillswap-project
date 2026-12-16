
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllSkills, deleteSkill } from "../services/skillService";

function Skills() {
  const navigate = useNavigate();

  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSkills = async () => {
    try {
      setLoading(true);

      const data = await getAllSkills();

      console.log("Skill Offers API Response:", data);

      setSkills(data.skillOffers || []);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  // Delete a skill offer
  const handleDelete = async (skillId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this skill offer?"
    );

    if (!confirmed) return;

    try {
      await deleteSkill(skillId);

      alert("Skill offer deleted successfully!");

      fetchSkills();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <h2>Loading skill offers...</h2>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="dashboard-container">
      <h1>Explore Skill Offers</h1>

      <button onClick={() => navigate("/create-skill")}>
        Create New Skill Offer
      </button>

      {skills.length === 0 ? (
        <p>No skill offers available yet.</p>
      ) : (
        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="dashboard-card" key={skill._id}>
              <h2>{skill.title}</h2>

              <p>{skill.description}</p>

              <p>
                <strong>Category:</strong> {skill.category}
              </p>

              <p>
                <strong>Level:</strong> {skill.level}
              </p>

              <p>
                <strong>Provider:</strong>{" "}
                {skill.user?.name || "Unknown"}
              </p>

              <button
                onClick={() =>
                  navigate(`/send-request/${skill._id}`)
                }
              >
                Send Request
              </button>

              <button
                onClick={() =>
                  navigate(`/edit-skill/${skill._id}`)
                }
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(skill._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Skills;
