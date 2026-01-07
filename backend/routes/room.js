const express = require("express");
const router = express.Router();
const {
  getRooms,
  getRoom,
  createRoom,
  updateRoom,
  deleteRoom,
} = require("../controllers/room");
const mapRoom = require("../helpers/mapRoom");
const authenticated = require("../middlewares/authenticated");
const hasRole = require("../middlewares/hasRole");
const ROLES = require("../constants/roles");

router.get("/", async (req, res) => {
  try {
    const rooms = await getRooms();
    res.send(rooms.map(mapRoom));
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const room = await getRoom(req.params.id);
    res.send(mapRoom(room));
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.post("/", authenticated, hasRole([ROLES.ADMIN]), async (req, res) => {
  try {
    const newRoom = await createRoom(req.body);
    res.send(mapRoom(newRoom));
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.put("/:id", authenticated, hasRole([ROLES.ADMIN]), async (req, res) => {
  try {
    const updatedRoom = await updateRoom(req.params.id, req.body);
    res.send(mapRoom(updatedRoom));
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.delete(
  "/:id",
  authenticated,
  hasRole([ROLES.ADMIN]),
  async (req, res) => {
    try {
      await deleteRoom(req.params.id);
      res.send({ error: null });
    } catch (e) {
      res.send({ error: e.message || "Unknown error" });
    }
  }
);

module.exports = router;
