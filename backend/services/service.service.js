const conn = require("../config/db.config");

// Get all available services
async function getAllServices() {
  const query = "SELECT * FROM common_services ORDER BY service_id ASC";
  const rows = await conn.query(query);
  return rows;
}

// Create a new common service
async function createService(service) {
  try {
    // 1. Check if service already exists
    const checkQuery = "SELECT * FROM common_services WHERE service_name = ?";
    const existing = await conn.query(checkQuery, [service.service_name]);
    if (existing.length > 0) {
      return false; // Service already exists
    }

    // 2. Insert if it doesn't exist
    const query =
      "INSERT INTO common_services (service_name, service_description) VALUES (?, ?)";
    const rows = await conn.query(query, [
      service.service_name,
      service.service_description,
    ]);
    if (rows.affectedRows !== 1) return false;
    return { service_id: rows.insertId };
  } catch (err) {
    console.log("Create service error:", err.message);
    return false;
  }
}

module.exports = {
  getAllServices,
  createService,
};
