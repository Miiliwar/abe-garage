// Import the query function from the db.config.js file
const conn = require("../config/db.config");

// A function to add a new vehicle to a customer
async function createVehicle(vehicle) {
  try {
    const query = `
      INSERT INTO customer_vehicle_info (
        customer_id, 
        vehicle_year, 
        vehicle_make, 
        vehicle_model, 
        vehicle_type, 
        vehicle_mileage, 
        vehicle_tag, 
        vehicle_serial, 
        vehicle_color
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const rows = await conn.query(query, [
      vehicle.customer_id,
      vehicle.vehicle_year,
      vehicle.vehicle_make,
      vehicle.vehicle_model,
      vehicle.vehicle_type,
      vehicle.vehicle_mileage,
      vehicle.vehicle_tag,
      vehicle.vehicle_serial,
      vehicle.vehicle_color,
    ]);

    if (rows.affectedRows !== 1) {
      return false;
    }
    return { vehicle_id: rows.insertId };
  } catch (err) {
    console.log("Create vehicle error:", err.message);
    return false;
  }
}

// A function to get all vehicles for a specific customer
async function getVehiclesByCustomerId(customer_id) {
  const query =
    "SELECT * FROM customer_vehicle_info WHERE customer_id = ? ORDER BY vehicle_id DESC";
  const rows = await conn.query(query, [customer_id]);
  return rows;
}

module.exports = {
  createVehicle,
  getVehiclesByCustomerId,
};
