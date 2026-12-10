import React from "react";
import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./markup/pages/Home";
import Login from "./markup/pages/Login";
import About from "./markup/pages/About";
import Contact from "./markup/pages/Contact";
import ServicesPage from "./markup/pages/Services";
import TrackOrder from "./markup/pages/TrackOrder";

// Admin Pages
import AddEmployee from "./markup/pages/admin/AddEmployee";
import Customers from "./markup/pages/admin/Customers";
import Vehicles from "./markup/pages/admin/Vehicles";
import AdminServices from "./markup/pages/admin/Services";
import Orders from "./markup/pages/admin/Orders";
import Dashboard from "./markup/pages/admin/Dashboard";
import AdminLayout from "./markup/pages/admin/AdminLayout";

// Components
import Header from "./markup/components/Header/Header";
import Footer from "./markup/components/Footer/Footer";
import ProtectedRoute from "./markup/components/ProtectedRoute"; // <-- NEW IMPORT

// CSS
import "./assets/template_assets/css/bootstrap.css";
import "./assets/template_assets/css/style.css";
import "./assets/template_assets/css/responsive.css";
import "./assets/template_assets/css/color.css";
import "./assets/styles/custom.css";

function App() {
  return (
    <>
      <Header />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/track" element={<TrackOrder />} />

        {/* Protected Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="add-employee" element={<AddEmployee />} />
          <Route path="customers" element={<Customers />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="orders" element={<Orders />} />
        </Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
