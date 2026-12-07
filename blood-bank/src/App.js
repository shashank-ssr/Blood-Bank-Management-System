import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"; // Import Navbar
import HomePage from "./components/HomePage";
import HospitalSignup from "./components/Hospital/HospitalSignup";
import HospitalLogin from "./components/Hospital/HospitalLogin";
import HospitalDashboard from "./components/Hospital/HospitalDashboard";
import DonorSignup from "./components/Donor/DonorSignup";
import DonorLogin from "./components/Donor/DonorLogin";
import DonorDashboard from "./components/Donor/DonorDashboard";
import BloodRequestForm from "./components/Hospital/BloodRequestForm";
import ManageRequests from "./components/Hospital/ManageRequests";
import DonorHandle from "./components/Donor/DonorHandle";
import NotificationsPage from "./components/Hospital/NotificationsPage"; 
import DonorHistory from "./components/Donor/DonorHistory";
import AppointmentPage from "./components/Hospital/AppointmentPage";
import DonorAppointments from "./components/Donor/DonorAppointments";
import RecipientMessages from "./components/RecipientMessages";
import AboutUs from './components/AboutUs';
import WhyDonate from './components/WhyDonate';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => {
  return (
    <Router>
      <Navbar /> {/* Navbar appears on all pages */}
      <div className="mt-5"> {/* Add margin to prevent content overlap */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hospital-signup" element={<HospitalSignup />} />
          <Route path="/hospital-login" element={<HospitalLogin />} />
          <Route path="/hospital-dashboard" element={<HospitalDashboard />} />
          <Route path="/donor-signup" element={<DonorSignup />} />
          <Route path="/donor-login" element={<DonorLogin />} />
          <Route path="/donor-dashboard" element={<DonorDashboard />} />
          <Route path="/request-blood" element={<BloodRequestForm />} />
          <Route path="/donor-handle" element={<DonorHandle />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/why-donate" element={<WhyDonate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/manage-requests" element={<ManageRequests />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/donor-history" element={<DonorHistory />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/donor-appointments" element={<DonorAppointments />} />
          <Route path="/messages/:recipientType/:recipientId" element={<RecipientMessages />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
