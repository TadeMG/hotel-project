const mapRoom = require("./mapRoom");
const mapUser = require("./mapUser");

module.exports = function (booking) {
  return {
    id: booking._id,
    checkInDate: booking.checkInDate,
    checkOutDate: booking.checkOutDate,
    guestCount: booking.guestCount,
    room: booking.room ? mapRoom(booking.room) : null,
    user: booking.user ? mapUser(booking.user) : null,
  };
};
