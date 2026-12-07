import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import "./MessageForm.css";

const MessageForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { recipientType, recipientId, recipientName } = location.state || {};

  const [message, setMessage] = useState("");

  const handleSendMessage = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("https://blood-bank-management-system-unsh.onrender.com/api/messages/send", {
        recipientType,
        recipientId,
        recipientName,
        message,
      });

      if (response.data.success) {
        alert("Message sent successfully!");
        navigate(-1);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="message-form-container">
      <h2>Send Message to {recipientName}</h2>
      <form onSubmit={handleSendMessage}>
        <textarea
          placeholder="Write your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default MessageForm;
