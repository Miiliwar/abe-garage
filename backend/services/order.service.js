const conn = require("../config/db.config");

// Create a new order
async function createOrder(orderData) {
  try {
    const orderQuery = `
      INSERT INTO orders (employee_id, customer_id, vehicle_id, active_order, order_hash) 
      VALUES (?, ?, ?, 1, 'pending_hash')
    `;
    const orderResult = await conn.query(orderQuery, [
      orderData.employee_id,
      orderData.customer_id,
      orderData.vehicle_id,
    ]);

    if (orderResult.affectedRows !== 1) return false;
    const order_id = orderResult.insertId;

    const infoQuery = `
      INSERT INTO order_info (
        order_id, order_total_price, estimated_completion_date, 
        additional_request, notes_for_internal_use, notes_for_customer, additional_requests_completed
      ) VALUES (?, ?, ?, ?, ?, ?, 0)
    `;
    await conn.query(infoQuery, [
      order_id,
      orderData.order_total_price || 0,
      orderData.estimated_completion_date || new Date(),
      orderData.additional_request || "",
      orderData.notes_for_internal_use || "",
      orderData.notes_for_customer || "",
    ]);

    if (orderData.services && orderData.services.length > 0) {
      for (const service_id of orderData.services) {
        await conn.query(
          "INSERT INTO order_services (order_id, service_id, service_completed) VALUES (?, ?, 0)",
          [order_id, service_id],
        );
      }
    }

    await conn.query(
      "INSERT INTO order_status (order_id, order_status) VALUES (?, 1)",
      [order_id],
    );

    return { order_id: order_id };
  } catch (err) {
    console.log("Create order error:", err.message);
    return false;
  }
}

// Get all orders
async function getAllOrders() {
  const query = `
    SELECT 
      o.order_id,
      o.order_date,
      c.customer_first_name,
      c.customer_last_name,
      v.vehicle_make,
      v.vehicle_model,
      v.vehicle_year,
      v.vehicle_tag,
      i.order_total_price,
      s.order_status as current_status
    FROM orders o
    JOIN customer_info c ON o.customer_id = c.customer_id
    JOIN customer_vehicle_info v ON o.vehicle_id = v.vehicle_id
    JOIN order_info i ON o.order_id = i.order_id
    JOIN order_status s ON o.order_id = s.order_id
    ORDER BY o.order_id DESC
  `;
  const rows = await conn.query(query);
  return rows;
}

// Get dashboard statistics
async function getStats() {
  try {
    const queryCustomers = "SELECT COUNT(*) as total FROM customer_identifier";
    const queryVehicles = "SELECT COUNT(*) as total FROM customer_vehicle_info";
    const queryOrders = "SELECT COUNT(*) as total FROM orders";
    const queryRevenue =
      "SELECT SUM(order_total_price) as total FROM order_info";

    const [customers] = await conn.query(queryCustomers);
    const [vehicles] = await conn.query(queryVehicles);
    const [orders] = await conn.query(queryOrders);
    const [revenue] = await conn.query(queryRevenue);

    return {
      totalCustomers: customers.total,
      totalVehicles: vehicles.total,
      totalOrders: orders.total,
      totalRevenue: revenue.total || 0,
    };
  } catch (err) {
    console.log("Stats error:", err.message);
    return false;
  }
}

// NEW: Get a single order by ID
async function getOrderById(order_id) {
  try {
    const query = `
      SELECT 
        o.order_id, o.order_date, o.order_hash,
        c.customer_id, c.customer_email, c.customer_phone_number,
        ci.customer_first_name, ci.customer_last_name,
        v.vehicle_make, v.vehicle_model, v.vehicle_year, v.vehicle_tag, v.vehicle_mileage, v.vehicle_color,
        i.order_total_price, i.additional_request, i.notes_for_customer,
        s.order_status
      FROM orders o
      JOIN customer_identifier c ON o.customer_id = c.customer_id
      JOIN customer_info ci ON o.customer_id = ci.customer_id
      JOIN customer_vehicle_info v ON o.vehicle_id = v.vehicle_id
      JOIN order_info i ON o.order_id = i.order_id
      JOIN order_status s ON o.order_id = s.order_id
      WHERE o.order_id = ?
    `;
    const rows = await conn.query(query, [order_id]);

    if (rows.length === 0) return null;

    const orderData = rows[0];

    const servicesQuery = `
      SELECT cs.service_name, cs.service_description, os.service_completed
      FROM order_services os
      JOIN common_services cs ON os.service_id = cs.service_id
      WHERE os.order_id = ?
    `;
    const services = await conn.query(servicesQuery, [order_id]);

    orderData.services = services;
    return orderData;
  } catch (err) {
    console.log("Get order error:", err.message);
    return null;
  }
}
// Update an order's status
async function updateOrderStatus(order_id, newStatus) {
  try {
    const query = "UPDATE order_status SET order_status = ? WHERE order_id = ?";
    const result = await conn.query(query, [newStatus, order_id]);
    if (result.affectedRows !== 1) return false;
    return true;
  } catch (err) {
    console.log("Update status error:", err.message);
    return false;
  }
}
module.exports = {
  createOrder,
  getAllOrders,
  getStats,
  getOrderById,
  updateOrderStatus,
};
