import React, { useState } from "react";

function CheckoutForm() {
  const [checkoutData, setCheckoutData] = useState({
    name: "",
    email: "",
    shippingMethod: "",
    pickupLocation: "",
  });

  const [errors, setErrors] = useState({});

  // Controlled input handler
  const handleChange = (e) => {
    setCheckoutData({ ...checkoutData, [e.target.name]: e.target.value });
  };

  // Validation function
  const validate = () => {
    let newErrors = {};

    if (!checkoutData.name) newErrors.name = "Name is required.";
    if (!checkoutData.email) newErrors.email = "Email is required.";
    if (!checkoutData.shippingMethod)
      newErrors.shippingMethod = "Please select a shipping method.";

    // Conditional validation for pickup
    if (
      checkoutData.shippingMethod === "pickup" &&
      !checkoutData.pickupLocation
    ) {
      newErrors.pickupLocation = "Pickup location is required for pickup method.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // true if no errors
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log("✅ Order created successfully:", checkoutData);
      alert("✅ Order placed successfully! Check console for details.");
      // Reset form
      setCheckoutData({
        name: "",
        email: "",
        shippingMethod: "",
        pickupLocation: "",
      });
      setErrors({});
    } else {
      console.log("❌ Validation failed!");
    }
  };

  return (
    <div
      style={{
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        width: "400px",
      }}
    >
      <h3>Dynamic Cart Checkout</h3>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <div style={{ marginBottom: "15px" }}>
          <label>Name:</label>
          <br />
          <input
            type="text"
            name="name"
            value={checkoutData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            style={{ width: "90%", padding: "8px", borderRadius: "6px" }}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        {/* Email */}
        <div style={{ marginBottom: "15px" }}>
          <label>Email:</label>
          <br />
          <input
            type="email"
            name="email"
            value={checkoutData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            style={{ width: "90%", padding: "8px", borderRadius: "6px" }}
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        {/* Shipping Method */}
        <div style={{ marginBottom: "15px" }}>
          <label>Shipping Method:</label>
          <br />
          <select
            name="shippingMethod"
            value={checkoutData.shippingMethod}
            onChange={handleChange}
            style={{ width: "95%", padding: "8px", borderRadius: "6px" }}
          >
            <option value="">-- Select Shipping Method --</option>
            <option value="standard">Standard Delivery</option>
            <option value="express">Express Delivery</option>
            <option value="pickup">Pickup from Store</option>
          </select>
          {errors.shippingMethod && (
            <p style={{ color: "red" }}>{errors.shippingMethod}</p>
          )}
        </div>

        {/* Conditional Rendering for Pickup */}
        {checkoutData.shippingMethod === "pickup" && (
          <div style={{ marginBottom: "15px" }}>
            <label>Pickup Location:</label>
            <br />
            <input
              type="text"
              name="pickupLocation"
              value={checkoutData.pickupLocation}
              onChange={handleChange}
              placeholder="Enter pickup location"
              style={{ width: "90%", padding: "8px", borderRadius: "6px" }}
            />
            {errors.pickupLocation && (
              <p style={{ color: "red" }}>{errors.pickupLocation}</p>
            )}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Place Order
        </button>
      </form>
    </div>
  );
}

export default CheckoutForm;
