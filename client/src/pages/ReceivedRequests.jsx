
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getReceivedRequests,
  acceptSessionRequest,
  rejectSessionRequest,
  confirmSessionCompletion,
} from "../services/sessionService";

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
    return <h2>Loading received requests...</h2>;
  }

  return (
    <div className="dashboard-container">
      <h1>Received Session Requests</h1>

      {error && <p className="error-message">{error}</p>}

      {requests.length === 0 ? (
        <div className="dashboard-card">
          <h2>No Requests Yet</h2>
          <p>You haven't received any session requests yet.</p>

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
                <strong>Requester:</strong>{" "}
                {request.requester?.name || "Unknown"}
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

              {/* Accept and Reject buttons */}
              {request.status === "pending" && (
                <div>
                  <button
                    onClick={() =>
                      handleAction(request._id, "accept")
                    }
                    disabled={processingId === request._id}
                  >
                    {processingId === request._id
                      ? "Processing..."
                      : "Accept"}
                  </button>

                  <button
                    onClick={() =>
                      handleAction(request._id, "reject")
                    }
                    disabled={processingId === request._id}
                  >
                    Reject
                  </button>
                </div>
              )}

              {/* Confirm Completion button */}
              {request.status === "accepted" && (
                <button
                  onClick={() => handleCompletion(request._id)}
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

      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default ReceivedRequests;
