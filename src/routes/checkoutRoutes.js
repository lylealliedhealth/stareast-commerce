const express = require("express");
const { checkoutController } = require("../controllers/checkoutController");
const { authMiddleware } = require("../middleware/authMiddleware");

const checkoutRoutes = express.Router();

checkoutRoutes.post("/checkout", authMiddleware, checkoutController);

module.exports = checkoutRoutes;
