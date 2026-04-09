import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { mockJobs } from "../../data/mockJobs";

const emptyForm = {
  title: "", institution: "", department: "", location: "",
  salaryMin: "", salaryMax: "", type: "Full-time",
  description: "", qualifications: "", deadline: "", startDate: ""
};

export default function RecruiterDashboard() {
  const { userData } = useAuth();
  const [jobs, setJobs] = useState(mockJobs.slice(0, 2));
  const [showForm, setShowForm] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  function openNew() { setForm(emptyForm); setEditJob(null); setShowForm(true); }
  function openEdit(job) { setForm({ ...job, salaryMin: job.salaryMin, salaryMax: job.salaryMax }); setEditJob(job.id); setShowForm(true); }

  function handleSubmit(e) {
    e.preventDefault();
    const jobData = {
      ...form,
      id: editJob || String(Date.now()),
      salaryMin: Number(form.salaryMin),
      salaryMax: Number(form.salaryMax),
      recruiterId: "current",
      postedDate: new Date().toISOString().slice(0, 10)
    };
    if (editJob) {
      setJobs(prev => prev.map(j => j.id === editJob ? jobData : j));
    } else {
      setJobs(prev => [...prev, jobData]);
    }
    setShowForm(false);
  }

  function handleDelete(id) {
    setJobs(prev => prev.filter(j => j.id !== id));
    setDeleteConfirm(null);
  }

  const inputStyle = {
    width: "100%", padding: "9px 12px", borderRadius: 8,
    background: "#0f172a", border: "1px solid #334155",
    color: "#f1f5f9", fontSize: 13, outline: "none", boxSizing: "border-box"
  };

  return (
    <div style={{ background: "#0f172a", minHeight: "calc(100vh - 64px)", color: "#f1f5f9" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 2rem" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 36, flexWrap: "wrap", gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, fontFamily: "Georgia, serif", margin: "0 0 6px" }}>
              Recruiter Dashboard
            </h1>
            <p style={{ color: "#64748b", margin: 0 }}>{userData?.name} · Manage your job postings</p>
          </div>
          <button onClick={openNew} style={{
            background: "#3b82f6", color: "#fff", border: "none",
            padding: "11px 20px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer"
          }}>+ Post New Job</button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 36 }}>
          {[
            { label: "Active Postings", value: jobs.length, color: "#3b82f6" },
            { label: "Total Applicants", value: 14, color: "#8b5cf6" },
            { label: "Positions Filled", value: 0, color: "#22c55e" }
          ].map(({ label, value, color }) => (
            <div key={label} style={{ background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #334155", textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 800, color, fontFamily: "Georgia, serif" }}>{value}</div>
              <div style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Job list */}
        <h2 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 16px" }}>Your Postings</h2>
        {jobs.length === 0 ? (
          <div style={{ background: "#1e293b", borderRadius: 12, padding: 40, border: "1px solid #334155", textAlign: "center", color: "#64748b" }}>
            <p>No job postings yet.</p>
            <button onClick={openNew} style={{ background: "#3b82f6", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" }}>Post your first job</button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {jobs.map(job => (
              <div key={job.id} style={{ background: "#1e293b", borderRadius: 12, padding: "20px 24px", border: "1px solid #334155" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 600, margin: "0 0 4px" }}>{job.title}</h3>
                    <p style={{ color: "#64748b", fontSize: 13, margin: "0 0 8px" }}>{job.institution} · {job.location} · {job.department}</p>
                    <div style={{ display: "flex", gap: 16 }}>
                      <span style={{ color: "#22c55e", fontSize: 13 }}>${Number(job.salaryMin).toLocaleString()} – ${Number(job.salaryMax).toLocaleString()}</span>
                      <span style={{ color: "#475569", fontSize: 13 }}>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ background: "rgba(59,130,246,0.15)", color: "#60a5fa", padding: "3px 10px", borderRadius: 20, fontSize: 12 }}>
                      {Math.floor(Math.random() * 8)} applicants
                    </span>
                    <Link to={`/jobs/${job.id}`} style={{
                      color: "#94a3b8", textDecoration: "none", fontSize: 13,
                      padding: "6px 12px", borderRadius: 6, border: "1px solid #334155"
                    }}>View</Link>
                    <button onClick={() => openEdit(job)} style={{
                      background: "transparent", border: "1px solid #334155",
                      color: "#94a3b8", padding: "6px 12px", borderRadius: 6, fontSize: 13, cursor: "pointer"
                    }}>Edit</button>
                    <button onClick={() => setDeleteConfirm(job.id)} style={{
                      background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
                      color: "#f87171", padding: "6px 12px", borderRadius: 6, fontSize: 13, cursor: "pointer"
                    }}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Job Form Modal */}
      {showForm && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "1rem"
        }}>
          <div style={{
            background: "#1e293b", borderRadius: 16, padding: 36, maxWidth: 620, width: "100%",
            border: "1px solid #334155", maxHeight: "90vh", overflowY: "auto"
          }}>
            <h2 style={{ color: "#f1f5f9", fontSize: 20, fontWeight: 700, margin: "0 0 24px", fontFamily: "Georgia, serif" }}>
              {editJob ? "Edit Job Posting" : "Create New Job Posting"}
            </h2>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { label: "Job Title *", key: "title", placeholder: "e.g. Assistant Professor", full: true },
                  { label: "Institution *", key: "institution", placeholder: "University name" },
                  { label: "Department *", key: "department", placeholder: "e.g. Computer Science" },
                  { label: "Location *", key: "location", placeholder: "City, State" },
                  { label: "Min Salary", key: "salaryMin", placeholder: "e.g. 75000", type: "number" },
                  { label: "Max Salary", key: "salaryMax", placeholder: "e.g. 95000", type: "number" },
                  { label: "Application Deadline *", key: "deadline", type: "date" },
                  { label: "Expected Start Date", key: "startDate", type: "date" }
                ].map(({ label, key, placeholder, type = "text", full }) => (
                  <div key={key} style={{ gridColumn: full ? "1 / -1" : undefined }}>
                    <label style={{ color: "#94a3b8", fontSize: 12, display: "block", marginBottom: 5 }}>{label}</label>
                    <input
                      type={type}
                      placeholder={placeholder}
                      value={form[key]}
                      onChange={e => setForm({ ...form, [key]: e.target.value })}
                      style={inputStyle}
                      required={label.includes("*")}
                    />
                  </div>
                ))}
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ color: "#94a3b8", fontSize: 12, display: "block", marginBottom: 5 }}>Description *</label>
                  <textarea rows={4} placeholder="Describe the role and responsibilities..."
                    value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical" }} required />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ color: "#94a3b8", fontSize: 12, display: "block", marginBottom: 5 }}>Required Qualifications *</label>
                  <textarea rows={3} placeholder="List required qualifications..."
                    value={form.qualifications} onChange={e => setForm({ ...form, qualifications: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical" }} required />
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                <button type="button" onClick={() => setShowForm(false)} style={{
                  flex: 1, padding: "11px", borderRadius: 8, border: "1px solid #334155",
                  background: "transparent", color: "#94a3b8", cursor: "pointer", fontSize: 14
                }}>Cancel</button>
                <button type="submit" style={{
                  flex: 2, padding: "11px", borderRadius: 8, border: "none",
                  background: "#3b82f6", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer"
                }}>{editJob ? "Save Changes" : "Post Job"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleteConfirm && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "1rem"
        }}>
          <div style={{ background: "#1e293b", borderRadius: 16, padding: 36, maxWidth: 400, width: "100%", border: "1px solid #334155", textAlign: "center" }}>
            <h3 style={{ color: "#f1f5f9", margin: "0 0 12px", fontFamily: "Georgia, serif" }}>Delete this posting?</h3>
            <p style={{ color: "#64748b", margin: "0 0 24px", fontSize: 14 }}>This action cannot be undone.</p>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setDeleteConfirm(null)} style={{
                flex: 1, padding: "10px", borderRadius: 8, border: "1px solid #334155",
                background: "transparent", color: "#94a3b8", cursor: "pointer"
              }}>Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} style={{
                flex: 1, padding: "10px", borderRadius: 8, border: "none",
                background: "#ef4444", color: "#fff", cursor: "pointer", fontWeight: 600
              }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}