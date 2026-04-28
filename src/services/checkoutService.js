const { findProductById } = require("../models/productModel");

const CASH = "cash";
const CREDIT_CARD = "credit_card";
const SUPPORTED_PAYMENT_METHODS = [CASH, CREDIT_CARD];

function checkout({ items, paymentMethod, user }) {
  if (!Array.isArray(items) || items.length === 0) {
    throw { status: 400, message: "items must be a non-empty array" };
  }

  if (!SUPPORTED_PAYMENT_METHODS.includes(paymentMethod)) {
    throw { status: 400, message: "paymentMethod must be cash or credit_card" };
  }

  const checkoutItems = items.map((item) => {
    const product = findProductById(item.productId);
    const quantity = Number(item.quantity);

    if (!product) {
      throw { status: 404, message: `product ${item.productId} not found` };
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw { status: 400, message: "quantity must be an integer greater than zero" };
    }

    const lineTotal = product.price * quantity;

    return {
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity,
      lineTotal
    };
  });

  const subtotal = checkoutItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const discount = paymentMethod === CASH ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  return {
    user: {
      id: user.userId,
      name: user.name,
      email: user.email
    },
    paymentMethod,
    items: checkoutItems,
    subtotal,
    discount,
    total
  };
}

module.exports = {
  checkout
};
