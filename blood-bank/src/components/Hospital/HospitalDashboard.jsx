import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEnvelope, FaHandHoldingMedical, FaClipboardList, FaBell } from "react-icons/fa";
import "./HospitalDashboard.css";

const HospitalDashboard = () => {
  const navigate = useNavigate();
  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hospitalToken = localStorage.getItem("hospitalToken");
    const hospitalData = JSON.parse(localStorage.getItem("hospitalData"));

    if (!hospitalToken || !hospitalData) {
      alert("Unauthorized access! Please log in.");
      navigate("/hospital-login");
      return;
    }

    setHospital(hospitalData);

    const fetchHospitalDetails = async () => {
      try {
        const response = await axios.get(`https://rakthsethu.onrender.com/api/hospitals/${hospitalData._id}`);
        setHospital(response.data);
      } catch (error) {
        console.error("Error fetching hospital details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHospitalDetails();
  }, [navigate]);

  if (loading) {
    return <div className="hospital-dashboard-loading">Loading...</div>;
  }

  return (
    <div className="hospital-dashboard-container">
      <h1 className="hospital-dashboard-title">Welcome, {hospital?.hospitalName || "Hospital"}!</h1>
      <p className="hospital-dashboard-subtitle">Manage your blood requests efficiently</p>

      <div className="hospital-card-container">
        <div className="hospital-card hospital-profile-card">
          <h4 className="hospital-card-title">Hospital Profile</h4>
          <p><strong>Name:</strong> {hospital?.hospitalName || "N/A"}</p>
          <p><strong>Email:</strong> {hospital?.email || "N/A"}</p>
          <p><strong>Type:</strong> {hospital?.hospitalType || "N/A"}</p>
        </div>

        <div className="hospital-inbox-section">
          <button className="hospital-dashboard-btn inbox-btn" onClick={() => navigate(`/messages/hospital/${hospital?._id}`)}>
            <FaEnvelope />
          </button>
        </div>

        <div className="hospital-card hospital-request-blood">
          <h4 className="hospital-card-title">Request Blood</h4>
          <p className="hospital-card-description">Need blood for your patients? Request blood easily with one click.</p>
          <button className="hospital-dashboard-btn" onClick={() => navigate("/request-blood")}> 
            <FaHandHoldingMedical className="hospital-card-icon" />
          </button>
        </div>

        <div className="hospital-card hospital-manage-requests">
          <h4 className="hospital-card-title">Manage Requests</h4>
          <p className="hospital-card-description">Track and manage all your blood requests efficiently.</p>
          <button className="hospital-dashboard-btn" onClick={() => navigate("/manage-requests")}> 
            <FaClipboardList className="hospital-card-icon" />
          </button>
        </div>

        <div className="hospital-card hospital-notifications">
          <h4 className="hospital-card-title">Notifications</h4>
          <p className="hospital-card-description">View all blood request approvals from donors.</p>
          <button className="hospital-dashboard-btn" onClick={() => navigate("/notifications")}> 
            <FaBell className="hospital-card-icon" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HospitalDashboard;
