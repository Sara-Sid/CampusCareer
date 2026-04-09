import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { mockJobs } from "../../data/mockJobs";

const mockUsers = [
  { id: "u1", name: "Alice Johnson", email: "alice@university.edu", role: "seeker", createdAt: "2025-03-10", disabled: false },
  { id: "u2", name: "Bob Martinez", email: "bob@college.edu", role: "recruiter", createdAt: "2025-03-15", disabled: false },
  { id: "u3", name: "Carol Lee", email: "carol@institute.edu", role: "seeker", createdAt: "2025-03-20", disabled: false },
  { id: "u4", name: "David Wu", email: "david@uni.edu", role: "recruiter", createdAt: "2025-04-01", disabled: true },
];

export default function AdminDashboard() {
  const { userData } = useAuth();
  const [tab, setTab] = useState("overview");
  const [users, setUsers] = useState(mockUsers);
  const [jobs, setJobs] = useState(mockJobs);
  const [deleteJobConfirm, setDeleteJobConfirm] = useState(null);
  const [disableUserConfirm, setDisableUserConfirm] = useState(null);

  function toggleUser(id) {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, disabled: !u.disabled } : u));
  }

  function deleteJob(id) {
    setJobs(prev => prev.filter(j => j.id !== id));
    setDeleteJobConfirm(null);
  }

  const tabs = ["overview", "users", "jobs"];
  const roleColor = { admin: "#f59e0b", recruiter: "#3b82f6", seeker: "#22c55e" };

  return (
    <div style={{ background: "#0f172a", minHeight: "calc(100vh - 64px)", color: "#f1f5f9" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 2rem" }}>

        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, fontFamily: "Georgia, serif", margin: "0 0 6px" }}>Admin Dashboard</h1>
          <p style={{ color: "#64748b", margin: 0 }}>Platform overview and management</p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 32, borderBottom: "1px solid #1e293b", paddingBottom: 0 }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              background: "transparent", border: "none", cursor: "pointer",
              padding: "10px 20px", fontSize: 14, fontWeight: tab === t ? 600 : 400,
              color: tab === t ? "#3b82f6" : "#64748b",
              borderBottom: tab === t ? "2px solid #3b82f6" : "2px solid transparent",
              textTransform: "capitalize", marginBottom: -1
            }}>{t}</button>
          ))}
        </div>

        {/* Overview tab */}
        {tab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 36 }}>
              {[
                { label: "Total Users", value: users.length, color: "#3b82f6" },
                { label: "Job Postings", value: jobs.length, color: "#8b5cf6" },
                { label: "Applications", value: 22, color: "#22c55e" },
                { label: "Disabled Accounts", value: users.filter(u => u.disabled).length, color: "#ef4444" }
              ].map(({ label, value, color }) => (
                <div key={label} style={{ background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #334155", textAlign: "center" }}>
                  <div style={{ fontSize: 32, fontWeight: 800, color, fontFamily: "Georgia, serif" }}>{value}</div>
                  <div style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>{label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div style={{ background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #334155" }}>
                <h3 style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 600, margin: "0 0 16px" }}>Recent Users</h3>
                {users.slice(0, 4).map(user => (
                  <div key={user.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #0f172a" }}>
                    <div>
                      <div style={{ color: "#f1f5f9", fontSize: 14 }}>{user.name}</div>
                      <div style={{ color: "#475569", fontSize: 12 }}>{user.email}</div>
                    </div>
                    <span style={{ background: `${roleColor[user.role]}22`, color: roleColor[user.role], padding: "2px 10px", borderRadius: 20, fontSize: 12 }}>{user.role}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: "#1e293b", borderRadius: 12, padding: 24, border: "1px solid #334155" }}>
                <h3 style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 600, margin: "0 0 16px" }}>Recent Postings</h3>
                {jobs.slice(0, 4).map(job => (
                  <div key={job.id} style={{ padding: "10px 0", borderBottom: "1px solid #0f172a" }}>
                    <div style={{ color: "#f1f5f9", fontSize: 14 }}>{job.title}</div>
                    <div style={{ color: "#475569", fontSize: 12 }}>{job.institution} · {job.location}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users tab */}
        {tab === "users" && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 16px" }}>All Users ({users.length})</h2>
            <div style={{ background: "#1e293b", borderRadius: 12, border: "1px solid #334155", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #334155" }}>
                    {["Name", "Email", "Role", "Joined", "Status", "Actions"].map(h => (
                      <th key={h} style={{ padding: "14px 16px", textAlign: "left", color: "#64748b", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id} style={{ borderBottom: "1px solid #0f172a" }}>
                      <td style={{ padding: "14px 16px", color: "#f1f5f9", fontSize: 14 }}>{user.name}</td>
                      <td style={{ padding: "14px 16px", color: "#64748b", fontSize: 13 }}>{user.email}</td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ background: `${roleColor[user.role]}22`, color: roleColor[user.role], padding: "3px 10px", borderRadius: 20, fontSize: 12 }}>{user.role}</span>
                      </td>
                      <td style={{ padding: "14px 16px", color: "#64748b", fontSize: 13 }}>{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{
                          background: user.disabled ? "rgba(239,68,68,0.1)" : "rgba(34,197,94,0.1)",
                          color: user.disabled ? "#f87171" : "#4ade80",
                          padding: "3px 10px", borderRadius: 20, fontSize: 12
                        }}>{user.disabled ? "Disabled" : "Active"}</span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <button onClick={() => setDisableUserConfirm(user.id)} style={{
                          background: user.disabled ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
                          border: `1px solid ${user.disabled ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)"}`,
                          color: user.disabled ? "#4ade80" : "#f87171",
                          padding: "4px 12px", borderRadius: 6, fontSize: 12, cursor: "pointer"
                        }}>{user.disabled ? "Enable" : "Disable"}</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Jobs tab */}
        {tab === "jobs" && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 16px" }}>All Job Postings ({jobs.length})</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {jobs.map(job => (
                <div key={job.id} style={{ background: "#1e293b", borderRadius: 12, padding: "20px 24px", border: "1px solid #334155", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 600, margin: "0 0 4px" }}>{job.title}</h3>
                    <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>{job.institution} · {job.location} · Deadline: {new Date(job.deadline).toLocaleDateString()}</p>
                  </div>
                  <button onClick={() => setDeleteJobConfirm(job.id)} style={{
                    background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
                    color: "#f87171", padding: "7px 16px", borderRadius: 8, fontSize: 13, cursor: "pointer"
                  }}>Remove posting</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Disable user confirm */}
      {disableUserConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "1rem" }}>
          <div style={{ background: "#1e293b", borderRadius: 16, padding: 36, maxWidth: 400, width: "100%", border: "1px solid #334155", textAlign: "center" }}>
            {(() => { const u = users.find(u => u.id === disableUserConfirm); return (
              <>
                <h3 style={{ color: "#f1f5f9", margin: "0 0 12px", fontFamily: "Georgia, serif" }}>
                  {u?.disabled ? "Enable" : "Disable"} {u?.name}?
                </h3>
                <p style={{ color: "#64748b", margin: "0 0 24px", fontSize: 14 }}>
                  {u?.disabled ? "This will restore their access." : "This will prevent them from logging in."}
                </p>
              </>
            ); })()}
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setDisableUserConfirm(null)} style={{ flex: 1, padding: "10px", borderRadius: 8, border: "1px solid #334155", background: "transparent", color: "#94a3b8", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { toggleUser(disableUserConfirm); setDisableUserConfirm(null); }} style={{ flex: 1, padding: "10px", borderRadius: 8, border: "none", background: "#3b82f6", color: "#fff", cursor: "pointer", fontWeight: 600 }}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete job confirm */}
      {deleteJobConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "1rem" }}>
          <div style={{ background: "#1e293b", borderRadius: 16, padding: 36, maxWidth: 400, width: "100%", border: "1px solid #334155", textAlign: "center" }}>
            <h3 style={{ color: "#f1f5f9", margin: "0 0 12px", fontFamily: "Georgia, serif" }}>Remove this job posting?</h3>
            <p style={{ color: "#64748b", margin: "0 0 24px", fontSize: 14 }}>This action cannot be undone.</p>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setDeleteJobConfirm(null)} style={{ flex: 1, padding: "10px", borderRadius: 8, border: "1px solid #334155", background: "transparent", color: "#94a3b8", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => deleteJob(deleteJobConfirm)} style={{ flex: 1, padding: "10px", borderRadius: 8, border: "none", background: "#ef4444", color: "#fff", cursor: "pointer", fontWeight: 600 }}>Remove</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}