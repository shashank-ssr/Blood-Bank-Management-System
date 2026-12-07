import React, { useEffect } from 'react';
import './AboutUs.css'; // Import the custom CSS for AboutUs page

const AboutUs = () => {
  useEffect(() => {
    // Add class when component mounts
    document.body.classList.add('aboutUsPage');

    // Remove class when component unmounts
    return () => {
      document.body.classList.remove('aboutUsPage');
    };
  }, []);

  return (
    <div className="aboutUsContainer">
      <h1 className="aboutUsTitle">About Us</h1>
      <p className="aboutUsText">
        Welcome to <strong>RaktSetu</strong>, a platform dedicated to bridging the gap between blood donors and those in need.
        Our goal is to ensure that patients receive timely blood donations, helping to save lives through a simple yet impactful process.
      </p>
      <h2 className="aboutUsSubheading">Our Mission</h2>
      <p className="aboutUsText">
        We strive to create an efficient and accessible system where hospitals and patients can request blood,
        and willing donors can quickly respond and donate to save lives.
      </p>
      <h2 className="aboutUsSubheading">How It Works</h2>
      <ul className="aboutUsList">
        <li><strong>Request Blood:</strong> Hospitals and patients can submit blood requests through our platform.</li>
        <li><strong>Find Donors:</strong> Our system connects blood requests with eligible donors nearby.</li>
        <li><strong>Save Lives:</strong> Donors can accept requests and contribute to life-saving efforts.</li>
      </ul>
      <h2 className="aboutUsSubheading">Why Donate?</h2>
      <p className="aboutUsText">
        Every donation has the potential to save multiple lives. Join our community of life-savers and make a difference today.
      </p>
    </div>
  );
};

export default AboutUs;
