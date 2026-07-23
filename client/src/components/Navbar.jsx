import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const initials = user?.name
    ? user.name
        .split(" ")
        .filter(Boolean)
        .map((part) => part[0]?.toUpperCase())
        .slice(0, 2)
        .join("")
    : "DV";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar-shell">
      <div className="navbar-brand">
        <div className="navbar-logo">DV</div>
        <div className="navbar-text">
          <div className="navbar-title">Document Verify</div>
          <div className="navbar-subtitle">Controlled Document Approval</div>
        </div>
      </div>

      <div className="navbar-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/audit">Audit Logs</Link>
        <Link to="/profile">My Profile</Link>
      </div>

      <div className="navbar-profile" ref={dropdownRef}>
        <button type="button" className="profile-button" onClick={() => setDropdownOpen((value) => !value)}>
          <div className="profile-avatar">{initials}</div>
          <div className="profile-meta">
            <span className="profile-name">{user?.name || "Guest"}</span>
            <span className="profile-role">{user?.role || "No role"}</span>
          </div>
        </button>

        {dropdownOpen && (
          <div className="profile-dropdown">
            <div className="profile-dropdown-header">
              <div className="profile-dropdown-avatar">{initials}</div>
              <div className="profile-dropdown-info">
                <div className="profile-dropdown-name">{user?.name || 'Guest User'}</div>
                <div className="profile-dropdown-email">{user?.email || 'No email'}</div>
              </div>
            </div>
            <Link to="/profile" className="dropdown-link" onClick={() => setDropdownOpen(false)}>
              View profile
            </Link>
            <button type="button" className="dropdown-link logout-link" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;