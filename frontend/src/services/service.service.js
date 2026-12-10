const api_url = process.env.REACT_APP_API_URL;

// Get all services
const getAllServices = async () => {
  const response = await fetch(`${api_url}/api/service`);
  return response;
};

// Create a new service
const createService = async (formData) => {
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  };
  const response = await fetch(`${api_url}/api/service`, requestOptions);
  return response;
};

const serviceService = {
  getAllServices,
  createService,
};

export default serviceService;
