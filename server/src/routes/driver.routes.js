const express = require("express");
const {
  addDriver,
  getAllDrivers,
  assignDriver,
} = require("../controller/driver.controller");
const { clerkAuthMiddleware } = require("../auth/clerk.middleware");

const router = express.Router();
router.use(clerkAuthMiddleware);

router.post("/", addDriver);
router.get("/", getAllDrivers);
router.patch("/:id/assign", assignDriver);

module.exports = router;
