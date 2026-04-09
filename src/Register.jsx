import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "seeker" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }
    setLoading(true);
    try {
      await register(form.email, form.password, form.role, form.name);
      if (form.role === "admin") navigate("/admin");
      else if (form.role === "recruiter") navigate("/recruiter");
      else navigate("/seeker");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setError("An account with this email already exists.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: "100%", padding: "11px 14px", borderRadius: 8,
    background: "#0f172a", border: "1px solid #334155",
    color: "#f1f5f9", fontSize: 14, outline: "none",
    boxSizing: "border-box", transition: "border-color 0.2s"
  };

  const roles = [
    { value: "seeker", label: "Job Seeker", desc: "Browse and apply for positions" },
    { value: "recruiter", label: "Recruiter", desc: "Post jobs and review applicants" },
    { value: "admin", label: "Admin", desc: "Manage the platform" }
  ];

  return (
    <div style={{
      minHeight: "calc(100vh - 64px)", background: "#0f172a",
      display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem"
    }}>
      <div style={{
        width: "100%", maxWidth: 460,
        background: "#1e293b", borderRadius: 16, padding: "40px 36px",
        border: "1px solid #334155"
      }}>
        <div style={{ marginBottom: 28, textAlign: "center" }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12, margin: "0 auto 16px",
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, fontWeight: 800, color: "#fff", fontFamily: "Georgia, serif"
          }}>C</div>
          <h1 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 700, margin: "0 0 6px", fontFamily: "Georgia, serif" }}>
            Create your account
          </h1>
          <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>Join Campus Careers today</p>
        </div>

        {error && (
          <div style={{
            background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
            color: "#fca5a5", padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 20
          }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 6 }}>Full Name</label>
            <input
              placeholder="Dr. Jane Smith"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#3b82f6"}
              onBlur={e => e.target.style.borderColor = "#334155"}
              required
            />
          </div>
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
          <div style={{ marginBottom: 20 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 6 }}>Password</label>
            <input
              type="password"
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#3b82f6"}
              onBlur={e => e.target.style.borderColor = "#334155"}
              required
            />
          </div>

          {/* Role selector */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 10 }}>I am a...</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {roles.map(({ value, label, desc }) => (
                <div
                  key={value}
                  onClick={() => setForm({ ...form, role: value })}
                  style={{
                    padding: "12px 10px", borderRadius: 8, cursor: "pointer", textAlign: "center",
                    border: form.role === value ? "2px solid #3b82f6" : "2px solid #334155",
                    background: form.role === value ? "rgba(59,130,246,0.1)" : "#0f172a",
                    transition: "all 0.15s"
                  }}
                >
                  <div style={{ color: form.role === value ? "#60a5fa" : "#94a3b8", fontSize: 13, fontWeight: 600 }}>{label}</div>
                  <div style={{ color: "#475569", fontSize: 11, marginTop: 2 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" disabled={loading} style={{
            width: "100%", padding: "12px", borderRadius: 8, border: "none",
            background: loading ? "#1d4ed8" : "#3b82f6",
            color: "#fff", fontSize: 15, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer"
          }}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, marginTop: 24 }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#3b82f6", textDecoration: "none" }}>Sign in →</Link>
        </p>
      </div>
    </div>
  );
}