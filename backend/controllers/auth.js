const User = require("../models/User");
const bcrypt = require("bcrypt");
const token = require("../helpers/token");

const register = async (username, password) => {
  if (!username || !password) {
    throw new Error("Username and password are required");
  }
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    throw new Error("Username already exists");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ username, password: hashedPassword });

  const appToken = token.generate({ id: user._id, role: user.role });

  return { user, token: appToken };
};

const login = async (username, password) => {
  const user = await User.findOne({ username });
  if (!user) {
    throw new Error("Invalid credentials");
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const appToken = token.generate({ id: user._id, role: user.role });

  return { token: appToken, user };
};

const getUser = async (id) => {
  return User.findById(id).select("-password");
};

module.exports = { register, login, getUser };
