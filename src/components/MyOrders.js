import React, { useEffect, useState } from "react";

const MyOrders = () => {

  const userId = localStorage.getItem("userId")
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/orders/user/${userId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setOrders(groupOrders(data.orders));
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("FETCH ORDERS ERROR:", err);
        setLoading(false);
      });
  }, [userId]);

  // 🔹 Group products by order_id
  const groupOrders = (rows) => {
    const grouped = {};

    rows.forEach(item => {
      if (!grouped[item.order_id]) {
        grouped[item.order_id] = {
          order_id: item.order_id,
          order_total: item.order_total,
          payment_status: item.payment_status,
          created_at: item.created_at,
          products: []
        };
      }

      grouped[item.order_id].products.push({
        product_id: item.product_id,
        name: item.product_name,
        image: item.product_image,
        quantity: item.quantity,
        price: item.product_price,
        item_total: item.item_total
      });
    });

    return Object.values(grouped);
  };

  if (loading) return <h2>Loading orders...</h2>;

  if (orders.length === 0) {
    return <h2>No orders found</h2>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>My Orders</h1>

      {orders.map(order => (
        <div
          key={order.order_id}
          style={{
            border: "1px solid #ddd",
            padding: 15,
            marginBottom: 20,
            borderRadius: 8
          }}
        >
          <h3>Order ID: #{order.order_id}</h3>
          <p>Status: <b>{order.payment_status}</b></p>
          <p>Total Amount: ₹{order.order_total}</p>
          <p>Date: {new Date(order.created_at).toLocaleDateString()}</p>

          <hr />

          {order.products.map(product => (
            <div
              key={product.product_id}
              style={{
                display: "flex",
                gap: 15,
                marginBottom: 10
              }}
            >
              <img
                src={`http://localhost:5000/uploads/${product.image}`}
                alt={product.name}
                width="80"
                height="80"
                style={{ objectFit: "cover", borderRadius: 5 }}
              />

              <div>
                <h4>{product.name}</h4>
                <p>Price: ₹{product.price}</p>
                <p>Quantity: {product.quantity}</p>
                <p><b>Item Total: ₹{product.item_total}</b></p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
