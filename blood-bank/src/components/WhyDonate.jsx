import React from 'react';
import './WhyDonate.css'; // Import the custom CSS for WhyDonate page

const WhyDonate = () => {
  return (
    <div className="why-donate-page"> {/* Wrapper div for full-page styling */}
      <div className="why-donate">
        <h1>Why Donate Blood?</h1>
        <p>
          Blood donation is a crucial act of generosity that helps hospitals and patients in urgent need.
          Our platform connects blood donors with requests from hospitals and individuals to ensure timely donations.
        </p>
        <h2>How It Works</h2>
        <ul>
          <li><strong>Request Blood:</strong> Hospitals and patients submit blood requests on our platform.</li>
          <li><strong>Find a Donor:</strong> Available donors receive alerts and can accept requests.</li>
          <li><strong>Donate and Save Lives:</strong> Donors visit the nearest blood bank or hospital to complete the donation.</li>
        </ul>
        <h2>Why Your Donation Matters</h2>
        <p>
          Blood is essential for surgeries, emergencies, and medical treatments. A single donation can make a difference
          and save multiple lives.
        </p>
        <h2>Join Us in Saving Lives</h2>
        <p>
          Be a hero today—register as a donor and respond to urgent blood requests. Your small effort can bring hope
          to those in critical need.
        </p>
      </div>
    </div>
  );
};

export default WhyDonate;
