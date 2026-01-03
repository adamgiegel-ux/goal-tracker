import { Link, Route, Routes, Navigate } from "react-router-dom";
import Today from "./pages/Today";
import Goals from "./pages/Goals";
import GoalDetail from "./pages/GoalDetail";

export default function App() {
  return (
    <div style={{ padding: 16 }}>
      <nav style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <Link to="/today">Today</Link>
        <Link to="/goals">Goals</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/today" replace />} />
        <Route path="/today" element={<Today />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/goals/:goalId" element={<GoalDetail />} />
      </Routes>
    </div>
  );
}
