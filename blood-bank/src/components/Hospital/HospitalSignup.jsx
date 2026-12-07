import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import './hospitalSignup.css';  // Importing the CSS

const HospitalSignup = () => {
  const navigate = useNavigate();

  return (
    <div className="hospital-signup-wrapper">
      <div className="hospital-signup-container">
        <h2>Hospital/Blood Bank Signup</h2>
        <Formik
          initialValues={{
            hospitalName: "",
            email: "",
            phone: "",
            password: "",
            address: "",
            city: "",
            state: "",
            pincode: "",
            hospitalType: "",
            bloodStorage: "",
          }}
          validationSchema={Yup.object({
            hospitalName: Yup.string().required("Hospital Name is required"),
            email: Yup.string().email("Invalid email format").required("Email is required"),
            phone: Yup.string()
              .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits")
              .required("Phone number is required"),
            password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
            address: Yup.string().required("Address is required"),
            city: Yup.string().required("City is required"),
            state: Yup.string().required("State is required"),
            pincode: Yup.string()
              .matches(/^[0-9]{6}$/, "Pincode must be exactly 6 digits")
              .required("Pincode is required"),
            hospitalType: Yup.string().required("Hospital type is required"),
            bloodStorage: Yup.string().required("Please select an option"),
          })}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              const response = await axios.post("https://rakthsethu.onrender.com/api/hospitals/register", values);
              alert(response.data.message || "Hospital registered successfully!");
              resetForm();
              navigate("/hospital-login"); // Redirect to hospital login page
            } catch (error) {
              console.error("Error registering hospital:", error);
              alert("Registration failed. Please try again.");
            }
            setSubmitting(false);
          }}
        >
          {({ isSubmitting }) => (
            <Form className="form-container">
              <label>Hospital/Blood Bank Name</label>
              <Field type="text" name="hospitalName" className="input-field" />
              <ErrorMessage name="hospitalName" component="div" className="error-message" />

              <label>Email</label>
              <Field type="email" name="email" className="input-field" />
              <ErrorMessage name="email" component="div" className="error-message" />

              <label>Phone</label>
              <Field type="text" name="phone" className="input-field" />
              <ErrorMessage name="phone" component="div" className="error-message" />

              <label>Password</label>
              <Field type="password" name="password" className="input-field" />
              <ErrorMessage name="password" component="div" className="error-message" />

              <label>Address</label>
              <Field type="text" name="address" className="input-field" />
              <ErrorMessage name="address" component="div" className="error-message" />

              <label>City</label>
              <Field type="text" name="city" className="input-field" />
              <ErrorMessage name="city" component="div" className="error-message" />

              <label>State</label>
              <Field type="text" name="state" className="input-field" />
              <ErrorMessage name="state" component="div" className="error-message" />

              <label>Pincode</label>
              <Field type="text" name="pincode" className="input-field" />
              <ErrorMessage name="pincode" component="div" className="error-message" />

              <label>Type of Hospital</label>
              <Field as="select" name="hospitalType" className="input-field">
                <option value="">Select</option>
                <option value="Government">Government</option>
                <option value="Private">Private</option>
                <option value="Blood Bank">Blood Bank</option>
              </Field>
              <ErrorMessage name="hospitalType" component="div" className="error-message" />

              <label>Blood Storage Facility</label>
              <div className="radio-group">
                <label>
                  <Field type="radio" name="bloodStorage" value="Yes" /> Yes
                </label>
                <label>
                  <Field type="radio" name="bloodStorage" value="No" /> No
                </label>
              </div>
              <ErrorMessage name="bloodStorage" component="div" className="error-message" />

              <button type="submit" className="submit-button" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Sign Up"}
              </button>
            </Form>
          )}
        </Formik>

        {/* Already registered? Login link */}
        <div className="text-center mt-3">
          <p>
            Already registered?{" "}
            <Link to="/hospital-login" className="login-link">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default HospitalSignup;
