import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { mockJobs, categories, locations } from "../data/mockJobs";

export default function JobListings() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [location, setLocation] = useState("All Locations");
  const [salaryMin, setSalaryMin] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 4;

  const filtered = useMemo(() => {
    return mockJobs.filter(job => {
      const matchSearch = !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.institution.toLowerCase().includes(search.toLowerCase()) ||
        job.description.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "All Categories" || job.department === category;
      const matchLoc = location === "All Locations" || job.location === location;
      const matchSalary = job.salaryMin >= salaryMin;
      return matchSearch && matchCat && matchLoc && matchSalary;
    });
  }, [search, category, location, salaryMin]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const selectStyle = {
    padding: "9px 12px", borderRadius: 8, background: "#1e293b",
    border: "1px solid #334155", color: "#f1f5f9", fontSize: 13, outline: "none",
    cursor: "pointer"
  };

  return (
    <div style={{ background: "#0f172a", minHeight: "calc(100vh - 64px)", color: "#f1f5f9" }}>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #1e293b", padding: "32px 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, fontFamily: "Georgia, serif", margin: "0 0 6px" }}>
            Browse Positions
          </h1>
          <p style={{ color: "#64748b", margin: "0 0 24px" }}>
            {filtered.length} position{filtered.length !== 1 ? "s" : ""} available
          </p>

          {/* Search bar */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input
              placeholder="Search by title, institution, keyword..."
              value={search}
              onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
              style={{
                flex: "1 1 280px", padding: "10px 14px", borderRadius: 8,
                background: "#1e293b", border: "1px solid #334155",
                color: "#f1f5f9", fontSize: 14, outline: "none"
              }}
            />
            <select value={category} onChange={e => { setCategory(e.target.value); setCurrentPage(1); }} style={selectStyle}>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={location} onChange={e => { setLocation(e.target.value); setCurrentPage(1); }} style={selectStyle}>
              {locations.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <select value={salaryMin} onChange={e => { setSalaryMin(Number(e.target.value)); setCurrentPage(1); }} style={selectStyle}>
              <option value={0}>Any salary</option>
              <option value={60000}>$60k+</option>
              <option value={80000}>$80k+</option>
              <option value={100000}>$100k+</option>
              <option value={120000}>$120k+</option>
            </select>
          </div>
        </div>
      </div>

      {/* Job cards */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 2rem" }}>
        {paginated.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#475569" }}>
            <p style={{ fontSize: 18 }}>No positions match your search.</p>
            <button onClick={() => { setSearch(""); setCategory("All Categories"); setLocation("All Locations"); setSalaryMin(0); }}
              style={{ background: "#3b82f6", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer", marginTop: 12 }}>
              Clear filters
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {paginated.map(job => (
              <Link key={job.id} to={`/jobs/${job.id}`} style={{ textDecoration: "none" }}>
                <div style={{
                  background: "#1e293b", borderRadius: 12, padding: "24px 28px",
                  border: "1px solid #334155", display: "flex", gap: 20, alignItems: "flex-start",
                  transition: "all 0.2s"
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#334155"; }}
                >
                  {/* Logo */}
                  <div style={{
                    width: 52, height: 52, borderRadius: 10, flexShrink: 0,
                    background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 20, fontWeight: 700, color: "#fff"
                  }}>
                    {job.institution.charAt(0)}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                      <div>
                        <h3 style={{ color: "#f1f5f9", fontSize: 17, fontWeight: 600, margin: "0 0 4px" }}>{job.title}</h3>
                        <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>{job.institution} · {job.location}</p>
                      </div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <span style={{
                          background: "rgba(59,130,246,0.15)", color: "#60a5fa",
                          padding: "4px 10px", borderRadius: 20, fontSize: 12
                        }}>{job.department}</span>
                        <span style={{
                          background: "rgba(34,197,94,0.1)", color: "#4ade80",
                          padding: "4px 10px", borderRadius: 20, fontSize: 12
                        }}>{job.type}</span>
                      </div>
                    </div>

                    <p style={{ color: "#475569", fontSize: 13, margin: "12px 0", lineHeight: 1.6 }}>
                      {job.description.slice(0, 140)}...
                    </p>

                    <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center" }}>
                      <span style={{ color: "#22c55e", fontSize: 14, fontWeight: 500 }}>
                        ${job.salaryMin.toLocaleString()} – ${job.salaryMax.toLocaleString()}/yr
                      </span>
                      <span style={{ color: "#475569", fontSize: 13 }}>
                        Deadline: {new Date(job.deadline).toLocaleDateString()}
                      </span>
                      <span style={{ color: "#475569", fontSize: 13 }}>
                        Starts: {new Date(job.startDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div style={{ flexShrink: 0 }}>
                    <span style={{
                      background: "#3b82f6", color: "#fff",
                      padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 500
                    }}>View →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 36 }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button key={page} onClick={() => setCurrentPage(page)} style={{
                width: 36, height: 36, borderRadius: 8, border: "1px solid",
                borderColor: currentPage === page ? "#3b82f6" : "#334155",
                background: currentPage === page ? "#3b82f6" : "transparent",
                color: currentPage === page ? "#fff" : "#94a3b8",
                cursor: "pointer", fontSize: 14, fontWeight: 500
              }}>{page}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}