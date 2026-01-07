const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  room: { type: mongoose.Schema.Types.ObjectId, ref: "Room", required: true },
  checkInDate: { type: Date, required: true },
  checkOutDate: { type: Date, required: true },
  guestCount: { type: Number, required: true, min: 1 },
  createdAt: { type: Date, default: Date.now },
});

BookingSchema.index({ user: 1 });
BookingSchema.index({ room: 1 });
BookingSchema.index({ checkInDate: 1 });

module.exports = mongoose.model("Booking", BookingSchema);
