require("dotenv").config();

const express = require("express");
const cors = require("cors");
const depositRoutes = require("./routes/depositRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const markOverdueDeposits = require("./services/overdueService");
const cancellationRoutes = require("./routes/cancellationRoutes");
const app = express();

app.use(cors());
app.use("/api/bkg/bookings", depositRoutes);
app.use(express.json());
app.use("/api/bkg/bookings", bookingRoutes);
app.use("/api/bkg/bookings",cancellationRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "BKG Backend Running"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
  setInterval(() => {markOverdueDeposits();
  }, 60000);
});