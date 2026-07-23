import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Message from "../components/Message";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!form.name || !form.email || form.password.length < 6) {
      setError("Enter name, email, and a password with at least 6 characters.");
      return;
    }

    try {
      await register(form.name, form.email, form.password);
      navigate("/cars");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="auth-page container">
      <form className="form-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Start booking</p>
        <h1>Create Account</h1>
        <Message type="error">{error}</Message>
        <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        <button className="button primary" disabled={loading}>{loading ? "Creating..." : "Register"}</button>
        <p className="muted">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}
