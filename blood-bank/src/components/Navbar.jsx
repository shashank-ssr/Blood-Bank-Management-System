import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loggedInUserName, setLoggedInUserName] = useState(""); // Store the user's name
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const donorToken = localStorage.getItem("donorToken");
    const hospitalToken = localStorage.getItem("hospitalToken");

    // Fetching the donor data if logged in
    const donorData = donorToken ? JSON.parse(localStorage.getItem("donorData")) : null;
    const hospitalData = hospitalToken ? JSON.parse(localStorage.getItem("hospitalData")) : null;

    if (donorToken && donorData) {
      setLoggedInUserName(donorData.fullName); // Display donor's name
    } else if (hospitalToken && hospitalData) {
      setLoggedInUserName(hospitalData.hospitalName); // Display hospital's name
    } else {
      setLoggedInUserName(""); // Reset name if no one is logged in
    }
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("donorToken");
    localStorage.removeItem("donorData");
    localStorage.removeItem("hospitalToken");
    localStorage.removeItem("hospitalData");

    alert("Logged out successfully!");
    setLoggedInUserName(""); // Reset name after logout
    navigate("/");
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-left">
        <Link className="navbar-brand" to="/">
          RaktSetu
        </Link>
        <div className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </div>

      <div className={`navbar-right navbar-content ${menuOpen ? "open" : ""}`}>
        <Link className="navbar-btn" to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link className="navbar-btn" to="/about-us" onClick={() => setMenuOpen(false)}>
          About Us
        </Link>
        <Link className="navbar-btn" to="/why-donate" onClick={() => setMenuOpen(false)}>
          Why Donate Blood
        </Link>
        <Link className="navbar-btn" to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>

        <div className="navbar-btn navbar-login-btn">
          {loggedInUserName ? (
            <div className="navbar-dropdown-container">
              {/* Button that opens the dropdown */}
              <button className="navbar-dropdown-btn" onClick={() => setMenuOpen(!menuOpen)}>
                {loggedInUserName}
              </button>
              {/* Dropdown menu with the name and logout */}
              {menuOpen && (
                <div className="dropdown-menu">
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <select
              className="navbar-login-dropdown"
              onChange={(e) => navigate(e.target.value)}
            >
              <option value="">Login As</option>
              <option value="/donor-login">Donor</option>
              <option value="/hospital-login">Hospital/Blood Bank</option>
            </select>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
