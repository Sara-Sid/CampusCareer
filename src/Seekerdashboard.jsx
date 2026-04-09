import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { mockJobs } from "../../data/mockJobs";
import { useState } from "react";

export default function SeekerDashboard() {
  const { userData } = useAuth();
  const [savedJobs, setSavedJobs] = useState(["1", "3"]);
  const [appliedJobs] = useState(["2"]);

  function toggleSave(id) {
    setSavedJobs(prev => prev.includes(id) ? prev.filter(j => j !== id) : [...prev, id]);
  }

  const saved = mockJobs.filter(j => savedJobs.includes(j.id));
  const applied = mockJobs.filter(j => appliedJobs.includes(j.id));

  return (
    <div style={{ background: "#0f172a", minHeight: "calc(100vh - 64px)", color: "#f1f5f9" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 2rem" }}>

        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, fontFamily: "Georgia, serif", margin: "0 0 6px" }}>
            Welcome back, {userData?.name?.split(" ")[0] || "there"}
          </h1>
          <p style={{ color: "#64748b", margin: 0 }}>Manage your job applications and saved positions</p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 36 }}>
          {[
            { label: "Jobs Applied", value: applied.length, color: "#3b82f6" },
            { label: "Saved Jobs", value: saved.length, color: "#8b5cf6" },
            { label: "Profile Views", value: 12, color: "#22c55e" }
          ].map(({ label, value, color }) => (
            <div key={label} style={{
              background: "#1e293b", borderRadius: 12, padding: "24px",
              border: "1px solid #334155", textAlign: "center"
            }}>
              <div style={{ fontSize: 32, fontWeight: 800, color, fontFamily: "Georgia, serif" }}>{value}</div>
              <div style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>

          {/* Applications */}
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 16px", color: "#f1f5f9" }}>My Applications</h2>
            {applied.length === 0 ? (
              <div style={{ background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #334155", color: "#64748b", textAlign: "center" }}>
                <p>No applications yet.</p>
                <Link to="/jobs" style={{ color: "#3b82f6", fontSize: 14 }}>Browse jobs →</Link>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {applied.map(job => (
                  <div key={job.id} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: "1px solid #334155" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 600, margin: "0 0 4px" }}>{job.title}</h3>
                        <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>{job.institution}</p>
                      </div>
                      <span style={{
                        background: "rgba(234,179,8,0.15)", color: "#fbbf24",
                        padding: "3px 10px", borderRadius: 20, fontSize: 12
                      }}>Pending</span>
                    </div>
                    <div style={{ marginTop: 12, display: "flex", gap: 12 }}>
                      <Link to={`/jobs/${job.id}`} style={{ color: "#3b82f6", fontSize: 13, textDecoration: "none" }}>View posting →</Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Saved Jobs */}
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 16px", color: "#f1f5f9" }}>Saved Positions</h2>
            {saved.length === 0 ? (
              <div style={{ background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #334155", color: "#64748b", textAlign: "center" }}>
                <p>No saved jobs yet.</p>
                <Link to="/jobs" style={{ color: "#3b82f6", fontSize: 14 }}>Browse jobs →</Link>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {saved.map(job => (
                  <div key={job.id} style={{ background: "#1e293b", borderRadius: 12, padding: 20, border: "1px solid #334155" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 600, margin: "0 0 4px" }}>{job.title}</h3>
                        <p style={{ color: "#64748b", fontSize: 13, margin: "0 0 4px" }}>{job.institution}</p>
                        <p style={{ color: "#22c55e", fontSize: 13, margin: 0 }}>${job.salaryMin.toLocaleString()}+</p>
                      </div>
                      <button onClick={() => toggleSave(job.id)} style={{
                        background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
                        color: "#f87171", padding: "4px 10px", borderRadius: 6, fontSize: 12, cursor: "pointer"
                      }}>Remove</button>
                    </div>
                    <div style={{ marginTop: 12 }}>
                      <Link to={`/jobs/${job.id}`} style={{ color: "#3b82f6", fontSize: 13, textDecoration: "none" }}>View & apply →</Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick actions */}
        <div style={{ marginTop: 32, background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #334155" }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 16px", color: "#f1f5f9" }}>Quick Actions</h2>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link to="/jobs" style={{
              background: "#3b82f6", color: "#fff", textDecoration: "none",
              padding: "10px 20px", borderRadius: 8, fontSize: 14, fontWeight: 500
            }}>Browse All Jobs</Link>
            <button style={{
              background: "transparent", border: "1px solid #334155", color: "#94a3b8",
              padding: "10px 20px", borderRadius: 8, fontSize: 14, cursor: "pointer"
            }}>Edit Profile</button>
          </div>
        </div>
      </div>
    </div>
  );
}