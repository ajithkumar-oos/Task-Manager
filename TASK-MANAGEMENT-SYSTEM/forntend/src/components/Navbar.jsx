import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  return (
    <nav className="nav">
      <Link to="/" className="brand">
        TaskFlow
      </Link>

      <div className="navLinks">
        <Link to="/">Dashboard</Link>
        <Link to="/history">History</Link>

        {(user.role === "admin" || user.role === "manager") && (
          <>
            <Link to="/admin/tasks">Tasks</Link>
            <Link to="/admin/projects">Projects</Link>
          </>
        )}

        {user.role === "admin" && <Link to="/admin/users">Users</Link>}

        <button type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}