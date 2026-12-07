import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./HospitalsList.css";

const HospitalsList = () => {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = () => {
    axios
      .get("https://rakthsethu.onrender.com/api/hospitals")
      .then((response) => {
        setHospitals(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching hospitals:", error);
        setError("Failed to load hospital data");
        setLoading(false);
      });
  };

  const deleteHospital = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hospital?")) return;

    try {
      const response = await fetch(`https://rakthsethu.onrender.com/api/hospitals/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Hospital deleted successfully!");
        setHospitals(hospitals.filter((hospital) => hospital._id !== id));
      } else {
        const data = await response.json();
        alert(`Error: ${data.message}`);
      }
    } catch (error) {
      console.error("❌ Error deleting hospital:", error);
      alert("Failed to delete hospital. Please try again.");
    }
  };

  const handleSendMessage = (hospital) => {
    navigate("/send-message", {
      state: {
        recipientType: "hospital",
        recipientId: hospital._id,
        recipientName: hospital.hospitalName,
      },
    });
  };

  return (
    <div className="hospitals-list-container">
      <h2 className="hospitals-list-title">Hospitals List</h2>

      <div className="hospitals-list-table-container">
        {loading ? (
          <p className="hospitals-list-loading">Loading...</p>
        ) : error ? (
          <p className="hospitals-list-error">{error}</p>
        ) : hospitals.length > 0 ? (
          <table className="hospitals-list-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>City</th>
                <th>State</th>
                <th>Pincode</th>
                <th>Type</th>
                <th>Blood Storage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {hospitals.map((hospital) => (
                <tr key={hospital._id}>
                  <td>{hospital.hospitalName}</td>
                  <td>{hospital.email}</td>
                  <td>{hospital.phone}</td>
                  <td>{hospital.address}</td>
                  <td>{hospital.city}</td>
                  <td>{hospital.state}</td>
                  <td>{hospital.pincode}</td>
                  <td>{hospital.hospitalType}</td>
                  <td>{hospital.bloodStorage ? "Yes" : "No"}</td>
                  <td>
                    <button className="hospitals-list-btn-delete" onClick={() => deleteHospital(hospital._id)}>
                      Delete
                    </button>
                    <button className="send-message-btn" onClick={() => handleSendMessage(hospital)}>
                      Send Message
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="hospitals-no-data">No hospitals found.</p>
        )}
      </div>
    </div>
  );
};

export default HospitalsList;
