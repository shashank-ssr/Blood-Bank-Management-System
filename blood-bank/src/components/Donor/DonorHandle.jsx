import React, { useEffect, useState } from "react";
import axios from "axios";
import "./DonorHandle.css"; // Import the CSS for unique styling

const DonorHandle = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [donor, setDonor] = useState(null);

  useEffect(() => {
    const storedDonor = JSON.parse(localStorage.getItem("donorData"));
    console.log("Stored Donor Data:", storedDonor);

    if (storedDonor?.bloodGroup) {
      setDonor(storedDonor);
      fetchBloodRequests(storedDonor.bloodGroup);
    } else {
      setLoading(false);
      setError("Donor information not found.");
    }
  }, []);

  const fetchBloodRequests = async (bloodGroup) => {
    try {
      const response = await axios.get(
        `https://rakthsethu.onrender.com/api/blood-requests?bloodGroup=${encodeURIComponent(bloodGroup)}`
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

  const handleApprove = async (id) => {
    try {
      const storedDonor = JSON.parse(localStorage.getItem("donorData")); // Get donor details
      if (!storedDonor) {
        alert("Donor details not found.");
        return;
      }

      const response = await axios.put(`https://rakthsethu.onrender.com/api/blood-requests/${id}/approve`, {
        donorName: storedDonor.fullName,
        donorEmail: storedDonor.email,
        donorPhone: storedDonor.phone,
      });

      if (response.status === 200) {
        setRequests((prevRequests) =>
          prevRequests.map((req) =>
            req._id === id ? { ...req, status: "approved" } : req
          )
        );

        alert("Request Approved! The hospital will see the notification.");
      }
    } catch (error) {
      console.error("Error approving request:", error);
      alert("Failed to approve request.");
    }
  };

  return (
    <div className="donor-handle-container">
      <h2 className="donor-handle-title">Blood Requests</h2>

      <div className="donor-handle-table-container">
        {donor && <h3 className="donor-blood-group">Your Requests as per your Blood Group: {donor.bloodGroup}</h3>}
        {loading ? (
          <p className="donor-loading">Loading requests...</p>
        ) : error ? (
          <p className="donor-error-message">{error}</p>
        ) : requests.length > 0 ? (
          <table className="donor-handle-table">
            <thead>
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
              {requests.map((req) => (
                <tr key={req._id}>
                  <td>{req.bloodType}</td>
                  <td>{req.quantity} Units</td>
                  <td>{req.contact}</td>
                  <td>{req.hospitalEmail}</td>
                  <td>{req.status}</td>
                  <td>
                    {req.status === "pending" && (
                      <button className="donor-approve-btn" onClick={() => handleApprove(req._id)}>
                        Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="donor-no-requests">No blood requests found for your blood group.</p>
        )}
      </div>
    </div>
  );
};

export default DonorHandle;
