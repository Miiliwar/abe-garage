import React from "react";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <div>
      {/* Page Title Banner */}
      <section
        className="page-title"
        style={{
          backgroundImage: `url(${require("../../assets/template_assets/images/background/bg-3.jpg")})`,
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
            Contact Us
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
            <li>Contact Us</li>
          </ul>
        </div>
      </section>

      {/* Map & Address Section */}
      <section style={{ padding: "100px 0" }}>
        <div className="auto-container">
          <div
            className="row clearfix"
            style={{ display: "flex", gap: "40px" }}
          >
            {/* Map (Using an iframe placeholder for Google Maps) */}
            <div className="col-lg-7 col-md-12">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3102.047505354167!2d-77.02677468465217!3d38.99170214944481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7c9e231760803%3A0x4e1567c08c10bcb4!2s2401%20University%20Blvd%20W%2C%20Silver%20Spring%2C%20MD%2020902!5e0!3m2!1sen!2sus!4v1626184471307!5m2!1sen!2sus"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Google Maps Location"
              ></iframe>
            </div>

            {/* Address Info */}
            <div className="col-lg-5 col-md-12">
              <h2
                style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  marginBottom: "30px",
                  color: "#0a1436",
                }}
              >
                Our Address
              </h2>
              <p
                style={{
                  color: "#666",
                  lineHeight: "1.8",
                  marginBottom: "40px",
                }}
              >
                Completely synergize resource taxing relationships via premier
                niche markets. Professionally cultivate one-to-one customer
                service.
              </p>

              <div
                style={{
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                }}
              >
                <i
                  className="fas fa-map-marker-alt"
                  style={{ color: "#ee0c0a", fontSize: "24px" }}
                ></i>
                <div>
                  <h5 style={{ margin: 0, fontWeight: "700" }}>Address:</h5>
                  <p style={{ margin: 0, color: "#666" }}>
                    54B, Tailstoi Town 5238 MT, La city, IA 5224
                  </p>
                </div>
              </div>

              <div
                style={{
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                }}
              >
                <i
                  className="fas fa-envelope"
                  style={{ color: "#ee0c0a", fontSize: "24px" }}
                ></i>
                <div>
                  <h5 style={{ margin: 0, fontWeight: "700" }}>Email:</h5>
                  <p style={{ margin: 0, color: "#666" }}>
                    contact@buildtruck.com
                  </p>
                </div>
              </div>

              <div
                style={{
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                }}
              >
                <i
                  className="fas fa-phone-alt"
                  style={{ color: "#ee0c0a", fontSize: "24px" }}
                ></i>
                <div>
                  <h5 style={{ margin: 0, fontWeight: "700" }}>Phone:</h5>
                  <p style={{ margin: 0, color: "#666" }}>
                    1800 456 7890 / 1254 897 3654
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
