import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ManageRequests.css"; // Import CSS

const ManageRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hospitalEmail, setHospitalEmail] = useState(null);

  useEffect(() => {
    const storedHospitalEmail = localStorage.getItem("hospitalEmail");
    console.log("Stored Hospital Email:", storedHospitalEmail);

    if (storedHospitalEmail) {
      setHospitalEmail(storedHospitalEmail);
      fetchBloodRequests(storedHospitalEmail);
    } else {
      setLoading(false);
      setError("Hospital email not found. Please log in.");
    }
  }, []);

  const fetchBloodRequests = async (hospitalEmail) => {
    try {
      const response = await axios.get(
        `https://rakthsethu.onrender.com/api/blood-requests/hs-request?hospitalEmail=${encodeURIComponent(hospitalEmail)}`
      );
      console.log("Fetched Requests:", response.data);
      setRequests(response.data);
    } catch (error) {
      console.error("Error fetching blood requests:", error);
      setError("Failed to fetch blood requests.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blood request?")) return;

    try {
      const response = await axios.delete(`https://rakthsethu.onrender.com/api/blood-requests/${id}`);
      if (response.status === 200) {
        setRequests(requests.filter((request) => request._id !== id));
        alert("Blood request deleted successfully!");
      }
    } catch (error) {
      console.error("Error deleting blood request:", error);
      alert("Failed to delete blood request. Please try again.");
    }
  };

  return (
    <div className="manage-requests-container">
      <h2 className="manage-requests-title">Manage Blood Requests</h2>

      <div className="manage-requests-table-container">
        {hospitalEmail && <h3 className="manage-hospital-email">Hospital Email: {hospitalEmail}</h3>}
        {loading ? (
          <p className="manage-requests-loading">Loading requests...</p>
        ) : error ? (
          <p className="manage-requests-error">{error}</p>
        ) : requests.length > 0 ? (
          <table className="manage-requests-table">
            <thead>
              <tr>
                <th>Blood Type</th>
                <th>Quantity</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req._id}>
                  <td>{req.bloodType}</td>
                  <td>{req.quantity} Units</td>
                  <td>{req.contact}</td>
                  <td>{req.status}</td>
                  <td>
                    <button className="manage-requests-delete-btn" onClick={() => handleDelete(req._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="manage-requests-no-requests">No blood requests found.</p>
        )}
      </div>
    </div>
  );
};

export default ManageRequests;
