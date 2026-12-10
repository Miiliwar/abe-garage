const api_url = process.env.REACT_APP_API_URL;

const createOrder = async (formData) => {
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  };
  const response = await fetch(`${api_url}/api/order`, requestOptions);
  return response;
};

const getAllOrders = async () => {
  const response = await fetch(`${api_url}/api/order`);
  return response;
};

// Get dashboard stats
const getStats = async () => {
  const response = await fetch(`${api_url}/api/order/stats`);
  return response;
};

// NEW: Get a single order by ID
const getOrderById = async (id) => {
  const response = await fetch(`${api_url}/api/order/${id}`);
  return response;
};

const orderService = {
  createOrder,
  getAllOrders,
  getStats,
  getOrderById,
};

export default orderService;
