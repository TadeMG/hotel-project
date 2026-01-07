const Room = require("../models/Room");

const getRooms = async () => {
  return Room.find({});
};

const getRoom = async (id) => {
  return Room.findById(id);
};

const createRoom = async (roomData) => {
  const highestRoom = await Room.findOne().sort({ number: -1 }).limit(1);
  const nextNumber = highestRoom ? highestRoom.number + 1 : 1;

  const newRoom = await Room.create({
    ...roomData,
    number: nextNumber,
  });
  return newRoom;
};

const updateRoom = async (id, roomData) => {
  return Room.findByIdAndUpdate(id, roomData, { new: true });
};

const deleteRoom = async (id) => {
  return Room.findByIdAndDelete(id);
};

module.exports = { getRooms, getRoom, createRoom, updateRoom, deleteRoom };
