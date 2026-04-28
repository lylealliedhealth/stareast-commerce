const express = require("express");
const { healthcheckController } = require("../controllers/healthController");

const healthRoutes = express.Router();

healthRoutes.get("/healthcheck", healthcheckController);

module.exports = healthRoutes;
