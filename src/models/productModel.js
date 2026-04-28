const products = [
  {
    id: 1,
    name: "T-Shirt",
    price: 50
  },
  {
    id: 2,
    name: "Sneakers",
    price: 120
  },
  {
    id: 3,
    name: "Backpack",
    price: 80
  }
];

function getAllProducts() {
  return products;
}

function findProductById(productId) {
  return products.find((product) => product.id === Number(productId));
}

module.exports = {
  getAllProducts,
  findProductById
};
