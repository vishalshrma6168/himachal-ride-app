const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema({
  user_id: String,
  driver_id: String,
  pickup: String,
  drop: String,
  price: Number,
  status: { type: String, default: "requested" }
});

module.exports = mongoose.model("Ride", rideSchema);
