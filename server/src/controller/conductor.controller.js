const { prisma } = require("../prisma/client");

// Add a new contractor
const addContractor = async (req, res) => {
  try {
    const managerId = req.user?.id;
    const { name, phone, busId } = req.body;

    if (!managerId) return res.status(401).json({ message: "Unauthorized" });

    const contractor = await prisma.contractor.create({
      data: {
        name,
        phone,
        managerId,
        busId: busId || null, // optional bus assignment
      },
    });

    return res.status(201).json(contractor);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to create contractor" });
  }
};

// Assign a contractor to a bus
const assignContractorToBus = async (req, res) => {
  try {
    const managerId = req.user?.id;
    const contractorId = parseInt(req.params.id);
    const { busId } = req.body;

    if (!managerId) return res.status(401).json({ message: "Unauthorized" });

    const updatedContractor = await prisma.contractor.updateMany({
      where: { id: contractorId, managerId },
      data: { busId },
    });

    return res
      .status(200)
      .json({ message: "Contractor assigned to bus", updatedContractor });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to assign contractor" });
  }
};

// Get all contractors of a manager
const getAllContractors = async (req, res) => {
  try {
    const managerId = req.user?.id;
    if (!managerId) return res.status(401).json({ message: "Unauthorized" });

    const contractors = await prisma.contractor.findMany({
      where: { managerId },
      include: { bus: true }, // show assigned bus
    });

    return res.status(200).json(contractors);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to fetch contractors" });
  }
};

// Get contractors assigned to a specific bus
const getContractorsByBus = async (req, res) => {
  try {
    const managerId = req.user?.id;
    const busId = parseInt(req.params.busId);
    if (!managerId) return res.status(401).json({ message: "Unauthorized" });

    const contractors = await prisma.contractor.findMany({
      where: { managerId, busId },
    });

    return res.status(200).json(contractors);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to fetch contractors" });
  }
};

module.exports = {
  addContractor,
  assignContractorToBus,
  getAllContractors,
  getContractorsByBus,
};
