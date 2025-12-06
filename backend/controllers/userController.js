const User = require("../models/User");
const Ride = require("../models/Ride");
const { sendOtp } = require("../utils/otp");
const { calculatePrice } = require("../utils/pricing");

exports.login = async (req, res) => {
  res.json({ message: "OTP sent", otp: sendOtp(req.body.phone) });
};

exports.profile = async (req, res) => {
  const user = await User.create(req.body);
  res.json({ message: "Profile saved", user });
};

exports.estimate = async (req, res) => {
  const { distance, surge } = req.body;
  res.json({ estimated_price: calculatePrice(distance, true, surge) });
};

exports.bookRide = async (req, res) => {
  const ride = await Ride.create(req.body);
  res.json({ message: "Ride Requested", ride });
};

exports.trackRide = async (req, res) => {
  const ride = await Ride.findById(req.params.id);
  res.json({ status: ride.status, location: "Driver On The Way" });
};
