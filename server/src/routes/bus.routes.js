const express = require("express");
const {
  createBus,
  getAllBuses,
  getBusById,
  updateBus,
  deleteBus,
} = require("../controller/bus.controller");
// const { clerkAuthMiddleware } = require("../auth/clerk.middleware");

const router = express.Router();
// router.use(clerkAuthMiddleware);

router.post("/create-bus", createBus);
router.post("/get-buses", getAllBuses);
router.get("/:id", getBusById);
router.patch("/:id", updateBus);
router.delete("/:id", deleteBus);

module.exports = router;
