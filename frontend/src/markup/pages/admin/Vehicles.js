import React, { useState, useEffect } from "react";
import vehicleService from "../../../services/vehicle.service";
import AddVehicleForm from "../../components/Admin/AddVehicleForm/AddVehicleForm";

function Vehicles() {
  const [customerId, setCustomerId] = useState("1");
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchVehicles = () => {
    if (!customerId) return;
    setLoading(true);
    vehicleService
      .getVehiclesByCustomerId(customerId)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") setVehicles(data.data);
        else setVehicles([]);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchVehicles();
  }, [customerId]); // Re-fetch when customerId changes

  return (
    <div className="auto-container" style={{ padding: "40px 0" }}>
      <h1>Customer Vehicles</h1>

      <div className="search-box" style={{ marginBottom: "20px" }}>
        <label>Enter Customer ID to view vehicles: </label>
        <input
          type="number"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          style={{ padding: "10px", marginLeft: "10px", width: "100px" }}
        />
      </div>

      <AddVehicleForm customerId={customerId} onVehicleAdded={fetchVehicles} />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table
          className="table"
          style={{
            marginTop: "20px",
            background: "#fff",
            width: "100%",
            textAlign: "left",
          }}
        >
          <thead>
            <tr>
              <th style={{ padding: "10px" }}>ID</th>
              <th style={{ padding: "10px" }}>Year</th>
              <th style={{ padding: "10px" }}>Make</th>
              <th style={{ padding: "10px" }}>Model</th>
              <th style={{ padding: "10px" }}>Type</th>
              <th style={{ padding: "10px" }}>Tag</th>
              <th style={{ padding: "10px" }}>Color</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  No vehicles found for this customer.
                </td>
              </tr>
            ) : (
              vehicles.map((v) => (
                <tr
                  key={v.vehicle_id}
                  style={{ borderBottom: "1px solid #eee" }}
                >
                  <td style={{ padding: "10px" }}>{v.vehicle_id}</td>
                  <td style={{ padding: "10px" }}>{v.vehicle_year}</td>
                  <td style={{ padding: "10px" }}>{v.vehicle_make}</td>
                  <td style={{ padding: "10px" }}>{v.vehicle_model}</td>
                  <td style={{ padding: "10px" }}>{v.vehicle_type}</td>
                  <td style={{ padding: "10px" }}>{v.vehicle_tag}</td>
                  <td style={{ padding: "10px" }}>{v.vehicle_color}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Vehicles;
