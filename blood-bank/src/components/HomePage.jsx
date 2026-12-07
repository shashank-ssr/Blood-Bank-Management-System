import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "./Homepage.css";

// Sample images
import img1 from "./assets/wel.jpg";
import img2 from "./assets/don.jpeg";
import img3 from "./assets/BBH.avif";
import img4 from "./assets/img4.jpg";
import img5 from "./assets/do.jpg";

const slides = [
  { id: 1, title: "Welcome To RaktSetu", img: img1, description: "RaktSetu is a blood donation platform where hospitals and blood banks can request blood from donors. The platform bridges the gap between donors and those in need, saving lives seamlessly." },
  { id: 2, title: "Donors", img: img2, description: "Donors can browse blood requests from hospitals and blood banks and choose to help those in need. By accepting a request, they contribute to saving lives and ensuring timely blood availability." },
  { id: 3, title: "Hospital/Blood Bank", img: img3, description: "Hospitals and blood banks can post blood requests and connect with willing donors instantly. This ensures a reliable and quick supply of blood to save lives in emergencies." },
  { id: 4, title: "Donate Blood, Save Lives – Be the Bridge of Hope!", img: img4 }
];

const HomePage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [donorCount, setDonorCount] = useState(0);
  const [hospitalCount, setHospitalCount] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const donorResponse = await axios.get("https://rakthsethu.onrender.com/api/donors/count");
        const hospitalResponse = await axios.get("https://rakthsethu.onrender.com/api/hospitals/count");

        setDonorCount(donorResponse.data.count);
        setHospitalCount(hospitalResponse.data.count);
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div className="homepage">
      {/* Description Section */}
      <div className="description-section">
        <h2>{slides[activeIndex].title}</h2>
        <p>{slides[activeIndex].description}</p>
      </div>

      {/* Slider */}
      <div className="slider-container">
        <Swiper
          modules={[Autoplay, EffectCoverflow]}
          effect="coverflow"
          spaceBetween={20}
          slidesPerView={3}
          centeredSlides={true}
          autoplay={{ delay: 4000 }}
          loop={true}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="card">
                <img src={slide.img} alt={slide.title} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Vertical Indicator */}
        <div className="vertical-indicator">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`dot ${activeIndex === index ? "active-dot" : ""}`}
            ></div>
          ))}
        </div>
      </div>

      {/* Display Stats */}
      <div className="homepage-stats">
        <div className="stat-box">
          <h2>{donorCount}</h2>
          <p>Registered Donors</p>
        </div>
        <div className="stat-box">
          <h2>{hospitalCount}</h2>
          <p>Registered Hospitals</p>
        </div>
      </div>

      {/* Learn About Donation Section */}
      <div className="donation-info">
        {/* Left Side - Blood Bag Image */}
        <div className="donation-image">
          <img src={img5} alt="Blood Donation" />
          <h3>
            One Blood Donation can save up to <span className="highlight">Three Lives</span>
          </h3>
          <p>
            After donating blood, the body works to replenish the blood loss.
            This stimulates the production of new blood cells and in turn,
            helps in maintaining good health.
          </p>
        </div>

        {/* Right Side - Blood Compatibility Table */}
        <div className="donation-table">
          <h3 className="table-title">Compatible Blood Type Donors</h3>
          <table>
            <thead>
              <tr>
                <th>Blood Type</th>
                <th>Donate Blood To</th>
                <th>Receive Blood From</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>A+</td><td>A+, AB+</td><td>A+, A-, O+, O-</td></tr>
              <tr><td>O+</td><td>O+, A+, B+, AB+</td><td>O+, O-</td></tr>
              <tr><td>B+</td><td>B+, AB+</td><td>B+, B-, O+, O-</td></tr>
              <tr><td>AB+</td><td>AB+</td><td>Everyone</td></tr>
              <tr><td>A-</td><td>A+, A-, AB+, AB-</td><td>A-, O-</td></tr>
              <tr><td>O-</td><td>Everyone</td><td>O-</td></tr>
              <tr><td>B-</td><td>B+, B-, AB+, AB-</td><td>B-, O-</td></tr>
              <tr><td>AB-</td><td>AB+, AB-</td><td>AB-, A-, B-, O-</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
