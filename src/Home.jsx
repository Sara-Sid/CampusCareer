import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { mockJobs } from "../data/mockJobs";

export default function Home() {
  const { currentUser, userRole } = useAuth();

  function getDashboardLink() {
    if (userRole === "admin") return "/admin";
    if (userRole === "recruiter") return "/recruiter";
    return "/seeker";
  }

  const featuredJobs = mockJobs.slice(0, 3);

  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", color: "#f1f5f9" }}>

      {/* Hero */}
      <section style={{
        padding: "80px 2rem 60px",
        textAlign: "center",
        background: "linear-gradient(180deg, #0f172a 0%, #0f172a 60%, #0f172a 100%)",
        position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)",
          width: 600, height: 300, borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(59,130,246,0.12) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />
        <div style={{ position: "relative" }}>
          <div style={{
            display: "inline-block", padding: "4px 14px", borderRadius: 20,
            background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)",
            color: "#60a5fa", fontSize: 13, fontWeight: 500, marginBottom: 24
          }}>
            Higher Education's #1 Job Platform
          </div>
          <h1 style={{
            fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 800,
            fontFamily: "'Georgia', serif", lineHeight: 1.1,
            margin: "0 auto 20px", maxWidth: 700,
            background: "linear-gradient(135deg, #f1f5f9 0%, #94a3b8 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            Find Your Next Academic Position
          </h1>
          <p style={{ color: "#64748b", fontSize: 18, maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Connect with universities and colleges across the country. Browse faculty, administrative, and staff openings.
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/jobs" style={{
              background: "#3b82f6", color: "#fff", textDecoration: "none",
              padding: "13px 28px", borderRadius: 8, fontSize: 15, fontWeight: 600,
              display: "inline-flex", alignItems: "center", gap: 8
            }}>Browse All Jobs →</Link>
            {currentUser ? (
              <Link to={getDashboardLink()} style={{
                background: "transparent", color: "#94a3b8", textDecoration: "none",
                padding: "13px 28px", borderRadius: 8, fontSize: 15, fontWeight: 500,
                border: "1px solid #334155"
              }}>Go to Dashboard</Link>
            ) : (
              <Link to="/register" style={{
                background: "transparent", color: "#94a3b8", textDecoration: "none",
                padding: "13px 28px", borderRadius: 8, fontSize: 15, fontWeight: 500,
                border: "1px solid #334155"
              }}>Create Account</Link>
            )}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div style={{
        display: "flex", justifyContent: "center", gap: "60px",
        padding: "32px 2rem", borderTop: "1px solid #1e293b", borderBottom: "1px solid #1e293b",
        flexWrap: "wrap"
      }}>
        {[["6+", "Open Positions"], ["3", "Institutions"], ["3", "User Roles"], ["100%", "Free to Apply"]].map(([num, label]) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#3b82f6", fontFamily: "Georgia, serif" }}>{num}</div>
            <div style={{ color: "#64748b", fontSize: 13, marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Featured Jobs */}
      <section style={{ padding: "64px 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <h2 style={{ fontSize: 26, fontWeight: 700, fontFamily: "Georgia, serif", margin: 0 }}>Featured Positions</h2>
          <Link to="/jobs" style={{ color: "#3b82f6", textDecoration: "none", fontSize: 14 }}>View all →</Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {featuredJobs.map(job => (
            <Link key={job.id} to={`/jobs/${job.id}`} style={{ textDecoration: "none" }}>
              <div style={{
                background: "#1e293b", borderRadius: 12, padding: 24,
                border: "1px solid #334155",
                transition: "all 0.2s", cursor: "pointer"
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#334155"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 8, background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 16, fontWeight: 700, color: "#fff"
                  }}>
                    {job.institution.charAt(0)}
                  </div>
                  <span style={{
                    background: "rgba(59,130,246,0.15)", color: "#60a5fa",
                    padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500
                  }}>{job.type}</span>
                </div>
                <h3 style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 600, margin: "0 0 4px" }}>{job.title}</h3>
                <p style={{ color: "#64748b", fontSize: 13, margin: "0 0 16px" }}>{job.institution} · {job.location}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#22c55e", fontSize: 13, fontWeight: 500 }}>
                    ${job.salaryMin.toLocaleString()} – ${job.salaryMax.toLocaleString()}
                  </span>
                  <span style={{ color: "#475569", fontSize: 12 }}>
                    Deadline: {new Date(job.deadline).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      {!currentUser && (
        <section style={{
          margin: "0 2rem 64px",
          maxWidth: 1060, marginLeft: "auto", marginRight: "auto",
          background: "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))",
          border: "1px solid rgba(59,130,246,0.3)", borderRadius: 16, padding: "48px",
          textAlign: "center"
        }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, fontFamily: "Georgia, serif", margin: "0 0 12px" }}>Ready to find your position?</h2>
          <p style={{ color: "#64748b", margin: "0 0 28px" }}>Join as a job seeker or post openings as a recruiter.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <Link to="/register" style={{
              background: "#3b82f6", color: "#fff", textDecoration: "none",
              padding: "11px 24px", borderRadius: 8, fontSize: 14, fontWeight: 600
            }}>Create Account</Link>
            <Link to="/login" style={{
              background: "transparent", color: "#94a3b8", textDecoration: "none",
              padding: "11px 24px", borderRadius: 8, fontSize: 14,
              border: "1px solid #334155"
            }}>Sign In</Link>
          </div>
        </section>
      )}
    </div>
  );
}