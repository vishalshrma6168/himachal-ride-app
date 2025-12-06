const express = require("express");
const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const driverRoutes = require("./routes/driverRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();
app.use(express.json());

connectDB();

app.use("/user", userRoutes);
app.use("/driver", driverRoutes);
app.use("/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("Himachal Ride Hailing API Running");
});

app.listen(5000, () => console.log("Server running on port 5000"));
