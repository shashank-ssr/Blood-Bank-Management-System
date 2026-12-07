const express = require("express");
const router = express.Router();
const Message = require("../models/message");

// Send Message
router.post("/send", async (req, res) => {
  try {
    const { recipientType, recipientId, recipientName, message } = req.body;

    const newMessage = new Message({
      recipientType,
      recipientId,
      recipientName,
      message,
    });

    await newMessage.save();
    res.status(201).json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ success: false, message: "Failed to send message" });
  }
});

// Get messages for a specific recipient (hospital or donor)
router.get("/recipient/:recipientType/:recipientId", async (req, res) => {
    try {
      const { recipientType, recipientId } = req.params;
  
      const messages = await Message.find({ recipientType, recipientId });
  
      res.json(messages);
    } catch (error) {
      res.status(500).json({ success: false, message: "Error fetching messages" });
    }
  });

  router.get("/recipient/donor/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const messages = await Message.find({ recipientId: id });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: "Error fetching messages", error });
    }
});

router.get("/recipient/hospital/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const messages = await Message.find({ recipientId: id });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: "Error fetching messages", error });
    }
});

module.exports = router;
