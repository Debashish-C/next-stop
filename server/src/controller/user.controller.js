const { prisma } = require("../prisma/client");

const registerUser = async (req, res) => {
  try {
    const { id, email, name } = req.body;

    if (!id || !email) {
      return res.status(400).json({ message: "Missing id or email" });
    }

    const checkingUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (checkingUser) {
      return res.status(200).send({ message: "User is Already Registered" });
    }
    const user = await prisma.user.create({
      data: {
        id,
        email,
        name: name || null,
      },
    });

    return res.status(201).json(user);
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Failed to register user", error: err.message });
  }
};

module.exports = { registerUser };
