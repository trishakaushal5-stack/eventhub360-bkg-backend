const pool = require("../config/db");
const calculatePenalty = require("../utils/penaltyCalculator");
const { v4: uuidv4 } = require("uuid");

const cancellationPreview = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await pool.query(
      `SELECT * FROM bookings WHERE id=$1`,
      [id]
    );

    if (booking.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    const data = booking.rows[0];

    const result = calculatePenalty(
      Number(data.total_value),
      data.event_date
    );

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason, cancelledBy } = req.body;

    const booking = await pool.query(
      `SELECT * FROM bookings WHERE id = $1`,
      [id]
    );

    if (booking.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    const data = booking.rows[0];

    const penalty = calculatePenalty(
      Number(data.total_value),
      data.event_date
    );

    const refundAmount =
      Number(data.total_value) -
      Number(penalty.penaltyAmount);

    await pool.query(
      `
      INSERT INTO cancellations
      (
        id,
        booking_id,
        reason,
        cancelled_by,
        penalty_pct,
        penalty_amount,
        refund_amount,
        status
      )
      VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8)
      `,
      [
        uuidv4(),
        id,
        reason,
        cancelledBy,
        penalty.penaltyPercent,
        penalty.penaltyAmount,
        refundAmount,
        "pending"
      ]
    );

    await pool.query(
      `
      UPDATE bookings
      SET status='cancelled'
      WHERE id=$1
      `,
      [id]
    );

    res.json({
      success: true,
      message: "Booking cancelled",
      refundAmount
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  cancellationPreview,
  cancelBooking
};