const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  recipientType: { type: String, enum: ["donor", "hospital"], required: true },
  recipientId: { type: mongoose.Schema.Types.ObjectId, required: true },
  recipientName: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Message", messageSchema);
