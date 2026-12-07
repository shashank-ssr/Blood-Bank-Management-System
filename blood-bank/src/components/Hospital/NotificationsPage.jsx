import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./NotificationsPage.css";

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedHospital = JSON.parse(localStorage.getItem("hospitalData"));
    const hospitalEmail = storedHospital?.email;

    if (!hospitalEmail) {
      setError("Hospital email not found. Please log in.");
      setLoading(false);
      return;
    }

    fetchNotifications(hospitalEmail);
  }, []);

  const fetchNotifications = async (hospitalEmail) => {
    try {
      const response = await axios.get(
        `https://rakthsethu.onrender.com/api/notifications/${hospitalEmail}`
      );
      setNotifications(response.data.notifications || []);
    } catch (error) {
      console.error("❌ Error fetching notifications:", error);
      setError("Failed to fetch notifications.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendAppointment = (notification) => {
    navigate("/appointment", { state: { donor: notification } });
  };

  return (
    <div className="unique-notifications-container">
      <h2 className="unique-notifications-title">Notifications</h2>
      {loading ? (
        <p className="unique-notifications-loading">Loading notifications...</p>
      ) : error ? (
        <p className="unique-notifications-error">{error}</p>
      ) : notifications.length > 0 ? (
        <ul className="unique-notifications-list">
          {notifications.map((notification) => (
            <li key={notification._id} className="unique-notification-item">
              <p><strong>Donor:</strong> {notification.donorName} ({notification.donorEmail})</p>
              <p><strong>Phone:</strong> {notification.donorPhone}</p>
              <p><strong>Message:</strong> {notification.message}</p>
              <p><strong>Time:</strong> {new Date(notification.timestamp).toLocaleString()}</p>
              <button 
                className="unique-notifications-appointment-btn"
                onClick={() => handleSendAppointment(notification)}
              >
                Send Appointment
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="unique-notifications-empty">No notifications found.</p>
      )}
    </div>
  );
};

export default NotificationsPage;
