const { prisma } = require("../prisma/client");

const createBus = async (req, res) => {
  try {
    // const managerId = req.user.id;
    const { managerId, name, numberPlate, route } = req.body;

    const bus = await prisma.bus.create({
      data: { name, numberPlate, route, managerId },
    });
    res.status(201).json(bus);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create bus" });
  }
};

const getAllBuses = async (req, res) => {
  try {
    const { managerId } = req.body;
    const buses = await prisma.bus.findMany({
      where: { managerId },
      include: {
        drivers: true,
        contractors: true,
        revenues: true,
        maintenances: true,
        payments: true,
      },
    });
    res.json(buses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch buses" });
  }
};

const getBusById = async (req, res) => {
  try {
    const managerId = req.body;
    const busId = parseInt(req.params.id);

    const bus = await prisma.bus.findFirst({
      where: { id: busId, managerId },
      include: {
        drivers: true,
        contractors: true,
        revenues: true,
        maintenances: true,
        payments: true,
      },
    });

    if (!bus) return res.status(404).json({ message: "Bus not found" });

    res.json(bus);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch bus" });
  }
};

const updateBus = async (req, res) => {
  try {
    const managerId = req.user.id;
    const busId = parseInt(req.params.id);
    const { name, numberPlate, route } = req.body;

    const bus = await prisma.bus.updateMany({
      where: { id: busId, managerId },
      data: { name, numberPlate, route },
    });

    res.json({ message: "Bus updated", bus });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update bus" });
  }
};

const deleteBus = async (req, res) => {
  try {
    const managerId = req.user.id;
    const busId = parseInt(req.params.id);

    await prisma.bus.deleteMany({ where: { id: busId, managerId } });

    res.json({ message: "Bus deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete bus" });
  }
};

module.exports = { createBus, getAllBuses, getBusById, updateBus, deleteBus };
