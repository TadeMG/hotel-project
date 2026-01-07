const express = require("express");
const router = express.Router();

router.use("/auth", require("./auth"));
router.use("/rooms", require("./room"));
router.use("/bookings", require("./booking"));

module.exports = router;
