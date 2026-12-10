import React, { useState } from "react";
import vehicleService from "../../../../services/vehicle.service";

function AddVehicleForm({ customerId, onVehicleAdded }) {
  const [vehicle_year, setYear] = useState("");
  const [vehicle_make, setMake] = useState("");
  const [vehicle_model, setModel] = useState("");
  const [vehicle_type, setType] = useState("Sedan");
  const [vehicle_mileage, setMileage] = useState("");
  const [vehicle_tag, setTag] = useState("");
  const [vehicle_serial, setSerial] = useState("");
  const [vehicle_color, setColor] = useState("");

  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError("");
    setSuccess(false);

    if (!vehicle_year || !vehicle_make || !vehicle_model) {
      setServerError("Year, make, and model are required");
      return;
    }

    const formData = {
      customer_id: customerId,
      vehicle_year,
      vehicle_make,
      vehicle_model,
      vehicle_type,
      vehicle_mileage: vehicle_mileage || 0,
      vehicle_tag,
      vehicle_serial,
      vehicle_color,
    };

    vehicleService
      .createVehicle(formData)
      .then((response) => response.json())
      .then((data) => {
        if (data.error) {
          setServerError(data.error);
        } else {
          setSuccess(true);
          // Clear form
          setYear("");
          setMake("");
          setModel("");
          setMileage("");
          setTag("");
          setSerial("");
          setColor("");
          if (onVehicleAdded) onVehicleAdded();
        }
      })
      .catch((err) => {
        console.log(err);
        setServerError("Failed to connect to server");
      });
  };

  return (
    <div
      className="external-container"
      style={{ padding: "20px", background: "#f8f8f8", marginBottom: "20px" }}
    >
      <h3>Add Vehicle for Customer #{customerId}</h3>
      {serverError && <div className="validation-error">{serverError}</div>}
      {success && (
        <div style={{ color: "green", marginBottom: "10px" }}>
          Vehicle added successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="row clearfix">
          <div className="col-md-3 form-group">
            <input
              type="number"
              value={vehicle_year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="Year"
            />
          </div>
          <div className="col-md-3 form-group">
            <input
              type="text"
              value={vehicle_make}
              onChange={(e) => setMake(e.target.value)}
              placeholder="Make (e.g. Toyota)"
            />
          </div>
          <div className="col-md-3 form-group">
            <input
              type="text"
              value={vehicle_model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="Model (e.g. Corolla)"
            />
          </div>
          <div className="col-md-3 form-group">
            <select
              value={vehicle_type}
              onChange={(e) => setType(e.target.value)}
              className="custom-select-box"
            >
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Truck">Truck</option>
              <option value="Coupe">Coupe</option>
              <option value="Van">Van</option>
            </select>
          </div>
          <div className="col-md-4 form-group">
            <input
              type="number"
              value={vehicle_mileage}
              onChange={(e) => setMileage(e.target.value)}
              placeholder="Mileage"
            />
          </div>
          <div className="col-md-4 form-group">
            <input
              type="text"
              value={vehicle_tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="License Tag"
            />
          </div>
          <div className="col-md-4 form-group">
            <input
              type="text"
              value={vehicle_color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="Color"
            />
          </div>
          <div className="col-md-12 form-group">
            <input
              type="text"
              value={vehicle_serial}
              onChange={(e) => setSerial(e.target.value)}
              placeholder="VIN / Serial Number"
            />
          </div>
          <div className="col-md-12 form-group">
            <button type="submit" className="theme-btn btn-style-one">
              <span>Add Vehicle</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddVehicleForm;
