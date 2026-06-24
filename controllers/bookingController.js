const confirmBooking = require("../services/confirmationService");

const confirmBookingController = async (req, res) => {
  try {
    const { id } = req.params;

    await confirmBooking(id);

    res.json({
      success: true,
      message: "Booking confirmed successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  confirmBookingController
};