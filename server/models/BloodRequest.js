const mongoose = require("mongoose");

const bloodRequestSchema = new mongoose.Schema({
  bloodType: { type: String, required: true },
  quantity: { type: Number, required: true },
  contact: { type: String, required: true },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  hospitalEmail: { type: String, required: true },  // Store hospital email
});

module.exports = mongoose.model("BloodRequest", bloodRequestSchema);
