import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./DonorSignup.css";

const DonorSignup = () => {
  const navigate = useNavigate();

  return (
    <div className="ds-signup-container">
      <div className="ds-signup-form">
        <h2 className="ds-signup-title">Donor Signup</h2>
        <Formik
          initialValues={{
            fullName: "",
            email: "",
            phone: "",
            password: "",
            bloodGroup: "",
            dob: "",
            gender: "",
          }}
          validationSchema={Yup.object({
            fullName: Yup.string().required("Full Name is required"),
            email: Yup.string().email("Invalid email format").required("Email is required"),
            phone: Yup.string()
              .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
              .required("Phone is required"),
            password: Yup.string()
              .min(6, "Password must be at least 6 characters")
              .required("Password is required"),
            bloodGroup: Yup.string().required("Blood Group is required"),
            dob: Yup.date().required("Date of Birth is required"),
            gender: Yup.string().required("Gender is required"),
          })}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              const formattedDob = new Date(values.dob).toISOString().split("T")[0];

              const response = await axios.post("https://rakthsethu.onrender.com/api/donors/register", {
                fullName: values.fullName,
                email: values.email,
                phone: values.phone,
                password: values.password,
                bloodGroup: values.bloodGroup,
                dob: formattedDob,
                gender: values.gender,
              });

              alert(response.data.message || "Donor registered successfully!");
              resetForm();
              navigate("/donor-login");
            } catch (error) {
              if (error.response?.status === 400) {
                alert(error.response.data.message);
              } else {
                alert("Registration failed! Please try again.");
              }
            }
            setSubmitting(false);
          }}
        >
          {({ isSubmitting }) => (
            <Form>
              <label className="ds-label">Full Name</label>
              <Field type="text" name="fullName" className="ds-input" />
              <ErrorMessage name="fullName" component="div" className="ds-error-message" />

              <label className="ds-label">Email</label>
              <Field type="email" name="email" className="ds-input" />
              <ErrorMessage name="email" component="div" className="ds-error-message" />

              <label className="ds-label">Phone</label>
              <Field type="text" name="phone" className="ds-input" />
              <ErrorMessage name="phone" component="div" className="ds-error-message" />

              <label className="ds-label">Password</label>
              <Field type="password" name="password" className="ds-input" />
              <ErrorMessage name="password" component="div" className="ds-error-message" />

              <label className="ds-label">Blood Group</label>
              <Field as="select" name="bloodGroup" className="ds-select">
                <option value="">Select</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </Field>
              <ErrorMessage name="bloodGroup" component="div" className="ds-error-message" />

              <label className="ds-label">Date of Birth</label>
              <Field type="date" name="dob" className="ds-input" />
              <ErrorMessage name="dob" component="div" className="ds-error-message" />

              <label className="ds-label">Gender</label>
              <Field as="select" name="gender" className="ds-select">
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </Field>
              <ErrorMessage name="gender" component="div" className="ds-error-message" />

              <button type="submit" className="ds-submit-button" disabled={isSubmitting}>
                {isSubmitting ? "Signing Up..." : "Sign Up"}
              </button>

              <div className="ds-login-link">
                Already registered? <Link to="/donor-login">Login here</Link>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default DonorSignup;