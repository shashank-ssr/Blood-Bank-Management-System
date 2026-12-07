import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import AdminHandle from "./components/AdminHandle";
import DonorsList from "./components/DonorsList";
import HospitalsList from "./components/HospitalsList";
import ContactMessages from "./components/ContactList"; // Import the new component
import MessageForm from "./components/MessageForm";
import Navbar from "./components/Navbar";

// Function to check authentication
const PrivateRoute = ({ element }) => {
  return localStorage.getItem("adminToken") ? element : <Navigate to="/admin-login" />;
};

function App() {
  const location = useLocation();
  const hideNavbarOnLogin = location.pathname === "/admin-login"; // Navbar is hidden only on login page

  return (
    <>
      {!hideNavbarOnLogin && <Navbar />}
      <div className="mt-5">
        <Routes>
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/dashboard" element={<PrivateRoute element={<AdminDashboard />} />} />
          <Route path="/admin/manage-requests" element={<PrivateRoute element={<AdminHandle />} />} />
          <Route path="/admin/donors" element={<PrivateRoute element={<DonorsList />} />} />
          <Route path="/admin/hospitals" element={<PrivateRoute element={<HospitalsList />} />} />
          <Route path="/admin/contact-messages" element={<PrivateRoute element={<ContactMessages />} />} /> 
          <Route path="/send-message" element={<MessageForm />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
