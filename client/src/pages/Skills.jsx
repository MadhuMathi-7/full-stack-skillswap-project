
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllSkills, deleteSkill } from "../services/skillService";

import Icon from "../components/Icon";
import Loader from "../components/Loader";
import { getUserIdFromToken } from "../utils/auth";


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
    return <Loader text="Loading skill offers..." />;
  }

  if (error) {
    return <div className="page"><p className="alert alert-error">{error}</p></div>;
  }

  // Logged-in user's ID, read from the JWT payload (used only to show owner actions)
  const currentUserId = getUserIdFromToken();

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Skills</p>
          <h1 className="page-title">Explore Skill Offers</h1>
          <p className="page-subtitle">Find something new to learn from the community.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/create-skill")}>
          <Icon name="plus" size={16} />
          Create Skill Offer
        </button>
      </header>

      {skills.length === 0 ? (
        <div className="card empty-state">
          <span className="empty-icon"><Icon name="search" size={24} /></span>
          <h3>No skill offers yet</h3>
          <p>Be the first to share a skill with the community.</p>
          <button className="btn btn-primary" onClick={() => navigate("/create-skill")}>
            Create Skill Offer
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {skills.map((skill) => {
            const isOwner = String(skill.user?._id) === String(currentUserId);

            return (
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

                <div className="provider">
                  <span className="avatar">
                    {(skill.user?.name || "?").charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <div className="provider-name">{skill.user?.name || "Unknown"}</div>
                    <div className="provider-role">{isOwner ? "You" : "Provider"}</div>
                  </div>
                </div>

                <div className="card-actions">
                  {isOwner ? (
                    <>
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
                    </>
                  ) : (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => navigate(`/send-request/${skill._id}`)}
                    >
                      <Icon name="send" size={15} />
                      Send Request
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Skills;
