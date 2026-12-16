
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAllSkills } from "../services/skillService";
import { createSessionRequest } from "../services/sessionService";

function SendRequest() {
  const { offerId } = useParams();
  const navigate = useNavigate();

  const [skills, setSkills] = useState([]);
  const [selectedOffer, setSelectedOffer] = useState(offerId || "");
  const [hours, setHours] = useState(1);
  const [message, setMessage] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        // Fetch all skill offers
        const skillsData = await getAllSkills();

        // Fetch logged-in user's details
        const userResponse = await fetch(
          "http://localhost:5000/api/auth/me",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const userData = await userResponse.json();

        if (!userResponse.ok) {
          throw new Error(
            userData.message || "Failed to fetch user details"
          );
        }

        setCurrentUser(userData.user);

        // Exclude the logged-in user's own skill offers
        const availableSkills = (skillsData.skillOffers || []).filter(
          (skill) =>
            String(skill.user?._id) !== String(userData.user._id)
        );

        setSkills(availableSkills);

        // Preselect the offer if an offer ID is provided
        if (
          offerId &&
          availableSkills.some((skill) => skill._id === offerId)
        ) {
          setSelectedOffer(offerId);
        } else {
          setSelectedOffer("");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, [offerId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedOffer) {
      setError("Please select a skill offer.");
      return;
    }

    if (!message.trim()) {
      setError("Please enter a request message.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await createSessionRequest({
        offerId: selectedOffer,
        hours: Number(hours),
        message: message.trim(),
      });

      alert("Session request sent successfully!");

      navigate("/sent-requests");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <h2>Loading skill offers...</h2>;
  }

  if (error && !skills.length) {
    return (
      <div className="dashboard-container">
        <p className="error-message">{error}</p>
        <button onClick={() => navigate("/skills")}>
          Back to Skills
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h1>Send Session Request</h1>

      <p>
        Welcome, {currentUser?.name || "Learner"}! Select a skill
        you would like to learn.
      </p>

      {error && <p className="error-message">{error}</p>}

      {skills.length === 0 ? (
        <div className="dashboard-card">
          <p>No other users' skill offers are available.</p>
          <button onClick={() => navigate("/skills")}>
            Explore Skills
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Select Skill Offer</label>

            <select
              value={selectedOffer}
              onChange={(e) => setSelectedOffer(e.target.value)}
              required
            >
              <option value="">Choose a skill</option>

              {skills.map((skill) => (
                <option key={skill._id} value={skill._id}>
                  {skill.title} - {skill.user?.name || "Unknown Provider"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Learning Hours (1–3)</label>

            <input
              type="number"
              min="1"
              max="3"
              step="1"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Request Message</label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Explain what you would like to learn..."
              required
            />
          </div>

          <button type="submit" disabled={submitting}>
            {submitting ? "Sending..." : "Send Request"}
          </button>
        </form>
      )}

      <button onClick={() => navigate("/skills")}>
        Back to Skills
      </button>
    </div>
  );
}

export default SendRequest;
