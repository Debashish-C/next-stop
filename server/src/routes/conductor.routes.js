const express = require("express");
const {
  addContractor,
  assignContractorToBus,
  getAllContractors,
  getContractorsByBus,
} = require("../controller/conductor.controller");

const { clerkAuthMiddleware } = require("../auth/clerk.middleware");

const router = express.Router();

// Protect all routes
router.use(clerkAuthMiddleware);

// Add contractor
router.post("/", addContractor);

// Assign contractor to bus
router.patch("/:id/assign", assignContractorToBus);

// Get all contractors of a manager
router.get("/", getAllContractors);

// Get contractors by bus
router.get("/bus/:busId", getContractorsByBus);

module.exports = router;
