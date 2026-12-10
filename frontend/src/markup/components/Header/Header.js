import React from "react";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/logo.png";
import { useAuth } from "../../../Contexts/AuthContext";

function Header() {
  const { isLogged, setIsLogged, employee } = useAuth();

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("employee");
    setIsLogged(false);
    window.location.href = "/"; // Redirect to home after logout
  };

  return (
    <div>
      <header className="main-header header-style-one">
        {/* TOP BAR */}
        <div className="header-top">
          <div className="auto-container">
            <div className="inner-container">
              <div className="left-column">
                <div className="text">
                  Driving Excellence, One Repair at a Time
                </div>
                <div className="office-hour">
                  Monday - Saturday 7:00AM - 6:00PM
                </div>
              </div>
              <div className="right-column">
                {isLogged ? (
                  <div
                    className="phone-number"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                    }}
                  >
                    <strong style={{ color: "#ee0c0a" }}>
                      Welcome back, {employee?.employee_first_name || "Admin"}
                    </strong>
                    <button
                      onClick={handleLogout}
                      className="theme-btn"
                      style={{
                        background: "#ee0c0a",
                        color: "#fff",
                        padding: "5px 15px",
                        border: "none",
                        fontSize: "14px",
                        cursor: "pointer",
                        borderRadius: "3px",
                      }}
                    >
                      Log Out
                    </button>
                  </div>
                ) : (
                  <div className="phone-number">
                    Schedule Your Appontment Today :{" "}
                    <strong>1800 456 7890</strong>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* MAIN NAVIGATION BAR */}
        <div className="header-upper">
          <div className="auto-container">
            <div className="inner-container">
              <div className="logo-box">
                <div className="logo">
                  <Link to="/">
                    <img src={logo} alt="Abe Garage" />
                  </Link>
                </div>
              </div>
              <div className="right-column">
                <div className="nav-outer">
                  <nav className="main-menu navbar-expand-md navbar-light">
                    <div
                      className="collapse navbar-collapse show clearfix"
                      id="navbarSupportedContent"
                    >
                      <ul className="navigation">
                        <li>
                          <Link to="/">Home</Link>
                        </li>
                        <li>
                          <Link to="/about">About Us</Link>
                        </li>
                        <li>
                          <Link to="/services">Services</Link>
                        </li>
                        <li>
                          <Link to="/contact">Contact Us</Link>
                        </li>

                        {/* NEW: Track Order Link */}
                        <li>
                          <Link to="/track">Track Order</Link>
                        </li>

                        {/* Show Admin Dashboard link if logged in */}
                        {isLogged && (
                          <li>
                            <Link
                              to="/admin"
                              style={{ color: "#ee0c0a", fontWeight: "bold" }}
                            >
                              Admin Dashboard
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  </nav>
                </div>

                {/* Login Button (hidden if logged in) */}
                {!isLogged && (
                  <div className="link-btn">
                    <Link to="/login" className="theme-btn btn-style-one">
                      Login
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Header;
