
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { updateSkill } from "../services/skillService";

import Loader from "../components/Loader";

function EditSkill() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    level: "Beginner",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSkill = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:5000/api/skills/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch skill");
        }

        const skill = data.skillOffer;

        setFormData({
          title: skill.title,
          description: skill.description,
          category: skill.category,
          level: skill.level,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSkill();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      await updateSkill(id, formData);
      alert("Skill offer updated successfully!");
      navigate("/skills");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader text="Loading skill details..." />;

  return (
    <div className="page page-narrow">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Skills</p>
          <h1 className="page-title">Edit Skill Offer</h1>
          <p className="page-subtitle">Update the details of your skill offer.</p>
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
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Updating..." : "Update Offer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditSkill;
