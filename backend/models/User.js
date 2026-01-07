const mongoose = require("mongoose");
const ROLES = require("../constants/roles");

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: [ROLES.USER, ROLES.ADMIN], default: ROLES.USER },
});

module.exports = mongoose.model("User", UserSchema);
