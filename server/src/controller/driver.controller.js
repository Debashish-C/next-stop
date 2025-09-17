const { prisma } = require("../prisma/client");

const addDriver = async (req, res) => {
  try {
    const managerId = req.user.id;
    const { name, phone, busId } = req.body;

    const driver = await prisma.driver.create({
      data: { name, phone, managerId, busId: busId || null },
    });

    res.status(201).json(driver);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add driver" });
  }
};

const getAllDrivers = async (req, res) => {
  try {
    const managerId = req.user.id;
    const drivers = await prisma.driver.findMany({
      where: { managerId },
      include: { bus: true },
    });
    res.json(drivers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch drivers" });
  }
};

const assignDriver = async (req, res) => {
  try {
    const managerId = req.user.id;
    const driverId = parseInt(req.params.id);
    const { busId } = req.body;

    const driver = await prisma.driver.updateMany({
      where: { id: driverId, managerId },
      data: { busId },
    });
    res.json({ message: "Driver assigned to bus", driver });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to assign driver" });
  }
};

module.exports = { addDriver, getAllDrivers, assignDriver };
