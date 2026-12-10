const serviceService = require("../services/service.service");

// Get all services
async function getAllServices(req, res) {
  try {
    const services = await serviceService.getAllServices();
    res.status(200).json({ status: "success", data: services });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

// Create a new service
async function createService(req, res) {
  try {
    const service = await serviceService.createService(req.body);
    if (!service) {
      return res.status(400).json({ error: "Failed to add service" });
    }
    res.status(200).json({ status: "success", data: service });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

module.exports = {
  getAllServices,
  createService,
};
