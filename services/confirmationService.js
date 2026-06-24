const pool = require("../config/db");

const confirmBooking = async (bookingId) => {

  const payment = await pool.query(
    `
    SELECT *
    FROM deposit_schedule_lines
    WHERE booking_id=$1
    AND status='paid'
    LIMIT 1
    `,
    [bookingId]
  );

  if (payment.rows.length === 0) {
    throw new Error(
      "First installment not paid"
    );
  }

  await pool.query(
    `
    UPDATE bookings
    SET status='confirmed'
    WHERE id=$1
    `,
    [bookingId]
  );

  return true;
};

module.exports = confirmBooking;