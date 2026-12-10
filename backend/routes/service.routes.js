const express = require("express");
const router = express.Router();
const serviceController = require("../controllers/service.controller");

// GET /api/service — list all
router.get("/api/service", serviceController.getAllServices);

// POST /api/service — create new
router.post("/api/service", serviceController.createService);

module.exports = router;
