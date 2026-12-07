const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const DonorSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true }, // Hashed password
  bloodGroup: { type: String, required: true },
  dob: { type: Date, required: true },
  gender: { type: String, required: true },
});
const Donor = mongoose.model("Donor", DonorSchema);

module.exports = Donor;
