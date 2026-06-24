const pool = require("../config/db");
const { v4: uuidv4 } = require("uuid");

// GET Deposit Schedule
const getDepositSchedule = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT *
      FROM deposit_schedule_lines
      WHERE booking_id = $1
      ORDER BY due_date
      `,
      [id]
    );

    res.status(200).json({
      success: true,
      data: result.rows
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// CREATE Deposit Schedule
const createDepositSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const schedule = req.body;

    const bookingResult = await pool.query(
      "SELECT total_value FROM bookings WHERE id = $1",
      [id]
    );

    if (bookingResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    const bookingTotal = Number(
      bookingResult.rows[0].total_value
    );

    let totalAmount = 0;

    for (const item of schedule) {
      totalAmount += Number(item.amount);
    }

    if (totalAmount !== bookingTotal) {
      return res.status(400).json({
        success: false,
        message:
          "Installment amounts must equal booking total"
      });
    }

    await pool.query(
      "DELETE FROM deposit_schedule_lines WHERE booking_id = $1",
      [id]
    );

    for (const item of schedule) {
      await pool.query(
        `
        INSERT INTO deposit_schedule_lines
        (
          id,
          booking_id,
          label,
          due_date,
          amount,
          status
        )
        VALUES ($1,$2,$3,$4,$5,$6)
        `,
        [
          uuidv4(),
          id,
          item.label,
          item.dueDate,
          item.amount,
          "pending"
        ]
      );
    }

    res.status(201).json({
      success: true,
      message: "Deposit schedule created"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// RECORD PAYMENT
const recordPayment = async (req, res) => {
  try {
    const { lineId } = req.params;

    await pool.query(
      `
      UPDATE deposit_schedule_lines
      SET status = 'paid'
      WHERE id = $1
      `,
      [lineId]
    );

    res.json({
      success: true,
      message: "Payment recorded successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getDepositSchedule,
  createDepositSchedule,
  recordPayment
};