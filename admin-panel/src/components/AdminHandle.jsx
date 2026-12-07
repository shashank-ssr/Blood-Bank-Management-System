import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminHandle.css"; // Import CSS file

const AdminHandle = () => {
  const [bloodRequests, setBloodRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBloodRequests();
  }, []);

  const fetchBloodRequests = () => {
    axios
      .get("https://rakthsethu.onrender.com/api/blood-requests/all-requests") // API Endpoint
      .then((response) => {
        const pendingRequests = response.data.filter(request => request.status === "pending");
        setBloodRequests(pendingRequests);
        setLoading(false);
      })
      .catch((error) => {
        console.error("❌ Error fetching blood requests:", error);
        setError("Failed to load blood requests");
        setLoading(false);
      });
  };

  // Function to delete a blood request
  const deleteBloodRequest = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blood request?")) return;

    try {
      const response = await fetch(`https://rakthsethu.onrender.com/api/blood-requests/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Blood request deleted successfully!");
        setBloodRequests(bloodRequests.filter((request) => request._id !== id));
      } else {
        const data = await response.json();
        alert(`❌ Error: ${data.message}`);
      }
    } catch (error) {
      console.error("❌ Error deleting blood request:", error);
      alert("Failed to delete blood request. Please try again.");
    }
  };

  return (
    <div className="blood-admin-handle-container">
      <h2 className="blood-admin-handle-title">Manage Blood Requests</h2>

      {loading ? (
        <p className="blood-admin-handle-loading">Loading...</p>
      ) : error ? (
        <p className="blood-admin-handle-error">{error}</p>
      ) : (
        <table className="blood-admin-handle-table">
          <thead className="blood-admin-handle-thead">
            <tr>
              <th>Blood Type</th>
              <th>Quantity</th>
              <th>Contact</th>
              <th>Hospital Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bloodRequests.length > 0 ? (
              bloodRequests.map((request) => (
                <tr key={request._id}>
                  <td>{request.bloodType}</td>
                  <td>{request.quantity} Units</td>
                  <td>{request.contact}</td>
                  <td>{request.hospitalEmail}</td>
                  <td>{request.status}</td>
                  <td>
                    <button
                      className="blood-admin-handle-btn-delete"
                      onClick={() => deleteBloodRequest(request._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="blood-admin-handle-no-requests">
                  No blood requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminHandle;
