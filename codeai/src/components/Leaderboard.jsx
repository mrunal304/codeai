export default function Leaderboard() {
  const data = [
    { name: "Neesha", solved: 85, score: 790 },
    { name: "Mrunali", solved: 120, score: 980 },
    { name: "Adhityan", solved: 110, score: 920 },
    { name: "Rutuja", solved: 105, score: 890 },
    { name: "Riddhi", solved: 95, score: 850 },
    { name: "Siddhi", solved: 90, score: 820 },
  ];

  return (
    <div style={{ padding: "32px 40px" }}>
      <h2 style={{ marginBottom: 20 }}>🏆 Leaderboard</h2>

      <div style={card}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={thead}>
              <th style={th}>Rank</th>
              <th style={th}>Name</th>
              <th style={th}>Solved</th>
              <th style={th}>Score</th>
            </tr>
          </thead>

          <tbody>
            {data.map((user, i) => (
              <tr
                key={i}
                style={{
                  ...row,
                  background:
                    i === 0 ? "#fff7ed" :
                    i === 1 ? "#f8fafc" :
                    i === 2 ? "#fdf4ff" : "white",
                }}
              >
                <td style={td}>
                  {i === 0 && "🥇"}
                  {i === 1 && "🥈"}
                  {i === 2 && "🥉"}
                  {i > 2 && i + 1}
                </td>
                <td style={{ ...td, fontWeight: 600 }}>{user.name}</td>
                <td style={td}>{user.solved}</td>
                <td style={{ ...td, fontWeight: 600 }}>{user.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// styles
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
  fontWeight: 600,
};

const td = {
  padding: "16px 20px",
  fontSize: 14,
};

const row = {
  borderBottom: "1px solid #f0f0f0",
  transition: "all 0.2s",
};