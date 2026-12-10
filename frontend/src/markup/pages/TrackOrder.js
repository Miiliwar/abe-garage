import React, { useState } from "react";

function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!orderId) return;

    setLoading(true);
    setError("");
    setOrder(null);

    fetch(`${process.env.REACT_APP_API_URL}/api/order/${orderId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setOrder(data.data);
        } else {
          setError("Order not found. Please check your Order ID.");
        }
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to connect to server.");
        setLoading(false);
      });
  };

  return (
    <div
      className="auto-container"
      style={{ padding: "100px 0", minHeight: "60vh" }}
    >
      <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
        <h1
          style={{ fontSize: "36px", fontWeight: "700", marginBottom: "20px" }}
        >
          Track Your Order
        </h1>
        <p style={{ color: "#666", marginBottom: "40px" }}>
          Enter your Order ID below to see the real-time status of your
          vehicle's repairs.
        </p>

        <form
          onSubmit={handleSearch}
          style={{ display: "flex", gap: "10px", marginBottom: "30px" }}
        >
          <input
            type="number"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Enter Order ID (e.g. 1)"
            style={{
              flex: 1,
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "5px",
            }}
          />
          <button
            type="submit"
            className="theme-btn btn-style-one"
            style={{ padding: "0 30px" }}
          >
            <span>Track</span>
          </button>
        </form>

        {loading && <p>Searching...</p>}
        {error && (
          <div className="validation-error" style={{ textAlign: "center" }}>
            {error}
          </div>
        )}

        {order && (
          <div
            style={{
              background: "#fff",
              padding: "30px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              textAlign: "left",
              borderRadius: "8px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #eee",
                paddingBottom: "15px",
                marginBottom: "15px",
              }}
            >
              <h3 style={{ margin: 0 }}>Order #{order.order_id}</h3>
              <span
                style={{
                  background: order.order_status === 1 ? "#f39c12" : "#27ae60",
                  color: "#fff",
                  padding: "5px 15px",
                  borderRadius: "20px",
                  fontSize: "14px",
                }}
              >
                {order.order_status === 1 ? "In Progress" : "Completed"}
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                marginBottom: "20px",
              }}
            >
              <div>
                <h5 style={{ margin: "0 0 5px", fontWeight: "bold" }}>
                  Customer
                </h5>
                <p style={{ margin: 0 }}>
                  {order.customer_first_name} {order.customer_last_name}
                </p>
                <p style={{ margin: 0, color: "#666", fontSize: "14px" }}>
                  {order.customer_phone_number}
                </p>
              </div>
              <div>
                <h5 style={{ margin: "0 0 5px", fontWeight: "bold" }}>
                  Vehicle
                </h5>
                <p style={{ margin: 0 }}>
                  {order.vehicle_year} {order.vehicle_make}{" "}
                  {order.vehicle_model}
                </p>
                <p style={{ margin: 0, color: "#666", fontSize: "14px" }}>
                  Tag: {order.vehicle_tag}
                </p>
              </div>
            </div>

            <div>
              <h5 style={{ margin: "0 0 10px", fontWeight: "bold" }}>
                Requested Services
              </h5>
              {order.services && order.services.length > 0 ? (
                order.services.map((s, i) => (
                  <div
                    key={i}
                    style={{
                      background: "#f8f9fa",
                      padding: "10px 15px",
                      marginBottom: "10px",
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>{s.service_name}</span>
                    <span
                      style={{
                        color: s.service_completed ? "#27ae60" : "#f39c12",
                        fontWeight: "bold",
                      }}
                    >
                      {s.service_completed ? "Done" : "Pending"}
                    </span>
                  </div>
                ))
              ) : (
                <p style={{ color: "#666" }}>No services requested.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TrackOrder;
