
import { useEffect, useState } from "react";

function Dashboard() {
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
          throw new Error(data.message || "Failed to fetch profile");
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

      <div className="dashboard-card">
        <h2>Hello, {user.name} 👋</h2>
        <p>Email: {user.email}</p>
        <p>Bio: {user.bio || "No bio added yet"}</p>
      </div>

      <div className="dashboard-card">
        <h2>Available Time Balance</h2>
        <h1>{balance} Hours</h1>
      </div>
    </div>
  );
}

export default Dashboard;
