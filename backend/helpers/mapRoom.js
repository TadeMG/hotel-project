module.exports = function (room) {
  return {
    id: room._id,
    number: room.number,
    content: room.content,
    imageUrl: room.imageUrl,
    booked: room.booked,
  };
};
