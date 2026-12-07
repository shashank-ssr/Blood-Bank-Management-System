import React, { useState, useEffect } from "react";
import axios from "axios";
import './DonorHistory.css';

const DonorHistory = () => {
  const [approvedRequests, setApprovedRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Get donor email dynamically (Replace with actual context or authentication)
  const storedDonor = JSON.parse(localStorage.getItem("donorData"));
  const donorEmail = storedDonor?.email || "";

  useEffect(() => {
    const fetchApprovedRequests = async () => {
      if (!donorEmail) {
        setError("No donor email found. Please log in.");
        setLoading(false);
        return;
      }
      try {
        const response = await axios.get(
          `https://rakthsethu.onrender.com/api/blood-requests/approved-requests?donorEmail=${donorEmail}`
        );
        setApprovedRequests(response.data);
      } catch (err) {
        setError(err.response ? err.response.data.message : "Server Error");
      } finally {
        setLoading(false);
      }
    };

    fetchApprovedRequests();
  }, [donorEmail]);

  if (loading) return <p>Loading donor history...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="container mt-4 donor-history-container">
      <h2>Donor History</h2>
      {approvedRequests.length > 0 ? (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Donor Name</th>
              <th>Blood Type</th>
              <th>Quantity</th>
              <th>Hospital Email</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {approvedRequests.map((request) => (
              <tr key={request._id}>
                <td>{request.donorName}</td>
                <td>{request.bloodType}</td>
                <td>{request.quantity} Unit(s)</td>
                <td>{request.hospitalEmail}</td>
                <td>{new Date(request.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No approved requests found.</p>
      )}
    </div>
  );
};

export default DonorHistory;
