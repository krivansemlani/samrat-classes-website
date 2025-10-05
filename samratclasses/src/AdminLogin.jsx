import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminLogin({ setToken = () => {} }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axios.post("https://samratclasses.com/api/login", form);
      if (res.data.token) {
        localStorage.setItem("adminToken", res.data.token);
        setToken(res.data.token);
        navigate("/dashboard");
      }
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
      setLoading(false);
    }
  };

  return (
    <section className="container" style={{ maxWidth: 400, margin: '4em auto', background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px rgba(90,14,14,0.10)', padding: '2em' }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: 16, background: '#B91C1C', color: '#fff', border: 'none', borderRadius: 6, padding: '0.5em 1.2em', fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px #b91c1c22' }}>&larr; Back to Home</button>
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button type="submit" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
      </form>
      {error && <div style={{ color: 'red', marginTop: 12 }}>{error}</div>}
      {loading && (
        <div style={{ color: '#B91C1C', marginTop: 16, fontWeight: 600, textAlign: 'center' }}>
          <span className="spinner" style={{ marginRight: 8, display: 'inline-block', verticalAlign: 'middle' }}>
            <svg width="22" height="22" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="22" r="18" stroke="#B91C1C" strokeWidth="4" strokeDasharray="90 60" strokeLinecap="round"><animateTransform attributeName="transform" type="rotate" repeatCount="indefinite" dur="0.8s" values="0 22 22;360 22 22" keyTimes="0;1"/></circle></svg>
          </span>
          Logging in...
        </div>
      )}
    </section>
  );
} 