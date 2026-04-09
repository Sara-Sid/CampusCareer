import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { currentUser, userRole, userData, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  function getDashboardLink() {
    if (userRole === "admin") return "/admin";
    if (userRole === "recruiter") return "/recruiter";
    return "/seeker";
  }

  function isActive(path) {
    return location.pathname === path;
  }

  return (
    <nav style={{
      background: "#0f172a",
      borderBottom: "1px solid #1e293b",
      padding: "0 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "64px",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16, fontWeight: 700, color: "#fff"
        }}>C</div>
        <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 18, fontFamily: "'Georgia', serif", letterSpacing: "-0.3px" }}>
          Campus<span style={{ color: "#3b82f6" }}>Careers</span>
        </span>
      </Link>

      {/* Center links */}
      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
        {[{ to: "/", label: "Home" }, { to: "/jobs", label: "Browse Jobs" }].map(({ to, label }) => (
          <Link key={to} to={to} style={{
            color: isActive(to) ? "#3b82f6" : "#94a3b8",
            textDecoration: "none",
            padding: "6px 14px",
            borderRadius: 6,
            fontSize: 14,
            fontWeight: isActive(to) ? 600 : 400,
            background: isActive(to) ? "rgba(59,130,246,0.1)" : "transparent",
            transition: "all 0.2s"
          }}>{label}</Link>
        ))}
        {currentUser && (
          <Link to={getDashboardLink()} style={{
            color: isActive(getDashboardLink()) ? "#3b82f6" : "#94a3b8",
            textDecoration: "none",
            padding: "6px 14px",
            borderRadius: 6,
            fontSize: 14,
            fontWeight: isActive(getDashboardLink()) ? 600 : 400,
            background: isActive(getDashboardLink()) ? "rgba(59,130,246,0.1)" : "transparent",
            transition: "all 0.2s"
          }}>Dashboard</Link>
        )}
      </div>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {currentUser ? (
          <>
            <div style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "6px 12px", background: "#1e293b", borderRadius: 8
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700, color: "#fff"
              }}>
                {userData?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>
              <div>
                <div style={{ color: "#f1f5f9", fontSize: 13, fontWeight: 500, lineHeight: 1 }}>{userData?.name || "User"}</div>
                <div style={{ color: "#64748b", fontSize: 11, textTransform: "capitalize", lineHeight: 1.4 }}>{userRole}</div>
              </div>
            </div>
            <button onClick={handleLogout} style={{
              background: "transparent", border: "1px solid #334155",
              color: "#94a3b8", padding: "6px 14px", borderRadius: 6,
              cursor: "pointer", fontSize: 13,
              transition: "all 0.2s"
            }}
              onMouseEnter={e => { e.target.style.borderColor = "#ef4444"; e.target.style.color = "#ef4444"; }}
              onMouseLeave={e => { e.target.style.borderColor = "#334155"; e.target.style.color = "#94a3b8"; }}
            >Sign out</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              color: "#94a3b8", textDecoration: "none",
              padding: "6px 14px", borderRadius: 6, fontSize: 14,
              transition: "color 0.2s"
            }}>Log in</Link>
            <Link to="/register" style={{
              background: "#3b82f6", color: "#fff", textDecoration: "none",
              padding: "7px 16px", borderRadius: 6, fontSize: 14, fontWeight: 500,
              transition: "background 0.2s"
            }}>Get started</Link>
          </>
        )}
      </div>
    </nav>
  );
}