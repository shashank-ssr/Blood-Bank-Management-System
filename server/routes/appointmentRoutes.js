const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

// 📌 Create an Appointment (Hospital → Donor)
router.post("/", async (req, res) => {
  try {
    const { donorName, donorEmail, hospitalEmail, hospitalName, date, time, location, message } = req.body;

    // ✅ Check if the appointment already exists
    const existingAppointment = await Appointment.findOne({ donorEmail, hospitalEmail, date, time });
    if (existingAppointment) {
      return res.status(400).json({ message: "An appointment already exists at this time!" });
    }

    const newAppointment = new Appointment({
      donorName,
      donorEmail,
      hospitalEmail,
      hospitalName,
      date,
      time,
      location,
      message,
    });

    await newAppointment.save();
    res.status(201).json({ message: "Appointment sent successfully!" });
  } catch (error) {
    console.error("Error creating appointment:", error);
    res.status(500).json({ message: "Error creating appointment", error });
  }
});

// 📌 Fetch Appointments for a Donor (Sorted by Date & Time)
router.get("/:donorEmail", async (req, res) => {
  try {
    const donorEmail = req.params.donorEmail;
    const appointments = await Appointment.find({ donorEmail })
      .sort({ date: 1, time: 1 }) // Sort upcoming appointments first
      .exec();

    if (appointments.length === 0) {
      return res.status(404).json({ message: "No appointments found." });
    }

    res.json(appointments);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    res.status(500).json({ message: "Error fetching appointments", error });
  }
});

// 📌 Confirm an Appointment (Hospital → Donor)
router.put("/confirm/:appointmentId", async (req, res) => {
    try {
      const { appointmentId } = req.params;
      const appointment = await Appointment.findById(appointmentId);
  
      if (!appointment) {
        return res.status(404).json({ message: "Appointment not found." });
      }
  
      // ✅ Update the status to confirmed
      appointment.status = "confirmed";
      await appointment.save();
  
      res.json({ message: "Appointment confirmed successfully!", appointment });
    } catch (error) {
      console.error("Error confirming appointment:", error);
      res.status(500).json({ message: "Error confirming appointment", error });
    }
  });  

module.exports = router;
