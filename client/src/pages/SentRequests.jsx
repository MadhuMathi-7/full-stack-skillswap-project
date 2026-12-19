
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getSentRequests,
  confirmSessionCompletion,
} from "../services/sessionService";

import Icon from "../components/Icon";
import Loader from "../components/Loader";
import StatusBadge from "../components/StatusBadge";

function SentRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState("");

  // Fetch sent requests
  const fetchSentRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getSentRequests();

      setRequests(data.requests || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSentRequests();
  }, []);

  // Confirm session completion
  const handleCompletion = async (requestId) => {
    try {
      setProcessingId(requestId);
      setError("");

      await confirmSessionCompletion(requestId);

      alert("Session completion confirmed successfully!");

      await fetchSentRequests();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingId("");
    }
  };

  if (loading) {
    return <Loader text="Loading sent requests..." />;
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Sessions</p>
          <h1 className="page-title">My Sent Requests</h1>
          <p className="page-subtitle">Track the sessions you have requested.</p>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate("/skills")}>
          <Icon name="search" size={16} />
          Explore Skills
        </button>
      </header>

      {error && <div className="alert alert-error">{error}</div>}

      {requests.length === 0 ? (
        <div className="card empty-state">
          <span className="empty-icon"><Icon name="outbox" size={24} /></span>
          <h3>No requests sent yet</h3>
          <p>You haven't sent any session requests yet.</p>
          <button className="btn btn-primary" onClick={() => navigate("/skills")}>
            Explore Skills
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {requests.map((request) => (
            <article className="card item-card" key={request._id}>
              <div className="item-card-head">
                <h2 className="item-title">{request.offer?.title || "Skill Offer"}</h2>
                <StatusBadge status={request.status} />
              </div>

              <div className="provider" style={{ marginBottom: 16 }}>
                <span className="avatar">
                  {(request.provider?.name || "?").charAt(0).toUpperCase()}
                </span>
                <div>
                  <div className="provider-name">{request.provider?.name || "Unknown"}</div>
                  <div className="provider-role">Provider</div>
                </div>
              </div>

              <div className="meta-list">
                <div className="meta-row">
                  <span className="meta-label">Hours</span>
                  <span className="meta-value">{request.hours}</span>
                </div>
                  <div className="meta-row">
                    <span className="meta-label">Requested on</span>
                    <span className="meta-value">
                      {request.createdAt
                        ? new Date(request.createdAt).toLocaleDateString()
                        : "Not available"}
                    </span>
                  </div>
              </div>

              <p className="message-box">“{request.message || "No message"}”</p>

              {/* Confirm completion */}
              {request.status === "accepted" && (
                <div className="card-actions">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleCompletion(request._id)}
                    disabled={processingId === request._id}
                  >
                    <Icon name="check" size={15} />
                    {processingId === request._id ? "Processing..." : "Confirm Completion"}
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default SentRequests;
