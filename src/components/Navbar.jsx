import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const isAdmin = localStorage.getItem("userRole") === "admin";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userID");
    localStorage.removeItem("username");
    localStorage.removeItem("useremail");
    localStorage.removeItem("userRole");

    navigate("/");
  };

  return (
    <div className="nav">
      <div className="left">
        <h1>SHOPY</h1>
      </div>

      <div className="right">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
          <h2>Products</h2>
        </NavLink>

        <NavLink to="/orders" className={({ isActive }) => isActive ? "active" : ""}>
          <h2>Orders</h2>
        </NavLink>

        {isAdmin && (
          <NavLink to="/admin" className={({ isActive }) => isActive ? "active" : ""}>
            <h2>Admin</h2>
          </NavLink>
        )}

        <NavLink to="/profile" className={({ isActive }) => isActive ? "active" : ""}>
          <h2>Profile</h2>
        </NavLink>

        <h2
          onClick={() => setShowLogoutDialog(true)}
          style={{ cursor: "pointer" }}
        >
          Logout
        </h2>
      </div>

      {showLogoutDialog && (
        <div className="logout-overlay" role="dialog" aria-modal="true" aria-labelledby="logout-title">
          <div className="logout-dialog">
            <h3 id="logout-title">Log out of SHOPY?</h3>
            <p>You will need to sign in again to access your account.</p>
            <div className="logout-actions">
              <button className="cancel-logout" onClick={() => setShowLogoutDialog(false)}>Cancel</button>
              <button className="confirm-logout" onClick={handleLogout}>Log out</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
