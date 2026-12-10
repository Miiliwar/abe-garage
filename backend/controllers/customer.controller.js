const customerService = require("../services/customer.service");

// Create a new customer
async function createCustomer(req, res) {
  try {
    const exists = await customerService.checkIfCustomerExists(
      req.body.customer_email,
    );
    if (exists) {
      return res
        .status(400)
        .json({ error: "Customer with this email already exists" });
    }

    const customer = await customerService.createCustomer(req.body);
    if (!customer) {
      return res.status(400).json({ error: "Failed to create customer" });
    }
    res.status(200).json({ status: "success", data: customer });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

// Get all customers
async function getAllCustomers(req, res) {
  try {
    const customers = await customerService.getAllCustomers();
    res.status(200).json({ status: "success", data: customers });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

// Get one customer by ID
async function getCustomerById(req, res) {
  try {
    const customer = await customerService.getCustomerById(req.params.id);
    if (!customer) {
      return res.status(404).json({ error: "Customer not found" });
    }
    res.status(200).json({ status: "success", data: customer });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

// Update a customer
async function updateCustomer(req, res) {
  try {
    const updated = await customerService.updateCustomer(
      req.params.id,
      req.body,
    );
    if (!updated) {
      return res.status(400).json({ error: "Failed to update customer" });
    }
    res.status(200).json({ status: "success", message: "Customer updated" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

// Search customers
async function searchCustomers(req, res) {
  try {
    const term = req.query.q || "";
    const customers = await customerService.searchCustomers(term);
    res.status(200).json({ status: "success", data: customers });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

// Delete a customer (NEW)
async function deleteCustomer(req, res) {
  try {
    console.log("Attempting to delete customer ID:", req.params.id);
    const deleted = await customerService.deleteCustomer(req.params.id);

    if (!deleted) {
      return res
        .status(400)
        .json({
          error:
            "Failed to delete customer. It might be linked to orders or vehicles.",
        });
    }

    res.status(200).json({ status: "success", message: "Customer deleted" });
  } catch (err) {
    console.log("Delete customer error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

module.exports = {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  searchCustomers,
  deleteCustomer, // <-- ADDED
};
