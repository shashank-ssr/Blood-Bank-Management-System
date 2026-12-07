import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken");

    if (!adminToken) {
      navigate("/admin-login");
    } else {
      setIsAuthorized(true);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    alert("Logged out successfully!");
    navigate("/admin-login");
  };

  if (!isAuthorized) return null;

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-left">
        <h2 className="admin-navbar-brand">Admin Panel</h2>
      </div>
      <div className="admin-navbar-menu">
        <Link to="/dashboard" className="admin-navbar-link">Home</Link>
        <Link to="/admin/manage-requests" className="admin-navbar-link">View Blood Requests</Link>
        <Link to="/admin/hospitals" className="admin-navbar-link">View Hospital/Blood Banks</Link>
        <Link to="/admin/donors" className="admin-navbar-link">View Donors</Link>
        <Link to="/admin/contact-messages" className="admin-navbar-link">View FeedBack Messages</Link>
        <button onClick={handleLogout} className="admin-navbar-link logout-btn">Logout</button>
      </div>
    </nav>
  );
};

export default AdminNavbar;
