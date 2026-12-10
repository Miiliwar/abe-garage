const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customer.controller");

// POST /api/customer — create
router.post("/api/customer", customerController.createCustomer);

// GET /api/customer — list all
router.get("/api/customer", customerController.getAllCustomers);

// GET /api/customer/search?q=... — search (MUST come before /:id)
router.get("/api/customer/search", customerController.searchCustomers);

// GET /api/customer/:id — get one
router.get("/api/customer/:id", customerController.getCustomerById);

// PUT /api/customer/:id — update
router.put("/api/customer/:id", customerController.updateCustomer);

// DELETE /api/customer/:id — delete customer (NEW)
router.delete("/api/customer/:id", customerController.deleteCustomer);

module.exports = router;
