const express = require("express");
const router = express.Router();
const BloodRequest = require("../models/BloodRequest");
const Notification = require("../models/Notification"); // Import the Notification model

// ✅ Create a new blood request
router.post("/", async (req, res) => {
  try {
    console.log("Received request body:", req.body);

    const { bloodType, quantity, contact, hospitalEmail } = req.body;
    if (!bloodType || !quantity || !contact || !hospitalEmail) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (isNaN(quantity) || quantity <= 0) {
      return res.status(400).json({ message: "Quantity must be a valid number" });
    }

    const newRequest = new BloodRequest({
      bloodType,
      quantity,
      contact,
      hospitalEmail,
      status: "pending",
    });

    await newRequest.save();
    res.status(201).json(newRequest);
  } catch (error) {
    console.error("Error creating blood request:", error);
    res.status(500).json({ message: "Error creating blood request", error });
  }
});

router.get("/all-requests", async (req, res) => {
  try {
    console.log("Fetching all blood requests...");

    const requests = await BloodRequest.find(); // Fetch all requests

    console.log("Total blood requests found:", requests.length);
    res.status(200).json(requests);
  } catch (error) {
    console.error("Error fetching blood requests:", error.message);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});

// Fetch blood requests based on blood group
router.get("/", async (req, res) => {
  try {
    const { bloodGroup } = req.query;  // Get donor's blood group from query params

    if (!bloodGroup) {
      return res.status(400).json({ message: "Blood group is required" });
    }

    const requests = await BloodRequest.find({ bloodType: bloodGroup ,
      status: "pending"  // Filter for only "Pending" requests
     });

    if (requests.length === 0) {
      return res.status(404).json({ message: "No blood requests found for this blood group" });
    }

    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});


// ✅ Approve a Blood Request
router.put("/:id/approve", async (req, res) => {
  try {
    const { donorName, donorEmail, donorPhone } = req.body; // Donor details from frontend
    const requestId = req.params.id;

    // Find the blood request
    const bloodRequest = await BloodRequest.findById(requestId);
    if (!bloodRequest) {
      return res.status(404).json({ message: "Blood request not found" });
    }

    // Update status to "approved"
    bloodRequest.status = "approved";
    await bloodRequest.save();

    // Create and save notification
    const newNotification = new Notification({
      donorName,
      donorEmail,
      donorPhone,
      bloodType: bloodRequest.bloodType,
      quantity: bloodRequest.quantity,
      hospitalEmail: bloodRequest.hospitalEmail,
      message: `Donor ${donorName} has approved the blood request for ${bloodRequest.bloodType} (${bloodRequest.quantity} Units).`,
    });

    await newNotification.save();

    res.status(200).json({ message: "Request approved and notification stored successfully." });
  } catch (error) {
    console.error("❌ Error approving request:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

// ✅ Reject a Blood Request
router.put("/:id/reject", async (req, res) => {
  try {
    const request = await BloodRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: "Blood request not found" });
    }

    request.status = "rejected";
    await request.save();

    res.status(200).json({ message: "Blood request rejected", request });
  } catch (error) {
    console.error("Error rejecting blood request:", error);
    res.status(500).json({ message: "Error rejecting blood request", error });
  }
});

// ✅ Fetch hospital details by email
router.get("/email/:email", async (req, res) => {
  try {
    const hospital = await Hospital.findOne({ email: req.params.email });
    if (!hospital) {
      return res.status(404).json({ message: "Hospital not found" });
    }
    res.status(200).json(hospital);
  } catch (error) {
    console.error("Error fetching hospital:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const requestId = req.params.id;
    const deletedRequest = await BloodRequest.findByIdAndDelete(requestId);

    if (!deletedRequest) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.json({ message: "Request deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting request", error });
  }
});

// Fetch blood requests by hospital email
router.get("/hs-request", async (req, res) => {
  try {
    const { hospitalEmail } = req.query;
    if (!hospitalEmail) {
      return res.status(400).json({ message: "Hospital email is required." });
    }
    const bloodRequests = await BloodRequest.find({ hospitalEmail ,
      status: "pending"  // Filter for only "Pending" requests
    });
    res.json(bloodRequests);
  } catch (error) {
    console.error("❌ Error fetching blood requests:", error);
    res.status(500).json({ message: "Server error." });
  }
});

// ✅ Fetch approved blood requests by donor email
router.get("/approved-requests", async (req, res) => {
  try {
    const { donorEmail } = req.query; // Get donor email from query params

    if (!donorEmail) {
      return res.status(400).json({ message: "Donor email is required." });
    }

    // Find approved blood requests associated with this donor
    const approvedRequests = await Notification.find({ donorEmail });

    if (approvedRequests.length === 0) {
      return res.status(404).json({ message: "No approved blood requests found for this donor." });
    }

    res.status(200).json(approvedRequests);
  } catch (error) {
    console.error("❌ Error fetching approved requests:", error);
    res.status(500).json({ message: "Server error." });
  }
});

module.exports = router;
