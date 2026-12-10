import React, { useState, useEffect } from "react";
import orderService from "../../../services/order.service";

function Dashboard() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalVehicles: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService
      .getStats()
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") setStats(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const statCard = (title, value, icon, color) => (
    <div className="col-md-3 col-sm-6" style={{ marginBottom: "30px" }}>
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "8px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          borderLeft: `4px solid ${color}`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h6
              style={{
                color: "#666",
                textTransform: "uppercase",
                fontSize: "12px",
                fontWeight: "600",
                marginBottom: "10px",
              }}
            >
              {title}
            </h6>
            <h2 style={{ margin: 0, fontWeight: "700", color: "#0a1436" }}>
              {loading ? "..." : value}
            </h2>
          </div>
          <i
            className={icon}
            style={{ fontSize: "36px", color: color, opacity: 0.2 }}
          ></i>
        </div>
      </div>
    </div>
  );

  return (
    <div className="auto-container" style={{ padding: "40px 0" }}>
      <h1 style={{ marginBottom: "30px" }}>Admin Dashboard</h1>

      <div className="row clearfix">
        {statCard(
          "Total Customers",
          stats.totalCustomers,
          "fas fa-users",
          "#ee0c0a",
        )}
        {statCard(
          "Total Vehicles",
          stats.totalVehicles,
          "fas fa-car",
          "#0a1436",
        )}
        {statCard(
          "Total Orders",
          stats.totalOrders,
          "fas fa-clipboard-list",
          "#f39c12",
        )}
        {statCard(
          "Total Revenue",
          `$${stats.totalRevenue}`,
          "fas fa-dollar-sign",
          "#27ae60",
        )}
      </div>

      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "8px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          marginTop: "20px",
        }}
      >
        <h4 style={{ marginBottom: "20px" }}>Quick Links</h4>
        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
          <a href="/admin/orders" className="theme-btn btn-style-one">
            <span>Manage Orders</span>
          </a>
          <a
            href="/admin/customers"
            className="theme-btn btn-style-one"
            style={{ background: "#0a1436" }}
          >
            <span>Manage Customers</span>
          </a>
          <a
            href="/admin/vehicles"
            className="theme-btn btn-style-one"
            style={{ background: "#f39c12" }}
          >
            <span>Manage Vehicles</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
