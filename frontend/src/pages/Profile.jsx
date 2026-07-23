import { useState } from "react";
import { apiRequest } from "../api";
import Message from "../components/Message";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      const updated = await apiRequest("/users/profile", {
        method: "PATCH",
        body: JSON.stringify({ name })
      });
      setUser(updated);
      localStorage.setItem("secureride_user", JSON.stringify(updated));
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="auth-page container">
      <form className="form-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Account</p>
        <h1>User Profile</h1>
        <Message type="success">{message}</Message>
        <Message type="error">{error}</Message>
        <label>Name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Email<input value={user?.email || ""} disabled /></label>
        <label>Role<input value={user?.role || ""} disabled /></label>
        <button className="button primary">Save Profile</button>
      </form>
    </section>
  );
}
