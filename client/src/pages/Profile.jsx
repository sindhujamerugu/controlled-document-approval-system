import { useMemo } from "react";
import { useAuth } from "../auth/AuthContext";
import Navbar from "../components/Navbar";

function Profile() {
  const { user } = useAuth();
  const initials = useMemo(() => {
    const name = user?.name || "User";
    return name
      .split(" ")
      .filter(Boolean)
      .map((segment) => segment[0]?.toUpperCase())
      .slice(0, 2)
      .join("") || "DV";
  }, [user]);

  return (
    <div>
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h2>My Profile</h2>
          <p className="page-description">Your account details and role information.</p>
        </div>

        <div className="profile-card">
          <div className="profile-panel">
            <div className="profile-avatar-large">{initials}</div>
            <div>
              <div className="profile-name-large">{user?.name || "Unknown User"}</div>
              <div style={{ marginTop: '6px' }}>
                <span className="status-badge status-review" style={{ fontSize: '12px' }}>
                  {user?.role || 'No role'}
                </span>
              </div>
            </div>
          </div>

          <div className="profile-details">
            <div className="profile-detail-row">
              <span>Name</span>
              <strong>{user?.name || "—"}</strong>
            </div>
            <div className="profile-detail-row">
              <span>Email</span>
              <strong>{user?.email || "—"}</strong>
            </div>
            <div className="profile-detail-row">
              <span>Role</span>
              <strong>{user?.role || "—"}</strong>
            </div>
            {user?.createdAt && (
              <div className="profile-detail-row">
                <span>Member Since</span>
                <strong>{new Date(user.createdAt).toLocaleDateString()}</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
