import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { getUser, logout } from "./api.js";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Contributor from "./pages/Contributor.jsx";
import Reviewer from "./pages/Reviewer.jsx";

const home = (u) => (u ? (u.role === "REVIEWER" ? "/reviewer" : "/contributor") : "/login");

function Guard({ role, children }) {
  const user = getUser();
  const navigate = useNavigate();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={home(user)} replace />;
  return (
    <>
      <header className="bar">
        <strong>Submission Review</strong>
        <span>
          {user.name} ({user.role})
        </span>
        <button
          className="ghost"
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          Log out
        </button>
      </header>
      <main>{children}</main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/contributor" element={<Guard role="CONTRIBUTOR"><Contributor /></Guard>} />
      <Route path="/reviewer" element={<Guard role="REVIEWER"><Reviewer /></Guard>} />
      <Route path="*" element={<Navigate to={home(getUser())} replace />} />
    </Routes>
  );
}
