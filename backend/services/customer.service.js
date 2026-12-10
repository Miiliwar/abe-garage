// Import the query function from the db.config.js file
const conn = require("../config/db.config");

// A function to check if customer exists in the database
async function checkIfCustomerExists(email) {
  const query = "SELECT * FROM customer_identifier WHERE customer_email = ?";
  const rows = await conn.query(query, [email]);
  return rows.length > 0;
}

// A function to create a new customer
async function createCustomer(customer) {
  let createdCustomer = {};
  try {
    // 1. Insert into customer_identifier
    const query1 =
      "INSERT INTO customer_identifier (customer_email, customer_phone_number, customer_hash) VALUES (?, ?, ?)";
    const rows1 = await conn.query(query1, [
      customer.customer_email,
      customer.customer_phone_number,
      customer.customer_email, // Using email as hash placeholder
    ]);

    if (rows1.affectedRows !== 1) {
      return false;
    }

    const customer_id = rows1.insertId;

    // 2. Insert into customer_info
    const query2 =
      "INSERT INTO customer_info (customer_id, customer_first_name, customer_last_name, active_customer_status) VALUES (?, ?, ?, ?)";
    await conn.query(query2, [
      customer_id,
      customer.customer_first_name,
      customer.customer_last_name,
      customer.active_customer_status || 1,
    ]);

    createdCustomer = { customer_id: customer_id };
  } catch (err) {
    console.log("Create customer error:", err.message);
    return false;
  }
  return createdCustomer;
}

// A function to get all customers
async function getAllCustomers() {
  const query = `
    SELECT 
      ci.customer_id,
      ci.customer_email,
      ci.customer_phone_number,
      ci.customer_added_date,
      info.customer_first_name,
      info.customer_last_name,
      info.active_customer_status
    FROM customer_identifier ci
    INNER JOIN customer_info info ON ci.customer_id = info.customer_id
    ORDER BY ci.customer_id DESC
  `;
  const rows = await conn.query(query);
  return rows;
}

// A function to get one customer by ID
async function getCustomerById(customer_id) {
  const query = `
    SELECT 
      ci.customer_id,
      ci.customer_email,
      ci.customer_phone_number,
      ci.customer_added_date,
      info.customer_first_name,
      info.customer_last_name,
      info.active_customer_status
    FROM customer_identifier ci
    INNER JOIN customer_info info ON ci.customer_id = info.customer_id
    WHERE ci.customer_id = ?
  `;
  const rows = await conn.query(query, [customer_id]);
  return rows[0];
}

// A function to update a customer
async function updateCustomer(customer_id, customer) {
  try {
    const query1 =
      "UPDATE customer_identifier SET customer_email = ?, customer_phone_number = ? WHERE customer_id = ?";
    await conn.query(query1, [
      customer.customer_email,
      customer.customer_phone_number,
      customer_id,
    ]);

    const query2 =
      "UPDATE customer_info SET customer_first_name = ?, customer_last_name = ?, active_customer_status = ? WHERE customer_id = ?";
    await conn.query(query2, [
      customer.customer_first_name,
      customer.customer_last_name,
      customer.active_customer_status,
      customer_id,
    ]);
    return true;
  } catch (err) {
    console.log("Update customer error:", err.message);
    return false;
  }
}

// A function to search customers by name or email
async function searchCustomers(searchTerm) {
  const query = `
    SELECT 
      ci.customer_id,
      ci.customer_email,
      ci.customer_phone_number,
      info.customer_first_name,
      info.customer_last_name
    FROM customer_identifier ci
    INNER JOIN customer_info info ON ci.customer_id = info.customer_id
    WHERE 
      ci.customer_email LIKE ? OR 
      info.customer_first_name LIKE ? OR 
      info.customer_last_name LIKE ? OR
      ci.customer_phone_number LIKE ?
    LIMIT 50
  `;
  const like = `%${searchTerm}%`;
  const rows = await conn.query(query, [like, like, like, like]);
  return rows;
}

// NEW: Delete a customer
async function deleteCustomer(customer_id) {
  try {
    // 1. Delete from customer_info
    await conn.query("DELETE FROM customer_info WHERE customer_id = ?", [
      customer_id,
    ]);
    // 2. Delete from customer_identifier
    const result = await conn.query(
      "DELETE FROM customer_identifier WHERE customer_id = ?",
      [customer_id],
    );
    return result.affectedRows > 0;
  } catch (err) {
    console.log("Delete customer error:", err.message);
    return false;
  }
}

module.exports = {
  checkIfCustomerExists,
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  searchCustomers,
  deleteCustomer,
};
