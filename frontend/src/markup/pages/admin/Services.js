import React, { useState, useEffect } from "react";
import serviceService from "../../../services/service.service";

function Services() {
  const [services, setServices] = useState([]);
  const [service_name, setServiceName] = useState("");
  const [service_description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchServices = () => {
    setLoading(true);
    serviceService
      .getAllServices()
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") setServices(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!service_name) return;

    serviceService
      .createService({ service_name, service_description })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setServiceName("");
          setDescription("");
          fetchServices();
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="auto-container" style={{ padding: "40px 0" }}>
      <h1>Common Services</h1>

      <div
        className="external-container"
        style={{
          padding: "30px",
          background: "#fff",
          marginBottom: "30px",
          boxShadow: "0 8px 24px rgba(149, 157, 165, 0.2)",
        }}
      >
        <h3>Add a New Service</h3>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="row clearfix">
            <div className="col-md-6 form-group">
              <input
                type="text"
                value={service_name}
                onChange={(e) => setServiceName(e.target.value)}
                placeholder="Service Name (e.g. Oil Change)"
              />
            </div>
            <div className="col-md-6 form-group">
              <input
                type="text"
                value={service_description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description (optional)"
              />
            </div>
            <div className="col-md-12 form-group">
              <button type="submit" className="theme-btn btn-style-one">
                <span>Add Service</span>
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
              <th style={{ padding: "10px" }}>ID</th>
              <th style={{ padding: "10px" }}>Service Name</th>
              <th style={{ padding: "10px" }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {services.length === 0 ? (
              <tr>
                <td
                  colSpan="3"
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  No services found
                </td>
              </tr>
            ) : (
              services.map((s) => (
                <tr
                  key={s.service_id}
                  style={{ borderBottom: "1px solid #eee" }}
                >
                  <td style={{ padding: "10px" }}>{s.service_id}</td>
                  <td style={{ padding: "10px" }}>{s.service_name}</td>
                  <td style={{ padding: "10px" }}>{s.service_description}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Services;
