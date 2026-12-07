
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const adminRoutes = require("./routes/adminRoutes");
const messageRoutes = require("./routes/messageRoutes");

const app = express();

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/bloodbank";

const MAIN_API_URL =
  process.env.MAIN_API_URL || "https://rakthsethu.onrender.com";

// Middleware
app.use(express.json());

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  process.env.ADMIN_FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Admin Routes
app.use("/admin", adminRoutes);
app.use("/api/messages", messageRoutes);

// Fetch Donors from Main App Server
app.get("/admin/donors", async (req, res) => {
  try {
    const response = await fetch(`${MAIN_API_URL}/api/donors`);
    const donors = await response.json();

    res.status(response.status).json(donors);
  } catch (error) {
    console.error("❌ Error fetching donors:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Fetch Hospitals from Main App Server
app.get("/admin/hospitals", async (req, res) => {
  try {
    const response = await fetch(`${MAIN_API_URL}/api/hospitals`);
    const hospitals = await response.json();

    res.status(response.status).json(hospitals);
  } catch (error) {
    console.error("❌ Error fetching hospitals:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Fetch Contact Messages from Main App Server
app.get("/admin/contact", async (req, res) => {
  try {
    const response = await fetch(`${MAIN_API_URL}/api/contact`);
    const contactMessages = await response.json();

    res.status(response.status).json(contactMessages);
  } catch (error) {
    console.error("❌ Error fetching contact messages:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// DELETE Hospital API
app.delete("/admin/hospitals/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const response = await fetch(
      `${MAIN_API_URL}/api/hospitals/${id}`,
      { method: "DELETE" }
    );

    const data = await response.json();

    if (response.ok) {
      res.status(200).json({ message: "Hospital deleted successfully" });
    } else {
      res.status(response.status).json({
        message: data.message || "Failed to delete hospital",
      });
    }
  } catch (error) {
    console.error("❌ Error deleting hospital:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// DELETE Donor API
app.delete("/admin/donors/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const response = await fetch(
      `${MAIN_API_URL}/api/donors/${id}`,
      { method: "DELETE" }
    );

    const data = await response.json();

    if (response.ok) {
      res.status(200).json({ message: "Donor deleted successfully" });
    } else {
      res.status(response.status).json({
        message: data.message || "Failed to delete donor",
      });
    }
  } catch (error) {
    console.error("❌ Error deleting donor:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// DELETE Contact Message API
app.delete("/admin/contact/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const response = await fetch(
      `${MAIN_API_URL}/api/contact/${id}`,
      { method: "DELETE" }
    );

    const data = await response.json();

    if (response.ok) {
      res.status(200).json({
        message: "Contact message deleted successfully",
      });
    } else {
      res.status(response.status).json({
        message: data.message || "Failed to delete contact message",
      });
    }
  } catch (error) {
    console.error("❌ Error deleting contact message:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Admin Server running on port ${PORT}`);
});
