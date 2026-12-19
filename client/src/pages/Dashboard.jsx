
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Icon from "../components/Icon";
import Loader from "../components/Loader";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  if (loading) return <Loader text="Loading dashboard..." />;

  if (error) return <div className="page"><p className="alert alert-error">{error}</p></div>;

  const firstName = user?.name?.split(" ")[0] || "there";
  const initial = user?.name?.charAt(0).toUpperCase() || "?";

  const actions = [
    { to: "/skills", icon: "search", title: "Explore Skills", text: "Browse skills offered by others" },
    { to: "/create-skill", icon: "plus", title: "Create Skill Offer", text: "Share something you can teach" },
    { to: "/my-skills", icon: "layers", title: "My Skills", text: "Edit or remove your offers" },
    { to: "/send-request", icon: "send", title: "Send Request", text: "Ask for a learning session" },
    { to: "/sent-requests", icon: "outbox", title: "Sent Requests", text: "Track requests you have sent" },
    { to: "/received-requests", icon: "inbox", title: "Received Requests", text: "Accept, reject or complete" },
    { to: "/transaction-history", icon: "clock", title: "Transaction History", text: "See every hour earned or spent" },
  ];

  return (
    <div className="page">
      {/* Welcome banner with time balance */}
      <section className="welcome-banner">
        <div>
          <h1>Welcome back, {firstName} 👋</h1>
          <p>Exchange skills, share knowledge and earn time.</p>
        </div>

        <div className="balance-tile">
          <div className="balance-label">
            <Icon name="clock" size={15} />
            Available Time Balance
          </div>
          <div className="balance-value">
            {balance}
            <small>{balance === 1 ? "hour" : "hours"}</small>
          </div>
        </div>
      </section>

      <div className="dashboard-grid">
        {/* User information */}
        <section className="card profile-summary">
          <div className="profile-summary-head">
            <span className="avatar avatar-lg">{initial}</span>
            <div>
              <h3>{user?.name}</h3>
              <p className="muted">{user?.email}</p>
            </div>
          </div>

          <p className="profile-bio">{user?.bio || "No bio added yet."}</p>

          <button className="btn btn-secondary" onClick={() => navigate("/profile")}>
            <Icon name="user" size={16} />
            View Profile
          </button>
        </section>

        {/* Quick actions */}
        <section className="card">
          <h3 className="section-title" style={{ marginTop: 0 }}>Quick actions</h3>
          <div className="quick-actions">
            {actions.map((action) => (
              <button
                key={action.to}
                className="action-tile"
                onClick={() => navigate(action.to)}
              >
                <span className="action-icon">
                  <Icon name={action.icon} />
                </span>
                <strong>{action.title}</strong>
                <span>{action.text}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
