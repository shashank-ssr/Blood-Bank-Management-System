import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./RequestBloodForm.css"; // Import the unique CSS for this page

const RequestBloodForm = () => {
  const navigate = useNavigate();
  const [bloodType, setBloodType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [contact, setContact] = useState("");
  const [hospitalEmail, setHospitalEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedHospital = localStorage.getItem("hospitalData");
    if (storedHospital) {
      const hospital = JSON.parse(storedHospital);
      setHospitalEmail(hospital.email);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!hospitalEmail) {
      alert("Hospital email not found. Please log in again.");
      navigate("/hospital-login");
      return;
    }

    const requestData = {
      hospitalEmail,
      bloodType,
      quantity: Number(quantity),
      contact,
      status: "pending",
    };

    try {
      setLoading(true);
      await axios.post("https://rakthsethu.onrender.com/api/blood-requests", requestData);
      alert("Blood request submitted successfully!");
      navigate("/hospital-dashboard");
    } catch (error) {
      console.error("Error submitting request:", error);
      alert(error.response?.data?.message || "Failed to submit request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="unique-request-blood-container">
      <h2 className="unique-request-blood-title">Request Blood</h2>
      <div className="unique-request-blood-card">
        <form onSubmit={handleSubmit}>
          {hospitalEmail && (
            <div className="unique-request-blood-group">
              <label>Hospital Email</label>
              <input type="email" value={hospitalEmail} disabled />
            </div>
          )}

          <div className="unique-request-blood-group">
            <label>Blood Type</label>
            <select value={bloodType} onChange={(e) => setBloodType(e.target.value)} required>
              <option value="">Select Blood Type</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
          </div>

          <div className="unique-request-blood-group">
            <label>Quantity (in Units)</label>
            <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} required min="1" />
          </div>

          <div className="unique-request-blood-group">
            <label>Contact Number</label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
              pattern="[0-9]{10}"
              title="Enter a valid 10-digit phone number"
            />
          </div>

          <div className="unique-request-blood-actions">
            <button type="submit" className="unique-request-blood-submit-btn" disabled={loading}>
              {loading ? "Submitting..." : "Submit Request"}
            </button>
            <button type="button" className="unique-request-blood-cancel-btn" onClick={() => navigate("/hospital-dashboard")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequestBloodForm;