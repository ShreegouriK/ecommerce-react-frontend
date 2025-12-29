import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, fetchCartFromBackend } = useCart();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
   console.log("carttttt", cart)
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  console.log("address", address);
  console.log("useridddddddddd", userId)
  
//   const placeOrder = async () => {
//     if (!address.name || !address.phone || !address.address) {
//       alert("Please fill all address details");
//       return;
//     }

//     const res = await fetch("http://localhost:5000/api/orders/place", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//      body: JSON.stringify({
//   userId,
//   name: address.name,
//   phone: address.phone,
//   address: address.address,
//   city: address.city,
//   pincode: address.pincode
// })

//     });

//     console.log("res", res)
//     const data = await res.json();
//     alert(data.message);
//     fetchCartFromBackend();
//   };



const placeOrder = async () => {
  const orderRes = await fetch("http://localhost:5000/api/orders/place", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId,
      name: address.name,
      phone: address.phone,
      address: address.address,
      city: address.city,
      pincode: address.pincode
    })
  });

  console.log("orderRes,", orderRes)
  const orderData = await orderRes.json();
  console.log("orderid", orderData.orderId);

  // 🔹 create razorpay order
  const payRes = await fetch(
    "http://localhost:5000/api/orders/create-payment",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderId: orderData.orderId,
        totalAmount: total
      })
    }
  );

  const rpOrder = await payRes.json();
  console.log("rpOrder",rpOrder)

  openRazorpay(rpOrder, orderData.orderId);
};

// const openRazorpay = (rpOrder, orderId) => {
//   const options = {
//     key: "rzp_test_RrPgWVMg48sFBI",
//     amount: rpOrder.amount,
//     currency: "INR",
//     order_id: rpOrder.id,
//     name: "My Store",
//     handler: async function (response) {
//       await fetch("http://localhost:5000/api/orders/verify-payment", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           orderId,
//           razorpay_order_id: response.razorpay_order_id,
//           razorpay_payment_id: response.razorpay_payment_id,
//           razorpay_signature: response.razorpay_signature
//         })
//       });

//       alert("Payment Successful 🎉");
//     }
//   };

//   const rzp = new window.Razorpay(options);
//   rzp.open();
// };


const openRazorpay = (rpOrder, orderId) => {
  const options = {
    key: "rzp_test_RrPgWVMg48sFBI", // test key
    amount: rpOrder.amount,
    currency: "INR",
    order_id: rpOrder.id,
    name: "Test Store",
    description: "NetBanking Test",

  handler: function (response) {
    console.log("responseofpayment", response)
  fetch("http://localhost:5000/api/orders/payment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      razorpay_payment_id: response.razorpay_payment_id,
      razorpay_order_id: response.razorpay_order_id,
      razorpay_signature: response.razorpay_signature
    })
  })
  .then(res => res.json())
  .then(data => console.log("Backend response:", data))
  .catch(err => console.error(err));
}

  };
      navigate("/order-success");


  const rzp = new window.Razorpay(options);


  rzp.on("payment.failed", function (response) {
    console.log("❌ PAYMENT FAILED");
    console.log(response.error);
  });

  rzp.open();
};


//success@razorpay

  return (
    <div style={{ maxWidth: 1000, margin: "20px auto" }}>
      <h2 style={{ marginBottom: 20 }}>Checkout</h2>

      <div style={{ display: "flex", gap: 20 }}>
        {/* Address Section */}
        <div
          style={{
            flex: 1,
            background: "#fff",
            padding: 20,
            borderRadius: 8,
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
          }}
        >
          <h3>Delivery Address</h3>

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            style={inputStyle}
          />

          <textarea
            name="address"
            placeholder="Full Address"
            onChange={handleChange}
            style={{ ...inputStyle, height: 80 }}
          />

          <div style={{ display: "flex", gap: 10 }}>
            <input
              name="city"
              placeholder="City"
              onChange={handleChange}
              style={inputStyle}
            />
            <input
              name="pincode"
              placeholder="Pincode"
              onChange={handleChange}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Order Summary */}
        <div
          style={{
            flex: 1,
            background: "#fff",
            padding: 20,
            borderRadius: 8,
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
          }}
        >
          <h3>Order Summary</h3>

          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 10,
                borderBottom: "1px solid #eee",
                paddingBottom: 6
              }}
            >
              <div>
                <strong>{item.name}</strong>
                <div style={{ fontSize: 13 }}>
                  Qty: {item.quantity}
                </div>
              </div>
              <div>₹{item.price * item.quantity}</div>
            </div>
          ))}

          <hr />

          <h3 style={{ marginTop: 10 }}>
            Total: ₹{total}
          </h3>

          <button
            onClick={placeOrder}
            style={{
              width: "100%",
              marginTop: 15,
              padding: "10px 12px",
              background: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 16
            }}
          >
            Place Order & Pay
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "8px 10px",
  marginBottom: 10,
  borderRadius: 6,
  border: "1px solid #ccc"
};
