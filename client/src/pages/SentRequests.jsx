
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getSentRequests,
  confirmSessionCompletion,
} from "../services/sessionService";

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
    return <h2>Loading sent requests...</h2>;
  }

  return (
    <div className="dashboard-container">
      <h1>My Sent Requests</h1>

      {error && <p className="error-message">{error}</p>}

      {requests.length === 0 ? (
        <div className="dashboard-card">
          <p>You haven't sent any session requests yet.</p>

          <button onClick={() => navigate("/skills")}>
            Explore Skills
          </button>
        </div>
      ) : (
        <div className="skills-grid">
          {requests.map((request) => (
            <div className="dashboard-card" key={request._id}>
              <h2>{request.offer?.title || "Skill Offer"}</h2>

              <p>
                <strong>Provider:</strong>{" "}
                {request.provider?.name || "Unknown"}
              </p>

              <p>
                <strong>Hours:</strong> {request.hours}
              </p>

              <p>
                <strong>Message:</strong>{" "}
                {request.message || "No message"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {request.status || "Unknown"}
              </p>

              <p>
                <strong>Requested on:</strong>{" "}
                {request.createdAt
                  ? new Date(request.createdAt).toLocaleDateString()
                  : "Not available"}
              </p>

              {/* Requester confirms completion */}
              {request.status === "accepted" && (
                <button
                  onClick={() =>
                    handleCompletion(request._id)
                  }
                  disabled={processingId === request._id}
                >
                  {processingId === request._id
                    ? "Processing..."
                    : "Confirm Completion"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <button onClick={() => navigate("/skills")}>
        Explore More Skills
      </button>
    </div>
  );
}

export default SentRequests;
