const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema({
  hospitalName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, match: /^[0-9]{10}$/ },
  password: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  pincode: { type: String, required: true, match: /^[0-9]{6}$/ },
  hospitalType: { type: String, required: true, enum: ["Government", "Private", "Blood Bank"] },
  bloodStorage: { type: String, required: true, enum: ["Yes", "No"] },
});

const Hospital = mongoose.model("Hospital", hospitalSchema);
module.exports = Hospital;
