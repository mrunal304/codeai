import { useState } from "react";

const problems = [
  { id: 1, title: "Two Sum", difficulty: "Easy", category: "Arrays", acceptance: "72%", status: "solved" },
  { id: 2, title: "Reverse a Linked List", difficulty: "Easy", category: "Linked List", acceptance: "68%", status: "solved" },
  { id: 3, title: "Valid Parentheses", difficulty: "Easy", category: "Stack", acceptance: "64%", status: "attempted" },
  { id: 4, title: "Binary Search", difficulty: "Easy", category: "Arrays", acceptance: "55%", status: "solved" },
  { id: 5, title: "Merge Sort Array", difficulty: "Medium", category: "Arrays", acceptance: "49%", status: null },
  { id: 6, title: "LRU Cache", difficulty: "Medium", category: "Design", acceptance: "41%", status: null },
  { id: 7, title: "Word Ladder", difficulty: "Hard", category: "Graphs", acceptance: "28%", status: null },
  { id: 8, title: "N-Queens", difficulty: "Hard", category: "Backtracking", acceptance: "22%", status: null },
];

const difficultyStyle = {
  Easy: { background: "#dcfce7", color: "#16a34a" },
  Medium: { background: "#fef9c3", color: "#ca8a04" },
  Hard: { background: "#fee2e2", color: "#dc2626" },
};

const categories = ["All", "Arrays", "Trees", "DP", "Graphs"];
const difficulties = ["Easy", "Medium", "Hard"];

export default function Dashboard() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeDifficulties, setActiveDifficulties] = useState([]);

  const toggleDifficulty = (d) => {
    setActiveDifficulties((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );
  };

  const filtered = problems.filter((p) => {
    const catMatch = activeCategory === "All" || p.category === activeCategory;
    const diffMatch = activeDifficulties.length === 0 || activeDifficulties.includes(p.difficulty);
    return catMatch && diffMatch;
  });

  return (
    <div style={{ width: "100%", padding: "32px 40px", boxSizing: "border-box", fontFamily: "'Segoe UI', sans-serif" }}>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Solved", value: "34", valueStyle: { color: "#1a1a1a" } },
          { label: "Accuracy", value: "78%", valueStyle: { color: "#16a34a" } },
          { label: "Rank", value: "#142", valueStyle: { color: "#6366f1" } },
          { label: "Streak", value: "5 🔥", valueStyle: { color: "#1a1a1a" } },
        ].map(({ label, value, valueStyle }) => (
          <div key={label} style={{
            background: "#fff", border: "1px solid #ebebeb",
            borderRadius: 12, padding: "18px 24px",
          }}>
            <div style={{ fontSize: 12, color: "#888", marginBottom: 6 }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, ...valueStyle }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 20, flexWrap: "wrap", gap: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, color: "#888", fontWeight: 500 }}>Filter:</span>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: "5px 16px", borderRadius: 20, fontSize: 13, cursor: "pointer",
              border: activeCategory === cat ? "none" : "1px solid #ddd",
              background: activeCategory === cat ? "#6366f1" : "#fff",
              color: activeCategory === cat ? "#fff" : "#555",
              fontWeight: activeCategory === cat ? 600 : 400,
              transition: "all 0.15s",
            }}>{cat}</button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {difficulties.map((d) => {
            const active = activeDifficulties.includes(d);
            const colors = { Easy: "#16a34a", Medium: "#ca8a04", Hard: "#dc2626" };
            return (
              <button key={d} onClick={() => toggleDifficulty(d)} style={{
                padding: "5px 16px", borderRadius: 20, fontSize: 13, cursor: "pointer",
                border: `1.5px solid ${colors[d]}`,
                background: active ? colors[d] : "#fff",
                color: active ? "#fff" : colors[d],
                fontWeight: 500, transition: "all 0.15s",
              }}>{d}</button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: "#fff", border: "1px solid #ebebeb", borderRadius: 14, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafafa", borderBottom: "1px solid #ebebeb" }}>
              {["#", "Problem", "Difficulty", "Category", "Acceptance", "Status"].map((h) => (
                <th key={h} style={{
                  padding: "13px 20px", textAlign: "left",
                  fontSize: 13, color: "#888", fontWeight: 600,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id}
                style={{
                  borderBottom: i < filtered.length - 1 ? "1px solid #f0f0f0" : "none",
                  cursor: "pointer", transition: "background 0.1s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#fafafa"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "14px 20px", color: "#aaa", fontSize: 13 }}>{p.id}</td>
                <td style={{ padding: "14px 20px", fontWeight: 600, fontSize: 14 }}>{p.title}</td>
                <td style={{ padding: "14px 20px" }}>
                  <span style={{
                    padding: "3px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600,
                    ...difficultyStyle[p.difficulty],
                  }}>{p.difficulty}</span>
                </td>
                <td style={{ padding: "14px 20px", fontSize: 13, color: "#555" }}>{p.category}</td>
                <td style={{ padding: "14px 20px", fontSize: 13, color: "#555" }}>{p.acceptance}</td>
                <td style={{ padding: "14px 20px", fontSize: 18 }}>
                  {p.status === "solved" && "✅"}
                  {p.status === "attempted" && "🔄"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}