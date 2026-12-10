const express = require("express");
const router = express.Router();
const vehicleController = require("../controllers/vehicle.controller");

// POST /api/vehicle — add a vehicle
router.post("/api/vehicle", vehicleController.createVehicle);

// GET /api/vehicle/customer/:customer_id — get vehicles for a customer
router.get(
  "/api/vehicle/customer/:customer_id",
  vehicleController.getVehiclesByCustomerId,
);

module.exports = router;
