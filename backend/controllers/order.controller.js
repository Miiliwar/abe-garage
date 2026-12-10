const orderService = require("../services/order.service");

// Create a new order
async function createOrder(req, res) {
  try {
    const order = await orderService.createOrder(req.body);
    if (!order) {
      return res.status(400).json({ error: "Failed to create order" });
    }
    res.status(200).json({ status: "success", data: order });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

// Get all orders
async function getAllOrders(req, res) {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json({ status: "success", data: orders });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

// Get dashboard statistics
async function getStats(req, res) {
  try {
    const stats = await orderService.getStats();
    if (!stats) return res.status(500).json({ error: "Failed to fetch stats" });
    res.status(200).json({ status: "success", data: stats });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

// Get single order by ID (NEW)
async function getOrderById(req, res) {
  try {
    const order = await orderService.getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.status(200).json({ status: "success", data: order });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}
// Update order status
async function updateOrderStatus(req, res) {
  try {
    const { order_id, status } = req.body;
    const updated = await orderService.updateOrderStatus(order_id, status);
    if (!updated) {
      return res.status(400).json({ error: "Failed to update order status" });
    }
    res.status(200).json({ status: "success", message: "Order status updated" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

module.exports = {
  createOrder,
  getAllOrders,
  getStats,
  getOrderById,
  updateOrderStatus, 
};