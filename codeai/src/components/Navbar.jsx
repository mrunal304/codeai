import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 40px", background: "#fff", borderBottom: "1px solid #ebebeb",
      position: "sticky", top: 0, zIndex: 100, width: "100%", boxSizing: "border-box",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>C</span>
        </div>
        <span style={{ fontWeight: 700, fontSize: 17 }}>CodeAI</span>
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", gap: 36 }}>
        {[
          { label: "Dashboard", path: "/" },
          { label: "Leaderboard", path: "/leaderboard" },
          { label: "History", path: "/history" },
        ].map(({ label, path }) => (
          <NavLink
            key={label}
            to={path}
            end={path === "/"}
            style={({ isActive }) => ({
              textDecoration: "none",
              fontSize: 14,
              fontWeight: isActive ? 600 : 400,
              color: isActive ? "#6366f1" : "#555",
              borderBottom: isActive ? "2px solid #6366f1" : "2px solid transparent",
              paddingBottom: 2,
              transition: "all 0.15s",
            })}
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* User */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: "50%",
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", fontWeight: 700, fontSize: 13,
        }}>AR</div>
        <span style={{ fontWeight: 500, fontSize: 14 }}>Arjun</span>
      </div>
    </nav>
  );
}