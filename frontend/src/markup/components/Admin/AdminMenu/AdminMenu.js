import React from "react";
import { Link } from "react-router-dom";

function AdminMenu() {
  return (
    <div>
      <div className="admin-menu">
        <h2>Admin Menu</h2>
      </div>
      <div className="list-group">
        {/* NEW: Dashboard link */}
        <Link to="/admin" className="list-group-item">
          Dashboard
        </Link>

        <Link to="/admin/customers" className="list-group-item">
          Customers
        </Link>
        <Link to="/admin/vehicles" className="list-group-item">
          Vehicles
        </Link>
        <Link to="/admin/services" className="list-group-item">
          Services
        </Link>
        <Link to="/admin/orders" className="list-group-item">
          Orders
        </Link>
        <Link to="/admin/add-employee" className="list-group-item">
          Add Employee
        </Link>
        <Link
          to="/"
          className="list-group-item"
          style={{ color: "#f44336", marginTop: "20px" }}
        >
          ← Back to Site
        </Link>
      </div>
    </div>
  );
}

export default AdminMenu;
