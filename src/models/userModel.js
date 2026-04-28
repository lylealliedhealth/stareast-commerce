const bcrypt = require("bcryptjs");

let nextUserId = 4;

const users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    passwordHash: bcrypt.hashSync("alice123", 10)
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    passwordHash: bcrypt.hashSync("bob123", 10)
  },
  {
    id: 3,
    name: "Charlie Brown",
    email: "charlie@example.com",
    passwordHash: bcrypt.hashSync("charlie123", 10)
  }
];

function getAllUsers() {
  return users;
}

function findUserByEmail(email) {
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

function createUser({ name, email, passwordHash }) {
  const newUser = {
    id: nextUserId,
    name,
    email,
    passwordHash
  };

  nextUserId += 1;
  users.push(newUser);

  return newUser;
}

module.exports = {
  getAllUsers,
  findUserByEmail,
  createUser
};
