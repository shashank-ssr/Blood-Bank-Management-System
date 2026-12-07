
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const AppointmentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const donorData = location.state?.donor || {};
  const hospitalData =
    JSON.parse(localStorage.getItem("hospitalData")) || {};

  const hospitalEmail = hospitalData.email || "";
  const hospitalName = hospitalData.hospitalName || "";

  const [appointmentData, setAppointmentData] = useState({
    donorName: donorData.donorName || "",
    donorEmail: donorData.donorEmail || "",
    date: "",
    time: "",
    location: "",
    message: "",
    hospitalEmail,
    hospitalName,
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (hospitalEmail && hospitalName) {
      setAppointmentData((prev) => ({
        ...prev,
        hospitalEmail,
        hospitalName,
      }));
    }
  }, [hospitalEmail, hospitalName]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAppointmentData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!appointmentData.hospitalEmail || !appointmentData.hospitalName) {
      setErrorMessage("Hospital details not found. Please log in.");
      return;
    }

    try {
      const response = await axios.post(
        "https://rakthsethu.onrender.com/api/appointments",
        appointmentData
      );

      setSuccessMessage(response.data.message);
      setErrorMessage("");

      setTimeout(() => {
        navigate("/notifications");
      }, 2000);
    } catch (error) {
      setErrorMessage("Error creating appointment. Please try again.");
      console.error("Error:", error);
    }
  };

  return (
    <div className="appointment-container">
      <h2>Schedule an Appointment</h2>

      {successMessage && <p className="success-message">{successMessage}</p>}
      {errorMessage && <p className="error-message">{errorMessage}</p>}

      <form onSubmit={handleSubmit}>
        <label>Donor Name:</label>
        <input
          type="text"
          name="donorName"
          value={appointmentData.donorName}
          readOnly
          required
        />

        <label>Donor Email:</label>
        <input
          type="email"
          name="donorEmail"
          value={appointmentData.donorEmail}
          readOnly
          required
        />

        <label>Hospital Name:</label>
        <input
          type="text"
          name="hospitalName"
          value={appointmentData.hospitalName}
          readOnly
          required
        />

        <label>Date:</label>
        <input
          type="date"
          name="date"
          value={appointmentData.date}
          onChange={handleChange}
          required
        />

        <label>Time:</label>
        <input
          type="time"
          name="time"
          value={appointmentData.time}
          onChange={handleChange}
          required
        />

        <label>Location:</label>
        <input
          type="text"
          name="location"
          value={appointmentData.location}
          onChange={handleChange}
          required
        />

        <label>Message:</label>
        <textarea
          name="message"
          value={appointmentData.message}
          onChange={handleChange}
          required
        />

        <button type="submit">Send Appointment</button>
      </form>
    </div>
  );
};

export default AppointmentPage;
