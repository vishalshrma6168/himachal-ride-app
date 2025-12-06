const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema({
  phone: String,
  status: { type: String, default: "pending" }, // pending | approved | rejected
  dl: String,
  rc: String,
  insurance: String,
  tyre_tread: String,
  power_check: Boolean,
  helmet2: Boolean,
});

module.exports = mongoose.model("Driver", driverSchema);
