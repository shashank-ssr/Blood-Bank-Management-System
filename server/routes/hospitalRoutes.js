const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Hospital = require("../models/Hospital");

const router = express.Router();

// Hospital Registration Route
router.post("/register", async (req, res) => {
  try {
    const {
      hospitalName,
      email,
      phone,
      password,
      address,
      city,
      state,
      pincode,
      hospitalType,
      bloodStorage,
      requiredBloodTypes,
    } = req.body;

    // Check if hospital already exists
    const existingHospital = await Hospital.findOne({ email });
    if (existingHospital) {
      return res.status(400).json({ message: "Hospital with this email already exists" });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create a new hospital
    const newHospital = new Hospital({
      hospitalName,
      email,
      phone,
      password: hashedPassword,
      address,
      city,
      state,
      pincode,
      hospitalType,
      bloodStorage,
      requiredBloodTypes,
    });

    await newHospital.save();

    res.status(201).json({ message: "Hospital registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});

// Hospital Login Route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if hospital exists
    const hospital = await Hospital.findOne({ email });
    if (!hospital) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare the password
    const isMatch = await bcrypt.compare(password, hospital.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { id: hospital._id, hospitalType: hospital.hospitalType },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Login successful!", token, hospital });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});

// Fetch all hospitals
router.get("/", async (req, res) => {
  try {
    const hospitals = await Hospital.find();
    res.status(200).json(hospitals);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch hospitals" });
  }
});

// DELETE a hospital by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const hospital = await Hospital.findByIdAndDelete(id);

    if (!hospital) {
      return res.status(404).json({ message: "Hospital not found" });
    }

    res.status(200).json({ message: "Hospital deleted successfully" });
  } catch (error) {
    console.error("Error deleting hospital:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/count", async (req, res) => {
  try {
    const count = await Hospital.countDocuments();
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: "Error fetching hospital count" });
  }
});

module.exports = router;