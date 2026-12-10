import React from "react";
import { Link } from "react-router-dom";

function Services() {
  return (
    <div>
      {/* Page Title Banner */}
      <section
        className="page-title"
        style={{
          backgroundImage: `url(${require("../../assets/template_assets/images/background/bg-1.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "100px 0",
          position: "relative",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.7)",
            position: "absolute",
            inset: 0,
          }}
        ></div>
        <div
          className="auto-container"
          style={{ position: "relative", zIndex: 1 }}
        >
          <h1 style={{ color: "#fff", fontSize: "48px", fontWeight: "700" }}>
            Our Services
          </h1>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              display: "flex",
              gap: "10px",
              color: "#ccc",
            }}
          >
            <li>
              <Link to="/" style={{ color: "#ee0c0a" }}>
                Home
              </Link>
            </li>
            <li>&gt;</li>
            <li>Services</li>
          </ul>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: "100px 0", background: "#f8f9fa" }}>
        <div className="auto-container">
          <div style={{ marginBottom: "50px" }}>
            <h2
              style={{ fontSize: "36px", fontWeight: "700", color: "#0a1436" }}
            >
              Our Services
            </h2>
            <p style={{ color: "#666" }}>
              Bring to the table win-win survival strategies to ensure proactive
              domination. At the end of the day, going forward.
            </p>
          </div>

          <div className="row clearfix">
            {/* Service 1 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12"
              style={{ marginBottom: "30px" }}
            >
              <div
                style={{
                  background: "#fff",
                  padding: "40px",
                  borderTop: "3px solid #ee0c0a",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
                }}
              >
                <h4
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "15px",
                  }}
                >
                  Performance Upgrade
                </h4>
                <p style={{ color: "#666", marginBottom: "20px" }}>
                  Engine & Exhaust
                </p>
                <Link
                  to="/contact"
                  style={{
                    color: "#ee0c0a",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    fontSize: "13px",
                  }}
                >
                  Read More +
                </Link>
              </div>
            </div>
            {/* Service 2 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12"
              style={{ marginBottom: "30px" }}
            >
              <div
                style={{
                  background: "#fff",
                  padding: "40px",
                  borderTop: "3px solid #ee0c0a",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
                }}
              >
                <h4
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "15px",
                  }}
                >
                  Transmission Services
                </h4>
                <p style={{ color: "#666", marginBottom: "20px" }}>
                  Repair & Installation
                </p>
                <Link
                  to="/contact"
                  style={{
                    color: "#ee0c0a",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    fontSize: "13px",
                  }}
                >
                  Read More +
                </Link>
              </div>
            </div>
            {/* Service 3 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12"
              style={{ marginBottom: "30px" }}
            >
              <div
                style={{
                  background: "#fff",
                  padding: "40px",
                  borderTop: "3px solid #ee0c0a",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
                }}
              >
                <h4
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "15px",
                  }}
                >
                  Break Repair & Service
                </h4>
                <p style={{ color: "#666", marginBottom: "20px" }}>
                  Safety Checks
                </p>
                <Link
                  to="/contact"
                  style={{
                    color: "#ee0c0a",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    fontSize: "13px",
                  }}
                >
                  Read More +
                </Link>
              </div>
            </div>
            {/* Service 4 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12"
              style={{ marginBottom: "30px" }}
            >
              <div
                style={{
                  background: "#fff",
                  padding: "40px",
                  borderTop: "3px solid #ee0c0a",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
                }}
              >
                <h4
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "15px",
                  }}
                >
                  Engine Service & Repair
                </h4>
                <p style={{ color: "#666", marginBottom: "20px" }}>
                  Full Diagnostics
                </p>
                <Link
                  to="/contact"
                  style={{
                    color: "#ee0c0a",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    fontSize: "13px",
                  }}
                >
                  Read More +
                </Link>
              </div>
            </div>
            {/* Service 5 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12"
              style={{ marginBottom: "30px" }}
            >
              <div
                style={{
                  background: "#fff",
                  padding: "40px",
                  borderTop: "3px solid #ee0c0a",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
                }}
              >
                <h4
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "15px",
                  }}
                >
                  Tyre & Wheels
                </h4>
                <p style={{ color: "#666", marginBottom: "20px" }}>
                  Alignment & Balancing
                </p>
                <Link
                  to="/contact"
                  style={{
                    color: "#ee0c0a",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    fontSize: "13px",
                  }}
                >
                  Read More +
                </Link>
              </div>
            </div>
            {/* Service 6 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12"
              style={{ marginBottom: "30px" }}
            >
              <div
                style={{
                  background: "#fff",
                  padding: "40px",
                  borderTop: "3px solid #ee0c0a",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
                }}
              >
                <h4
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "15px",
                  }}
                >
                  Denting & Painting
                </h4>
                <p style={{ color: "#666", marginBottom: "20px" }}>Body Shop</p>
                <Link
                  to="/contact"
                  style={{
                    color: "#ee0c0a",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    fontSize: "13px",
                  }}
                >
                  Read More +
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
