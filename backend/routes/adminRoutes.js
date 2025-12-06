const express = require("express");
const {
  verifyDriver,
  setSurge,
  weatherMode,
} = require("../controllers/adminController");

const router = express.Router();

router.post("/verify-driver", verifyDriver);
router.post("/set-surge", setSurge);
router.post("/weather-mode", weatherMode);

module.exports = router;
