import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./HospitalLogin.css"; // Import the custom CSS for Hospital Login

const HospitalLogin = () => {
  const navigate = useNavigate();

  return (
    <div className="hospital-login-container">
      <h2>Hospital/Blood Bank Login</h2>
      <Formik
        initialValues={{
          email: "",
          password: "",
        }}
        validationSchema={Yup.object({
          email: Yup.string().email("Invalid email").required("Required"),
          password: Yup.string().min(6, "Minimum 6 characters").required("Required"),
        })}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const response = await axios.post(
              "https://rakthsethu.onrender.com/api/hospitals/login",
              values
            );

            const { token, hospital } = response.data;

            // Store token and hospital data in localStorage
            localStorage.setItem("hospitalToken", token);
            localStorage.setItem("hospitalData", JSON.stringify(hospital));

            // Store the hospital email for requests
            localStorage.setItem("hospitalEmail", hospital.email);

            alert("Login Successful!");
            navigate("/hospital-dashboard");
          } catch (error) {
            alert(error.response?.data?.message || "Login failed! Please check your credentials.");
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="hospital-login-form">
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

            {/* Sign-up link */}
            <div className="signup-link text-center">
              <p>Don't have an account? <Link to="/hospital-signup">Sign Up</Link></p>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default HospitalLogin;
