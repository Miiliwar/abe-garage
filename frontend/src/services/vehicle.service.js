const api_url = process.env.REACT_APP_API_URL;

// Add a new vehicle
const createVehicle = async (formData) => {
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  };
  const response = await fetch(`${api_url}/api/vehicle`, requestOptions);
  return response;
};

// Get all vehicles for a specific customer
const getVehiclesByCustomerId = async (customer_id) => {
  const response = await fetch(
    `${api_url}/api/vehicle/customer/${customer_id}`,
  );
  return response;
};

const vehicleService = {
  createVehicle,
  getVehiclesByCustomerId,
};

export default vehicleService;
