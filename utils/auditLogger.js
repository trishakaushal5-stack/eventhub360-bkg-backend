const pool = require("../config/db");
const { v4: uuidv4 } = require("uuid");

const logAudit = async (
  action,
  entity,
  entityId
) => {

  await pool.query(
    `
    INSERT INTO audit_log
    (
      id,
      action,
      entity,
      entity_id
    )
    VALUES ($1,$2,$3,$4)
    `,
    [
      uuidv4(),
      action,
      entity,
      entityId
    ]
  );
};

module.exports = logAudit;