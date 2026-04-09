const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- In-memory data store (for demo purposes) ---
let rtiApplications = [];
let applicationIdCounter = 1;

// ==========================================
// API ENDPOINTS
// ==========================================

// 1. Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "RTIForge API is running",
    timestamp: new Date().toISOString(),
  });
});

// 2. Get all public authorities
app.get("/api/authorities", (req, res) => {
  const authorities = [
    {
      id: "mha",
      name: "Ministry of Home Affairs",
      department: "Home Affairs",
      state: "Central",
      pioName: "Shri R.K. Sharma",
      pioDesignation: "Under Secretary",
      avgResponseDays: 22,
      complianceRate: 78,
    },
    {
      id: "moef",
      name: "Ministry of Environment, Forest and Climate Change",
      department: "Environment",
      state: "Central",
      pioName: "Dr. Anita Verma",
      pioDesignation: "Director",
      avgResponseDays: 18,
      complianceRate: 85,
    },
    {
      id: "muni-delhi",
      name: "Municipal Corporation of Delhi",
      department: "Urban Local Body",
      state: "Delhi",
      pioName: "Shri Vikram Singh",
      pioDesignation: "Assistant Commissioner",
      avgResponseDays: 28,
      complianceRate: 62,
    },
  ];

  const { category, state } = req.query;
  let filtered = authorities;
  if (category) filtered = filtered.filter((a) => a.department === category);
  if (state) filtered = filtered.filter((a) => a.state === state);

  res.json({ success: true, count: filtered.length, data: filtered });
});

// 3. Submit an RTI application
app.post("/api/applications", (req, res) => {
  const { applicantName, applicantAddress, authorityId, subject, informationSought } = req.body;

  // Basic validation
  if (!applicantName || !applicantAddress || !authorityId || !subject || !informationSought) {
    return res.status(400).json({
      success: false,
      error: "Missing required fields: applicantName, applicantAddress, authorityId, subject, informationSought",
    });
  }

  const application = {
    id: applicationIdCounter++,
    applicantName,
    applicantAddress,
    authorityId,
    subject,
    informationSought,
    status: "submitted",
    submittedAt: new Date().toISOString(),
  };

  rtiApplications.push(application);

  res.status(201).json({
    success: true,
    message: "RTI application submitted successfully",
    data: application,
  });
});

// 4. Get all submitted applications
app.get("/api/applications", (req, res) => {
  res.json({
    success: true,
    count: rtiApplications.length,
    data: rtiApplications,
  });
});

// 5. Get a single application by ID
app.get("/api/applications/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const application = rtiApplications.find((a) => a.id === id);

  if (!application) {
    return res.status(404).json({ success: false, error: "Application not found" });
  }

  res.json({ success: true, data: application });
});

// ==========================================
// START SERVER
// ==========================================
app.listen(PORT, () => {
  console.log(`RTIForge API server running on http://localhost:${PORT}`);
  console.log("Available endpoints:");
  console.log("  GET    /api/health");
  console.log("  GET    /api/authorities");
  console.log("  POST   /api/applications");
  console.log("  GET    /api/applications");
  console.log("  GET    /api/applications/:id");
});
