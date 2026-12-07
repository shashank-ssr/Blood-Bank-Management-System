const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");

// Fetch notifications for a specific hospital
router.get("/:hospitalEmail", async (req, res) => {
  try {
    const hospitalEmail = req.params.hospitalEmail;
    const notifications = await Notification.find({ hospitalEmail }).sort({ timestamp: -1 });

    if (!notifications.length) {
      return res.status(404).json({ message: "No notifications found for this hospital." });
    }

    res.status(200).json({ notifications });
  } catch (error) {
    console.error("❌ Error fetching notifications:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;
