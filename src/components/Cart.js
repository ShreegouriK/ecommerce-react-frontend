import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from "react-router-dom";


export default function Cart({ onOrderSuccess }) {
  const { cart, removeFromCart, updateQty, total, clearCart } = useCart();
    const navigate = useNavigate()
  

  console.log("cart part", cart)

  const [loading, setLoading] = useState(false);
  const userId = localStorage.getItem("userId")
  console.log("userId",userId)

  // Fetch latest product price/image from backend for each item in cart
  useEffect(() => {
    async function fetchLatest() {
      const updated = await Promise.all(
        cart.map(async item => {
          try {
            const res = await fetch(`http://localhost:5000/api/cart/:${userId}`);
            const data = await res.json();
            return { ...item, price: data.price, image: data.image };
          } catch {
            return item;
          }f
        })
      );


      // Update quantities with latest backend prices
      // updated.forEach(u => updateQty(u.id, u.qty));
    }

    if (cart.length > 0) fetchLatest();
  }, []);

  // const handlePayment = () => {
  //   if (cart.length === 0) {
  //     alert('Cart is empty!');
  //     return;
  //   }

  //   const options = {
  //     key: 'rzp_test_1234567890abcdef',
  //     amount: total * 100,
  //     currency: 'INR',
  //     name: 'React E-Commerce Store',
  //     description: 'Test Transaction',
  //     handler: function (response) {
  //       alert('Payment Successful! Payment ID: ' + response.razorpay_payment_id);
  //       clearCart();
  //       onOrderSuccess();
  //     },
  //     prefill: { name: 'Shreegouri', email: 'demo@example.com', contact: '9999999999' },
  //     theme: { color: '#3399cc' }
  //   };

  //   const rzp = new window.Razorpay(options);
  //   rzp.open();
  // };


  const handleOrder = ()=>{
           navigate("/checkOut")
  }

  return (
 <div className="container" style={{ marginTop: 20 }}>
  <h2>Your Cart</h2>

  {cart.length === 0 ? (
    <p>No items in cart.</p>
  ) : (
    <div
      style={{
        maxWidth: 700,
        margin: "0 auto",
        background: "#f9f9f9",
        padding: 15,
        borderRadius: 10,
      }}
    >
      {cart.map(item => (
        <div
          key={item.id}
          style={{
            background: "#fff",
            padding: 12,
            borderRadius: 8,
            display: "flex",
            gap: 15,
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          {/* Image */}
          <img
            src={`http://localhost:5000/uploads/${item.image}`}
            alt={item.name}
            style={{
              width: 70,
              height: 70,
              objectFit: "cover",
              borderRadius: 6,
              border: "1px solid #ddd",
            }}
          />

          {/* Details */}
          <div style={{ flex: 1 }}>
            <strong>{item.name}</strong>
            <div>Qty: {item.quantity}</div>
            <div>Subtotal: ₹{item.price * item.quantity}</div>
          </div>

          {/* Actions */}
          <div>
            <button
              onClick={() => updateQty(item.id, Math.max(1, item.quantity - 1))}
            >
              -
            </button>
            <button
              onClick={() => updateQty(item.id, item.quantity + 1)}
              style={{ marginLeft: 6 }}
            >
              +
            </button>
            <button
              onClick={() => removeFromCart(item.id)}
              style={{
                display: "block",
                marginTop: 6,
                background: "none",
                border: "none",
                color: "#c00",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* TOTAL & ORDER */}
      <div
        style={{
          marginTop: 20,
          paddingTop: 10,
          borderTop: "1px solid #ddd",
          textAlign: "right",
        }}
      >
        <h3>
          Total: ₹
          {cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          )}
        </h3>

        <button
          // onClick={handlePayment}
          onClick={handleOrder}

          style={{
            background: "#28a745",
            color: "#fff",
            padding: "10px 16px",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            marginTop: 10,
          }}
        >
          Buy Now
        </button>
      </div>
    </div>
  )}
</div>

  );
}
