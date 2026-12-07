import React, { useState } from 'react';
import './Contact.css'; // Import the custom CSS
import 'font-awesome/css/font-awesome.min.css'; // Import Font Awesome

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://rakthsethu.onrender.com/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        alert(data.message);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="contact-page-container">
      <div className="contact-overlay"></div>
      <div className="contact-content">
        {/* Contact Info Section */}
        <div className="contact-info">
          <h2>Contact Us</h2>
          <p>We are here to assist you! If you have any questions or concerns, reach out to us.</p>
          <ul>
            <li>
              <i className="fa fa-envelope"></i> info@raktsetu.com
            </li>
            <li>
              <i className="fa fa-phone"></i> +1 800 123 4567
            </li>
            <li>
              <i className="fa fa-map-marker"></i> 123 Blood Bank Road, City, State, Zip
            </li>
          </ul>
          <h2>Follow Us</h2>
          <ul>
            <li><i className="fa fa-facebook"></i> <a href="https://facebook.com">Facebook</a></li>
            <li><i className="fa fa-instagram"></i> <a href="https://instagram.com">Instagram</a></li>
            <li><i className="fa fa-twitter"></i> <a href="https://twitter.com">Twitter</a></li>
          </ul>
        </div>

        {/* Contact Form Section */}
        <div className="contact-form-container">
          <h2>Send Us a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="inputBox">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <span>Your Name</span>
            </div>

            <div className="inputBox">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <span>Your Email</span>
            </div>

            <div className="inputBox">
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
              <span>Subject</span>
            </div>

            <div className="inputBox1">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <span>Your Message</span>
            </div>

            <button className="enter" type="submit">
              <i className="fa fa-paper-plane"></i> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
