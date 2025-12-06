const express = require("express");
const {
  signup,
  uploadDocs,
  dashboard,
  rideRequest,
} = require("../controllers/driverController");

const router = express.Router();

router.post("/signup", signup);
router.post("/upload-docs", uploadDocs);
router.get("/dashboard", dashboard);
router.get("/ride-request", rideRequest);

module.exports = router;
