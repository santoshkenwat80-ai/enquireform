// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/enquiryDB", {
    
  })
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

const enquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const Enquiry = mongoose.model("Enquiry", enquirySchema);

// ✅ POST Route - Add Enquiry
app.post("/api/users", async (req, res) => {
  try {
    const { name, email } = req.body;
    const newEnquiry = new Enquiry({ name, email });
    await newEnquiry.save();
    res.json({ message: "✅ Enquiry Saved Successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "❌ Failed to save enquiry" });
  }
});

// ✅ GET Route - Fetch All Enquiries
app.get("/api/users", async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ date: -1 });
    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ message: "❌ Failed to fetch enquiries" });
  }
});

// Root Route
app.get("/", (req, res) => {
  res.send("Enquiry Backend Running ✅");
});

// Start Server
const PORT = 5000;
app.listen(5000, () => console.log(`🚀 Server running on port ${PORT}`));
