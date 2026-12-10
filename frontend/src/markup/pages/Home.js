import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page-wrapper">
      {/* 1. Main Slider / Hero Section */}
      <section className="main-slider">
        <div className="swiper-container">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div
                className="bg-image"
                style={{
                  backgroundImage: `url(${require("../../assets/template_assets/images/main-slider/image-1.jpg")})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  minHeight: "600px",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <div
                  className="auto-container"
                  style={{ position: "relative", zIndex: 1 }}
                >
                  <div
                    className="content"
                    style={{ maxWidth: "600px", color: "#fff" }}
                  >
                    <span
                      style={{
                        fontSize: "20px",
                        fontWeight: "500",
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                      }}
                    >
                      Working since 1992
                    </span>
                    <h2
                      style={{
                        fontSize: "60px",
                        fontWeight: "700",
                        lineHeight: "1.2",
                        margin: "20px 0",
                      }}
                    >
                      Tuneup Your Car to Next Level
                    </h2>
                    <div className="btn-box" style={{ marginTop: "30px" }}>
                      <Link to="/about" className="theme-btn btn-style-one">
                        <span>Watch Intro Video</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Welcome Section */}
      <section className="welcome-section" style={{ padding: "100px 0" }}>
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12">
              <div className="images" style={{ display: "flex", gap: "15px" }}>
                <div className="image" style={{ flex: 1 }}>
                  <img
                    src={require("../../assets/template_assets/images/resource/image-1.jpg")}
                    alt="Garage 1"
                    style={{ width: "100%", borderRadius: "5px" }}
                  />
                </div>
                <div className="image" style={{ flex: 1, marginTop: "30px" }}>
                  <img
                    src={require("../../assets/template_assets/images/resource/image-2.jpg")}
                    alt="Garage 2"
                    style={{ width: "100%", borderRadius: "5px" }}
                  />
                </div>
              </div>
              <div
                className="experience-box"
                style={{
                  background: "#ee0c0a",
                  color: "#fff",
                  padding: "20px",
                  display: "inline-block",
                  marginTop: "-20px",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <h3 style={{ color: "#fff", margin: 0, fontSize: "36px" }}>
                  24
                </h3>
                <span style={{ fontSize: "14px", textTransform: "uppercase" }}>
                  Years Experience
                </span>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="content-box" style={{ paddingLeft: "30px" }}>
                <div className="sec-title">
                  <span className="sub-title">Welcome to Our Workshop</span>
                  <h2
                    style={{
                      fontSize: "36px",
                      fontWeight: "700",
                      margin: "10px 0 20px",
                    }}
                  >
                    We have 24 years experience
                  </h2>
                </div>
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
                  heading towards a streamlined cloud solution.
                </p>
                <p
                  style={{
                    color: "#666",
                    lineHeight: "1.8",
                    marginBottom: "30px",
                  }}
                >
                  Capitalize on low hanging fruit to identify a ballpark value
                  added activity to beta test. Override the digital divide with
                  additional clickthroughs.
                </p>
                <Link to="/about" className="theme-btn btn-style-one">
                  <span>About Us</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Grid */}
      <section
        className="services-section"
        style={{ padding: "100px 0", backgroundColor: "#f4f5f7" }}
      >
        <div className="auto-container">
          <div className="sec-title" style={{ marginBottom: "50px" }}>
            <span className="sub-title">What We Do</span>
            <h2 style={{ fontSize: "36px", fontWeight: "700" }}>
              Our Services
            </h2>
          </div>
          <div className="row clearfix">
            {/* Service Card 1 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12 service-block"
              style={{ marginBottom: "30px" }}
            >
              <div
                className="inner-box"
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
                  to="/services"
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
            {/* Service Card 2 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12 service-block"
              style={{ marginBottom: "30px" }}
            >
              <div
                className="inner-box"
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
                  to="/services"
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
            {/* Service Card 3 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12 service-block"
              style={{ marginBottom: "30px" }}
            >
              <div
                className="inner-box"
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
                  to="/services"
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
            {/* Service Card 4 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12 service-block"
              style={{ marginBottom: "30px" }}
            >
              <div
                className="inner-box"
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
                  to="/services"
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
            {/* Service Card 5 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12 service-block"
              style={{ marginBottom: "30px" }}
            >
              <div
                className="inner-box"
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
                  to="/services"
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
            {/* Service Card 6 */}
            <div
              className="col-lg-4 col-md-6 col-sm-12 service-block"
              style={{ marginBottom: "30px" }}
            >
              <div
                className="inner-box"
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
                  to="/services"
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

      {/* 4. Red Banner (Quality Service) */}
      <section
        className="quality-section"
        style={{ display: "flex", flexWrap: "wrap" }}
      >
        <div
          className="left-col"
          style={{
            flex: 1,
            background: "#ee0c0a",
            padding: "100px 5%",
            color: "#fff",
            minWidth: "300px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div>
            <h2
              style={{
                color: "#fff",
                fontSize: "40px",
                fontWeight: "700",
                marginBottom: "20px",
              }}
            >
              Quality Service And Customer Satisfaction !!
            </h2>
            <p style={{ color: "rgba(255,255,255,0.9)", lineHeight: "1.8" }}>
              We utilize the most recent symptomatic gear to ensure your vehicle
              is fixed appropriately. We have a group of Professional Auto
              Service.
            </p>
          </div>
        </div>
        <div
          className="right-col"
          style={{
            flex: 1,
            minWidth: "300px",
            background: `url(${require("../../assets/template_assets/images/background/bg-1.jpg")})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "400px",
          }}
        ></div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="why-choose-section" style={{ padding: "100px 0" }}>
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12">
              <div className="sec-title">
                <span className="sub-title">Why Choose Us</span>
                <h2
                  style={{
                    fontSize: "36px",
                    fontWeight: "700",
                    marginBottom: "30px",
                  }}
                >
                  Bring to the table win-win survival strategies
                </h2>
              </div>
              <ul
                className="list-style-one"
                style={{ listStyle: "none", padding: 0 }}
              >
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
              <div className="sec-title">
                <span className="sub-title">Additional Services</span>
                <h2
                  style={{
                    fontSize: "36px",
                    fontWeight: "700",
                    marginBottom: "30px",
                  }}
                >
                  We provide full repair services
                </h2>
              </div>
              <ul
                className="list-style-two"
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
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call to Action Banner */}
      <section
        className="call-to-action"
        style={{ padding: "60px 0", background: "#0a1436" }}
      >
        <div className="auto-container">
          <div
            className="inner-box"
            style={{
              background: "#ee0c0a",
              padding: "40px 50px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              borderRadius: "5px",
            }}
          >
            <div className="text">
              <h3
                style={{ color: "#fff", fontSize: "28px", margin: "0 0 5px" }}
              >
                Schedule Your Appointment Today
              </h3>
              <p style={{ color: "#fff", margin: 0, opacity: 0.9 }}>
                Your Automotive Repair & Maintenance Service Specialist
              </p>
            </div>
            <div
              className="contact"
              style={{ display: "flex", alignItems: "center", gap: "30px" }}
            >
              <h2
                style={{
                  color: "#fff",
                  fontSize: "36px",
                  margin: 0,
                  fontWeight: "700",
                }}
              >
                1800.456.7890
              </h2>
              <Link
                to="/contact"
                className="theme-btn"
                style={{
                  background: "#fff",
                  color: "#ee0c0a",
                  padding: "15px 30px",
                  fontWeight: "600",
                  borderRadius: "3px",
                  textDecoration: "none",
                }}
              >
                CONTACT US →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
