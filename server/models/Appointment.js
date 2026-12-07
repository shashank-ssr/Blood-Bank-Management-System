const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  donorName: String,
  donorEmail: String,
  hospitalEmail: String,
  hospitalName: String,
  date: String,
  time: String,
  location: String,
  message: String,
  status: { type: String, default: "Pending" }, // Pending, Confirmed, Completed
});

module.exports = mongoose.model("Appointment", appointmentSchema);
