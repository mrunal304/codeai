import { useState } from "react";

export default function History() {
  const [search, setSearch] = useState("");

  const data = [
    { name: "Two Sum", status: "Solved", difficulty: "Easy", time: "5 min", date: "2026-04-10" },
    { name: "Valid Parentheses", status: "Attempted", difficulty: "Easy", time: "10 min", date: "2026-04-11" },
    { name: "LRU Cache", status: "Failed", difficulty: "Medium", time: "25 min", date: "2026-04-12" },
    { name: "Binary Search", status: "Solved", difficulty: "Easy", time: "4 min", date: "2026-04-13" },
    { name: "N-Queens", status: "Failed", difficulty: "Hard", time: "40 min", date: "2026-04-14" },
  ];

  const filtered = data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "32px 40px" }}>
      <h2 style={{ marginBottom: 20 }}>📜 History</h2>

      {/* Search */}
      <input
        placeholder="Search problems..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={searchBox}
      />

      {/* Table */}
      <div style={card}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={thead}>
              <th style={th}>Problem</th>
              <th style={th}>Status</th>
              <th style={th}>Difficulty</th>
              <th style={th}>Time</th>
              <th style={th}>Date</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((item, i) => (
              <tr key={i} style={row}>
                <td style={{ ...td, fontWeight: 600 }}>{item.name}</td>
                <td style={td}>{getStatus(item.status)}</td>
                <td style={td}>{getDifficulty(item.difficulty)}</td>
                <td style={td}>{item.time}</td>
                <td style={td}>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// helpers
function getStatus(status) {
  if (status === "Solved") return "✅ Solved";
  if (status === "Attempted") return "🔄 Attempted";
  return "❌ Failed";
}

function getDifficulty(level) {
  const colors = {
    Easy: "#16a34a",
    Medium: "#ca8a04",
    Hard: "#dc2626",
  };

  return (
    <span style={{
      padding: "4px 12px",
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 600,
      border: `1px solid ${colors[level]}`,
      color: colors[level],
    }}>
      {level}
    </span>
  );
}

// styles
const searchBox = {
  marginBottom: 16,
  padding: "10px 14px",
  width: "300px",
  borderRadius: 10,
  border: "1px solid #ddd",
  outline: "none",
};

const card = {
  background: "#fff",
  border: "1px solid #ebebeb",
  borderRadius: 16,
  overflow: "hidden",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
};

const thead = {
  background: "#fafafa",
  borderBottom: "1px solid #ebebeb",
};

const th = {
  padding: "14px 20px",
  textAlign: "left",
  fontSize: 13,
  color: "#888",
};

const td = {
  padding: "16px 20px",
  fontSize: 14,
};

const row = {
  borderBottom: "1px solid #f0f0f0",
};