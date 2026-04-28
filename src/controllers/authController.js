const { login, register } = require("../services/authService");

function registerController(req, res) {
  try {
    const createdUser = register(req.body);
    return res.status(201).json(createdUser);
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message || "internal server error" });
  }
}

function loginController(req, res) {
  try {
    const result = login(req.body);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message || "internal server error" });
  }
}

module.exports = {
  registerController,
  loginController
};
