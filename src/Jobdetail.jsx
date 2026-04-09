import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { mockJobs } from "../data/mockJobs";
import { useAuth } from "../context/AuthContext";

export default function JobDetail() {
  const { id } = useParams();
  const { currentUser, userRole } = useAuth();
  const navigate = useNavigate();
  const job = mockJobs.find(j => j.id === id);
  const [applied, setApplied] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!job) return (
    <div style={{ background: "#0f172a", minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#f1f5f9" }}>
      <div style={{ textAlign: "center" }}>
        <h2>Job not found</h2>
        <Link to="/jobs" style={{ color: "#3b82f6" }}>← Back to listings</Link>
      </div>
    </div>
  );

  async function handleApply(e) {
    e.preventDefault();
    if (!currentUser) { navigate("/login"); return; }
    setSubmitting(true);
    // In Stage 1, we just simulate. Stage 2 will POST to /applications
    await new Promise(r => setTimeout(r, 800));
    setApplied(true);
    setShowModal(false);
    setSubmitting(false);
  }

  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: 8,
    background: "#0f172a", border: "1px solid #334155",
    color: "#f1f5f9", fontSize: 14, outline: "none", boxSizing: "border-box"
  };

  return (
    <div style={{ background: "#0f172a", minHeight: "calc(100vh - 64px)", color: "#f1f5f9" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 2rem" }}>

        {/* Back */}
        <Link to="/jobs" style={{ color: "#64748b", textDecoration: "none", fontSize: 14, display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 28 }}>
          ← Back to listings
        </Link>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 32, alignItems: "flex-start" }}>

          {/* Main content */}
          <div>
            <div style={{ background: "#1e293b", borderRadius: 14, padding: 32, border: "1px solid #334155", marginBottom: 24 }}>
              <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 20 }}>
                <div style={{
                  width: 60, height: 60, borderRadius: 12, flexShrink: 0,
                  background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 24, fontWeight: 700, color: "#fff"
                }}>{job.institution.charAt(0)}</div>
                <div>
                  <h1 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 700, margin: "0 0 4px", fontFamily: "Georgia, serif" }}>
                    {job.title}
                  </h1>
                  <p style={{ color: "#64748b", margin: 0, fontSize: 15 }}>{job.institution} · {job.location}</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
                {[
                  { label: job.department, color: "rgba(59,130,246,0.15)", text: "#60a5fa" },
                  { label: job.type, color: "rgba(34,197,94,0.1)", text: "#4ade80" },
                  { label: job.location, color: "rgba(139,92,246,0.15)", text: "#a78bfa" }
                ].map(({ label, color, text }) => (
                  <span key={label} style={{ background: color, color: text, padding: "5px 12px", borderRadius: 20, fontSize: 13 }}>{label}</span>
                ))}
              </div>

              <div style={{ borderTop: "1px solid #334155", paddingTop: 24 }}>
                <h3 style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", margin: "0 0 12px" }}>Position Description</h3>
                <p style={{ color: "#cbd5e1", lineHeight: 1.8, fontSize: 15, margin: 0 }}>{job.description}</p>
              </div>
            </div>

            <div style={{ background: "#1e293b", borderRadius: 14, padding: 32, border: "1px solid #334155" }}>
              <h3 style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", margin: "0 0 12px" }}>Required Qualifications</h3>
              <p style={{ color: "#cbd5e1", lineHeight: 1.8, fontSize: 15, margin: 0 }}>{job.qualifications}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div style={{ background: "#1e293b", borderRadius: 14, padding: 24, border: "1px solid #334155", marginBottom: 16 }}>
              <h3 style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 600, margin: "0 0 20px" }}>Position Details</h3>
              {[
                { label: "Salary Range", value: `$${job.salaryMin.toLocaleString()} – $${job.salaryMax.toLocaleString()}`, color: "#22c55e" },
                { label: "Application Deadline", value: new Date(job.deadline).toLocaleDateString() },
                { label: "Expected Start", value: new Date(job.startDate).toLocaleDateString() },
                { label: "Job Type", value: job.type },
                { label: "Department", value: job.department },
                { label: "Location", value: job.location }
              ].map(({ label, value, color }) => (
                <div key={label} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid #0f172a" }}>
                  <div style={{ color: "#475569", fontSize: 12, marginBottom: 3 }}>{label}</div>
                  <div style={{ color: color || "#cbd5e1", fontSize: 14, fontWeight: 500 }}>{value}</div>
                </div>
              ))}

              {applied ? (
                <div style={{
                  textAlign: "center", padding: "14px",
                  background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: 8, color: "#4ade80", fontWeight: 500, fontSize: 14
                }}>
                  ✓ Application Submitted
                </div>
              ) : userRole === "seeker" ? (
                <button onClick={() => setShowModal(true)} style={{
                  width: "100%", padding: "12px", borderRadius: 8, border: "none",
                  background: "#3b82f6", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer"
                }}>Apply Now</button>
              ) : !currentUser ? (
                <Link to="/login" style={{
                  display: "block", textAlign: "center", padding: "12px", borderRadius: 8,
                  background: "#3b82f6", color: "#fff", textDecoration: "none", fontSize: 14, fontWeight: 600
                }}>Sign in to Apply</Link>
              ) : (
                <div style={{ color: "#64748b", fontSize: 13, textAlign: "center", padding: "8px 0" }}>
                  Only job seekers can apply
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showModal && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "1rem"
        }}>
          <div style={{
            background: "#1e293b", borderRadius: 16, padding: 36, maxWidth: 520, width: "100%",
            border: "1px solid #334155"
          }}>
            <h2 style={{ color: "#f1f5f9", fontSize: 20, fontWeight: 700, margin: "0 0 6px", fontFamily: "Georgia, serif" }}>Apply for Position</h2>
            <p style={{ color: "#64748b", fontSize: 14, margin: "0 0 24px" }}>{job.title} at {job.institution}</p>

            <form onSubmit={handleApply}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 6 }}>Resume/CV URL *</label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/your-resume"
                  value={resumeUrl}
                  onChange={e => setResumeUrl(e.target.value)}
                  style={inputStyle}
                  required
                />
                <p style={{ color: "#475569", fontSize: 11, margin: "4px 0 0" }}>Upload to Google Drive or Dropbox and paste the link</p>
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 6 }}>Cover Letter (optional)</label>
                <textarea
                  placeholder="Tell the hiring committee why you're a great fit..."
                  value={coverLetter}
                  onChange={e => setCoverLetter(e.target.value)}
                  rows={5}
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button type="button" onClick={() => setShowModal(false)} style={{
                  flex: 1, padding: "11px", borderRadius: 8,
                  background: "transparent", border: "1px solid #334155",
                  color: "#94a3b8", cursor: "pointer", fontSize: 14
                }}>Cancel</button>
                <button type="submit" disabled={submitting} style={{
                  flex: 2, padding: "11px", borderRadius: 8, border: "none",
                  background: "#3b82f6", color: "#fff", fontSize: 14, fontWeight: 600,
                  cursor: submitting ? "not-allowed" : "pointer"
                }}>
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}