const express = require("express");
const authRoutes = require("./authRoutes");
const checkoutRoutes = require("./checkoutRoutes");
const healthRoutes = require("./healthRoutes");

const routes = express.Router();

routes.use(authRoutes);
routes.use(checkoutRoutes);
routes.use(healthRoutes);

module.exports = routes;
