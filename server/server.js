require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const session = require("express-session");
const Donor = require("./models/Donor");
const Hospital = require("./models/Hospital");

const donorRoutes = require("./routes/donorRoutes");
const hospitalRoutes = require("./routes/hospitalRoutes");
const bloodRequestRoutes = require("./routes/bloodRequestRoutes"); // ✅ Import Blood Request Routes
const contactRoutes = require('./routes/contactRoutes'); // Ensure this is correct
const notificationRoutes = require("./routes/notificationRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

const app = express();

// Middleware
app.use(express.json({ limit: "10mb" })); // Allow large request bodies
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  process.env.MAIN_FRONTEND_URL,
  process.env.ADMIN_FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));
app.use(helmet());
app.use("/api/hospitals", require("./routes/hospitalRoutes"));

// Session Middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET || "defaultSecret",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: process.env.NODE_ENV === "production", httpOnly: true, maxAge: 86400000 },
  })
);

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500, // Limit each IP to 100 requests per windowMs
  message: "Too many requests, please try again later.",
});
app.use(limiter);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000, // Prevent connection timeout issues
  })
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  });

mongoose.connection.on("error", (err) => {
  console.error("❌ MongoDB Error:", err.message);
});

// Routes
app.use("/api/donors", donorRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/blood-requests", bloodRequestRoutes); // ✅ Added Blood Request Routes
app.use('/api/contact', contactRoutes); // Ensure '/api' is used correctly
app.use("/api/notifications", notificationRoutes);
app.use("/api/appointments", appointmentRoutes);

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route Not Found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("💥 Server Error:", err.message);
  res.status(500).json({ message: "Internal Server Error", error: err.message });
});

// DELETE Blood Request API
app.delete("/admin/blood-requests/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete the blood request from MongoDB
    const deletedRequest = await BloodRequest.findByIdAndDelete(id);

    if (!deletedRequest) {
      return res.status(404).json({ message: "Blood request not found" });
    }

    res.status(200).json({ message: "Blood request deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting blood request:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.get("/api/donors/count", async (req, res) => {
  try {
    const count = await Donor.countDocuments(); // Assuming DonorModel is your donor collection
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: "Error fetching donor count" });
  }
});

app.get("/api/hospitals/count", async (req, res) => {
  try {
    const count = await Hospital.countDocuments(); // Assuming HospitalModel is your hospital collection
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: "Error fetching hospital count" });
  }
});


// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
