import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ContactList.css";

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = () => {
    axios
      .get("https://rakthsethu.onrender.com/api/contact") // API Endpoint
      .then((response) => {
        setContacts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching contacts:", error);
        setError("Failed to load contact data");
        setLoading(false);
      });
  };

  const deleteContact = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;

    try {
      const response = await fetch(`https://rakthsethu.onrender.com/api/contact/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Contact deleted successfully!");
        setContacts(contacts.filter((contact) => contact._id !== id));
      } else {
        const data = await response.json();
        alert(`Error: ${data.message}`);
      }
    } catch (error) {
      console.error("Error deleting contact:", error);
      alert("Failed to delete contact. Please try again.");
    }
  };

  return (
    <div className="contact-list-container mt-4">
      <h2 className="contact-list-title text-center mb-4">FeedBack Messages</h2>

      {loading ? (
        <p className="contact-list-loading text-center">Loading...</p>
      ) : error ? (
        <p className="contact-list-error text-danger text-center">{error}</p>
      ) : (
        <table className="contact-list-table table table-bordered">
          <thead className="contact-list-thead thead-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Message</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {contacts.length > 0 ? (
              contacts.map((contact) => (
                <tr key={contact._id}>
                  <td>{contact.name}</td>
                  <td>{contact.email}</td>
                  <td>{contact.subject}</td>
                  <td>{contact.message}</td>
                  <td>
                    <button
                      className="contact-list-btn-delete"
                      onClick={() => deleteContact(contact._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">No contact messages found</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ContactList;
