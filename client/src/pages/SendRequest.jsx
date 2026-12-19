
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAllSkills } from "../services/skillService";
import { createSessionRequest } from "../services/sessionService";

import Icon from "../components/Icon";
import Loader from "../components/Loader";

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
    return <Loader text="Loading skill offers..." />;
  }

  if (error && !skills.length) {
    return (
      <div className="page page-narrow">
        <div className="alert alert-error">{error}</div>
        <button className="btn btn-secondary" onClick={() => navigate("/skills")}>
          <Icon name="arrowLeft" size={16} />
          Back to Skills
        </button>
      </div>
    );
  }

  return (
    <div className="page page-narrow">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Sessions</p>
          <h1 className="page-title">Send Session Request</h1>
          <p className="page-subtitle">
            Hi {currentUser?.name || "Learner"}, choose a skill you would like to learn.
          </p>
        </div>
      </header>

      {error && <div className="alert alert-error">{error}</div>}

      {skills.length === 0 ? (
        <div className="card empty-state">
          <span className="empty-icon"><Icon name="search" size={24} /></span>
          <h3>No skill offers available</h3>
          <p>No other users' skill offers are available right now.</p>
          <button className="btn btn-primary" onClick={() => navigate("/skills")}>
            Explore Skills
          </button>
        </div>
      ) : (
        <div className="card">
          <form className="form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="offer">Skill offer</label>
              <select
                id="offer"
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

            <div className="field">
              <label htmlFor="hours">Learning hours</label>
              <input
                id="hours"
                type="number"
                min="1"
                max="3"
                step="1"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                required
              />
              <span className="field-hint">
                Between 1 and 3 hours. Hours are deducted only after both of you confirm the session is complete.
              </span>
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Explain what you would like to learn..."
                required
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={() => navigate("/skills")}>
                Back to Skills
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <Icon name="send" size={16} />
                {submitting ? "Sending..." : "Send Request"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default SendRequest;
