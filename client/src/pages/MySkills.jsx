
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMySkills, deleteSkill } from "../services/skillService";

function MySkills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchMySkills = async () => {
    try {
      setLoading(true);
      const data = await getMySkills();
      setSkills(data.skillOffers || []);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMySkills();
  }, []);

  const handleDelete = async (skillId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this skill offer?"
    );

    if (!confirmDelete) return;

    try {
      await deleteSkill(skillId);
      alert("Skill offer deleted successfully!");
      fetchMySkills();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p>Loading your skills...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="my-skills-container">
      <h1>My Skill Offers</h1>
      <p>Manage the skills you have shared with others.</p>

      <button onClick={() => navigate("/create-skill")}>
        Create New Skill
      </button>

      {skills.length === 0 ? (
        <p>You haven't created any skill offers yet.</p>
      ) : (
        <div className="skills-list">
          {skills.map((skill) => (
            <div className="skill-card" key={skill._id}>
              <h2>{skill.title}</h2>
              <p>{skill.description}</p>
              <p><strong>Category:</strong> {skill.category}</p>
              <p><strong>Level:</strong> {skill.level}</p>

              <button
                onClick={() => navigate(`/edit-skill/${skill._id}`)}
              >
                Edit
              </button>

              <button onClick={() => handleDelete(skill._id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MySkills;
