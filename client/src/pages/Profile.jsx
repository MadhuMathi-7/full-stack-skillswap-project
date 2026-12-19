
import { useEffect, useState } from "react";
import { updateProfile } from "../services/authService";

import Loader from "../components/Loader";

function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/auth/me",
          {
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
        setName(data.user.name);
        setBio(data.user.bio || "");
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const data = await updateProfile({ name, bio });

      setUser(data.user);
      setName(data.user.name);
      setBio(data.user.bio || "");
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return error ? (
      <div className="page"><p className="alert alert-error">{error}</p></div>
    ) : (
      <Loader text="Loading profile..." />
    );
  }

  return (
    <div className="page page-narrow">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Account</p>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Update how other members see you.</p>
        </div>
      </header>

      <div className="card">
        <div className="profile-head">
          <span className="avatar avatar-lg">
            {user.name?.charAt(0).toUpperCase()}
          </span>
          <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
        </div>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={user.email} disabled />
          </div>

          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
            />
          </div>

          <div className="field">
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={300}
              rows={4}
              placeholder="Tell others what you teach and what you want to learn"
            />
            <span className="field-hint">{bio.length}/300 characters</span>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Profile;
