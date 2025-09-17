const { prisma } = require("../prisma/client");

const addRevenue = async (req, res) => {
  try {
    const managerId = req.user.id;
    const { busId, amount, note } = req.body;

    const bus = await prisma.bus.findFirst({ where: { id: busId, managerId } });
    if (!bus) return res.status(404).json({ message: "Bus not found" });

    const revenue = await prisma.revenue.create({
      data: { busId, amount, note },
    });
    res.status(201).json(revenue);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add revenue" });
  }
};

module.exports = { addRevenue };
