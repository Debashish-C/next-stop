const express = require("express");
const { registerUser } = require("./auth.controller");
const router = express.Router();

router.post("/register-user", registerUser);

module.exports = router;
