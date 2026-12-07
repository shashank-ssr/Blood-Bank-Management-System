
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "./DonorAppointments.css";

const DonorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(null);

  const donorData = JSON.parse(localStorage.getItem("donorData"));
  const donorEmail = donorData?.email;

  const fetchAppointments = useCallback(async () => {
    if (!donorEmail) {
      setError("Donor email not found. Please log in.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `https://rakthsethu.onrender.com/api/appointments/${donorEmail}`
      );
      setAppointments(response.data);
      setError("");
    } catch (error) {
      console.error("Error fetching appointments:", error);
      setError("Failed to fetch appointments.");
    } finally {
      setLoading(false);
    }
  }, [donorEmail]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const handleConfirm = async (appointmentId) => {
    setConfirming(appointmentId);

    try {
      await axios.put(
        `https://rakthsethu.onrender.com/api/appointments/confirm/${appointmentId}`
      );

      setAppointments((prevAppointments) =>
        prevAppointments.map((appointment) =>
          appointment._id === appointmentId
            ? { ...appointment, status: "Confirmed" }
            : appointment
        )
      );

      alert("Appointment confirmed successfully!");
    } catch (error) {
      console.error("Error confirming appointment:", error);
      setError("Failed to confirm appointment.");
    } finally {
      setConfirming(null);
    }
  };

  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "pending"
  );

  return (
    <div className="donor-appointments-container">
      <h2>My Appointments</h2>

      {loading ? (
        <p>Loading appointments...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : pendingAppointments.length > 0 ? (
        <ul className="appointments-list">
          {pendingAppointments.map((appointment) => (
            <li key={appointment._id} className="appointment-item">
              <div className="appointment-details">
                <p><strong>Hospital:</strong></p>
                <p>{appointment.hospitalName}</p>
                <p><strong>Hospital Email:</strong></p>
                <p>{appointment.hospitalEmail}</p>
                <p><strong>Date:</strong></p>
                <p>{new Date(appointment.date).toLocaleDateString()}</p>
                <p><strong>Time:</strong></p>
                <p>{appointment.time}</p>
                <p><strong>Location:</strong></p>
                <p>{appointment.location}</p>
                <p><strong>Message:</strong></p>
                <p>{appointment.message}</p>
                <p><strong>Status:</strong></p>
                <p>{appointment.status}</p>
              </div>

              <button
                className="confirm-btn"
                onClick={() => handleConfirm(appointment._id)}
                disabled={confirming === appointment._id}
              >
                {confirming === appointment._id ? "Confirming..." : "Confirm"}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No pending appointments found.</p>
      )}
    </div>
  );
};

export default DonorAppointments;
