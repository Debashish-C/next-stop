const { clerkClient } = require("@clerk/clerk-sdk-node");

const clerkAuthMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader)
      return res.status(401).json({ message: "Missing Authorization header" });

    const token = authHeader.replace("Bearer ", "").trim();

    const session = await clerkClient.sessions.verifyToken(token);
    req.user = { id: session.user_id }; // attach Clerk user id
    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ message: "Unauthorized" });
  }
};

module.exports = { clerkAuthMiddleware };
