import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const { login, userRole } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await login(form.email, form.password);
      // Role is fetched async in context; give it a moment
      setTimeout(() => navigate("/"), 200);
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: "100%", padding: "11px 14px", borderRadius: 8,
    background: "#1e293b", border: "1px solid #334155",
    color: "#f1f5f9", fontSize: 14, outline: "none",
    boxSizing: "border-box", transition: "border-color 0.2s"
  };

  return (
    <div style={{
      minHeight: "calc(100vh - 64px)", background: "#0f172a",
      display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem"
    }}>
      <div style={{
        width: "100%", maxWidth: 420,
        background: "#1e293b", borderRadius: 16, padding: "40px 36px",
        border: "1px solid #334155"
      }}>
        <div style={{ marginBottom: 32, textAlign: "center" }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12, margin: "0 auto 16px",
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, fontWeight: 800, color: "#fff", fontFamily: "Georgia, serif"
          }}>C</div>
          <h1 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 700, margin: "0 0 6px", fontFamily: "Georgia, serif" }}>
            Welcome back
          </h1>
          <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>Sign in to your Campus Careers account</p>
        </div>

        {error && (
          <div style={{
            background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
            color: "#fca5a5", padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 20
          }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 6 }}>Email</label>
            <input
              type="email"
              placeholder="you@university.edu"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#3b82f6"}
              onBlur={e => e.target.style.borderColor = "#334155"}
              required
            />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 6 }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#3b82f6"}
              onBlur={e => e.target.style.borderColor = "#334155"}
              required
            />
          </div>
          <button type="submit" disabled={loading} style={{
            width: "100%", padding: "12px", borderRadius: 8, border: "none",
            background: loading ? "#1d4ed8" : "#3b82f6",
            color: "#fff", fontSize: 15, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer",
            transition: "background 0.2s"
          }}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, marginTop: 24 }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#3b82f6", textDecoration: "none" }}>Create one →</Link>
        </p>

        {/* Demo credentials */}
        <div style={{
          marginTop: 24, padding: 14, background: "#0f172a", borderRadius: 8,
          border: "1px solid #1e293b"
        }}>
          <p style={{ color: "#475569", fontSize: 12, margin: "0 0 8px", fontWeight: 600 }}>DEMO ACCOUNTS</p>
          {[
            { role: "Admin", email: "admin@demo.com" },
            { role: "Recruiter", email: "recruiter@demo.com" },
            { role: "Job Seeker", email: "seeker@demo.com" }
          ].map(({ role, email }) => (
            <p key={role} style={{ color: "#475569", fontSize: 12, margin: "2px 0" }}>
              <span style={{ color: "#64748b" }}>{role}:</span> {email} / password123
            </p>
          ))}
          <p style={{ color: "#475569", fontSize: 11, margin: "8px 0 0" }}>
            * Create these accounts via Register first
          </p>
        </div>
      </div>
    </div>
  );
}