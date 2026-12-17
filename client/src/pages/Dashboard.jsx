
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/auth/me",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch profile"
          );
        }

        setUser(data.user);
        setBalance(data.balance);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <h2>Loading Dashboard...</h2>;

  if (error) return <p>{error}</p>;

  return (
    <div className="dashboard-container">
      <h1>Welcome to SkillSwap!</h1>

      {/* Logout Button */}
      <button onClick={handleLogout}>
        Logout
      </button>

      {/* User Information */}
      <div className="dashboard-card">
        <h2>Hello, {user?.name} 👋</h2>
        <p>Email: {user?.email}</p>
        <p>Bio: {user?.bio || "No bio added yet"}</p>

        <button onClick={() => navigate("/profile")}>
          View Profile
        </button>
      </div>

      {/* Time Balance */}
      <div className="dashboard-card">
        <h2>Available Time Balance</h2>
        <h1>{balance} Hours</h1>
      </div>

      {/* Skill Management */}
      <div className="dashboard-card">
        <h2>Skill Management</h2>

        <button onClick={() => navigate("/skills")}>
          Explore Skills
        </button>

        <button onClick={() => navigate("/my-skills")}>
          My Skills
        </button>

        <button onClick={() => navigate("/create-skill")}>
          Create Skill Offer
        </button>
      </div>

      {/* Session Requests */}
      <div className="dashboard-card">
        <h2>Session Requests</h2>

        <button onClick={() => navigate("/send-request")}>
          Send Request
        </button>

        <button onClick={() => navigate("/sent-requests")}>
          Sent Requests
        </button>

        <button onClick={() => navigate("/received-requests")}>
          Received Requests
        </button>
      </div>

      {/* Transaction History */}
      <div className="dashboard-card">
        <h2>Time Transactions</h2>

        <button onClick={() => navigate("/transaction-history")}>
          View Transaction History
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
