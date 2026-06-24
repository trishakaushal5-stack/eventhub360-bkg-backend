const pool = require("../config/db");

const markOverdueDeposits = async () => {

  await pool.query(`
    UPDATE deposit_schedule_lines
    SET status = 'overdue'
    WHERE due_date < CURRENT_DATE
    AND status = 'pending'
  `);

  console.log("Overdue deposits updated");
};

module.exports = markOverdueDeposits;