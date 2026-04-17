import { BrowserRouter, Routes, Route } from "react-router-dom";
import Leaderboard from "./components/Leaderboard";
import History from "./components/History";
import DSAMasteryDashboard from "./components/DSAMasteryDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* DSA Mastery Dashboard has its own built-in sidebar + navbar */}
        <Route path="/" element={<DSAMasteryDashboard />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;