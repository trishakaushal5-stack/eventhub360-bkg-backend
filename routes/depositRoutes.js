const express = require("express");
const router = express.Router();

const {
  getDepositSchedule,
  createDepositSchedule,
  recordPayment
} = require("../controllers/depositController");

router.get("/:id/deposit-schedule", getDepositSchedule);

router.post("/:id/deposit-schedule", createDepositSchedule);

router.post(
  "/:id/deposit-schedule/:lineId/record-payment",
  recordPayment
);

module.exports = router;