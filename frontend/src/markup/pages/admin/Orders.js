import React, { useState, useEffect } from "react";
import orderService from "../../../services/order.service";
import customerService from "../../../services/customer.service";
import vehicleService from "../../../services/vehicle.service";
import serviceService from "../../../services/service.service"; // <-- NEW

function Orders() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [allServices, setAllServices] = useState([]); // <-- NEW

  const [loading, setLoading] = useState(true);

  // Form State
  const [customerId, setCustomerId] = useState("");
  const [vehicleId, setVehicleId] = useState("");
  const [price, setPrice] = useState("");
  const [request, setRequest] = useState("");
  const [selectedServices, setSelectedServices] = useState([]); // <-- NEW
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // 1. Fetch Orders, Customers, and Services on load
  const fetchData = () => {
    setLoading(true);

    // Fetch Orders
    orderService
      .getAllOrders()
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") setOrders(data.data);
      });

    // Fetch Customers
    customerService
      .getAllCustomers()
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") setCustomers(data.data);
      });

    // Fetch Services
    serviceService
      .getAllServices()
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") setAllServices(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 2. When a Customer is selected, fetch their vehicles
  useEffect(() => {
    if (customerId) {
      vehicleService
        .getVehiclesByCustomerId(customerId)
        .then((res) => res.json())
        .then((data) => {
          if (data.status === "success") {
            setVehicles(data.data);
            setVehicleId("");
          }
        });
    } else {
      setVehicles([]);
    }
  }, [customerId]);

  // 3. Handle checking/unchecking services
  const handleServiceToggle = (serviceId) => {
    if (selectedServices.includes(serviceId)) {
      setSelectedServices(selectedServices.filter((id) => id !== serviceId));
    } else {
      setSelectedServices([...selectedServices, serviceId]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!customerId || !vehicleId) {
      setError("Please select a customer and a vehicle");
      return;
    }

    const formData = {
      employee_id: 1,
      customer_id: parseInt(customerId),
      vehicle_id: parseInt(vehicleId),
      order_total_price: parseInt(price) || 0,
      additional_request: request,
      services: selectedServices, // <-- PASS SELECTED SERVICES
    };

    orderService
      .createOrder(formData)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setSuccess(true);
          setCustomerId("");
          setVehicleId("");
          setPrice("");
          setRequest("");
          setSelectedServices([]); // Reset checkboxes
          fetchData();
        }
      })
      .catch((err) => {
        console.log(err);
        setError("Failed to connect");
      });
  };

  return (
    <div className="auto-container" style={{ padding: "40px 0" }}>
      <h1>Orders</h1>

      <div
        className="external-container"
        style={{
          padding: "30px",
          background: "#fff",
          marginBottom: "30px",
          boxShadow: "0 8px 24px rgba(149, 157, 165, 0.2)",
        }}
      >
        <h3>Create a New Order</h3>
        {error && <div className="validation-error">{error}</div>}
        {success && (
          <div style={{ color: "green", marginBottom: "10px" }}>
            Order created successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="row clearfix">
            {/* CUSTOMER DROPDOWN */}
            <div className="col-md-6 form-group">
              <select
                className="custom-select-box"
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
              >
                <option value="">-- Select a Customer --</option>
                {customers.map((c) => (
                  <option key={c.customer_id} value={c.customer_id}>
                    {c.customer_first_name} {c.customer_last_name} (ID:{" "}
                    {c.customer_id})
                  </option>
                ))}
              </select>
            </div>

            {/* VEHICLE DROPDOWN */}
            <div className="col-md-6 form-group">
              <select
                className="custom-select-box"
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                disabled={!customerId}
              >
                <option value="">-- Select a Vehicle --</option>
                {vehicles.map((v) => (
                  <option key={v.vehicle_id} value={v.vehicle_id}>
                    {v.vehicle_year} {v.vehicle_make} {v.vehicle_model} (Tag:{" "}
                    {v.vehicle_tag})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 form-group">
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Estimated Price ($)"
              />
            </div>
            <div className="col-md-6 form-group">
              <input
                type="text"
                value={request}
                onChange={(e) => setRequest(e.target.value)}
                placeholder="Additional Requests"
              />
            </div>

            {/* NEW: Services Checkboxes */}
            <div className="col-md-12 form-group">
              <h5 style={{ marginBottom: "15px", fontWeight: "bold" }}>
                Select Services
              </h5>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                {allServices.map((s) => (
                  <label
                    key={s.service_id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      cursor: "pointer",
                      fontSize: "16px",
                      background: "#f8f9fa",
                      padding: "10px 20px",
                      borderRadius: "5px",
                      border: selectedServices.includes(s.service_id)
                        ? "1px solid #ee0c0a"
                        : "1px solid #ddd",
                    }}
                  >
                    <input
                      type="checkbox"
                      style={{ width: "20px", height: "20px" }}
                      checked={selectedServices.includes(s.service_id)}
                      onChange={() => handleServiceToggle(s.service_id)}
                    />
                    {s.service_name}
                  </label>
                ))}
              </div>
            </div>

            <div className="col-md-12 form-group">
              <button type="submit" className="theme-btn btn-style-one">
                <span>Create Order</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table
          className="table"
          style={{ background: "#fff", width: "100%", textAlign: "left" }}
        >
          <thead>
            <tr>
              <th style={{ padding: "10px" }}>Order ID</th>
              <th style={{ padding: "10px" }}>Customer</th>
              <th style={{ padding: "10px" }}>Vehicle</th>
              <th style={{ padding: "10px" }}>Status</th>
              <th style={{ padding: "10px" }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.order_id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px" }}>{o.order_id}</td>
                  <td style={{ padding: "10px" }}>
                    {o.customer_first_name} {o.customer_last_name}
                  </td>
                  <td style={{ padding: "10px" }}>
                    {o.vehicle_year} {o.vehicle_make} {o.vehicle_model}
                  </td>
                  <td style={{ padding: "10px" }}>
                    <span
                      style={{
                        background:
                          o.current_status === 1 ? "#f39c12" : "#27ae60",
                        color: "#fff",
                        padding: "3px 10px",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    >
                      {o.current_status === 1 ? "Pending" : "Completed"}
                    </span>
                  </td>
                  <td style={{ padding: "10px" }}>
                    {new Date(o.order_date).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Orders;
