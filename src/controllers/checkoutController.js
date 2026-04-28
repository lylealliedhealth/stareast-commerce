const { checkout } = require("../services/checkoutService");

function checkoutController(req, res) {
  try {
    const result = checkout({
      ...req.body,
      user: req.user
    });

    return res.status(200).json(result);
  } catch (error) {
    return res.status(error.status || 500).json({ message: error.message || "internal server error" });
  }
}

module.exports = {
  checkoutController
};
