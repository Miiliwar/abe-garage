const api_url = process.env.REACT_APP_API_URL;

// Create a new customer
const createCustomer = async (formData) => {
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  };
  const response = await fetch(`${api_url}/api/customer`, requestOptions);
  return response;
};

// Get all customers
const getAllCustomers = async () => {
  const response = await fetch(`${api_url}/api/customer`);
  return response;
};

// Search customers
const searchCustomers = async (searchTerm) => {
  const response = await fetch(
    `${api_url}/api/customer/search?q=${searchTerm}`,
  );
  return response;
};

// NEW: Delete a customer
const deleteCustomer = async (id) => {
  const response = await fetch(`${api_url}/api/customer/${id}`, {
    method: "DELETE",
  });
  return response;
};

const customerService = {
  createCustomer,
  getAllCustomers,
  searchCustomers,
  deleteCustomer, 
};

export default customerService;
