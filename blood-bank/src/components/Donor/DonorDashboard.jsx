import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEnvelope, FaTint, FaHistory, FaCalendarCheck } from "react-icons/fa";
import "./DonorDashboard.css";

const DonorDashboard = () => {
  const [donor, setDonor] = useState(null);
  const [bloodRequests, setBloodRequests] = useState([]);
  const [donorHistory, setDonorHistory] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const donorToken = localStorage.getItem("donorToken");
    const storedDonor = localStorage.getItem("donorData");

    if (!donorToken || !storedDonor) {
      alert("Unauthorized access! Please log in.");
      navigate("/donor-login");
      return;
    }

    const donorData = JSON.parse(storedDonor);
    setDonor(donorData);

    const fetchData = async () => {
      try {
        const requestsResponse = await axios.get("https://rakthsethu.onrender.com/api/blood-requests");
        setBloodRequests(requestsResponse.data);

        const historyResponse = await axios.get(
          `https://rakthsethu.onrender.com/api/approved-requests?donorEmail=${donorData.email}`
        );
        setDonorHistory(historyResponse.data);

        const appointmentsResponse = await axios.get(
          `https://rakthsethu.onrender.com/api/appointments/${donorData.email}`
        );
        setAppointments(appointmentsResponse.data.appointments || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  if (loading) {
    return <div className="donor-dashboard-loading">Loading...</div>;
  }

  return (
    <div className="donor-dashboard-container">
      <h1 className="donor-dashboard-title">Welcome, {donor?.fullName || donor?.name}!</h1>
      <p className="donor-dashboard-subtitle">Track and manage your blood donations easily</p>

      <div className="donor-card-container">
        <div className="donor-card donor-profile-card">
          <h4 className="donor-card-title">Your Profile</h4>
          <p><strong>Name:</strong> {donor?.fullName || donor?.name || "N/A"}</p>
          <p><strong>Email:</strong> {donor?.email || "N/A"}</p>
          <p><strong>Blood Group:</strong> {donor?.bloodGroup || "N/A"}</p>
        </div>

        <div className="donor-inbox-section">
        <button
          className="donor-dashboard-donor-btn inbox-btn"
          onClick={() => navigate(`/messages/donor/${donor?._id}`)}
        >
          <FaEnvelope />
        </button>
      </div>

        <div className="donor-card donor-blood-requests">
          <h4 className="donor-card-title">Blood Requests</h4>
          <p className="donor-card-description">
            Here are the blood requests made by hospitals. You can review the requests and accept
            the ones you are able to fulfill. </p>
          {bloodRequests.length > 0 && (
            <ul>
              {bloodRequests.map((request) => (
                <li key={request._id}>
                  <strong>{request.bloodType}</strong> needed at {request.hospitalName}
                  <br /><small>{new Date(request.date).toLocaleDateString()}</small>
                </li>
              ))}
            </ul>
          )}
          <button className="donor-dashboard-donor-btn" onClick={() => navigate("/donor-handle")}>
            <FaTint className="donor-card-icon" />
          </button>
        </div>

        <div className="donor-card donor-appointments">
          <h4 className="donor-card-title">Your Appointments</h4>
          <p className="donor-card-description">
            Here You can Check you Appointments for your Blood Donations. </p>
          {appointments.length > 0 && (
            <ul>
              {appointments.map((appointment) => (
                <li key={appointment._id}>
                  <strong>Hospital:</strong> {appointment.hospitalName}
                  <br />
                  <strong>Date:</strong> {new Date(appointment.date).toLocaleDateString()}
                  <br />
                  <strong>Time:</strong> {appointment.time}
                  <br />
                  <strong>Location:</strong> {appointment.location}
                  <br />
                  <strong>Message:</strong> {appointment.message}
                </li>
              ))}
            </ul>
          )}
          <button className="donor-dashboard-donor-btn" onClick={() => navigate("/donor-appointments")}>
            <FaCalendarCheck className="donor-card-icon" />
          </button>
        </div>

        <div className="donor-card donor-donation-history">
          <h4 className="donor-card-title">Donation History</h4>
          <p className="donor-card-description">
            Here You Can View Your Past Donations. </p>
          {donorHistory.length > 0 && (
            <ul>
              {donorHistory.map((history) => (
                <li key={history._id}>
                  <strong>Blood Type:</strong> {history.bloodType}
                  <br />
                  <strong>Quantity:</strong> {history.quantity} unit(s)
                  <br />
                  <strong>Hospital:</strong> {history.hospitalEmail}
                  <br />
                  <strong>Status:</strong> ✅ Approved
                </li>
              ))}
            </ul>
          )}
          <button className="donor-dashboard-donor-btn" onClick={() => navigate("/donor-history")}>
            <FaHistory className="donor-card-icon" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;
