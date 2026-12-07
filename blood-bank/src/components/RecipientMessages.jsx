import React, { useEffect, useState } from "react";
import './RecipientMessages.css'

const RecipientMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recipientId, setRecipientId] = useState("");
  const [recipientType, setRecipientType] = useState(""); // "donor" or "hospital"

  useEffect(() => {
    // Check if recipient is a Donor
    const storedDonor = JSON.parse(localStorage.getItem("donorData"));
    if (storedDonor && storedDonor.id) {
      setRecipientId(storedDonor.id);
      setRecipientType("donor");
      return;
    }

    // Check if recipient is a Hospital
    const storedHospital = JSON.parse(localStorage.getItem("hospitalData"));
    if (storedHospital && storedHospital._id) {
      setRecipientId(storedHospital._id);
      setRecipientType("hospital");
      return;
    }

    console.error("No recipient data found in local storage.");
    setLoading(false);
  }, []);

  useEffect(() => {
    if (recipientId) {
      fetchMessages(recipientId);
    }
  }, [recipientId]); // Fetch messages when recipientId is set

  const fetchMessages = async (id) => {
    try {
      const endpoint =
        recipientType === "hospital"
          ? `https://blood-bank-management-system-unsh.onrender.com/api/messages/recipient/hospital/${id}`
          : `https://blood-bank-management-system-unsh.onrender.com/api/messages/recipient/donor/${id}`;

      const response = await fetch(endpoint);
      if (!response.ok) throw new Error("Failed to fetch messages");
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="recipient-messages-container unique-messages-wrapper">
      <h2 className="recipient-messages-title">
        Inbox {recipientType === "hospital" ? "Hospital" : "Donor"}
      </h2>
      {loading ? (
        <p className="recipient-loading-text">Loading messages...</p>
      ) : messages.length > 0 ? (
        <ul className="recipient-messages-list">
          {messages.map((msg) => (
            <li key={msg._id} className="recipient-message-item">
              <p className="message-sender">
                <strong>From:</strong> Admin
              </p>
              <p className="message-text">
                <strong>Message:</strong> {msg.message}
              </p>
              <p className="message-date">
                <small>Sent on: {new Date(msg.createdAt).toLocaleString()}</small>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="recipient-no-messages-text">No messages found.</p>
      )}
    </div>
  );
};

export default RecipientMessages;
