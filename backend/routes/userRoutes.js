const express = require("express");
const {
  login,
  profile,
  estimate,
  bookRide,
  trackRide,
} = require("../controllers/userController");

const router = express.Router();

router.post("/login", login);
router.post("/profile", profile);
router.post("/estimate", estimate);
router.post("/book", bookRide);
router.get("/track/:id", trackRide);

module.exports = router;
