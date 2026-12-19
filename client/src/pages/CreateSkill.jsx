
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSkill } from "../services/skillService";

function CreateSkill() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    level: "Beginner",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createSkill(formData);
      alert("Skill offer created successfully!");
      navigate("/skills");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page-narrow">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Skills</p>
          <h1 className="page-title">Create Skill Offer</h1>
          <p className="page-subtitle">Share a skill you can teach. Others can request sessions with you.</p>
        </div>
      </header>

      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Skill title</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="e.g. HTML, CSS & JavaScript Fundamentals"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe what you can teach and who it is for"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              required
            />
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="category">Category</label>
              <input
                id="category"
                type="text"
                name="category"
                placeholder="e.g. Programming"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="level">Skill level</label>
              <select
                id="level"
                name="level"
                value={formData.level}
                onChange={handleChange}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Creating..." : "Create Offer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateSkill;
