import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for routing
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-sections">
          <div className="footer-section">
            <h3>Want to Donate Blood</h3>
            <ul>
              <li><Link to="/donor-login">Donor Login</Link></li>
              <li><Link to="/donor-signup">Become a Donor</Link></li>
              <li><Link to="/why-donate">About Blood Donation</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Blood Bank/Hospital Login</h3>
            <ul>
              <li><Link to="/hospital-login">Hospital/Blood Bank Login</Link></li>
              <li><Link to="/hospital-signup">Add your Blood Bank/Hospital</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>About Us</h3>
            <ul>
              <li><Link to="/about-us">About RaktSetu</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-logo">
            <span>&copy; {new Date().getFullYear()} by RaktSetu</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
