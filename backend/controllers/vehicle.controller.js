const vehicleService = require("../services/vehicle.service");

// Create a new vehicle
async function createVehicle(req, res) {
  try {
    const vehicle = await vehicleService.createVehicle(req.body);
    if (!vehicle) {
      return res
        .status(400)
        .json({
          error: "Failed to add vehicle. Please check all required fields.",
        });
    }
    res.status(200).json({ status: "success", data: vehicle });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

// Get all vehicles for a customer
async function getVehiclesByCustomerId(req, res) {
  try {
    const vehicles = await vehicleService.getVehiclesByCustomerId(
      req.params.customer_id,
    );
    res.status(200).json({ status: "success", data: vehicles });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

module.exports = {
  createVehicle,
  getVehiclesByCustomerId,
};
