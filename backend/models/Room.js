const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema({
  number: { type: Number, required: true, unique: true },
  content: { type: String, required: true },
  booked: { type: Boolean, default: false },
  imageUrl: { type: String, required: true },
});

module.exports = mongoose.model("Room", RoomSchema);
