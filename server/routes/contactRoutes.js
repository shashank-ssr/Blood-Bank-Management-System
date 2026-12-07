const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// 📌 Create a new contact message
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newContact = new Contact({ name, email, subject, message });
    await newContact.save();

    res.status(201).json({ message: "Message sent successfully!", contact: newContact });
  } catch (error) {
    console.error("❌ Error adding contact message:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

// 📌 Get all contact messages
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    console.error("❌ Error fetching contact messages:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

// 📌 Get a single contact message by ID
router.get("/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: "Contact message not found" });
    }
    res.status(200).json(contact);
  } catch (error) {
    console.error("❌ Error fetching contact message:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

// 📌 Delete a contact message
router.delete("/:id", async (req, res) => {
  try {
    const deletedContact = await Contact.findByIdAndDelete(req.params.id);

    if (!deletedContact) {
      return res.status(404).json({ message: "Contact message not found" });
    }

    res.status(200).json({ message: "Contact message deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting contact message:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;
