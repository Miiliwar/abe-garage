import React, { useState } from "react";
import customerService from "../../../../services/customer.service";

function AddCustomerForm({ onCustomerAdded }) {
  const [customer_email, setEmail] = useState("");
  const [customer_first_name, setFirstName] = useState("");
  const [customer_last_name, setLastName] = useState("");
  const [customer_phone_number, setPhoneNumber] = useState("");
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError("");
    setSuccess(false);

    let valid = true;
    if (!customer_first_name) {
      setServerError("First name is required");
      valid = false;
    }
    if (!customer_email || !customer_email.includes("@")) {
      setServerError("A valid email is required");
      valid = false;
    }
    if (!customer_phone_number) {
      setServerError("Phone number is required");
      valid = false;
    }
    if (!valid) return;

    const formData = {
      customer_email,
      customer_first_name,
      customer_last_name,
      customer_phone_number,
    };

    customerService
      .createCustomer(formData)
      .then((response) => response.json())
      .then((data) => {
        if (data.error) {
          setServerError(data.error);
        } else {
          setSuccess(true);
          // Clear the form
          setEmail("");
          setFirstName("");
          setLastName("");
          setPhoneNumber("");
          // Refresh the list
          if (onCustomerAdded) onCustomerAdded();
        }
      })
      .catch((err) => {
        console.log(err);
        setServerError("Failed to connect to server");
      });
  };

  return (
    <section
      className="contact-section"
      style={{
        padding: "30px",
        background: "#fff",
        boxShadow: "0 8px 24px rgba(149, 157, 165, 0.2)",
        marginBottom: "30px",
      }}
    >
      <div className="auto-container">
        <div className="contact-title">
          <h2>Add a new customer</h2>
        </div>
        <div className="row clearfix">
          <div className="form-column col-lg-12">
            <div className="inner-column">
              <div className="contact-form">
                <form onSubmit={handleSubmit}>
                  <div className="row clearfix">
                    {serverError && (
                      <div className="form-group col-md-12">
                        <div className="validation-error" role="alert">
                          {serverError}
                        </div>
                      </div>
                    )}
                    {success && (
                      <div className="form-group col-md-12">
                        <div style={{ color: "green", fontWeight: "bold" }}>
                          Customer added successfully!
                        </div>
                      </div>
                    )}

                    <div className="form-group col-md-6">
                      <input
                        type="text"
                        name="customer_first_name"
                        value={customer_first_name}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Customer first name"
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <input
                        type="text"
                        name="customer_last_name"
                        value={customer_last_name}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Customer last name"
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <input
                        type="email"
                        name="customer_email"
                        value={customer_email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Customer email"
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <input
                        type="text"
                        name="customer_phone_number"
                        value={customer_phone_number}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="Customer phone (555-555-5555)"
                      />
                    </div>

                    <div className="form-group col-md-12">
                      <button
                        className="theme-btn btn-style-one"
                        type="submit"
                        data-loading-text="Please wait..."
                      >
                        <span>Add Customer</span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AddCustomerForm;
