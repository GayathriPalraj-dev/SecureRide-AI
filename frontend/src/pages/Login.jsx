import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Message from "../components/Message";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Email and password are required.");
      return;
    }

    try {
      const user = await login(form.email, form.password);
      navigate(user.role === "admin" ? "/admin" : "/cars");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="auth-page container">
      <form className="form-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Welcome back</p>
        <h1>Login</h1>
        <Message type="error">{error}</Message>
        <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        <button className="button primary" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button>
        <p className="muted">No account? <Link to="/register">Create one</Link></p>
        <p className="hint">Admin demo: admin@secureride.ai / Admin123!</p>
      </form>
    </section>
  );
}
