const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createUser, findUserByEmail } = require("../models/userModel");

const JWT_SECRET = process.env.JWT_SECRET || "my-simple-secret";

function buildTokenPayload(user) {
  return {
    userId: user.id,
    name: user.name,
    email: user.email
  };
}

function register({ name, email, password }) {
  if (!name || !email || !password) {
    throw { status: 400, message: "name, email, and password are required" };
  }

  const existingUser = findUserByEmail(email);
  if (existingUser) {
    throw { status: 409, message: "email already registered" };
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const newUser = createUser({ name, email, passwordHash });

  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email
  };
}

function login({ email, password }) {
  if (!email || !password) {
    throw { status: 400, message: "email and password are required" };
  }

  const user = findUserByEmail(email);
  if (!user) {
    throw { status: 401, message: "invalid credentials" };
  }

  const isPasswordValid = bcrypt.compareSync(password, user.passwordHash);
  if (!isPasswordValid) {
    throw { status: 401, message: "invalid credentials" };
  }

  const token = jwt.sign(buildTokenPayload(user), JWT_SECRET, { expiresIn: "1h" });

  return { token };
}

module.exports = {
  register,
  login,
  JWT_SECRET
};
