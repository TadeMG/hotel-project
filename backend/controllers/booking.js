const Booking = require("../models/Booking");
const Room = require("../models/Room");
const ROLES = require("../constants/roles");

const createBooking = async (userId, bookingData) => {
  const { room, checkInDate, checkOutDate, guestCount } = bookingData;
  const booking = await Booking.create({
    user: userId,
    room,
    checkInDate,
    checkOutDate,
    guestCount,
  });

  await Room.findByIdAndUpdate(room, { booked: true });

  await booking.populate("user");
  await booking.populate("room");

  return booking;
};

const getUserBookings = async (userId) => {
  return Booking.find({ user: userId }).populate("room").populate("user");
};

const deleteBooking = async (userId, userRole, bookingId) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) {
    throw new Error("Booking not found");
  }
  if (booking.user.toString() !== userId && userRole !== ROLES.ADMIN) {
    throw new Error("Not authorized");
  }

  await Room.findByIdAndUpdate(booking.room, { booked: false });
  await Booking.findByIdAndDelete(bookingId);
};

const getAllBookings = async () => {
  return Booking.find().populate("room").populate("user", "username");
};

const updateBooking = async (userId, userRole, bookingId, bookingData) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) {
    throw new Error("Booking not found");
  }
  if (booking.user.toString() !== userId && userRole !== ROLES.ADMIN) {
    throw new Error("Not authorized");
  }

  const { checkInDate, checkOutDate, guestCount } = bookingData;
  await Booking.findByIdAndUpdate(bookingId, {
    checkInDate,
    checkOutDate,
    guestCount,
  });

  return await Booking.findById(bookingId).populate("room").populate("user");
};

module.exports = {
  createBooking,
  getUserBookings,
  deleteBooking,
  getAllBookings,
  updateBooking,
};
