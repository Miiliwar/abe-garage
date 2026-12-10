const express = require("express");
const router = express.Router();
const orderController = require("../controllers/order.controller");

// 1. STATS ROUTE (MUST be first)
router.get("/api/order/stats", orderController.getStats);

// 2. UPDATE STATUS ROUTE (MUST be before /:id)
router.put("/api/order/status", orderController.updateOrderStatus);

// 3. POST ROUTE
router.post("/api/order", orderController.createOrder);

// 4. LIST ALL ROUTE
router.get("/api/order", orderController.getAllOrders);

// 5. SINGLE ORDER ROUTE (MUST be last)
router.get("/api/order/:id", orderController.getOrderById);

module.exports = router;
