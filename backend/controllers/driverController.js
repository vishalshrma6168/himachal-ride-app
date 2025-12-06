const Driver = require("../models/Driver");
const { verifyDriverDocs } = require("../utils/verification");

exports.signup = async (req, res) => {
  res.json({ message: "OTP sent to driver", otp: "1234" });
};

exports.uploadDocs = async (req, res) => {
  const driver = await Driver.findOneAndUpdate(
    { phone: req.body.phone },
    req.body,
    { new: true, upsert: true }
  );

  const verified = verifyDriverDocs(driver);

  if (verified) driver.status = "approved";
  else driver.status = "rejected";

  await driver.save();

  res.json({
    docs_verified: verified,
    status: driver.status,
  });
};

exports.dashboard = async (req, res) => {
  res.json({ status: "online", ready_for_rides: true });
};

exports.rideRequest = (req, res) => {
  res.json({
    ride_id: "101",
    pickup: "Mall Road, Shimla",
    drop: "Kufri",
    earnings: 230,
  });
};
