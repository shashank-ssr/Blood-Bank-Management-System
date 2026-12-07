import { useState } from "react";
import "./AdminDashboard.css"; // Import CSS file

const AdminDashboard = () => {
  const [message, setMessage] = useState("Welcome, Admin!");

  return (
    <div className="blood-admin-dashboard-container">
      <p className="blood-admin-dashboard-message">{message}</p>
    </div>
  );
};

export default AdminDashboard;
