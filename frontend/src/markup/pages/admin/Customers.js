import React, { useState, useEffect } from "react";
import customerService from "../../../services/customer.service";
import AddCustomerForm from "../../components/Admin/AddCustomerForm/AddCustomerForm";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCustomers = () => {
    setLoading(true);
    customerService
      .getAllCustomers()
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") setCustomers(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm) return fetchCustomers();

    customerService
      .searchCustomers(searchTerm)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") setCustomers(data.data);
      });
  };

  const handleDelete = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this customer? This will also delete their vehicles and orders.",
      )
    ) {
      customerService
        .deleteCustomer(id)
        .then((res) => res.json())
        .then((data) => {
          if (data.status === "success") {
            fetchCustomers(); // Refresh the list
          } else {
            alert(
              "Failed to delete customer. They may have orders linked to them.",
            );
          }
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <div className="auto-container" style={{ padding: "40px 0" }}>
      <h1>Customers</h1>

      <AddCustomerForm onCustomerAdded={fetchCustomers} />

      <div className="search-box" style={{ marginTop: "30px" }}>
        <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or phone..."
            style={{ flex: 1, padding: "15px", border: "1px solid #ddd" }}
          />
          <button type="submit" className="theme-btn btn-style-one">
            <span>Search</span>
          </button>
        </form>
      </div>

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
              <th style={{ padding: "10px" }}>Name</th>
              <th style={{ padding: "10px" }}>Email</th>
              <th style={{ padding: "10px" }}>Phone</th>
              <th style={{ padding: "10px" }}>Date Added</th>
              <th style={{ padding: "10px" }}>Actions</th> {/* NEW COLUMN */}
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  No customers found
                </td>
              </tr>
            ) : (
              customers.map((c) => (
                <tr
                  key={c.customer_id}
                  style={{ borderBottom: "1px solid #eee" }}
                >
                  <td style={{ padding: "10px" }}>{c.customer_id}</td>
                  <td style={{ padding: "10px" }}>
                    {c.customer_first_name} {c.customer_last_name}
                  </td>
                  <td style={{ padding: "10px" }}>{c.customer_email}</td>
                  <td style={{ padding: "10px" }}>{c.customer_phone_number}</td>
                  <td style={{ padding: "10px" }}>
                    {c.customer_added_date
                      ? new Date(c.customer_added_date).toLocaleDateString()
                      : "N/A"}
                  </td>

                  {/* NEW: DELETE BUTTON */}
                  <td style={{ padding: "10px" }}>
                    <button
                      onClick={() => handleDelete(c.customer_id)}
                      style={{
                        background: "#e74c3c",
                        color: "#fff",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "13px",
                      }}
                    >
                      <i className="fas fa-trash"></i> Delete
                    </button>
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

export default Customers;
