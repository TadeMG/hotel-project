const express = require("express");
const router = express.Router();
const { register, login, getUser } = require("../controllers/auth");
const mapUser = require("../helpers/mapUser");
const authenticated = require("../middlewares/authenticated");

router.post("/register", async (req, res) => {
  try {
    const { user, token } = await register(
      req.body.username,
      req.body.password
    );

    res
      .cookie("token", token, { httpOnly: true })
      .send({ error: null, user: mapUser(user) });
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { user, token } = await login(req.body.username, req.body.password);

    res
      .cookie("token", token, { httpOnly: true })
      .send({ error: null, user: mapUser(user) });
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("token").send({ message: "Logged out successfully" });
});

router.get("/user", authenticated, async (req, res) => {
  try {
    const user = await getUser(req.user.id);
    if (!user) {
      return res.send(null);
    }
    res.send(mapUser(user));
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

module.exports = router;
