const express = require("express");
const router = express.Router();

const {
  confirmBookingController
} = require("../controllers/bookingController");

router.post("/:id/confirm", confirmBookingController);

module.exports = router;