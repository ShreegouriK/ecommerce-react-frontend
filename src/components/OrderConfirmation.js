import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const navigate = useNavigate();

  // Auto redirect to home after 8 seconds (optional)
  // useEffect(() => {

  //   const timer = setTimeout(() => {
  //     navigate("/");
  //   }, 8000);

  //   return () => clearTimeout(timer);
  // }, [navigate]);

  return (
    <div className="success-container">
      <div className="checkmark-circle">
        <div className="checkmark"></div>
      </div>

      <h1>Thank You for Your Order! 🎉</h1>
      <p>Your payment was successful.</p>
      <p className="sub-text">
        We have received your order and will process it shortly.
      </p>

      <button onClick={() => navigate("/")}>
        Continue Shopping
      </button>
    </div>
  );
};

export default OrderSuccess;
