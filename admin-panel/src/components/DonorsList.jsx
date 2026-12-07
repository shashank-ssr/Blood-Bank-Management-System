import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "./DonorsList.css"; // Import CSS for styling

const DonorsList = () => {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = () => {
    fetch("https://blood-bank-management-system-unsh.onrender.com/admin/donors")
      .then((res) => res.json())
      .then((data) => {
        setDonors(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching donors:", error);
        setLoading(false);
      });
  };

  // Function to handle delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this donor?")) {
      try {
        const response = await fetch(`https://blood-bank-management-system-unsh.onrender.com/admin/donors/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          alert("Donor deleted successfully!");
          fetchDonors(); // Refresh the list after deletion
        } else {
          alert("Failed to delete donor.");
        }
      } catch (error) {
        console.error("Error deleting donor:", error);
      }
    }
  };

  // Function to navigate to Send Message page
  const handleSendMessage = (donor) => {
    navigate("/send-message", {
      state: {
        recipientType: "donor",
        recipientId: donor._id,
        recipientName: donor.fullName,
      },
    });
  };

  return (
    <div className="donors-list-container">
      <h2 className="donors-list-title">Donors List</h2>
      {loading ? (
        <p className="donors-list-loading">Loading...</p>
      ) : (
        <table className="donors-list-table">
          <thead className="donors-list-thead">
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Blood Group</th>
              <th>Date of Birth</th>
              <th>Gender</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {donors.length > 0 ? (
              donors.map((donor) => (
                <tr key={donor._id}>
                  <td>{donor.fullName}</td>
                  <td>{donor.email}</td>
                  <td>{donor.phone}</td>
                  <td>{donor.bloodGroup}</td>
                  <td>{new Date(donor.dob).toLocaleDateString()}</td>
                  <td>{donor.gender}</td>
                  <td>
                    <button
                      className="donors-list-btn-delete"
                      onClick={() => handleDelete(donor._id)}
                    >
                      Delete
                    </button>
                    <button
                      className="send-message-btn"
                      onClick={() => handleSendMessage(donor)}
                    >
                      Send Message
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="donors-list-no-data">
                  No donors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DonorsList;
