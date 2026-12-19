
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMySkills, deleteSkill } from "../services/skillService";

import Icon from "../components/Icon";
import Loader from "../components/Loader";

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

  if (loading) return <Loader text="Loading your skills..." />;

  if (error) return <div className="page"><p className="alert alert-error">{error}</p></div>;

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Skills</p>
          <h1 className="page-title">My Skill Offers</h1>
          <p className="page-subtitle">Manage the skills you have shared with others.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/create-skill")}>
          <Icon name="plus" size={16} />
          Create New Skill
        </button>
      </header>

      {skills.length === 0 ? (
        <div className="card empty-state">
          <span className="empty-icon"><Icon name="layers" size={24} /></span>
          <h3>No skill offers yet</h3>
          <p>You haven't created any skill offers yet. Share something you can teach.</p>
          <button className="btn btn-primary" onClick={() => navigate("/create-skill")}>
            Create Skill Offer
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {skills.map((skill) => (
            <article className="card item-card" key={skill._id}>
              <div className="chip-row">
                <span className="chip"><Icon name="tag" size={12} />{skill.category}</span>
                {skill.level && (
                  <span className={`chip chip-level-${skill.level?.toLowerCase()}`}>
                    {skill.level}
                  </span>
                )}
              </div>

              <h2 className="item-title">{skill.title}</h2>
              <p className="item-desc">{skill.description}</p>

              <div className="card-actions">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigate(`/edit-skill/${skill._id}`)}
                >
                  <Icon name="edit" size={15} />
                  Edit
                </button>
                <button
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => handleDelete(skill._id)}
                >
                  <Icon name="trash" size={15} />
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default MySkills;
