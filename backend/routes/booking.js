const express = require("express");
const router = express.Router();
const {
  createBooking,
  getUserBookings,
  deleteBooking,
  getAllBookings,
  updateBooking,
} = require("../controllers/booking");
const mapBooking = require("../helpers/mapBooking");
const authenticated = require("../middlewares/authenticated");
const hasRole = require("../middlewares/hasRole");
const ROLES = require("../constants/roles");

router.post("/", authenticated, async (req, res) => {
  try {
    const newBooking = await createBooking(req.user.id, req.body);
    res.send(mapBooking(newBooking));
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.get("/", authenticated, async (req, res) => {
  try {
    const bookings = await getUserBookings(req.user.id);
    res.send(bookings.map(mapBooking));
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.delete("/:id", authenticated, async (req, res) => {
  try {
    await deleteBooking(req.user.id, req.user.role, req.params.id);
    res.send({ error: null });
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.patch("/:id", authenticated, async (req, res) => {
  try {
    const updatedBooking = await updateBooking(
      req.user.id,
      req.user.role,
      req.params.id,
      req.body
    );
    res.send(mapBooking(updatedBooking));
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.get("/all", authenticated, hasRole([ROLES.ADMIN]), async (req, res) => {
  try {
    const bookings = await getAllBookings();
    res.send(bookings.map(mapBooking));
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

module.exports = router;
