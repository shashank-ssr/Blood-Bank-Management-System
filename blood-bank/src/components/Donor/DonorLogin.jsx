import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./DonorLogin.css";

const DonorLogin = () => {
  const navigate = useNavigate();

  return (
    <div className="donor-login-container">
      <h2>Donor Login</h2>
      <Formik
        initialValues={{
          email: "",
          password: "",
        }}
        validationSchema={Yup.object({
          email: Yup.string().email("Invalid email").required("Email is required"),
          password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
        })}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const response = await axios.post("https://rakthsethu.onrender.com/api/donors/login", values);

            if (response.status === 200 && response.data.token && response.data.donor) {
              const { token, donor } = response.data;

              // Store token and donor info securely
              localStorage.setItem("donorToken", token);
              localStorage.setItem("donorData", JSON.stringify({
                id: donor._id,
                fullName: donor.fullName,
                email: donor.email,
                phone: donor.phone,
                bloodGroup: donor.bloodGroup,
                dob: donor.dob,
                gender: donor.gender,
              }));

              alert("Login Successful!");
              navigate("/donor-dashboard");
            } else {
              alert("Unexpected server response. Please try again.");
            }
          } catch (error) {
            console.error("Login error:", error.response?.data || error.message);

            if (error.response?.status === 400) {
              alert("Invalid email or password. Please try again.");
            } else if (error.response?.data?.message) {
              alert(`Error: ${error.response.data.message}`);
            } else {
              alert("Network error. Please check your connection and try again.");
            }
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="donor-login-form">
            <div className="form-group">
              <label>Email</label>
              <Field type="email" name="email" className="form-input" />
              <ErrorMessage name="email" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Password</label>
              <Field type="password" name="password" className="form-input" />
              <ErrorMessage name="password" component="div" className="error" />
            </div>

            <div className="form-group text-center">
              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? "Logging in..." : "Login"}
              </button>
            </div>

            <div className="signup-link text-center">
              <p>Don't have an account? <Link to="/donor-signup">Sign Up</Link></p>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default DonorLogin;
