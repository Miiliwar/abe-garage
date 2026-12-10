import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div>
      {/* Page Title Banner */}
      <section
        className="page-title"
        style={{
          backgroundImage: `url(${require("../../assets/template_assets/images/background/bg-2.jpg")})`,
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
            About Us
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
            <li>About Us</li>
          </ul>
        </div>
      </section>

      {/* Intro Section */}
      <section style={{ padding: "100px 0" }}>
        <div className="auto-container">
          <div
            className="row clearfix"
            style={{ display: "flex", alignItems: "center" }}
          >
            <div className="col-lg-6 col-md-12">
              <h2
                style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  marginBottom: "20px",
                  color: "#0a1436",
                }}
              >
                We are highly skilled mechanics for your car repair
              </h2>
              <p
                style={{
                  color: "#666",
                  lineHeight: "1.8",
                  marginBottom: "20px",
                }}
              >
                Bring to the table win-win survival strategies to ensure
                proactive domination. At the end of the day, going forward, a
                new normal that has evolved from generation X is on the runway
                heading towards a streamlined cloud solution. User generated
                content in real-time will have multiple touchpoints for
                offshoring.
              </p>
              <p style={{ color: "#666", lineHeight: "1.8" }}>
                Capitalize on low hanging fruit to identify a ballpark value
                added activity to beta test. Override the digital divide with
                additional clickthroughs from DevOps. Nanotechnology immersion
                along the information highway will close the loop on focusing.
              </p>
            </div>
            <div className="col-lg-6 col-md-12">
              <img
                src={require("../../assets/template_assets/images/resource/service-1.jpg")}
                alt="Tires"
                style={{ width: "100%", borderRadius: "5px" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section
        className="welcome-section"
        style={{ padding: "100px 0", background: "#f8f9fa" }}
      >
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12">
              <div className="images" style={{ display: "flex", gap: "15px" }}>
                <div className="image" style={{ flex: 1 }}>
                  <img
                    src={require("../../assets/template_assets/images/resource/image-1.jpg")}
                    alt="Garage 1"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="image" style={{ flex: 1, marginTop: "30px" }}>
                  <img
                    src={require("../../assets/template_assets/images/resource/image-2.jpg")}
                    alt="Garage 2"
                    style={{ width: "100%" }}
                  />
                </div>
              </div>
              <div
                className="experience-box"
                style={{
                  background: "#fff",
                  color: "#0a1436",
                  padding: "30px",
                  display: "inline-block",
                  marginTop: "-40px",
                  position: "relative",
                  zIndex: 1,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  textAlign: "center",
                }}
              >
                <h3
                  style={{
                    color: "#ee0c0a",
                    margin: 0,
                    fontSize: "48px",
                    fontWeight: "bold",
                  }}
                >
                  24
                </h3>
                <span
                  style={{
                    fontSize: "12px",
                    textTransform: "uppercase",
                    fontWeight: "600",
                  }}
                >
                  Years Experience
                </span>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="content-box" style={{ paddingLeft: "30px" }}>
                <span
                  className="sub-title"
                  style={{
                    color: "#ee0c0a",
                    textTransform: "uppercase",
                    fontWeight: "600",
                    letterSpacing: "2px",
                  }}
                >
                  Welcome to Our Workshop
                </span>
                <h2
                  style={{
                    fontSize: "36px",
                    fontWeight: "700",
                    margin: "15px 0 25px",
                    color: "#0a1436",
                  }}
                >
                  We have 24 years experience
                </h2>
                <p
                  style={{
                    color: "#666",
                    lineHeight: "1.8",
                    marginBottom: "30px",
                  }}
                >
                  Bring to the table win-win survival strategies to ensure
                  proactive domination. At the end of the day, going forward, a
                  new normal that has evolved from generation X is on the runway
                  heading towards a streamlined cloud solution.
                </p>
                <Link to="/contact" className="theme-btn btn-style-one">
                  <span>About Us &rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us & Additional Services (Shared with Home) */}
      <section className="why-choose-section" style={{ padding: "100px 0" }}>
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12">
              <h2
                style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  marginBottom: "30px",
                  color: "#0a1436",
                }}
              >
                Why Choose Us
              </h2>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "20px",
                    fontSize: "18px",
                    fontWeight: "600",
                  }}
                >
                  <i
                    className="flaticon-mechanic"
                    style={{
                      color: "#ee0c0a",
                      marginRight: "15px",
                      fontSize: "30px",
                    }}
                  ></i>{" "}
                  Certified Expert Mechanics
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "20px",
                    fontSize: "18px",
                    fontWeight: "600",
                  }}
                >
                  <i
                    className="flaticon-wrench"
                    style={{
                      color: "#ee0c0a",
                      marginRight: "15px",
                      fontSize: "30px",
                    }}
                  ></i>{" "}
                  Fast And Quality Service
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "20px",
                    fontSize: "18px",
                    fontWeight: "600",
                  }}
                >
                  <i
                    className="flaticon-price"
                    style={{
                      color: "#ee0c0a",
                      marginRight: "15px",
                      fontSize: "30px",
                    }}
                  ></i>{" "}
                  Best Prices in Town
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "20px",
                    fontSize: "18px",
                    fontWeight: "600",
                  }}
                >
                  <i
                    className="flaticon-award"
                    style={{
                      color: "#ee0c0a",
                      marginRight: "15px",
                      fontSize: "30px",
                    }}
                  ></i>{" "}
                  Awarded Workshop
                </li>
              </ul>
            </div>
            <div className="col-lg-6 col-md-12">
              <h2
                style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  marginBottom: "30px",
                  color: "#0a1436",
                }}
              >
                Additional Services
              </h2>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  lineHeight: "2.5",
                  color: "#555",
                }}
              >
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  General Auto Repair & Maintenance
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  Transmission Repair & Replacement
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  Tire Repair and Replacement
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  State Emissions Inspection
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  Break Job / Break Services
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  Electrical Diagnostics
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  Fuel System Repairs
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  Starting and Charging Repair
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  Steering and Suspension Work
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  Emission Repair Facility
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  Wheel Alignment
                </li>
                <li>
                  <i
                    className="fas fa-check"
                    style={{ color: "#ee0c0a", marginRight: "10px" }}
                  ></i>{" "}
                  Computer Diagnostic Testing
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leader Section (Dark) */}
      <section
        style={{
          backgroundImage: `url(${require("../../assets/template_assets/images/background/bg-4.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "100px 0",
          position: "relative",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(10,20,54,0.8)",
            position: "absolute",
            inset: 0,
          }}
        ></div>
        <div
          className="auto-container"
          style={{ position: "relative", zIndex: 1 }}
        >
          <span style={{ color: "#fff", fontSize: "18px", fontWeight: "500" }}>
            Working since 1992
          </span>
          <h2
            style={{
              color: "#fff",
              fontSize: "48px",
              fontWeight: "700",
              margin: "20px 0",
            }}
          >
            We are leader
            <br />
            in Car Mechanical Work
          </h2>
          <button
            style={{
              background: "transparent",
              border: "none",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              gap: "15px",
              padding: 0,
              marginTop: "30px",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                background: "#ee0c0a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <i
                className="fas fa-play"
                style={{ color: "#fff", fontSize: "20px", marginLeft: "5px" }}
              ></i>
            </div>
            <span
              style={{ fontSize: "14px", fontWeight: "600", textAlign: "left" }}
            >
              WATCH INTRO VIDEO
              <br />
              <small style={{ color: "#ccc", fontWeight: "400" }}>
                ABOUT US
              </small>
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}

export default About;
