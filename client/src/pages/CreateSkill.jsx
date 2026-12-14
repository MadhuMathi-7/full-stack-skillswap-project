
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
    <div className="dashboard-container">
      <h1>Create Skill Offer</h1>

      <div className="dashboard-card">
        <form onSubmit={handleSubmit}>
          <label>Skill Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter skill title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe the skill you can teach"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            required
          />

          <label>Category</label>
          <input
            type="text"
            name="category"
            placeholder="Example: Programming"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <label>Skill Level</label>
          <select
            name="level"
            value={formData.level}
            onChange={handleChange}
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Offer"}
          </button>

          {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default CreateSkill;
