const express = require("express");

const router = express.Router();

const {
  cancellationPreview
} = require(
  "../controllers/cancellationController"
);

const {
  cancellationPreview,
  cancelBooking
} = require(
  "../controllers/cancellationController"
);

router.get(
  "/:id/cancellation-preview",
  cancellationPreview
);

router.post(
  "/:id/cancel",
  cancelBooking
);



module.exports = router;
