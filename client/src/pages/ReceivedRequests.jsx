
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getReceivedRequests,
  acceptSessionRequest,
  rejectSessionRequest,
  confirmSessionCompletion,
} from "../services/sessionService";

import Icon from "../components/Icon";
import Loader from "../components/Loader";
import StatusBadge from "../components/StatusBadge";

function ReceivedRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState("");

  // Fetch received requests
  const fetchReceivedRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getReceivedRequests();
      setRequests(data.requests || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReceivedRequests();
  }, []);

  // Accept or reject a session request
  const handleAction = async (requestId, action) => {
    try {
      setProcessingId(requestId);
      setError("");

      if (action === "accept") {
        await acceptSessionRequest(requestId);
        alert("Session request accepted!");
      } else {
        await rejectSessionRequest(requestId);
        alert("Session request rejected!");
      }

      await fetchReceivedRequests();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingId("");
    }
  };

  // Confirm session completion
  const handleCompletion = async (requestId) => {
    try {
      setProcessingId(requestId);
      setError("");

      await confirmSessionCompletion(requestId);

      alert("Session completion confirmed successfully!");

      await fetchReceivedRequests();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingId("");
    }
  };

  if (loading) {
    return <Loader text="Loading received requests..." />;
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Sessions</p>
          <h1 className="page-title">Received Session Requests</h1>
          <p className="page-subtitle">Respond to learners who want to learn from you.</p>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate("/skills")}>
          <Icon name="search" size={16} />
          Explore Skills
        </button>
      </header>

      {error && <div className="alert alert-error">{error}</div>}

      {requests.length === 0 ? (
        <div className="card empty-state">
          <span className="empty-icon"><Icon name="inbox" size={24} /></span>
          <h3>No requests yet</h3>
          <p>You haven't received any session requests yet.</p>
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
                  {(request.requester?.name || "?").charAt(0).toUpperCase()}
                </span>
                <div>
                  <div className="provider-name">{request.requester?.name || "Unknown"}</div>
                  <div className="provider-role">Requester</div>
                </div>
              </div>

              <div className="meta-list">
                <div className="meta-row">
                  <span className="meta-label">Hours</span>
                  <span className="meta-value">{request.hours}</span>
                </div>
              </div>

              <p className="message-box">“{request.message || "No message"}”</p>

                {/* Accept and Reject buttons */}
                {request.status === "pending" && (
                  <div className="card-actions">
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleAction(request._id, "accept")}
                      disabled={processingId === request._id}
                    >
                      <Icon name="check" size={15} />
                      {processingId === request._id ? "Processing..." : "Accept"}
                    </button>
                    <button
                      className="btn btn-danger-ghost btn-sm"
                      onClick={() => handleAction(request._id, "reject")}
                      disabled={processingId === request._id}
                    >
                      <Icon name="x" size={15} />
                      Reject
                    </button>
                  </div>
                )}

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

export default ReceivedRequests;
