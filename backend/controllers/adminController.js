const Driver = require("../models/Driver");

exports.verifyDriver = async (req, res) => {
  const driver = await Driver.findByIdAndUpdate(
    req.body.driver_id,
    { status: "approved" },
    { new: true }
  );

  res.json({ message: "Driver approved", driver });
};

exports.setSurge = (req, res) => {
  res.json({
    area: req.body.area,
    surge_multiplier: req.body.surge,
  });
};

exports.weatherMode = (req, res) => {
  res.json({
    rain_mode_enabled: req.body.enabled,
  });
};
